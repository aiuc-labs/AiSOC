/**
 * The Chinese side of the fork-private `full` catalogue.
 *
 * Typed as a deep partial of `EnFull`, deliberately: a missing key is a
 * **type-level no-op** so a half-written batch still compiles and renders (the
 * English original comes through `t2`'s degradation step), while
 * `scripts/check_i18n_full.py` reports it as a hard failure. The split is the
 * point — `tsc` cannot tell "not translated yet" from "typo'd into a new key",
 * and a compile error on every nuance would stop batches from landing one at a
 * time, which is how a 3,000-key migration actually gets done.
 *
 * Terminology follows `messages/zh.ts`'s fixed vocabulary (retention is
 * 「保留期」, not 「留存」), because a Chinese reader sees both catalogues in one
 * page and would otherwise meet two words for one concept.
 */

import type { EnFull } from './enFull';

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends string ? string : DeepPartial<T[K]>;
};

export const zhFull: DeepPartial<EnFull> = {
  settings: {
    retentionPanel: {
      title: '保留期',
      loadFailed: '无法加载保留策略',
      loading: '正在加载保留策略…',
      daysAriaLabel: '{field} 的保留天数',
      save: '保存保留策略',
    },
  },
};
