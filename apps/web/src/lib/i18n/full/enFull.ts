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

  // ─── B1a: the settings core views (UsersView, AssignRoleModal) ─────────────
  //
  // Sentence keys carry no surface of their own, so a sentence two surfaces
  // share is one entry: `Cancel`, `Reason (required, audited)` and
  // `disabled — assignments refused` each render in both files. The
  // singular/plural pairs (`Save {count} role` / `roles`, `{count} member` /
  // `members`) stay two keys because the English stays two strings; the Chinese
  // for each pair is the same, which is the sentence-key model working rather
  // than a duplicate to clean up.

  // source: apps/web/src/components/settings/AssignRoleModal.tsx:46
  '{email} is now {role} — effective on their next request.':
    '{email} is now {role} — effective on their next request.',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:53
  'Role assignment failed': 'Role assignment failed',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:67
  'Assign role': 'Assign role',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:70
  //   also: apps/web/src/components/settings/UsersView.tsx:143
  'disabled — assignments refused': 'disabled — assignments refused',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:80
  Role: 'Role',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:95
  //   The suffix an <option> appends when a role is the SSO default; the
  //   leading space is part of the sentence and stays in both catalogues.
  ' — SSO default': ' — SSO default',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:104
  //   also: apps/web/src/components/settings/UsersView.tsx:203
  'Reason (required, audited)': 'Reason (required, audited)',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:112
  'Why is this role changing? Stored in the audit log with actor, target, old and new role.':
    'Why is this role changing? Stored in the audit log with actor, target, old and new role.',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:120
  //   Flattened from `Granting <strong>admin</strong> confers …`: the markup
  //   split the sentence at a word that stays English (`admin` is a role
  //   identifier), and a fragment key for the tail would need a leading space
  //   in both catalogues — a key nobody can match by reading it.
  'Granting admin confers full control of this workspace, including user, role, SSO and audit management. Confirm you intend this.':
    'Granting admin confers full control of this workspace, including user, role, SSO and audit management. Confirm you intend this.',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:128
  'You are the only active admin. Promote another admin before changing your own role — the server refuses this request (409) and the break-glass account is the last door.':
    'You are the only active admin. Promote another admin before changing your own role — the server refuses this request (409) and the break-glass account is the last door.',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:136
  //   also: apps/web/src/components/settings/UsersView.tsx:235
  Cancel: 'Cancel',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:145
  'Assigning…': 'Assigning…',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:147
  'Role unchanged': 'Role unchanged',
  // source: apps/web/src/components/settings/AssignRoleModal.tsx:148
  'Assign {role}': 'Assign {role}',

  // source: apps/web/src/components/settings/UsersView.tsx:58
  //   Lowercase status word on the row badge. `Active` (capitalised, below) is
  //   the filter option and therefore a second key.
  active: 'active',
  // source: apps/web/src/components/settings/UsersView.tsx:63
  disabled: 'disabled',
  // source: apps/web/src/components/settings/UsersView.tsx:116
  '{email} → {roles}. Their active sessions were revoked; the new permissions apply on their next sign-in.':
    '{email} → {roles}. Their active sessions were revoked; the new permissions apply on their next sign-in.',
  // source: apps/web/src/components/settings/UsersView.tsx:124
  'Role change failed': 'Role change failed',
  // source: apps/web/src/components/settings/UsersView.tsx:138
  'Edit roles': 'Edit roles',
  // source: apps/web/src/components/settings/UsersView.tsx:155
  'Roles (multi-select — permissions merge)': 'Roles (multi-select — permissions merge)',
  // source: apps/web/src/components/settings/UsersView.tsx:175
  system: 'system',
  // source: apps/web/src/components/settings/UsersView.tsx:178
  'SSO default': 'SSO default',
  // source: apps/web/src/components/settings/UsersView.tsx:192
  'Select at least one role.': 'Select at least one role.',
  // source: apps/web/src/components/settings/UsersView.tsx:211
  'Why are these roles changing? Stored in the audit log with actor, target, old and new roles.':
    'Why are these roles changing? Stored in the audit log with actor, target, old and new roles.',
  // source: apps/web/src/components/settings/UsersView.tsx:219
  'Granting admin confers full control of this workspace — users, roles, SSO and audit. Confirm you intend this.':
    'Granting admin confers full control of this workspace — users, roles, SSO and audit. Confirm you intend this.',
  // source: apps/web/src/components/settings/UsersView.tsx:227
  'You appear to be removing your own admin role. If you are the last active admin the server will refuse this with a 409 — promote another admin first.':
    'You appear to be removing your own admin role. If you are the last active admin the server will refuse this with a 409 — promote another admin first.',
  // source: apps/web/src/components/settings/UsersView.tsx:244
  'Saving…': 'Saving…',
  // source: apps/web/src/components/settings/UsersView.tsx:246
  'No changes': 'No changes',
  // source: apps/web/src/components/settings/UsersView.tsx:248
  'Save {count} role': 'Save {count} role',
  // source: apps/web/src/components/settings/UsersView.tsx:249
  'Save {count} roles': 'Save {count} roles',
  // source: apps/web/src/components/settings/UsersView.tsx:299
  'Reason to enable {email} (audited):': 'Reason to enable {email} (audited):',
  // source: apps/web/src/components/settings/UsersView.tsx:300
  'Reason to disable {email} (audited):': 'Reason to disable {email} (audited):',
  // source: apps/web/src/components/settings/UsersView.tsx:303
  'A reason is required.': 'A reason is required.',
  // source: apps/web/src/components/settings/UsersView.tsx:309
  '{email} enabled': '{email} enabled',
  // source: apps/web/src/components/settings/UsersView.tsx:310
  '{email} disabled — cannot log in; role preserved, active sessions revoked.':
    '{email} disabled — cannot log in; role preserved, active sessions revoked.',
  // source: apps/web/src/components/settings/UsersView.tsx:314
  'Could not enable this member.': 'Could not enable this member.',
  // source: apps/web/src/components/settings/UsersView.tsx:314
  'Could not disable this member.': 'Could not disable this member.',
  // source: apps/web/src/components/settings/UsersView.tsx:326
  'You cannot delete your own account. Disable it instead.': 'You cannot delete your own account. Disable it instead.',
  // source: apps/web/src/components/settings/UsersView.tsx:329
  'Reason to PERMANENTLY DELETE {email} (audited):': 'Reason to PERMANENTLY DELETE {email} (audited):',
  // source: apps/web/src/components/settings/UsersView.tsx:334
  'This removes the account for good (audit history is kept). Type the email to confirm:':
    'This removes the account for good (audit history is kept). Type the email to confirm:',
  // source: apps/web/src/components/settings/UsersView.tsx:337
  'Confirmation email did not match. Nothing was deleted.': 'Confirmation email did not match. Nothing was deleted.',
  // source: apps/web/src/components/settings/UsersView.tsx:340
  'Delete {email}? SSO users will be re-provisioned as viewer at next login.':
    'Delete {email}? SSO users will be re-provisioned as viewer at next login.',
  // source: apps/web/src/components/settings/UsersView.tsx:344
  '{email} deleted — sessions revoked, audit written.': '{email} deleted — sessions revoked, audit written.',
  // source: apps/web/src/components/settings/UsersView.tsx:347
  'Could not delete this member.': 'Could not delete this member.',
  // source: apps/web/src/components/settings/UsersView.tsx:387
  'Search name or email…': 'Search name or email…',
  // source: apps/web/src/components/settings/UsersView.tsx:395
  'All roles': 'All roles',
  // source: apps/web/src/components/settings/UsersView.tsx:405
  'Any status': 'Any status',
  // source: apps/web/src/components/settings/UsersView.tsx:406
  Active: 'Active',
  // source: apps/web/src/components/settings/UsersView.tsx:407
  Disabled: 'Disabled',
  // source: apps/web/src/components/settings/UsersView.tsx:410
  Search: 'Search',
  // source: apps/web/src/components/settings/UsersView.tsx:414
  '{count} member': '{count} member',
  // source: apps/web/src/components/settings/UsersView.tsx:414
  '{count} members': '{count} members',
  // source: apps/web/src/components/settings/UsersView.tsx:420
  'The user list could not be loaded.': 'The user list could not be loaded.',
  // source: apps/web/src/components/settings/UsersView.tsx:421
  'Unknown error': 'Unknown error',
  // source: apps/web/src/components/settings/UsersView.tsx:423
  Retry: 'Retry',
  // source: apps/web/src/components/settings/UsersView.tsx:430
  'No users match these filters.': 'No users match these filters.',
  // source: apps/web/src/components/settings/UsersView.tsx:432
  'This is an empty result set, not a load failure — the server answered successfully.':
    'This is an empty result set, not a load failure — the server answered successfully.',
  // source: apps/web/src/components/settings/UsersView.tsx:442
  //   The person's name column. `Name` over an API key is 「名称」, so that
  //   surface passes a context label instead of reusing this entry.
  Name: 'Name',
  // source: apps/web/src/components/settings/UsersView.tsx:443
  Email: 'Email',
  // source: apps/web/src/components/settings/UsersView.tsx:444
  Status: 'Status',
  // source: apps/web/src/components/settings/UsersView.tsx:445
  'Role(s)': 'Role(s)',
  // source: apps/web/src/components/settings/UsersView.tsx:446
  Provider: 'Provider',
  // source: apps/web/src/components/settings/UsersView.tsx:447
  'Last login': 'Last login',
  // source: apps/web/src/components/settings/UsersView.tsx:448
  Created: 'Created',
  // source: apps/web/src/components/settings/UsersView.tsx:449
  Actions: 'Actions',
  // source: apps/web/src/components/settings/UsersView.tsx:482
  'Edit role': 'Edit role',
  // source: apps/web/src/components/settings/UsersView.tsx:491
  Disable: 'Disable',
  // source: apps/web/src/components/settings/UsersView.tsx:500
  Enable: 'Enable',
  // source: apps/web/src/components/settings/UsersView.tsx:507
  'You cannot delete your own account': 'You cannot delete your own account',
  // source: apps/web/src/components/settings/UsersView.tsx:507
  'Permanently delete this member': 'Permanently delete this member',
  // source: apps/web/src/components/settings/UsersView.tsx:510
  Delete: 'Delete',
  // source: apps/web/src/components/settings/UsersView.tsx:529
  '← Prev': '← Prev',
  // source: apps/web/src/components/settings/UsersView.tsx:532
  '{from}–{to} of {total}': '{from}–{to} of {total}',
  // source: apps/web/src/components/settings/UsersView.tsx:540
  'Next →': 'Next →',

  // ─── B1b: SettingsView ──────────────────────────────────────────────────────
  //
  // One file, one batch: the settings main view is a tab shopfront plus eight
  // panels, so its sentences are registered here in the order they appear in
  // the component rather than by panel. Three shapes are worth knowing when
  // reading the list:
  //
  // * **Sentences that live in module-level maps.** `TABS`, `STATUS_LABEL` and
  //   `PROVIDER_LABEL` cannot call a hook, so the literals stay where they are
  //   and the render site translates the value (`t2(entry.label)`,
  //   `t2(STATUS_LABEL[c.status])`). The `source:` line points at the literal,
  //   which is the sentence a reviewer has to compare.
  // * **Fragments around a `<code>` or a link.** `is not in the operator
  //   allowlist. … Add the host to` and `or switch to a private LLM endpoint.`
  //   are two entries because `AISOC_AIRGAP_ALLOWLIST` is environment-variable
  //   data and stays untranslated between them; the same split says why `See`
  //   ends one entry and the link text is another.
  // * **`Name||object`** — the API key's `Name` is 「名称」 and the user
  //   column's `Name` (B1a) is 「姓名」; one English sentence, two meanings, so
  //   the API keys panel passes a context label and the bare entry keeps the
  //   person reading. GLOSSARY §4 records it.

  // ── shell: header and tab shopfront ───────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:468
  'Settings sections': 'Settings sections',
  // source: apps/web/src/components/settings/SettingsView.tsx:460
  'Configure your account, the workspace, and the integrations that feed the SOC. Most preferences sync across devices; appearance and per-device notification preferences live on this device only.': 'Configure your account, the workspace, and the integrations that feed the SOC. Most preferences sync across devices; appearance and per-device notification preferences live on this device only.',
  // source: apps/web/src/components/settings/SettingsView.tsx:605
  'Profile': 'Profile',
  // source: apps/web/src/components/settings/SettingsView.tsx:338
  'Identity and personal display preferences.': 'Identity and personal display preferences.',
  // source: apps/web/src/components/settings/SettingsView.tsx:736
  'Workspace': 'Workspace',
  // source: apps/web/src/components/settings/SettingsView.tsx:343
  'Tenant, branding, locale.': 'Tenant, branding, locale.',
  // source: apps/web/src/components/settings/SettingsView.tsx:947
  'Integrations': 'Integrations',
  // source: apps/web/src/components/settings/SettingsView.tsx:348
  'Connected log sources, EDRs, identity providers.': 'Connected log sources, EDRs, identity providers.',
  // source: apps/web/src/components/settings/SettingsView.tsx:352
  'Autonomy guardrails': 'Autonomy guardrails',
  // source: apps/web/src/components/settings/SettingsView.tsx:353
  'Per-action confidence thresholds for agent actions.': 'Per-action confidence thresholds for agent actions.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1211
  'API keys': 'API keys',
  // source: apps/web/src/components/settings/SettingsView.tsx:358
  'Programmatic access for pipelines and integrations.': 'Programmatic access for pipelines and integrations.',
  // source: apps/web/src/components/settings/SettingsView.tsx:362
  'SCIM provisioning': 'SCIM provisioning',
  // source: apps/web/src/components/settings/SettingsView.tsx:364
  'Bearer credentials your identity provider uses to create and deprovision principals.': 'Bearer credentials your identity provider uses to create and deprovision principals.',
  // source: apps/web/src/components/settings/SettingsView.tsx:368
  'Branding': 'Branding',
  // source: apps/web/src/components/settings/SettingsView.tsx:369
  'Product name, colours and support details for this organisation.': 'Product name, colours and support details for this organisation.',
  // source: apps/web/src/components/settings/SettingsView.tsx:374
  'How long this tenant keeps raw events, alerts and audit history.': 'How long this tenant keeps raw events, alerts and audit history.',
  // source: apps/web/src/components/settings/SettingsView.tsx:378
  'Rule packs': 'Rule packs',
  // source: apps/web/src/components/settings/SettingsView.tsx:379
  'Detection content you curate and assign to the tenants you manage.': 'Detection content you curate and assign to the tenants you manage.',
  // source: apps/web/src/components/settings/SettingsView.tsx:383
  'Delegations': 'Delegations',
  // source: apps/web/src/components/settings/SettingsView.tsx:384
  'Standing grants your organisation holds into managed tenants.': 'Standing grants your organisation holds into managed tenants.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1413
  'Notifications': 'Notifications',
  // source: apps/web/src/components/settings/SettingsView.tsx:389
  'How and when AiSOC should ping you.': 'How and when AiSOC should ping you.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1554
  'Appearance': 'Appearance',
  // source: apps/web/src/components/settings/SettingsView.tsx:394
  'Theme, density, animations.': 'Theme, density, animations.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1708
  'Deployment & AI': 'Deployment & AI',
  // source: apps/web/src/components/settings/SettingsView.tsx:400
  'Live air-gap policy and LLM provider snapshot for this AiSOC pod.': 'Live air-gap policy and LLM provider snapshot for this AiSOC pod.',
  // source: apps/web/src/components/settings/SettingsView.tsx:2007
  'Audit log': 'Audit log',
  // source: apps/web/src/components/settings/SettingsView.tsx:405
  'Recent administrative events.': 'Recent administrative events.',
  // source: apps/web/src/components/settings/SettingsView.tsx:409
  'About': 'About',
  // source: apps/web/src/components/settings/SettingsView.tsx:410
  'Version, license, links.': 'Version, license, links.',

  // ── Profile ───────────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:592
  'Profile updated': 'Profile updated',
  // source: apps/web/src/components/settings/SettingsView.tsx:606
  'Your identity inside this workspace. Used in cases, audit, and assignments.': 'Your identity inside this workspace. Used in cases, audit, and assignments.',
  // source: apps/web/src/components/settings/SettingsView.tsx:619
  'Save changes': 'Save changes',
  // source: apps/web/src/components/settings/SettingsView.tsx:633
  'Unnamed user': 'Unnamed user',
  // source: apps/web/src/components/settings/SettingsView.tsx:637
  'Avatar generated from initials.': 'Avatar generated from initials.',
  // source: apps/web/src/components/settings/SettingsView.tsx:639
  'Custom avatars': 'Custom avatars',
  // source: apps/web/src/components/settings/SettingsView.tsx:641
  'Planned for v1.1': 'Planned for v1.1',
  // source: apps/web/src/components/settings/SettingsView.tsx:649
  'Display name': 'Display name',
  // source: apps/web/src/components/settings/SettingsView.tsx:654
  'e.g. Avi Sharma': 'e.g. Avi Sharma',
  // source: apps/web/src/components/settings/SettingsView.tsx:657
  'Used for notifications and login.': 'Used for notifications and login.',
  // source: apps/web/src/components/settings/SettingsView.tsx:666
  'Job title': 'Job title',
  // source: apps/web/src/components/settings/SettingsView.tsx:671
  'e.g. SOC Analyst': 'e.g. SOC Analyst',
  // source: apps/web/src/components/settings/SettingsView.tsx:674
  'Timezone': 'Timezone',
  // source: apps/web/src/components/settings/SettingsView.tsx:674
  'Used to localize timestamps.': 'Used to localize timestamps.',
  // source: apps/web/src/components/settings/SettingsView.tsx:686
  'Profile preferences are persisted to your user account and sync across devices when you sign in.': 'Profile preferences are persisted to your user account and sync across devices when you sign in.',

  // ── Workspace ─────────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:737
  'Tenant identity and locale settings. Available to workspace administrators.': 'Tenant identity and locale settings. Available to workspace administrators.',
  // source: apps/web/src/components/settings/SettingsView.tsx:748
  'Could not load workspace details': 'Could not load workspace details',
  // source: apps/web/src/components/settings/SettingsView.tsx:755
  'Workspace name': 'Workspace name',
  // source: apps/web/src/components/settings/SettingsView.tsx:756
  'Tenant ID': 'Tenant ID',
  // source: apps/web/src/components/settings/SettingsView.tsx:757
  'Plan': 'Plan',
  // source: apps/web/src/components/settings/SettingsView.tsx:758
  'Slug': 'Slug',
  // source: apps/web/src/components/settings/SettingsView.tsx:761
  'Default locale': 'Default locale',
  // source: apps/web/src/components/settings/SettingsView.tsx:767
  'Members': 'Members',
  // source: apps/web/src/components/settings/SettingsView.tsx:772
  '{count} active operator in this workspace{total}.': '{count} active operator in this workspace{total}.',
  // source: apps/web/src/components/settings/SettingsView.tsx:773
  '{count} active operators in this workspace{total}.': '{count} active operators in this workspace{total}.',
  // source: apps/web/src/components/settings/SettingsView.tsx:778
  ' ({total} total)': ' ({total} total)',
  // source: apps/web/src/components/settings/SettingsView.tsx:793
  'Could not load members': 'Could not load members',
  // source: apps/web/src/components/settings/SettingsView.tsx:810
  'Inactive': 'Inactive',
  // source: apps/web/src/components/settings/SettingsView.tsx:827
  'You are the only active admin — promote another admin before changing your own role': 'You are the only active admin — promote another admin before changing your own role',
  // source: apps/web/src/components/settings/SettingsView.tsx:828
  "Change {email}'s role": "Change {email}'s role",

  // ── Integrations ──────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:901
  'Test sent to {name}': 'Test sent to {name}',
  // source: apps/web/src/components/settings/SettingsView.tsx:907
  '{name}: {result} • {latency}ms': '{name}: {result} • {latency}ms',
  // source: apps/web/src/components/settings/SettingsView.tsx:909
  'Failed': 'Failed',
  // source: apps/web/src/components/settings/SettingsView.tsx:914
  'Test request failed': 'Test request failed',
  // source: apps/web/src/components/settings/SettingsView.tsx:936
  'Connector enabled': 'Connector enabled',
  // source: apps/web/src/components/settings/SettingsView.tsx:936
  'Connector disabled': 'Connector disabled',
  // source: apps/web/src/components/settings/SettingsView.tsx:939
  'Could not update connector': 'Could not update connector',
  // source: apps/web/src/components/settings/SettingsView.tsx:948
  'Manage the connectors that stream telemetry into AiSOC.': 'Manage the connectors that stream telemetry into AiSOC.',
  // source: apps/web/src/components/settings/SettingsView.tsx:954
  '+ Add connector': '+ Add connector',
  // source: apps/web/src/components/settings/SettingsView.tsx:962
  'Errors': 'Errors',
  // source: apps/web/src/components/settings/SettingsView.tsx:279
  'Error': 'Error',
  // source: apps/web/src/components/settings/SettingsView.tsx:963
  'Configuring': 'Configuring',
  // source: apps/web/src/components/settings/SettingsView.tsx:976
  'Could not load integrations': 'Could not load integrations',
  // source: apps/web/src/components/settings/SettingsView.tsx:982
  'No connectors yet': 'No connectors yet',
  // source: apps/web/src/components/settings/SettingsView.tsx:983
  'Add your first integration to start streaming events into AiSOC.': 'Add your first integration to start streaming events into AiSOC.',
  // source: apps/web/src/components/settings/SettingsView.tsx:989
  'Add connector': 'Add connector',
  // source: apps/web/src/components/settings/SettingsView.tsx:1020
  'Type:': 'Type:',
  // source: apps/web/src/components/settings/SettingsView.tsx:1025
  'Last sync': 'Last sync',
  // source: apps/web/src/components/settings/SettingsView.tsx:1034
  '{count} events': '{count} events',
  // source: apps/web/src/components/settings/SettingsView.tsx:1052
  'Test': 'Test',

  // ── API keys ──────────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:1143
  'Could not load API keys.': 'Could not load API keys.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1156
  'Give the key a name': 'Give the key a name',
  // source: apps/web/src/components/settings/SettingsView.tsx:1177
  'API key created': 'API key created',
  // source: apps/web/src/components/settings/SettingsView.tsx:1180
  'Could not create the API key': 'Could not create the API key',
  // source: apps/web/src/components/settings/SettingsView.tsx:1191
  'Key revoked': 'Key revoked',
  // source: apps/web/src/components/settings/SettingsView.tsx:1196
  'Could not revoke the key': 'Could not revoke the key',
  // source: apps/web/src/components/settings/SettingsView.tsx:1204
  'Copied to clipboard': 'Copied to clipboard',
  // source: apps/web/src/components/settings/SettingsView.tsx:1212
  'Long-lived tokens used by pipelines, forwarders, and webhooks.': 'Long-lived tokens used by pipelines, forwarders, and webhooks.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1217
  'Name||object': 'Name',
  // source: apps/web/src/components/settings/SettingsView.tsx:1222
  'e.g. Detection-as-Code pipeline': 'e.g. Detection-as-Code pipeline',
  // source: apps/web/src/components/settings/SettingsView.tsx:1231
  'Generating…': 'Generating…',
  // source: apps/web/src/components/settings/SettingsView.tsx:1231
  'Generate key': 'Generate key',
  // source: apps/web/src/components/settings/SettingsView.tsx:1245
  'Save this key now — it will not be shown again.': 'Save this key now — it will not be shown again.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1256
  'Copy': 'Copy',
  // source: apps/web/src/components/settings/SettingsView.tsx:1263
  'Dismiss': 'Dismiss',
  // source: apps/web/src/components/settings/SettingsView.tsx:1273
  'Could not load API keys': 'Could not load API keys',
  // source: apps/web/src/components/settings/SettingsView.tsx:1277
  'Loading API keys…': 'Loading API keys…',
  // source: apps/web/src/components/settings/SettingsView.tsx:1280
  'No API keys yet': 'No API keys yet',
  // source: apps/web/src/components/settings/SettingsView.tsx:1281
  'Create your first key above to authenticate pipelines.': 'Create your first key above to authenticate pipelines.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1289
  'Prefix': 'Prefix',
  // source: apps/web/src/components/settings/SettingsView.tsx:1290
  'Scopes': 'Scopes',
  // source: apps/web/src/components/settings/SettingsView.tsx:1292
  'Last used': 'Last used',
  // source: apps/web/src/components/settings/SettingsView.tsx:1331
  'Revoke': 'Revoke',

  // ── Notifications ─────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:1361
  'Saved on this device': 'Saved on this device',
  // source: apps/web/src/components/settings/SettingsView.tsx:1377
  'This browser does not support Web Push': 'This browser does not support Web Push',
  // source: apps/web/src/components/settings/SettingsView.tsx:1379
  'Allow notifications in your browser to enable alert push': 'Allow notifications in your browser to enable alert push',
  // source: apps/web/src/components/settings/SettingsView.tsx:1381
  'Service worker registration failed': 'Service worker registration failed',
  // source: apps/web/src/components/settings/SettingsView.tsx:1383
  'Web Push is not configured on the server': 'Web Push is not configured on the server',
  // source: apps/web/src/components/settings/SettingsView.tsx:1384
  'Alert push enabled on this device': 'Alert push enabled on this device',
  // source: apps/web/src/components/settings/SettingsView.tsx:1385
  'Alert push enabled, but preferences could not be saved locally.': 'Alert push enabled, but preferences could not be saved locally.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1391
  'Alert push preferences applied to this device': 'Alert push preferences applied to this device',
  // source: apps/web/src/components/settings/SettingsView.tsx:1392
  'Alert push preferences applied, but could not be saved locally.': 'Alert push preferences applied, but could not be saved locally.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1395
  'Saved locally. Enable Web Push to receive alerts.': 'Saved locally. Enable Web Push to receive alerts.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1396
  'Saved locally. No Web Push subscription is active on this device.': 'Saved locally. No Web Push subscription is active on this device.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1398
  'Could not save preferences locally. No Web Push subscription is active on this device.': 'Could not save preferences locally. No Web Push subscription is active on this device.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1402
  'Saved locally, but push could not be updated': 'Saved locally, but push could not be updated',
  // source: apps/web/src/components/settings/SettingsView.tsx:1403
  'Preferences could not be saved locally or applied to push': 'Preferences could not be saved locally or applied to push',
  // source: apps/web/src/components/settings/SettingsView.tsx:1414
  'Configure alert delivery to this device, to Slack and to Microsoft Teams.': 'Configure alert delivery to this device, to Slack and to Microsoft Teams.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1418
  'Desktop notifications': 'Desktop notifications',
  // source: apps/web/src/components/settings/SettingsView.tsx:1419
  'Enable alert pages for this device. Agent approvals and on-call notices are separate.': 'Enable alert pages for this device. Agent approvals and on-call notices are separate.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1425
  'Minimum alert risk to notify': 'Minimum alert risk to notify',
  // source: apps/web/src/components/settings/SettingsView.tsx:1426
  'Inclusive: High also notifies Critical; Medium adds Medium; Low includes all four levels.': 'Inclusive: High also notifies Critical; Medium adds Medium; Low includes all four levels.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1437
  'Critical only': 'Critical only',
  // source: apps/web/src/components/settings/SettingsView.tsx:1438
  'High and Critical (default)': 'High and Critical (default)',
  // source: apps/web/src/components/settings/SettingsView.tsx:1439
  'Medium and above': 'Medium and above',
  // source: apps/web/src/components/settings/SettingsView.tsx:1440
  'Low and above': 'Low and above',
  // source: apps/web/src/components/settings/SettingsView.tsx:1448
  'Enable / refresh Web Push on this device': 'Enable / refresh Web Push on this device',
  // source: apps/web/src/components/settings/SettingsView.tsx:1452
  'Web Push requires browser permission and VAPID configuration. This per-device threshold affects fused alert push only, not the alert inbox, email digests, playbook notifications, or approval requests.': 'Web Push requires browser permission and VAPID configuration. This per-device threshold affects fused alert push only, not the alert inbox, email digests, playbook notifications, or approval requests.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1459
  'Alert sounds': 'Alert sounds',
  // source: apps/web/src/components/settings/SettingsView.tsx:1460
  'Play a short tone when a critical alert arrives.': 'Play a short tone when a critical alert arrives.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1465
  'Auto-open Copilot for high-severity alerts': 'Auto-open Copilot for high-severity alerts',
  // source: apps/web/src/components/settings/SettingsView.tsx:1466
  'Surfaces an investigation suggestion as soon as a critical alert lands.': 'Surfaces an investigation suggestion as soon as a critical alert lands.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1473
  'Email digest frequency': 'Email digest frequency',
  // source: apps/web/src/components/settings/SettingsView.tsx:1474
  'Roll-up email summarizing alerts and case activity.': 'Roll-up email summarizing alerts and case activity.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1486
  'Real-time': 'Real-time',
  // source: apps/web/src/components/settings/SettingsView.tsx:1487
  'Hourly': 'Hourly',
  // source: apps/web/src/components/settings/SettingsView.tsx:1488
  'Daily': 'Daily',
  // source: apps/web/src/components/settings/SettingsView.tsx:1489
  'Off': 'Off',
  // source: apps/web/src/components/settings/SettingsView.tsx:1496
  'Default time range': 'Default time range',
  // source: apps/web/src/components/settings/SettingsView.tsx:1497
  'Used by Hunt, Dashboard, and Cases when you first arrive.': 'Used by Hunt, Dashboard, and Cases when you first arrive.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1509
  'Last 15 minutes': 'Last 15 minutes',
  // source: apps/web/src/components/settings/SettingsView.tsx:1510
  'Last hour': 'Last hour',
  // source: apps/web/src/components/settings/SettingsView.tsx:1511
  'Last 24 hours': 'Last 24 hours',
  // source: apps/web/src/components/settings/SettingsView.tsx:1512
  'Last 7 days': 'Last 7 days',

  // ── Appearance ────────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:1555
  'Tune how AiSOC looks and animates on this device.': 'Tune how AiSOC looks and animates on this device.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1560
  'Theme': 'Theme',
  // source: apps/web/src/components/settings/SettingsView.tsx:1562
  'Pick the palette this browser uses. Synced to your user profile.': 'Pick the palette this browser uses. Synced to your user profile.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1581
  //   `{t2(t)}` over the theme map at :1565. `system` reuses the B1a entry
  //   above — one translation reads correctly as both the role badge and the
  //   theme choice, so it gets no context label (GLOSSARY §4.4).
  'dark': 'dark',
  // source: apps/web/src/components/settings/SettingsView.tsx:1581
  'light': 'light',
  // source: apps/web/src/components/settings/SettingsView.tsx:1585
  'Match OS preference': 'Match OS preference',
  // source: apps/web/src/components/settings/SettingsView.tsx:1587
  'Operations-room dark': 'Operations-room dark',
  // source: apps/web/src/components/settings/SettingsView.tsx:1588
  'High-contrast light': 'High-contrast light',
  // source: apps/web/src/components/settings/SettingsView.tsx:1598
  'Density': 'Density',
  // source: apps/web/src/components/settings/SettingsView.tsx:1615
  'comfortable': 'comfortable',
  // source: apps/web/src/components/settings/SettingsView.tsx:1615
  'compact': 'compact',
  // source: apps/web/src/components/settings/SettingsView.tsx:1619
  'Default — relaxed spacing': 'Default — relaxed spacing',
  // source: apps/web/src/components/settings/SettingsView.tsx:1620
  'Tighter rows for high-density workloads': 'Tighter rows for high-density workloads',
  // source: apps/web/src/components/settings/SettingsView.tsx:1630
  'Reduce motion': 'Reduce motion',
  // source: apps/web/src/components/settings/SettingsView.tsx:1631
  'Disable non-essential animations. Recommended if you have motion sensitivity.': 'Disable non-essential animations. Recommended if you have motion sensitivity.',

  // ── Deployment & AI ───────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:1710
  'Air-gap policy, LLM provider snapshot, and per-tenant BYOK overrides for this AiSOC pod.': 'Air-gap policy, LLM provider snapshot, and per-tenant BYOK overrides for this AiSOC pod.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1722
  'Could not load deployment status': 'Could not load deployment status',
  // source: apps/web/src/components/settings/SettingsView.tsx:1745
  'The air-gap policy and provider snapshot above are sampled live from this pod and mirror the egress gate exactly. To change them cluster-wide, update environment variables and redeploy. See': 'The air-gap policy and provider snapshot above are sampled live from this pod and mirror the egress gate exactly. To change them cluster-wide, update environment variables and redeploy. See',
  // source: apps/web/src/components/settings/SettingsView.tsx:1753
  'Air-gapped deployments': 'Air-gapped deployments',
  // source: apps/web/src/components/settings/SettingsView.tsx:1755
  '.': '.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1769
  'Air-gap policy': 'Air-gap policy',
  // source: apps/web/src/components/settings/SettingsView.tsx:1775
  'Enforced by the egress gate before any outbound HTTP request.': 'Enforced by the egress gate before any outbound HTTP request.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1780
  'Enabled': 'Enabled',
  // source: apps/web/src/components/settings/SettingsView.tsx:1785
  'Policy': 'Policy',
  // source: apps/web/src/components/settings/SettingsView.tsx:1786
  'Operator allowlist': 'Operator allowlist',
  // source: apps/web/src/components/settings/SettingsView.tsx:1799
  '— none configured —': '— none configured —',
  // source: apps/web/src/components/settings/SettingsView.tsx:1802
  'Always-allowed private suffixes': 'Always-allowed private suffixes',
  // source: apps/web/src/components/settings/SettingsView.tsx:1842
  'LLM provider': 'LLM provider',
  // source: apps/web/src/components/settings/SettingsView.tsx:1848
  'Where Explain, triage, and other AI features will call out to.': 'Where Explain, triage, and other AI features will call out to.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1853
  'Local': 'Local',
  // source: apps/web/src/components/settings/SettingsView.tsx:1855
  'Unconfigured': 'Unconfigured',
  // source: apps/web/src/components/settings/SettingsView.tsx:1857
  'Cloud': 'Cloud',
  // source: apps/web/src/components/settings/SettingsView.tsx:1860
  'Fallback path': 'Fallback path',
  // source: apps/web/src/components/settings/SettingsView.tsx:1862
  'Degraded': 'Degraded',
  // source: apps/web/src/components/settings/SettingsView.tsx:1864
  'Live': 'Live',
  // source: apps/web/src/components/settings/SettingsView.tsx:1875
  'Air-gap policy is blocking this LLM host.': 'Air-gap policy is blocking this LLM host.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1880
  'is not in the operator allowlist. Live AI calls will refuse and Explain will fall back to the deterministic OCSF/MITRE summary. Add the host to': 'is not in the operator allowlist. Live AI calls will refuse and Explain will fall back to the deterministic OCSF/MITRE summary. Add the host to',
  // source: apps/web/src/components/settings/SettingsView.tsx:1883
  'or switch to a private LLM endpoint.': 'or switch to a private LLM endpoint.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1892
  'Falling back to deterministic summaries.': 'Falling back to deterministic summaries.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1904
  'The provider is configured but recent calls are failing.': 'The provider is configured but recent calls are failing.',
  // source: apps/web/src/components/settings/SettingsView.tsx:1917
  'Recent calls': 'Recent calls',
  // source: apps/web/src/components/settings/SettingsView.tsx:1921
  'Model': 'Model',
  // source: apps/web/src/components/settings/SettingsView.tsx:1928
  'Base URL': 'Base URL',
  // source: apps/web/src/components/settings/SettingsView.tsx:1937
  'Host': 'Host',
  // source: apps/web/src/components/settings/SettingsView.tsx:1944
  'API key': 'API key',
  // source: apps/web/src/components/settings/SettingsView.tsx:1958
  'Set': 'Set',
  // source: apps/web/src/components/settings/SettingsView.tsx:1958
  'Not set': 'Not set',
  // source: apps/web/src/components/settings/SettingsView.tsx:1961
  'Air-gap compliant': 'Air-gap compliant',
  // source: apps/web/src/components/settings/SettingsView.tsx:1976
  'N/A — air-gap off': 'N/A — air-gap off',
  // source: apps/web/src/components/settings/SettingsView.tsx:1978
  'Yes': 'Yes',
  // source: apps/web/src/components/settings/SettingsView.tsx:1979
  'No': 'No',
  // source: apps/web/src/components/settings/SettingsView.tsx:1675
  'Custom endpoint': 'Custom endpoint',
  // source: apps/web/src/components/settings/SettingsView.tsx:1676
  'Not configured': 'Not configured',

  // ── Audit log ─────────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:2009
  'Recent administrative events. Full searchable audit history is available via the API.': 'Recent administrative events. Full searchable audit history is available via the API.',
  // source: apps/web/src/components/settings/SettingsView.tsx:2015
  'Administrative events are recorded in the searchable audit log.': 'Administrative events are recorded in the searchable audit log.',
  // source: apps/web/src/components/settings/SettingsView.tsx:2021
  'Open the audit log': 'Open the audit log',

  // ── About ─────────────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SettingsView.tsx:2069
  'About AiSOC': 'About AiSOC',
  // source: apps/web/src/components/settings/SettingsView.tsx:2070
  'Open-source SOC platform — community-built, AGPL-3.0 licensed.': 'Open-source SOC platform — community-built, AGPL-3.0 licensed.',
  // source: apps/web/src/components/settings/SettingsView.tsx:2074
  'Version': 'Version',
  // source: apps/web/src/components/settings/SettingsView.tsx:2077
  'Loading…': 'Loading…',
  // source: apps/web/src/components/settings/SettingsView.tsx:2079
  'Unknown': 'Unknown',
  // source: apps/web/src/components/settings/SettingsView.tsx:2083
  'Build': 'Build',
  // source: apps/web/src/components/settings/SettingsView.tsx:2083
  'Self-hosted • Docker Compose': 'Self-hosted • Docker Compose',
  // source: apps/web/src/components/settings/SettingsView.tsx:2084
  'License': 'License',
  // source: apps/web/src/components/settings/SettingsView.tsx:2085
  'Source': 'Source',
  // source: apps/web/src/components/settings/SettingsView.tsx:2090
  'AiSOC is community-driven. Issues, ideas, and PRs welcome on GitHub. See the': 'AiSOC is community-driven. Issues, ideas, and PRs welcome on GitHub. See the',
  // source: apps/web/src/components/settings/SettingsView.tsx:2098
  'contributing guide': 'contributing guide',
  // source: apps/web/src/components/settings/SettingsView.tsx:2100
  'to get started.': 'to get started.',
  // source: apps/web/src/components/settings/SettingsView.tsx:2117
  'Changelog →': 'Changelog →',
  // source: apps/web/src/components/settings/SettingsView.tsx:2125
  'Report a vulnerability →': 'Report a vulnerability →',

} as const;

export type EnFull = typeof enFull;
