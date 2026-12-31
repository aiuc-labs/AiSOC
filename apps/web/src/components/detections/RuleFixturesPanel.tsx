'use client';

/**
 * A custom rule's fixtures: the events it must fire on and must stay silent
 * on, and how its saved body does against them right now.
 *
 * - **"Not measured" until there is a positive.** With no true-positive
 *   fixture there is nothing to show the rule catches, so no pass/fail is
 *   drawn.
 * - **Refusals are the API's sentence.** Adding a fixture an active rule
 *   fails, or removing an active rule's last fixture of a kind, is refused
 *   with the reason, shown verbatim.
 */

import { useCallback, useState } from 'react';
import useSWR from 'swr';
import { clsx } from 'clsx';

import { useT2 } from '@/components/i18n/useT2';
import { ApiError, apiErrorDetail, ruleFixturesApi, type RuleFixture } from '@/lib/api';

function reasonOf(err: unknown, fallback: string): string {
  if (err instanceof ApiError) return apiErrorDetail(err.body) || err.message;
  if (err instanceof Error) return err.message;
  return fallback;
}

export function RuleFixturesPanel({ ruleId }: { ruleId: string }) {
  const t2 = useT2();
  const { data, error, isLoading, mutate } = useSWR(['rule-fixtures', ruleId], () => ruleFixturesApi.list(ruleId));
  const [kind, setKind] = useState<RuleFixture['kind']>('positive');
  const [label, setLabel] = useState('');
  const [event, setEvent] = useState('');
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const add = useCallback(async () => {
    setFailure(null);
    let parsed: unknown;
    try {
      parsed = JSON.parse(event);
    } catch {
      setFailure(t2('The event must be a JSON object.'));
      return;
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      setFailure(t2('The event must be a JSON object.'));
      return;
    }
    setBusy(true);
    try {
      await ruleFixturesApi.add(ruleId, [{ kind, label: label.trim(), event: parsed as Record<string, unknown> }]);
      setEvent('');
      setLabel('');
      await mutate();
    } catch (err) {
      setFailure(reasonOf(err, t2('Could not add the fixture.')));
    } finally {
      setBusy(false);
    }
  }, [event, kind, label, mutate, ruleId, t2]);

  const remove = useCallback(
    async (id: string) => {
      setFailure(null);
      try {
        await ruleFixturesApi.remove(ruleId, id);
        await mutate();
      } catch (err) {
        setFailure(reasonOf(err, t2('Could not remove the fixture.')));
      }
    },
    [mutate, ruleId, t2],
  );

  if (isLoading) return <p className="text-xs text-gray-500">{t2('Loading fixtures…')}</p>;
  if (error) {
    return (
      <p className="text-xs text-red-400" role="alert">
        {t2("Couldn't load this rule's fixtures.")}
      </p>
    );
  }

  const fixtures = data?.fixtures ?? [];
  const evaluation = data?.evaluation ?? null;
  const outcomeFor = (f: RuleFixture) => {
    const sameKind = fixtures.filter((x) => x.kind === f.kind);
    const index = sameKind.findIndex((x) => x.id === f.id);
    return evaluation?.outcomes.find((o) => o.kind === f.kind && o.index === index);
  };

  return (
    <div className="space-y-3" aria-label={t2('Rule fixtures')}>
      <p className="text-xs">
        <span className="text-gray-300">
          {t2('{positive} true-positive · {negative} benign', {
            positive: data?.positive ?? 0,
            negative: data?.negative ?? 0,
          })}
        </span>
        {' · '}
        {evaluation === null ? (
          <span className="text-gray-500">{t2('not measured: add a true-positive fixture')}</span>
        ) : evaluation.passed ? (
          <span className="text-emerald-400">{t2('the saved rule passes all of them')}</span>
        ) : (
          <span className="text-red-400">
            {t2('the saved rule fails: {reason}', {
              reason: evaluation.reason || t2('see below'),
            })}
          </span>
        )}
        {(data?.positive ?? 0) > 0 && (data?.negative ?? 0) === 0 && (
          <span className="block text-amber-300">
            {t2('Add a benign fixture before this rule can be enabled.')}
          </span>
        )}
      </p>

      {fixtures.length > 0 && (
        <ul className="space-y-1.5">
          {fixtures.map((f) => {
            const outcome = outcomeFor(f);
            return (
              <li key={f.id} className="rounded-md border border-gray-800 bg-gray-950/40 px-2 py-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span
                      className={clsx(
                        'rounded px-1.5 py-0.5 text-[10px] uppercase',
                        f.kind === 'positive' ? 'bg-amber-500/10 text-amber-300' : 'bg-sky-500/10 text-sky-300',
                      )}
                    >
                      {f.kind === 'positive' ? t2('must fire') : t2('must not fire')}
                    </span>
                    <span className="text-gray-300">{f.label || t2('unlabelled')}</span>
                    {outcome && (
                      <span className={outcome.ok ? 'text-emerald-400' : 'text-red-400'}>
                        {outcome.ok
                          ? t2('passes')
                          : outcome.fired
                            ? t2('fired')
                            : t2('did not fire')}
                      </span>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => void remove(f.id)}
                    className="text-gray-500 hover:text-red-300"
                    aria-label={t2('Remove fixture {label}', { label: f.label || f.id })}
                  >
                    {t2('Remove')}
                  </button>
                </div>
                <code className="mt-1 block truncate font-mono text-[11px] text-gray-500">{JSON.stringify(f.event)}</code>
              </li>
            );
          })}
        </ul>
      )}

      <div className="space-y-2 rounded-md border border-gray-800 p-2">
        <div role="group" aria-label={t2('Fixture kind')} className="flex gap-1">
          {(['positive', 'negative'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={clsx(
                'rounded px-2 py-1 text-xs',
                kind === k ? 'bg-gray-700 text-gray-100' : 'text-gray-400 hover:bg-gray-800',
              )}
            >
              {k === 'positive' ? t2('True positive') : t2('Benign')}
            </button>
          ))}
        </div>
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder={t2('Label (what this event is)')}
          aria-label={t2('Fixture label')}
          className="w-full rounded-md border border-gray-800 bg-gray-950 px-2 py-1 text-xs text-gray-200"
        />
        <textarea
          value={event}
          onChange={(e) => setEvent(e.target.value)}
          placeholder='{"event_name": "ConsoleLogin", "user_type": "Root"}'
          aria-label={t2('Fixture event (JSON)')}
          rows={3}
          className="w-full rounded-md border border-gray-800 bg-gray-950 px-2 py-1 font-mono text-xs text-gray-200"
        />
        <button
          type="button"
          disabled={busy || !event.trim()}
          onClick={() => void add()}
          className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300 hover:bg-emerald-500/20 disabled:opacity-50"
        >
          {busy ? t2('Adding…') : t2('Add fixture')}
        </button>
      </div>

      {failure && (
        <p className="text-xs text-red-400" role="alert">
          {failure}
        </p>
      )}
    </div>
  );
}
