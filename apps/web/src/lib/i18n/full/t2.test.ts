/**
 * The fork-private lookup chain, pinned.
 *
 * Every test here locks one semantic that a later "cleanup" could plausibly
 * remove without any other test noticing — which is exactly how the official
 * catalogue once went green for its whole life while nothing imported it. The
 * load-bearing one is `renders the component text unchanged under en`: if
 * `t2('en', …)` ever stops reproducing the hardcoded string a component shows
 * today, every following batch silently changes the English console and the
 * existing copy tests go red for a reason nobody will connect to i18n.
 *
 * The expected strings are written out here rather than read from
 * `enFull`/`zhFull`: a test that reads its expectation from the file under
 * test agrees with that file by construction and catches nothing.
 */

import { describe, expect, it } from 'vitest';

import { t2, t2WithTables } from './index';
import { enFull } from './enFull';
import { zhFull } from './zhFull';

/** `[key, the component's own text, the Chinese translation]`. */
const SAMPLES: readonly (readonly [string, string, string])[] = [
  ['settings.retentionPanel.title', 'Retention', '保留期'],
  ['settings.retentionPanel.loadFailed', 'Could not load the retention policy', '无法加载保留策略'],
  ['settings.retentionPanel.loading', 'Loading retention policy…', '正在加载保留策略…'],
  ['settings.retentionPanel.daysAriaLabel', '{field} retention in days', '{field} 的保留天数'],
  ['settings.retentionPanel.save', 'Save retention policy', '保存保留策略'],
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
  it.each(SAMPLES)('renders %s in zh from zhFull', (key, _en, zh) => {
    expect(t2('zh', key)).toBe(zh);
  });

  it.each(SAMPLES)('renders the component text unchanged under en for %s', (key, en) => {
    // The load-bearing assertion of the whole mechanism. `en` reads `enFull`,
    // and every value there is the string the component carries today, so the
    // English console is byte-identical whether a component still hardcodes
    // its copy or calls t2. A batch that adopts keys without this property
    // changes en rendering in a diff nobody reviews as a copy change.
    expect(t2('en', key)).toBe(en);
  });

  it('keeps the en value identical to what the component renders', () => {
    // The same property stated against the catalogue rather than the lookup:
    // a translation file that drifts from the component is the failure this
    // fork-private catalogue would be blamed for.
    expect(enFull.settings.retentionPanel.title).toBe('Retention');
    expect(enFull.settings.retentionPanel.save).toBe('Save retention policy');
    expect(zhFull.settings?.retentionPanel?.title).toBe('保留期');
  });
});

describe('t2: degradation', () => {
  it('falls back to the English original when zhFull has not got the key yet', () => {
    // The normal state mid-migration: `en` is filled in, `zh` lags a batch or
    // two behind. English is a working page; the key slug is not. Built with
    // explicit tables because the shipped zhFull is complete against enFull
    // (check_i18n_full.py enforces that), so the partial state cannot be
    // reached through `t2` itself.
    const partial = { en: enFull, zh: { settings: { retentionPanel: { title: '保留期' } } } };
    expect(t2WithTables(partial, 'zh', 'settings.retentionPanel.save')).toBe('Save retention policy');
    // The key that *is* translated still comes from zhFull, so the fallback is
    // per key rather than per surface.
    expect(t2WithTables(partial, 'zh', 'settings.retentionPanel.title')).toBe('保留期');
  });

  it('degrades to English for a locale that has no full table at all', () => {
    // Only `zh` has a table today. `ar` must read enFull rather than the key,
    // or every non-Chinese locale renders slugs the moment a component adopts
    // a key here — worse than the English it shows now.
    expect(t2WithTables({ en: enFull }, 'ar', 'settings.retentionPanel.loadFailed')).toBe(
      'Could not load the retention policy',
    );
  });

  it('renders the key when neither catalogue has it', () => {
    // The honest state, matching official translate(): the key names exactly
    // what is missing, where a blank would read as a layout bug.
    expect(t2('zh', 'settings.retentionPanel.nope')).toBe('settings.retentionPanel.nope');
    expect(t2('en', 'settings.retentionPanel.nope')).toBe('settings.retentionPanel.nope');
  });

  it('does not return a group as a translation', () => {
    // `settings.retentionPanel` is an object. Returning it would render
    // "[object Object]" — the same defect official translate() rejects for
    // `nav`.
    expect(t2('zh', 'settings.retentionPanel')).toBe('settings.retentionPanel');
  });
});

describe('t2: interpolation matches the official semantics', () => {
  it('substitutes a supplied value as text', () => {
    expect(t2('en', 'settings.retentionPanel.daysAriaLabel', { field: 'Raw events' })).toBe(
      'Raw events retention in days',
    );
    expect(t2('zh', 'settings.retentionPanel.daysAriaLabel', { field: '原始事件' })).toBe(
      '原始事件 的保留天数',
    );
  });

  it('leaves a placeholder with no value visible rather than blanking it', () => {
    // The component passes the label, so a caller that forgets it must see
    // `{field}` in the sentence. A silently blanked placeholder produces
    // " retention in days", which reads as finished copy with a typo.
    expect(t2('en', 'settings.retentionPanel.daysAriaLabel')).toBe('{field} retention in days');
    expect(t2('zh', 'settings.retentionPanel.daysAriaLabel')).toBe('{field} 的保留天数');
  });

  it('inserts values as text, so a translation can never become markup', () => {
    const out = t2('en', 'settings.retentionPanel.daysAriaLabel', { field: '<script>x</script>' });
    // It comes back as one string with the angle brackets intact: no parsing
    // happens in the lookup layer, and React escapes it at render time.
    expect(out).toBe('<script>x</script> retention in days');
    expect(typeof out).toBe('string');
  });
});

describe('t2: precedence cannot be inverted', () => {
  it('never renders a full entry whose key the official catalogue defines', () => {
    // The failure mode this guards: implementing the chain as "full first,
    // then official". Every other test in this file still passes under that
    // inversion, because no shipped full key duplicates an official one. So
    // the duplicate is injected here — the same code path, with a table that
    // contains `nav.alerts` = 'SHADOWED'. Official wins; the entry is inert.
    const shadowed = {
      en: {
        ...enFull,
        nav: { alerts: 'SHADOWED' },
        settings: {
          ...enFull.settings,
          retentionPanel: { ...enFull.settings.retentionPanel, injected: 'REACHABLE' },
        },
      },
      zh: { ...zhFull, nav: { alerts: 'SHADOWED' } },
    };
    expect(t2WithTables(shadowed, 'zh', 'nav.alerts')).toBe('告警');
    expect(t2WithTables(shadowed, 'en', 'nav.alerts')).toBe('Alerts');
    // And an injected key official does *not* define does render from the
    // table, so the two assertions above are about precedence rather than
    // about the injection silently never being read.
    expect(t2WithTables(shadowed, 'en', 'settings.retentionPanel.injected')).toBe('REACHABLE');
  });

  it('does not let a full table shadow the official miss judgement', () => {
    // A key official misses and full misses must still render the key, even
    // when full is non-empty: the miss judgement reads the official result,
    // never the presence of a full table.
    expect(t2WithTables({ en: enFull, zh: zhFull }, 'zh', 'settings.retentionPanel.unknown')).toBe(
      'settings.retentionPanel.unknown',
    );
  });
});
