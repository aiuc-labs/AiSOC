"""DBAPPSecurity AiLPHA connectors: mappings, paging, AiQL construction, errors.

Everything here runs the real connector against a mocked transport shaped from
the appliance's own responses: ``$page``/``$size`` paging with ``total``, local
wall-clock ``startTime``/``endTime`` strings, per-day ``ailpha-securitylog-log-
YYYYMMDD`` indexes, and the two refusal shapes (a non-2xx status, and HTTP 200
carrying ``{"success": false, "error": {...}}``).

The values are synthetic. Addresses are RFC 5737 documentation ranges.
"""

from __future__ import annotations

from datetime import datetime

import httpx
import pytest
import respx
from app.connectors.dbappsecurity_ailpha import (
    AiLPHAError,
    DBAPPSecurityAiLPHAConnector,
    _day_shards,
    render_aiql,
)
from app.federated.query import Indicator, QueryError, UnifiedQuery

BASE = "https://ailpha.test"
ALARM_URL = f"{BASE}/openapi/v1.0/merge-alarms"
LOG_URL = f"{BASE}/openapi/v1.0/es-list-queries"

FIXED_NOW = datetime(2026, 8, 1, 12, 0, 0)


def _conn(**kw) -> DBAPPSecurityAiLPHAConnector:
    return DBAPPSecurityAiLPHAConnector(base_url=BASE, api_key="k" * 32, **kw)


@pytest.fixture()
def frozen_clock(monkeypatch: pytest.MonkeyPatch) -> datetime:
    """Pin the poll clock so the window sent to the appliance is assertable."""
    monkeypatch.setattr("app.connectors.dbappsecurity_ailpha._now_local", lambda: FIXED_NOW)
    return FIXED_NOW


def _alarm(event_id: str, severity: str = "High", **over: object) -> dict[str, object]:
    row: dict[str, object] = {
        "eventId": event_id,
        "alarmName": "Web attack detected",
        "subCategory": "/WebAttack/CodeInjection",
        "modelName": "AHAPT_WebAttack_3.5",
        "eventCount": 4869,
        "alarmStatus": "unprocessed",
        "threatSeverity": severity,
        "destAddress": "198.51.100.198",
        "srcAddress": "198.51.100.31",
        "endTime": "2026-08-01 14:07:42",
    }
    row.update(over)
    return row


def _log(**over: object) -> dict[str, object]:
    row: dict[str, object] = {
        "eventId": "2612311406410000089157000648402",
        "name": "Command injection attempt",
        "ruleName": "Web attack rule",
        "severity": "7",
        "destAddress": "198.51.100.198",
        "catTechnique": "/Exploit/Vulnerability/CodeInjection",
        "ruleType": "/WebAttack/CodeInjection",
        "message": "Web attack from 198.51.100.31 to 198.51.100.198",
        "@timestamp": "2026-08-01T06:06:41.000Z",
        "startTime": "2026-08-01 14:06:41",
    }
    row.update(over)
    return row


# --------------------------------------------------------------------------
# normalize: alarm shape
# --------------------------------------------------------------------------


@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        ("Low", "low"),
        ("Medium", "medium"),
        ("High", "high"),
        ("Info", "info"),
        ("Critical", "critical"),
        ("lOw", "low"),  # matched case-insensitively
        ("Critical ", "critical"),  # trailing whitespace is not a new tier
        ("", "medium"),  # absent
        ("Unknown", "medium"),  # a word the ladder does not carry
    ],
)
def test_alarm_severity_covers_the_five_tiers_and_falls_back(raw: str, expected: str) -> None:
    assert _conn().normalize(_alarm("e1", severity=raw))["severity"] == expected


def test_alarm_maps_the_vendor_fields_onto_the_common_shape() -> None:
    raw = _alarm("7147331372347036143")
    out = _conn().normalize(raw)

    assert out["source"] == "dbappsecurity_ailpha"
    assert out["category"] == "siem"
    assert out["external_id"] == "7147331372347036143"
    assert out["title"] == "Web attack detected"
    assert out["hostname"] == "198.51.100.198", "the affected asset is destAddress"
    assert out["severity"] == "high"
    # Local wall-clock string, passed through: no invented timezone suffix, and
    # no UTC shift away from the window the alarm was selected by.
    assert out["created_at"] == "2026-08-01 14:07:42"
    assert out["raw_event"] is raw
    assert "subCategory=/WebAttack/CodeInjection" in out["description"]
    assert "modelName=AHAPT_WebAttack_3.5" in out["description"]
    assert "eventCount=4869" in out["description"]
    assert "alarmStatus=unprocessed" in out["description"]


