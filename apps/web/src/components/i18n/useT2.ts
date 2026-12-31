'use client';

import { useCallback } from 'react';
import { t2 } from '@/lib/i18n/full';

import { useLocale } from './LocaleProvider';

/**
 * The full catalogue's translator, bound to the active locale.
 *
 * Lives beside `LocaleProvider` rather than in `lib/i18n/full/` so the
 * dependency runs one way: `lib` knows nothing about React or about
 * `components/`, and a `lib` module that imported a component-layer hook would
 * be the reverse edge that makes the module impossible to test in isolation.
 * The rule costs this file's location and nothing else.
 *
 * `t2` itself, deliberately: this is a *thin* binding with the same argument
 * list, so a call site reads
 *
 *     const t = useT2();
 *     <h2>{t('Retention')}</h2>
 *     <th>{t('Open', undefined, 'case')}</th>
 *
 * and nothing about the chain, the context suffix or the degradation order is
 * restated at the call site. `useCallback` on `[locale]` matters beyond tidiness
 * — a component that puts `t` in a `useMemo` or an effect dependency list must
 * re-render when the operator switches language, and a fresh function per
 * render would make that memo recompute on every parent render instead.
 *
 * No provider in the tree? `useLocale()` answers the base locale, so the page
 * renders English. Same decision as `useLocale`'s own fallback: an untranslated
 * tree has a sensible default, unlike a themeless one.
 */
export function useT2(): (
  s: string,
  values?: Record<string, string | number>,
  ctx?: string,
) => string {
  const { locale } = useLocale();
  return useCallback(
    (s: string, values?: Record<string, string | number>, ctx?: string) => t2(locale, s, values, ctx),
    [locale],
  );
}
