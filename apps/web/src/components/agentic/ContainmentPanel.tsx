'use client';

import { useState } from 'react';
import useSWR from 'swr';
import {
  agenticApi,
  type AuthorisedTest,
  type ContainmentMode,
  type ContainmentPolicies,
  type ContainmentPolicy,
  type ContainmentRun,
  type EdgeRule,
} from '@/lib/api';
import { useT2 } from '@/components/i18n/useT2';

const MODES: { value: ContainmentMode; label: string }[] = [
  { value: 'off', label: 'Off' },
  { value: 'preview', label: 'Preview' },
  { value: 'live', label: 'Live' },
];

const MODE_HELP: Record<ContainmentMode, string> = {
  off: 'Nothing runs.',
  preview: 'The plan is attached to the alert; nothing is touched.',
  live: 'The chosen actions run, behind the approval if one is required.',
};

function errorText(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

function PolicyRow({
  policy,
  labels,
  onSaved,
}: {
  policy: ContainmentPolicy;
  labels: Record<string, string>;
  onSaved: () => void;
}) {
  const [mode, setMode] = useState<ContainmentMode>(policy.mode);
  const [actions, setActions] = useState<string[]>(policy.actions);
  const [approval, setApproval] = useState(policy.require_approval);
  const [minutes, setMinutes] = useState(policy.approval_minutes);
  const [escalate, setEscalate] = useState<string>(policy.escalate_after_minutes ? String(policy.escalate_after_minutes) : '');
  const [expires, setExpires] = useState<string>(policy.block_expires_minutes ? String(policy.block_expires_minutes) : '');
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function toggle(action: string) {
    setSaved(false);
    setActions((current) => (current.includes(action) ? current.filter((a) => a !== action) : [...current, action]));
  }

  async function save() {
    setBusy(true);
    setFailure(null);
    setSaved(false);
    try {
      await agenticApi.setContainment(policy.scenario, {
        mode,
        actions,
        require_approval: approval,
        approval_minutes: minutes,
        escalate_after_minutes: escalate ? Number(escalate) : null,
        block_expires_minutes: expires ? Number(expires) : null,
      });
      setSaved(true);
      onSaved();
    } catch (e) {
      setFailure(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const t2 = useT2();
  const id = `containment-${policy.scenario}`;
  return (
    <li className="space-y-2 rounded-lg border border-surface-border bg-surface-card p-3" aria-label={policy.label}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-fg-primary">{policy.label}</p>
          <p className="text-xs text-fg-muted">{policy.why}</p>
        </div>
        <label className="text-xs text-fg-muted" htmlFor={`${id}-mode`}>
          {t2('Mode')}{' '}
          <select
            id={`${id}-mode`}
            value={mode}
            onChange={(e) => {
              setSaved(false);
              setMode(e.target.value as ContainmentMode);
            }}
            className="ml-1 rounded border border-surface-border bg-surface-card px-1.5 py-0.5 text-sm text-fg-primary"
          >
            {MODES.map((m) => (
              <option key={m.value} value={m.value}>
                {t2(m.label)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="text-xs text-fg-muted">{t2(MODE_HELP[mode])}</p>
      <fieldset className="flex flex-wrap gap-3">
        <legend className="sr-only">{t2('Actions for {label}', { label: policy.label })}</legend>
        {policy.allowed_actions.map((action) => (
          <label key={action} className="flex items-center gap-1 text-xs text-fg-primary">
            <input type="checkbox" checked={actions.includes(action)} onChange={() => toggle(action)} />
            {labels[action] ?? action}
          </label>
        ))}
      </fieldset>
      <div className="flex flex-wrap items-center gap-3 text-xs text-fg-muted">
        <label className="flex items-center gap-1">
          <input
            type="checkbox"
            checked={approval}
            onChange={(e) => {
              setSaved(false);
              setApproval(e.target.checked);
            }}
          />
          {t2('Require approval')}
        </label>
        <label>
          {t2('Approval waits')}{' '}
          <input
            type="number"
            min={1}
            max={1440}
            value={minutes}
            disabled={!approval}
            onChange={(e) => {
              setSaved(false);
              setMinutes(Number(e.target.value));
            }}
            className="w-16 rounded border border-surface-border bg-surface-card px-1 text-fg-primary"
            aria-label={t2('Approval minutes for {label}', { label: policy.label })}
          />{' '}
          {t2('min')}
        </label>
        <label>
          {t2('Escalate to admins after')}{' '}
          <input
            type="number"
            min={1}
            max={1439}
            value={escalate}
            disabled={!approval}
            placeholder={t2('never', undefined, 'expiry')}
            onChange={(e) => {
              setSaved(false);
              setEscalate(e.target.value);
            }}
            className="w-16 rounded border border-surface-border bg-surface-card px-1 text-fg-primary"
            aria-label={t2('Escalation minutes for {label}', { label: policy.label })}
          />{' '}
          {t2('min')}
        </label>
        {policy.allowed_actions.includes('block_ip') ? (
          <label>
            {t2('Release blocks after')}{' '}
            <input
              type="number"
              min={5}
              max={43200}
              value={expires}
              placeholder={t2('never', undefined, 'expiry')}
              onChange={(e) => {
                setSaved(false);
                setExpires(e.target.value);
              }}
              className="w-20 rounded border border-surface-border bg-surface-card px-1 text-fg-primary"
              aria-label={t2('Block release minutes for {label}', { label: policy.label })}
            />{' '}
            {t2('min')}
          </label>
        ) : null}
        <button
          type="button"
          onClick={save}
          disabled={busy}
          className="rounded border border-surface-border px-2.5 py-1 text-sm text-fg-primary disabled:opacity-60"
        >
          {busy ? t2('Saving…') : t2('Save')}
        </button>
        {saved ? (
          <span role="status" className="text-xs text-fg-muted">
            {t2('Saved.')}
          </span>
        ) : null}
        {failure ? (
          <span role="alert" className="text-xs text-red-300">
            {t2('Not saved: {detail}', { detail: failure })}
          </span>
        ) : null}
      </div>
    </li>
  );
}

function stateLabel(test: AuthorisedTest, t2: ReturnType<typeof useT2>): string {
  switch (test.state) {
    case 'signature_invalid':
      return t2('edited after signing; stands nothing down');
    case 'scheduled':
      return t2('scheduled');
    case 'active':
      return t2('active');
    case 'ended':
      return t2('ended');
    case 'revoked':
      return t2('ended early');
  }
}

function localInput(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function RegisterTest({ onRegistered }: { onRegistered: () => void }) {
  const t2 = useT2();
  const now = new Date();
  const [name, setName] = useState('');
  const [tester, setTester] = useState('');
  const [networks, setNetworks] = useState('');
  const [targets, setTargets] = useState('');
  const [starts, setStarts] = useState(localInput(now));
  const [ends, setEnds] = useState(localInput(new Date(now.getTime() + 4 * 3600 * 1000)));
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const split = (value: string) =>
    value
      .split(/[\s,]+/)
      .map((v) => v.trim())
      .filter(Boolean);

  async function register() {
    setBusy(true);
    setFailure(null);
    try {
      await agenticApi.registerTest({
        name,
        tester,
        source_networks: split(networks),
        target_patterns: split(targets),
        starts_at: new Date(starts).toISOString(),
        ends_at: new Date(ends).toISOString(),
      });
      setName('');
      setNetworks('');
      setTargets('');
      onRegistered();
    } catch (e) {
      setFailure(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const field = 'rounded border border-surface-border bg-surface-card px-1.5 py-0.5 text-sm text-fg-primary';
  return (
    <form
      className="grid gap-2 sm:grid-cols-2"
      aria-label={t2('Register an authorised test')}
      onSubmit={(e) => {
        e.preventDefault();
        void register();
      }}
    >
      <input className={field} placeholder={t2('Name', undefined, 'object')} aria-label={t2('Test name')} value={name} onChange={(e) => setName(e.target.value)} />
      <input className={field} placeholder={t2('Tester')} aria-label={t2('Tester')} value={tester} onChange={(e) => setTester(e.target.value)} />
      <input
        className={field}
        placeholder={t2('Source networks, e.g. 192.0.2.0/24')}
        aria-label={t2('Source networks')}
        value={networks}
        onChange={(e) => setNetworks(e.target.value)}
      />
      <input
        className={field}
        placeholder={t2('Targets, e.g. web-*, staging.example.com')}
        aria-label={t2('Target patterns')}
        value={targets}
        onChange={(e) => setTargets(e.target.value)}
      />
      <label className="text-xs text-fg-muted">
        {t2('Starts')}{' '}
        <input className={field} type="datetime-local" aria-label={t2('Starts')} value={starts} onChange={(e) => setStarts(e.target.value)} />
      </label>
      <label className="text-xs text-fg-muted">
        {t2('Ends')}{' '}
        <input className={field} type="datetime-local" aria-label={t2('Ends')} value={ends} onChange={(e) => setEnds(e.target.value)} />
      </label>
      <div className="flex items-center gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={busy || !name || !tester || !networks || !targets}
          className="rounded border border-surface-border px-2.5 py-1 text-sm text-fg-primary disabled:opacity-60"
        >
          {busy ? t2('Registering…') : t2('Register test')}
        </button>
        {failure ? (
          <span role="alert" className="text-xs text-red-300">
            {t2('Not registered: {detail}', { detail: failure })}
          </span>
        ) : null}
      </div>
    </form>
  );
}

function AuthorisedTests() {
  const t2 = useT2();
  const { data, error, mutate } = useSWR('agentic-authorised-tests', () => agenticApi.authorisedTests(), {
    shouldRetryOnError: false,
  });
  const [failure, setFailure] = useState<string | null>(null);

  async function end(test: AuthorisedTest) {
    setFailure(null);
    try {
      await agenticApi.endTest(test.id);
      await mutate();
    } catch (e) {
      setFailure(errorText(e));
    }
  }

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-medium uppercase tracking-wide text-fg-muted">{t2('Authorised tests')}</h3>
      <p className="text-xs text-fg-muted">
        {t2('A red-team or purple-team run looks like the intrusion it rehearses. Register its networks, targets and window, and containment stands down for alerts inside that scope. The scope is signed when it is registered; a test edited afterwards stands nothing down.')}
      </p>
      {error ? (
        <p role="alert" className="text-sm text-red-300">
          {t2('Tests could not be loaded: {detail}', { detail: errorText(error) })}
        </p>
      ) : data && data.tests.length > 0 ? (
        <ul className="space-y-1 text-sm">
          {data.tests.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center gap-2 border-t border-surface-border pt-1">
              <span className="text-fg-primary">{t.name}</span>
              <span className="text-xs text-fg-muted">
                {t2('{tester} · {sources} → {targets} · {starts} to {ends}', {
                  tester: t.tester,
                  sources: t.source_networks.join(', '),
                  targets: t.target_patterns.join(', '),
                  starts: new Date(t.starts_at).toLocaleString(),
                  ends: new Date(t.ends_at).toLocaleString(),
                })}
              </span>
              <span className={`text-xs ${t.state === 'signature_invalid' ? 'text-red-300' : 'text-fg-muted'}`}>
                {stateLabel(t, t2)}
              </span>
              {t.state === 'active' || t.state === 'scheduled' ? (
                <button type="button" onClick={() => end(t)} className="text-xs underline text-fg-primary">
                  {t2('End now')}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : data ? (
        <p className="text-sm text-fg-muted">{t2('No tests registered.')}</p>
      ) : null}
      {failure ? (
        <p role="alert" className="text-xs text-red-300">
          {t2('Not ended: {detail}', { detail: failure })}
        </p>
      ) : null}
      <RegisterTest onRegistered={() => void mutate()} />
    </div>
  );
}

function duration(seconds: number | null, t2: ReturnType<typeof useT2>): string {
  if (seconds === null) return t2('not measured');
  if (seconds < 120) return `${Math.round(seconds)} ${t2('s')}`;
  if (seconds < 7200) return `${Math.round(seconds / 60)} ${t2('min')}`;
  return `${(seconds / 3600).toFixed(1)} ${t2('h')}`;
}

function blockState(b: ContainmentRun['block_expiries'][number], t2: ReturnType<typeof useT2>): string {
  switch (b.state) {
    case 'pending':
    case 'releasing':
      return t2('Block on {target} releases {when}', {
        target: b.target,
        when: new Date(b.expires_at).toLocaleString(),
      });
    case 'released':
      return t2('Block on {target} released', { target: b.target });
    case 'held':
      return t2('Release of {target} waits for an analyst', { target: b.target });
    case 'previewed':
      return t2('Release of {target} previewed only', { target: b.target });
    case 'failed':
      return t2('Release of {target} failed: {detail}', {
        target: b.target,
        detail: b.detail ?? t2('no detail'),
      });
    case 'unsupported':
      return t2('Block on {target} must be removed by hand', { target: b.target });
  }
}

const VERDICT: Record<ContainmentRun['verdict'], string> = {
  ahead: 'Ahead of the attacker',
  behind: 'Behind the attacker',
  not_contained: 'Ran, touched nothing',
  not_measured: 'Pace not measured',
};

function Tempo() {
  const t2 = useT2();
  const { data, error } = useSWR('agentic-containment-tempo', () => agenticApi.containmentTempo(30), {
    shouldRetryOnError: false,
  });
  if (error) {
    return (
      <p role="alert" className="text-sm text-red-300">
        {t2('Containment speed could not be loaded: {detail}', { detail: errorText(error) })}
      </p>
    );
  }
  if (!data) return null;
  const t = data.totals;
  return (
    <div className="space-y-2" aria-label={t2('Containment speed')}>
      <h3 className="text-xs font-medium uppercase tracking-wide text-fg-muted">{t2('Faster than the attacker?')}</h3>
      {t.runs === 0 ? (
        <p className="text-sm text-fg-muted">
          {t2(
            "No live containment has run in {days} days. Each live run is set against the attacker's own pace: the time it takes to move from one stage of its attack story to the next.",
            { days: data.window_days },
          )}
        </p>
      ) : (
        <>
          <p className="text-sm text-fg-primary">
            {t2(t.runs === 1 ? '{contained} of {runs} live run contained' : '{contained} of {runs} live runs contained', {
              contained: t.contained,
              runs: t.runs,
            })}{' '}
            ·{' '}
            {t2('median {duration} from activity to contained', {
              duration: duration(t.median_time_to_contain_seconds, t2),
            })}{' '}
            ·{' '}
            {t.measured > 0
              ? t2("{ahead} of {measured} ahead of the attacker's pace", { ahead: t.ahead, measured: t.measured })
              : t2("attacker's pace not measured yet")}
          </p>
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-fg-muted">
              <tr>
                <th className="py-1 pr-3 font-normal">{t2('Alert')}</th>
                <th className="py-1 pr-3 font-normal">{t2('Contained in')}</th>
                <th className="py-1 pr-3 font-normal">{t2('Attacker per stage')}</th>
                <th className="py-1 font-normal">{t2('Result')}</th>
              </tr>
            </thead>
            <tbody>
              {data.runs.slice(0, 20).map((r) => (
                <tr key={r.id} className="border-t border-surface-border">
                  <td className="py-1 pr-3 text-fg-primary">{r.alert_title ?? r.alert_id}</td>
                  <td className="py-1 pr-3 text-fg-primary">
                    {r.contained ? duration(r.time_to_contain_seconds, t2) : t2('not contained')}
                  </td>
                  <td className="py-1 pr-3 text-fg-primary">{duration(r.attacker_stage_seconds, t2)}</td>
                  <td className={`py-1 text-xs ${r.verdict === 'behind' ? 'text-red-300' : 'text-fg-muted'}`}>
                    {t2(VERDICT[r.verdict])}
                    {r.block_expiries.map((b) => (
                      <span key={`${b.vendor_id}:${b.target}`} className="block">
                        {blockState(b, t2)}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

const EDGE_STATE: Record<EdgeRule['state'], string> = {
  active: 'in place',
  held: 'waiting for an analyst',
  previewed: 'previewed only',
  failed: 'not placed',
  removing: 'being removed',
  removed: 'removed',
  removal_held: 'removal waiting for an analyst',
  removal_failed: 'removal failed',
};

function ClosePath({ onPlaced }: { onPlaced: () => void }) {
  const t2 = useT2();
  const [host, setHost] = useState('');
  const [path, setPath] = useState('');
  const [methods, setMethods] = useState('');
  const [reason, setReason] = useState('');
  const [hours, setHours] = useState('24');
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  async function place() {
    setBusy(true);
    setFailure(null);
    try {
      await agenticApi.placeEdgeRule({
        kind: 'virtual_patch',
        host,
        path,
        methods: methods
          .split(/[\s,]+/)
          .map((m) => m.trim())
          .filter(Boolean),
        reason,
        expires_minutes: hours ? Math.round(Number(hours) * 60) : null,
      });
      setHost('');
      setPath('');
      setMethods('');
      setReason('');
      onPlaced();
    } catch (e) {
      setFailure(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const field = 'rounded border border-surface-border bg-surface-card px-1.5 py-0.5 text-sm text-fg-primary';
  return (
    <form
      className="grid gap-2 sm:grid-cols-2"
      aria-label={t2('Close a path at the edge')}
      onSubmit={(e) => {
        e.preventDefault();
        void place();
      }}
    >
      <input className={field} placeholder={t2('Host, e.g. shop.example.com')} aria-label={t2('Host')} value={host} onChange={(e) => setHost(e.target.value)} />
      <input className={field} placeholder={t2('Path, e.g. /api/upload')} aria-label={t2('Path')} value={path} onChange={(e) => setPath(e.target.value)} />
      <input
        className={field}
        placeholder={t2('Methods (all when empty)')}
        aria-label={t2('Methods')}
        value={methods}
        onChange={(e) => setMethods(e.target.value)}
      />
      <input className={field} placeholder={t2('Why')} aria-label={t2('Reason')} value={reason} onChange={(e) => setReason(e.target.value)} />
      <label className="text-xs text-fg-muted">
        {t2('Remove after')}{' '}
        <input
          className={`${field} w-16`}
          type="number"
          min={1}
          aria-label={t2('Hours')}
          value={hours}
          onChange={(e) => setHours(e.target.value)}
        />{' '}
        {t2('h')} {t2('(empty: until removed)')}
      </label>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={busy || !host || !path || !reason}
          className="rounded border border-surface-border px-2.5 py-1 text-sm text-fg-primary disabled:opacity-60"
        >
          {busy ? t2('Closing…') : t2('Close this path')}
        </button>
        {failure ? (
          <span role="alert" className="text-xs text-red-300">
            {t2('Not closed: {detail}', { detail: failure })}
          </span>
        ) : null}
      </div>
    </form>
  );
}

function EdgeRules() {
  const t2 = useT2();
  const { data, error, mutate } = useSWR('agentic-edge-rules', () => agenticApi.edgeRules(), { shouldRetryOnError: false });
  const [failure, setFailure] = useState<string | null>(null);

  async function remove(rule: EdgeRule) {
    setFailure(null);
    try {
      await agenticApi.removeEdgeRule(rule.id);
      await mutate();
    } catch (e) {
      setFailure(errorText(e));
    }
  }

  return (
    <div className="space-y-2" aria-label={t2('Edge rules')}>
      <h3 className="text-xs font-medium uppercase tracking-wide text-fg-muted">{t2('At the edge')}</h3>
      <p className="text-xs text-fg-muted">
        {t2('Client fingerprint blocks (from an agent above) and virtual patches that close a path being exploited on one host until a fix ships. Both are Cloudflare custom rules, placed through the same approvals as any response action, and removed by the rule the edge returned.')}
      </p>
      {error ? (
        <p role="alert" className="text-sm text-red-300">
          {t2('Edge rules could not be loaded: {detail}', { detail: errorText(error) })}
        </p>
      ) : data && data.rules.length > 0 ? (
        <ul className="space-y-1 text-sm">
          {data.rules.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-2 border-t border-surface-border pt-1">
              <span className="text-fg-primary">{r.kind === 'fingerprint' ? t2('Fingerprint') : t2('Virtual patch')}</span>
              <span className="font-mono text-xs text-fg-muted">{r.target}</span>
              <span className={`text-xs ${r.state === 'failed' || r.state === 'removal_failed' ? 'text-red-300' : 'text-fg-muted'}`}>
                {r.detail && (r.state === 'failed' || r.state === 'removal_failed')
                  ? t2('{state}: {detail}', { state: t2(EDGE_STATE[r.state]), detail: r.detail })
                  : r.state === 'active' && r.expires_at
                    ? t2('{state}, until {when}', {
                        state: t2(EDGE_STATE[r.state]),
                        when: new Date(r.expires_at).toLocaleString(),
                      })
                    : t2(EDGE_STATE[r.state])}
              </span>
              {r.removable && (r.state === 'active' || r.state === 'removal_held' || r.state === 'removal_failed') ? (
                <button type="button" onClick={() => remove(r)} className="text-xs underline text-fg-primary">
                  {t2('Remove')}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : data ? (
        <p className="text-sm text-fg-muted">{t2('Nothing placed at the edge.')}</p>
      ) : null}
      {failure ? (
        <p role="alert" className="text-xs text-red-300">
          {t2('Not removed: {detail}', { detail: failure })}
        </p>
      ) : null}
      <ClosePath onPlaced={() => void mutate()} />
    </div>
  );
}

export function ContainmentPolicyList({ data, onSaved }: { data: ContainmentPolicies; onSaved: () => void }) {
  const t2 = useT2();
  const live = data.scenarios.filter((s) => s.mode === 'live').length;
  const preview = data.scenarios.filter((s) => s.mode === 'preview').length;
  return (
    <div className="space-y-2">
      <p className="text-sm text-fg-primary">
        {t2(live === 1 ? '{live} scenario live · {preview} in preview · {off} off' : '{live} scenarios live · {preview} in preview · {off} off', {
          live,
          preview,
          off: data.scenarios.length - live - preview,
        })}
      </p>
      <ul className="space-y-2">
        {data.scenarios.map((s) => (
          <PolicyRow key={`${s.scenario}:${s.version}`} policy={s} labels={data.actions} onSaved={onSaved} />
        ))}
      </ul>
    </div>
  );
}

export function ContainmentPanel() {
  const t2 = useT2();
  const { data, error, mutate } = useSWR('agentic-containment', () => agenticApi.containment(), { shouldRetryOnError: false });
  return (
    <section aria-label={t2('Containment')} className="space-y-3">
      <h2 className="text-sm font-medium text-fg-primary">{t2('Containment at machine speed')}</h2>
      <p className="text-xs text-fg-muted">
        {t2("An agent reaches its next stage in minutes. Each scenario below is off until you turn it on, runs only the actions you tick, and needs the deployment's alert-triggered playbooks switched on as well.")}
      </p>
      {error ? (
        <p role="alert" className="text-sm text-red-300">
          {t2('Containment settings could not be loaded: {detail}', { detail: errorText(error) })}
        </p>
      ) : data ? (
        <ContainmentPolicyList data={data} onSaved={() => void mutate()} />
      ) : (
        <p className="text-sm text-fg-muted">{t2('Loading containment settings…')}</p>
      )}
      <Tempo />
      <EdgeRules />
      <AuthorisedTests />
    </section>
  );
}
