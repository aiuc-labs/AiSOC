'use client';

/**
 * Response actions the agent has stopped on, waiting for a human.
 *
 * The agent pauses before a high-risk action — isolate a host, disable an
 * account, revoke a session — and writes an approval request. Until someone
 * decides, the containment has not happened. An approval sitting unnoticed
 * for two hours is an incident still running, so the count and the age of the
 * oldest one belong on an operations dashboard rather than only inside the
 * on-call queue.
 *
 * Deciding happens on `/responder/approvals`, which already does it properly
 * (full context, deny-with-comment, optimistic reconciliation). This panel
 * links there rather than growing a cramped second approve button: a
 * one-tap irreversible action in a dashboard tile is a worse affordance than
 * a link to the surface built for it.
 */

import useSWR from 'swr';
import Link from 'next/link';
import { clsx } from 'clsx';
import { responderApi, type ApprovalRequest } from '@/lib/api';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { t2 as translateFull } from '@/lib/i18n/full';
import { useT2 } from '@/components/i18n/useT2';

/** The translator shape `t2` hands to the helpers below. */
type Translator = (s: string, values?: Record<string, string | number>) => string;

/** English binding for the exported helpers, which the unit tests call with no locale. */
const t2En: Translator = (s, values) => translateFull('en', s, values);

const RISK_STYLE: Record<ApprovalRequest['risk_level'], string> = {
  critical: 'bg-red-500/10 text-red-300 border-red-500/30',
  high: 'bg-orange-500/10 text-orange-300 border-orange-500/30',
  medium: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30',
  low: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
};

const RISK_ORDER: ReadonlyArray<ApprovalRequest['risk_level']> = [
  'critical',
  'high',
  'medium',
  'low',
];

export function formatWaitingFor(
  createdAt: string,
  now: number = Date.now(),
  t2: Translator = t2En,
): string {
  const started = new Date(createdAt).getTime();
  if (!Number.isFinite(started)) return t2('waiting');
  const secs = Math.max(0, Math.round((now - started) / 1000));
  if (secs < 60) return t2('waiting <1m');
  if (secs < 3600) return t2('waiting {minutes}m', { minutes: Math.round(secs / 60) });
  if (secs < 86_400) return t2('waiting {hours}h', { hours: Math.round(secs / 3600) });
  return t2('waiting {days}d', { days: Math.round(secs / 86_400) });
}

export function ResponseActionsPanel() {
  const t2 = useT2();
  const { data, error, isLoading, mutate } = useSWR(
    'ops-pending-approvals',
    () => responderApi.listApprovals({ status: 'pending', page_size: 25 }),
    { refreshInterval: 30_000, revalidateOnFocus: false },
  );

  const items = data?.items ?? [];
  const sorted = [...items].sort((a, b) => {
    const byRisk = RISK_ORDER.indexOf(a.risk_level) - RISK_ORDER.indexOf(b.risk_level);
    if (byRisk !== 0) return byRisk;
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });

  return (
    <section
      aria-labelledby="ops-approvals-heading"
      className="rounded-xl border border-gray-800/60 bg-gray-900/40"
    >
      <div className="flex items-baseline justify-between px-4 py-3">
        <div>
          <h2 id="ops-approvals-heading" className="text-sm font-medium text-gray-300">
            {t2('Actions awaiting approval')}
          </h2>
          <p className="mt-0.5 text-[11px] text-gray-500">
            {t2('Containment the agent has proposed and paused on.')}
          </p>
        </div>
        {data && data.total > 0 && (
          <span className="shrink-0 rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-300">
            {t2('{count} pending', { count: data.total })}
          </span>
        )}
      </div>

      {isLoading && !data ? (
        <div className="m-4 h-20 animate-pulse rounded bg-gray-800/40" />
      ) : error ? (
        <ErrorState
          title={t2('Approval queue unavailable')}
          description={t2(
            'Pending containment actions cannot be listed. Check /responder/approvals directly.',
          )}
          error={error}
          onRetry={() => {
            void mutate();
          }}
          className="m-4"
        />
      ) : sorted.length === 0 ? (
        <EmptyState
          title={t2('Nothing waiting on a human')}
          description={t2('No response action is currently paused for approval.')}
          className="m-4"
        />
      ) : (
        <>
          <ul>
            {sorted.slice(0, 6).map((item) => (
              <li
                key={item.id}
                className="border-t border-gray-800/40 px-4 py-2.5 first:border-t-0"
              >
                <Link
                  href="/responder/approvals"
                  className="flex items-start gap-3 hover:opacity-90"
                >
                  <span
                    className={clsx(
                      'mt-0.5 shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase',
                      RISK_STYLE[item.risk_level],
                    )}
                  >
                    {item.risk_level}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-gray-200">{item.title}</span>
                    <span className="block truncate text-[11px] text-gray-500">
                      {item.summary}
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] text-gray-500">
                    {formatWaitingFor(item.created_at, Date.now(), t2)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-gray-800/40 px-4 py-2.5">
            <Link
              href="/responder/approvals"
              className="text-xs text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              {sorted.length > 6
                ? t2('Review all {count} in the approvals queue', {
                    count: data?.total ?? sorted.length,
                  })
                : t2('Open the approvals queue')}
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
