/**
 * The Chinese side of the fork-private `full` catalogue.
 *
 * Typed as `Partial<Record<keyof EnFull, string>>`, deliberately: a missing key
 * is a **type-level no-op** so a half-written batch still compiles and renders
 * (the English original comes through `t2`'s degradation step, which for a
 * sentence key *is* the component's own text), while
 * `scripts/check_i18n_full.py` reports it as backlog. The split is the point —
 * `tsc` cannot tell "not translated yet" from "invented a sentence the
 * components do not contain", and a compile error on every untranslated
 * sentence would stop batches from landing one at a time, which is how a
 * 3,000-sentence migration actually gets done.
 *
 * The type still earns its keep in the other direction: a key that is not in
 * `enFull` does not typecheck, so this file can never be the only place a
 * sentence exists (the gate also fails it — no English means no fallback).
 *
 * Context entries carry the full `sentence||ctx` key and translate the bare
 * sentence. When both `'Open'` and `'Open||case'` existed, the context entry
 * would win in a case context and the bare one would serve everything else;
 * today only context entries exist for `Open`, and the readers of the other
 * contexts still see the English word, which is correct English on a page that
 * has not been translated yet.
 *
 * Terminology follows `messages/zh.ts`'s fixed vocabulary (retention is
 * 「保留期」, policy is 「保留策略」, open cases are 「未结」) because a Chinese
 * reader sees both catalogues on one page and would otherwise meet two words
 * for one concept.
 */

import type { EnFull } from './enFull';

export const zhFull: Partial<Record<keyof EnFull, string>> = {
  Retention: '保留期',
  'Could not load the retention policy': '无法加载保留策略',
  'Loading retention policy…': '正在加载保留策略…',
  'Save retention policy': '保存保留策略',

  'Open||case': '未结',
  'Open||marketplace': '打开',
};
