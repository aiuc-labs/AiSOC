/**
 * The English side of the fork-private `full` catalogue — the fallback every
 * locale degrades to, and the registry of sentences this fork has adopted.
 *
 * What this file is, now that keys are sentences
 * ----------------------------------------------
 * A **registry**, not a translation: every value is identical to its key
 * (`'Save retention policy': 'Save retention policy'`). The file exists to
 * answer one question — "is this sentence adopted, and under which context?" —
 * and to keep the answer reviewable in one place. It holds no second wording of
 * any sentence, which is what makes `t2`'s English fallback safe: degrading to
 * `enFull` and returning the component's own text are the same string by
 * construction, not by coincidence. `scripts/check_i18n_full.py` enforces the
 * identity (and enforces that a `sentence||ctx` entry maps to the bare
 * sentence), because an English value that drifted from its key would change
 * the English console the moment a component adopted it.
 *
 * Two rules keep this file usable during the migration:
 *
 * * **the key is the component's text, character for character.** Not a
 *   rewriting of it, not a tidied version, not a slug. Case, punctuation, the
 *   `…` and any `{name}` placeholder are transcribed exactly, or the entry is
 *   never found.
 * * **every entry names where it came from**, `// source: <path>:<line>`, so a
 *   reviewer can check the text against the component without searching for it,
 *   and so a batch that edits the component finds the entry.
 *
 * Context entries
 * ---------------
 * `'Open||case': 'Open'` — the sentence, `||`, a short lowercase kebab context
 * label; the value is the bare sentence. Used only where one English sentence
 * carries two meanings that translate differently; a sentence with a stable
 * meaning gets one bare entry and no context labels, because a dozen
 * per-surface translations of one word are a dozen things that can disagree.
 * The label list is checked by the gate (lowercase kebab), so a misspelled
 * context fails the run rather than silently falling back to the generic
 * string.
 *
 * A sentence assembled at runtime is not a key here. `{field} retention in
 * days` is a template the panel builds per field; registering it would mean a
 * `t()` call with a computed sentence, which the surface wiring has to handle
 * on its own terms.
 *
 * The object is **one flat level** and stays that way: keys contain periods,
 * spaces and braces, so `t2` matches exactly instead of walking dots, and the
 * gate fails on any nesting.
 *
 * `scripts/check_i18n_full.py` parses this file structurally and holds it to
 * `zhFull.ts`: same shape, same placeholders, no empty strings, every Chinese
 * value in Chinese. It is run by hand, not by CI.
 */

export const enFull = {
  // source: apps/web/src/components/settings/RetentionPanel.tsx:142
  Retention: 'Retention',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:152
  'Could not load the retention policy': 'Could not load the retention policy',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:154
  'Loading retention policy…': 'Loading retention policy…',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:217
  'Save retention policy': 'Save retention policy',

  // One sentence, two meanings — the case the context suffix exists for.
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:77
  //   A <th> over a count of open cases; reads as 「未结」, matching the
  //   official `msspColumn.openCases` = 「未结案件」 in messages/zh.ts.
  'Open||case': 'Open',
  // source: apps/web/src/app/why-open-source/page.tsx:186
  //   The verb on a link to a page (same literal at
  //   apps/web/src/app/(marketing)/sovereign/page.tsx:619); reads as 「打开」.
  'Open||marketplace': 'Open',
} as const;

export type EnFull = typeof enFull;
