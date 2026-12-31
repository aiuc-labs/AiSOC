"""DBAPPSecurity AiLPHA SOC connector.

AiLPHA exposes two read surfaces on one OpenAPI, both behind a single
``apiKey`` header issued from the platform's own user centre, all under
``/openapi/v1.0/``:

* ``GET /openapi/v1.0/merge-alarms`` — the console's aggregated alarms. A row
  is a roll-up of ``eventCount`` raw events sharing one correlation window
  (``aggCondition``) and one vendor model (``modelName``), which is what an
  analyst sees in the AiLPHA console. This is the alert stream.
* ``GET /openapi/v1.0/es-list-queries`` — AiQL search over the raw security
  log, partitioned into one index per calendar day
  (``ailpha-securitylog-log-YYYYMMDD``). This is the log-query surface.

What the appliance is opinionated about, and what this module therefore does
--------------------------------------------------------------------------------

**The clock.** ``startTime``/``endTime`` are local wall-clock strings with no
offset (``yyyy-MM-dd HH:mm:ss``), and ``endTime`` on an alarm is returned in
the same shape. They are passed through as written — a timezone suffix would
be invented, and normalising the alarm's ``endTime`` to UTC would make it
disagree with the window it was selected by. The day shard name is likewise a
*local* calendar day, so the connectors service's timezone has to match the
appliance's or the shard arithmetic lands on the wrong index.

**The page parameters are ``$page``/``$size``**, not ``page``/``size``; the
response reports ``total`` and the read follows pages until it has them all,
because a poll window that overflows one page is the normal case for an alarm
console and the window is not requested again.

**The query language is AiQL, and only one predicate shape is documented:**
``field == "value"`` — double equals and a double-quoted value. A single ``=``
or a ``:`` is answered with HTTP 400 rather than parsed leniently, so
:func:`render_aiql` emits the verified shape only and refuses everything else.
Two consequences worth stating rather than discovering later:

* the conjunction between several predicates is rendered as `` AND `` on the
  strength of the appliance's Elasticsearch lineage; only the single-predicate
  form has been confirmed against a live deployment, so a multi-indicator
  query is the first thing to re-check when this connector is next exercised;
* free text cannot be translated without inventing a wildcard dialect, so a
  free-text-only ``UnifiedQuery`` is refused with a ``QueryError`` instead of
  being rendered into something the appliance may not parse.

**A log query window must fall inside one calendar day.** AiLPHA answers a
window that crosses midnight with an error rather than a partial result, so
:func:`_day_shards` splits the requested window and the read issues one shard's
worth of pages per day. The vendor's ``searchId``/scroll continuation is not
implemented: paging with ``$page`` is enough for the row counts a federated
pivot asks for, and scroll would need its own lifecycle to close.

**No MITRE ATT&CK mapping.** ``catTechnique`` and ``ruleType`` are AiLPHA's own
taxonomy (``/Exploit/Vulnerability/CodeInjection``), not technique ids, and the
merge-alarms payload carries no ATT&CK field at all. They stay in ``raw_event``
and in the description; declaring an ATT&CK-carrying capability over them would
be a fabricated mapping, so this connector declares none.
"""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

import httpx
import structlog

from app.connectors.base import BaseConnector, Capability, ConnectorSchema, Field
from app.federated.query import QueryError, UnifiedQuery

logger = structlog.get_logger()

_ALARM_PATH = "/openapi/v1.0/merge-alarms"
_LOG_PATH = "/openapi/v1.0/es-list-queries"

#: The only time shape the appliance accepts or returns.
_TIME_FORMAT = "%Y-%m-%d %H:%M:%S"

#: The raw security log is partitioned into one index per calendar day.
_LOG_INDEX_PREFIX = "ailpha-securitylog-log-"

#: Newest first, which is what a pivot wants to read first.
_DEFAULT_ORDER_BY = "@timestamp desc"

_ALARM_PAGE_SIZE = 200
_LOG_PAGE_SIZE = 200

