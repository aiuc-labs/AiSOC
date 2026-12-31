'use client';

import { useCallback, useEffect, useState } from 'react';
import { agenticApi, type AttackerViewItem, type AttackerViewRun, type AttackerViewSettings } from '@/lib/api';
import { useT2 } from '@/components/i18n/useT2';

const KIND: Record<AttackerViewItem['kind'], string> = {
  no_auth: 'answers without a login',
  exposure: 'high exposure',
  shadow_api: 'undeclared endpoint',
};

function errorText(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export function AttackerViewPanel() {
  const t2 = useT2();
  const [cfg, setCfg] = useState<AttackerViewSettings | null>(null);
  const [items, setItems] = useState<AttackerViewItem[]>([]);
  const [takenAt, setTakenAt] = useState<string | null>(null);
  const [run, setRun] = useState<AttackerViewRun | null>(null);
  const [hours, setHours] = useState('24');
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const load = useCallback(() => {
    agenticApi
      .attackerView()
      .then((body) => {
        setCfg(body.settings);
        setHours(String(body.settings.interval_hours));
        setItems(body.snapshot?.items ?? []);
        setTakenAt(body.snapshot?.taken_at ?? null);
      })
      .catch((e: unknown) => setFailure(errorText(e)));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(enabled: boolean) {
    if (!cfg) return;
    setBusy(true);
    setFailure(null);
    try {
      setCfg(await agenticApi.setAttackerView({ enabled, interval_hours: Number(hours), run_sweep: cfg.run_sweep }));
    } catch (e) {
      setFailure(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  async function runNow() {
    setBusy(true);
    setFailure(null);
    try {
      setRun(await agenticApi.runAttackerView());
      load();
    } catch (e) {
      setFailure(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const field = 'rounded border border-surface-border bg-surface-card px-1.5 py-0.5 text-sm text-fg-primary';
  const button = 'rounded border border-surface-border px-2.5 py-1 text-sm text-fg-primary disabled:opacity-60';
  return (
    <section aria-label={t2("Attacker's-eye view")} className="space-y-2">
      <h2 className="text-sm font-medium text-fg-primary">{t2('What an agent would find, re-read on a schedule')}</h2>
      <p className="text-xs text-fg-muted">
        {t2('An agent re-reads your surface continuously, so a service that starts answering without a login is found the day it appears. This re-reads the same surface (high exposure, services open without a login, undeclared endpoints an agent asked for) and raises an alert for each thing that was not there last time. It reads; it never attacks.')}
      </p>
      {failure ? (
        <p role="alert" className="text-sm text-red-300">
          {t2('Not done: {detail}', { detail: failure })}
        </p>
      ) : null}
      {cfg ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-fg-primary">{cfg.enabled ? t2('On') : t2('Off')}</span>
          <label className="text-xs text-fg-muted">
            {t2('every')}{' '}
            <input
              className={`${field} w-16`}
              type="number"
              min={1}
              max={168}
              aria-label={t2('Interval in hours')}
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />{' '}
            {t2('h')}
          </label>
          <button type="button" disabled={busy} className={button} onClick={() => void save(!cfg.enabled)}>
            {cfg.enabled ? t2('Turn off') : t2('Turn on')}
          </button>
          <button type="button" disabled={busy} className={button} onClick={() => void runNow()}>
            {busy ? t2('Reading…') : t2('Take a snapshot now')}
          </button>
        </div>
      ) : null}
      {run ? (
        <p role="status" className="text-xs text-fg-muted">
          {run.baseline
            ? t2(
                run.items === 1
                  ? 'Baseline taken: {count} item. Changes from here raise alerts.'
                  : 'Baseline taken: {count} items. Changes from here raise alerts.',
                { count: run.items },
              )
            : t2('{added} new (an alert each), {gone} gone, {items} in all.', {
                added: run.new,
                gone: run.gone,
                items: run.items,
              })}
          {Object.entries(run.views)
            .filter(([, v]) => v.startsWith('not read'))
            .map(([k, v]) => ` ${t2('{view}: {value}.', { view: k.replace('_', ' '), value: v })}`)
            .join('')}
        </p>
      ) : null}
      {takenAt === null && cfg ? (
        <p className="text-xs text-fg-muted">{t2('No snapshot yet. The first one is the baseline and raises nothing.')}</p>
      ) : null}
      {items.length > 0 ? (
        <ul aria-label={t2('Latest snapshot')} className="space-y-0.5 text-sm">
          {items.map((i) => (
            <li key={i.key} className="flex flex-wrap gap-2">
              <span className={i.kind === 'no_auth' ? 'text-xs text-red-300' : 'text-xs text-amber-300'}>{t2(KIND[i.kind])}</span>
              <span className="text-fg-primary">{i.title}</span>
            </li>
          ))}
        </ul>
      ) : takenAt ? (
        <p className="text-xs text-fg-muted">{t2('The latest snapshot found nothing an agent would reach first.')}</p>
      ) : null}
    </section>
  );
}
