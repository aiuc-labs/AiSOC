'use client';

/**
 * Per-analyst workload.
 *
 * Depth 9.3 (parity 5.6 remainder). There was no workload surface anywhere:
 * a lead could not answer "who is carrying what" without reading the case
 * list by hand.
 *
 * The honesty rules this panel exists under, each one a defect this
 * repository has shipped:
 *
 * - **No `fallbackData`.** Setting it disables revalidation, so a mock stops
 *   being a first paint and becomes what the view *shows*. There is no mock
 *   here at all, and the first paint is a loading state.
 * - **`mean_hours_to_close: null` renders as "no data", never `0.0`.** A
 *   zero there reads as "closed instantly", which is the opposite of what it
 *   means, and that exact confusion left two console figures wrong for
 *   months.
 * - **Every mean shows the count it was taken over.** A mean over three
 *   cases and a mean over three hundred are different claims.
 * - **An error says it is an error.** No invented rows, no empty list
 *   standing in for a failed fetch.
 */

import useSWR from 'swr';

import { useT2 } from '@/components/i18n/useT2';
import { caseDepthApi, type AnalystWorkloadRow } from '@/lib/api';

function MeanToClose({ row }: { row: AnalystWorkloadRow }) {
  const t2 = useT2();
  if (row.mean_hours_to_close === null) {
    return (
      <span
        className="text-gray-600"
        title={t2('This analyst has closed no cases in the window, so there is nothing to average.')}
      >
        {t2('no data')}
      </span>
    );
  }
  return (
    <span className="text-gray-300">
      {row.mean_hours_to_close.toFixed(1)}h{' '}
      <span className="text-gray-600 text-[11px]">{t2('over {count}', { count: row.mean_over_cases })}</span>
    </span>
  );
}

export function AnalystWorkload({ days = 30 }: { days?: number }) {
  const t2 = useT2();
  const { data, error, isLoading } = useSWR(['case-workload', days], () => caseDepthApi.workload(days), {
    refreshInterval: 60_000,
  });

  return (
    <section
      className="bg-gray-900/60 border border-gray-800/60 rounded-xl overflow-hidden"
      aria-label={t2('Analyst workload')}
    >
      <header className="px-4 py-3 border-b border-gray-800/60 flex items-baseline justify-between">
        <h2 className="text-sm font-semibold text-gray-200">{t2('Analyst workload')}</h2>
        <span className="text-[11px] text-gray-500">{t2('last {count} days', { count: days })}</span>
      </header>

      {isLoading ? (
        <p className="px-4 py-6 text-xs text-gray-500">{t2('Loading…')}</p>
      ) : error ? (
        <p className="px-4 py-6 text-xs text-red-400" role="alert">
          {t2("Couldn't load workload. The cases API didn't respond.")}
        </p>
      ) : !data || data.analysts.length === 0 ? (
        <p className="px-4 py-6 text-xs text-gray-500">
          {t2('No case has an assignee in this window, so there is no workload to show.')}
          {data
            ? t2(' {count} open case(s) are unassigned.', { count: data.unassigned.open_cases })
            : ''}
        </p>
      ) : (
        <table className="w-full text-xs">
          <thead>
            <tr className="text-gray-500 border-b border-gray-800/60">
              <th className="text-left font-normal px-4 py-2">{t2('Analyst')}</th>
              <th className="text-right font-normal px-3 py-2">{t2('Open', undefined, 'case')}</th>
              <th className="text-right font-normal px-3 py-2">{t2('High / critical')}</th>
              <th className="text-right font-normal px-3 py-2">{t2('Overdue')}</th>
              <th className="text-right font-normal px-3 py-2">{t2('Closed')}</th>
              <th className="text-right font-normal px-4 py-2">{t2('Mean to close')}</th>
            </tr>
          </thead>
          <tbody>
            {data.analysts.map((row) => (
              <tr key={row.analyst} className="border-b border-gray-800/30 last:border-0">
                <td className="px-4 py-2 text-gray-200 truncate max-w-[14rem]">{row.analyst}</td>
                <td className="px-3 py-2 text-right text-gray-300">{row.open_cases}</td>
                <td className="px-3 py-2 text-right text-orange-300">{row.open_high_or_critical}</td>
                <td className="px-3 py-2 text-right text-red-300">{row.overdue}</td>
                <td className="px-3 py-2 text-right text-gray-400">{row.closed_cases}</td>
                <td className="px-4 py-2 text-right">
                  <MeanToClose row={row} />
                </td>
              </tr>
            ))}
            {data.unassigned.open_cases > 0 && (
              <tr className="border-t border-gray-800/60 bg-gray-900/40">
                <td className="px-4 py-2 text-gray-500 italic">{t2('Unassigned')}</td>
                <td className="px-3 py-2 text-right text-gray-300">{data.unassigned.open_cases}</td>
                <td className="px-3 py-2 text-right text-orange-300">{data.unassigned.open_high_or_critical}</td>
                <td className="px-3 py-2 text-right text-gray-600">—</td>
                <td className="px-3 py-2 text-right text-gray-600">—</td>
                <td className="px-4 py-2 text-right text-gray-600">—</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </section>
  );
}