#: Pages one poll or one query may read. At the page sizes above this is
#: thousands of rows, far beyond a normal window; it exists so a vendor cursor
#: that never reports the end cannot spin a poll forever. Reaching it is logged,
#: because a silently truncated window is the defect this bound is not allowed
#: to become.
_MAX_PAGES = 25

#: AiLPHA's alarm severity is a five-level word, matched case-insensitively.
#: Only ``Low`` and ``High`` appear in the alarms observed so far; the whole
#: ladder is mapped because a console that raises ``Critical`` tomorrow must
#: not arrive as ``medium``. An unknown word falls back to ``medium``.
_ALARM_SEVERITY = {
    "critical": "critical",
    "high": "high",
    "medium": "medium",
    "low": "low",
    "info": "info",
}


class AiLPHAError(RuntimeError):
    """The appliance answered, and the answer was a refusal.

    Raised for a non-2xx status and for the second, quieter refusal shape:
    HTTP 200 carrying ``{"success": false, "error": {"code", "message"}}``. A
    reader that trusted the status code alone would file that as "no rows in
    this window", and the window would slide past whatever it refused to hand
    over.
    """


def _now_local() -> datetime:
    """The appliance's clock reading, to the second.

    ``datetime.now()`` is naive local time, which is the calendar the poll
    window is expressed in: the strings AiLPHA accepts have no offset, and a
    UTC conversion would ask for a window the console does not live in.
    Microseconds are dropped because the wire format carries whole seconds, so
    truncating here keeps the window identical to the one that was sent.
    """
    return datetime.now().replace(microsecond=0)


def _format_time(value: datetime) -> str:
    return value.strftime(_TIME_FORMAT)


def _day_shards(start: datetime, end: datetime) -> list[tuple[datetime, datetime]]:
    """Split ``[start, end]`` into one window per calendar day, inclusive.

    A shard ends at ``23:59:59`` of its own day and the next begins at
    ``00:00:00``, because the wire format carries whole seconds and the two
    windows have to cover the whole interval without a gap. A window that
    already fits inside one day yields exactly one shard, which is the case a
    poll — minutes wide — always hits.
    """
    if end < start:
        return []
    shards: list[tuple[datetime, datetime]] = []
    cursor = start.replace(hour=0, minute=0, second=0)
    while cursor <= end:
        shards.append((max(cursor, start), min(cursor + timedelta(days=1) - timedelta(seconds=1), end)))
        cursor += timedelta(days=1)
    return shards


def _as_int(value: Any) -> int | None:
    """``total`` as an int, or None when the vendor left it out or mangled it."""
    try:
        return int(str(value).strip())
    except (TypeError, ValueError):
        return None


def _aiql_literal(value: Any) -> str:
    """A value as AiQL's double-quoted literal.

    Every value is quoted, numbers included: the one predicate shape confirmed
    against the appliance quotes its value, and an unquoted number is a shape
    nobody has seen work. Backslashes and double quotes are escaped so a value
    cannot close the literal and append a clause of its own.
    """
    if value is True:
        text = "true"
    elif value is False:
        text = "false"
    else:
        text = str(value)
    return '"' + text.replace("\\", "\\\\").replace('"', '\\"') + '"'


def render_aiql(unified: UnifiedQuery) -> str:
    """Render a ``UnifiedQuery`` as an AiLPHA AiQL filter string.

    Only equality is rendered, because ``field == "value"`` is the only form
    the appliance's parser is known to accept; ``=`` and ``:`` are answered
    with a 400. An operator with no verified spelling is refused rather than
    approximated — a query that silently means something else is worse than a
    query that fails loudly at the caller.

    Several indicators are joined with `` AND ``. That conjunction comes from
    the appliance's Elasticsearch lineage and has not been confirmed on a live
    deployment the way the single predicate has; see the module docstring.
    """
    if unified.free_text.strip():
        raise QueryError(
            "AiLPHA AiQL search takes field comparisons only; free text has no verified spelling on the "
            "appliance (a wildcard dialect would have to be guessed). Express the pivot as an indicator on "
            "the field that holds the text, for example message."
        )
    if not unified.indicators:
        raise QueryError("AiLPHA AiQL search needs at least one field comparison")

    clauses: list[str] = []
    for indicator in unified.indicators:
        if indicator.operator != "eq":
            raise QueryError(
                f"AiLPHA AiQL supports only the 'eq' operator (field == \"value\"); got '{indicator.operator}' on '{indicator.field}'"
            )
        clauses.append(f"{indicator.field} == {_aiql_literal(indicator.value)}")
    return " AND ".join(clauses)


