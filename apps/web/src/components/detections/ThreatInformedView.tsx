'use client';

/**
 * Coverage gaps ranked by who targets this tenant.
 *
 * - **No profile, no ranking.** Until the tenant's sectors and countries are
 *   set the page asks for them; an empty table would read as "nothing
 *   missing".
 * - **The blind spot is stated.** Groups with no recorded sector or country
 *   are never ranked for anyone, and the page says how many.
 * - **A score orders work.** It is the sum, over relevant groups, of 1 for a
 *   sector match and 1 for a country match, and is labelled as such.
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import useSWR from 'swr';
import { clsx } from 'clsx';

import { ApiError, apiErrorDetail, threatInformedApi } from '@/lib/api';
import { useT2 } from '@/components/i18n/useT2';

function label(sector: string): string {
  return sector.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
}

export function ThreatInformedView() {
  const t2 = useT2();
  const profile = useSWR('threat-profile', () => threatInformedApi.profile());
  const [includeCovered, setIncludeCovered] = useState(false);
  const gaps = useSWR(['threat-informed', includeCovered], () => threatInformedApi.gaps(200, includeCovered));

  const [sectors, setSectors] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [countryQuery, setCountryQuery] = useState('');
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);

  const stored = profile.data?.profile;
  useEffect(() => {
    if (stored) {
      setSectors(stored.sectors);
      setCountries(stored.countries);
    }
  }, [stored]);

  const countryNames = useMemo(
    () => Object.fromEntries((profile.data?.vocabulary.countries ?? []).map((c) => [c.code, c.name])),
    [profile.data],
  );
  const countryMatches = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    if (!q) return [];
    return (profile.data?.vocabulary.countries ?? [])
      .filter((c) => !countries.includes(c.code) && (c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q))
      .slice(0, 8);
  }, [countryQuery, countries, profile.data]);

  const save = useCallback(async () => {
    setSaving(true);
    setFailure(null);
    try {
      await threatInformedApi.saveProfile({ sectors, countries });
      await Promise.all([profile.mutate(), gaps.mutate()]);
      setEditing(false);
    } catch (err) {
      setFailure(err instanceof ApiError ? apiErrorDetail(err.body) || err.message : t2('Could not save the profile.'));
    } finally {
      setSaving(false);
    }
  }, [countries, gaps, profile, sectors, t2]);

  const showEditor = editing || (profile.data && !stored);
  const data = gaps.data;

  return (
    <div className="space-y-6 p-6">
      <header>
        <h1 className="text-xl font-semibold text-gray-100">{t2('Threat-informed coverage gaps')}</h1>
        <p className="mt-1 max-w-3xl text-sm text-gray-400">
          {t2(
            'The ATT&CK techniques used by threat groups that target your sectors and countries, with no executable detection rule. Groups and their techniques come from MITRE ATT&CK; the sectors and countries they target come from the MISP galaxy. Both are pinned.',
          )}
        </p>
      </header>

      <section className="rounded-xl border border-gray-800 bg-gray-900/60 p-4" aria-label={t2('Threat profile')}>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-gray-200">{t2('Your threat profile')}</h2>
          {stored && !editing && (
            <button type="button" onClick={() => setEditing(true)} className="text-xs text-sky-400 hover:underline">
              {t2('Edit')}
            </button>
          )}
        </div>
        {profile.isLoading ? (
          <p className="mt-2 text-xs text-gray-500">{t2('Loading…')}</p>
        ) : profile.error ? (
          <p className="mt-2 text-xs text-red-400" role="alert">
            {t2("Couldn't load the threat profile.")}
          </p>
        ) : showEditor ? (
          <div className="mt-3 space-y-3">
            <div>
              <p className="mb-1 text-xs text-gray-400">{t2('Sectors you operate in')}</p>
              <div className="flex flex-wrap gap-1.5">
                {(profile.data?.vocabulary.sectors ?? []).map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={sectors.includes(s)}
                    onClick={() => setSectors((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]))}
                    className={clsx(
                      'rounded-md px-2 py-1 text-xs ring-1',
                      sectors.includes(s) ? 'bg-sky-500/15 text-sky-200 ring-sky-500/40' : 'text-gray-400 ring-gray-800 hover:bg-gray-800',
                    )}
                  >
                    {label(s)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="ti-country" className="mb-1 block text-xs text-gray-400">
                {t2('Countries you operate in')}
              </label>
              <div className="flex flex-wrap items-center gap-1.5">
                {countries.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCountries((cur) => cur.filter((x) => x !== c))}
                    className="rounded-md bg-gray-800 px-2 py-1 text-xs text-gray-200"
                    aria-label={t2('Remove {name}', { name: countryNames[c] || c })}
                  >
                    {countryNames[c] || c} ×
                  </button>
                ))}
                <input
                  id="ti-country"
                  value={countryQuery}
                  onChange={(e) => setCountryQuery(e.target.value)}
                  placeholder={t2('Add a country')}
                  className="w-44 rounded-md border border-gray-800 bg-gray-950 px-2 py-1 text-xs text-gray-200"
                />
              </div>
              {countryMatches.length > 0 && (
                <ul className="mt-1 flex flex-wrap gap-1.5">
                  {countryMatches.map((c) => (
                    <li key={c.code}>
                      <button
                        type="button"
                        onClick={() => {
                          setCountries((cur) => [...cur, c.code]);
                          setCountryQuery('');
                        }}
                        className="rounded-md px-2 py-1 text-xs text-gray-300 ring-1 ring-gray-800 hover:bg-gray-800"
                      >
                        {c.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-1 text-[11px] text-gray-500">
                {t2('Only countries some profiled group is recorded targeting can be chosen.')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={saving || (sectors.length === 0 && countries.length === 0)}
                onClick={() => void save()}
                className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300 hover:bg-emerald-500/20 disabled:opacity-50"
              >
                {saving ? t2('Saving…') : t2('Save profile')}
              </button>
              {stored && (
                <button type="button" onClick={() => setEditing(false)} className="text-xs text-gray-400 hover:underline">
                  {t2('Cancel')}
                </button>
              )}
            </div>
            {failure && (
              <p className="text-xs text-red-400" role="alert">
                {failure}
              </p>
            )}
          </div>
        ) : stored ? (
          <p className="mt-2 text-sm text-gray-300">
            {stored.sectors.map(label).join(', ') || t2('No sector')} ·{' '}
            {stored.countries.map((c) => countryNames[c] || c).join(', ') || t2('No country')}
          </p>
        ) : null}
      </section>

      {gaps.isLoading ? (
        <p className="text-sm text-gray-500">{t2('Ranking…')}</p>
      ) : gaps.error ? (
        <p className="text-sm text-red-400" role="alert">
          {t2("Couldn't load the ranking.")}
        </p>
      ) : data && !data.profile ? (
        <p className="text-sm text-gray-400">{data.note}</p>
      ) : data ? (
        <>
          <section className="grid grid-cols-2 gap-3 md:grid-cols-4" aria-label={t2('Summary')}>
            {[
              ['Relevant groups', String(data.relevant_groups.length)],
              ['Techniques they use', String(data.summary?.techniques_used ?? 0)],
              ['With an executable rule', String(data.summary?.techniques_with_executable_rule ?? 0)],
              ['Weighted coverage', `${Math.round((data.summary?.weighted_coverage ?? 0) * 100)}%`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-gray-800 bg-gray-900/60 p-3">
                <p className="text-xs text-gray-500">{t2(k)}</p>
                <p className="mt-1 text-lg font-semibold text-gray-100">{v}</p>
              </div>
            ))}
          </section>
          <p className="text-xs text-gray-500">
            {t2('{count} of {total} groups have no recorded sector or country and are not ranked for anyone.', {
              count: data.groups_without_sector_or_country,
              total: data.groups_total,
            })}{' '}
            {data.note}
          </p>

          <section aria-label={t2('Ranked techniques')} className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-200">
                {includeCovered
                  ? t2('All techniques, gaps first')
                  : t2('Gaps ({count})', { count: data.summary?.gaps ?? 0 })}
              </h2>
              <label className="flex items-center gap-2 text-xs text-gray-400">
                <input type="checkbox" checked={includeCovered} onChange={(e) => setIncludeCovered(e.target.checked)} />
                {t2('Show covered techniques too')}
              </label>
            </div>
            {data.techniques.length === 0 ? (
              <p className="text-sm text-gray-400">
                {t2('Every technique these groups are recorded using has at least one executable rule.')}
              </p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-900 text-gray-400">
                    <tr>
                      <th className="px-3 py-2">{t2('Technique')}</th>
                      <th className="px-3 py-2">{t2('Score')}</th>
                      <th className="px-3 py-2">{t2('Executable rules')}</th>
                      <th className="px-3 py-2">{t2('Groups using it')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.techniques.map((t) => (
                      <tr key={t.id} className="border-t border-gray-800 align-top">
                        <td className="px-3 py-2">
                          <span className="font-mono text-gray-300">{t.id}</span>{' '}
                          <span className="text-gray-200">{t.name}</span>
                          <span className="block text-[11px] text-gray-500">{t.tactics.join(', ')}</span>
                        </td>
                        <td className="px-3 py-2 text-gray-200">{t.score}</td>
                        <td className={clsx('px-3 py-2', t.executable_rules ? 'text-emerald-400' : 'text-amber-300')}>
                          {t.executable_rules || t2('none')}
                        </td>
                        <td className="px-3 py-2 text-gray-400">
                          {t.groups.slice(0, 6).join(', ')}
                          {t.groups.length > 6 ? t2(' and {count} more', { count: t.groups.length - 6 }) : ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      ) : null}
    </div>
  );
}
