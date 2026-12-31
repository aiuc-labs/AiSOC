/**
 * `useT2` — the component-layer binding, pinned where a component would use it.
 *
 * The chain itself is tested in `lib/i18n/full/t2.test.ts`. What is left that
 * only a rendered component can show: the hook reads the *active* locale, and it
 * is re-bound when that locale changes. A binding that captured `locale` once
 * (a missing dependency, or `t2(locale…)` computed outside `useCallback`)
 * produces a page that stays in the previous language until it is reloaded —
 * every lookup test still green, the defect visible only in the browser.
 *
 * Mounted through `LocaleProvider` rather than with a mocked context, because
 * that is the real edge: `useT2` reads `useLocale()`, and a provider that stops
 * publishing `locale` must red this file.
 */

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// The provider reads the cached profile so the choice roams; without this the
// module mock would leave `authApi` undefined.
vi.mock('@/lib/api', () => ({
  __esModule: true,
  authApi: { currentUser: () => null, updateUserPreferences: () => Promise.resolve({}) },
}));

import { LOCALE_STORAGE_KEY } from '@/lib/i18n';

import { LocaleProvider, useLocale } from './LocaleProvider';
import { useT2 } from './useT2';

/** A component shaped like the ones that will adopt the hook. */
function Probe() {
  const t = useT2();
  const { locale, setLocale } = useLocale();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="save">{t('Save retention policy')}</span>
      <span data-testid="open-case">{t('Open', undefined, 'case')}</span>
      <span data-testid="open-unlabelled">{t('Open')}</span>
      <button type="button" onClick={() => setLocale('en')}>
        switch
      </button>
    </div>
  );
}

function renderInChinese() {
  window.localStorage.setItem(LOCALE_STORAGE_KEY, 'zh');
  return render(
    <LocaleProvider>
      <Probe />
    </LocaleProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('useT2', () => {
  it('translates through the full catalogue in the active locale', () => {
    renderInChinese();

    expect(screen.getByTestId('locale').textContent).toBe('zh');
    expect(screen.getByTestId('save').textContent).toBe('保存保留策略');
    // The context argument reaches the table: 「未结」 rather than the verb.
    expect(screen.getByTestId('open-case').textContent).toBe('未结');
  });

  it('re-binds when the operator switches language, without a reload', () => {
    renderInChinese();
    expect(screen.getByTestId('save').textContent).toBe('保存保留策略');

    fireEvent.click(screen.getByRole('button', { name: 'switch' }));

    // English is the registry identity, so this also proves the *new* locale is
    // the one the hook read: the zh string cannot come back by accident.
    expect(screen.getByTestId('locale').textContent).toBe('en');
    expect(screen.getByTestId('save').textContent).toBe('Save retention policy');
    expect(screen.getByTestId('open-case').textContent).toBe('Open');
  });

  it('renders English outside a provider instead of throwing', () => {
    // Many tests and stories mount components bare. `useLocale` answers the
    // base locale, so the hook degrades exactly as the provider would.
    render(<Probe />);

    expect(screen.getByTestId('locale').textContent).toBe('en');
    expect(screen.getByTestId('save').textContent).toBe('Save retention policy');
  });

  it('renders the sentence for an unregistered context, never the suffix', () => {
    // `Open` has no bare entry in either table today — only the two context
    // entries — so the unlabelled call is a miss and must render the word,
    // not `Open||undefined`.
    renderInChinese();

    expect(screen.getByTestId('open-unlabelled').textContent).toBe('Open');
  });
});
