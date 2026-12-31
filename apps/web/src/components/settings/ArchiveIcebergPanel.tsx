"use client";

/**
 * The archive as an Apache Iceberg table.
 *
 * Once a month of the archive is verified it joins this table, which any
 * Iceberg engine can open from its metadata location. "No table yet" is said
 * as such; a failed commit shows its reason beside the table that still reads.
 */

import { useState } from "react";
import useSWR, { mutate } from "swr";
import { apiFetch, apiHeaders } from "@/lib/api";
import { useT2 } from "@/components/i18n/useT2";

export const ARCHIVE_ICEBERG_URL = "/api/v1/lake/iceberg";

interface IcebergState {
  metadataLocation: string | null;
  months: string[];
  rowCount: number | null;
  lastRegisteredAt: string | null;
  lastError: string | null;
  read: Record<string, string> | null;
}

async function getJson<T>(url: string): Promise<T> {
  const res = await apiFetch(url, { baseUrl: "", headers: apiHeaders() });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return (await res.json()) as T;
}

export function ArchiveIcebergPanel() {
  const t2 = useT2();
  const { data, error } = useSWR<IcebergState>(ARCHIVE_ICEBERG_URL, getJson);
  const [message, setMessage] = useState<string | null>(null);

  async function register() {
    setMessage(null);
    const res = await apiFetch(`${ARCHIVE_ICEBERG_URL}/register`, {
      baseUrl: "",
      method: "POST",
      headers: apiHeaders(),
    });
    if (!res.ok) {
      const detail = await res.json().catch(() => null);
      setMessage(
        res.status === 403
          ? t2("This needs settings:write.")
          : t2("Not registered: {reason}", {
              reason: typeof detail?.detail === "string" ? detail.detail : res.status,
            })
      );
    } else {
      const body = await res.json();
      setMessage(
        body.added?.length
          ? t2("Added {months}.", { months: body.added.join(", ") })
          : t2("Every verified month is already in the table.")
      );
    }
    void mutate(ARCHIVE_ICEBERG_URL);
  }

  return (
    <section
      aria-labelledby="archive-iceberg-heading"
      className="mt-6 rounded-lg border border-gray-800 bg-gray-900/60 p-4 text-sm space-y-3"
    >
      <div>
        <h3 id="archive-iceberg-heading" className="text-base font-semibold text-gray-100">
          {t2("Archive as an Iceberg table")}
        </h3>
        <p className="text-gray-500 mt-1">
          {t2(
            "Each verified month of the archive is added to an Apache Iceberg table in your bucket, so any Iceberg engine can read it without AiSOC."
          )}
        </p>
      </div>
      {error ? (
        <p className="text-red-400">
          {t2("Could not load the Iceberg table ({detail}).", {
            detail: String(error.message),
          })}
        </p>
      ) : !data ? null : data.metadataLocation ? (
        <div className="space-y-2">
          <p className="text-gray-300">
            {t2("{months} months, {rows} rows", {
              months: data.months.length,
              rows: (data.rowCount ?? 0).toLocaleString(),
            })}
            {data.lastRegisteredAt
              ? t2(", last added {when}", {
                  when: new Date(data.lastRegisteredAt).toLocaleString(),
                })
              : ""}
          </p>
          <p className="text-gray-400 break-all">
            {t2("Metadata:")} <code>{data.metadataLocation}</code>
          </p>
          {data.read?.duckdb && (
            <p className="text-gray-500 break-all">
              {t2("Read it:")} <code>{data.read.duckdb}</code>
            </p>
          )}
        </div>
      ) : (
        <p className="text-gray-500">
          {t2("No table yet: it is created when the first archived month is verified.")}
        </p>
      )}
      {data?.lastError && (
        <p className="text-amber-300">
          {t2("Last commit failed: {detail}", { detail: data.lastError })}
        </p>
      )}
      <button
        type="button"
        onClick={() => void register()}
        className="rounded-lg bg-gray-800 px-3 py-1.5 text-xs font-medium text-gray-200"
      >
        {t2("Add verified months now")}
      </button>
      {message && <p className="text-gray-300">{message}</p>}
    </section>
  );
}