def test_alarm_without_a_name_or_id_still_produces_an_envelope() -> None:
    out = _conn().normalize({"threatSeverity": "Low"})

    assert out["external_id"] == ""
    assert out["title"], "a title is never emitted empty"
    assert out["severity"] == "low"
    assert out["created_at"] is None


# --------------------------------------------------------------------------
# normalize: log shape
# --------------------------------------------------------------------------


@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        ("10", "high"),
        ("7", "high"),
        ("6.5", "high"),
        ("6", "medium"),
        ("4", "medium"),
        ("3", "low"),
        ("1", "low"),
        ("0", "info"),
        ("", "medium"),
        ("nan", "medium"),
        ("not-a-number", "medium"),
        (None, "medium"),
    ],
)
def test_log_severity_follows_the_numeric_bands(raw: object, expected: str) -> None:
    assert _conn().normalize(_log(severity=raw))["severity"] == expected


def test_log_record_prefers_the_name_and_the_iso_timestamp() -> None:
    raw = _log()
    out = _conn().normalize(raw)

    assert out["external_id"] == "2612311406410000089157000648402"
    assert out["title"] == "Command injection attempt", "`name` wins over `ruleName`"
    assert out["created_at"] == "2026-08-01T06:06:41.000Z", "`@timestamp` wins over the local `startTime`"
    assert out["hostname"] == "198.51.100.198"
    assert out["raw_event"] is raw


def test_log_record_falls_back_to_rule_name_and_start_time() -> None:
    out = _conn().normalize(_log(name="", ruleName="Web attack rule", **{"@timestamp": None}))

    assert out["title"] == "Web attack rule"
    assert out["created_at"] == "2026-08-01 14:06:41"


def test_log_record_never_fabricates_attack_techniques() -> None:
    """``catTechnique``/``ruleType`` are vendor taxonomies, not technique ids."""
    out = _conn().normalize(_log())

    assert "mitre_techniques" not in out
    assert "catTechnique=/Exploit/Vulnerability/CodeInjection" in out["description"]
    assert out["raw_event"]["catTechnique"] == "/Exploit/Vulnerability/CodeInjection"


def test_the_two_shapes_are_dispatched_on_their_own_fields() -> None:
    """A log record and an alarm are told apart by the row, not by the caller."""
    connector = _conn()
    alarm_like = connector.normalize({"alarmName": "x", "eventId": "1"})
    log_like = connector.normalize({"name": "x", "eventId": "1", "severity": "3"})

    assert alarm_like["description"].startswith("subCategory=")
    assert log_like["description"].startswith("message=")


# --------------------------------------------------------------------------
# fetch_alerts: window parameters and paging
# --------------------------------------------------------------------------


@respx.mock
@pytest.mark.asyncio
async def test_fetch_alerts_sends_the_local_window_and_the_dollar_page_params(frozen_clock: datetime) -> None:
    route = respx.get(ALARM_URL).mock(return_value=httpx.Response(200, json={"$page": 1, "$size": 200, "total": 1, "data": [_alarm("e1")]}))

    out = await _conn().fetch_alerts(since_seconds=300)

    params = route.calls[0].request.url.params
    assert params["$page"] == "1"
    assert params["$size"] == "200"
    assert params["startTime"] == "2026-08-01 11:55:00"
    assert params["endTime"] == "2026-08-01 12:00:00"
    assert route.calls[0].request.headers["apiKey"] == "k" * 32
    assert len(out) == 1
    assert out[0]["external_id"] == "e1"
    assert out[0]["source"] == "dbappsecurity_ailpha"


@respx.mock
@pytest.mark.asyncio
async def test_fetch_alerts_reads_every_page_until_total(frozen_clock: datetime) -> None:
    page_one = [_alarm(f"e{i}") for i in range(200)]
    page_two = [_alarm(f"e{i}") for i in range(200, 250)]

    def _respond(request: httpx.Request) -> httpx.Response:
        page = int(request.url.params["$page"])
        rows = {1: page_one, 2: page_two}.get(page, [])
        return httpx.Response(200, json={"$page": page, "$size": 200, "total": 250, "data": rows})

    route = respx.get(ALARM_URL).mock(side_effect=_respond)

    out = await _conn().fetch_alerts(since_seconds=3600)

    assert route.call_count == 2, "the second page must be read: a page left behind is never re-requested"
    assert [call.request.url.params["$page"] for call in route.calls] == ["1", "2"]
    assert len(out) == 250
    assert len({row["external_id"] for row in out}) == 250


