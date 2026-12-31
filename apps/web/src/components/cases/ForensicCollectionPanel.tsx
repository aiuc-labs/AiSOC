'use client';

/**
 * Forensic collection for a case: what would be collected, the request, and
 * what each collection found.
 *
 * - **The plan is shown before anything is asked.** The artifacts come from
 *   the case's ATT&CK tactics and the host OS, each with its reason, so the
 *   requester (and the approver, who sees the same plan on the approval)
 *   knows what will be copied off the host.
 * - **Requesting does not collect.** It creates an approval; another analyst
 *   approves it and only then does the collection run. The panel says so.
 * - **Results are read on demand.** "Read results" asks Velociraptor for the
 *   collection's state and a page of each artifact; a failed read is shown
 *   as failed, never as an empty collection.
 */

import { useCallback, useState } from 'react';
import useSWR from 'swr';

import { ApiError, forensicsApi, type ForensicCollection } from '@/lib/api';
import { useT2 } from '@/components/i18n/useT2';

const OS_OPTIONS = [
  { value: 'windows', label: 'Windows' },
  { value: 'linux', label: 'Linux' },
  { value: 'darwin', label: 'macOS' },
  { value: '', label: 'Unknown' },
];

function errorText(err: unknown, fallback: string): string {
  if (err instanceof ApiError) return err.body || err.message;
  if (err instanceof Error) return err.message;
  return fallback;
}

function StatusLine({ c }: { c: ForensicCollection }) {
  const t2 = useT2();
  if (c.status === 'pending') return <span className="text-amber-300">{t2('waiting for approval')}</span>;
  if (c.status === 'denied') return <span className="text-gray-500">{t2('denied')}</span>;
  if (c.status === 'expired') return <span className="text-gray-500">{t2('expired')}</span>;
  if (c.dispatch_state === 'failed' || c.dispatch_state === 'unknown') {
    return (
      <span className="text-red-400">
        {t2('approved; did not run ({state})', { state: c.dispatch_state })}
      </span>
    );
  }
  const state = c.results?.collection?.state || c.action_status || t2('started');
  return (
    <span className={state === 'FINISHED' || state === 'completed' ? 'text-emerald-400' : 'text-sky-300'}>
      {c.vendor_id ? `${c.vendor_id} · ` : ''}
      {state}
    </span>
  );
}

function Results({ c }: { c: ForensicCollection }) {
  const t2 = useT2();
  const r = c.results;
  if (!r) return null;
  if (r.error) {
    return (
      <p className="text-xs text-red-400" role="alert">
        {t2('Read failed: {error}', { error: r.error })}
      </p>
    );
  }
  const artifacts = r.collection.artifacts ?? [];
  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-400">
        {r.summary} · {t2('read {time}', { time: new Date(r.read_at).toLocaleTimeString() })}
      </p>
      {artifacts.length === 0 ? (
        <p className="text-xs text-gray-500">{t2('No artifact has produced rows yet.')}</p>
      ) : (
        artifacts.map((a) => (
          <details key={a.artifact} className="rounded-md border border-gray-800 bg-gray-950/50">
            <summary className="cursor-pointer px-3 py-1.5 text-xs text-gray-200">
              <span className="font-mono">{a.artifact}</span>
              <span className="ml-2 text-gray-500">
                {t2(a.rows.length === 1 ? '{count} row' : '{count} rows', { count: a.rows.length })}
                {a.truncated ? t2(' shown (more on the Velociraptor server)') : ''}
              </span>
            </summary>
            <pre className="max-h-64 overflow-auto px-3 pb-2 text-[11px] leading-snug text-gray-300">
              {a.rows.map((row) => JSON.stringify(row)).join('\n')}
            </pre>
          </details>
        ))
      )}
    </div>
  );
}

