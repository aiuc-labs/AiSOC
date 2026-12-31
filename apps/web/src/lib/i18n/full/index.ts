/**
 * The fork-private `full` catalogue: a second translation table, beside the
 * official one, that the official mechanism knows nothing about.
 *
 * Why a second catalogue exists at all
 * ------------------------------------
 * `apps/web/src/lib/i18n/messages/` covers 178 keys across twelve locales and
 * is guarded by `scripts/check_i18n_keys.py`, whose ratchet is
 * `MAX_UNTRANSLATED = 6` — a **global** ceiling, summed over every locale.
 * That budget is right for the five analyst surfaces it was written for and
 * cannot hold a full-console Chinese translation: 3,000+ keys would need a
 * ratchet of 3,000, which is the same as deleting it. Raising it would take
 * the one control that keeps the official catalogue honest away from it.
 *
 * So the full-console work goes here instead:
 *
 * * `messages/**` is untouched — not one byte, no key added, no export
 *   changed. The official gate, its ceiling and the language panel keep
 *   measuring exactly what they measured before.
 * * this directory is imported **directly** by the components that use it
 *   (`@/lib/i18n/full`), never re-exported from `messages/` or wired into
 *   `CATALOGUES`. A component that adopts a key here is opting in, visibly,
 *   one call site at a time.
 * * `scripts/check_i18n_full.py` is this directory's own gate, run by hand.
 *   It is not in CI and it does not replace the official one.
 *
 * The lookup chain, and why the order cannot be rearranged
 * --------------------------------------------------------
 * 1. **official catalogue** — the locale itself, then its `en` fallback. A
 *    hit returns immediately, so the 178 official keys keep winning. That is
 *    deliberate: upstream translations and the fork's existing terminology
 *    fixes outrank anything added here, and a key the two catalogues both
 *    define renders the official string. When upstream catches up on a key
 *    this directory already covers, the entry here simply goes inert — the
 *    merge needs no edit on either side.
 * 2. **full catalogue for the locale** — `zh` reads `zhFull`, everything else
 *    reads `enFull`.
 * 3. **`enFull`** — a `zh` key that has not been translated yet renders its
 *    English original.
 * 4. **the key itself** — neither catalogue has it.
 *
 * Step 3 is the load-bearing one. A partially translated catalogue is the
 * normal state during a 3,000-key migration, and the difference between
 * "renders English" and "renders `settings.retentionPanel.save`" is the whole
 * reason this module exists: the first is a page that works in a second
 * language, the second is a page that looks broken. Step 4 stays honest for
 * the same reason the official `translate` keeps it — a missing key names
 * itself rather than rendering blank.
 *
 * How "official hit" is decided
 * -----------------------------
 * `translate()` returns the key **unchanged** when both the locale and the
 * base catalogue miss. So `translate(locale, key) !== key` is a hit and
 * `=== key` is a miss, without a second lookup API and without touching the
 * official module. The judgement is only sound because of that documented
 * behaviour, which is why `t2.test.ts` asserts it directly: changing the
 * official miss behaviour to anything else (a blank, a placeholder, a
 * console warning) would silently make every full key unreachable, and this
 * is the only place that would notice.
 *
 * Interpolation is duplicated on purpose
 * --------------------------------------
 * The official `interpolate` is module-private and its module is not ours to
 * change, so the semantics are re-implemented here and pinned by tests rather
 * than by a comment: values are inserted as text and never parsed (a
 * translated string can never become markup), and a placeholder with no value
 * is left **as written** so the gap is visible in the sentence instead of
 * producing a confident claim with a hole in it. No `Intl` formatting lives
 * here; numbers and dates keep going through the official formatters.
 */

import { translate } from '../index';
import { BASE_LOCALE, type LocaleCode } from '../locales';
import { enFull } from './enFull';
import { zhFull } from './zhFull';

/**
 * The tables a lookup reads: `en` is required, the rest are optional and
 * added when a locale reaches the point of having its own file.
 *
 * Values are `unknown` for the same reason the official `lookup` takes
 * `unknown` — a catalogue is a nested literal written by hand, and the
 * resolver validates the shape as it walks instead of forcing every author
 * through a mapped type that buys nothing at the call site.
 */
export type FullTables = { readonly en: unknown } & { readonly [L in LocaleCode]?: unknown };

const FULL_TABLES: FullTables = { en: enFull, zh: zhFull };

/** Walk a dotted path, returning a string only if the leaf is one. */
function lookup(catalogue: unknown, path: string): string | undefined {
  let current: unknown = catalogue;
  for (const part of path.split('.')) {
    if (typeof current !== 'object' || current === null || !(part in current)) return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === 'string' ? current : undefined;
}

/**
 * Substitute `{name}` placeholders, byte for byte the official behaviour.
 *
 * Values are inserted as text and never parsed; a placeholder with no value is
 * left as written. `t2.test.ts` asserts both, so a later "optimisation" that
 * blanks an unfilled placeholder, or runs the value through `String()` on a
 * parsed object, fails there rather than in front of a reader.
 */
function interpolate(template: string, values?: Record<string, string | number>): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : whole,
  );
}

export function t2(locale: LocaleCode, key: string, values?: Record<string, string | number>): string {
  return t2WithTables(FULL_TABLES, locale, key, values);
}

/**
 * `t2` against an explicit set of tables.
 *
 * Exported for `t2.test.ts` and nothing else: the chain's precedence has to be
 * measured with a key that *both* catalogues define, and shipping a duplicate
 * entry in `enFull`/`zhFull` permanently to make that measurable would put a
 * dead string in the product. Production callers use `t2`.
 */
export function t2WithTables(
  tables: FullTables,
  locale: LocaleCode,
  key: string,
  values?: Record<string, string | number>,
): string {
  const official = translate(locale, key);
  if (official !== key) return official;

  const primary = locale === BASE_LOCALE ? tables.en : tables[locale] ?? tables.en;
  const direct = lookup(primary, key);
  if (direct !== undefined) return interpolate(direct, values);

  if (primary !== tables.en) {
    const base = lookup(tables.en, key);
    if (base !== undefined) return interpolate(base, values);
  }

  return key;
}

export { enFull } from './enFull';
export { zhFull } from './zhFull';
