/**
 * The English side of the fork-private `full` catalogue — the fallback every
 * locale degrades to, and the source of truth for what a key renders.
 *
 * Two rules keep this file usable during the migration:
 *
 * * **the value is the component's text, character for character.** Not a
 *   rewriting of it, not a tidied version. `t2('en', key)` has to reproduce
 *   what the page shows today, or the first batch that adopts a key changes
 *   the English console and every existing test over that copy goes red for
 *   no reason.
 * * **every entry names where it came from**, `// source: <path>:<line>`, so a
 *   reviewer can check the text against the component without searching for
 *   it, and so a batch that edits the component finds the catalogue entry.
 *
 * Keys are dotted and grouped by the surface they belong to, following
 * `messages/en.ts`. The `settings.` prefix rather than `settings.retention.*`
 * because the official catalogue already defines `settings.retention` as a
 * *string*; a group of the same path would render nothing but confuse every
 * reader of both files.
 *
 * `scripts/check_i18n_full.py` parses this file structurally (braces, not
 * regexes) and holds it to `zhFull.ts`: same keys, same placeholders, no empty
 * strings. It is run by hand, not by CI.
 */

export const enFull = {
  settings: {
    retentionPanel: {
      // source: apps/web/src/components/settings/RetentionPanel.tsx:142
      title: 'Retention',
      // source: apps/web/src/components/settings/RetentionPanel.tsx:152
      loadFailed: 'Could not load the retention policy',
      // source: apps/web/src/components/settings/RetentionPanel.tsx:154
      loading: 'Loading retention policy…',
      // source: apps/web/src/components/settings/RetentionPanel.tsx:203
      // The component writes `${field.label} retention in days`; the
      // placeholder keeps the value out of the string, exactly as the
      // official catalogue does for `alerts.count`.
      daysAriaLabel: '{field} retention in days',
      // source: apps/web/src/components/settings/RetentionPanel.tsx:217
      save: 'Save retention policy',
    },
  },
} as const;

export type EnFull = typeof enFull;
