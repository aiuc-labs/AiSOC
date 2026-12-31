/**
 * The fork-private lookup chain, pinned.
 *
 * Every test here locks one semantic that a later "cleanup" could plausibly
 * remove without any other test noticing — which is exactly how the official
 * catalogue once went green for its whole life while nothing imported it. Two
 * are load-bearing now:
 *
 * * **`renders the component text unchanged under en`** — if `t2('en', …)`
 *   ever stops reproducing the hardcoded string a component shows today, every
 *   following batch silently changes the English console and the existing copy
 *   tests go red for a reason nobody will connect to i18n. With sentence keys
 *   this is an invariant of the registry (`value === key`), asserted here and
 *   enforced by `check_i18n_full.py`.
 * * **`flat lookup, never a dotted walk`** — a sentence key contains periods
 *   and braces. The official `lookup` walks `.`, which either misses for the
 *   wrong reason or finds an unrelated node; that difference is invisible on a
 *   page (both outcomes are "not translated") and must fail here instead.
 *
 * The expected strings are written out here rather than read from
 * `enFull`/`zhFull`: a test that reads its expectation from the file under test
 * agrees with that file by construction and catches nothing. The invariants
 * that *inspect* the catalogue (identity, shape) are separate tests below and
 * are deliberately about the whole table.
 */

import { describe, expect, it } from 'vitest';

import { t2, t2WithTables } from './index';
import { enFull } from './enFull';
import { zhFull } from './zhFull';

/**
 * `[sentence, ctx, the component's own text, the Chinese translation]`.
 *
 * `ctx` is `undefined` for the sentences whose meaning is stable, and the
 * project's context label for the one that is not.
 */
const SAMPLES: readonly (readonly [string, string | undefined, string, string])[] = [
  ['Retention', undefined, 'Retention', '保留期'],
  [
    'Could not load the retention policy',
    undefined,
    'Could not load the retention policy',
    '无法加载保留策略',
  ],
  ['Loading retention policy…', undefined, 'Loading retention policy…', '正在加载保留策略…'],
  ['Save retention policy', undefined, 'Save retention policy', '保存保留策略'],
  // The context pair: same English sentence, two meanings, two translations.
  ['Open', 'case', 'Open', '未结'],
  ['Open', 'marketplace', 'Open', '打开'],
];

describe('t2: the official catalogue comes first', () => {
  it('renders the official translation rather than anything in full', () => {
    // `nav.alerts` is one of the 178 official keys and the fork's terminology
    // revision names it 告警. If full ever gained the same key, official must
    // still win: upstream copy and the reviewed terminology list outrank a
    // batch added here.
    expect(t2('zh', 'nav.alerts')).toBe('告警');
  });

  it('inherits the official base-locale fallback', () => {
    // `ar` deliberately leaves `settings.*` untranslated (see messages/ar.ts),
    // so the official translate() already falls back to the English base. t2
    // must not "improve" on that by reaching into full — a fallback the
    // console already had must not change shape because a second catalogue
    // exists.
    expect(t2('ar', 'settings.branding')).toBe('Branding');
    // The same key under `zh`, which *does* translate it: proof that the
    // official locale string is what renders, not the full entry.
    expect(t2('zh', 'settings.branding')).toBe('品牌');
  });

  it('returns the official blank-key answer instead of reaching for full', () => {
    // translate() answers a blank key with '[missing key]', which is not the
    // key itself, so the miss judgement (official !== key) reads it as a hit.
    // Asserted so nobody "simplifies" the judgement into a falsy check, which
    // would send an empty key through the whole chain.
    expect(t2('zh', '')).toBe('[missing key]');
  });
});

