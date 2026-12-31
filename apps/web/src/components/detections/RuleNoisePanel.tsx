'use client';

import useSWR from 'swr';

import { useT2 } from '@/components/i18n/useT2';
import { ErrorState } from '@/components/ui/ErrorState';
import { Skeleton } from '@/components/ui/Skeleton';
import { tuningApi, type RuleNoiseEntry, type RuleNoiseResponse } from '@/lib/api';

/**
 * Per-rule noise for every rule that raised an alert in the window, whichever
 * engine fired it. The workbench above lists the tenant's rule rows; this
 * table also covers fusion's threshold and sequence rules, which have no row.
 */
export default function RuleNoisePanel({ windowDays = 30 }: { windowDays?: number }) {
  const t2 = useT2();
  const { data, error, isLoading } = useSWR<RuleNoiseResponse>(['rule-noise', windowDays], () =>
    tuningApi.noise(windowDays),
  );

  return (
    <section className="rounded-xl border border-gray-800/60 bg-gray-900/40" aria-labelledby="rule-noise-heading">
      <header className="flex items-baseline justify-between px-5 py-4 border-b border-gray-800/60">
        <div>
          <h2 id="rule-noise-heading" className="text-lg font-semibold text-white">
            {t2('Rule noise')}
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {t2(
              'Fires and decided false-positive rate per rule over the last {windowDays} days. A rule is a suppression candidate at 90% or more false positives over at least 10 decided alerts, with no true positive.',
              { windowDays },
            )}
          </p>
        </div>
        {data ? (
          <p className="text-xs text-gray-400" data-testid="rule-noise-totals">
            {t2(
              data.suppression_candidates === 1
                ? '{fires} fires · {candidates} suppression candidate'
                : '{fires} fires · {candidates} suppression candidates',
              {
                fires: data.total_fires.toLocaleString(),
                candidates: data.suppression_candidates,
              },
            )}
          </p>
        ) : null}
      </header>
      {error ? (
        <div className="p-5">
          <ErrorState title={t2('Could not load rule noise')} error={error} />
        </div>
      ) : isLoading || !data ? (
        <div className="p-5 space-y-2">
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-full h-4" />
        </div>
      ) : data.rules.length === 0 ? (
        <p className="p-5 text-sm text-gray-400">{t2('No rule raised an alert in this window.')}</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-gray-500">
              <th className="px-5 py-2 font-medium">{t2('Rule')}</th>
              <th className="px-5 py-2 font-medium text-right">{t2('Fires')}</th>
              <th className="px-5 py-2 font-medium text-right">{t2('Decided')}</th>
              <th className="px-5 py-2 font-medium text-right">{t2('False positive rate')}</th>
              <th className="px-5 py-2 font-medium text-right">{t2('Last fired')}</th>
            </tr>
          </thead>
          <tbody>
            {data.rules.map((rule) => (
              <NoiseRow key={rule.rule_id} rule={rule} />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

function NoiseRow({ rule }: { rule: RuleNoiseEntry }) {
  const t2 = useT2();
  return (
    <tr className="border-t border-gray-800/40" data-testid={`rule-noise-row-${rule.rule_id}`}>
      <td className="px-5 py-2 align-top">
        <span className="text-white">{rule.rule_name || rule.rule_id}</span>
        {rule.rule_name ? <span className="block text-[11px] text-gray-500">{rule.rule_id}</span> : null}
        {rule.suppression_candidate ? (
          <span className="mt-1 inline-block px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider border border-amber-500/40 text-amber-300">
            {t2('Suppression candidate')}
          </span>
        ) : null}
      </td>
      <td className="px-5 py-2 align-top text-right text-gray-300">{rule.fires.toLocaleString()}</td>
      <td className="px-5 py-2 align-top text-right text-gray-300">{rule.decided.toLocaleString()}</td>
      <td className="px-5 py-2 align-top text-right text-gray-300">
        {rule.fp_rate === null ? (
          <span className="text-xs text-gray-500">{t2('not measured')}</span>
        ) : (
          `${(rule.fp_rate * 100).toFixed(1)}%`
        )}
      </td>
      <td className="px-5 py-2 align-top text-right text-gray-400">
        {rule.last_fired ? new Date(rule.last_fired).toLocaleDateString() : '—'}
      </td>
    </tr>
  );
}
