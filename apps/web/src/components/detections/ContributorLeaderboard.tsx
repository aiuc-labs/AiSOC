'use client';

import { useMemo, useState } from 'react';

import { useT2 } from '@/components/i18n/useT2';
import {
  DETECTION_CATEGORIES,
  EXECUTABLE_DETECTION_COUNT,
} from '@/data/corpusStats';

const CONTRIBUTE_URL =
  'https://github.com/beenuar/AiSOC/blob/main/.github/PULL_REQUEST_TEMPLATE/detection_rule.md';
const DETECTIONS_URL =
  'https://github.com/beenuar/AiSOC/tree/main/detections';

interface Contributor {
  name: string;
  rules: number;
  categories: string[];
  badge: 'platinum' | 'gold' | 'silver' | 'bronze';
}

const BADGE_STYLES: Record<Contributor['badge'], { bg: string; text: string; border: string }> = {
  platinum: { bg: 'bg-violet-500/10', text: 'text-violet-300', border: 'border-violet-500/30' },
  gold:     { bg: 'bg-amber-500/10',  text: 'text-amber-300',  border: 'border-amber-500/30' },
  silver:   { bg: 'bg-gray-400/10',   text: 'text-gray-300',   border: 'border-gray-400/30' },
  bronze:   { bg: 'bg-orange-500/10',  text: 'text-orange-300', border: 'border-orange-500/30' },
};

/** Badge tiers, spelled for display before they are translated. */
const BADGE_LABEL: Record<Contributor['badge'], string> = {
  platinum: 'Platinum',
  gold: 'Gold',
  silver: 'Silver',
  bronze: 'Bronze',
};

// The core row is the executable corpus, read from the generated artefact
// rather than typed: it once claimed 218 rules across 5 categories, which
// matched neither the engine (833 at the time, 2,603 now) nor the indexed
// corpus — the reason it reads the artefact is that both figures move.
const CORE_CONTRIBUTORS: Contributor[] = [
  {
    name: 'AiSOC',
    rules: EXECUTABLE_DETECTION_COUNT,
    categories: Object.keys(DETECTION_CATEGORIES),
    badge: 'platinum',
  },
];

const BADGE_THRESHOLDS: { tier: Contributor['badge']; min: number }[] = [
  { tier: 'platinum', min: 50 },
  { tier: 'gold',     min: 20 },
  { tier: 'silver',   min: 10 },
  { tier: 'bronze',   min: 1 },
];

type SortKey = 'rules' | 'name';

export function ContributorLeaderboard() {
  const t2 = useT2();
  const [sortBy, setSortBy] = useState<SortKey>('rules');

  const sorted = useMemo(() => {
    const list = [...CORE_CONTRIBUTORS];
    if (sortBy === 'rules') {
      list.sort((a, b) => b.rules - a.rules);
    } else {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [sortBy]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-white">
            {t2('Detection rule contributors')}
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-gray-400">
            {t2(
              'Community members and teams that contribute Sigma rules, platform-native detections, and cross-platform translations to the open-source detection corpus.',
            )}
          </p>
        </div>
        <a
          href={CONTRIBUTE_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-400"
        >
          {t2('Contribute a rule')}
          <svg
            viewBox="0 0 20 20"
            className="h-3.5 w-3.5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v3.69a.75.75 0 001.5 0v-5.5a.75.75 0 00-.75-.75h-5.5a.75.75 0 000 1.5h3.69L5.22 13.72a.75.75 0 000 1.06z" />
          </svg>
        </a>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        {BADGE_THRESHOLDS.map((t) => {
          const s = BADGE_STYLES[t.tier];
          return (
            <div
              key={t.tier}
              className={`rounded-lg border ${s.border} ${s.bg} p-3 text-center`}
            >
              <div className={`text-xs font-bold uppercase tracking-wider ${s.text}`}>
                {t2(BADGE_LABEL[t.tier])}
              </div>
              <div className="mt-1 text-[10px] text-gray-400">
                {t2('{count}+ rules', { count: t.min })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-3 border-b border-white/5 pb-3">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {t2('Sort by')}
          </span>
          {(['rules', 'name'] as SortKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setSortBy(key)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                sortBy === key
                  ? 'bg-white/10 text-white'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {key === 'rules' ? t2('Rule count') : t2('Name')}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-3">
          {sorted.map((c, i) => {
            const s = BADGE_STYLES[c.badge];
            return (
              <div
                key={c.name}
                className="flex items-center gap-4 rounded-lg border border-white/5 bg-black/20 p-4"
              >
                <span className="w-6 text-right text-sm font-bold text-gray-500">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white truncate">
                      {c.name}
                    </span>
                    <span
                      className={`rounded-full border ${s.border} ${s.bg} px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${s.text}`}
                    >
                      {t2(BADGE_LABEL[c.badge])}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {c.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-gray-400"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-white">{c.rules}</span>
                  <span className="ml-1 text-xs text-gray-500">{t2('rules')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {sorted.length <= 1 && (
        <div className="mt-6 rounded-lg border border-dashed border-white/10 bg-black/20 p-6 text-center">
          <p className="text-sm text-gray-400">
            {t2('The community leaderboard grows as detection rule PRs are merged.')}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {t2('Submit your first rule using the')}{' '}
            <a
              href={CONTRIBUTE_URL}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-dotted hover:text-gray-300"
            >
              {t2('detection rule PR template')}
            </a>{' '}
            {t2('and earn your first badge.')}
          </p>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
        <p className="text-xs text-gray-500">
          {t2('Corpus:')}{' '}
          <a
            href={DETECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-dotted hover:text-gray-300"
          >
            {t2('{count} executable rules across {categories} categories', {
              count: sorted.reduce((sum, c) => sum + c.rules, 0).toLocaleString(),
              categories: [...new Set(sorted.flatMap((c) => c.categories))].length,
            })}
          </a>
        </p>
        <p className="text-xs text-gray-500">
          {t2('Badge tiers update as PRs are merged.')}
        </p>
      </div>
    </div>
  );
}
