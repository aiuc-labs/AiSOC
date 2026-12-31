"use client";

/**
 * Each rule's precision here beside the pooled figure across deployments.
 *
 * Precision is valid detections over valid detections plus false positives,
 * from analysts' verdicts. "Not enough verdicts" and "not published" are
 * said as such, never shown as 0. The opt-in switch and a preview of exactly
 * what this tenant would contribute sit above the table, so consent is given
 * with the payload in view.
 */

import { useState } from "react";
import useSWR, { mutate } from "swr";
import { useT2 } from "@/components/i18n/useT2";
import { apiFetch, apiHeaders } from "@/lib/api";

export const SHARING_URL = "/api/v1/community/precision/sharing";
export const PREVIEW_URL = "/api/v1/community/precision/preview";
export const RULES_URL = "/api/v1/community/precision/rules";

interface Sharing {
  enabled: boolean;
  collectorUrl: string | null;
  minDecidedToShare: number;
  lastPublishedAt: string | null;
  lastPublishError: string | null;
  lastFetchedAt: string | null;
  lastFetchError: string | null;
}

interface PreviewRule {
  rule: string;
  decided: number;
  falsePositives: number;
  validDetections: number;
}

interface RuleRow {
  ruleId: string;
  ruleName: string | null;
  communityKey: string | null;
  decided: number;
  precision: number | null;
  community: { precision: number | null; deployments: number; decided: number } | null;
}

async function getJson<T>(url: string): Promise<T> {
  const res = await apiFetch(url, { baseUrl: "", headers: apiHeaders() });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return (await res.json()) as T;
}

export function CommunityPrecisionPanel() {
  const t2 = useT2();
  const sharing = useSWR<Sharing>(SHARING_URL, getJson);
  const preview = useSWR<{ rules: PreviewRule[] }>(PREVIEW_URL, getJson);
  const rules = useSWR<{ communityFetchedAt: string | null; items: RuleRow[] }>(RULES_URL, getJson);
  const [message, setMessage] = useState<string | null>(null);

  const pct = (value: number | null): string =>
    value === null ? t2("no verdicts") : `${Math.round(value * 100)}%`;

  async function toggle() {
    if (!sharing.data) return;
    setMessage(null);
    const res = await apiFetch(SHARING_URL, {
      baseUrl: "",
      method: "PUT",
      headers: { ...apiHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: !sharing.data.enabled }),
    });
    if (!res.ok) {
      setMessage(
        res.status === 403
          ? t2("Changing this needs settings:write.")
          : t2("Not saved ({status}).", { status: res.status })
      );
      return;
    }
    void mutate(SHARING_URL);
    void mutate(PREVIEW_URL);
  }

  const items = Array.isArray(rules.data?.items) ? rules.data.items : [];
  const previewRules = Array.isArray(preview.data?.rules) ? preview.data.rules : [];
  const floor = sharing.data?.minDecidedToShare ?? 5;

  return (
    <section
      aria-labelledby="community-precision-heading"
      className="rounded-lg border border-gray-800 bg-gray-900/60 p-4 text-sm space-y-3"
    >
      <div>
        <h2 id="community-precision-heading" className="text-lg font-semibold text-gray-100">
          {t2("Rule precision, here and across deployments")}
        </h2>
        <p className="text-gray-500 mt-1">
          {t2(
            "Precision is valid detections over valid detections plus false positives, from your analysts' verdicts. Opting in shares counts for shipped rules only, never your own rules, alert content or entities."
          )}
        </p>
      </div>

      {sharing.error ? (
        <p className="text-red-400">
          {t2("Could not load the sharing setting ({reason}).", {
            reason: String(sharing.error.message),
          })}
        </p>
      ) : sharing.data ? (
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-gray-300">
            <input type="checkbox" checked={sharing.data.enabled} onChange={() => void toggle()} />
            {t2("Share this tenant's verdict counts on shipped rules")}
          </label>
          <p className="text-gray-500">
            {sharing.data.collectorUrl
              ? t2("Exchanged with {collector}", { collector: sharing.data.collectorUrl }) +
                (sharing.data.lastFetchedAt
                  ? t2(", last read {when}", {
                      when: new Date(sharing.data.lastFetchedAt).toLocaleString(),
                    })
                  : t2(", not yet read"))
              : t2(
                  "This deployment is not connected to a community collector, so nothing is exchanged."
                )}
          </p>
          {sharing.data.lastPublishError && (
            <p className="text-amber-300">
              {t2("Last publish failed: {reason}", { reason: sharing.data.lastPublishError })}
            </p>
          )}
        </div>
      ) : null}
      {message && <p className="text-red-400">{message}</p>}

      {preview.data && (
        <details className="text-gray-400">
          <summary className="cursor-pointer">
            {t2("What this tenant contributes ({count} rules)", { count: previewRules.length })}
          </summary>
          <p className="mt-1 text-gray-500">
            {t2(
              "Summed with other opted-in tenants here; a rule is sent only with {count} or more verdicts in total.",
              { count: floor }
            )}
          </p>
          <ul className="mt-1">
            {previewRules.map((r) => (
              <li key={r.rule}>
                {t2(
                  "{rule}: {decided} decided, {valid} valid, {falsePositives} false positive",
                  {
                    rule: r.rule,
                    decided: r.decided,
                    valid: r.validDetections,
                    falsePositives: r.falsePositives,
                  }
                )}
              </li>
            ))}
          </ul>
        </details>
      )}

      {rules.error ? (
        <p className="text-red-400">
          {t2("Could not load rule precision ({reason}).", {
            reason: String(rules.error.message),
          })}
        </p>
      ) : rules.data && items.length === 0 ? (
        <p className="text-gray-500">{t2("No rule has fired in the last 30 days.")}</p>
      ) : items.length > 0 ? (
        <table className="w-full text-left">
          <thead className="text-gray-500">
            <tr>
              <th className="py-1 font-medium">{t2("Rule")}</th>
              <th className="py-1 font-medium">{t2("Here")}</th>
              <th className="py-1 font-medium">{t2("Across deployments")}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.ruleId} className="border-t border-gray-800">
                <td className="py-1 text-gray-200">{r.ruleName ?? r.ruleId}</td>
                <td className="py-1 text-gray-300">
                  {pct(r.precision)}{" "}
                  <span className="text-gray-500">
                    {t2("({count} decided)", { count: r.decided })}
                  </span>
                </td>
                <td className="py-1 text-gray-300">
                  {r.community
                    ? pct(r.community.precision) +
                      " " +
                      t2("({deployments} deployments, {decided} decided)", {
                        deployments: r.community.deployments,
                        decided: r.community.decided,
                      })
                    : r.communityKey
                      ? t2("not published")
                      : t2("your own rule, not pooled")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </section>
  );
}