@respx.mock
@pytest.mark.asyncio
async def test_fetch_alerts_keeps_the_pages_it_read_when_a_later_page_fails(frozen_clock: datetime) -> None:
    page_one = [_alarm(f"e{i}") for i in range(200)]

    def _respond(request: httpx.Request) -> httpx.Response:
        if request.url.params["$page"] == "1":
            return httpx.Response(200, json={"$page": 1, "$size": 200, "total": 400, "data": page_one})
        return httpx.Response(500, text="upstream exploded")

    respx.get(ALARM_URL).mock(side_effect=_respond)

    out = await _conn().fetch_alerts(since_seconds=3600)

    assert len(out) == 200, "a failure on page two must not discard page one"


# --------------------------------------------------------------------------
# errors
# --------------------------------------------------------------------------


@respx.mock
@pytest.mark.asyncio
async def test_a_soft_error_envelope_on_the_opening_page_fails_the_poll(frozen_clock: datetime) -> None:
    """HTTP 200 with ``success: false`` is a refusal, not an empty window."""
    respx.get(ALARM_URL).mock(
        return_value=httpx.Response(200, json={"success": False, "error": {"code": "401", "message": "invalid apiKey"}})
    )

    with pytest.raises(AiLPHAError, match="invalid apiKey"):
        await _conn().fetch_alerts(since_seconds=300)


@respx.mock
@pytest.mark.asyncio
async def test_a_non_2xx_opening_page_fails_the_poll(frozen_clock: datetime) -> None:
    respx.get(ALARM_URL).mock(return_value=httpx.Response(403, json={}))

    with pytest.raises(AiLPHAError, match="HTTP 403"):
        await _conn().fetch_alerts(since_seconds=300)


@respx.mock
@pytest.mark.asyncio
async def test_test_connection_reports_the_vendor_error_message() -> None:
    respx.get(ALARM_URL).mock(
        return_value=httpx.Response(
            200,
            json={"error": {"code": "AuthFailed", "success": False, "message": "apiKey expired"}},
        )
    )

    result = await _conn().test_connection()

    assert result["success"] is False
    assert result["connector"] == "dbappsecurity_ailpha"
    assert "apiKey expired" in result["error"]


@respx.mock
@pytest.mark.asyncio
async def test_test_connection_probes_the_alarm_stream_with_a_one_row_window(frozen_clock: datetime) -> None:
    """The probe is one alarm row: es-indexs jitters for 20 s and has stalled past 60 s."""
    route = respx.get(ALARM_URL).mock(return_value=httpx.Response(200, json={"$page": 1, "$size": 1, "total": 0, "data": []}))

    result = await _conn().test_connection()

    params = route.calls[0].request.url.params
    assert route.call_count == 1
    assert params["$page"] == "1"
    assert params["$size"] == "1", "one row is enough to prove the key and the route"
    assert params["startTime"] == "2026-08-01 11:59:00"
    assert params["endTime"] == "2026-08-01 12:00:00"
    assert result == {"success": True, "connector": "dbappsecurity_ailpha"}


@respx.mock
@pytest.mark.asyncio
async def test_test_connection_names_the_transport_error_when_the_read_times_out() -> None:
    """A ReadTimeout stringifies to "", so the verdict must carry the type name."""
    respx.get(ALARM_URL).mock(side_effect=httpx.ReadTimeout(""))

    result = await _conn().test_connection()

    assert result["success"] is False
    assert result["connector"] == "dbappsecurity_ailpha"
    assert result["error"], "an empty message is a silent failure for the operator"
    assert "ReadTimeout" in result["error"]


@respx.mock
@pytest.mark.asyncio
async def test_test_connection_accepts_a_zero_row_window() -> None:
    """A clock skew answers 200/total=0/data=[], which is a pass, not a failure."""
    respx.get(ALARM_URL).mock(return_value=httpx.Response(200, json={"$page": 1, "$size": 1, "total": 0, "data": []}))

    result = await _conn().test_connection()

    assert result == {"success": True, "connector": "dbappsecurity_ailpha"}