export function ForensicCollectionPanel({ caseId }: { caseId: string }) {
  const t2 = useT2();
  const [hostname, setHostname] = useState('');
  const [os, setOs] = useState('windows');
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [reading, setReading] = useState<string | null>(null);

  const plan = useSWR(['forensic-plan', caseId, os], () => forensicsApi.plan(caseId, os));
  const list = useSWR(['forensic-collections', caseId], () => forensicsApi.list(caseId), { refreshInterval: 30_000 });

  const submit = useCallback(async () => {
    setBusy(true);
    setFailure(null);
    try {
      await forensicsApi.request(caseId, { hostname: hostname.trim(), os: os || undefined });
      setHostname('');
      await list.mutate();
    } catch (err) {
      setFailure(errorText(err, t2('Request failed.')));
    } finally {
      setBusy(false);
    }
  }, [caseId, hostname, os, list]);

  const read = useCallback(
    async (id: string) => {
      setReading(id);
      setFailure(null);
      try {
        await forensicsApi.read(id);
        await list.mutate();
      } catch (err) {
        setFailure(errorText(err, t2('Read failed.')));
      } finally {
        setReading(null);
      }
    },
    [list],
  );

  const collections = list.data?.collections ?? [];
  const osLabel = (label: string) => (label === 'Unknown' ? t2('Unknown') : label);

  return (
    <section className="bg-gray-900/60 border border-gray-800/60 rounded-xl p-4 space-y-3" aria-label={t2('Forensic collection')}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-gray-200">{t2('Forensic collection')}</h2>
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (hostname.trim()) void submit();
          }}
        >
          <label className="sr-only" htmlFor={`fx-host-${caseId}`}>
            {t2('Hostname')}
          </label>
          <input
            id={`fx-host-${caseId}`}
            value={hostname}
            onChange={(e) => setHostname(e.target.value)}
            placeholder={t2('Hostname')}
            className="w-40 rounded-md border border-gray-700 bg-gray-950 px-2 py-1 text-xs text-gray-200"
          />
          <div role="group" aria-label={t2('Operating system')} className="flex overflow-hidden rounded-md border border-gray-700">
            {OS_OPTIONS.map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={os === o.value}
                onClick={() => setOs(o.value)}
                className={
                  os === o.value
                    ? 'bg-gray-700 px-2 py-1 text-xs text-gray-100'
                    : 'px-2 py-1 text-xs text-gray-400 hover:bg-gray-800'
                }
              >
                {osLabel(o.label)}
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={busy || !hostname.trim()}
            className="text-xs px-3 py-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 disabled:opacity-50"
          >
            {busy ? t2('Requesting…') : t2('Request collection')}
          </button>
        </form>
      </div>

      <div className="text-xs text-gray-400">
        {plan.isLoading ? (
          <p>{t2('Planning…')}</p>
        ) : plan.error ? (
          <p className="text-red-400" role="alert">
            {t2("Couldn't load the collection plan.")}
          </p>
        ) : plan.data ? (
          <>
            <p>
              {t2(plan.data.plan.length === 1 ? 'Would collect {count} artifact' : 'Would collect {count} artifacts', {
                count: plan.data.plan.length,
              })}
              {plan.data.stages.length
                ? t2(' for {stages}', { stages: plan.data.stages.join(', ') })
                : t2(' (the case has no ATT&CK tactics yet, so the baseline only)')}
              {t2('. Requesting creates an approval; it runs once another analyst approves it.')}
            </p>
            {plan.data.note && <p className="mt-1 text-gray-500">{plan.data.note}</p>}
            <ul className="mt-2 space-y-0.5">
              {plan.data.plan.map((p) => (
                <li key={p.artifact}>
                  <span className="font-mono text-gray-200">{p.artifact}</span>
                  <span className="text-gray-500"> · {p.reason}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>

      {failure && (
        <p className="text-xs text-red-400" role="alert">
          {failure}
        </p>
      )}

      {list.isLoading ? (
        <p className="text-xs text-gray-500">{t2('Loading…')}</p>
      ) : list.error ? (
        <p className="text-xs text-red-400" role="alert">
          {t2("Couldn't load forensic collections for this case.")}
        </p>
      ) : collections.length === 0 ? (
        <p className="text-xs text-gray-500">{t2('No collection requested on this case.')}</p>
      ) : (
        <ul className="space-y-3">
          {collections.map((c) => (
            <li key={c.id} className="space-y-2 border-t border-gray-800 pt-2 text-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="text-gray-200">
                  <span className="font-mono">{c.hostname}</span>
                  <span className="ml-2 text-gray-500">
                    {t2('{count} artifacts', { count: c.plan.length })}
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <StatusLine c={c} />
                  {c.status === 'approved' && c.action_id && (
                    <button
                      type="button"
                      onClick={() => void read(c.id)}
                      disabled={reading === c.id}
                      className="rounded-md border border-gray-700 px-2 py-1 text-gray-300 hover:bg-gray-800 disabled:opacity-50"
                    >
                      {reading === c.id ? t2('Reading…') : t2('Read results')}
                    </button>
                  )}
                </span>
              </div>
              <Results c={c} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
