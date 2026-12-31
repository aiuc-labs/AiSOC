"use client";

import { useEffect, useState } from "react";
import { useT2 } from "@/components/i18n/useT2";
import { apiRequest } from "@/lib/api";

type Entry = {
  id: string;
  name: string;
  reason: string;
  conditions: Record<string, string | number | boolean>;
  expires_at: string | null;
  created_by: string;
  suppressed_count: number;
};

const blank = { field: "", type: "", value: "" };
const input =
  "min-w-0 rounded border border-gray-700 bg-gray-950 px-2 py-1.5 text-sm text-gray-100";
const button = "rounded border border-gray-700 px-3 py-1.5 hover:bg-gray-800 disabled:opacity-50";

export function RuleExceptions({ ruleId }: { ruleId: string }) {
  const t2 = useT2();
  const url = `/api/v1/rules/${ruleId}/exceptions`;
  const [entries, setEntries] = useState<Entry[]>();
  const [editing, setEditing] = useState(false);
  const [rows, setRows] = useState([blank]);
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [expiry, setExpiry] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");
  const [hints, setHints] = useState<Record<string, string>>({});
  const [hintStatus, setHintStatus] = useState("");
  const listId = `exception-fields-${ruleId}`;

  function fieldType(row: typeof blank) {
    const hint = hints[row.field.trim()];
    return row.type || (hint === "Integer" || hint === "Boolean" ? hint : "Text");
  }

  useEffect(() => {
    if (!editing) return;
    let active = true;
    apiRequest<Record<string, string>>(`${url}/fields`).then(
      (fields) => {
        if (!active) return;
        setHints(fields);
        setHintStatus(
          Object.keys(fields).length
            ? t2("Suggestions and types come from recent alerts.")
            : t2("No recent fields found. Enter fields manually.")
        );
      },
      () => {
        if (active)
          setHintStatus(t2("Suggestions unavailable. Enter fields and types manually."));
      }
    );
    return () => {
      active = false;
    };
  }, [editing, t2, url]);

  useEffect(() => {
    let active = true;
    apiRequest<Entry[]>(url).then(
      (items) => {
        if (active) setEntries(items);
      },
      (err: Error) => {
        if (active) setError(err.message);
      }
    );
    return () => {
      active = false;
    };
  }, [url]);

  function change(index: number, patch: Partial<typeof blank>) {
    setError("");
    setRows(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
    setPreview("");
  }

  function reset() {
    setEditing(false);
    setName("");
    setReason("");
    setExpiry("");
    setRows([blank]);
    setPreview("");
    setError("");
  }

  async function submit(mode: "preview" | "save" | "remove", id?: string) {
    if (!entries || busy) return;
    setError("");
    setBusy(true);
    try {
      if (mode === "remove") {
        await apiRequest(`${url}/${id}`, { method: "DELETE" });
        setEntries(entries.filter((entry) => entry.id !== id));
        return;
      }
      if (mode === "save" && (!name.trim() || !reason.trim())) {
        throw new Error(
          !name.trim() && !reason.trim()
            ? t2("Enter an exception name and reason before saving.")
            : !name.trim()
              ? t2("Enter an exception name before saving.")
              : t2("Enter a reason before saving.")
        );
      }
      const conditions: Entry["conditions"] = Object.create(null);
      for (const row of rows) {
        const type = fieldType(row);
        const field = row.field.trim();
        if (!field || !row.value.trim() || field in conditions) {
          throw new Error(t2("Enter a distinct field and a value for every condition."));
        }
        if (
          type === "Integer" &&
          (!/^-?\d+$/.test(row.value) || !Number.isSafeInteger(Number(row.value)))
        ) {
          throw new Error(t2("Enter a whole number within the safe integer range."));
        }
        if (type === "Boolean" && !["true", "false"].includes(row.value)) {
          throw new Error(t2("Choose true or false for {field}.", { field }));
        }
        conditions[field] =
          type === "Integer"
            ? Number(row.value)
            : type === "Boolean"
              ? row.value === "true"
              : row.value;
      }
      if (mode === "preview") {
        const result = await apiRequest<{ scanned: number; matched: number }>(`${url}/preview`, {
          method: "POST",
          body: JSON.stringify({ conditions }),
        });
        setPreview(
          result.scanned
            ? t2("{matched} of {scanned} recent alerts matched.", {
                matched: result.matched,
                scanned: result.scanned,
              })
            : t2("No alerts for this rule in the last 30 days.")
        );
      } else {
        const body = JSON.stringify({
          name: name.trim(),
          reason: reason.trim(),
          conditions,
          expires_at: expiry ? new Date(expiry).toISOString() : null,
        });
        const saved = await apiRequest<Entry>(url, { method: "POST", body });
        setEntries([...entries, saved]);
        reset();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t2("Exception request failed."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-label={t2("Rule exceptions")}
      className="space-y-3 rounded-lg border border-gray-800 p-4 text-xs text-gray-300"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">
          {t2("Exceptions")}
          {entries && entries.length > 0 && (
            <span className="ml-2 text-sky-300">
              {t2("{count} suppressed", {
                count: entries
                  .reduce((sum, entry) => sum + entry.suppressed_count, 0)
                  .toLocaleString(),
              })}
            </span>
          )}
        </h3>
        {!editing && entries && (
          <button
            type="button"
            className={button}
            disabled={busy}
            onClick={() => {
              setHints({});
              setHintStatus(t2("Loading field suggestions…"));
              setEditing(true);
            }}
          >
            {t2("Add exception")}
          </button>
        )}
      </div>
      <p>
        {t2(
          "Suppress this rule for this tenant when all conditions in any one exception match. Changes apply on the next engine refresh."
        )}
      </p>
      {entries?.map((entry) => (
        <div key={entry.id} className="space-y-1 break-words border-t border-gray-800 pt-2">
          <button
            type="button"
            className={`${button} float-right`}
            disabled={busy}
            aria-label={t2("Remove {name}", { name: entry.name })}
            onClick={() => void submit("remove", entry.id)}
          >
            {t2("Remove")}
          </button>
          <strong>{entry.name}</strong> · {entry.reason}
          <p className="text-sky-300">
            {t2("{count} live matches suppressed", {
              count: entry.suppressed_count.toLocaleString(),
            })}
          </p>
          <p className="font-mono">
            {Object.entries(entry.conditions)
              .map(([key, value]) => `${key} = ${JSON.stringify(value)}`)
              .join(" AND ")}
          </p>
          <p>
            {t2("Added by {name}", { name: entry.created_by })} ·{" "}
            {entry.expires_at
              ? t2("Expiration: {when}", {
                  when: new Date(entry.expires_at).toLocaleString(),
                })
              : t2("Never expires")}
          </p>
        </div>
      ))}
      {editing && (
        <fieldset disabled={busy} className="flex min-w-0 flex-col gap-2">
          <label htmlFor={`${listId}-name`}>{t2("Exception name (required to save)")}</label>
          <input
            id={`${listId}-name`}
            maxLength={256}
            className={input}
            aria-label={t2("Exception name")}
            placeholder={t2("Exception name")}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
          />
          <label htmlFor={`${listId}-reason`}>{t2("Reason (required to save)")}</label>
          <input
            id={`${listId}-reason`}
            maxLength={256}
            className={input}
            aria-label={t2("Reason")}
            placeholder={t2("Reason for suppressing alerts")}
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setError("");
            }}
          />
          <p>
            {t2("Exact matches only.")} {hintStatus}
          </p>
          <datalist id={listId}>
            {Object.keys(hints)
              .sort()
              .map((field) => (
                <option key={field} value={field}>
                  {hints[field]}
                </option>
              ))}
          </datalist>
          {rows.map((row, i) => (
            <div className="flex flex-wrap items-center gap-2" key={i}>
              <input
                className={`${input} flex-1`}
                aria-label={t2("Field {index}", { index: i + 1 })}
                placeholder={t2("Field")}
                list={listId}
                autoComplete="off"
                value={row.field}
                onChange={(e) => change(i, { field: e.target.value, type: "", value: "" })}
              />
              <span>{t2("equals")}</span>
              <select
                className={input}
                aria-label={t2("Type {index}", { index: i + 1 })}
                value={fieldType(row)}
                onChange={(e) => change(i, { type: e.target.value, value: "" })}
              >
                <option>Text</option>
                <option>Integer</option>
                <option>Boolean</option>
              </select>
              {fieldType(row) === "Boolean" ? (
                <select
                  className={input}
                  aria-label={t2("Value {index}", { index: i + 1 })}
                  value={row.value}
                  onChange={(e) => change(i, { value: e.target.value })}
                >
                  <option value="">{t2("Choose…")}</option>
                  <option>true</option>
                  <option>false</option>
                </select>
              ) : (
                <input
                  className={`${input} flex-1`}
                  aria-label={t2("Value {index}", { index: i + 1 })}
                  placeholder={t2("Value")}
                  value={row.value}
                  onChange={(e) => change(i, { value: e.target.value })}
                />
              )}
              {rows.length > 1 && (
                <button
                  type="button"
                  className={button}
                  aria-label={t2("Remove condition {index}", { index: i + 1 })}
                  onClick={() => {
                    setRows(rows.filter((_, index) => index !== i));
                    setPreview("");
                  }}
                >
                  ×
                </button>
              )}
              {hints[row.field.trim()] === "Mixed" && (
                <p className="w-full">
                  {t2("Multiple types observed. Choose the type in your event.")}
                </p>
              )}
            </div>
          ))}
          <button
            type="button"
            className={`${button} self-start`}
            disabled={rows.length >= 16}
            onClick={() => {
              setRows([...rows, blank]);
              setPreview("");
            }}
          >
            {t2("Add condition")}
          </button>
          <label>
            {t2("Expires (local time, optional)")}{" "}
            <input
              className={input}
              type="datetime-local"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
            />
          </label>
          <p>
            {t2("Preview checks up to 500 recent alerts for this rule over the last 30 days.")}
          </p>
          {preview && <p role="status">{preview}</p>}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={button} onClick={() => void submit("preview")}>
              {t2("Preview impact")}
            </button>
            <button
              type="button"
              className={`${button} bg-sky-800 text-white`}
              onClick={() => void submit("save")}
            >
              {t2("Save exception")}
            </button>
            <button type="button" className={button} onClick={reset}>
              {t2("Cancel")}
            </button>
          </div>
        </fieldset>
      )}
      {error && (
        <p role="alert" className="text-red-300">
          {error}
        </p>
      )}
    </section>
  );
}
