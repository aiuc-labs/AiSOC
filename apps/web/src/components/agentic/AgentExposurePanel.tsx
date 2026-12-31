'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { agenticApi, type AgenticExposure, type ExposedAsset } from '@/lib/api';
import { useT2 } from '@/components/i18n/useT2';
import { AuthSweepPanel } from './AuthSweepPanel';

const BAND_STYLE: Record<ExposedAsset['band'], string> = {
  critical: 'text-red-300',
  high: 'text-amber-300',
  medium: 'text-fg-primary',
  low: 'text-fg-muted',
};

const FACTOR_LABEL: Record<string, string> = {
  internet_facing: 'internet-facing',
  ai_service_unauthenticated_by_default: 'AI service with no login by default',
  service_unauthenticated_by_default: 'service with no login by default',
  remote_access: 'remote access',
  database_listener: 'database listener',
  web_or_api: 'web or API',
  exploited_vulnerability: 'exploited vulnerability',
  critical_cvss: 'critical CVSS',
  likely_exploitation: 'EPSS 0.5 or more',
  asset_criticality: 'asset criticality',
  confirmed_no_auth: 'answered without a login (swept)',
};

function AssetRow({ asset }: { asset: ExposedAsset }) {
  const t2 = useT2();
  const [open, setOpen] = useState(false);
  return (
    <li className="space-y-1 border-t border-surface-border pt-1">
      <button
        type="button"
        className="flex w-full flex-wrap items-center gap-2 text-left"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className={`w-16 font-mono ${BAND_STYLE[asset.band]}`}>{asset.score}</span>
        <span className={`text-xs uppercase ${BAND_STYLE[asset.band]}`}>{asset.band}</span>
        <span className="font-mono text-fg-primary">{asset.value}</span>
        {asset.matched_asset ? (
          <span className="text-xs text-fg-muted">
            {asset.matched_asset.name} ({asset.matched_asset.criticality})
          </span>
        ) : (
          <span className="text-xs text-fg-muted">{t2('not in the asset inventory')}</span>
        )}
      </button>
      {open ? (
        <ul
          aria-label={t2('Why {value} scores {score}', { value: asset.value, score: asset.score })}
          className="ml-16 space-y-0.5 text-xs"
        >
          {asset.reasons.map((r) => (
            <li key={r.factor} className="flex gap-2">
              <span className="w-8 text-right font-mono text-fg-primary">+{r.points}</span>
              <span className="text-fg-primary">
                {FACTOR_LABEL[r.factor] ? t2(FACTOR_LABEL[r.factor]) : r.factor}
              </span>
              <span className="text-fg-muted">{r.detail}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function AgentExposurePanel() {
  const t2 = useT2();
  const [data, setData] = useState<AgenticExposure | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  const load = useCallback(() => {
    agenticApi
      .exposure()
      .then((body) => {
        setData(body);
        setFailure(null);
      })
      .catch((e: unknown) => setFailure(e instanceof Error ? e.message : String(e)));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section aria-label={t2('Agent-reachable exposure')} className="space-y-2">
      <h2 className="text-sm font-medium text-fg-primary">{t2('What an agent gets from reaching you')}</h2>
      <p className="text-xs text-fg-muted">
        {t2('An attack agent sweeps your whole external surface in minutes and spends its time where a service answers without a login, takes a guessed password, or carries a vulnerability that is already being exploited. Each internet-facing asset is scored by that, and every point shows its reason.')}
      </p>
      {failure ? (
        <p role="alert" className="text-sm text-red-300">
          {t2('Could not read the exposure score: {detail}', { detail: failure })}
        </p>
      ) : null}
      {!data && !failure ? <p className="text-sm text-fg-muted">{t2('Reading…')}</p> : null}
      {data && data.summary.assets_scored === 0 ? (
        <div className="space-y-1 text-sm">
          <p className="text-fg-primary">{data.next_step}</p>
          <Link className="text-xs underline text-fg-muted" href="/easm">
            {t2('Open attack surface discovery')}
          </Link>
        </div>
      ) : null}
      {data && data.summary.assets_scored > 0 ? (
        <>
          <p className="text-sm text-fg-primary">
            {t2(
              data.summary.assets_scored === 1 ? '{count} internet-facing asset' : '{count} internet-facing assets',
              { count: data.summary.assets_scored },
            )}{' '}
            ·{' '}
            <span className="text-red-300">{t2('{count} critical', { count: data.summary.by_band.critical })}</span> ·{' '}
            <span className="text-amber-300">{t2('{count} high', { count: data.summary.by_band.high })}</span> ·{' '}
            {t2('{count} medium', { count: data.summary.by_band.medium })} ·{' '}
            {t2('{count} low', { count: data.summary.by_band.low })} ·{' '}
            {t2('{count} matched to the asset inventory', { count: data.summary.matched_to_inventory })}
          </p>
          {data.summary.with_vulnerability_data ? null : (
            <p className="text-xs text-amber-300">
              {t2('No vulnerability findings are loaded, so these scores cover what each asset answers on and nothing about what it runs. Connect a vulnerability scanner to score exploited findings.')}
            </p>
          )}
          <p className="text-xs text-fg-muted">{data.next_step}</p>
          <ul className="space-y-1 text-sm">
            {data.assets.map((a) => (
              <AssetRow key={`${a.asset_type}:${a.value}`} asset={a} />
            ))}
          </ul>
          <p className="text-xs text-fg-muted">{data.note}</p>
        </>
      ) : null}
      <AuthSweepPanel onSwept={load} />
    </section>
  );
}