@respx.mock
@pytest.mark.asyncio
async def test_test_connection_accepts_an_alarm_page_without_a_success_field() -> None:
    """The deployed appliance answers ``merge-alarms`` without a ``success`` key."""
    respx.get(ALARM_URL).mock(return_value=httpx.Response(200, json={"$page": 1, "$size": 1, "total": 1, "data": [_alarm("e1")]}))

    result = await _conn().test_connection()

    assert result == {"success": True, "connector": "dbappsecurity_ailpha"}


# --------------------------------------------------------------------------
# QUERY_LOGS: AiQL construction
# --------------------------------------------------------------------------


def test_aiql_uses_double_equals_and_a_double_quoted_value() -> None:
    query = UnifiedQuery(indicators=(Indicator(field="destAddress", operator="eq", value="198.51.100.198"),))

    assert render_aiql(query) == 'destAddress == "198.51.100.198"'


def test_aiql_quotes_every_value_and_escapes_the_quote() -> None:
    query = UnifiedQuery(indicators=(Indicator(field="message", operator="eq", value='say "hi"'),))
    rendered = render_aiql(query)

    assert rendered == 'message == "say \\"hi\\""'
    assert rendered.count("==") == 1


def test_aiql_joins_predicates_with_and() -> None:
    query = UnifiedQuery(
        indicators=(
            Indicator(field="srcAddress", operator="eq", value="198.51.100.31"),
            Indicator(field="destPort", operator="eq", value=5180),
        )
    )

    assert render_aiql(query) == 'srcAddress == "198.51.100.31" AND destPort == "5180"'


@pytest.mark.parametrize("operator", ["ne", "contains", "starts_with", "ends_with", "gt", "gte", "lt", "lte"])
def test_aiql_refuses_operators_the_appliance_does_not_document(operator: str) -> None:
    query = UnifiedQuery(indicators=(Indicator(field="destAddress", operator=operator, value="x"),))  # type: ignore[arg-type]

    with pytest.raises(QueryError, match="only the 'eq' operator"):
        render_aiql(query)


def test_aiql_refuses_free_text_rather_than_guessing_a_wildcard_dialect() -> None:
    with pytest.raises(QueryError, match="free text"):
        render_aiql(UnifiedQuery(free_text="brute force"))


# --------------------------------------------------------------------------
# QUERY_LOGS: request construction and the single-day window
# --------------------------------------------------------------------------


@respx.mock
@pytest.mark.asyncio
async def test_query_sends_one_shard_inside_a_single_day(frozen_clock: datetime) -> None:
    route = respx.get(LOG_URL).mock(
        return_value=httpx.Response(200, json={"$page": 1, "$size": 100, "total": 1, "data": [_log()], "searchId": None})
    )
    query = UnifiedQuery(
        indicators=(Indicator(field="destAddress", operator="eq", value="198.51.100.198"),),
        since_seconds=3600,
        limit=100,
    )

    rows = await _conn().query(query)

    params = route.calls[0].request.url.params
    assert route.call_count == 1
    assert params["queryStr"] == 'destAddress == "198.51.100.198"'
    assert params["index"] == "ailpha-securitylog-log-20260801"
    assert params["$page"] == "1"
    assert params["$size"] == "100", "the opening page is sized to the row cap, not to the page size"
    assert params["orderBy"] == "@timestamp desc"
    assert params["startTime"] == "2026-08-01 11:00:00"
    assert params["endTime"] == "2026-08-01 12:00:00"
    assert rows[0]["eventId"] == _log()["eventId"], "federated rows are raw vendor records, not alerts"
    assert "source" not in rows[0]


@respx.mock
@pytest.mark.asyncio
async def test_query_splits_a_window_that_crosses_midnight_into_day_shards(monkeypatch: pytest.MonkeyPatch) -> None:
    """A single AiLPHA query cannot cross midnight, so the read does it instead."""
    monkeypatch.setattr("app.connectors.dbappsecurity_ailpha._now_local", lambda: datetime(2026, 8, 1, 0, 30, 0))
    route = respx.get(LOG_URL).mock(
        return_value=httpx.Response(200, json={"$page": 1, "$size": 50, "total": 1, "data": [_log()], "searchId": None})
    )
    query = UnifiedQuery(indicators=(Indicator(field="ruleId", operator="eq", value="93011336"),), since_seconds=3600, limit=50)

    await _conn().query(query)

    assert route.call_count == 2
    first, second = (call.request.url.params for call in route.calls)
    assert first["index"] == "ailpha-securitylog-log-20260731"
    assert first["startTime"] == "2026-07-31 23:30:00"
    assert first["endTime"] == "2026-07-31 23:59:59"
    assert second["index"] == "ailpha-securitylog-log-20260801"
    assert second["startTime"] == "2026-08-01 00:00:00"
    assert second["endTime"] == "2026-08-01 00:30:00"
    for params in (first, second):
        assert params["startTime"][:10] == params["endTime"][:10], "every request stays inside one calendar day"