describe('t2: the full catalogue answers what official misses', () => {
  it.each(SAMPLES)('renders %s (%s) in zh from zhFull', (sentence, ctx, _en, zh) => {
    expect(t2('zh', sentence, undefined, ctx)).toBe(zh);
  });

  it.each(SAMPLES)('renders the component text unchanged under en for %s (%s)', (sentence, ctx, en) => {
    // The load-bearing assertion of the whole mechanism. `en` reads `enFull`,
    // and every value there is the sentence the component carries today, so the
    // English console is byte-identical whether a component still hardcodes its
    // copy or calls t2. A batch that adopts keys without this property changes
    // en rendering in a diff nobody reviews as a copy change.
    expect(t2('en', sentence, undefined, ctx)).toBe(en);
  });

  it('matches a sentence key exactly, without walking its periods', () => {
    // The sentence below has two periods in it. Under the official dotted walk
    // it would be read as `Retention saved` → ` The purge worker applies it on
    // its next pass`, which no catalogue has, so it would return the sentence
    // and look *correct in English* while being untranslated in Chinese —
    // the failure mode this test exists for cannot be seen on a page.
    const sentence = 'Retention saved. The purge worker applies it on its next pass.';
    const tables = {
      en: { [sentence]: sentence },
      zh: { [sentence]: '保留设置已保存。清除工作进程将在下次运行时生效。' },
    };
    expect(t2WithTables(tables, 'zh', sentence)).toBe('保留设置已保存。清除工作进程将在下次运行时生效。');
  });

  it('does not walk a dotted path into a nested table', () => {
    // Nothing in production has this shape — the gate fails it — and this test
    // is why the gate can be the only place that says so: a nested table is
    // simply not matched, rather than being silently reachable through a
    // sentence that happens to contain dots.
    expect(t2WithTables({ en: { settings: { retentionPanel: 'SHADOWED' } } }, 'en', 'settings.retentionPanel')).toBe(
      'settings.retentionPanel',
    );
  });

  it('registers every English entry as an identity', () => {
    // The property that makes "degrade to English" and "degrade to the
    // component's text" the same statement. Enforced file-wide here so a batch
    // that adds a tidied wording (`'Retention': 'Data retention'`) fails before
    // it reaches a page.
    for (const [key, value] of Object.entries(enFull)) {
      const sentence = key.includes('||') ? key.slice(0, key.indexOf('||')) : key;
      expect(value, `enFull['${key}'] must repeat its sentence`).toBe(sentence);
    }
  });

  it('keeps the zh translations the components expect', () => {
    // Stated against the catalogue rather than through the lookup, so a zh value
    // that is right but unreachable (a mistyped key) is still a red test.
    expect(zhFull.Retention).toBe('保留期');
    expect(zhFull['Save retention policy']).toBe('保存保留策略');
    expect(zhFull['Open||case']).toBe('未结');
  });
});

describe('t2: context disambiguation', () => {
  it('separates one English word that carries two meanings', () => {
    // Both calls pass the same sentence. Only the context label differs, and a
    // Chinese reader of the case table and of a marketing link must not see the
    // same word — 「未结」 is a count of open cases, 「打开」 is a verb.
    expect(t2('zh', 'Open', undefined, 'case')).toBe('未结');
    expect(t2('zh', 'Open', undefined, 'marketplace')).toBe('打开');
  });

  it('prefers the context entry over a generic one', () => {
    // Specific before generic. If this order inverted, a generic `Open` added
    // later would make every context entry unreachable with no visible symptom
    // on a page — the sentence would still be Chinese, just the wrong Chinese.
    const tables = { en: { Open: 'Open', 'Open||case': 'Open' }, zh: { Open: '打开', 'Open||case': '未结' } };
    expect(t2WithTables(tables, 'zh', 'Open', undefined, 'case')).toBe('未结');
  });

  it('falls back to the generic entry for a context nobody has specialised', () => {
    // The other half of "specific before generic": one translation of one word
    // has to serve the contexts that were never singled out, or every new
    // surface needs a new entry with a new context label.
    const tables = { en: { Open: 'Open' }, zh: { Open: '打开' } };
    expect(t2WithTables(tables, 'zh', 'Open', undefined, 'dialog-title')).toBe('打开');
    expect(t2WithTables(tables, 'zh', 'Open')).toBe('打开');
  });

  it('never renders the context suffix', () => {
    // A mistyped or unregistered context must degrade to the bare sentence. The
    // failure this guards is a `Open||cas` on a page, which is worse than
    // English: it names an internal convention at a reader.
    expect(t2('zh', 'Open', undefined, 'cas')).toBe('Open');
    expect(t2('en', 'Open', undefined, 'cas')).toBe('Open');
  });
});