def _first(raw: dict[str, Any], *keys: str) -> Any:
    """The first key carrying a value, treating an empty string as absent."""
    for key in keys:
        value = raw.get(key)
        if value not in (None, ""):
            return value
    return None


def _alarm_severity(raw: Any) -> str:
    return _ALARM_SEVERITY.get(str(raw or "").strip().lower(), "medium")


def _log_severity(raw: Any) -> str:
    """AiLPHA's 0-10 log severity on the five-tier ladder.

    ``>6`` high, ``4-6`` medium, ``1-3`` low, ``0`` info. A value that is not a
    number — absent, blank, a NaN — falls back to ``medium``: the row is a
    detection with no usable score, and "we do not know" must not read as
    ``info`` and be triaged away.
    """
    try:
        score = float(str(raw).strip())
    except (TypeError, ValueError):
        return "medium"
    if score != score:  # NaN compares unequal to itself
        return "medium"
    if score > 6:
        return "high"
    if score >= 4:
        return "medium"
    if score >= 1:
        return "low"
    return "info"


class DBAPPSecurityAiLPHAConnector(BaseConnector):
    """DBAPPSecurity AiLPHA SOC: aggregated alarms, and AiQL log search."""

    connector_id = "dbappsecurity_ailpha"
    connector_name = "DBAPPSecurity AiLPHA SOC"
    connector_category = "siem"
    #: Mirrors the Splunk / Elastic / QRadar connectors: QUERY_LOGS is reached
    #: through ``query()``, which is what the federated layer calls. See the
    #: module docstring for the AiQL limits that shape it.
    supports_federated_search = True

    @classmethod
    def schema(cls) -> ConnectorSchema:
        return ConnectorSchema(
            connector_id=cls.connector_id,
            connector_name=cls.connector_name,
            category=cls.connector_category,
            description=(
                "Pull aggregated alarms from AiLPHA's /openapi/v1.0/merge-alarms and run AiQL searches "
                "over the platform's per-day security-log indexes. One apiKey, generated in the AiLPHA "
                "user centre, covers both reads."
            ),
            docs_url="/docs/connectors/dbappsecurity-ailpha",
            fields=[
                Field(
                    "base_url",
                    "string",
                    "AiLPHA URL",
                    placeholder="https://ailpha.example.com",
                    help_text="Console or SOC gateway base URL. Every call is made under /openapi/v1.0/.",
                ),
                Field(
                    "api_key",
                    "secret",
                    "apiKey",
                    help_text=("Open-interface key generated in the AiLPHA user centre, sent verbatim in the apiKey request header."),
                ),
                Field(
                    "verify_ssl",
                    "boolean",
                    "Verify SSL certificate",
                    required=False,
                    default=True,
                    help_text="Disable only for an appliance presenting a self-signed certificate.",
                ),
            ],
        )

    @classmethod
    def capabilities(cls) -> tuple[Capability, ...]:
        # No ATT&CK-carrying capability: neither payload exposes a technique
        # id, and catTechnique/ruleType are the vendor's own categories.
        return (Capability.PULL_ALERTS, Capability.QUERY_LOGS)

    def __init__(self, base_url: str, api_key: str, verify_ssl: bool = True) -> None:
        self._base_url = base_url.rstrip("/")
        self._api_key = api_key
        self._verify_ssl = bool(verify_ssl)

    def _headers(self) -> dict[str, str]:
        return {"apiKey": self._api_key, "Accept": "application/json"}

    @staticmethod
    def _payload(resp: httpx.Response) -> dict[str, Any]:
        """The vendor's JSON body, or :class:`AiLPHAError` naming the refusal."""
        if resp.status_code != 200:
            raise AiLPHAError(f"AiLPHA answered HTTP {resp.status_code}")
        try:
            body = resp.json()
        except ValueError as exc:
            raise AiLPHAError("AiLPHA answered with a body that is not JSON") from exc
        if not isinstance(body, dict):
            raise AiLPHAError("AiLPHA answered with a JSON value that is not an object")

        error = body.get("error")
        if body.get("success") is False or isinstance(error, dict):
            detail = error if isinstance(error, dict) else {}
            code = detail.get("code")
            message = str(detail.get("message") or "")[:300]
            raise AiLPHAError(f"AiLPHA refused the request: code={code} message={message}")
        return body

    async def test_connection(self) -> dict[str, Any]:
        """One alarm read of a single row: the cheapest call that proves the key.

        ``merge-alarms?$size=1`` over a 60 s window was measured at ~0.5 s on
        the live appliance, while ``es-indexs`` — the obvious "read something
        cheap" endpoint — took 8.7 s and 20.2 s on the same day and stalled past
        60 s twice. A health check cannot be built on an endpoint that jitters,
        so the probe reads the alarm stream with the row count pinned at one.

        Losing the time window is not a loss of precision: an invalid key is
        refused with ``{"error": {"code": "AuthFailed", "success":
        false}}``, which :meth:`_payload` turns into a failure, while a clock
        that disagrees with the appliance simply answers 200/``total=0``/
        ``data=[]`` — still a success, not a false alarm. The verdict is the
        transport plus the refusal envelope, never the row count.

        The 30 s timeout is the probe's own budget, not the 120 s the AiQL read
        path needs: this call returns in well under a second when the appliance
        is reachable, so a slow answer here is itself the finding.
        """
        end = _now_local()
        start = end - timedelta(seconds=60)
        try:
            async with httpx.AsyncClient(timeout=30.0, verify=self._verify_ssl) as client:
                resp = await client.get(
                    f"{self._base_url}{_ALARM_PATH}",
                    headers=self._headers(),
                    params={
                        "$page": 1,
                        "$size": 1,
                        "startTime": _format_time(start),
                        "endTime": _format_time(end),
                    },
                )
            self._payload(resp)
            return {"success": True, "connector": self.connector_id}
        except Exception as exc:  # noqa: BLE001 - every failure is a verdict, not a crash
            logger.warning("dbappsecurity_ailpha.test_connection.failed", error_type=type(exc).__name__)
            # The exception type is part of the message: some transport errors
            # (httpx.ReadTimeout is one) stringify to "" and would otherwise
            # reach the operator as a blank failure.
            return {"success": False, "connector": self.connector_id, "error": f"{type(exc).__name__}: {exc}"[:300]}

    async def fetch_alerts(self, since_seconds: int = 300) -> list[dict[str, Any]]:
        """Aggregated alarms whose ``endTime`` falls inside the poll window.

        The window is ``[now - since_seconds, now]`` on the appliance's local
        clock, which is the only clock its ``startTime``/``endTime`` strings
        speak. A refused opening page raises, so the scheduler records a failed
        poll: a source that refuses every read must not present as a quiet
        estate with nothing in the window.
        """
        end = _now_local()
        start = end - timedelta(seconds=max(1, int(since_seconds)))
        async with httpx.AsyncClient(timeout=60.0, verify=self._verify_ssl) as client:
            rows = await self._read_alarm_pages(client, start, end)
        return [self.normalize(row) for row in rows]

    async def _read_alarm_pages(self, client: httpx.AsyncClient, start: datetime, end: datetime) -> list[dict[str, Any]]:
        """Every alarm in the window, following ``$page`` until ``total``.

        A later page that fails keeps the pages already read, the way the
        shared readers in ``_paging`` do: a transient vendor error on page four
        is not a reason to discard pages one to three. Only the opening page
        raises.
        """
        rows: list[dict[str, Any]] = []
        for page in range(1, _MAX_PAGES + 1):
            resp = await client.get(
                f"{self._base_url}{_ALARM_PATH}",
                headers=self._headers(),
                params={
                    "$page": page,
                    "$size": _ALARM_PAGE_SIZE,
                    "startTime": _format_time(start),
                    "endTime": _format_time(end),
                },
            )
            try:
                body = self._payload(resp)
            except AiLPHAError as exc:
                if page == 1:
                    raise
                logger.warning("dbappsecurity_ailpha.alarm_page_failed", page=page, rows=len(rows), error=str(exc))
                return rows

            batch = body.get("data") or []
            if not isinstance(batch, list):
                raise AiLPHAError("AiLPHA returned a 'data' value that is not a list")
            rows.extend(row for row in batch if isinstance(row, dict))

            total = _as_int(body.get("total"))
            if len(batch) < _ALARM_PAGE_SIZE or (total is not None and len(rows) >= total):
                return rows

        logger.warning(
            "dbappsecurity_ailpha.alarm_page_cap_reached",
            pages=_MAX_PAGES,
            rows=len(rows),
            detail="the window was not read to the end; a later poll does not re-request these pages",
        )
        return rows

    async def query(self, unified: UnifiedQuery) -> list[dict[str, Any]]:
        """Run an AiQL search over the per-day security-log indexes.

        Raw vendor records are returned rather than normalized alerts, matching
        the Splunk / Elastic / QRadar implementations: a federated row is for
        an analyst to pivot on, not an event for the fusion engine, and the API
        layer stamps each row with the connector it came from.

        The window is split per calendar day because a single AiLPHA query
        cannot cross midnight; the row cap is applied across the shards, so a
        caller asking for ten rows does not get ten per day.

        The client timeout is 120 s rather than the 60 s an alarm poll needs:
        AiQL search on the live appliance was measured at 20-40 s per call with
        jitter across the day (``$size=25`` took 20.3 s, ``$size=200`` 37.8 s)
        and one call exceeded 60 s outright, so a 60 s budget failed at the
        edge under normal load. :meth:`fetch_alerts` keeps its 60 s because
        ``merge-alarms`` answers in ~0.5 s per page.
        """
        aiql = render_aiql(unified)
        end = _now_local()
        start = end - timedelta(seconds=int(unified.since_seconds))

        rows: list[dict[str, Any]] = []
        async with httpx.AsyncClient(timeout=120.0, verify=self._verify_ssl) as client:
            for shard_start, shard_end in _day_shards(start, end):
                if len(rows) >= unified.limit:
                    break
                rows.extend(await self._read_log_pages(client, shard_start, shard_end, aiql, unified.limit - len(rows)))
        return rows[: unified.limit]

    async def _read_log_pages(
        self,
        client: httpx.AsyncClient,
        start: datetime,
        end: datetime,
        aiql: str,
        limit: int,
    ) -> list[dict[str, Any]]:
        """Every matching row of one day shard, up to ``limit``.

        The vendor reports a ``searchId`` for a scrolling continuation; it is
        deliberately unused. ``$page`` paging is stateless, needs no cleanup,
        and covers the row counts a pivot asks for (``limit`` is capped at 1000
        upstream). A scroll would add a resource whose close a failed request
        cannot guarantee.

        The opening page is sized to the remaining quota instead of the full
        page: ``$size=200`` on the appliance costs 4.3 MB and ~38 s, while the
        same five rows at ``$size=5`` cost ~21.7 s, so a five-row pivot was
        paying for 195 rows it discarded. Later pages use the full page size
        again, and the short-page stop compares against the size actually
        requested, so a shrunken first page still means what it says.
        """
        index = f"{_LOG_INDEX_PREFIX}{start:%Y%m%d}"
        rows: list[dict[str, Any]] = []
        for page in range(1, _MAX_PAGES + 1):
            page_size = _LOG_PAGE_SIZE if page > 1 else min(_LOG_PAGE_SIZE, max(1, limit))
            resp = await client.get(
                f"{self._base_url}{_LOG_PATH}",
                headers=self._headers(),
                params={
                    "$page": page,
                    "$size": page_size,
                    "index": index,
                    "queryStr": aiql,
                    "startTime": _format_time(start),
                    "endTime": _format_time(end),
                    "orderBy": _DEFAULT_ORDER_BY,
                },
            )
            try:
                body = self._payload(resp)
            except AiLPHAError as exc:
                if page == 1:
                    raise
                logger.warning("dbappsecurity_ailpha.log_page_failed", index=index, page=page, rows=len(rows), error=str(exc))
                return rows

            batch = body.get("data") or []
            if not isinstance(batch, list):
                raise AiLPHAError("AiLPHA returned a 'data' value that is not a list")
            rows.extend(row for row in batch if isinstance(row, dict))

            total = _as_int(body.get("total"))
            if len(rows) >= limit or not batch or len(batch) < page_size or (total is not None and len(rows) >= total):
                return rows

        logger.warning(
            "dbappsecurity_ailpha.log_page_cap_reached",
            index=index,
            pages=_MAX_PAGES,
            rows=len(rows),
            detail="the shard was not read to the end; the next query re-reads it",
        )
        return rows

    def normalize(self, raw: dict[str, Any]) -> dict[str, Any]:
        """Fold either vendor record shape into the common AiSOC alert shape.

        The two reads return different things and there is no wrapper to say
        which is which: an alarm carries ``alarmName``/``threatSeverity`` and a
        roll-up's ``endTime``, a log record carries ``@timestamp`` and a
        numeric ``severity``. Dispatch is on those keys rather than on the
        caller, so re-normalising a row (the scheduler does) stays a pure
        function of the row itself.
        """
        if "alarmName" in raw or "threatSeverity" in raw:
            return self._normalize_alarm(raw)
        return self._normalize_log(raw)

    def _normalize_alarm(self, raw: dict[str, Any]) -> dict[str, Any]:
        external_id = str(raw.get("eventId") or "")
        return {
            "source": self.connector_id,
            "category": self.connector_category,
            "external_id": external_id,
            "title": str(_first(raw, "alarmName") or f"AiLPHA alarm {external_id}"),
            "description": (
                f"subCategory={raw.get('subCategory')}; modelName={raw.get('modelName')}; "
                f"eventCount={raw.get('eventCount')}; alarmStatus={raw.get('alarmStatus')}"
            ),
            "severity": _alarm_severity(raw.get("threatSeverity")),
            "hostname": _first(raw, "destAddress"),
            # Passed through exactly as the appliance wrote it: a local-time
            # string with no offset. Appending "Z" would date the alarm hours
            # away from the window it was selected by.
            "created_at": raw.get("endTime"),
            "raw_event": raw,
        }

    def _normalize_log(self, raw: dict[str, Any]) -> dict[str, Any]:
        external_id = str(raw.get("eventId") or "")
        return {
            "source": self.connector_id,
            "category": self.connector_category,
            "external_id": external_id,
            "title": str(_first(raw, "name", "ruleName") or f"AiLPHA log event {external_id}"),
            "description": (f"message={raw.get('message')}; catTechnique={raw.get('catTechnique')}; ruleType={raw.get('ruleType')}"),
            "severity": _log_severity(raw.get("severity")),
            "hostname": _first(raw, "destAddress"),
            # `@timestamp` is ISO 8601 UTC and is the honest instant; `startTime`
            # is the same event's local wall-clock string and is only used when
            # the index did not carry the former.
            "created_at": _first(raw, "@timestamp", "startTime"),
            "raw_event": raw,
        }
