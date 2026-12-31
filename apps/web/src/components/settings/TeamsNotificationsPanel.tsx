'use client';

import { useEffect, useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';

import { ApiError, teamsNotificationsApi, type AlertSeverity, type TeamsNotificationSettings } from '@/lib/api';
import { useT2 } from '@/components/i18n/useT2';
import { Field, Toggle, inputClass } from './formPrimitives';

const LIST_SPLIT = /[\s,]+/;

function toList(value: string): string[] {
  return Array.from(new Set(value.split(LIST_SPLIT).map((item) => item.trim()).filter(Boolean)));
}

function describeLastAttempt(
  settings: TeamsNotificationSettings,
  t: (s: string, values?: Record<string, string | number>) => string,
): string {
  if (!settings.last_attempt_at || !settings.last_outcome)
    return t('Nothing has been sent to this webhook yet.');
  const when = new Date(settings.last_attempt_at).toLocaleString();
  if (settings.last_outcome === 'delivered') return t('Last notification delivered {when}.', { when });
  const reason =
    settings.last_error ||
    (settings.last_status_code
      ? `HTTP ${settings.last_status_code}`
      : t('an error'));
  return settings.last_outcome === 'retrying'
    ? t('Last attempt {when} failed with {reason}; it will be retried.', { when, reason })
    : t('Last attempt {when} failed with {reason} and was not retried.', { when, reason });
}

export function TeamsNotificationsPanel() {
  const t2 = useT2();
  const [settings, setSettings] = useState<TeamsNotificationSettings>();
  const [url, setUrl] = useState('');
  const [rules, setRules] = useState('');
  const [sources, setSources] = useState('');
  const [remove, setRemove] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [error, setError] = useState('');

  function load(next: TeamsNotificationSettings) {
    setSettings(next);
    setRules(next.rule_ids.join(', '));
    setSources(next.connector_types.join(', '));
  }

  useEffect(() => {
    const controller = new AbortController();
    teamsNotificationsApi.get(controller.signal).then(load, (err: unknown) => {
      if (controller.signal.aborted) return;
      setError(err instanceof ApiError && err.status === 403
        ? t2('You do not have permission to view Teams notification settings.')
        : t2('Could not load Teams notification settings.'));
    });
    return () => controller.abort();
  }, [t2]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!settings) return;
    if (settings.enabled && !settings.webhook_configured && !url.trim()) {
      setError(t2('Add a Teams webhook URL before enabling notifications.'));
      return;
    }
    setSaving(true);
    setError('');
    try {
      const replacement = url.trim();
      const saved = await teamsNotificationsApi.save({
        enabled: settings.enabled,
        minimum_severity: settings.minimum_severity,
        rule_ids: toList(rules),
        connector_types: toList(sources),
        ...(remove ? { webhook_url: null } : replacement ? { webhook_url: replacement } : {}),
      });
      load(saved);
      setUrl('');
      setRemove(false);
      toast.success(t2('Teams notification settings saved'));
    } catch (err) {
      setError(err instanceof ApiError && err.status === 403
        ? t2('You do not have permission to change Teams notification settings.')
        : err instanceof ApiError && err.status === 422
          ? t2('Check the Teams webhook URL, rule IDs and connector types.')
          : t2('Could not save Teams notification settings.'));
    } finally {
      setSaving(false);
    }
  }

  async function sendTest() {
    setTesting(true);
    setError('');
    try {
      const result = await teamsNotificationsApi.test();
      if (result.delivered) {
        toast.success(t2('Test notification sent to Teams'));
      } else {
        setError(
          t2('Teams did not accept the test notification ({reason}).', {
            reason: result.error || t2('no response'),
          }),
        );
      }
    } catch (err) {
      setError(err instanceof ApiError && err.status === 409
        ? t2('Save a Teams webhook URL before sending a test.')
        : err instanceof ApiError && err.status === 403
          ? t2('You do not have permission to send a Teams test notification.')
          : t2('Could not send the test notification.'));
    } finally {
      setTesting(false);
    }
  }

  return (
    <section aria-labelledby="teams-notifications-title" className="space-y-3 rounded-lg border border-gray-800 bg-gray-950/40 p-4">
      <h2 id="teams-notifications-title" className="text-sm font-medium text-gray-200">{t2('Microsoft Teams notifications')}</h2>
      <p className="text-xs text-gray-500">
        {t2('Post matching alerts to a Teams channel as soon as they are raised, whether or not a case is opened. Create a Workflows webhook in the channel and paste its URL here. Notifications never change an alert or a case.')}
      </p>
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      {settings ? (
        <form onSubmit={save}>
          <fieldset disabled={saving || testing} className="space-y-3">
            <Toggle
              label={t2('Enable Teams alert notifications')}
              checked={settings.enabled}
              onChange={(enabled) => {
                if (enabled) setRemove(false);
                setSettings({ ...settings, enabled });
              }}
            />
            <Field label={t2('Minimum Teams alert severity')} hint={t2('Alerts at or above this severity notify Teams, including an alert raised to it later.')}>
              <select
                aria-label={t2('Minimum Teams alert severity')}
                className={inputClass()}
                value={settings.minimum_severity}
                onChange={(e) => setSettings({ ...settings, minimum_severity: e.target.value as AlertSeverity })}
              >
                <option value="critical">{t2('Critical only')}</option>
                <option value="high">{t2('High and above')}</option>
                <option value="medium">{t2('Medium and above')}</option>
                <option value="low">{t2('Low and above')}</option>
                <option value="info">{t2('All severities')}</option>
              </select>
            </Field>
            <Field label={t2('Detection rules')} hint={t2('Rule IDs, separated by commas. Leave blank for any rule.')}>
              <input
                aria-label={t2('Teams detection rules')}
                className={inputClass()}
                value={rules}
                onChange={(e) => setRules(e.target.value)}
              />
            </Field>
            <Field label={t2('Connector types')} hint={t2('Source connector types, such as fortigate, separated by commas. Leave blank for any source.')}>
              <input
                aria-label={t2('Teams connector types')}
                className={inputClass()}
                value={sources}
                onChange={(e) => setSources(e.target.value)}
              />
            </Field>
            <Field
              label={t2('Teams webhook URL')}
              hint={settings.webhook_configured
                ? settings.webhook_host
                  ? t2('Webhook saved ({host}). Leave blank to keep it.', {
                      host: settings.webhook_host,
                    })
                  : t2('Webhook saved. Leave blank to keep it.')
                : t2('No webhook saved.')}
            >
              <input
                aria-label={t2('Teams webhook URL')}
                className={inputClass()}
                type="password"
                autoComplete="off"
                maxLength={2048}
                disabled={remove}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </Field>
            {settings.webhook_configured && (
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <input
                  type="checkbox"
                  checked={remove}
                  onChange={(e) => {
                    setRemove(e.target.checked);
                    if (e.target.checked) {
                      setUrl('');
                      setSettings({ ...settings, enabled: false });
                    }
                  }}
                />
                {t2('Remove saved webhook')}
              </label>
            )}
            {settings.webhook_configured && (
              <p role="status" className="text-xs text-gray-500">
                {describeLastAttempt(settings, t2)}
                {settings.pending > 0
                  ? ` ${t2('{count} waiting to be sent.', { count: settings.pending })}`
                  : ''}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <button type="submit" className="rounded-lg border border-gray-700 px-3 py-2 text-sm text-gray-200 hover:bg-gray-800 disabled:opacity-50">
                {saving ? t2('Saving Teams settings…') : t2('Save Teams settings')}
              </button>
              <button
                type="button"
                onClick={() => void sendTest()}
                disabled={!settings.webhook_configured}
                title={settings.webhook_configured ? undefined : t2('Save a webhook URL first')}
                className="rounded-lg border border-gray-700 px-3 py-2 text-sm text-gray-200 hover:bg-gray-800 disabled:opacity-50"
              >
                {testing ? t2('Sending test…') : t2('Send test notification')}
              </button>
            </div>
          </fieldset>
        </form>
      ) : !error && <p role="status" className="text-sm text-gray-500">{t2('Loading Teams settings…')}</p>}
    </section>
  );
}
