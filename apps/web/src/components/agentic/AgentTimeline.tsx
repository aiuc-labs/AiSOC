'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { agenticApi, type AgenticTimeline } from '@/lib/api';
import { useT2 } from '@/components/i18n/useT2';

const VERDICT: Record<AgenticTimeline['summary']['verdict'], { label: string; style: string }> = {
  contained: { label: 'Contained, and it did nothing after', style: 'text-emerald-300' },
  contained_but_kept_acting: { label: 'Contained, but it kept acting', style: 'text-amber-300' },
  not_contained: { label: 'Not contained', style: 'text-red-300' },
};

function duration(seconds: number, t2: (sentence: string) => string): string {
  if (seconds < 120) return `${seconds} ${t2('s')}`;
  if (seconds < 7200) return `${Math.round(seconds / 60)} ${t2('min')}`;
  return `${(seconds / 3600).toFixed(1)} ${t2('h')}`;
}

function clock(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toISOString().replace('T', ' ').slice(0, 19);
}

export function AgentTimeline({ actorKey, hours }: { actorKey: string; hours: number }) {
  const t2 = useT2();
  const span = Math.max(hours, 72);
  const { data, error, isLoading } = useSWR(['agentic-timeline', actorKey, span], () => agenticApi.timeline(actorKey, span), {
    shouldRetryOnError: false,
  });
  if (isLoading) return <p className="text-sm text-fg-muted">{t2('Loading the timeline…')}</p>;
  if (error || !data) {
    return (
      <p role="alert" className="text-sm text-fg-muted">
        {error instanceof Error
          ? t2('The timeline could not be loaded: {detail}.', { detail: error.message })
          : t2('The timeline could not be loaded.')}
      </p>
    );
  }
  const s = data.summary;
  const verdict = VERDICT[s.verdict];
  return (
    <section aria-label={t2('Attack timeline')} className="space-y-2">
      <h3 className="text-xs font-medium uppercase tracking-wide text-fg-muted">
        {t2('The agent and our response, on one clock')}
      </h3>
      <p className="text-sm">
        <span className={verdict.style}>{t2(verdict.label)}</span>
        {s.time_to_contain_seconds !== null ? (
          <span className="text-fg-primary">
            {' · '}
            {t2('first contained {duration} after it first acted, by which point it had reached {stage}', {
              duration: duration(s.time_to_contain_seconds, t2),
              stage: s.stage_reached_before_containment ?? t2('no named stage'),
            })}
          </span>
        ) : (
          <span className="text-fg-primary">
            {' · '}
            {t2('it reached {stage} and nothing contained it', {
              stage: s.furthest_stage ?? t2('no named stage'),
            })}
          </span>
        )}
        {s.machine_speed ? <span className="ml-2 text-xs text-red-200">{t2('machine speed')}</span> : null}
      </p>
      {s.decoys_read ? null : (
        <p className="text-xs text-fg-muted">
          {t2('Decoys are not deployed here, so decoy touches cannot be shown.')}
        </p>
      )}
      <ol className="space-y-1 text-sm">
        {data.entries.map((e, i) => (
          <li key={`${e.at}-${i}`} className={`grid grid-cols-[10rem_1fr] gap-2 ${e.side === 'defender' ? 'pl-6' : ''}`}>
            <span className="font-mono text-xs text-fg-muted">{clock(e.at)}</span>
            <span className={e.side === 'defender' ? 'text-emerald-200' : 'text-fg-primary'}>
              <span className="mr-2 text-xs uppercase text-fg-muted">{e.side === 'defender' ? t2('us') : t2('agent')}</span>
              {e.alert_id && e.kind === 'alert' ? (
                <Link href={`/alerts/${e.alert_id}`} className="hover:underline">
                  {e.title}
                </Link>
              ) : (
                e.title
              )}
              {e.stage ? <span className="ml-2 text-xs text-fg-muted">{e.stage}</span> : null}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