@respx.mock
@pytest.mark.asyncio
async def test_query_pages_within_a_shard_and_honours_the_row_cap(frozen_clock: datetime) -> None:
    def _respond(request: httpx.Request) -> httpx.Response:
        page = int(request.url.params["$page"])
        rows = [_log(eventId=f"e{i}") for i in range(page * 200 - 200, page * 200)]
        return httpx.Response(200, json={"$page": page, "$size": 200, "total": 5000, "data": rows, "searchId": None})

    route = respx.get(LOG_URL).mock(side_effect=_respond)
    query = UnifiedQuery(indicators=(Indicator(field="ruleId", operator="eq", value="93011336"),), since_seconds=60, limit=250)

    rows = await _conn().query(query)

    assert route.call_count == 2
    assert [call.request.url.params["$page"] for call in route.calls] == ["1", "2"]
    assert len(rows) == 250, "the cap is on returned rows, not on pages"


@respx.mock
@pytest.mark.asyncio
async def test_query_sizes_the_opening_page_to_the_row_cap(frozen_clock: datetime) -> None:
    """A five-row pivot must not pull a 200-row page: it costs 4.3 MB and ~38 s."""
    route = respx.get(LOG_URL).mock(
        return_value=httpx.Response(
            200,
            json={"$page": 1, "$size": 5, "total": 5000, "data": [_log(eventId=f"e{i}") for i in range(5)], "searchId": None},
        )
    )
    query = UnifiedQuery(indicators=(Indicator(field="ruleId", operator="eq", value="93011336"),), since_seconds=60, limit=5)

    rows = await _conn().query(query)

    assert route.calls[0].request.url.params["$size"] == "5"
    assert route.call_count == 1, "a full opening page already fills the cap, so there is no page two"
    assert len(rows) == 5


@respx.mock
@pytest.mark.asyncio
async def test_query_uses_the_full_page_size_when_the_cap_exceeds_one_page(frozen_clock: datetime) -> None:
    def _respond(request: httpx.Request) -> httpx.Response:
        page = int(request.url.params["$page"])
        rows = [_log(eventId=f"e{i}") for i in range(page * 200 - 200, page * 200)]
        return httpx.Response(200, json={"$page": page, "$size": 200, "total": 5000, "data": rows, "searchId": None})

    route = respx.get(LOG_URL).mock(side_effect=_respond)
    query = UnifiedQuery(indicators=(Indicator(field="ruleId", operator="eq", value="93011336"),), since_seconds=60, limit=250)

    await _conn().query(query)

    assert [call.request.url.params["$size"] for call in route.calls] == ["200", "200"], "only the opening page shrinks"


@respx.mock
@pytest.mark.asyncio
async def test_query_raises_on_the_vendor_error_envelope(frozen_clock: datetime) -> None:
    respx.get(LOG_URL).mock(
        return_value=httpx.Response(200, json={"success": False, "error": {"code": "400", "message": "invalid queryStr"}})
    )
    query = UnifiedQuery(indicators=(Indicator(field="ruleId", operator="eq", value="1"),), since_seconds=60, limit=10)

    with pytest.raises(AiLPHAError, match="invalid queryStr"):
        await _conn().query(query)


# --------------------------------------------------------------------------
# the shard arithmetic itself
# --------------------------------------------------------------------------


def test_day_shards_cover_the_window_without_a_gap() -> None:
    shards = _day_shards(datetime(2026, 7, 30, 22, 0, 0), datetime(2026, 8, 1, 2, 0, 0))

    assert shards == [
        (datetime(2026, 7, 30, 22, 0, 0), datetime(2026, 7, 30, 23, 59, 59)),
        (datetime(2026, 7, 31, 0, 0, 0), datetime(2026, 7, 31, 23, 59, 59)),
        (datetime(2026, 8, 1, 0, 0, 0), datetime(2026, 8, 1, 2, 0, 0)),
    ]


def test_day_shards_are_a_single_window_inside_one_day() -> None:
    start, end = datetime(2026, 8, 1, 11, 55, 0), datetime(2026, 8, 1, 12, 0, 0)

    assert _day_shards(start, end) == [(start, end)]
