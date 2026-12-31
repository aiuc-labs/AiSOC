---
title: DBAPPSecurity AiLPHA SOC
description: Pull AiLPHA alarms and run AiQL log searches (dbappsecurity_ailpha connector).
---

# DBAPPSecurity AiLPHA SOC

The **DBAPPSecurity AiLPHA SOC** connector (`dbappsecurity_ailpha`, category `siem`) reads two things from one appliance:

- **aggregated alarms** from `/openapi/v1.0/merge-alarms`, which is what the AiLPHA console shows an analyst;
- **raw security log records** through AiQL search over `/openapi/v1.0/es-list-queries`.

Both reads use the same credential and the same base URL. Alarm polling feeds the alert pipeline; AiQL search is the pivot surface an analyst or the investigation agent uses when a case needs the logs behind an alarm.

## Setup

1. In the AiLPHA console, open the **user centre** and generate a key under **open interface** (开放接口). This is the value the connector sends verbatim in the `apiKey` request header — there is no token exchange and no separate read scope to tick.
2. In **Connectors -> Add connector**, choose **DBAPPSecurity AiLPHA SOC** and fill in the appliance base URL plus that key.
3. Click **Test connection**. The test reads `/openapi/v1.0/merge-alarms` once with `$size=1` over a 60-second window and saves nothing. The alarm stream is the fast, stable surface to probe (about half a second per page, where the index listing jitters between 8 and 20 seconds and has stalled past a minute); an invalid key is still refused with a vendor error message, and a clock that disagrees with the appliance answers `total=0`, which counts as a pass rather than a false failure.
4. Save. The scheduler starts polling `/openapi/v1.0/merge-alarms` on the connector's interval.

Every call the connector makes is under `/openapi/v1.0/`. There is no other path prefix and no per-endpoint credential.

:::caution Timezone
`startTime`/`endTime` are local wall-clock strings with **no offset** (`yyyy-MM-dd HH:mm:ss`), and the raw log is partitioned into one index per local calendar day. The connectors service therefore has to run in the AiLPHA appliance's timezone: a host on UTC polling an appliance on UTC+8 will ask for the wrong day shard and read nothing.
:::

## What is pulled, and how it is paged

`GET /openapi/v1.0/merge-alarms` takes `$page`/`$size` (note the `$` — plain `page`/`size` is not the parameter), `startTime`, `endTime`, and an optional `queryStr`. The window is `[now - poll interval, now]`; the response reports `total` and the connector reads pages until it has them all, because a window that overflows one page is the normal case for an alarm console and nothing re-requests that window later.

Each alarm is one **aggregated** row: `eventCount` raw events sharing a correlation window, already modelled by the appliance (`modelName`). Normalization maps:

| AiLPHA field | AiSOC field | Notes |
|--------------|-------------|-------|
| `eventId` | `external_id` | stable per aggregated alarm |
| `alarmName` | `title` | |
| `destAddress` | `hostname` | the affected asset |
| `endTime` | `created_at` | local time string, passed through unchanged — no timezone is invented |
| `threatSeverity` | `severity` | see the table below |
| `subCategory`, `modelName`, `eventCount`, `alarmStatus` | `description` | pipe-free `key=value; …` |
| the whole record | `raw_event` | |

### Alarm severity (`threatSeverity`)

| AiLPHA value | AiSOC severity |
|--------------|----------------|
| `Critical` | `critical` |
| `High` | `high` |
| `Medium` | `medium` |
| `Low` | `low` |
| `Info` | `info` |
| anything else | `medium` |

Matching is case-insensitive. Only `Low` and `High` appear in the alarms observed so far; the whole five-tier ladder is mapped so that a deployment which starts raising `Critical` does not arrive as `medium`.

## AiQL search (QUERY_LOGS)

`GET /openapi/v1.0/es-list-queries` takes `index`, `queryStr`, `startTime`, `endTime`, `$page`, `$size` and `orderBy`, and returns `{$page, $size, total, data[], searchId}`.

**AiQL syntax is strict.** A predicate must be written `field == "value"` — double equals sign, double-quoted value. A single `=` or a `:` is rejected by the appliance with HTTP 400 rather than parsed leniently. The connector renders only that shape:

- `operator: eq` becomes `field == "value"`; every value is double-quoted, and embedded `"` and `\` are escaped;
- several predicates are joined with `AND`;
- **every other operator is refused**, and so is a free-text-only query. Neither has a verified spelling on this appliance, and a query that silently means something else is worse than one that fails at the caller.
- `limit` caps the rows returned; `orderBy` is `@timestamp desc`.

**One query window must fall inside one calendar day.** The raw security log lives in per-day indexes named `ailpha-securitylog-log-YYYYMMDD`, and a window that crosses midnight is answered with an error rather than a partial result. The connector therefore splits a wider window into day shards and issues one read per shard, each carrying its own `index` and a window inside that day. A federated pivot with a 24-hour window is thus two (sometimes three) requests, and the row cap applies across all of them.

**Scroll is not implemented.** The response carries a `searchId` that AiLPHA can scroll with; this connector pages with `$page` instead. Paging is stateless, needs no cleanup after a failed request, and covers the row counts a pivot asks for (`limit` is capped at 1000 upstream). A very large export is a job for the console, not for a federated pivot.

### Log severity (`severity`)

AiLPHA's raw log carries a numeric 0–10 severity, mapped as:

| AiLPHA `severity` | AiSOC severity |
|-------------------|----------------|
| `7`–`10` (`> 6`) | `high` |
| `4`–`6` | `medium` |
| `1`–`3` | `low` |
| `0` | `info` |
| absent / non-numeric | `medium` |

A log record's `title` is `name`, falling back to `ruleName`; `created_at` is `@timestamp` (ISO 8601 UTC) when the record carries it, falling back to the local `startTime`.

## No ATT&CK mapping

Neither payload carries a MITRE ATT&CK field. `catTechnique` and `ruleType` are AiLPHA's own taxonomy (`/Exploit/Vulnerability/CodeInjection` is a vendor category, not a technique id), so they stay in `raw_event` and in the description. The connector declares no ATT&CK-carrying capability and emits no `mitre_techniques`, rather than fabricating a mapping the appliance does not publish.

## Errors

AiLPHA refuses a request in two ways, and both are treated as failures rather than as "no rows":

- a non-2xx status;
- HTTP 200 with `{"success": false, "error": {"code", "message"}}`.

A refused opening page fails the poll, so a bad key or a wrong URL shows up as a failed sync instead of a connector that saves cleanly and never syncs. A later page that fails keeps the pages already read; the scheduler re-reads the window on the next poll.

<!-- BEGIN GENERATED FIELD REFERENCE -->

## Configuration reference

{/* Generated by scripts/generate_connector_docs.py from the connector's
    schema(). Edit the schema, not this table. */}

| Field | Label | Type | Required | Default | Notes |
|-------|-------|------|----------|---------|-------|
| `base_url` | AiLPHA URL | string | yes | — | Console or SOC gateway base URL. Every call is made under /openapi/v1.0/. |
| `api_key` | apiKey | secret | yes | — | **encrypted at rest** · Open-interface key generated in the AiLPHA user centre, sent verbatim in the apiKey request header. |
| `verify_ssl` | Verify SSL certificate | boolean | no | `True` | Disable only for an appliance presenting a self-signed certificate. |

:::note Credential handling
`api_key` is encrypted at rest by the credential vault before the row is written, and decrypted only at poll time. The value is never logged and never returned by the API. See [credential vault](../operations/credentials.md).
:::

<!-- END GENERATED FIELD REFERENCE -->
