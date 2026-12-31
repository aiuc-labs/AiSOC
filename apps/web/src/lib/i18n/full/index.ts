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
 * Keys are the English sentence itself
 * ------------------------------------
 * `t2(locale, 'Save retention policy')`, not `t2(locale,
 * 'settings.retentionPanel.save')`. The key **is** the text a component
 * renders today, character for character: case, punctuation, the `…`, the
 * `{name}` placeholders. Three properties follow, and they are the reason for
 * the shape:
 *
 * * **A sentence key cannot drift from the component.** A slug can quietly
 *   come to mean something else while the sentence beside it is edited; the
 *   sentence is compared against the component by the gate, so drift is a
 *   failing check rather than a wrong translation discovered in use.
 * * **The fallback is always readable English.** Every step of the chain ends
 *   in a string a reader can act on — never a slug. That property is
 *   impossible to state with dotted keys, whose ultimate fallback is
 *   `settings.retentionPanel.save` on screen.
 * * **Adoption is one line.** `t('Save retention policy')` replacing
 *   `'Save retention policy'` changes no meaning, so a batch can move a
 *   surface across without a naming decision per string.
 *
 * The cost, paid deliberately: two different meanings of the same English word
 * collide. `Open` is a column header over a count of open cases on one page and
 * the verb on a link on another. Those get a context suffix (see below); a
 * sentence whose meaning is stable across the console gets **no** suffix and no
 * per-surface entry, because a generic translation is one string to review
 * instead of a dozen that can disagree.
 *
 * Context disambiguation: `sentence||ctx`
 * ---------------------------------------
 * When a sentence genuinely means two things, the key is `Open||case` and
 * `Open||marketplace`: the sentence, `||`, then a short lowercase kebab label
 * naming the context (`case`, `marketplace`, `dialog-title`). Both tables carry
 * the full `sentence||ctx` key; the *value* is the translation of the sentence
 * alone. `enFull` maps it to `Open` — the registry entry states the sentence it
 * disambiguates, never the suffixed key.
 *
 * The suffix is looked up **before** the bare sentence ("specific before
 * generic"): a context entry was written because the generic reading is wrong
 * here, so it must win wherever it exists, and the generic entry is a fallback
 * for the contexts nobody has specialised. The reverse order — generic first —
 * would make every context entry unreachable the day someone adds a generic
 * translation for the same sentence, and nothing on a page would show it.
 *
 * The suffix never reaches the DOM. Every miss in the chain returns the bare
 * sentence, so a typo in a `ctx` argument renders English, not `Open||cas`.
 * The gate caps the suffix at a lowercase kebab label and fails on any other
 * spelling, because a convention that is only written down is a convention
 * that is only followed until the next contributor.
 *
 * Flat lookup, not a dotted walk
 * ------------------------------
 * The official `lookup` walks `.`-separated segments. That is right for
 * `settings.retentionPanel.save` and fatal here: a sentence key carries
 * periods (`Retention saved. The purge worker applies it on its next pass.`),
 * spaces and braces, and walking it as a path either misses for the wrong
 * reason or finds an unrelated node. So both tables are **one flat object,
 * one level, exact string match**, and nesting is a gate failure rather than a
 * supported shape.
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
 *    reads `enFull`. Within a table: `sentence||ctx` first, then `sentence`.
 * 3. **`enFull`** — a `zh` key that has not been translated yet renders its
 *    English original, and `enFull` is *by invariant* the identity registry
 *    (`'Save retention policy': 'Save retention policy'`), so this step cannot
 *    introduce a second wording. The gate enforces that invariant, which is
 *    what makes "degrade to en" and "degrade to the component's own text" the
 *    same statement.
 * 4. **the sentence itself** — neither catalogue has it. Same string as step 3
 *    for an `en` locale, and the same readable sentence for `zh`.
 *
 * Step 3/4 are the whole point of the shape. A partially translated catalogue
 * is the normal state during a 3,000-key migration, and the difference between
 * "renders English" and "renders a slug" is the difference between a page that
 * works in a second language and a page that looks broken. Because the fallback
 * is the key, an untranslated sentence is English **by construction**, with no
 * separate English text to keep in sync.
 *
 * How "official hit" is decided
 * -----------------------------
 * `translate()` returns the key **unchanged** when both the locale and the
 * base catalogue miss. So `translate(locale, sentence) !== sentence` is a hit
 * and `=== sentence` is a miss, without a second lookup API and without
 * touching the official module. The judgement is only sound because of that
 * documented behaviour, which is why `t2.test.ts` asserts it directly: changing
 * the official miss behaviour to anything else (a blank, a placeholder, a
 * console warning) would silently make every full key unreachable, and this is
 * the only place that would notice.
 *
 * Interpolation is duplicated on purpose
 * --------------------------------------
 * The official `interpolate` is module-private and its module is not ours to
 * change, so the semantics are re-implemented here and pinned by tests rather
 * than by a comment: values are inserted as text and never parsed (a translated
 * string can never become markup), and a placeholder with no value is left **as
 * written** so the gap is visible in the sentence instead of producing a
 * confident claim with a hole in it. No `Intl` formatting lives here; numbers
 * and dates keep going through the official formatters.
 *
 * A sentence with a placeholder is not a key. `{field} retention in days` is
 * assembled at runtime from a label, so it never appears in a component as one
 * literal; registering it here would mean a `t()` call with a template key,
 * which is handled when the calling surface is wired, not by this table.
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
 * `unknown` — a catalogue is a literal written by hand, and the resolver
 * validates the shape as it matches instead of forcing every author through a
 * mapped type that buys nothing at the call site.
 */
export type FullTables = { readonly en: unknown } & { readonly [L in LocaleCode]?: unknown };

const FULL_TABLES: FullTables = { en: enFull, zh: zhFull };

/** Separator between the sentence and its disambiguating context label. */
const CTX_SEPARATOR = '||';

/**
 * Exact match on **one** level of a table.
 *
 * `hasOwnProperty` rather than `in`: a table is a plain object, so `in` answers
 * true for `toString` and `constructor`, and `t2('en', 'constructor')` would
 * then return a function. A sentence is never inherited, so ownership is the
 * correct question.
 *
 * A non-string leaf is a miss, not a translation: rendering an object gives
 * `[object Object]`, which is the defect the official `lookup` rejects for a
 * group key.
 */
function lookup(table: unknown, key: string): string | undefined {
  if (typeof table !== 'object' || table === null) return undefined;
  if (!Object.prototype.hasOwnProperty.call(table, key)) return undefined;
  const value = (table as Record<string, unknown>)[key];
  return typeof value === 'string' ? value : undefined;
}

/**
 * Look a sentence up in one table: the context entry first, then the bare
 * sentence.
 *
 * Order is "specific before generic" — see the file header. The consequence to
 * keep in mind when reading a batch: adding a generic `Open` translation later
 * does **not** re-open the decision made for `Open||case`; the context entry
 * still wins there, and any context that has no entry of its own picks up the
 * generic string.
 */
function resolve(table: unknown, sentence: string, ctx?: string): string | undefined {
  if (ctx) {
    const contextual = lookup(table, `${sentence}${CTX_SEPARATOR}${ctx}`);
    if (contextual !== undefined) return contextual;
  }
  return lookup(table, sentence);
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

/**
 * Translate one English sentence for one locale.
 *
 * `s` is the component's own text, verbatim. `ctx` is the optional short
 * context label (`'case'`, `'marketplace'`) that selects a disambiguated entry;
 * omit it whenever the generic translation reads correctly in this position.
 */
export function t2(
  locale: LocaleCode,
  s: string,
  values?: Record<string, string | number>,
  ctx?: string,
): string {
  return t2WithTables(FULL_TABLES, locale, s, values, ctx);
}

/**
 * `t2` against an explicit set of tables.
 *
 * @internal Exported for `t2.test.ts` and nothing else: the chain's precedence, the
 * degradation path and the interpolation semantics all have to be measured
 * with keys and tables that the shipped catalogue deliberately does not
 * contain — a dead string in the product is the price of measuring them
 * otherwise, and that price is not worth paying. Production callers use `t2`.
 */
export function t2WithTables(
  tables: FullTables,
  locale: LocaleCode,
  s: string,
  values?: Record<string, string | number>,
  ctx?: string,
): string {
  const official = translate(locale, s);
  if (official !== s) return official;

  const primary = locale === BASE_LOCALE ? tables.en : tables[locale] ?? tables.en;
  const direct = resolve(primary, s, ctx);
  if (direct !== undefined) return interpolate(direct, values);

  if (primary !== tables.en) {
    const base = resolve(tables.en, s, ctx);
    if (base !== undefined) return interpolate(base, values);
  }

  // The sentence, not the `sentence||ctx` key: the suffix is a lookup detail
  // and must never be rendered. Not interpolated either — the official
  // `translate` returns a miss unchanged, and a second interpretation of a
  // string nothing knows about is a difference a reader would have to explain.
  return s;
}

export { enFull } from './enFull';
export { zhFull } from './zhFull';
