'use client';

import { useState } from 'react';
import { agenticApi, type ContainedSecret, type ExposedSecret, type ExposedSecrets } from '@/lib/api';
import { useT2 } from '@/components/i18n/useT2';

function errorText(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

const OUTCOME: Record<string, string> = {
  executed: 'Taken away.',
  awaiting_completion: 'Accepted by the provider; the outcome is not known yet.',
  pending_approval: 'Waiting for an analyst to approve it.',
  dry_run: 'Previewed only: this tenant does not let actions execute.',
  no_integration: 'No integration for this provider is configured.',
};

function TakeAway({ secret }: { secret: ExposedSecret }) {
  const t2 = useT2();
  const rotation = secret.rotation;
  const [target, setTarget] = useState('');
  const [params, setParams] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ContainedSecret | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  if (!rotation) {
    return (
      <span className="text-xs text-fg-muted">{t2('No verb here takes this kind away; rotate it at its provider.')}</span>
    );
  }

  async function submit() {
    setBusy(true);
    setFailure(null);
    try {
      setResult(
        await agenticApi.containSecret({
          secret_type: secret.secret_type,
          target,
          params,
          reason: `Exposed in ${secret.repository ?? 'a repository'} (secret-scanning alert ${secret.number ?? ''})`.trim(),
        }),
      );
    } catch (e) {
      setFailure(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const field = 'rounded border border-surface-border bg-surface-card px-1.5 py-0.5 text-xs text-fg-primary';
  return (
    <form
      className="flex flex-wrap items-center gap-2"
      aria-label={t2('Take away {secret} {number}', {
        secret: secret.secret_type_display_name,
        number: secret.number ?? '',
      }).trim()}
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
    >
      <input
        className={field}
        placeholder={rotation.target}
        aria-label={t2('Target for alert {number}', { number: secret.number ?? '' })}
        value={target}
        onChange={(e) => setTarget(e.target.value)}
      />
      {rotation.requires.map((name) => (
        <input
          key={name}
          className={field}
          placeholder={name}
          aria-label={t2('{field} for alert {number}', { field: name, number: secret.number ?? '' })}
          value={params[name] ?? ''}
          onChange={(e) => setParams({ ...params, [name]: e.target.value })}
        />
      ))}
      <button
        type="submit"
        disabled={busy || !target || rotation.requires.some((n) => !params[n])}
        className="rounded border border-surface-border px-2 py-0.5 text-xs text-fg-primary disabled:opacity-60"
      >
        {busy
          ? t2('Sending…')
          : t2('{capability} on {vendor}', {
              capability: rotation.capability.replace(/_/g, ' '),
              vendor: rotation.vendor_id,
            })}
      </button>
      {rotation.reversible ? null : <span className="text-xs text-amber-300">{t2('Cannot be undone.')}</span>}
      {rotation.integration ? null : (
        <span className="text-xs text-fg-muted">{t2('No {vendor} integration yet.', { vendor: rotation.vendor_id })}</span>
      )}
      {result ? (
        <span role="status" className="text-xs text-fg-muted">
          {OUTCOME[result.status] ? t2(OUTCOME[result.status]) : `${result.summary} ${result.detail}`}
        </span>
      ) : null}
      {failure ? (
        <span role="alert" className="text-xs text-red-300">
          {t2('Not sent: {detail}', { detail: failure })}
        </span>
      ) : null}
    </form>
  );
}

export function ExposedSecretsPanel() {
  const t2 = useT2();
  const [org, setOrg] = useState('');
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<ExposedSecrets | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  async function read() {
    setBusy(true);
    setFailure(null);
    try {
      setData(await agenticApi.exposedSecrets(org.trim()));
    } catch (e) {
      setFailure(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-label={t2('Exposed secrets')} className="space-y-2">
      <h2 className="text-sm font-medium text-fg-primary">{t2('Exposed secrets an agent can find')}</h2>
      <p className="text-xs text-fg-muted">
        {t2(
          "An agent's first minutes go on reading what is public. This reads your GitHub organisation's open secret-scanning alerts (GitHub is asked not to send the secrets themselves) and puts first the ones an agent can reach: leaked in public, or still accepted by the provider.",
        )}
      </p>
      <form
        className="flex flex-wrap items-center gap-2"
        aria-label={t2('Read secret-scanning alerts')}
        onSubmit={(e) => {
          e.preventDefault();
          void read();
        }}
      >
        <input
          className="rounded border border-surface-border bg-surface-card px-1.5 py-0.5 text-sm text-fg-primary"
          placeholder={t2('GitHub organisation')}
          aria-label={t2('GitHub organisation')}
          value={org}
          onChange={(e) => setOrg(e.target.value)}
        />
        <button
          type="submit"
          disabled={busy || !org.trim()}
          className="rounded border border-surface-border px-2.5 py-1 text-sm text-fg-primary disabled:opacity-60"
        >
          {busy ? t2('Reading…') : t2('Read alerts')}
        </button>
      </form>
      {failure ? (
        <p role="alert" className="text-sm text-red-300">
          {t2('Could not read: {detail}', { detail: failure })}
        </p>
      ) : null}
      {data && !data.read ? (
        <p role="alert" className="text-sm text-red-300">
          {t2('The alerts were not read ({status}): {reason}. This is not a statement that nothing is exposed.', {
            status: data.status,
            reason: data.reason,
          })}
        </p>
      ) : null}
      {data && data.read && data.totals ? (
        <>
          <p className="text-sm text-fg-primary">
            {t2(
              '{reachable} of {open} open secrets reachable by an agent · {leaked} leaked in public · {active} still accepted · {containable} can be taken away from here',
              {
                reachable: data.totals.agent_reachable,
                open: data.totals.open,
                leaked: data.totals.publicly_leaked,
                active: data.totals.active,
                containable: data.totals.with_a_verb,
              },
            )}
          </p>
          {data.secrets.length === 0 ? (
            <p className="text-sm text-fg-muted">{t2('No open secret-scanning alerts in {org}.', { org: data.org })}</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {data.secrets.map((s) => (
                <li key={`${s.repository}:${s.number}`} className="space-y-1 border-t border-surface-border pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={s.agent_reachable ? 'text-red-300' : 'text-fg-primary'}>{s.secret_type_display_name}</span>
                    <span className="font-mono text-xs text-fg-muted">{s.repository}</span>
                    {s.why.length > 0 ? <span className="text-xs text-red-300">{s.why.join(', ')}</span> : null}
                    {s.html_url ? (
                      <a className="text-xs underline text-fg-muted" href={s.html_url} target="_blank" rel="noreferrer">
                        {t2('alert')}
                      </a>
                    ) : null}
                  </div>
                  <TakeAway secret={s} />
                </li>
              ))}
            </ul>
          )}
        </>
      ) : null}
    </section>
  );
}