describe('t2: degradation', () => {
  it('falls back to the English original when zhFull has not got the sentence yet', () => {
    // The normal state mid-migration: `en` is filled in, `zh` lags a batch or
    // two behind. English is a working page; a slug is not. Built with explicit
    // tables because the shipped zhFull is complete against enFull
    // (check_i18n_full.py reports the other direction as backlog), so the
    // partial state cannot be reached through `t2` itself.
    const partial = { en: enFull, zh: { Retention: '保留期' } };
    expect(t2WithTables(partial, 'zh', 'Save retention policy')).toBe('Save retention policy');
    // The sentence that *is* translated still comes from zhFull, so the
    // fallback is per sentence rather than per surface.
    expect(t2WithTables(partial, 'zh', 'Retention')).toBe('保留期');
  });

  it('degrades to English for a locale that has no full table at all', () => {
    // Only `zh` has a table today. `ar` must read enFull rather than the
    // sentence-and-context key, or every non-Chinese locale renders lookup
    // internals the moment a component adopts a sentence here.
    expect(t2WithTables({ en: enFull }, 'ar', 'Could not load the retention policy')).toBe(
      'Could not load the retention policy',
    );
    expect(t2WithTables({ en: enFull }, 'ar', 'Open', undefined, 'case')).toBe('Open');
  });

  it('renders the sentence when neither catalogue has it', () => {
    // The endpoint of the chain, and the reason sentence keys were chosen over
    // slugs: the honest fallback is the English the component would otherwise
    // have hardcoded, not an identifier.
    const sentence = 'Nothing in either catalogue carries this sentence';
    expect(t2('zh', sentence)).toBe(sentence);
    expect(t2('en', sentence)).toBe(sentence);
  });

  it('does not return a non-string leaf as a translation', () => {
    // A table entry that is not a string is a miss. Returning it would render
    // `[object Object]` — the defect the official lookup rejects for a group
    // key, in the shape a flat table can actually produce.
    expect(t2WithTables({ en: { 'Odd value': 42 } }, 'en', 'Odd value')).toBe('Odd value');
  });
});

describe('t2: interpolation matches the official semantics', () => {
  // Injected rather than shipped: a sentence with a placeholder that a
  // component assembles at runtime is not a key in the catalogue (see the note
  // in enFull.ts), but the substitution semantics still have to be pinned.
  const template = '{count} cases are open';
  const tables = {
    en: { [template]: template },
    zh: { [template]: '{count} 起未结案件' },
  };

  it('substitutes a supplied value as text', () => {
    expect(t2WithTables(tables, 'en', template, { count: 3 })).toBe('3 cases are open');
    expect(t2WithTables(tables, 'zh', template, { count: 3 })).toBe('3 起未结案件');
  });

  it('leaves a placeholder with no value visible rather than blanking it', () => {
    // A caller that forgets the value must see `{count}` in the sentence. A
    // silently blanked placeholder produces " cases are open", which reads as
    // finished copy with a typo.
    expect(t2WithTables(tables, 'en', template)).toBe('{count} cases are open');
  });

  it('inserts values as text, so a translation can never become markup', () => {
    const out = t2WithTables(tables, 'en', template, { count: '<script>x</script>' });
    // One string with the angle brackets intact: no parsing happens in the
    // lookup layer, and React escapes it at render time.
    expect(out).toBe('<script>x</script> cases are open');
    expect(typeof out).toBe('string');
  });

  it('interpolates a context entry by the same rule', () => {
    const contextual = {
      en: { [`${template}||case`]: template },
      zh: { [`${template}||case`]: '{count} 起未结案件' },
    };
    expect(t2WithTables(contextual, 'zh', template, { count: 7 }, 'case')).toBe('7 起未结案件');
  });
});

describe('t2: precedence cannot be inverted', () => {
  it('never renders a full entry whose sentence the official catalogue defines', () => {
    // The failure mode this guards: implementing the chain as "full first,
    // then official". Every other test in this file still passes under that
    // inversion, because no shipped full key duplicates an official one. So the
    // duplicate is injected here — the same code path, with a table that
    // contains `nav.alerts` = 'SHADOWED'. Official wins; the entry is inert.
    const shadowed = {
      en: { ...enFull, 'nav.alerts': 'SHADOWED', 'Injected sentence': 'Injected sentence' },
      zh: { ...zhFull, 'nav.alerts': 'SHADOWED', 'Injected sentence': '注入的句子' },
    };
    expect(t2WithTables(shadowed, 'zh', 'nav.alerts')).toBe('告警');
    expect(t2WithTables(shadowed, 'en', 'nav.alerts')).toBe('Alerts');
    // And an injected sentence official does *not* define does render from the
    // table, so the two assertions above are about precedence rather than about
    // the injection silently never being read.
    expect(t2WithTables(shadowed, 'zh', 'Injected sentence')).toBe('注入的句子');
  });

  it('does not let a full table shadow the official miss judgement', () => {
    // A sentence official misses and full misses must still render the
    // sentence, even when full is non-empty: the miss judgement reads the
    // official result, never the presence of a full table.
    expect(t2WithTables({ en: enFull, zh: zhFull }, 'zh', 'Unknown sentence entirely')).toBe(
      'Unknown sentence entirely',
    );
  });
});
