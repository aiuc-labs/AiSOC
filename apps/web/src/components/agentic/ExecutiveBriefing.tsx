"use client";

import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { agenticApi, type AgenticBriefing } from "@/lib/api";
import { useT2 } from "@/components/i18n/useT2";

const PERIODS = [7, 30, 90] as const;

function duration(seconds: number | null, t2: ReturnType<typeof useT2>): string {
  if (seconds === null) return t2("Not measured");
  if (seconds < 120) return t2("{count} seconds", { count: Math.round(seconds) });
  if (seconds < 7200) return t2("{count} minutes", { count: Math.round(seconds / 60) });
  return t2("{count} hours", { count: (seconds / 3600).toFixed(1) });
}

function Figure({ label, value, tone }: { label: string; value: string | number; tone?: string }) {
  return (
    <div className="rounded-lg border border-border-subtle p-3">
      <div className="text-xs text-fg-muted">{label}</div>
      <div className={`mt-1 text-lg font-semibold ${tone ?? "text-fg-primary"}`}>{value}</div>
    </div>
  );
}

function download(b: AgenticBriefing) {
  const blob = new Blob([b.markdown], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ai-attack-agents-briefing-${b.period.to.slice(0, 10)}.md`;
  link.click();
  URL.revokeObjectURL(url);
}

/** One page for leadership: attacked, stopped and how fast, what is exposed, our own AI, and the decisions. */
export function ExecutiveBriefing() {
  const t2 = useT2();
  const [days, setDays] = useState<(typeof PERIODS)[number]>(7);
  const { data, error, isLoading } = useSWR(
    ["agentic-briefing", days],
    () => agenticApi.briefing(days),
    { shouldRetryOnError: false }
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6 print:p-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-fg-primary">
            {t2("AI attack agents: executive briefing")}
          </h1>
          <p className="mt-0.5 text-sm text-fg-muted print:hidden">
            {t2("Every figure is counted from this tenant's rows. Anything that could not be measured says so.")}{" "}
            <Link href="/agentic" className="text-accent hover:underline">
              {t2("Back to AI attack agents")}
            </Link>
          </p>
        </div>
        <div className="flex gap-2 print:hidden">
          <label className="text-xs text-fg-muted">
            <span className="sr-only">{t2("Period")}</span>
            <select
              value={days}
              onChange={(e) => setDays(Number(e.target.value) as (typeof PERIODS)[number])}
              className="rounded border border-border-subtle bg-transparent px-2 py-1 text-sm text-fg-primary"
            >
              {PERIODS.map((p) => (
                <option key={p} value={p}>
                  {t2("Last {days} days", { days: p })}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            disabled={!data}
            onClick={() => data && void navigator.clipboard?.writeText(data.markdown)}
            className="rounded border border-border-subtle px-2 py-1 text-sm text-fg-primary disabled:opacity-50"
          >
            {t2("Copy as text")}
          </button>
          <button
            type="button"
            disabled={!data}
            onClick={() => data && download(data)}
            className="rounded border border-border-subtle px-2 py-1 text-sm text-fg-primary disabled:opacity-50"
          >
            {t2("Download")}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded border border-border-subtle px-2 py-1 text-sm text-fg-primary"
          >
            {t2("Print")}
          </button>
        </div>
      </div>

      {isLoading ? (
        <p className="text-sm text-fg-muted">{t2("Building the briefing…")}</p>
      ) : error || !data ? (
        <p aria-live="polite" className="text-sm text-fg-muted">
          {t2("The briefing could not be built{detail}. Nothing is shown in its place.", {
            detail: error instanceof Error ? `: ${error.message}` : "",
          })}
        </p>
      ) : (
        <>
          <p className="text-base font-medium text-fg-primary">{data.headline}</p>

          <section aria-label={t2("Were we attacked by AI agents?")} className="space-y-2">
            <h2 className="text-sm font-semibold text-fg-primary">
              {t2("Were we attacked by AI agents?")}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Figure
                label={t2("AI attack agents")}
                value={data.agents.ai_agents}
                tone={data.agents.ai_agents ? "text-red-300" : undefined}
              />
              <Figure label={t2("Confirmed by behaviour")} value={data.agents.confirmed} />
              <Figure label={t2("Automated, not reasoning")} value={data.agents.automated} />
              <Figure label={t2("Our own authorised tests")} value={data.agents.authorised_tests} />
            </div>
          </section>

          <section aria-label={t2("Did we stop them?")} className="space-y-2">
            <h2 className="text-sm font-semibold text-fg-primary">
              {t2("Did we stop them, and how fast?")}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Figure
                label={t2("Contained")}
                value={data.response.ai_agents_contained}
                tone="text-emerald-300"
              />
              <Figure
                label={t2("Not contained")}
                value={data.response.ai_agents_not_contained}
                tone={data.response.ai_agents_not_contained ? "text-red-300" : undefined}
              />
              <Figure
                label={t2("Median time to contain")}
                value={duration(data.response.median_time_to_contain_seconds, t2)}
              />
              <Figure
                label={t2("Faster than the attacker")}
                value={
                  data.response.ahead_of_attacker_rate === null
                    ? t2("Not measured")
                    : `${Math.round(data.response.ahead_of_attacker_rate * 100)}%`
                }
              />
            </div>
            {data.response.furthest_stage_uncontained ? (
              <p className="text-sm text-fg-primary">
                {t2("The furthest an uncontained agent got:")}{" "}
                <span className="text-red-200">{data.response.furthest_stage_uncontained}</span>.
              </p>
            ) : null}
          </section>

          <section aria-label={t2("What would an AI agent reach first?")} className="space-y-2">
            <h2 className="text-sm font-semibold text-fg-primary">
              {t2("What would an AI agent reach first?")}
            </h2>
            {data.exposure.measured ? (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <Figure
                    label={t2("Critical exposure")}
                    value={data.exposure.critical ?? t2("Not measured")}
                  />
                  <Figure label={t2("High exposure")} value={data.exposure.high ?? t2("Not measured")} />
                  <Figure label={t2("Assets scored")} value={data.exposure.assets_scored} />
                </div>
                <ul className="list-disc pl-5 text-sm text-fg-primary">
                  {data.exposure.top.map((a) => (
                    <li key={a.name}>
                      {a.name} <span className="text-xs text-fg-muted">{a.band}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="text-sm text-fg-muted">
                {t2("Not measured: no exposed asset has been discovered and scored. Run attack surface discovery to fill this in.")}
              </p>
            )}
          </section>

          <section aria-label={t2("Are our own AI tools a way in?")} className="space-y-2">
            <h2 className="text-sm font-semibold text-fg-primary">
              {t2("Are our own AI tools a way in?")}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Figure label={t2("AI tools nobody reviewed")} value={data.own_ai.unreviewed_ai_assets} />
              <Figure label={t2("Refused but still running")} value={data.own_ai.refused_still_running} />
              <Figure
                label={t2("Attempts to instruct our triage agent")}
                value={data.own_ai.prompt_infections}
              />
            </div>
          </section>

          <section aria-label={t2("How ready are we?")} className="space-y-2">
            <h2 className="text-sm font-semibold text-fg-primary">{t2("How ready are we?")}</h2>
            <p className="text-sm text-fg-primary">
              {t2("Readiness {score}/100 ({stage}), over {measured} of {total} dimensions measured.", {
                score: data.readiness.score,
                stage: data.readiness.stage,
                measured: data.readiness.measured,
                total: data.readiness.of,
              })}
            </p>
            {data.readiness.next_steps.length ? (
              <ul className="list-disc pl-5 text-sm text-fg-primary">
                {data.readiness.next_steps.map((s) => (
                  <li key={s.key}>
                    {s.label}: {s.step}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>

          <section aria-label={t2("Decisions")} className="space-y-2">
            <h2 className="text-sm font-semibold text-fg-primary">{t2("Decisions")}</h2>
            {data.decisions.length ? (
              <ol className="list-decimal space-y-1 pl-5 text-sm text-fg-primary">
                {data.decisions.map((d) => (
                  <li key={d.kind}>
                    <span className="font-medium">{d.title}.</span> {d.detail}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-fg-muted">{t2("None this period.")}</p>
            )}
          </section>
        </>
      )}
    </div>
  );
}
