"use client";

import useSWR from "swr";
import { agenticApi, type AgenticMaturity } from "@/lib/api";
import { useT2 } from "@/components/i18n/useT2";

function Bar({ level }: { level: number | null }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-2 w-5 rounded-sm ${level !== null && level >= i ? "bg-emerald-400" : "bg-gray-700"}`}
        />
      ))}
    </span>
  );
}

/** Readiness against AI attack agents, measured from what is configured and seen. */
export function ReadinessPanel() {
  const t2 = useT2();
  const { data, error } = useSWR<AgenticMaturity>("agentic-maturity", () => agenticApi.maturity(), {
    shouldRetryOnError: false,
  });
  if (error) return <p className="text-sm text-fg-muted">{t2("Readiness could not be measured.")}</p>;
  if (!data) return <p className="text-sm text-fg-muted">{t2("Measuring readiness…")}</p>;
  return (
    <section
      aria-label={t2("Readiness against AI attack agents")}
      className="space-y-3 rounded-lg border border-border-subtle p-4"
    >
      <div className="flex flex-wrap items-baseline gap-3">
        <h2 className="text-sm font-semibold text-fg-primary">
          {t2("Readiness against AI attack agents")}
        </h2>
        <span className="text-lg font-semibold text-fg-primary">{data.score}/100</span>
        <span className="text-xs text-fg-muted">
          {
            t2("{stage}, over {measured} of {total} dimensions measured", {
              stage: data.stage,
              measured: data.measured,
              total: data.of,
            })
          }
        </span>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {data.dimensions.map((d) => (
          <li key={d.key} className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-fg-primary">
              <Bar level={d.level} />
              <span>{d.label}</span>
              <span className="text-xs text-fg-muted">
                {d.level === null ? t2("not measured") : `${d.level}/${d.of}`}
              </span>
            </div>
            <p className="text-xs text-fg-muted">{d.evidence.join("; ")}</p>
            {d.next_step ? (
              <p className="text-xs text-amber-200">
                {t2("Next: {step}", { step: d.next_step })}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
