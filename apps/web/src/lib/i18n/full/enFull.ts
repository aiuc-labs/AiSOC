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
  //   also: apps/web/src/components/detections/RuleEditor.tsx:570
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
  //   also: apps/web/src/components/detections/DetectionsView.tsx:549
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
  //   also: apps/web/src/components/detections/RuleEditor.tsx:1010
  //   also: apps/web/src/components/agentic/AgenticActorsView.tsx:446
  Status: 'Status',
  // source: apps/web/src/components/settings/UsersView.tsx:445
  'Role(s)': 'Role(s)',
  // source: apps/web/src/components/settings/UsersView.tsx:446
  Provider: 'Provider',
  // source: apps/web/src/components/settings/UsersView.tsx:447
  'Last login': 'Last login',
  // source: apps/web/src/components/settings/UsersView.tsx:448
  //   also: apps/web/src/components/detections/RuleEditor.tsx:1074
  Created: 'Created',
  // source: apps/web/src/components/settings/UsersView.tsx:449
  Actions: 'Actions',
  // source: apps/web/src/components/settings/UsersView.tsx:482
  'Edit role': 'Edit role',
  // source: apps/web/src/components/settings/UsersView.tsx:491
  //   also: apps/web/src/components/detections/DetectionsView.tsx:581
  Disable: 'Disable',
  // source: apps/web/src/components/settings/UsersView.tsx:500
  //   also: apps/web/src/components/detections/DetectionsView.tsx:573
  Enable: 'Enable',
  // source: apps/web/src/components/settings/UsersView.tsx:507
  'You cannot delete your own account': 'You cannot delete your own account',
  // source: apps/web/src/components/settings/UsersView.tsx:507
  'Permanently delete this member': 'Permanently delete this member',
  // source: apps/web/src/components/settings/UsersView.tsx:510
  //   also: apps/web/src/components/detections/RuleEditor.tsx:542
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
  //   also: apps/web/src/components/settings/RetentionPanel.tsx:65 — the retention field label.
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
  //   also: apps/web/src/components/detections/RuleEditor.tsx:960
  'Name||object': 'Name',
  // ctx: API-key name column/label — the bare `Name` entry means the person column.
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
  //   also: apps/web/src/components/detections/DetectionsView.tsx:549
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
  // also: apps/web/src/components/detections/ExecutableGapPanel.tsx:75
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

  // ─── B1c: settings panels ───────────────────────────────────────────────────
  //
  // Eight whole files, one batch: RBAC, MFA, branding, retention, residency,
  // rule packs, delegations and SCIM credentials. Four shapes are worth knowing
  // when reading the list:
  //
  // * **A count inside a sentence is a placeholder.** `{count} user` /
  //   `{count} users` stay two keys because the English stays two strings (the
  //   B1a precedent); the Chinese reads the same for both.
  // * **Module-level label maps** (`FIELDS` in RetentionPanel, `GRACE_CHOICES`
  //   in ScimTokensPanel) cannot call a hook, so the literal stays in the map
  //   and the render site translates the value (`t2(field.label)`,
  //   `t2(choice.label)`). The `source:` line points at the literal.
  // * **Sentences broken by `<strong>` or `<code>`** are split into fragments the
  //   way B1b split them around `AISOC_AIRGAP_ALLOWLIST`. The full stop that
  //   follows the environment variable in RetentionPanel reuses the `.` entry
  //   registered in B1b instead of adding a second value with no Chinese in it.
  // * **`Never` carries two meanings** — an expiry that never comes
  //   (`Never||expiry`, DelegationsPanel) and a credential never used
  //   (`Never||usage`, ScimTokensPanel) — so it has context entries and no bare
  //   one. GLOSSARY §4.1 records both.

  // ── RBACView ────────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/RBACView.tsx:70
  Edit: 'Edit',
  // source: apps/web/src/components/settings/RBACView.tsx:82
  'Users holding this role in this workspace': 'Users holding this role in this workspace',
  // source: apps/web/src/components/settings/RBACView.tsx:84
  '{count} user': '{count} user',
  // source: apps/web/src/components/settings/RBACView.tsx:85
  '{count} users': '{count} users',
  // source: apps/web/src/components/settings/RBACView.tsx:88
  'New SSO sign-ins are provisioned with this role': 'New SSO sign-ins are provisioned with this role',
  // source: apps/web/src/components/settings/RBACView.tsx:89
  'SSO default · protected': 'SSO default · protected',
  // source: apps/web/src/components/settings/RBACView.tsx:94
  'protected · non-deletable': 'protected · non-deletable',
  // source: apps/web/src/components/settings/RBACView.tsx:105
  'No permissions assigned': 'No permissions assigned',
  // source: apps/web/src/components/settings/RBACView.tsx:152
  'Name is required': 'Name is required',
  // source: apps/web/src/components/settings/RBACView.tsx:166
  'Role {role} updated — effective immediately for its {count} member(s).':
    'Role {role} updated — effective immediately for its {count} member(s).',
  // source: apps/web/src/components/settings/RBACView.tsx:178
  'Role {name} created.': 'Role {name} created.',
  // source: apps/web/src/components/settings/RBACView.tsx:182
  'Save failed': 'Save failed',
  // source: apps/web/src/components/settings/RBACView.tsx:193
  'Edit Role — {name}': 'Edit Role — {name}',
  // source: apps/web/src/components/settings/RBACView.tsx:193
  'Create Role': 'Create Role',
  // source: apps/web/src/components/settings/RBACView.tsx:200
  'Name (machine id, immutable)': 'Name (machine id, immutable)',
  // source: apps/web/src/components/settings/RBACView.tsx:206
  'e.g. threat-hunter': 'e.g. threat-hunter',
  // source: apps/web/src/components/settings/RBACView.tsx:210
  'The machine name reaches tokens, audit records and URLs — it cannot be renamed. Edit the display label instead.':
    'The machine name reaches tokens, audit records and URLs — it cannot be renamed. Edit the display label instead.',
  // source: apps/web/src/components/settings/RBACView.tsx:213
  'Lowercase slug: letters, digits and dashes (e.g. threat-hunter). Reserved names (admin, viewer, infosec…) are refused.':
    'Lowercase slug: letters, digits and dashes (e.g. threat-hunter). Reserved names (admin, viewer, infosec…) are refused.',
  // source: apps/web/src/components/settings/RBACView.tsx:219
  'Display label': 'Display label',
  // source: apps/web/src/components/settings/RBACView.tsx:224
  'e.g. Threat Hunter': 'e.g. Threat Hunter',
  // source: apps/web/src/components/settings/RBACView.tsx:228
  //   also: apps/web/src/components/detections/RuleEditor.tsx:969
  Description: 'Description',
  // source: apps/web/src/components/settings/RBACView.tsx:233
  'Optional description': 'Optional description',
  // source: apps/web/src/components/settings/RBACView.tsx:238
  'Permissions ({count} selected)': 'Permissions ({count} selected)',
  // source: apps/web/src/components/settings/RBACView.tsx:273
  'Create role': 'Create role',
  // source: apps/web/src/components/settings/RBACView.tsx:358
  'Catalog seeded: {roles} roles, {permissions} permissions, {memberships} memberships.':
    'Catalog seeded: {roles} roles, {permissions} permissions, {memberships} memberships.',
  // source: apps/web/src/components/settings/RBACView.tsx:366
  'Seeding failed: {detail}': 'Seeding failed: {detail}',
  // source: apps/web/src/components/settings/RBACView.tsx:373
  'Delete role "{name}"? This cannot be undone.': 'Delete role "{name}"? This cannot be undone.',
  // source: apps/web/src/components/settings/RBACView.tsx:376
  'Role {name} deleted.': 'Role {name} deleted.',
  // source: apps/web/src/components/settings/RBACView.tsx:380
  'Delete failed': 'Delete failed',
  // source: apps/web/src/components/settings/RBACView.tsx:388
  'Roles & Permissions': 'Roles & Permissions',
  // source: apps/web/src/components/settings/RBACView.tsx:389
  'Manage access control for your organization.': 'Manage access control for your organization.',
  // source: apps/web/src/components/settings/RBACView.tsx:396
  //   also: apps/web/src/components/settings/RBACView.tsx:451
  '+ New Role': '+ New Role',
  // source: apps/web/src/components/settings/RBACView.tsx:407
  'Roles unavailable': 'Roles unavailable',
  // source: apps/web/src/components/settings/RBACView.tsx:412
  'The role list could not be loaded.': 'The role list could not be loaded.',
  // source: apps/web/src/components/settings/RBACView.tsx:414
  'Treat this as unknown rather than as a tenant with no roles defined.':
    'Treat this as unknown rather than as a tenant with no roles defined.',
  // source: apps/web/src/components/settings/RBACView.tsx:431
  'No roles defined yet': 'No roles defined yet',
  // source: apps/web/src/components/settings/RBACView.tsx:432
  "Seed the standard catalog (viewer, infosec, admin) with its permissions, or create a custom role. Seeding is idempotent and backfills existing members' memberships so nobody loses access.":
    "Seed the standard catalog (viewer, infosec, admin) with its permissions, or create a custom role. Seeding is idempotent and backfills existing members' memberships so nobody loses access.",
  // source: apps/web/src/components/settings/RBACView.tsx:444
  'Seeding…': 'Seeding…',
  // source: apps/web/src/components/settings/RBACView.tsx:444
  'Seed roles': 'Seed roles',

  // ── MfaView ─────────────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/MfaView.tsx:52
  'Could not read your MFA status.': 'Could not read your MFA status.',
  // source: apps/web/src/components/settings/MfaView.tsx:66
  'Could not start enrolment.': 'Could not start enrolment.',
  // source: apps/web/src/components/settings/MfaView.tsx:83
  'That code is not valid. Check that your phone’s clock is correct.':
    'That code is not valid. Check that your phone’s clock is correct.',
  // source: apps/web/src/components/settings/MfaView.tsx:99
  'That code is not valid, so the factor was not removed.':
    'That code is not valid, so the factor was not removed.',
  // source: apps/web/src/components/settings/MfaView.tsx:121
  'That security key could not be registered.': 'That security key could not be registered.',
  // source: apps/web/src/components/settings/MfaView.tsx:136
  'Changing the tenant policy needs the settings:write permission.':
    'Changing the tenant policy needs the settings:write permission.',
  // source: apps/web/src/components/settings/MfaView.tsx:137
  'Could not change the tenant policy.': 'Could not change the tenant policy.',
  // source: apps/web/src/components/settings/MfaView.tsx:152
  'Two-factor authentication': 'Two-factor authentication',
  // source: apps/web/src/components/settings/MfaView.tsx:154
  'A time-based code from an authenticator app, in addition to your password.':
    'A time-based code from an authenticator app, in addition to your password.',
  // source: apps/web/src/components/settings/MfaView.tsx:163
  //   also: apps/web/src/components/settings/MfaView.tsx:281
  'Checking…': 'Checking…',
  // source: apps/web/src/components/settings/MfaView.tsx:169
  'Enrolled. {count} recovery code left.': 'Enrolled. {count} recovery code left.',
  // source: apps/web/src/components/settings/MfaView.tsx:172
  'Enrolled. {count} recovery codes left.': 'Enrolled. {count} recovery codes left.',
  // source: apps/web/src/components/settings/MfaView.tsx:175
  'Not enrolled.': 'Not enrolled.',
  // source: apps/web/src/components/settings/MfaView.tsx:176
  //   The leading space is part of the sentence: it is appended to the status
  //   line above, and the empty alternative contributes nothing.
  ' Your organisation requires it.': ' Your organisation requires it.',
  // source: apps/web/src/components/settings/MfaView.tsx:186
  'Set up': 'Set up',
  // source: apps/web/src/components/settings/MfaView.tsx:193
  'Add this key to your authenticator app, then enter the code it shows.':
    'Add this key to your authenticator app, then enter the code it shows.',
  // source: apps/web/src/components/settings/MfaView.tsx:202
  'Open in your authenticator app': 'Open in your authenticator app',
  // source: apps/web/src/components/settings/MfaView.tsx:217
  Confirm: 'Confirm',
  // source: apps/web/src/components/settings/MfaView.tsx:225
  'Save these recovery codes. They are shown once and each works once.':
    'Save these recovery codes. They are shown once and each works once.',
  // source: apps/web/src/components/settings/MfaView.tsx:238
  'Removing your factor needs a current code, so a stolen session cannot strip the thing protecting it.':
    'Removing your factor needs a current code, so a stolen session cannot strip the thing protecting it.',
  // source: apps/web/src/components/settings/MfaView.tsx:246
  'Code or recovery code': 'Code or recovery code',
  // source: apps/web/src/components/settings/MfaView.tsx:256
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:351
  Remove: 'Remove',
  // source: apps/web/src/components/settings/MfaView.tsx:273
  'Security key or passkey': 'Security key or passkey',
  // source: apps/web/src/components/settings/MfaView.tsx:275
  'A hardware key, or the fingerprint or face unlock built into this device. It counts as your second factor on its own, so you do not also need an authenticator app.':
    'A hardware key, or the fingerprint or face unlock built into this device. It counts as your second factor on its own, so you do not also need an authenticator app.',
  // source: apps/web/src/components/settings/MfaView.tsx:290
  'Add a security key': 'Add a security key',
  // source: apps/web/src/components/settings/MfaView.tsx:294
  'This browser does not support security keys.': 'This browser does not support security keys.',
  // source: apps/web/src/components/settings/MfaView.tsx:296
  'One or more registered.': 'One or more registered.',
  // source: apps/web/src/components/settings/MfaView.tsx:297
  'None registered.': 'None registered.',
  // source: apps/web/src/components/settings/MfaView.tsx:305
  'Require it across this tenant': 'Require it across this tenant',
  // source: apps/web/src/components/settings/MfaView.tsx:307
  'Everyone signs in with a second factor. Members who have not enrolled are asked to set one up at their next sign-in rather than being locked out.':
    'Everyone signs in with a second factor. Members who have not enrolled are asked to set one up at their next sign-in rather than being locked out.',
  // source: apps/web/src/components/settings/MfaView.tsx:321
  'Stop requiring': 'Stop requiring',
  // source: apps/web/src/components/settings/MfaView.tsx:321
  'Require for everyone': 'Require for everyone',
  // source: apps/web/src/components/settings/MfaView.tsx:324
  'Currently required': 'Currently required',
  // source: apps/web/src/components/settings/MfaView.tsx:324
  'Currently optional': 'Currently optional',
  // source: apps/web/src/components/settings/MfaView.tsx:328
  'Or require it of particular roles': 'Or require it of particular roles',
  // source: apps/web/src/components/settings/MfaView.tsx:330
  'Useful when the people who can change things should carry a second factor and the people who can only read need not. Requiring it of everyone above covers every role, whatever is selected here.':
    'Useful when the people who can change things should carry a second factor and the people who can only read need not. Requiring it of everyone above covers every role, whatever is selected here.',

  // ── BrandingPanel ───────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/BrandingPanel.tsx:97
  'Could not load branding.': 'Could not load branding.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:113
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:259, :264
  'Primary colour': 'Primary colour',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:114
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:269, :274
  'Accent colour': 'Accent colour',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:117
  '{field} must be a six-digit hex value such as #1d4ed8':
    '{field} must be a six-digit hex value such as #1d4ed8',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:125
  'Support URL must be an https:// address — it is rendered as a link in email and PDF reports':
    'Support URL must be an https:// address — it is rendered as a link in email and PDF reports',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:147
  'Branding saved. New approval emails and reports use it.':
    'Branding saved. New approval emails and reports use it.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:152
  'This tenant belongs to no operator organisation, so there is nothing to brand.':
    'This tenant belongs to no operator organisation, so there is nothing to brand.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:155
  'Could not save branding': 'Could not save branding',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:168
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:193
  Logo: 'Logo',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:168
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:193
  Favicon: 'Favicon',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:171
  '{kind} uploaded. Scriptable content was removed from the SVG before storing it.':
    '{kind} uploaded. Scriptable content was removed from the SVG before storing it.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:174
  '{kind} uploaded.': '{kind} uploaded.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:180
  'Could not upload the asset': 'Could not upload the asset',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:192
  '{kind} removed. The default mark is used again.': '{kind} removed. The default mark is used again.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:197
  'Could not remove the asset': 'Could not remove the asset',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:208
  "The product name, colours and support details this organisation's tenants see — and that appear in approval emails and exported reports.":
    "The product name, colours and support details this organisation's tenants see — and that appear in approval emails and exported reports.",
  // source: apps/web/src/components/settings/BrandingPanel.tsx:216
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:221
  'Could not load branding': 'Could not load branding',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:218
  'Loading branding…': 'Loading branding…',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:222
  'The server did not return a branding record.': 'The server did not return a branding record.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:231
  'This tenant belongs to no operator organisation, so there is nothing to brand. Create an organisation and add this tenant to its portfolio first; the fields below will then save.':
    'This tenant belongs to no operator organisation, so there is nothing to brand. Create an organisation and add this tenant to its portfolio first; the fields below will then save.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:239
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:244
  'Product name': 'Product name',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:249
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:254
  'Email sender name': 'Email sender name',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:255
  'Security Operations': 'Security Operations',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:279
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:284
  'Support email': 'Support email',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:289
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:294
  'Support URL': 'Support URL',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:301
  //   also: apps/web/src/components/settings/BrandingPanel.tsx:306
  'Footer text': 'Footer text',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:307
  'Shown at the foot of emails and exported reports.': 'Shown at the foot of emails and exported reports.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:318
  //   also: RetentionPanel.tsx:231, RulePacksPanel.tsx:181, DelegationsPanel.tsx:200,
  //   ScimTokensPanel.tsx:184 — five busy buttons, one sentence.
  'Working…': 'Working…',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:318
  'Save branding': 'Save branding',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:322
  'This organisation is white-labelled.': 'This organisation is white-labelled.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:328
  'Logo and favicon': 'Logo and favicon',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:330
  'SVG, PNG, JPEG or WebP. An SVG is sanitised on upload and what is stored is the sanitised output — nothing re-sanitises when it is rendered.':
    'SVG, PNG, JPEG or WebP. An SVG is sanitised on upload and what is stored is the sanitised output — nothing re-sanitises when it is rendered.',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:340
  'Upload logo': 'Upload logo',
  // source: apps/web/src/components/settings/BrandingPanel.tsx:340
  'Upload favicon': 'Upload favicon',

  // ── RetentionPanel ──────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/RetentionPanel.tsx:96
  'Could not load the retention policy.': 'Could not load the retention policy.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:113
  '{label} must be a whole number of days between {min} and {max}':
    '{label} must be a whole number of days between {min} and {max}',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:135
  'Retention saved. The purge worker applies it on its next pass.':
    'Retention saved. The purge worker applies it on its next pass.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:136
  'Retention saved as a stated policy. Nothing is deleted until the purge worker is enabled on this deployment.':
    'Retention saved as a stated policy. Nothing is deleted until the purge worker is enabled on this deployment.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:141
  'Could not save the retention policy': 'Could not save the retention policy',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:154
  'How long this tenant keeps each class of data. Compliance evidence reads these windows, so they are worth setting even where deletion is not switched on.':
    'How long this tenant keeps each class of data. Compliance evidence reads these windows, so they are worth setting even where deletion is not switched on.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:168
  'The server did not return a policy.': 'The server did not return a policy.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:182
  'The purge worker is enabled on this deployment. Data older than the windows below is deleted on its next pass.':
    'The purge worker is enabled on this deployment. Data older than the windows below is deleted on its next pass.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:188
  'The purge worker is running in': 'The purge worker is running in',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:188
  'dry-run': 'dry-run',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:189
  'mode: it reports what it would delete and deletes nothing. These windows are a stated policy until dry-run is turned off.':
    'mode: it reports what it would delete and deletes nothing. These windows are a stated policy until dry-run is turned off.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:195
  'The purge worker is': 'The purge worker is',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:195
  'not enabled': 'not enabled',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:196
  'on this deployment, so nothing is deleted on these windows yet. They are still read as your stated retention policy by compliance evidence. An operator enables deletion with':
    'on this deployment, so nothing is deleted on these windows yet. They are still read as your stated retention policy by compliance evidence. An operator enables deletion with',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:211
  '{label} (days)': '{label} (days)',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:217
  '{label} retention in days': '{label} retention in days',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:55
  'Raw events': 'Raw events',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:56
  'Normalised telemetry in the event lake. The largest store, and the one retention costs the most to extend.':
    'Normalised telemetry in the event lake. The largest store, and the one retention costs the most to extend.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:60
  Alerts: 'Alerts',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:61
  'Alerts and their triage records in Postgres.': 'Alerts and their triage records in Postgres.',
  // source: apps/web/src/components/settings/RetentionPanel.tsx:66
  'Administrative and agent-decision history. Usually the longest window, because an auditor asks for it after an incident rather than during one.':
    'Administrative and agent-decision history. Usually the longest window, because an auditor asks for it after an incident rather than during one.',

  // ── ResidencyPanel ──────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:71
  'Changing this needs settings:write.': 'Changing this needs settings:write.',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:72
  //   also: apps/web/src/components/detections/RuleEditor.tsx:391
  'Not saved: {reason}': 'Not saved: {reason}',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:79
  'Saved.': 'Saved.',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:92
  'Data residency': 'Data residency',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:95
  "Pin this tenant's data to a region (such as eu-west-1) or a geography (such as eu). When enforced, model calls, BYOK endpoints and exports outside it are refused and counted.":
    "Pin this tenant's data to a region (such as eu-west-1) or a geography (such as eu). When enforced, model calls, BYOK endpoints and exports outside it are refused and counted.",
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:103
  'Could not load the residency settings ({detail}).':
    'Could not load the residency settings ({detail}).',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:111
  'Enforced: data stays in {region}': 'Enforced: data stays in {region}',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:112
  'Not enforced': 'Not enforced',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:116
  'Region or geography': 'Region or geography',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:129
  Enforce: 'Enforce',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:136
  'Save without enforcing': 'Save without enforcing',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:142
  Destination: 'Destination',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:143
  Region: 'Region',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:144
  'Against this tenant': 'Against this tenant',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:151
  'region unknown': 'region unknown',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:154
  'in region': 'in region',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:156
  'outside or unknown': 'outside or unknown',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:157
  'no region set': 'no region set',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:169
  'Could not load the refusals ({detail}).': 'Could not load the refusals ({detail}).',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:174
  'Nothing has been refused.': 'Nothing has been refused.',
  // source: apps/web/src/components/settings/ResidencyPanel.tsx:181
  'to {actual}, region {expected}': 'to {actual}, region {expected}',

  // ── RulePacksPanel ──────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:65
  'Could not load rule packs.': 'Could not load rule packs.',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:88
  'Name the pack': 'Name the pack',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:97
  'Rule pack created. Assign it to a managed tenant to make it take effect.':
    'Rule pack created. Assign it to a managed tenant to make it take effect.',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:99
  'Could not create the rule pack': 'Could not create the rule pack',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:110
  'Deleted "{name}".': 'Deleted "{name}".',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:114
  'Could not delete the rule pack': 'Could not delete the rule pack',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:123
  'Choose the managed tenant to assign this pack to':
    'Choose the managed tenant to assign this pack to',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:132
  'Assigned "{pack}" to {tenant}.': 'Assigned "{pack}" to {tenant}.',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:133
  //   The branch the code used to reach through `?? 'the tenant'` — the fallback
  //   noun is a sentence, so it gets its own key instead of riding in `values`.
  'Assigned "{pack}" to the managed tenant.': 'Assigned "{pack}" to the managed tenant.',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:136
  'Could not assign the rule pack': 'Could not assign the rule pack',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:147
  'Curated detection content you own and push to the tenants you manage. A pack takes effect when it is assigned.':
    'Curated detection content you own and push to the tenants you manage. A pack takes effect when it is assigned.',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:161
  'e.g. Retail baseline': 'e.g. Retail baseline',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:162
  'Rule pack name': 'Rule pack name',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:166
  //   also: apps/web/src/components/settings/RulePacksPanel.tsx:214
  Category: 'Category',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:171
  Optional: 'Optional',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:172
  'Rule pack category': 'Rule pack category',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:181
  'Create pack': 'Create pack',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:187
  'Could not read the tenants you manage, so assignment is unavailable on this page load. The packs below are unaffected.':
    'Could not read the tenants you manage, so assignment is unavailable on this page load. The packs below are unaffected.',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:193
  'You manage no child tenants, so there is nothing to assign a pack to yet.':
    'You manage no child tenants, so there is nothing to assign a pack to yet.',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:198
  'Could not load rule packs': 'Could not load rule packs',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:200
  'Loading rule packs…': 'Loading rule packs…',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:203
  'No rule packs yet': 'No rule packs yet',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:204
  'Create one above to group detection content you want to push to the tenants you manage.':
    'Create one above to group detection content you want to push to the tenants you manage.',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:216
  'Assign to': 'Assign to',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:227
  Default: 'Default',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:234
  Uncategorised: 'Uncategorised',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:243
  'Assign {pack} to tenant': 'Assign {pack} to tenant',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:246
  //   also: apps/web/src/components/settings/DelegationsPanel.tsx:161
  'Choose a tenant…': 'Choose a tenant…',
  // source: apps/web/src/components/settings/RulePacksPanel.tsx:262
  Assign: 'Assign',

  // ── DelegationsPanel ────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:72
  'Could not load delegations.': 'Could not load delegations.',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:95
  'Choose the managed tenant this grant is for': 'Choose the managed tenant this grant is for',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:102
  'Expiry must be a valid date': 'Expiry must be a valid date',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:118
  'Delegation granted.': 'Delegation granted.',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:120
  'Could not grant the delegation': 'Could not grant the delegation',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:131
  'Delegation revoked.': 'Delegation revoked.',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:133
  'Could not revoke the delegation': 'Could not revoke the delegation',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:144
  "Standing grants your organisation holds into the tenants it manages. Each one is authority over somebody else's data.":
    "Standing grants your organisation holds into the tenants it manages. Each one is authority over somebody else's data.",
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:153
  //   also: apps/web/src/components/settings/DelegationsPanel.tsx:158
  'Managed tenant': 'Managed tenant',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:174
  'Granted role': 'Granted role',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:185
  //   also: apps/web/src/components/settings/DelegationsPanel.tsx:241
  Expires: 'Expires',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:190
  'Expires on': 'Expires on',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:200
  Grant: 'Grant',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:205
  'You can only grant a role you hold yourself. A role above yours is refused by the server, and the reason it gives is shown as-is.':
    'You can only grant a role you hold yourself. A role above yours is refused by the server, and the reason it gives is shown as-is.',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:212
  'Could not read the tenants you manage, so new grants are unavailable on this page load. Existing grants below are unaffected, and tenants are shown by id rather than name.':
    'Could not read the tenants you manage, so new grants are unavailable on this page load. Existing grants below are unaffected, and tenants are shown by id rather than name.',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:218
  'You manage no child tenants, so there is nothing to delegate.':
    'You manage no child tenants, so there is nothing to delegate.',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:223
  'Could not load delegations': 'Could not load delegations',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:225
  'Loading delegations…': 'Loading delegations…',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:228
  'No delegations': 'No delegations',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:229
  'Nobody in your organisation holds a standing grant into a managed tenant.':
    'Nobody in your organisation holds a standing grant into a managed tenant.',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:238
  Tenant: 'Tenant',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:240
  Granted: 'Granted',
  // source: apps/web/src/components/settings/DelegationsPanel.tsx:263
  //   A grant with no expiry, said out loud rather than drawn as an em dash.
  'Never||expiry': 'Never',

  // ── ScimTokensPanel ─────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:66
  'Could not load SCIM credentials.': 'Could not load SCIM credentials.',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:79
  'Name the identity provider this credential is for':
    'Name the identity provider this credential is for',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:84
  'Expiry must be a whole number of days between 1 and 3650':
    'Expiry must be a whole number of days between 1 and 3650',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:94
  'SCIM credential created': 'SCIM credential created',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:96
  'Could not create the credential': 'Could not create the credential',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:110
  'Rotated. The previous secret is revoked now, so the next sync fails until this one is in place.':
    'Rotated. The previous secret is revoked now, so the next sync fails until this one is in place.',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:113
  'Rotated. Both secrets work for {hours} hours.': 'Rotated. Both secrets work for {hours} hours.',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:116
  'Could not rotate the credential': 'Could not rotate the credential',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:127
  'Credential revoked. Provisioning with it stops at the next sync.':
    'Credential revoked. Provisioning with it stops at the next sync.',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:131
  'Could not revoke the credential': 'Could not revoke the credential',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:149
  'Bearer credentials your identity provider uses to create, update and deprovision principals. Each one is scoped to this tenant.':
    'Bearer credentials your identity provider uses to create, update and deprovision principals. Each one is scoped to this tenant.',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:163
  'e.g. corporate-directory': 'e.g. corporate-directory',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:164
  'Credential name': 'Credential name',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:168
  'Expires in (days)': 'Expires in (days)',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:173
  'Leave blank for no expiry': 'Leave blank for no expiry',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:175
  'Expires in days': 'Expires in days',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:184
  'Create credential': 'Create credential',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:191
  'Copy this now. It is stored as a digest and cannot be shown again — if it is lost, rotate.':
    'Copy this now. It is stored as a digest and cannot be shown again — if it is lost, rotate.',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:219
  //   also: apps/web/src/components/settings/ScimTokensPanel.tsx:224
  'Rotation grace window': 'Rotation grace window',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:34
  '24 hours': '24 hours',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:35
  '72 hours': '72 hours',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:36
  'Immediately (after a disclosure)': 'Immediately (after a disclosure)',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:235
  'Could not load SCIM credentials': 'Could not load SCIM credentials',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:237
  'Loading SCIM credentials…': 'Loading SCIM credentials…',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:240
  'No SCIM credentials yet': 'No SCIM credentials yet',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:241
  "Create one above, then paste it into your identity provider alongside this deployment's /scim/v2 base URL.":
    "Create one above, then paste it into your identity provider alongside this deployment's /scim/v2 base URL.",
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:252
  State: 'State',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:271
  Revoked: 'Revoked',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:271
  Expired: 'Expired',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:283
  //   The `last_used_at` column: a credential nobody has used is not an expiry.
  'Never||usage': 'Never',
  // source: apps/web/src/components/settings/ScimTokensPanel.tsx:293
  Rotate: 'Rotate',
  // ─── B1d: settings remaining panels ─────────────────────────────────────────
  //
  // The eight settings panels B1c left behind. Four shapes matter here:
  //
  // * **sentence fragments** — `", delivered up to {when}"`, `"). Both switches have
  //   to be on before anything is swept."` — keep their leading punctuation: the
  //   English break is around `<code>`, so the Chinese break is in the same place.
  // * **sentences reached through a variable** — `postureSummary(card, t2)`,
  //   `formatRate(value, t2)`, `describeLastAttempt(settings, t2)`, the
  //   `TIER_SOURCE_LABEL` map and `validate()` reasons. The literal lives beside
  //   the helper and the `source:` line points at it, not at the render site.
  // * **`blast` is the short form of blast radius** — `blast: {radius}` and
  //   `high-blast` read 「影响」, the full phrase reads 「影响范围」 (GLOSSARY §5 P-17).
  // * **units and the tier name are not registered** — `events/s`, `ms`, `USD` and
  //   `Autopilot` render from the component itself (GLOSSARY §6.10, §1.2.1); see
  //   §3.1e for why they carry no entry rather than a Latin one.
  // ── SecurityLakePanel ───────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:204
  'Access key and secret (only outside AWS)': 'Access key and secret (only outside AWS)',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:178
  'Account (partition value)': 'Account (partition value)',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:151
  ', delivered up to {when}': ', delivered up to {when}',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:155
  ', nothing delivered yet': ', nothing delivered yet',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:135
  'Deliver AiSOC findings to a Security Lake custom source as OCSF 1.3 Detection Findings in Parquet. Use the location, provider role and external ID Security Lake gave you when you registered the source.':
    'Deliver AiSOC findings to a Security Lake custom source as OCSF 1.3 Detection Findings in Parquet. Use the location, provider role and external ID Security Lake gave you when you registered the source.',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:149
  Delivering: 'Delivering',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:142
  'Could not load the Security Lake settings ({detail}).':
    'Could not load the Security Lake settings ({detail}).',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:160
  'Source location': 'Source location',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:196
  'External ID': 'External ID',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:187
  'Provider role ARN': 'Provider role ARN',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:208
  'access key': 'access key',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:215
  secret: 'secret',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:208
  //   also: apps/web/src/components/settings/SecurityLakePanel.tsx:215
  stored: 'stored',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:229
  'Save and deliver': 'Save and deliver',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:239
  'Turn off': 'Turn off',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:247
  'Deliver now': 'Deliver now',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:115
  'Delivery ran.': 'Delivery ran.',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:116
  'Delivery did not run ({status}).': 'Delivery did not run ({status}).',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:258
  'Could not load the delivery log ({detail}).': 'Could not load the delivery log ({detail}).',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:263
  'Nothing has been delivered.': 'Nothing has been delivered.',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:269
  Delivered: 'Delivered',
  // source: apps/web/src/components/settings/SecurityLakePanel.tsx:274
  '{rows} findings': '{rows} findings',
  // ── ArchiveIcebergPanel ─────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:72
  'Archive as an Iceberg table': 'Archive as an Iceberg table',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:76
  'Each verified month of the archive is added to an Apache Iceberg table in your bucket, so any Iceberg engine can read it without AiSOC.':
    'Each verified month of the archive is added to an Apache Iceberg table in your bucket, so any Iceberg engine can read it without AiSOC.',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:49
  'This needs settings:write.': 'This needs settings:write.',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:50
  'Not registered: {reason}': 'Not registered: {reason}',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:58
  'Added {months}.': 'Added {months}.',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:59
  'Every verified month is already in the table.': 'Every verified month is already in the table.',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:82
  'Could not load the Iceberg table ({detail}).': 'Could not load the Iceberg table ({detail}).',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:89
  '{months} months, {rows} rows': '{months} months, {rows} rows',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:94
  ', last added {when}': ', last added {when}',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:100
  'Metadata:': 'Metadata:',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:104
  'Read it:': 'Read it:',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:110
  'No table yet: it is created when the first archived month is verified.':
    'No table yet: it is created when the first archived month is verified.',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:115
  'Last commit failed: {detail}': 'Last commit failed: {detail}',
  // source: apps/web/src/components/settings/ArchiveIcebergPanel.tsx:123
  'Add verified months now': 'Add verified months now',
  // ── ScaleReportPanel ────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:70
  'Scale report': 'Scale report',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:74
  'Built from the committed performance runs. Each figure names the run it came from. Not a service-level objective.':
    'Built from the committed performance runs. Each figure names the run it came from. Not a service-level objective.',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:80
  'Could not load the scale report ({detail}).': 'Could not load the scale report ({detail}).',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:85
  'Latest run: {when}': 'Latest run: {when}',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:90
  Deployment: 'Deployment',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:91
  'Highest ingest': 'Highest ingest',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:92
  'Highest pipeline': 'Highest pipeline',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:121
  '(modeled from reference list prices, not measured)':
    '(modeled from reference list prices, not measured)',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:115
  'Storage: {value}': 'Storage: {value}',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:116
  'USD per raw TB': 'USD per raw TB',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:126
  'Compute per GB ingested: {value}': 'Compute per GB ingested: {value}',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:137
  'Reference hardware ({vcpus} vCPU, {memory} GiB):':
    'Reference hardware ({vcpus} vCPU, {memory} GiB):',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:141
  Measured: 'Measured',
  // source: apps/web/src/components/settings/ScaleReportPanel.tsx:61
  'Not measured': 'Not measured',
  // ── RetroHuntSettings ───────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:97
  'Retro-hunt sweeps': 'Retro-hunt sweeps',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:100
  'When a new indicator arrives, look back over your history for anything that already matched it. Off until you ask, because a sweep reads your past events.':
    'When a new indicator arrives, look back over your history for anything that already matched it. Off until you ask, because a sweep reads your past events.',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:115
  'Sweep my history when new intel arrives': 'Sweep my history when new intel arrives',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:118
  'Your operator must also have started the retro-hunt consumer (':
    'Your operator must also have started the retro-hunt consumer (',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:120
  '). Both switches have to be on before anything is swept.':
    '). Both switches have to be on before anything is swept.',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:134
  'Also sweep my connected SIEMs': 'Also sweep my connected SIEMs',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:137
  'Separate from the switch above because it is a separate cost: sweeping the AiSOC lake is free to you, and sweeping a connected SIEM may bill you per query.':
    'Separate from the switch above because it is a separate cost: sweeping the AiSOC lake is free to you, and sweeping a connected SIEM may bill you per query.',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:144
  'Look back': 'Look back',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:159
  'days (1–{max}; the column enforces the same bound)':
    'days (1–{max}; the column enforces the same bound)',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:165
  'Your sweep budget': 'Your sweep budget',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:168
  'Set by your operator, not here: it is the ceiling on what one tenant can cost the deployment.':
    'Set by your operator, not here: it is the ceiling on what one tenant can cost the deployment.',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:172
  'This hour': 'This hour',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:174
  //   also: apps/web/src/components/settings/RetroHuntSettings.tsx:178
  '{used} of {max}': '{used} of {max}',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:176
  Today: 'Today',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:180
  'Declined for budget': 'Declined for budget',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:187
  '{count} sweep has been declined because a budget was exhausted. Surfaced because the symptom otherwise is silence, which looks identical to a feed with nothing to report.':
    '{count} sweep has been declined because a budget was exhausted. Surfaced because the symptom otherwise is silence, which looks identical to a feed with nothing to report.',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:188
  '{count} sweeps have been declined because a budget was exhausted. Surfaced because the symptom otherwise is silence, which looks identical to a feed with nothing to report.':
    '{count} sweeps have been declined because a budget was exhausted. Surfaced because the symptom otherwise is silence, which looks identical to a feed with nothing to report.',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:57
  'Could not save.': 'Could not save.',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:68
  'Reading retro-hunt settings…': 'Reading retro-hunt settings…',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:75
  'Could not read retro-hunt settings': 'Could not read retro-hunt settings',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:79
  'The settings endpoint did not answer.': 'The settings endpoint did not answer.',
  // source: apps/web/src/components/settings/RetroHuntSettings.tsx:86
  'Try again': 'Try again',
  // ── AutonomyScorecard ───────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:244
  'Autonomy posture scorecard': 'Autonomy posture scorecard',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:248
  'Current posture': 'Current posture',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:258
  Copilot: 'Copilot',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:265
  'Auto-exec': 'Auto-exec',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:268
  'No executor': 'No executor',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:270
  'advisory only': 'advisory only',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:273
  Overridden: 'Overridden',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:279
  'Actions by blast radius': 'Actions by blast radius',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:319
  'What gates execution': 'What gates execution',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:322
  'Autonomy tier': 'Autonomy tier',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:306
  'set for this tenant': 'set for this tenant',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:307
  'deployment default': 'deployment default',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:308
  'policy unreadable — held at the conservative floor':
    'policy unreadable — held at the conservative floor',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:326
  'This tier executes nothing without a human, not even a read.':
    'This tier executes nothing without a human, not even a read.',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:328
  "Without a human it executes up to {impact} impact, and only where the action's own contract allows it.":
    "Without a human it executes up to {impact} impact, and only where the action's own contract allows it.",
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:337
  'No executor is registered for': 'No executor is registered for',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:339
  '. Thresholds for these change nothing.': '. Thresholds for these change nothing.',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:363
  'Autonomy granted': 'Autonomy granted',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:382
  demoted: 'demoted',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:384
  'operator override': 'operator override',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:385
  earned: 'earned',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:389
  'the evidence no longer supports it': 'the evidence no longer supports it',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:391
  'no reason recorded': 'no reason recorded',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:392
  'met every threshold on its own': 'met every threshold on its own',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:407
  "No measured track record yet. Enable shadow mode for an alert class and the agent's verdicts will be scored against your analysts' own closures, here and in the source SIEM.":
    "No measured track record yet. Enable shadow mode for an alert class and the agent's verdicts will be scored against your analysts' own closures, here and in the source SIEM.",
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:416
  'Measured track record, last {days} days': 'Measured track record, last {days} days',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:420
  Agreement: 'Agreement',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:422
  '{count} answered': '{count} answered',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:425
  'Recall on malicious': 'Recall on malicious',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:427
  '{count} true positives': '{count} true positives',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:430
  Abstained: 'Abstained',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:432
  '{count} labelled': '{count} labelled',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:435
  Sample: 'Sample',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:439
  '{support} / {needed} malicious': '{support} / {needed} malicious',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:447
  'Most recent {count} answered: {rate} agreement. Shown apart from the window because a decline that began this week is still absorbed by a month of earlier agreement.':
    'Most recent {count} answered: {rate} agreement. Shown apart from the window because a decline that began this week is still absorbed by a month of earlier agreement.',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:147
  'not measured': 'not measured',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:205
  '{count} high-blast action auto-execute — review carefully.':
    '{count} high-blast action auto-execute — review carefully.',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:208
  '{count} high-blast actions auto-execute — review carefully.':
    '{count} high-blast actions auto-execute — review carefully.',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:218
  'High- and critical-blast actions always require a human — no autonomy tier executes them unattended.':
    'High- and critical-blast actions always require a human — no autonomy tier executes them unattended.',
  // source: apps/web/src/components/settings/AutonomyScorecard.tsx:221
  'Nothing here reaches a vendor without a human at the current autonomy tier.':
    'Nothing here reaches a vendor without a human at the current autonomy tier.',
  // ── AutonomyPolicy ──────────────────────────────────────────────────────────
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:130
  'Per-action confidence thresholds, and the autonomy tier that decides what actually runs without a human.':
    'Per-action confidence thresholds, and the autonomy tier that decides what actually runs without a human.',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:150
  'How tiers map': 'How tiers map',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:153
  '≥ auto': '≥ auto',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:153
  'agent executes the action silently': 'agent executes the action silently',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:156
  'review … auto': 'review … auto',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:157
  'queues for an analyst to approve': 'queues for an analyst to approve',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:160
  'escalation … review': 'escalation … review',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:160
  'pages on-call': 'pages on-call',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:163
  '< escalation': '< escalation',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:163
  'agent refuses': 'agent refuses',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:170
  'These thresholds are advisory. Nothing in the response path reads':
    'These thresholds are advisory. Nothing in the response path reads',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:175
  "today — whether a verb reaches a vendor unattended is decided by the autonomy tier above and by the action's own capability contract.":
    "today — whether a verb reaches a vendor unattended is decided by the autonomy tier above and by the action's own capability contract.",
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:179
  'Defaults are loaded from': 'Defaults are loaded from',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:183
  '. Tenant overrides written here are stored in': '. Tenant overrides written here are stored in',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:200
  'Could not load autonomy policy': 'Could not load autonomy policy',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:206
  'No actions registered': 'No actions registered',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:208
  'No agent actions are registered for this tenant yet. Once the agent runs, this view will show every action it has attempted.':
    'No agent actions are registered for this tenant yet. Once the agent runs, this view will show every action it has attempted.',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:301
  'tenant override': 'tenant override',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:305
  default: 'default',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:315
  'no executor': 'no executor',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:319
  'runs unattended': 'runs unattended',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:323
  'human approves': 'human approves',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:341
  'blast: {radius}': 'blast: {radius}',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:351
  'Last updated {when}': 'Last updated {when}',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:358
  'by {actor}': 'by {actor}',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:360
  '— “{reason}”': '— “{reason}”',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:377
  'Reset to default': 'Reset to default',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:377
  'Resetting…': 'Resetting…',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:385
  Escalation: 'Escalation',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:387
  'Below this confidence the agent refuses.': 'Below this confidence the agent refuses.',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:394
  Review: 'Review',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:396
  'At or above this, the agent queues for analyst review.':
    'At or above this, the agent queues for analyst review.',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:403
  Auto: 'Auto',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:405
  'At or above this, the agent executes silently.': 'At or above this, the agent executes silently.',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:427
  Reason: 'Reason',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:429
  '(optional — appears in audit log)': '(optional — appears in audit log)',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:435
  'e.g. "Lower auto threshold during incident response window"':
    'e.g. "Lower auto threshold during incident response window"',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:452
  Discard: 'Discard',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:465
  'Save thresholds': 'Save thresholds',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:529
  '{label} threshold': '{label} threshold',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:533
  'default {value}': 'default {value}',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:275
  'Could not save thresholds': 'Could not save thresholds',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:292
  'Could not reset thresholds': 'Could not reset thresholds',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:270
  '{action} thresholds saved': '{action} thresholds saved',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:287
  '{action} reverted to default': '{action} reverted to default',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:81
  'auto must be between 0 and 1': 'auto must be between 0 and 1',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:83
  'review must be between 0 and 1': 'review must be between 0 and 1',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:85
  'escalation must be between 0 and 1': 'escalation must be between 0 and 1',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:87
  'review must be ≤ auto': 'review must be ≤ auto',
  // source: apps/web/src/components/settings/AutonomyPolicy.tsx:89
  'escalation must be ≤ review': 'escalation must be ≤ review',
  // ── SlackNotificationsPanel ─────────────────────────────────────────────────
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:62
  'Slack notifications': 'Slack notifications',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:64
  'Send workspace alerts to the channel selected when you created the Slack incoming webhook. These settings are separate from per-device Web Push.':
    'Send workspace alerts to the channel selected when you created the Slack incoming webhook. These settings are separate from per-device Web Push.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:71
  'Enable Slack alert notifications': 'Enable Slack alert notifications',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:78
  //   also: apps/web/src/components/settings/SlackNotificationsPanel.tsx:80
  'Minimum Slack alert severity': 'Minimum Slack alert severity',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:78
  'Alerts at or above this severity notify Slack.': 'Alerts at or above this severity notify Slack.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:89
  //   also: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:149
  'All severities': 'All severities',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:86
  //   also: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:146
  'High and above': 'High and above',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:92
  //   also: apps/web/src/components/settings/SlackNotificationsPanel.tsx:94
  'Slack webhook URL': 'Slack webhook URL',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:92
  //   also: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:175
  'Webhook saved. Leave blank to keep it.': 'Webhook saved. Leave blank to keep it.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:92
  //   also: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:176
  'No webhook saved.': 'No webhook saved.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:117
  //   also: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:202
  'Remove saved webhook': 'Remove saved webhook',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:121
  'Saving Slack settings…': 'Saving Slack settings…',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:121
  'Save Slack settings': 'Save Slack settings',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:125
  'Loading Slack settings…': 'Loading Slack settings…',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:33
  'Add a Slack webhook URL before enabling notifications.':
    'Add a Slack webhook URL before enabling notifications.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:23
  'You do not have permission to view Slack notification settings.':
    'You do not have permission to view Slack notification settings.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:24
  'Could not load Slack notification settings.': 'Could not load Slack notification settings.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:51
  'You do not have permission to change Slack notification settings.':
    'You do not have permission to change Slack notification settings.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:53
  'Check the Slack incoming webhook URL and settings.':
    'Check the Slack incoming webhook URL and settings.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:54
  'Could not save Slack notification settings.': 'Could not save Slack notification settings.',
  // source: apps/web/src/components/settings/SlackNotificationsPanel.tsx:48
  'Slack notification settings saved': 'Slack notification settings saved',
  // ── TeamsNotificationsPanel ─────────────────────────────────────────────────
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:122
  'Microsoft Teams notifications': 'Microsoft Teams notifications',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:124
  'Post matching alerts to a Teams channel as soon as they are raised, whether or not a case is opened. Create a Workflows webhook in the channel and paste its URL here. Notifications never change an alert or a case.':
    'Post matching alerts to a Teams channel as soon as they are raised, whether or not a case is opened. Create a Workflows webhook in the channel and paste its URL here. Notifications never change an alert or a case.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:131
  'Enable Teams alert notifications': 'Enable Teams alert notifications',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:138
  //   also: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:140
  'Minimum Teams alert severity': 'Minimum Teams alert severity',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:138
  'Alerts at or above this severity notify Teams, including an alert raised to it later.':
    'Alerts at or above this severity notify Teams, including an alert raised to it later.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:152
  //   also: apps/web/src/components/detections/DetectionsView.tsx:423
  'Detection rules': 'Detection rules',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:152
  'Rule IDs, separated by commas. Leave blank for any rule.':
    'Rule IDs, separated by commas. Leave blank for any rule.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:154
  'Teams detection rules': 'Teams detection rules',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:160
  'Connector types': 'Connector types',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:160
  'Source connector types, such as fortigate, separated by commas. Leave blank for any source.':
    'Source connector types, such as fortigate, separated by commas. Leave blank for any source.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:162
  'Teams connector types': 'Teams connector types',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:169
  //   also: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:179
  'Teams webhook URL': 'Teams webhook URL',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:172
  'Webhook saved ({host}). Leave blank to keep it.': 'Webhook saved ({host}). Leave blank to keep it.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:209
  '{count} waiting to be sent.': '{count} waiting to be sent.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:21
  'Nothing has been sent to this webhook yet.': 'Nothing has been sent to this webhook yet.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:23
  'Last notification delivered {when}.': 'Last notification delivered {when}.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:28
  'an error': 'an error',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:30
  'Last attempt {when} failed with {reason}; it will be retried.':
    'Last attempt {when} failed with {reason}; it will be retried.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:31
  'Last attempt {when} failed with {reason} and was not retried.':
    'Last attempt {when} failed with {reason} and was not retried.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:215
  'Saving Teams settings…': 'Saving Teams settings…',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:215
  'Save Teams settings': 'Save Teams settings',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:221
  'Save a webhook URL first': 'Save a webhook URL first',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:224
  'Sending test…': 'Sending test…',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:224
  'Send test notification': 'Send test notification',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:229
  'Loading Teams settings…': 'Loading Teams settings…',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:66
  'Add a Teams webhook URL before enabling notifications.':
    'Add a Teams webhook URL before enabling notifications.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:56
  'You do not have permission to view Teams notification settings.':
    'You do not have permission to view Teams notification settings.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:57
  'Could not load Teams notification settings.': 'Could not load Teams notification settings.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:86
  'You do not have permission to change Teams notification settings.':
    'You do not have permission to change Teams notification settings.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:88
  'Check the Teams webhook URL, rule IDs and connector types.':
    'Check the Teams webhook URL, rule IDs and connector types.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:89
  'Could not save Teams notification settings.': 'Could not save Teams notification settings.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:83
  'Teams notification settings saved': 'Teams notification settings saved',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:101
  'Test notification sent to Teams': 'Test notification sent to Teams',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:104
  'Teams did not accept the test notification ({reason}).':
    'Teams did not accept the test notification ({reason}).',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:105
  'no response': 'no response',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:111
  'Save a Teams webhook URL before sending a test.': 'Save a Teams webhook URL before sending a test.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:113
  'You do not have permission to send a Teams test notification.':
    'You do not have permission to send a Teams test notification.',
  // source: apps/web/src/components/settings/TeamsNotificationsPanel.tsx:114
  'Could not send the test notification.': 'Could not send the test notification.',
  // ─── B2a: detections core views ───────────────────────────────────
  //
  // The two largest files in `components/detections/`, wired whole: the rule
  // library page (filters, bulk enable/disable, paging, the demo banner) and the
  // rule editor (form, test runner, backtest, the propose-for-review verdict).
  // Together they came to 150 sentences, well under the 250-per-batch gate, so
  // the batch keeps both files instead of hoisting the editor out.
  //
  // Four shapes worth naming before the entries:
  //
  // * **Sentences split around inline markup.** `…where <code>scripts/…</code>
  //   passes.` and `Would fire on <span>12</span> of …` are two entries each, split
  //   at the element exactly as B1b split around `AISOC_AIRGAP_ALLOWLIST`; the
  //   spacing the JSX supplies stays in the component, not in the key.
  // * **Counts that keep their own styled span** (`hits`, `total hits`,
  //   `rule selected`) register only the words after the number, because the
  //   number is a `<span>` of its own and the sentence cannot be one key.
  // * **Enum names spelled for display.** `SEVERITY_LABEL` in both files turns
  //   the API's lowercase `high` into `High`, which is what the `capitalize`
  //   class was already rendering; the word is then an ordinary sentence key.
  // * **Entities decoded once.** `rule&rsquo;s` and `&ldquo;Run test&rdquo;`
  //   reached the catalogue as `’` and `“”`, per §6.5.
  //
  // Earlier batches had already registered twelve of these sentences for the
  // settings surfaces, so those entries took an `also:` line for the detections
  // call site rather than a second key: `Detection rules`, `Enabled`, `Disabled`,
  // `Enable`, `Disable`, `Delete`, `Description`, `Status`, `Created`,
  // `Saving…`, `Not saved: {reason}` and `Name||object`. The rest were first
  // registered here — §3.2 and §3.6 had fixed the Chinese for `Could not load
  // detection rules`, `No detection rules yet`, `Clear filters`, `Test against a
  // sample event` and `Backtest over history` before the wiring, but the
  // catalogue entries are this batch's. §3.2's `Queue a proposal for evaluation
  // and review` was fixed in advance too and registered one batch later (B2b),
  // at the line the tooltip actually carries (RuleEditor.tsx:553, not the :525
  // the glossary recorded when the line numbers were first scanned).

  // source: apps/web/src/components/detections/DetectionsView.tsx:165
  'Author, tune, and operate the active rule library.':
    'Author, tune, and operate the active rule library.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:171
  'Rule-centric MITRE ATT&CK heatmap — see what kill-chain stages are well covered and where the tuning gaps are.':
    'Rule-centric MITRE ATT&CK heatmap — see what kill-chain stages are well covered and where the tuning gaps are.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:177
  'How trustworthy is your rule library? Distribution, per-tactic averages, and the rules dragging the average down.':
    'How trustworthy is your rule library? Distribution, per-tactic averages, and the rules dragging the average down.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:183
  'Rules that need attention: noisy false-positive rates, low confidence, or stale ones that have stopped firing.': 'Rules that need attention: noisy false-positive rates, low confidence, or stale ones that have stopped firing.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:324
  'Rule enabled': 'Rule enabled',
  // source: apps/web/src/components/detections/DetectionsView.tsx:324
  'Rule disabled': 'Rule disabled',
  // source: apps/web/src/components/detections/DetectionsView.tsx:328
  'Could not update rule': 'Could not update rule',
  // source: apps/web/src/components/detections/DetectionsView.tsx:354
  '{count} rule enabled (demo)': '{count} rule enabled (demo)',
  // source: apps/web/src/components/detections/DetectionsView.tsx:355
  '{count} rules enabled (demo)': '{count} rules enabled (demo)',
  // source: apps/web/src/components/detections/DetectionsView.tsx:357
  '{count} rule disabled (demo)': '{count} rule disabled (demo)',
  // source: apps/web/src/components/detections/DetectionsView.tsx:358
  '{count} rules disabled (demo)': '{count} rules disabled (demo)',
  // source: apps/web/src/components/detections/DetectionsView.tsx:388
  '{count} rule enabled': '{count} rule enabled',
  // source: apps/web/src/components/detections/DetectionsView.tsx:389
  '{count} rules enabled': '{count} rules enabled',
  // source: apps/web/src/components/detections/DetectionsView.tsx:391
  '{count} rule disabled': '{count} rule disabled',
  // source: apps/web/src/components/detections/DetectionsView.tsx:392
  '{count} rules disabled': '{count} rules disabled',
  // A link to /detection/proposals. Short form of `Detection proposals` (§3.2), the noun the queue is called.
  // source: apps/web/src/components/detections/DetectionsView.tsx:437
  'Proposals': 'Proposals',
  // source: apps/web/src/components/detections/DetectionsView.tsx:452
  'New rule': 'New rule',
  // source: apps/web/src/components/detections/DetectionsView.tsx:461
  'Detection management views': 'Detection management views',
  // source: apps/web/src/components/detections/DetectionsView.tsx:488
  'Detection API unreachable — showing curated demo rules so you can explore the workflow.':
    'Detection API unreachable — showing curated demo rules so you can explore the workflow.',
  // The three example values are field values a search would match, so they stay as typed (§6.2/§6.3); only the frame around them is Chinese.
  // source: apps/web/src/components/detections/DetectionsView.tsx:502
  'Search by name, tag, or technique (T1059, lolbin, identity)…':
    'Search by name, tag, or technique (T1059, lolbin, identity)…',
  // The fallback description under the page title, rendered when no tab matched.
  // source: apps/web/src/components/detections/DetectionsView.tsx:427
  'Author, test, and operate detection logic across log sources.':
    'Author, test, and operate detection logic across log sources.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:526
  'All languages': 'All languages',
  // source: apps/web/src/components/detections/DetectionsView.tsx:527
  'Engine (compiled)': 'Engine (compiled)',
  // The enabled-state filter's first option. `All roles`=「全部角色」 (§3.1b) uses the same word.
  // source: apps/web/src/components/detections/DetectionsView.tsx:549
  'All': 'All',
  // source: apps/web/src/components/detections/DetectionsView.tsx:560
  'Bulk rule actions': 'Bulk rule actions',
  // The count is rendered in its own monospaced <span> and stays there, so the entry is the words after it.
  // source: apps/web/src/components/detections/DetectionsView.tsx:564
  'rule selected': 'rule selected',
  // Plural twin of the previous entry; Chinese does not inflect.
  // source: apps/web/src/components/detections/DetectionsView.tsx:564
  'rules selected': 'rules selected',
  // The bulk bar's reset. `Clear filters`=「清除筛选」 is a different, longer sentence.
  // source: apps/web/src/components/detections/DetectionsView.tsx:589
  'Clear': 'Clear',
  // source: apps/web/src/components/detections/DetectionsView.tsx:600
  '{count} matching': '{count} matching',
  // source: apps/web/src/components/detections/DetectionsView.tsx:604
  'of {total} in the library — {builtin} loaded by the detection engine, {custom} authored here':
    'of {total} in the library — {builtin} loaded by the detection engine, {custom} authored here',
  // The sentence is split around the inline <code> of the CLI check (§6.5), the way B1b split around AISOC_AIRGAP_ALLOWLIST.
  // source: apps/web/src/components/detections/DetectionsView.tsx:622
  'Part of the compiled corpus is missing from this deployment (':
    'Part of the compiled corpus is missing from this deployment (',
  // source: apps/web/src/components/detections/DetectionsView.tsx:624
  '), so the library below is incomplete. Rebuild the API image from a tree where':
    '), so the library below is incomplete. Rebuild the API image from a tree where',
  // source: apps/web/src/components/detections/DetectionsView.tsx:628
  'passes.': 'passes.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:644
  'The built-in rule library could not be read': 'The built-in rule library could not be read',
  // Was a template string with catalogError; the server's reason arrives as the {error} value.
  // source: apps/web/src/components/detections/DetectionsView.tsx:645
  'The detection engine still loads and fires these rules — this service cannot see the compiled corpus to list them. {error}':
    'The detection engine still loads and fires these rules — this service cannot see the compiled corpus to list them. {error}',
  // source: apps/web/src/components/detections/DetectionsView.tsx:656
  'Could not load detection rules': 'Could not load detection rules',
  // §1.1.3: state the symptom, then deny the reassuring reading.
  // source: apps/web/src/components/detections/DetectionsView.tsx:657
  'The detection service did not answer. This is not a report that no rules exist.':
    'The detection service did not answer. This is not a report that no rules exist.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:668
  'No detection rules yet': 'No detection rules yet',
  // The language names stay as written (§6.3).
  // source: apps/web/src/components/detections/DetectionsView.tsx:669
  'This deployment carries no compiled detection corpus and no rules have been authored here. Write one in Sigma, KQL, or EQL to start building coverage.':
    'This deployment carries no compiled detection corpus and no rules have been authored here. Write one in Sigma, KQL, or EQL to start building coverage.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:677
  'Create a rule': 'Create a rule',
  // source: apps/web/src/components/detections/DetectionsView.tsx:683
  'No rules match your filters': 'No rules match your filters',
  // source: apps/web/src/components/detections/DetectionsView.tsx:684
  'Try clearing the search, switching language, or showing all enabled states.':
    'Try clearing the search, switching language, or showing all enabled states.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:697
  'Clear filters': 'Clear filters',
  // source: apps/web/src/components/detections/DetectionsView.tsx:712
  'Deselect all visible rules': 'Deselect all visible rules',
  // source: apps/web/src/components/detections/DetectionsView.tsx:713
  'Select all visible rules': 'Select all visible rules',
  // source: apps/web/src/components/detections/DetectionsView.tsx:720
  'All {count} visible rule selected': 'All {count} visible rule selected',
  // Plural twin.
  // source: apps/web/src/components/detections/DetectionsView.tsx:721
  'All {count} visible rules selected': 'All {count} visible rules selected',
  // source: apps/web/src/components/detections/DetectionsView.tsx:723
  'Select all {count} visible rule': 'Select all {count} visible rule',
  // Plural twin.
  // source: apps/web/src/components/detections/DetectionsView.tsx:724
  'Select all {count} visible rules': 'Select all {count} visible rules',
  // source: apps/web/src/components/detections/DetectionsView.tsx:743
  'Rule library pages': 'Rule library pages',
  // source: apps/web/src/components/detections/DetectionsView.tsx:751
  'Previous': 'Previous',
  // source: apps/web/src/components/detections/DetectionsView.tsx:754
  'Page {page} of {count}': 'Page {page} of {count}',
  // source: apps/web/src/components/detections/DetectionsView.tsx:767
  'Next': 'Next',
  // Same Chinese as the `Could not …` twin (§1.3: two keys, one wording).
  // source: apps/web/src/components/detections/DetectionsView.tsx:777
  "Couldn't load detection rules": "Couldn't load detection rules",
  // source: apps/web/src/components/detections/DetectionsView.tsx:780
  "The detection service didn't respond. Nothing is shown in its place.":
    "The detection service didn't respond. Nothing is shown in its place.",
  // The aria-label of a card's checkbox; {name} is the rule's own name, i.e. data (§6.1).
  // source: apps/web/src/components/detections/DetectionsView.tsx:829
  'Select rule {name}': 'Select rule {name}',
  // The display name of the `aisoc-match` language, which is the compiled engine spec rather than a language (§6.3 keeps the real language names).
  // source: apps/web/src/components/detections/DetectionsView.tsx:859
  'Engine': 'Engine',
  // source: apps/web/src/components/detections/DetectionsView.tsx:873
  'Loaded and evaluated by the detection engine. Disabling it here stops the engine firing it for this tenant.':
    'Loaded and evaluated by the detection engine. Disabling it here stops the engine firing it for this tenant.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:878
  'Built-in': 'Built-in',
  // The title on the suppressed-count line; exception=例外 (§3.2 规则例外).
  // source: apps/web/src/components/detections/DetectionsView.tsx:924
  'Live rule matches suppressed by currently saved exceptions':
    'Live rule matches suppressed by currently saved exceptions',
  // source: apps/web/src/components/detections/DetectionsView.tsx:926
  '{count} suppressed by exceptions': '{count} suppressed by exceptions',
  // Unit word after the count, which keeps its monospaced <span>: 「42 次命中」.
  // source: apps/web/src/components/detections/DetectionsView.tsx:936
  'hits': 'hits',
  // {when} is date-fns' relative phrase, which is not catalogued here (§1.2.3).
  // source: apps/web/src/components/detections/DetectionsView.tsx:941
  'last fired {when}': 'last fired {when}',
  // source: apps/web/src/components/detections/DetectionsView.tsx:948
  'hits not counted here': 'hits not counted here',
  // source: apps/web/src/components/detections/DetectionsView.tsx:950
  'no recent hits': 'no recent hits',
  // source: apps/web/src/components/detections/DetectionsView.tsx:973
  'Disable rule': 'Disable rule',
  // source: apps/web/src/components/detections/DetectionsView.tsx:973
  'Enable rule': 'Enable rule',
  // source: apps/web/src/components/detections/RuleEditor.tsx:235
  "Couldn't load this detection rule": "Couldn't load this detection rule",
  // source: apps/web/src/components/detections/RuleEditor.tsx:236
  'The detection service is unreachable or the rule no longer exists.':
    'The detection service is unreachable or the rule no longer exists.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:245
  'Back to rules': 'Back to rules',
  // The English keeps its literal `event(s)`; the Chinese does not need the bracket.
  // source: apps/web/src/components/detections/RuleEditor.tsx:290
  'Match — {count} event(s)': 'Match — {count} event(s)',
  // source: apps/web/src/components/detections/RuleEditor.tsx:292
  'No match against the sample': 'No match against the sample',
  // source: apps/web/src/components/detections/RuleEditor.tsx:300
  'Demo evaluator: matched {count} event(s) (offline mode)': 'Demo evaluator: matched {count} event(s) (offline mode)',
  // source: apps/web/src/components/detections/RuleEditor.tsx:305
  'Demo evaluator: no match (offline mode)': 'Demo evaluator: no match (offline mode)',
  // source: apps/web/src/components/detections/RuleEditor.tsx:314
  'Save the rule first to backtest it over historical data':
    'Save the rule first to backtest it over historical data',
  // source: apps/web/src/components/detections/RuleEditor.tsx:330
  'Backtest: would fire on {count} of {total} event(s)': 'Backtest: would fire on {count} of {total} event(s)',
  // source: apps/web/src/components/detections/RuleEditor.tsx:337
  'Backtest failed': 'Backtest failed',
  // source: apps/web/src/components/detections/RuleEditor.tsx:352
  'Rule name is required': 'Rule name is required',
  // source: apps/web/src/components/detections/RuleEditor.tsx:356
  'Rule body is empty': 'Rule body is empty',
  // source: apps/web/src/components/detections/RuleEditor.tsx:377
  'Rule created': 'Rule created',
  // source: apps/web/src/components/detections/RuleEditor.tsx:381
  'Rule saved': 'Rule saved',
  // source: apps/web/src/components/detections/RuleEditor.tsx:392
  'Backend unavailable — your changes were not persisted.':
    'Backend unavailable — your changes were not persisted.',
  // A browser `confirm()` prompt, so it is a sentence rather than a button label.
  // source: apps/web/src/components/detections/RuleEditor.tsx:401
  'Delete this rule? This cannot be undone.': 'Delete this rule? This cannot be undone.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:404
  'Rule deleted': 'Rule deleted',
  // source: apps/web/src/components/detections/RuleEditor.tsx:408
  'Could not delete rule': 'Could not delete rule',
  // source: apps/web/src/components/detections/RuleEditor.tsx:420
  'Rule name is required to propose a change': 'Rule name is required to propose a change',
  // source: apps/web/src/components/detections/RuleEditor.tsx:492
  'Proposal passed eval — ready for review': 'Proposal passed eval — ready for review',
  // source: apps/web/src/components/detections/RuleEditor.tsx:495
  'Proposal failed eval — MITRE accuracy regression vs. active baseline':
    'Proposal failed eval — MITRE accuracy regression vs. active baseline',
  // source: apps/web/src/components/detections/RuleEditor.tsx:501
  'Proposal queued. The benchmark result could not be recorded.':
    'Proposal queued. The benchmark result could not be recorded.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:507
  'Could not create proposal: {detail}': 'Could not create proposal: {detail}',
  // source: apps/web/src/components/detections/RuleEditor.tsx:508
  'Could not create proposal': 'Could not create proposal',
  // Arrow kept as written (§6.10).
  // source: apps/web/src/components/detections/RuleEditor.tsx:528
  '← Detection rules': '← Detection rules',
  // source: apps/web/src/components/detections/RuleEditor.tsx:532
  'Editing…': 'Editing…',
  // One of the four states of the propose button; each is its own key, as the English is four strings.
  // source: apps/web/src/components/detections/RuleEditor.tsx:555
  'Creating proposal…': 'Creating proposal…',
  // source: apps/web/src/components/detections/RuleEditor.tsx:556
  'Running eval harness…': 'Running eval harness…',
  // source: apps/web/src/components/detections/RuleEditor.tsx:557
  'Attaching verdict…': 'Attaching verdict…',
  // The button; its tooltip is the longer `Queue a proposal …` (§3.2).
  // source: apps/web/src/components/detections/RuleEditor.tsx:559
  'Propose for review': 'Propose for review',
  // source: apps/web/src/components/detections/RuleEditor.tsx:570
  'Create rule': 'Create rule',
  // The editor's save button. Official `common.save` also reads 「保存」; this is a separate, fork-private key.
  // source: apps/web/src/components/detections/RuleEditor.tsx:570
  'Save': 'Save',
  // source: apps/web/src/components/detections/RuleEditor.tsx:602
  'Eval passed — proposal ready for review': 'Eval passed — proposal ready for review',
  // source: apps/web/src/components/detections/RuleEditor.tsx:603
  'Eval failed — MITRE accuracy regression': 'Eval failed — MITRE accuracy regression',
  // source: apps/web/src/components/detections/RuleEditor.tsx:609
  'View in proposal queue →': 'View in proposal queue →',
  // MITRE stays written as-is (§6.2); candidate=候选 keeps the comparison readable.
  // source: apps/web/src/components/detections/RuleEditor.tsx:618
  'Candidate MITRE': 'Candidate MITRE',
  // source: apps/web/src/components/detections/RuleEditor.tsx:626
  'Baseline MITRE': 'Baseline MITRE',
  // The threshold tile in the verdict card.
  // source: apps/web/src/components/detections/RuleEditor.tsx:643
  'Gate': 'Gate',
  // Seconds the eval took; 「运行时长」 would read as uptime.
  // source: apps/web/src/components/detections/RuleEditor.tsx:651
  'Runtime': 'Runtime',
  // GitHub is a product name (§6.8); the noun 「链接」 makes the Chinese read as a label.
  // source: apps/web/src/components/detections/RuleEditor.tsx:664
  'GitHub PR': 'GitHub PR',
  // The copilot rail's eyebrow. AiSOC is the product name (§6.8).
  // source: apps/web/src/components/detections/RuleEditor.tsx:703
  'Ask AiSOC about this rule': 'Ask AiSOC about this rule',
  // source: apps/web/src/components/detections/RuleEditor.tsx:737
  'Hide no-code builder': 'Hide no-code builder',
  // source: apps/web/src/components/detections/RuleEditor.tsx:737
  'No-code builder': 'No-code builder',
  // source: apps/web/src/components/detections/RuleEditor.tsx:747
  'Sigma generated — review, test, and propose it below':
    'Sigma generated — review, test, and propose it below',
  // source: apps/web/src/components/detections/RuleEditor.tsx:756
  'Built-in rule': 'Built-in rule',
  // The component wrote `rule&rsquo;s`; the entity is decoded once to ’ before it becomes a key (§6.5).
  // source: apps/web/src/components/detections/RuleEditor.tsx:764
  'The detection engine loads this rule’s logic from the compiled corpus, so the body below is read-only — an edit here would be stored and never run. Disabling it, or changing its severity, applies to this tenant and reaches the engine on its next overlay reload. Review proposals are available for custom rules.':
    'The detection engine loads this rule’s logic from the compiled corpus, so the body below is read-only — an edit here would be stored and never run. Disabling it, or changing its severity, applies to this tenant and reaches the engine on its next overlay reload. Review proposals are available for custom rules.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:780
  'detection logic': 'detection logic',
  // A suffix appended to the line above, leading space included in the English; Chinese needs no space before a full-width bracket.
  // source: apps/web/src/components/detections/RuleEditor.tsx:781
  ' (read-only)': ' (read-only)',
  // source: apps/web/src/components/detections/RuleEditor.tsx:783
  '{count} lines': '{count} lines',
  // source: apps/web/src/components/detections/RuleEditor.tsx:818
  'Test against a sample event': 'Test against a sample event',
  // source: apps/web/src/components/detections/RuleEditor.tsx:821
  'Paste a JSON event and evaluate this rule before going live.':
    'Paste a JSON event and evaluate this rule before going live.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:832
  'Evaluating…': 'Evaluating…',
  // source: apps/web/src/components/detections/RuleEditor.tsx:832
  'Run test': 'Run test',
  // source: apps/web/src/components/detections/RuleEditor.tsx:857
  'Sample event (JSON)': 'Sample event (JSON)',
  // source: apps/web/src/components/detections/RuleEditor.tsx:857
  'Result': 'Result',
  // `&ldquo;`/`&rdquo;` decoded once to the full-width quotes §1.2.7 asks for; the button name matches the `Run test` entry.
  // source: apps/web/src/components/detections/RuleEditor.tsx:862
  'Click “Run test” to evaluate the rule.': 'Click “Run test” to evaluate the rule.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:869
  'Matched {count} events': 'Matched {count} events',
  // Singular twin.
  // source: apps/web/src/components/detections/RuleEditor.tsx:870
  'Matched {count} event': 'Matched {count} event',
  // source: apps/web/src/components/detections/RuleEditor.tsx:879
  'No match — rule did not fire on this sample.': 'No match — rule did not fire on this sample.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:887
  'Backtest over history': 'Backtest over history',
  // The label before the day-count input; 「天」 alone would read as a unit without a number.
  // source: apps/web/src/components/detections/RuleEditor.tsx:890
  'days': 'days',
  // source: apps/web/src/components/detections/RuleEditor.tsx:912
  'Running…': 'Running…',
  // source: apps/web/src/components/detections/RuleEditor.tsx:912
  'Run backtest': 'Run backtest',
  // source: apps/web/src/components/detections/RuleEditor.tsx:919
  'Save the rule to backtest it against real historical events.':
    'Save the rule to backtest it against real historical events.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:923
  'Run a backtest to see how many past events this rule would have fired on.':
    'Run a backtest to see how many past events this rule would have fired on.',
  // Split around the emphasised count, which keeps its own <span>: 「会有 12 条命中…」.
  // source: apps/web/src/components/detections/RuleEditor.tsx:931
  'Would fire on': 'Would fire on',
  // Second half of the sentence above; `d` is spelled out as 「天」 because Chinese has no day abbreviation in this position.
  // source: apps/web/src/components/detections/RuleEditor.tsx:936
  'of {total} event ({rate}% hit-rate) over the last {days}d.':
    'of {total} event ({rate}% hit-rate) over the last {days}d.',
  // Plural twin.
  // source: apps/web/src/components/detections/RuleEditor.tsx:941
  'of {total} events ({rate}% hit-rate) over the last {days}d.':
    'of {total} events ({rate}% hit-rate) over the last {days}d.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:974
  'What does this rule catch? Why does it matter? Link to threat intel if useful.':
    'What does this rule catch? Why does it matter? Link to threat intel if useful.',
  // Official `alerts.severity`=「严重级别」.
  // source: apps/web/src/components/detections/RuleEditor.tsx:979
  'Severity': 'Severity',
  // §5 P-12 定版：fixtures=样例事件，与 `Test against a sample event` 同词根。
  // source: apps/web/src/components/detections/RuleEditor.tsx:1001
  'Fixtures': 'Fixtures',
  // source: apps/web/src/components/detections/RuleEditor.tsx:1002
  'Events this rule must fire on and must stay silent on. Needed before it can be enabled; every edit is checked against them.':
    'Events this rule must fire on and must stay silent on. Needed before it can be enabled; every edit is checked against them.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:1022
  'Enabled — running live': 'Enabled — running live',
  // source: apps/web/src/components/detections/RuleEditor.tsx:1022
  'Disabled — not running': 'Disabled — not running',
  // The technique id is an example value and stays as typed (§6.2).
  // source: apps/web/src/components/detections/RuleEditor.tsx:1042
  'Tag the techniques (e.g. T1059.001) this rule covers.':
    'Tag the techniques (e.g. T1059.001) this rule covers.',
  // source: apps/web/src/components/detections/RuleEditor.tsx:1057
  'Tags': 'Tags',
  // Paired with `Created`=创建时间 (B1a).
  // source: apps/web/src/components/detections/RuleEditor.tsx:1080
  'Updated': 'Updated',
  // Unit phrase after the monospaced count: 「42 次累计命中」.
  // source: apps/web/src/components/detections/RuleEditor.tsx:1090
  'total hits': 'total hits',
  // Official `severity.critical` (§3.4). `SEVERITY_LABEL` spells the enum for display; the `capitalize`/`uppercase` classes made the English read identically from the lowercase value.
  // source: apps/web/src/components/detections/DetectionsView.tsx:141
  'Critical': 'Critical',
  // Official `severity.high`.
  // source: apps/web/src/components/detections/DetectionsView.tsx:142
  'High': 'High',
  // Official `severity.medium`.
  // source: apps/web/src/components/detections/DetectionsView.tsx:143
  'Medium': 'Medium',
  // Official `severity.low`.
  // source: apps/web/src/components/detections/DetectionsView.tsx:144
  'Low': 'Low',
  // Official `severity.info`; the card badge can carry it even though the picker offers four levels.
  // source: apps/web/src/components/detections/DetectionsView.tsx:145
  'Info': 'Info',

  // ─── B2b: detection catalog & coverage views ────────────────────────────────
  //
  // The remaining eight views under `components/detections/`, wired whole: the
  // community catalog, the MITRE coverage matrix, the rule heatmap, the tuning
  // workbench, the proposal queue, the AI-threat coverage page, the
  // threat-informed gaps page and the confidence panel.
  //
  // Shapes worth naming before the entries:
  //
  // * **Sentences split around inline markup.** Two of them hold a `<code>` node
  //   mid-sentence — the `marketplace/index.json` path and `run_evals.py` — so
  //   each registers as its fragments, split at the element, exactly as B2a split
  //   around the CLI check. The paths themselves stay untranslated (§6.5/§6.6).
  // * **Plural twins.** `{count} technique`/`techniques`, `{count} gap`/`gaps`,
  //   `{count} rule`/`rules`, `{count} connected source`/`sources` and
  //   `{id} — {count} rule`/`rules` are separate keys because they are separate
  //   strings; Chinese does not inflect, so each pair shares one translation.
  // * **Wire enums spelled for display.** The level, tier, proposal-status and
  //   severity maps turn the API's lowercase values into the words the console
  //   already rendered (`informational` → `Informational`), and the word is then
  //   an ordinary sentence key — the shape B2a's `SEVERITY_LABEL` established.
  // * **Entities decoded once.** `ATT&amp;CK` and `Couldn&apos;t` reached the
  //   catalogue as `ATT&CK` and `Couldn't` (§6.5).
  // * **One context entry, no new one.** The catalog's `Name` sort option is a
  //   name, not a person's name, so it reads `t2('Name', undefined, 'object')`
  //   and reuses the entry B1c created; GLOSSARY §4.1 gained the position.
  //
  // The four sentences B2a found and deferred are registered at the end of this
  // group, under their own comment.

  // ── DetectionCatalog.tsx ──────────────────────────────────────────────
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:130
  'No content available': 'No content available',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:132
  'Failed to load rule content.': 'Failed to load rule content.',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:153
  'No description provided.': 'No description provided.',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:175
  'No ratings': 'No ratings',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:178
  '{count} installs': '{count} installs',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:198
  'by {name}': 'by {name}',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:209
  '✓ Installed': '✓ Installed',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:209
  'Install Rule': 'Install Rule',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:276
  'Could not load the detection catalog.': 'Could not load the detection catalog.',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:313
  'Browse and install community Sigma detection rules for your SOC.': 'Browse and install community Sigma detection rules for your SOC.',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:317
  '{count} rules': '{count} rules',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:329
  //   also: apps/web/src/components/detections/RuleTuningView.tsx:483
  'Search rules…': 'Search rules…',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:345
  'All Products': 'All Products',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:356
  'All Levels': 'All Levels',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:374
  'Popular': 'Popular',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:374
  'Top Rated': 'Top Rated',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:383
  'Loading detection catalog…': 'Loading detection catalog…',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:401
  'No detection rules found.': 'No detection rules found.',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:403
  'Publish rules with': 'Publish rules with',
  // ── CoverageView.tsx ──────────────────────────────────────────────
  // source: apps/web/src/components/detections/CoverageView.tsx:81
  //   also: apps/web/src/components/detections/AiThreatCoverageView.tsx:116
  'Loading coverage…': 'Loading coverage…',
  // source: apps/web/src/components/detections/CoverageView.tsx:88
  'MITRE ATT&CK coverage': 'MITRE ATT&CK coverage',
  // Split around the inline <code> path (§6.6): the path stays untranslated.
  // source: apps/web/src/components/detections/CoverageView.tsx:90
  'Could not load': 'Could not load',
  // Second fragment of the same sentence; the trailing space the JSX kept is now an explicit `{' '}`.
  // source: apps/web/src/components/detections/CoverageView.tsx:92
  '. Run': '. Run',
  // Third fragment of the same sentence.
  // source: apps/web/src/components/detections/CoverageView.tsx:96
  'to generate it.': 'to generate it.',
  // Split around the inline <code> path (§6.6).
  // source: apps/web/src/components/detections/CoverageView.tsx:109
  'Live coverage matrix derived from': 'Live coverage matrix derived from',
  // source: apps/web/src/components/detections/CoverageView.tsx:111
  '. Counts reflect detection rules and playbooks with at least one mapped MITRE technique. Sub-techniques inherit their parent tactic.': '. Counts reflect detection rules and playbooks with at least one mapped MITRE technique. Sub-techniques inherit their parent tactic.',
  // source: apps/web/src/components/detections/CoverageView.tsx:117
  'AI threat coverage: MITRE ATLAS and the OWASP Top 10 for LLM Applications': 'AI threat coverage: MITRE ATLAS and the OWASP Top 10 for LLM Applications',
  // source: apps/web/src/components/detections/CoverageView.tsx:168
  'Techniques tagged': 'Techniques tagged',
  // source: apps/web/src/components/detections/CoverageView.tsx:170
  'on executable rules, across all tiers': 'on executable rules, across all tiers',
  // source: apps/web/src/components/detections/CoverageView.tsx:171
  'on executable rules in {tier} tier ({count} shown)': 'on executable rules in {tier} tier ({count} shown)',
  // source: apps/web/src/components/detections/CoverageView.tsx:42
  'Native': 'Native',
  // source: apps/web/src/components/detections/CoverageView.tsx:42
  'Imported': 'Imported',
  // source: apps/web/src/components/detections/CoverageView.tsx:42
  'Community': 'Community',
  // source: apps/web/src/components/detections/CoverageView.tsx:181
  'Executable rules': 'Executable rules',
  // source: apps/web/src/components/detections/CoverageView.tsx:182
  'loaded by the engine, of {count} on disk': 'loaded by the engine, of {count} on disk',
  // source: apps/web/src/components/detections/CoverageView.tsx:185
  'Rules with MITRE': 'Rules with MITRE',
  // source: apps/web/src/components/detections/CoverageView.tsx:186
  'across the whole library, not only what runs': 'across the whole library, not only what runs',
  // source: apps/web/src/components/detections/CoverageView.tsx:190
  'Detection rules on disk': 'Detection rules on disk',
  // source: apps/web/src/components/detections/CoverageView.tsx:210
  'Not loaded': 'Not loaded',
  // source: apps/web/src/components/detections/CoverageView.tsx:211
  'on disk for provenance and coverage mapping; no evaluator here, so they never fire': 'on disk for provenance and coverage mapping; no evaluator here, so they never fire',
  // source: apps/web/src/components/detections/CoverageView.tsx:254
  'All tiers': 'All tiers',
  // source: apps/web/src/components/detections/CoverageView.tsx:255
  'Native (stable)': 'Native (stable)',
  // source: apps/web/src/components/detections/CoverageView.tsx:286
  'Heatmap intensity = number of rules covering the technique:': 'Heatmap intensity = number of rules covering the technique:',
  // source: apps/web/src/components/detections/CoverageView.tsx:289
  '1 rule': '1 rule',
  // source: apps/web/src/components/detections/CoverageView.tsx:314
  'No techniques covered for this tier yet.': 'No techniques covered for this tier yet.',
  // source: apps/web/src/components/detections/CoverageView.tsx:345
  '{count} technique': '{count} technique',
  // source: apps/web/src/components/detections/CoverageView.tsx:345
  '{count} techniques': '{count} techniques',
  // source: apps/web/src/components/detections/CoverageView.tsx:372
  '{id} — {count} rule': '{id} — {count} rule',
  // source: apps/web/src/components/detections/CoverageView.tsx:372
  '{id} — {count} rules': '{id} — {count} rules',
  // ── MitreRuleHeatmap.tsx ──────────────────────────────────────────────
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:98
  "Couldn't load detection coverage": "Couldn't load detection coverage",
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:99
  "The detection service didn't respond. Try reloading once it's back.": "The detection service didn't respond. Try reloading once it's back.",
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:109
  'No MITRE-mapped rules yet': 'No MITRE-mapped rules yet',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:110
  "Once your detection rules carry MITRE ATT&CK tactic and technique tags, they'll appear here grouped by kill-chain phase.": "Once your detection rules carry MITRE ATT&CK tactic and technique tags, they'll appear here grouped by kill-chain phase.",
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:124
  'Total rules': 'Total rules',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:129
  'Enabled rules': 'Enabled rules',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:134
  'Techniques covered': 'Techniques covered',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:140
  'Disabled rules': 'Disabled rules',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:268
  'Unmapped': 'Unmapped',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:177
  '{active} enabled / {total} total': '{active} enabled / {total} total',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:182
  '{count} disabled': '{count} disabled',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:198
  'No rules': 'No rules',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:210
  'Active rules:': 'Active rules:',
  // source: apps/web/src/components/detections/MitreRuleHeatmap.tsx:221
  'tuning gap (rules disabled)': 'tuning gap (rules disabled)',
  // ── RuleTuningView.tsx ──────────────────────────────────────────────
  // source: apps/web/src/components/detections/RuleTuningView.tsx:25
  'All suggestions': 'All suggestions',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:27
  'Add suppression': 'Add suppression',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:28
  'Raise threshold': 'Raise threshold',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:29
  'Tune confidence': 'Tune confidence',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:30
  'Review stale': 'Review stale',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:31
  'Healthy': 'Healthy',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:161
  'Acknowledged "{name}"': 'Acknowledged "{name}"',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:162
  'Applied "{action}" to "{name}"': 'Applied "{action}" to "{name}"',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:169
  'Action failed': 'Action failed',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:183
  'Dismissed "{name}" from the workbench': 'Dismissed "{name}" from the workbench',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:186
  'Dismiss failed': 'Dismiss failed',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:203
  'Auto-tune enabled on "{name}"': 'Auto-tune enabled on "{name}"',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:204
  'Auto-tune disabled on "{name}"': 'Auto-tune disabled on "{name}"',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:208
  'Toggle failed': 'Toggle failed',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:241
  'Detection Tuning': 'Detection Tuning',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:243
  'Live tuning workbench for noisy or under-performing detection rules. Suggestions are scored from real false-positive rates, hit volume, and confidence — no more static dashboards.': 'Live tuning workbench for noisy or under-performing detection rules. Suggestions are scored from real false-positive rates, hit volume, and confidence — no more static dashboards.',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:252
  'Refreshing…': 'Refreshing…',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:255
  'Updated {when}': 'Updated {when}',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:306
  "Couldn't load tuning suggestions": "Couldn't load tuning suggestions",
  // source: apps/web/src/components/detections/RuleTuningView.tsx:307
  "The detection tuning service didn't respond. Try again or check the service status.": "The detection tuning service didn't respond. Try again or check the service status.",
  // source: apps/web/src/components/detections/RuleTuningView.tsx:321
  'No tuning suggestions right now': 'No tuning suggestions right now',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:325
  'Try clearing filters or widening the search.': 'Try clearing filters or widening the search.',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:326
  'All enabled rules are within healthy false-positive bounds. We will surface tuning suggestions automatically as the picture changes.': 'All enabled rules are within healthy false-positive bounds. We will surface tuning suggestions automatically as the picture changes.',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:394
  'Total Rules': 'Total Rules',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:399
  'Avg FP Rate': 'Avg FP Rate',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:421
  'Auto-Tuned': 'Auto-Tuned',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:396
  '{count} actionable': '{count} actionable',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:401
  '{count} noisy rules': '{count} noisy rules',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:414
  '{percent}% of population': '{percent}% of population',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:423
  'rules opted in': 'rules opted in',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:484
  'Search rules': 'Search rules',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:489
  'Filter by suggestion': 'Filter by suggestion',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:505
  'Filter by severity': 'Filter by severity',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:527
  'Enabled only': 'Enabled only',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:537
  'Include dismissed': 'Include dismissed',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:577
  'Rule': 'Rule',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:578
  'Suggestion': 'Suggestion',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:579
  'FP Rate': 'FP Rate',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:580
  'Hits': 'Hits',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:582
  'Auto-Tune': 'Auto-Tune',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:653
  'Dismissed': 'Dismissed',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:665
  ' • last hit {when}': ' • last hit {when}',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:668
  ' • never fired': ' • never fired',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:699
  'of {count} decided': 'of {count} decided',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:718
  'Toggle auto-tune for {name}': 'Toggle auto-tune for {name}',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:743
  'Rule is already disabled': 'Rule is already disabled',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:747
  'Applying…': 'Applying…',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:756
  'Acknowledging…': 'Acknowledging…',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:756
  'Acknowledge': 'Acknowledge',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:765
  'Dismissing…': 'Dismissing…',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:807
  'Page {page} of {total} • {count} rules': 'Page {page} of {total} • {count} rules',
  // ── DetectionProposalsView.tsx ──────────────────────────────────────────────
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:29
  'Proposed': 'Proposed',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:30
  'In review': 'In review',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:32
  'Eval passed': 'Eval passed',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:35
  'Eval failed': 'Eval failed',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:36
  'Approved': 'Approved',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:37
  'Rejected': 'Rejected',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:38
  'Promoted': 'Promoted',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:60
  'Proposal metrics unavailable ({reason}).': 'Proposal metrics unavailable ({reason}).',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:86
  'Acceptance': 'Acceptance',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:96
  'Decision latency': 'Decision latency',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:106
  'Backtest noise': 'Backtest noise',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:115
  'Gap → proposal': 'Gap → proposal',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:90
  '{accepted} accepted / {decided} decided': '{accepted} accepted / {decided} decided',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:97
  '{hours}h median': '{hours}h median',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:100
  'p90 {p90}h over {decided} decided': 'p90 {p90}h over {decided} decided',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:110
  'median would-fire rate · max {max} · {count} backtested': 'median would-fire rate · max {max} · {count} backtested',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:133
  'Coverage gaps unavailable ({reason}).': 'Coverage gaps unavailable ({reason}).',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:148
  'Where your connected sources lack rules': 'Where your connected sources lack rules',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:151
  '{count} gap': '{count} gap',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:151
  '{count} gaps': '{count} gaps',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:154
  ' ranked over ': ' ranked over ',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:155
  '{count} connected source': '{count} connected source',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:155
  '{count} connected sources': '{count} connected sources',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:182
  'Open the rule editor. This gap: {product} / {family}.': 'Open the rule editor. This gap: {product} / {family}.',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:187
  'Open rule editor': 'Open rule editor',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:226
  'This proposal carries no positive fixtures, so there is nothing to prove it fires on. Add one before approving.': 'This proposal carries no positive fixtures, so there is nothing to prove it fires on. Add one before approving.',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:241
  'The candidate rule did not pass its own fixtures: it must fire on every positive and stay silent on every negative.': 'The candidate rule did not pass its own fixtures: it must fire on every positive and stay silent on every negative.',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:265
  'Could not approve proposal': 'Could not approve proposal',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:265
  'Could not reject proposal': 'Could not reject proposal',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:278
  'Promoted to active rule —': 'Promoted to active rule —',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:285
  'Open PR': 'Open PR',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:290
  'Promoted to active rule': 'Promoted to active rule',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:295
  'Promote blocked — check eval gate': 'Promote blocked — check eval gate',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:307
  'Detection-as-code lifecycle. Every proposal is graded by': 'Detection-as-code lifecycle. Every proposal is graded by',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:311
  'and a ≥ 1pp MITRE accuracy regression vs. the active baseline blocks promotion to a live rule.': 'and a ≥ 1pp MITRE accuracy regression vs. the active baseline blocks promotion to a live rule.',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:321
  '← Active rules': '← Active rules',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:357
  "Couldn't load proposals": "Couldn't load proposals",
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:358
  "The detection-as-code service didn't respond.": "The detection-as-code service didn't respond.",
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:364
  'No proposals yet': 'No proposals yet',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:365
  'Proposals appear here as soon as someone POSTs to /api/v1/detection-proposals or imports a detection from the catalog with the eval gate enabled.': 'Proposals appear here as soon as someone POSTs to /api/v1/detection-proposals or imports a detection from the catalog with the eval gate enabled.',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:426
  'Regression': 'Regression',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:450
  'PASS': 'PASS',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:450
  'FAIL': 'FAIL',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:463
  'Approve': 'Approve',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:469
  'Reject': 'Reject',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:478
  'Promote → Active': 'Promote → Active',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:500
  'View PR': 'View PR',
  // ── AiThreatCoverageView.tsx ──────────────────────────────────────────────
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:10
  'Covered': 'Covered',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:11
  'Through ATT&CK only': 'Through ATT&CK only',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:12
  'Gap': 'Gap',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:26
  '{covered} of {total} covered by a loaded rule': '{covered} of {total} covered by a loaded rule',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:31
  ', {count} only through the ATT&CK technique ATLAS adapts': ', {count} only through the ATT&CK technique ATLAS adapts',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:35
  ', {count} with no rule.': ', {count} with no rule.',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:62
  '{count} rule for ATT&CK {id}; none written for AI systems.': '{count} rule for ATT&CK {id}; none written for AI systems.',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:62
  '{count} rules for ATT&CK {id}; none written for AI systems.': '{count} rules for ATT&CK {id}; none written for AI systems.',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:72
  'Not loaded: {names}': 'Not loaded: {names}',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:108
  'AI threat coverage': 'AI threat coverage',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:110
  'Which AI-specific threats the rules AiSOC loads detect. A technique counts as covered only by a loaded rule tagged for it. Coverage that comes only from a generic ATT&CK rule is shown separately.': 'Which AI-specific threats the rules AiSOC loads detect. A technique counts as covered only by a loaded rule tagged for it. Coverage that comes only from a generic ATT&CK rule is shown separately.',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:119
  'Coverage could not be loaded: {reason}': 'Coverage could not be loaded: {reason}',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:128
  'Framework': 'Framework',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:147
  'Not directly covered only': 'Not directly covered only',
  // source: apps/web/src/components/detections/AiThreatCoverageView.tsx:154
  'source': 'source',
  // ── ThreatInformedView.tsx ──────────────────────────────────────────────
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:67
  'Could not save the profile.': 'Could not save the profile.',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:79
  'Threat-informed coverage gaps': 'Threat-informed coverage gaps',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:81
  'The ATT&CK techniques used by threat groups that target your sectors and countries, with no executable detection rule. Groups and their techniques come from MITRE ATT&CK; the sectors and countries they target come from the MISP galaxy. Both are pinned.': 'The ATT&CK techniques used by threat groups that target your sectors and countries, with no executable detection rule. Groups and their techniques come from MITRE ATT&CK; the sectors and countries they target come from the MISP galaxy. Both are pinned.',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:87
  'Threat profile': 'Threat profile',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:89
  'Your threat profile': 'Your threat profile',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:100
  "Couldn't load the threat profile.": "Couldn't load the threat profile.",
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:105
  'Sectors you operate in': 'Sectors you operate in',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:125
  'Countries you operate in': 'Countries you operate in',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:134
  'Remove {name}': 'Remove {name}',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:143
  'Add a country': 'Add a country',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:166
  'Only countries some profiled group is recorded targeting can be chosen.': 'Only countries some profiled group is recorded targeting can be chosen.',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:176
  'Save profile': 'Save profile',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:192
  'No sector': 'No sector',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:193
  'No country': 'No country',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:199
  'Ranking…': 'Ranking…',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:202
  "Couldn't load the ranking.": "Couldn't load the ranking.",
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:208
  'Summary': 'Summary',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:210
  'Relevant groups': 'Relevant groups',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:211
  'Techniques they use': 'Techniques they use',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:212
  'With an executable rule': 'With an executable rule',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:213
  'Weighted coverage': 'Weighted coverage',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:222
  '{count} of {total} groups have no recorded sector or country and are not ranked for anyone.': '{count} of {total} groups have no recorded sector or country and are not ranked for anyone.',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:229
  'Ranked techniques': 'Ranked techniques',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:233
  'All techniques, gaps first': 'All techniques, gaps first',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:234
  'Gaps ({count})': 'Gaps ({count})',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:238
  'Show covered techniques too': 'Show covered techniques too',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:243
  'Every technique these groups are recorded using has at least one executable rule.': 'Every technique these groups are recorded using has at least one executable rule.',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:250
  'Technique': 'Technique',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:251
  'Score': 'Score',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:253
  'Groups using it': 'Groups using it',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:266
  'none': 'none',
  // source: apps/web/src/components/detections/ThreatInformedView.tsx:270
  ' and {count} more': ' and {count} more',
  // ── ConfidenceTrends.tsx ──────────────────────────────────────────────
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:117
  "Couldn't load confidence trends": "Couldn't load confidence trends",
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:133
  'No rule has been scored yet': 'No rule has been scored yet',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:133
  'No rules yet': 'No rules yet',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:136
  "{count} rules are loaded by the detection engine and none carries a confidence score — the compiled corpus records a rule's logic, severity and ATT&CK mapping and nothing operational. Set a confidence on a rule, or author your own, and it appears here.": "{count} rules are loaded by the detection engine and none carries a confidence score — the compiled corpus records a rule's logic, severity and ATT&CK mapping and nothing operational. Set a confidence on a rule, or author your own, and it appears here.",
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:140
  'Once you author or import a few detection rules, this view tracks how confident the library is per MITRE tactic and surfaces the weakest rules to tune first.': 'Once you author or import a few detection rules, this view tracks how confident the library is per MITRE tactic and surfaces the weakest rules to tune first.',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:156
  'Avg confidence': 'Avg confidence',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:159
  'Active {value}/100': 'Active {value}/100',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:162
  'Median': 'Median',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:170
  'Active rules': 'Active rules',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:176
  'Below trust gate': 'Below trust gate',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:179
  '< 60/100 confidence': '< 60/100 confidence',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:185
  'Confidence distribution': 'Confidence distribution',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:193
  'Active rules shown stacked on enabled rules': 'Active rules shown stacked on enabled rules',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:197
  'Where the rule library sits today on the 0–100 confidence scale. Bars fill more darkly with their': 'Where the rule library sits today on the 0–100 confidence scale. Bars fill more darkly with their',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:199
  'share so a tall but pale bar means many disabled rules in that band.': 'share so a tall but pale bar means many disabled rules in that band.',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:214
  'Average confidence by MITRE tactic': 'Average confidence by MITRE tactic',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:219
  'Confidence by MITRE tactic': 'Confidence by MITRE tactic',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:222
  'Lower bars = tuning priority': 'Lower bars = tuning priority',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:226
  'Each row averages the confidence of every rule whose primary MITRE tactic falls in that column. Faded portion of each bar shows the gap between all rules and the *active* rules — wide gaps mean low-confidence rules have been disabled but never retired.': 'Each row averages the confidence of every rule whose primary MITRE tactic falls in that column. Faded portion of each bar shows the gap between all rules and the *active* rules — wide gaps mean low-confidence rules have been disabled but never retired.',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:233
  'No rules tagged with a MITRE tactic yet.': 'No rules tagged with a MITRE tactic yet.',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:246
  'Lowest confidence': 'Lowest confidence',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:247
  'Tune or retire — these rules are dragging the average down.': 'Tune or retire — these rules are dragging the average down.',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:252
  'Highest confidence': 'Highest confidence',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:253
  'High-trust rules — copy their tradecraft when you author new coverage.': 'High-trust rules — copy their tradecraft when you author new coverage.',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:376
  'No rules to show.': 'No rules to show.',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:284
  '{count} rules between {range} confidence, {active} active': '{count} rules between {range} confidence, {active} active',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:305
  '{count} active': '{count} active',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:345
  '{active}/{total} active': '{active}/{total} active',
  // source: apps/web/src/components/detections/ConfidenceTrends.tsx:431
  'FP rate': 'FP rate',

  // ── B2a leftovers, registered by this batch ─────────────────
  // source: apps/web/src/components/detections/DetectionsView.tsx:396
  ' — {count} not found': ' — {count} not found',
  // source: apps/web/src/components/detections/DetectionsView.tsx:400
  'No rules updated — {count} were not found.': 'No rules updated — {count} were not found.',
  // source: apps/web/src/components/detections/DetectionsView.tsx:408
  'Could not update rules': 'Could not update rules',
  // source: apps/web/src/components/detections/RuleEditor.tsx:553
  'Queue a proposal for evaluation and review': 'Queue a proposal for evaluation and review',

  // ── B2b tail: t2() calls the first row-scan missed, registered by this batch ─
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:361
  'Informational': 'Informational',
  // source: apps/web/src/components/detections/DetectionCatalog.tsx:311
  'Detection Catalog': 'Detection Catalog',
  // source: apps/web/src/components/detections/DetectionProposalsView.tsx:304
  'Detection proposals': 'Detection proposals',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:262
  'Refresh': 'Refresh',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:547
  'Reset filters': 'Reset filters',
  // source: apps/web/src/components/detections/RuleTuningView.tsx:581
  'Confidence': 'Confidence',

  // ─── B2c: detection ops & builder panels ───────────────────────────────────
  // ── RuleNoisePanel.tsx ────────────────────────────────────────────────────────
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:26
  'Rule noise': 'Rule noise',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:29
  'Fires and decided false-positive rate per rule over the last {windowDays} days. A rule is a suppression candidate at 90% or more false positives over at least 10 decided alerts, with no true positive.': 'Fires and decided false-positive rate per rule over the last {windowDays} days. A rule is a suppression candidate at 90% or more false positives over at least 10 decided alerts, with no true positive.',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:51
  'Could not load rule noise': 'Could not load rule noise',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:59
  'No rule raised an alert in this window.': 'No rule raised an alert in this window.',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:65
  'Fires': 'Fires',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:66
  'Decided': 'Decided',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:67
  'False positive rate': 'False positive rate',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:68
  // also: apps/web/src/components/detections/RuleNoisePanel.tsx:68
  // also: apps/web/src/components/detections/DriftInbox.tsx:283
  // also: apps/web/src/components/detections/SiemContentView.tsx:152
  'Last fired': 'Last fired',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:91
  'Suppression candidate': 'Suppression candidate',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:39
  '{fires} fires · {candidates} suppression candidate': '{fires} fires · {candidates} suppression candidate',
  // source: apps/web/src/components/detections/RuleNoisePanel.tsx:40
  '{fires} fires · {candidates} suppression candidates': '{fires} fires · {candidates} suppression candidates',

  // ── RuleExceptions.tsx ────────────────────────────────────────────────────────
  // source: apps/web/src/components/detections/RuleExceptions.tsx:52
  'Suggestions and types come from recent alerts.': 'Suggestions and types come from recent alerts.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:53
  'No recent fields found. Enter fields manually.': 'No recent fields found. Enter fields manually.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:58
  'Suggestions unavailable. Enter fields and types manually.': 'Suggestions unavailable. Enter fields and types manually.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:110
  'Enter an exception name and reason before saving.': 'Enter an exception name and reason before saving.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:112
  'Enter an exception name before saving.': 'Enter an exception name before saving.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:113
  'Enter a reason before saving.': 'Enter a reason before saving.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:121
  'Enter a distinct field and a value for every condition.': 'Enter a distinct field and a value for every condition.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:127
  'Enter a whole number within the safe integer range.': 'Enter a whole number within the safe integer range.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:130
  'Choose true or false for {field}.': 'Choose true or false for {field}.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:146
  '{matched} of {scanned} recent alerts matched.': '{matched} of {scanned} recent alerts matched.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:150
  'No alerts for this rule in the last 30 days.': 'No alerts for this rule in the last 30 days.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:164
  'Exception request failed.': 'Exception request failed.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:172
  'Rule exceptions': 'Rule exceptions',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:177
  'Exceptions': 'Exceptions',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:180
  '{count} suppressed': '{count} suppressed',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:195
  'Loading field suggestions…': 'Loading field suggestions…',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:199
  'Add exception': 'Add exception',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:204
  'Suppress this rule for this tenant when all conditions in any one exception match. Changes apply on the next engine refresh.': 'Suppress this rule for this tenant when all conditions in any one exception match. Changes apply on the next engine refresh.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:221
  '{count} live matches suppressed': '{count} live matches suppressed',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:231
  'Added by {name}': 'Added by {name}',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:233
  'Expiration: {when}': 'Expiration: {when}',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:236
  'Never expires': 'Never expires',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:242
  'Exception name (required to save)': 'Exception name (required to save)',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:247
  // also: apps/web/src/components/detections/RuleExceptions.tsx:248
  'Exception name': 'Exception name',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:255
  'Reason (required to save)': 'Reason (required to save)',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:261
  'Reason for suppressing alerts': 'Reason for suppressing alerts',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:269
  'Exact matches only.': 'Exact matches only.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:284
  'Field {index}': 'Field {index}',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:285
  'Field': 'Field',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:291
  // also: apps/web/src/components/detections/SimpleRuleBuilder.tsx:22
  'equals': 'equals',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:294
  'Type {index}': 'Type {index}',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:305
  // also: apps/web/src/components/detections/RuleExceptions.tsx:316
  'Value {index}': 'Value {index}',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:309
  'Choose…': 'Choose…',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:317
  'Value': 'Value',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:326
  'Remove condition {index}': 'Remove condition {index}',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:337
  'Multiple types observed. Choose the type in your event.': 'Multiple types observed. Choose the type in your event.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:351
  'Add condition': 'Add condition',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:354
  'Expires (local time, optional)': 'Expires (local time, optional)',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:363
  'Preview checks up to 500 recent alerts for this rule over the last 30 days.': 'Preview checks up to 500 recent alerts for this rule over the last 30 days.',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:368
  'Preview impact': 'Preview impact',
  // source: apps/web/src/components/detections/RuleExceptions.tsx:375
  'Save exception': 'Save exception',

  // ── RuleFixturesPanel.tsx ─────────────────────────────────────────────────────
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:43
  'The event must be a JSON object.': 'The event must be a JSON object.',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:57
  'Could not add the fixture.': 'Could not add the fixture.',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:70
  'Could not remove the fixture.': 'Could not remove the fixture.',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:76
  'Loading fixtures…': 'Loading fixtures…',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:80
  "Couldn't load this rule's fixtures.": "Couldn't load this rule's fixtures.",
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:94
  'Rule fixtures': 'Rule fixtures',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:97
  '{positive} true-positive · {negative} benign': '{positive} true-positive · {negative} benign',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:104
  'not measured: add a true-positive fixture': 'not measured: add a true-positive fixture',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:106
  'the saved rule passes all of them': 'the saved rule passes all of them',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:109
  'the saved rule fails: {reason}': 'the saved rule fails: {reason}',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:110
  'see below': 'see below',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:116
  'Add a benign fixture before this rule can be enabled.': 'Add a benign fixture before this rule can be enabled.',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:135
  'must fire': 'must fire',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:135
  'must not fire': 'must not fire',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:137
  'unlabelled': 'unlabelled',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:141
  'passes': 'passes',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:143
  'fired': 'fired',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:144
  'did not fire': 'did not fire',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:152
  'Remove fixture {label}': 'Remove fixture {label}',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:165
  'Fixture kind': 'Fixture kind',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:177
  'True positive': 'True positive',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:177
  'Benign': 'Benign',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:184
  'Label (what this event is)': 'Label (what this event is)',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:185
  'Fixture label': 'Fixture label',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:192
  'Fixture event (JSON)': 'Fixture event (JSON)',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:202
  'Adding…': 'Adding…',
  // source: apps/web/src/components/detections/RuleFixturesPanel.tsx:202
  'Add fixture': 'Add fixture',

  // ── DriftInbox.tsx ────────────────────────────────────────────────────────────
  // source: apps/web/src/components/detections/DriftInbox.tsx:110
  "Couldn't load drift inbox": "Couldn't load drift inbox",
  // source: apps/web/src/components/detections/DriftInbox.tsx:128
  'Nothing here can be judged yet': 'Nothing here can be judged yet',
  // source: apps/web/src/components/detections/DriftInbox.tsx:129
  'No rules need attention': 'No rules need attention',
  // source: apps/web/src/components/detections/DriftInbox.tsx:133
  'Every scored rule is healthy. {count} rules loaded by the detection engine carry no confidence, false-positive rate or trigger history, so drift cannot be assessed for them — this is not a clean bill of health for those rules.': 'Every scored rule is healthy. {count} rules loaded by the detection engine carry no confidence, false-positive rate or trigger history, so drift cannot be assessed for them — this is not a clean bill of health for those rules.',
  // source: apps/web/src/components/detections/DriftInbox.tsx:137
  'Every active rule is firing on schedule with healthy confidence and a tolerable false-positive rate. Drop back into the rule list to author new coverage.': 'Every active rule is firing on schedule with healthy confidence and a tolerable false-positive rate. Drop back into the rule list to author new coverage.',
  // source: apps/web/src/components/detections/DriftInbox.tsx:152
  'Need attention': 'Need attention',
  // source: apps/web/src/components/detections/DriftInbox.tsx:157
  'High FP rate': 'High FP rate',
  // source: apps/web/src/components/detections/DriftInbox.tsx:162
  'Low confidence': 'Low confidence',
  // source: apps/web/src/components/detections/DriftInbox.tsx:167
  'Stale': 'Stale',
  // source: apps/web/src/components/detections/DriftInbox.tsx:200
  'No rules in this bucket': 'No rules in this bucket',
  // source: apps/web/src/components/detections/DriftInbox.tsx:201
  'Switch to another bucket to see rules that need attention.': 'Switch to another bucket to see rules that need attention.',
  // source: apps/web/src/components/detections/DriftInbox.tsx:226
  'never': 'never',
  // source: apps/web/src/components/detections/DriftInbox.tsx:71
  'High FP': 'High FP',
  // source: apps/web/src/components/detections/DriftInbox.tsx:72
  'Low conf.': 'Low conf.',
  // source: apps/web/src/components/detections/DriftInbox.tsx:45
  'False-positive rate is above the tuning gate. Tune the rule or raise its confidence threshold.': 'False-positive rate is above the tuning gate. Tune the rule or raise its confidence threshold.',
  // source: apps/web/src/components/detections/DriftInbox.tsx:51
  'Rule confidence has decayed. Either re-tune against fresh telemetry or retire it.': 'Rule confidence has decayed. Either re-tune against fresh telemetry or retire it.',
  // source: apps/web/src/components/detections/DriftInbox.tsx:57
  'Rule is enabled but has not fired recently. Confirm coverage is still relevant.': 'Rule is enabled but has not fired recently. Confirm coverage is still relevant.',

  // ── ExecutableGapPanel.tsx ────────────────────────────────────────────────────
  // source: apps/web/src/components/detections/ExecutableGapPanel.tsx:48
  'Rules the engine runs': 'Rules the engine runs',
  // source: apps/web/src/components/detections/ExecutableGapPanel.tsx:51
  'A rule runs once it is compiled and, if imported, replayed through its connector and watched to fire. That proves it is reachable, not that it detects an attack.': 'A rule runs once it is compiled and, if imported, replayed through its connector and watched to fire. That proves it is reachable, not that it detects an attack.',
  // source: apps/web/src/components/detections/ExecutableGapPanel.tsx:58
  'Could not load the rule counts ({reason}).': 'Could not load the rule counts ({reason}).',
  // source: apps/web/src/components/detections/ExecutableGapPanel.tsx:63
  '{executable} of {onDisk} rules on disk run; {notExecutable} do not yet.': '{executable} of {onDisk} rules on disk run; {notExecutable} do not yet.',
  // source: apps/web/src/components/detections/ExecutableGapPanel.tsx:76
  'Run': 'Run',
  // source: apps/web/src/components/detections/ExecutableGapPanel.tsx:77
  'Not yet': 'Not yet',
  // source: apps/web/src/components/detections/ExecutableGapPanel.tsx:78
  'Main reason': 'Main reason',

  // ── SimpleRuleBuilder.tsx ─────────────────────────────────────────────────────
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:98
  'Generate Sigma': 'Generate Sigma',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:106
  'Rule title': 'Rule title',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:112
  'log source product (e.g. windows)': 'log source product (e.g. windows)',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:118
  'category (e.g. process_creation)': 'category (e.g. process_creation)',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:129
  'field': 'field',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:148
  'value': 'value',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:158
  'Remove condition': 'Remove condition',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:176
  '+ Add condition': '+ Add condition',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:192
  'Generates a Sigma rule (all conditions ANDed) into the editor — then test, backtest, and propose it through the governed lifecycle.': 'Generates a Sigma rule (all conditions ANDed) into the editor — then test, backtest, and propose it through the governed lifecycle.',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:23
  'contains': 'contains',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:24
  'starts with': 'starts with',
  // source: apps/web/src/components/detections/SimpleRuleBuilder.tsx:25
  'ends with': 'ends with',

  // ── SiemContentView.tsx ───────────────────────────────────────────────────────
  // source: apps/web/src/components/detections/SiemContentView.tsx:65
  'request failed': 'request failed',
  // source: apps/web/src/components/detections/SiemContentView.tsx:84
  'Refreshed from {count} source(s)': 'Refreshed from {count} source(s)',
  // source: apps/web/src/components/detections/SiemContentView.tsx:88
  'refresh failed': 'refresh failed',
  // source: apps/web/src/components/detections/SiemContentView.tsx:95
  'Loading SIEM content…': 'Loading SIEM content…',
  // source: apps/web/src/components/detections/SiemContentView.tsx:101
  'SIEM content unavailable': 'SIEM content unavailable',
  // source: apps/web/src/components/detections/SiemContentView.tsx:102
  'The API could not be reached: {reason}. Nothing is shown rather than something invented.': 'The API could not be reached: {reason}. Nothing is shown rather than something invented.',
  // source: apps/web/src/components/detections/SiemContentView.tsx:114
  'SIEM content': 'SIEM content',
  // source: apps/web/src/components/detections/SiemContentView.tsx:116
  'Read-only inventory of the detection content your SIEM runs, with outcomes this platform attributed.': 'Read-only inventory of the detection content your SIEM runs, with outcomes this platform attributed.',
  // source: apps/web/src/components/detections/SiemContentView.tsx:128
  'Refresh inventory': 'Refresh inventory',
  // source: apps/web/src/components/detections/SiemContentView.tsx:135
  'No SIEM content in the inventory': 'No SIEM content in the inventory',
  // source: apps/web/src/components/detections/SiemContentView.tsx:136
  'Connect a Splunk or Elastic connector under Integrations, then refresh. The Sentinel and QRadar legs plug into the same seam and are tracked follow-ups.': 'Connect a Splunk or Elastic connector under Integrations, then refresh. The Sentinel and QRadar legs plug into the same seam and are tracked follow-ups.',
  // source: apps/web/src/components/detections/SiemContentView.tsx:147
  'Kind': 'Kind',
  // source: apps/web/src/components/detections/SiemContentView.tsx:148
  'Vendor state': 'Vendor state',
  // source: apps/web/src/components/detections/SiemContentView.tsx:150
  'Attributed alerts': 'Attributed alerts',
  // source: apps/web/src/components/detections/SiemContentView.tsx:153
  'Content v': 'Content v',
  // source: apps/web/src/components/detections/SiemContentView.tsx:168
  'could not check': 'could not check',
  // source: apps/web/src/components/detections/SiemContentView.tsx:170
  'enabled': 'enabled',
  // source: apps/web/src/components/detections/SiemContentView.tsx:182
  'of {count}': 'of {count}',

  // ── ContributorLeaderboard.tsx ────────────────────────────────────────────────
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:79
  'Detection rule contributors': 'Detection rule contributors',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:82
  'Community members and teams that contribute Sigma rules, platform-native detections, and cross-platform translations to the open-source detection corpus.': 'Community members and teams that contribute Sigma rules, platform-native detections, and cross-platform translations to the open-source detection corpus.',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:93
  'Contribute a rule': 'Contribute a rule',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:117
  '{count}+ rules': '{count}+ rules',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:127
  'Sort by': 'Sort by',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:139
  'Rule count': 'Rule count',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:179
  'rules': 'rules',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:190
  'The community leaderboard grows as detection rule PRs are merged.': 'The community leaderboard grows as detection rule PRs are merged.',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:193
  'Submit your first rule using the': 'Submit your first rule using the',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:200
  'detection rule PR template': 'detection rule PR template',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:202
  'and earn your first badge.': 'and earn your first badge.',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:209
  'Corpus:': 'Corpus:',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:216
  '{count} executable rules across {categories} categories': '{count} executable rules across {categories} categories',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:223
  'Badge tiers update as PRs are merged.': 'Badge tiers update as PRs are merged.',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:32
  'Platinum': 'Platinum',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:33
  'Gold': 'Gold',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:34
  'Silver': 'Silver',
  // source: apps/web/src/components/detections/ContributorLeaderboard.tsx:35
  'Bronze': 'Bronze',

  // ── CommunityPrecisionPanel.tsx ───────────────────────────────────────────────
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:62
  'no verdicts': 'no verdicts',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:77
  'Not saved ({status}).': 'Not saved ({status}).',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:96
  'Rule precision, here and across deployments': 'Rule precision, here and across deployments',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:99
  "Precision is valid detections over valid detections plus false positives, from your analysts' verdicts. Opting in shares counts for shipped rules only, never your own rules, alert content or entities.": "Precision is valid detections over valid detections plus false positives, from your analysts' verdicts. Opting in shares counts for shipped rules only, never your own rules, alert content or entities.",
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:107
  'Could not load the sharing setting ({reason}).': 'Could not load the sharing setting ({reason}).',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:115
  "Share this tenant's verdict counts on shipped rules": "Share this tenant's verdict counts on shipped rules",
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:119
  'Exchanged with {collector}': 'Exchanged with {collector}',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:121
  ', last read {when}': ', last read {when}',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:124
  ', not yet read': ', not yet read',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:125
  'This deployment is not connected to a community collector, so nothing is exchanged.': 'This deployment is not connected to a community collector, so nothing is exchanged.',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:131
  'Last publish failed: {reason}': 'Last publish failed: {reason}',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:141
  'What this tenant contributes ({count} rules)': 'What this tenant contributes ({count} rules)',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:144
  'Summed with other opted-in tenants here; a rule is sent only with {count} or more verdicts in total.': 'Summed with other opted-in tenants here; a rule is sent only with {count} or more verdicts in total.',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:152
  '{rule}: {decided} decided, {valid} valid, {falsePositives} false positive': '{rule}: {decided} decided, {valid} valid, {falsePositives} false positive',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:169
  'Could not load rule precision ({reason}).': 'Could not load rule precision ({reason}).',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:174
  'No rule has fired in the last 30 days.': 'No rule has fired in the last 30 days.',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:180
  'Here': 'Here',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:181
  'Across deployments': 'Across deployments',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:191
  '({count} decided)': '({count} decided)',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:198
  '({deployments} deployments, {decided} decided)': '({deployments} deployments, {decided} decided)',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:203
  'not published': 'not published',
  // source: apps/web/src/components/detections/CommunityPrecisionPanel.tsx:204
  'your own rule, not pooled': 'your own rule, not pooled',

  // ─── B3a: the case workspace core (CaseWorkspace, CasesView, CaseResolutionEditor) ──
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:59
  'the response did not confirm the resolution for this case': 'the response did not confirm the resolution for this case',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:90
  'Resolution saved; a {kind} value is shown': 'Resolution saved; a {kind} value is shown',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:62
  'newer': 'newer',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:62
  'different': 'different',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:93
  'Resolution saved': 'Resolution saved',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:99
  'Resolution kept as a draft (writes disabled in demo)': 'Resolution kept as a draft (writes disabled in demo)',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:101
  'no confirmation was received': 'no confirmation was received',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:103
  'Resolution not saved — {reason}': 'Resolution not saved — {reason}',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:105
  'Resolution save could not be confirmed — {reason}': 'Resolution save could not be confirmed — {reason}',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:139
  'Final summary, root cause, remediation…': 'Final summary, root cause, remediation…',
  // source: apps/web/src/components/cases/CaseResolutionEditor.tsx:149
  'Save resolution': 'Save resolution',
  // source: apps/web/src/components/cases/CasesView.tsx:77
  'New': 'New',
  // source: apps/web/src/components/cases/CasesView.tsx:82
  'Triaged': 'Triaged',
  // source: apps/web/src/components/cases/CasesView.tsx:87
  'Investigating': 'Investigating',
  // source: apps/web/src/components/cases/CasesView.tsx:92
  'Contained': 'Contained',
  // source: apps/web/src/components/cases/CasesView.tsx:97
  'Resolved': 'Resolved',
  // source: apps/web/src/components/cases/CasesView.tsx:102
  'Closed': 'Closed',
  // source: apps/web/src/components/cases/CasesView.tsx:149
  '{count} alerts': '{count} alerts',
  // source: apps/web/src/components/cases/CasesView.tsx:181
  'Open summary for {id}': 'Open summary for {id}',
  // source: apps/web/src/components/cases/CasesView.tsx:182
  'Open a print-ready case summary (HTML → Save as PDF)': 'Open a print-ready case summary (HTML → Save as PDF)',
  // source: apps/web/src/components/cases/CasesView.tsx:189
  'Summary unavailable': 'Summary unavailable',
  // source: apps/web/src/components/cases/CasesView.tsx:196
  'Opening…': 'Opening…',
  // source: apps/web/src/components/cases/CasesView.tsx:196
  'Open summary': 'Open summary',
  // source: apps/web/src/components/cases/CasesView.tsx:295
  'Manage security investigations and incidents': 'Manage security investigations and incidents',
  // source: apps/web/src/components/cases/CasesView.tsx:312
  'New Case': 'New Case',
  // source: apps/web/src/components/cases/CasesView.tsx:316
  'New case': 'New case',
  // source: apps/web/src/components/cases/CasesView.tsx:317
  'Create case': 'Create case',
  // source: apps/web/src/components/cases/CasesView.tsx:319
  'What happened, and how it was reported': 'What happened, and how it was reported',
  // source: apps/web/src/components/cases/CasesView.tsx:327
  'Created {id}': 'Created {id}',
  // source: apps/web/src/components/cases/CasesView.tsx:327
  'case': 'case',
  // source: apps/web/src/components/cases/CasesView.tsx:344
  'Status counts show only the {count} newest cases.': 'Status counts show only the {count} newest cases.',
  // source: apps/web/src/components/cases/CasesView.tsx:346
  'Case status counts': 'Case status counts',
  // source: apps/web/src/components/cases/CasesView.tsx:376
  'All Cases': 'All Cases',
  // source: apps/web/src/components/cases/CasesView.tsx:424
  'Search cases…': 'Search cases…',
  // source: apps/web/src/components/cases/CasesView.tsx:438
  'Filter cases by severity': 'Filter cases by severity',
  // source: apps/web/src/components/cases/CasesView.tsx:443
  'All Severities': 'All Severities',
  // source: apps/web/src/components/cases/CasesView.tsx:451
  '— cases': '— cases',
  // source: apps/web/src/components/cases/CasesView.tsx:452
  'Showing {from}–{to} cases': 'Showing {from}–{to} cases',
  // source: apps/web/src/components/cases/CasesView.tsx:453
  '{count} cases': '{count} cases',
  // source: apps/web/src/components/cases/CasesView.tsx:458
  'Case pages': 'Case pages',
  // source: apps/web/src/components/cases/CasesView.tsx:461
  'Previous page': 'Previous page',
  // source: apps/web/src/components/cases/CasesView.tsx:463
  'Page {number}': 'Page {number}',
  // source: apps/web/src/components/cases/CasesView.tsx:466
  'Next page': 'Next page',
  // source: apps/web/src/components/cases/CasesView.tsx:480
  'The case service did not answer. This is not a report that no cases exist — retry, or check the API is reachable.': 'The case service did not answer. This is not a report that no cases exist — retry, or check the API is reachable.',
  // source: apps/web/src/components/cases/CasesView.tsx:491
  'No cases on this page': 'No cases on this page',
  // source: apps/web/src/components/cases/CasesView.tsx:492
  'The case list may have changed. Return to a previous page to see the remaining cases.': 'The case list may have changed. Return to a previous page to see the remaining cases.',
  // source: apps/web/src/components/cases/CasesView.tsx:501
  'No cases match these filters': 'No cases match these filters',
  // source: apps/web/src/components/cases/CasesView.tsx:502
  'Try clearing the status, severity, or search filter to widen the view.': 'Try clearing the status, severity, or search filter to widen the view.',
  // source: apps/web/src/components/cases/CasesView.tsx:521
  'Cases bundle related alerts, evidence, and analyst notes into a single investigation. Promote alerts to a case from the Alerts tab, or click ‘New Case’ to start a manual investigation.': 'Cases bundle related alerts, evidence, and analyst notes into a single investigation. Promote alerts to a case from the Alerts tab, or click ‘New Case’ to start a manual investigation.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:348
  'Mark task {status}': 'Mark task {status}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:349
  'Move to {status}': 'Move to {status}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:546
  'Investigation complete — report ready': 'Investigation complete — report ready',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:567
  'Investigation failed: {reason}': 'Investigation failed: {reason}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:598
  'Agent investigation started': 'Agent investigation started',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:623
  'unknown error': 'unknown error',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:638
  'Could not reach the investigation service': 'Could not reach the investigation service',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:643
  'Investigation could not start: {reason}': 'Investigation could not start: {reason}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:694
  'Summary opened — use Print → Save as PDF to archive': 'Summary opened — use Print → Save as PDF to archive',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:696
  'Backend offline': 'Backend offline',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:697
  'Summary unavailable: {reason}': 'Summary unavailable: {reason}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:724
  'Case reopened — {status}': 'Case reopened — {status}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:725
  'Status set to {status}': 'Status set to {status}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:732
  'the case service rejected the write': 'the case service rejected the write',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:733
  'Status unchanged — {reason}': 'Status unchanged — {reason}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:762
  'Saved locally (writes disabled in demo)': 'Saved locally (writes disabled in demo)',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:766
  'the case service did not return a task ID': 'the case service did not return a task ID',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:773
  'Task added': 'Task added',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:777
  'Task not saved — {reason}': 'Task not saved — {reason}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:779
  'Could not confirm the task was saved. Check the task list before retrying.': 'Could not confirm the task was saved. Check the task list before retrying.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:804
  'the case service did not confirm the task': 'the case service did not confirm the task',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:818
  'Task status not saved — {reason}': 'Task status not saved — {reason}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:820
  'Could not confirm the task status. Check the task before retrying.': 'Could not confirm the task status. Check the task before retrying.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:846
  'Couldn\'t load case': 'Couldn\'t load case',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:854
  'Back to cases': 'Back to cases',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:877
  'Cases': 'Cases',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:885
  'Demo data — writes disabled': 'Demo data — writes disabled',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:935
  'Change case status': 'Change case status',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:960
  'Investigating…': 'Investigating…',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:960
  'Investigate with agent': 'Investigate with agent',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:993
  'Assignee': 'Assignee',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1010
  '{when} left': '{when} left',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:65
  'overview': 'overview',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:66
  'investigation': 'investigation',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:71
  'report': 'report',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:249
  'Ledger': 'Ledger',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1038
  'Auditable agent decision log — every prompt, tool call, and decision is durably stored and replayable forever': 'Auditable agent decision log — every prompt, tool call, and decision is durably stored and replayable forever',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1040
  'audit': 'audit',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:246
  'Attack path': 'Attack path',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1048
  'Reconstructed attack graph from the Attack-Path Investigation Agent': 'Reconstructed attack graph from the Attack-Path Investigation Agent',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1050
  'graph': 'graph',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:248
  'Timeline': 'Timeline',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1058
  'Every linked alert at its own event time, with the raw events behind it': 'Every linked alert at its own event time, with the raw events behind it',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1060
  'chronology': 'chronology',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:247
  'Attack chain': 'Attack chain',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1068
  'Ranked temporal timeline of related alerts that form the attack chain': 'Ranked temporal timeline of related alerts that form the attack chain',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1070
  'timeline': 'timeline',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1154
  'Ask AiSOC about this case': 'Ask AiSOC about this case',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1177
  'Linked alerts': 'Linked alerts',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1179
  'Linked alerts ({count})': 'Linked alerts ({count})',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1183
  'No alerts linked': 'No alerts linked',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1184
  'Link alerts from the alerts feed.': 'Link alerts from the alerts feed.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1205
  'Tasks': 'Tasks',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1208
  'Couldn\'t refresh tasks. Showing the last loaded tasks.': 'Couldn\'t refresh tasks. Showing the last loaded tasks.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1208
  'Couldn\'t load tasks.': 'Couldn\'t load tasks.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1214
  'Retry tasks': 'Retry tasks',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1218
  'Loading tasks…': 'Loading tasks…',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1232
  'No tasks yet': 'No tasks yet',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1232
  'Add the first one below.': 'Add the first one below.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1253
  'Add task and press ↵': 'Add task and press ↵',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1261
  'Add': 'Add',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1277
  'Quiet so far': 'Quiet so far',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1278
  'Activity, comments, and agent runs will appear here.': 'Activity, comments, and agent runs will appear here.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1291
  'Notes and comments': 'Notes and comments',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1292
  'Notes & comments': 'Notes & comments',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1298
  'Drop your findings, IOCs, or next steps…': 'Drop your findings, IOCs, or next steps…',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1313
  'Post': 'Post',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1318
  'Could not confirm comment': 'Could not confirm comment',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1320
  'It may have been saved. Check the timeline before posting again.': 'It may have been saved. Check the timeline before posting again.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1327
  'Check timeline': 'Check timeline',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1329
  'Finish the current draft before restoring this comment.': 'Finish the current draft before restoring this comment.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1336
  'Restore failed draft': 'Restore failed draft',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1343
  'Resolution': 'Resolution',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1373
  'Agent investigation': 'Agent investigation',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1375
  'Use “Investigate with agent” in the header to run the recon, forensic, and responder agents on this case.': 'Use “Investigate with agent” in the header to run the recon, forensic, and responder agents on this case.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1387
  'Investigation in progress…': 'Investigation in progress…',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1389
  'Agents are working. Steps appear below in real-time.': 'Agents are working. Steps appear below in real-time.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1401
  'Investigation failed': 'Investigation failed',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1427
  'Investigation complete': 'Investigation complete',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1433
  'View full report': 'View full report',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1440
  'Recon': 'Recon',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1446
  'IOCs found:': 'IOCs found:',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1473
  'Forensic': 'Forensic',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1480
  'Root cause hypothesis:': 'Root cause hypothesis:',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1493
  '{percent}% confidence': '{percent}% confidence',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1501
  'Response': 'Response',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:254
  'Critical risk': 'Critical risk',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:255
  'High risk': 'High risk',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:256
  'Medium risk': 'Medium risk',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:257
  'Low risk': 'Low risk',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1558
  'Agent audit log ({count} steps)': 'Agent audit log ({count} steps)',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1590
  'Loading case context…': 'Loading case context…',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1592
  'The attack-path graph appears once the case is loaded.': 'The attack-path graph appears once the case is loaded.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1611
  'Failed to load attack path': 'Failed to load attack path',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1635
  'No attack path yet': 'No attack path yet',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1637
  'The Attack-Path Investigation Agent reconstructs lateral movement and blast radius from linked alerts and graph entities. Run an investigation or link more alerts to surface a path here.': 'The Attack-Path Investigation Agent reconstructs lateral movement and blast radius from linked alerts and graph entities. Run an investigation or link more alerts to surface a path here.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1655
  'Reconstructed attack path': 'Reconstructed attack path',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1657
  'node': 'node',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1645
  'nodes': 'nodes',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1658
  'edge': 'edge',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1658
  'edges': 'edges',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1658
  'depth ≤ 4': 'depth ≤ 4',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1662
  'attack path': 'attack path',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1682
  'risk score:': 'risk score:',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1689
  '+{count} more': '+{count} more',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1701
  'Relationships': 'Relationships',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1718
  '+{count} more relationships': '+{count} more relationships',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1821
  'The attack-chain timeline appears once the case is loaded.': 'The attack-chain timeline appears once the case is loaded.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1841
  'Failed to load attack chain': 'Failed to load attack chain',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1870
  'No attack chain yet': 'No attack chain yet',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1872
  'An attack chain forms once two or more alerts in the {window} window share entities or MITRE techniques. Link more alerts to the case or widen the window.': 'An attack chain forms once two or more alerts in the {window} window share entities or MITRE techniques. Link more alerts to the case or widen the window.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1898
  'Reconstructed attack chain': 'Reconstructed attack chain',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1900
  'link': 'link',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1900
  'links': 'links',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1646
  'entity': 'entity',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1901
  'entities': 'entities',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2063
  'connection': 'connection',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2063
  'connections': 'connections',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1792
  'window': 'window',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1906
  'signature:': 'signature:',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1916
  'Confidence is derived from average link score and chain length': 'Confidence is derived from average link score and chain length',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1918
  'confidence {percent}%': 'confidence {percent}%',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1931
  'Ranked by relevance to the seed alert, read oldest-first. Deltas are measured from the seed': 'Ranked by relevance to the seed alert, read oldest-first. Deltas are measured from the seed',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1935
  'at': 'at',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1941
  ', which is not itself a step below.': ', which is not itself a step below.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1975
  'offset from the seed alert, not from the row above': 'offset from the seed alert, not from the row above',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:1998
  'score {value}': 'score {value}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2000
  'distance {value}': 'distance {value}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2013
  'Shared with previous link: {kind}': 'Shared with previous link: {kind}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2059
  'Entities in chain ({count})': 'Entities in chain ({count})',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2087
  'Chain computed at': 'Chain computed at',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2095
  'seed alert': 'seed alert',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2113
  'Attack chain time window': 'Attack chain time window',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2156
  'recon': 'recon',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2157
  'forensic': 'forensic',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2158
  'responder': 'responder',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:153
  'done': 'done',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:564
  'error': 'error',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2175
  'Live agent steps': 'Live agent steps',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2244
  'No report yet': 'No report yet',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2245
  'Run an investigation to generate a report.': 'Run an investigation to generate a report.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2254
  'Incident Report': 'Incident Report',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2270
  'Download .md': 'Download .md',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2290
  'Download PDF': 'Download PDF',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2298
  'PDF error: {reason}': 'PDF error: {reason}',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2235
  'PDF download failed': 'PDF download failed',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2384
  'Failed to load the incident timeline': 'Failed to load the incident timeline',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2393
  'No timeline yet': 'No timeline yet',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:2394
  'This case has no chronology to show.': 'This case has no chronology to show.',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:306
  'by': 'by',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:167
  'todo': 'todo',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:231
  'in progress': 'in progress',

  // ── the same enum values the components render through `t2`; `Critical`..`Info` in B2a
  //    are capitalised, so `t2`'s exact match needs these lowercase keys as well.
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:236
  'critical': 'critical',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:237
  'high': 'high',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:238
  'medium': 'medium',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:239
  'low': 'low',
  // source: apps/web/src/components/cases/CaseWorkspace.tsx:240
  'info': 'info',

  // ── batch B3b: the remaining case side panels (ten components, 2026-12-31)
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:87
  'War room': 'War room',
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:35
  'not mirroring — {error}': 'not mirroring — {error}',
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:42
  'waiting for the first sync': 'waiting for the first sync',
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:46
  'mirroring · last synced {time}': 'mirroring · last synced {time}',
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:75
  'Open failed.': 'Open failed.',
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:97
  'Open in Slack': 'Open in Slack',
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:105
  'Open in Teams': 'Open in Teams',
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:120
  "Couldn't load war rooms for this case.": "Couldn't load war rooms for this case.",
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:125
  'No war room yet. Opening one creates a channel, invites the assignees and mirrors the case timeline into it.': 'No war room yet. Opening one creates a channel, invites the assignees and mirrors the case timeline into it.',
  // source: apps/web/src/components/cases/WarRoomPanel.tsx:135
  '(closed)': '(closed)',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:44
  'The case could not be loaded ({status}).': 'The case could not be loaded ({status}).',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:72
  'The comment was not saved ({status}).': 'The comment was not saved ({status}).',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:87
  'Shared from AiSOC': 'Shared from AiSOC',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:94
  'Shared case': 'Shared case',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:98
  'This page needs the full link you were sent, including the part after the #.': 'This page needs the full link you were sent, including the part after the #.',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:105
  'not set': 'not set',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:111
  'Shared with {recipient}{organisation} until {expires}. The sharing team can see each time this page is opened.': 'Shared with {recipient}{organisation} until {expires}. The sharing team can see each time this page is opened.',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:125
  'No alerts are linked to this case.': 'No alerts are linked to this case.',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:134
  'time not recorded': 'time not recorded',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:135
  ' · hosts: {hosts}': ' · hosts: {hosts}',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:136
  ' · users: {users}': ' · users: {users}',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:137
  ' · IPs: {ips}': ' · IPs: {ips}',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:151
  "No indicators are recorded on this case's alerts.": "No indicators are recorded on this case's alerts.",
  // source: apps/web/src/components/cases/SharedCaseView.tsx:170
  'No comments yet.': 'No comments yet.',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:148
  'Indicators': 'Indicators',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:168
  'Comments': 'Comments',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:189
  'Add a comment for the team': 'Add a comment for the team',
  // source: apps/web/src/components/cases/SharedCaseView.tsx:202
  'Send comment': 'Send comment',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:26
  '{count} shared alert': '{count} shared alert',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:26
  '{count} shared alerts': '{count} shared alerts',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:44
  'Showing {shown} of {total} shared alerts.': 'Showing {shown} of {total} shared alerts.',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:55
  '{count} shared observable': '{count} shared observable',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:55
  '{count} shared observables': '{count} shared observables',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:71
  'Showing {shown} of {total} shared observables.': 'Showing {shown} of {total} shared observables.',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:94
  'Related cases': 'Related cases',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:102
  'Shared alerts or exact observable matches in this tenant. Review the evidence to decide whether the cases belong to the same incident.': 'Shared alerts or exact observable matches in this tenant. Review the evidence to decide whether the cases belong to the same incident.',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:120
  'Could not load related cases.': 'Could not load related cases.',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:121
  'Try again to check for shared evidence.': 'Try again to check for shared evidence.',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:128
  'Retrying…': 'Retrying…',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:132
  'Finding related cases…': 'Finding related cases…',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:134
  'No related cases found': 'No related cases found',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:138
  'Ranked by shared alerts, then shared observables, then newest case.': 'Ranked by shared alerts, then shared observables, then newest case.',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:142
  ' Showing {count} match; additional related cases exist.': ' Showing {count} match; additional related cases exist.',
  // source: apps/web/src/components/cases/RelatedCasesPanel.tsx:143
  ' Showing {count} matches; additional related cases exist.': ' Showing {count} matches; additional related cases exist.',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:27
  'Overdue': 'Overdue',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:28
  'Filed on time': 'Filed on time',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:29
  'Filed late': 'Filed late',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:30
  'Not required': 'Not required',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:77
  'Due {due} UTC to {authority}': 'Due {due} UTC to {authority}',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:66
  'Due {due} UTC to {authority} ({distance} left)': 'Due {due} UTC to {authority} ({distance} left)',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:72
  'Due {due} UTC to {authority} ({distance} past due)': 'Due {due} UTC to {authority} ({distance} past due)',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:46
  'the authority': 'the authority',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:82
  'Reference: {reference}': 'Reference: {reference}',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:86
  'Note: {note}': 'Note: {note}',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:102
  'Draft report': 'Draft report',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:107
  '{label} reference': '{label} reference',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:109
  'Authority reference': 'Authority reference',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:118
  'Mark filed': 'Mark filed',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:121
  '{label} reason not required': '{label} reason not required',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:123
  'Why not required': 'Why not required',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:172
  'Choose at least one regime and when the clock starts.': 'Choose at least one regime and when the clock starts.',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:187
  'Regulatory reporting': 'Regulatory reporting',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:190
  'Start the clocks that apply to this incident. Deadlines are computed in UTC from the time you give.': 'Start the clocks that apply to this incident. Deadlines are computed in UTC from the time you give.',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:195
  'Could not load clocks: {reason}': 'Could not load clocks: {reason}',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:199
  'No reporting clocks started.': 'No reporting clocks started.',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:211
  'Start a clock': 'Start a clock',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:214
  'Starts {from}': 'Starts {from}',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:227
  'Clock starts at': 'Clock starts at',
  // source: apps/web/src/components/cases/RegulatoryClocksPanel.tsx:236
  'Start': 'Start',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:125
  'Incident timeline': 'Incident timeline',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:127
  '{count} alert': '{count} alert',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:129
  ' · {count} event': ' · {count} event',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:129
  ' · {count} events': ' · {count} events',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:151
  'No alerts are linked to this case yet, so there is no chronology to show.': 'No alerts are linked to this case yet, so there is no chronology to show.',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:155
  'Incident chronology': 'Incident chronology',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:162
  'Not placed in an attack story': 'Not placed in an attack story',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:95
  'alert': 'alert',
  // source: apps/web/src/components/cases/IncidentTimeline.tsx:193
  'event': 'event',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:142
  'Forensic collection': 'Forensic collection',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:39
  'waiting for approval': 'waiting for approval',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:40
  'denied': 'denied',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:41
  'expired': 'expired',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:49
  'started': 'started',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:45
  'approved; did not run ({state})': 'approved; did not run ({state})',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:65
  'Read failed: {error}': 'Read failed: {error}',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:73
  'read {time}': 'read {time}',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:76
  'No artifact has produced rows yet.': 'No artifact has produced rows yet.',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:83
  '{count} row': '{count} row',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:83
  '{count} rows': '{count} rows',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:84
  ' shown (more on the Velociraptor server)': ' shown (more on the Velociraptor server)',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:116
  'Request failed.': 'Request failed.',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:130
  'Read failed.': 'Read failed.',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:153
  'Hostname': 'Hostname',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:162
  'Operating system': 'Operating system',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:184
  'Requesting…': 'Requesting…',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:184
  'Request collection': 'Request collection',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:191
  'Planning…': 'Planning…',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:194
  "Couldn't load the collection plan.": "Couldn't load the collection plan.",
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:199
  'Would collect {count} artifact': 'Would collect {count} artifact',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:199
  'Would collect {count} artifacts': 'Would collect {count} artifacts',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:203
  ' for {stages}': ' for {stages}',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:204
  ' (the case has no ATT&CK tactics yet, so the baseline only)': ' (the case has no ATT&CK tactics yet, so the baseline only)',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:205
  '. Requesting creates an approval; it runs once another analyst approves it.': '. Requesting creates an approval; it runs once another analyst approves it.',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:230
  "Couldn't load forensic collections for this case.": "Couldn't load forensic collections for this case.",
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:233
  'No collection requested on this case.': 'No collection requested on this case.',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:242
  '{count} artifacts': '{count} artifacts',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:254
  'Reading…': 'Reading…',
  // source: apps/web/src/components/cases/ForensicCollectionPanel.tsx:13
  'Read results': 'Read results',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:114
  'Outside responders': 'Outside responders',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:118
  'could not load shares': 'could not load shares',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:119
  '{count} active link': '{count} active link',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:119
  '{count} active links': '{count} active links',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:122
  'Share this case': 'Share this case',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:122
  'Close': 'Close',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:130
  'Recipient email': 'Recipient email',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:139
  'Organisation (optional)': 'Organisation (optional)',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:147
  'Expires after': 'Expires after',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:36
  '3 days': '3 days',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:37
  '7 days': '7 days',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:38
  '30 days': '30 days',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:163
  'They always see the title, severity, status and description. Also share:': 'They always see the title, severity, status and description. Also share:',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:28
  'Alerts (title, severity, time, hosts, users, IPs)': 'Alerts (title, severity, time, hosts, users, IPs)',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:30
  'Comment thread, including internal comments': 'Comment thread, including internal comments',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:31
  'Let them add comments': 'Let them add comments',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:177
  'Create link': 'Create link',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:181
  'Copy this link now. It will not be shown again.': 'Copy this link now. It will not be shown again.',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:201
  'revoked': 'revoked',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:203
  'until {time}': 'until {time}',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:207
  'summary only': 'summary only',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:210
  'used {count} time': 'used {count} time',
  // source: apps/web/src/components/cases/CaseSharesPanel.tsx:210
  'used {count} times': 'used {count} times',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:60
  'Analyst workload': 'Analyst workload',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:64
  'last {count} days': 'last {count} days',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:71
  "Couldn't load workload. The cases API didn't respond.": "Couldn't load workload. The cases API didn't respond.",
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:75
  'No case has an assignee in this window, so there is no workload to show.': 'No case has an assignee in this window, so there is no workload to show.',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:77
  ' {count} open case(s) are unassigned.': ' {count} open case(s) are unassigned.',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:37
  'This analyst has closed no cases in the window, so there is nothing to average.': 'This analyst has closed no cases in the window, so there is nothing to average.',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:16
  'no data': 'no data',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:46
  'over {count}': 'over {count}',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:84
  'Analyst': 'Analyst',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:86
  'High / critical': 'High / critical',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:89
  'Mean to close': 'Mean to close',
  // source: apps/web/src/components/cases/AnalystWorkload.tsx:107
  'Unassigned': 'Unassigned',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:74
  'Investigation replay controls': 'Investigation replay controls',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:83
  'Fixed': 'Fixed',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:81
  'Fixed 1s cadence per step (good for screen recording)': 'Fixed 1s cadence per step (good for screen recording)',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:90
  'Realtime': 'Realtime',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:88
  "Use each step's own duration (real agent pacing, clamped 50–8000ms)": "Use each step's own duration (real agent pacing, clamped 50–8000ms)",
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:101
  'Step backward': 'Step backward',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:102
  'Previous step': 'Previous step',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:111
  'Pause replay': 'Pause replay',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:111
  'Play replay': 'Play replay',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:113
  'Pause': 'Pause',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:113
  'Play': 'Play',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:115
  '⏸︎ Pause': '⏸︎ Pause',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:115
  '▶︎ Play': '▶︎ Play',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:122
  'Step forward': 'Step forward',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:123
  'Next step': 'Next step',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:132
  'Stop and rewind': 'Stop and rewind',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:133
  'Rewind to first step': 'Rewind to first step',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:142
  'Speed': 'Speed',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:149
  'Replay speed': 'Replay speed',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:169
  'Seek to step': 'Seek to step',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:191
  'No events': 'No events',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:192
  'Step {current} of {total}': 'Step {current} of {total}',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:218
  'Replay playing': 'Replay playing',
  // source: apps/web/src/components/cases/replay/ReplayControls.tsx:218
  'Replay paused': 'Replay paused',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:306
  'Ledger unavailable': 'Ledger unavailable',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:308
  "The investigation ledger API isn't reachable. Make sure the API service is running.": "The investigation ledger API isn't reachable. Make sure the API service is running.",
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:317
  'No investigations recorded yet': 'No investigations recorded yet',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:319
  'Click ‘Investigate with AI’ in the header to launch the agent. Every prompt, tool call, and decision will be logged here for replay and audit.': 'Click ‘Investigate with AI’ in the header to launch the agent. Every prompt, tool call, and decision will be logged here for replay and audit.',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:352
  'Filter by event kind': 'Filter by event kind',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:354
  'All kinds ({count})': 'All kinds ({count})',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:368
  'Filter by agent': 'Filter by agent',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:370
  'All agents': 'All agents',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:381
  'Export signed JSON for auditor handoff': 'Export signed JSON for auditor handoff',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:383
  'Export': 'Export',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:417
  'Decision timeline': 'Decision timeline',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:420
  '{shown} of {total}': '{shown} of {total}',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:432
  "Couldn't load events: {reason}": "Couldn't load events: {reason}",
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:437
  'Waiting for the agent…': 'Waiting for the agent…',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:441
  'The agent is still planning. Steps will stream in here as soon as it makes its first decision.': 'The agent is still planning. Steps will stream in here as soon as it makes its first decision.',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:437
  'No events recorded': 'No events recorded',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:444
  'This run has no events that match the active filters. Clear filters or pick a different run from the toolbar.': 'This run has no events that match the active filters. Clear filters or pick a different run from the toolbar.',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:466
  'Live — tailing for new events': 'Live — tailing for new events',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:475
  'Why this step?': 'Why this step?',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:477
  'Select a step': 'Select a step',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:479
  'Click any decision in the timeline to see the literal prompt, response, evidence, and downstream effects.': 'Click any decision in the timeline to see the literal prompt, response, evidence, and downstream effects.',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:534
  'Run ID': 'Run ID',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:537
  'Iterations': 'Iterations',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:539
  'Tokens / cost': 'Tokens / cost',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:548
  'Started · duration': 'Started · duration',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:558
  'Error:': 'Error:',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:562
  '{count} events recorded': '{count} events recorded',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:599
  'Cost by model': 'Cost by model',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:602
  '{count} model': '{count} model',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:602
  '{count} models': '{count} models',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:607
  'Prompt tokens include cache reads and writes. Reported cache costs are already included in the total. Coverage shows how many calls reported each component.': 'Prompt tokens include cache reads and writes. Reported cache costs are already included in the total. Coverage shows how many calls reported each component.',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:615
  'Calls': 'Calls',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:616
  'Prompt tok': 'Prompt tok',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:617
  'Completion tok': 'Completion tok',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:618
  'Prompt cache': 'Prompt cache',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:619
  'Cost (USD)': 'Cost (USD)',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:620
  'Latency': 'Latency',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:669
  '~{cost} est.': '~{cost} est.',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:670
  'cost not measured': 'cost not measured',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:746
  '(no summary)': '(no summary)',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:793
  'step #{seq}': 'step #{seq}',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:851
  'Artifacts ({count})': 'Artifacts ({count})',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:862
  'Came from': 'Came from',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:864
  '(beginning of run)': '(beginning of run)',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:867
  'Led to': 'Led to',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:869
  '(end of run)': '(end of run)',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:893
  'copy': 'copy',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:891
  'Copy hash': 'Copy hash',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:888
  'Hash copied': 'Hash copied',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:957
  '{count} bytes': '{count} bytes',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:972
  'Stored externally:': 'Stored externally:',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:975
  'Empty artifact': 'Empty artifact',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:282
  'Ledger exported — verifiable JSON': 'Ledger exported — verifiable JSON',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:285
  'Export failed: {reason}': 'Export failed: {reason}',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:285
  'Export failed': 'Export failed',
  // source: apps/web/src/components/cases/InvestigationLedger.tsx:780
  "Couldn't load explanation: {reason}": "Couldn't load explanation: {reason}",

  // ── batch B4a: the alerts queue, batch bar, entity filter and promotion modal (2026-12-31)
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:63
  'All types': 'All types',
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:92
  'Apply entity filter': 'Apply entity filter',
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:96
  'Choose a type and enter at least two characters for suggestions from recent alerts. The applied value matches exactly, including letter case. All types searches across entity kinds.': 'Choose a type and enter at least two characters for suggestions from recent alerts. The applied value matches exactly, including letter case. All types searches across entity kinds.',
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:107
  'Entity': 'Entity',
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:56
  'Entity type': 'Entity type',
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:70
  'Entity value': 'Entity value',
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:41
  'Filter alerts by entity': 'Filter alerts by entity',
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:79
  'Hostname, username, IP, domain, asset, or URL': 'Hostname, username, IP, domain, asset, or URL',
  // source: apps/web/src/components/alerts/EntityAlertFilter.tsx:102
  'Remove entity filter': 'Remove entity filter',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:176
  'Apply': 'Apply',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:223
  'Apply to all {count}': 'Apply to all {count}',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:113
  'Bulk triage': 'Bulk triage',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:140
  'Set severity': 'Set severity',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:123
  'Set status': 'Set status',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:98
  'The bulk triage request failed.': 'The bulk triage request failed.',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:194
  'To close in bulk, use the noise sweep — it snapshots every row first.': 'To close in bulk, use the noise sweep — it snapshots every row first.',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:157
  'Unassign': 'Unassign',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:202
  'Updated {count} alert ({summary}).': 'Updated {count} alert ({summary}).',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:203
  'Updated {count} alerts ({summary}).': 'Updated {count} alerts ({summary}).',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:128
  'leave as is': 'leave as is',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:82
  'no change': 'no change',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:213
  '{count} alert match and nothing was changed.': '{count} alert match and nothing was changed.',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:214
  '{count} alerts match and nothing was changed.': '{count} alerts match and nothing was changed.',
  // source: apps/web/src/components/alerts/BulkTriageBar.tsx:117
  '{count} selected': '{count} selected',
  // source: apps/web/src/components/alerts/AttackStory.tsx:291
  'A single source. Corroboration across sources is what raises confidence in a verdict, and there is none here.': 'A single source. Corroboration across sources is what raises confidence in a verdict, and there is none here.',
  // source: apps/web/src/components/alerts/AttackStory.tsx:197
  'Attack story': 'Attack story',
  // source: apps/web/src/components/alerts/AttackStory.tsx:272
  'Evidence': 'Evidence',
  // source: apps/web/src/components/alerts/AttackStory.tsx:217
  'No ATT&CK tactic is mapped to this alert, so there is no progression to show. That is a gap in the detection’s metadata rather than a statement about the activity.': 'No ATT&CK tactic is mapped to this alert, so there is no progression to show. That is a gap in the detection’s metadata rather than a statement about the activity.',
  // source: apps/web/src/components/alerts/AttackStory.tsx:324
  'No actions have been recommended for this alert.': 'No actions have been recommended for this alert.',
  // source: apps/web/src/components/alerts/AttackStory.tsx:276
  'No evidence source is attributable to this alert yet.': 'No evidence source is attributable to this alert yet.',
  // source: apps/web/src/components/alerts/AttackStory.tsx:261
  'One stage observed. This is a single-stage detection, not a chain — nothing has been inferred about what came before or after.': 'One stage observed. This is a single-stage detection, not a chain — nothing has been inferred about what came before or after.',
  // source: apps/web/src/components/alerts/AttackStory.tsx:211
  'Progression': 'Progression',
  // source: apps/web/src/components/alerts/AttackStory.tsx:344
  'Risk: {risk}': 'Risk: {risk}',
  // source: apps/web/src/components/alerts/AttackStory.tsx:312
  'Scored by fusion from corroboration and source reliability. Independent of severity, and not a probability that the verdict is correct.': 'Scored by fusion from corroboration and source reliability. Independent of severity, and not a probability that the verdict is correct.',
  // source: apps/web/src/components/alerts/AttackStory.tsx:366
  'Selecting an action stages it for approval. Nothing executes from this panel.': 'Selecting an action stages it for approval. Nothing executes from this panel.',
  // source: apps/web/src/components/alerts/AttackStory.tsx:362
  "{count} action staged. Submitting sends them for approval under the tenant's autonomy policy — nothing executes from this panel.": "{count} action staged. Submitting sends them for approval under the tenant's autonomy policy — nothing executes from this panel.",
  // source: apps/web/src/components/alerts/AttackStory.tsx:363
  "{count} actions staged. Submitting sends them for approval under the tenant's autonomy policy — nothing executes from this panel.": "{count} actions staged. Submitting sends them for approval under the tenant's autonomy policy — nothing executes from this panel.",
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:207
  '(optional)': '(optional)',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:297
  'Add to case': 'Add to case',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:184
  'Add to existing case': 'Add to existing case',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:84
  'Alert added to {number}': 'Alert added to {number}',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:95
  'Case title must be at least 3 characters.': 'Case title must be at least 3 characters.',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:112
  'Could not create the case. Please try again.': 'Could not create the case. Please try again.',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:129
  'Could not link the alert. Please try again.': 'Could not link the alert. Please try again.',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:258
  'Could not load open cases.': 'Could not load open cases.',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:174
  'Create new case': 'Create new case',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:140
  'Create or update case from alert': 'Create or update case from alert',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:83
  'Created {number} from alert': 'Created {number} from alert',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:248
  'Loading cases…': 'Loading cases…',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:271
  'No open cases yet — create a new one instead.': 'No open cases yet — create a new one instead.',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:272
  'No selectable open cases were returned.': 'No selectable open cases were returned.',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:238
  'Open case': 'Open case',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:121
  'Pick a case to add this alert to.': 'Pick a case to add this alert to.',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:149
  'Promote alert to case': 'Promote alert to case',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:248
  'Select a case…': 'Select a case…',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:202
  'Short case title': 'Short case title',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:194
  'Title': 'Title',
  // source: apps/web/src/components/alerts/CreateCaseModal.tsx:215
  'Why is this alert being promoted?': 'Why is this alert being promoted?',
  // source: apps/web/src/components/alerts/AlertsView.tsx:721
  '+ Create Alert': '+ Create Alert',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1102
  'ALERT': 'ALERT',
  // source: apps/web/src/components/alerts/AlertsView.tsx:835
  'Alert counts': 'Alert counts',
  // source: apps/web/src/components/alerts/AlertsView.tsx:732
  'Alert created': 'Alert created',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1078
  'Alert queue. Press J or K to move the selection, Enter to open the selected alert, Escape to close the rail.': 'Alert queue. Press J or K to move the selection, Enter to open the selected alert, Escape to close the rail.',
  // source: apps/web/src/components/alerts/AlertsView.tsx:370
  'All connectors': 'All connectors',
  // source: apps/web/src/components/alerts/AlertsView.tsx:358
  'All statuses': 'All statuses',
  // source: apps/web/src/components/alerts/AlertsView.tsx:363
  'Connector': 'Connector',
  // source: apps/web/src/components/alerts/AlertsView.tsx:379
  'Could not load connectors.': 'Could not load connectors.',
  // source: apps/web/src/components/alerts/AlertsView.tsx:726
  'Create alert': 'Create alert',
  // source: apps/web/src/components/alerts/AlertsView.tsx:399
  'Created in last {hours}h ×': 'Created in last {hours}h ×',
  // source: apps/web/src/components/alerts/AlertsView.tsx:155
  'Detection confidence: {label}': 'Detection confidence: {label}',
  // source: apps/web/src/components/alerts/AlertsView.tsx:698
  'Entities': 'Entities',
  // source: apps/web/src/components/alerts/AlertsView.tsx:213
  'False Positive': 'False Positive',
  // source: apps/web/src/components/alerts/AlertsView.tsx:223
  'HIGH': 'HIGH',
  // source: apps/web/src/components/alerts/AlertsView.tsx:227
  'LOW': 'LOW',
  // source: apps/web/src/components/alerts/AlertsView.tsx:379
  'Loading connectors…': 'Loading connectors…',
  // source: apps/web/src/components/alerts/AlertsView.tsx:225
  'MED': 'MED',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1142
  'No alerts match these filters': 'No alerts match these filters',
  // source: apps/web/src/components/alerts/AlertsView.tsx:379
  'No connectors on alerts yet.': 'No connectors on alerts yet.',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1245
  'Page size': 'Page size',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1261
  'Page {page}': 'Page {page}',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1259
  'Prev': 'Prev',
  // source: apps/web/src/components/alerts/AlertsView.tsx:725
  'Raise an alert': 'Raise an alert',
  // source: apps/web/src/components/alerts/AlertsView.tsx:677
  'Real-time security event monitoring and triage': 'Real-time security event monitoring and triage',
  // source: apps/web/src/components/alerts/AlertsView.tsx:395
  'Remove created-within-hours filter': 'Remove created-within-hours filter',
  // source: apps/web/src/components/alerts/AlertsView.tsx:405
  'Remove status filter': 'Remove status filter',
  // source: apps/web/src/components/alerts/AlertsView.tsx:385
  'Remove unresolved-only filter': 'Remove unresolved-only filter',
  // source: apps/web/src/components/alerts/AlertsView.tsx:676
  'Risk-Based Alerting · entity-centric triage queue': 'Risk-Based Alerting · entity-centric triage queue',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1091
  'Select all alerts on this page': 'Select all alerts on this page',
  // source: apps/web/src/components/alerts/AlertsView.tsx:489
  'Select {title}': 'Select {title}',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1242
  'Showing {shown} of {total}': 'Showing {shown} of {total}',
  // source: apps/web/src/components/alerts/AlertsView.tsx:409
  'Status: {status} ×': 'Status: {status} ×',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1109
  'TIME': 'TIME',
  // source: apps/web/src/components/alerts/AlertsView.tsx:837
  'Total': 'Total',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1144
  'Try another connector or clear the filters to widen the search.': 'Try another connector or clear the filters to widen the search.',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1146
  'Try another entity value or clear the filters to widen the search.': 'Try another entity value or clear the filters to widen the search.',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1147
  'Try clearing the severity, status, unresolved-only, or creation-time filters to widen the search.': 'Try clearing the severity, status, unresolved-only, or creation-time filters to widen the search.',
  // source: apps/web/src/components/alerts/AlertsView.tsx:844
  'Unresolved': 'Unresolved',
  // source: apps/web/src/components/alerts/AlertsView.tsx:389
  'Unresolved only ×': 'Unresolved only ×',
  // source: apps/web/src/components/alerts/AlertsView.tsx:683
  'View mode': 'View mode',
  // source: apps/web/src/components/alerts/AlertsView.tsx:728
  'Who reported it, what they saw, and when': 'Who reported it, what they saw, and when',
  // source: apps/web/src/components/alerts/AlertsView.tsx:412
  '{count} total': '{count} total',
  // source: apps/web/src/components/alerts/AlertsView.tsx:1251
  '{count}/page': '{count}/page',

  // ── batch B4b: the entity-risk queue and the investigation rail (2026-12-31)
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:39
  'User': 'User',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:42
  'Domain': 'Domain',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:147
  'Cannot reach the API from this browser. The entity queue is unknown, not empty.': 'Cannot reach the API from this browser. The entity queue is unknown, not empty.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:150
  'The API rejected this request as malformed, so this is a console bug rather than an outage. The entity queue is unknown, not empty.': 'The API rejected this request as malformed, so this is a console bug rather than an outage. The entity queue is unknown, not empty.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:153
  'Not authorised to read the entity-risk queue. The queue is unknown, not empty.': 'Not authorised to read the entity-risk queue. The queue is unknown, not empty.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:156
  'This deployment does not expose the entity-risk queue. Risk-Based Alerting needs the fusion service.': 'This deployment does not expose the entity-risk queue. Risk-Based Alerting needs the fusion service.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:159
  'The fusion service returned {status}. The entity queue is unknown, not empty.': 'The fusion service returned {status}. The entity queue is unknown, not empty.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:163
  'The entity-risk queue request failed with HTTP {status}. The queue is unknown, not empty.': 'The entity-risk queue request failed with HTTP {status}. The queue is unknown, not empty.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:168
  'Could not load the entity-risk queue: {detail}. The queue is unknown, not empty.': 'Could not load the entity-risk queue: {detail}. The queue is unknown, not empty.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:232
  'Alert → Incident': 'Alert → Incident',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:262
  '2026 bar ≥ 50:1': '2026 bar ≥ 50:1',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:367
  'Seen on': 'Seen on',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:375
  '{count} alert on {host}': '{count} alert on {host}',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:376
  '{count} alerts on {host}': '{count} alerts on {host}',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:424
  'Risk contributions over time for {entity}': 'Risk contributions over time for {entity}',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:509
  'Risk score': 'Risk score',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:515
  'threshold {value}': 'threshold {value}',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:520
  'Alerts (window)': 'Alerts (window)',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:537
  'Promoted to incident': 'Promoted to incident',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:588
  'View all alerts for this entity': 'View all alerts for this entity',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:591
  'Includes matching alerts outside the current risk window.': 'Includes matching alerts outside the current risk window.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:594
  'Contributing alerts': 'Contributing alerts',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:598
  'No contributions in the current decay window.': 'No contributions in the current decay window.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:698
  'Entity-risk queue unavailable:': 'Entity-risk queue unavailable:',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:700
  'No entity or alert counts are shown below.': 'No entity or alert counts are shown below.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:707
  'Active entities': 'Active entities',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:719
  'threshold {value} pts': 'threshold {value} pts',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:733
  'entity-incidents': 'entity-incidents',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:747
  'current decay window': 'current decay window',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:765
  'All entities': 'All entities',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:776
  'Promoted only': 'Promoted only',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:780
  '{count} shown': '{count} shown',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:787
  'ENTITY': 'ENTITY',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:788
  'RISK': 'RISK',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:789
  'BAND': 'BAND',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:795
  'The entity queue could not be loaded.': 'The entity queue could not be loaded.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:798
  'Treat this as unknown rather than as an empty queue — see the message above.': 'Treat this as unknown rather than as an empty queue — see the message above.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:809
  'No entities have crossed the promotion threshold yet.': 'No entities have crossed the promotion threshold yet.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:810
  'No entities are currently being tracked.': 'No entities are currently being tracked.',
  // source: apps/web/src/components/alerts/EntityRiskQueue.tsx:813
  'Decay window: 24h · half-life: 4h': 'Decay window: 24h · half-life: 4h',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:72
  'Principals': 'Principals',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:73
  'Network': 'Network',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:74
  'Workflow': 'Workflow',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:127
  'Investigation rail': 'Investigation rail',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:129
  "Couldn't load the alert envelope.": "Couldn't load the alert envelope.",
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:131
  "The alert API didn't respond. Try selecting the alert again or open the full detail view.": "The alert API didn't respond. Try selecting the alert again or open the full detail view.",
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:208
  'Story': 'Story',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:209
  'Details': 'Details',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:215
  'Investigation view': 'Investigation view',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:264
  'Close investigation rail': 'Close investigation rail',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:280
  'Investigation rail (no alert selected)': 'Investigation rail (no alert selected)',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:282
  'Select an alert to investigate': 'Select an alert to investigate',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:284
  'Click a row in the queue on the left. The rail will show the fusion narrative, related entities, recent events, and recommended actions.': 'Click a row in the queue on the left. The rail will show the fusion narrative, related entities, recent events, and recommended actions.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:327
  'Alert summary': 'Alert summary',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:346
  'risk {score}': 'risk {score}',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:355
  'Open AI deep explain drawer': 'Open AI deep explain drawer',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:356
  'Run the LLM deep-explain for this alert': 'Run the LLM deep-explain for this alert',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:27
  'Deep Explain': 'Deep Explain',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:365
  'Open full detail →': 'Open full detail →',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:418
  'Automated triage': 'Automated triage',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:421
  'Not triaged yet. Every fused alert is queued for the triage agent; if this stays empty, check the agents service.': 'Not triaged yet. Every fused alert is queued for the triage agent; if this stays empty, check the agents service.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:433
  'confidence {value}/100': 'confidence {value}/100',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:437
  'groundedness {value}': 'groundedness {value}',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:402
  'not assessed': 'not assessed',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:450
  'Cited but not present in the evidence: {list}': 'Cited but not present in the evidence: {list}',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:486
  'Source address': 'Source address',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:498
  'dataset {version}': 'dataset {version}',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:512
  'Tor exit relay': 'Tor exit relay',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:514
  'The address is published as a Tor exit relay. The originating network is not observable.': 'The address is published as a Tor exit relay. The originating network is not observable.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:517
  'VPN exit': 'VPN exit',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:519
  'The address is on a list of VPN exit nodes supplied by this tenant.': 'The address is on a list of VPN exit nodes supplied by this tenant.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:522
  'Public proxy': 'Public proxy',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:524
  'The address is on a list of open proxies supplied by this tenant.': 'The address is on a list of open proxies supplied by this tenant.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:527
  'Residential proxy': 'Residential proxy',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:529
  'The address is on a list of residential proxy exits supplied by this tenant.': 'The address is on a list of residential proxy exits supplied by this tenant.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:532
  'Hosting provider': 'Hosting provider',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:534
  'The address belongs to a cloud or hosting range, not to a consumer network.': 'The address belongs to a cloud or hosting range, not to a consumer network.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:548
  'Narrative': 'Narrative',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:569
  'Related entities': 'Related entities',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:639
  'Response runbooks': 'Response runbooks',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:642
  "The knowledge base didn't answer, so no runbook match is shown.": "The knowledge base didn't answer, so no runbook match is shown.",
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:645
  'Matching runbooks…': 'Matching runbooks…',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:648
  'No runbook, playbook or SOP in the library matches this alert.': 'No runbook, playbook or SOP in the library matches this alert.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:672
  'chunk {index}/{total}': 'chunk {index}/{total}',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:684
  'open source document': 'open source document',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:693
  'Matched on:': 'Matched on:',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:709
  'Recent events': 'Recent events',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:750
  'Event timeline — hover or focus a point to highlight its row': 'Event timeline — hover or focus a point to highlight its row',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:835
  'Business context': 'Business context',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:838
  'Tenant rules applied before triage:': 'Tenant rules applied before triage:',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:854
  '[cites: {list}]': '[cites: {list}]',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:866
  'Matches a recorded duty': 'Matches a recorded duty',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:867
  'The actor has a duty, but not for this target': 'The actor has a duty, but not for this target',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:868
  'The actor has a duty, but not for this action': 'The actor has a duty, but not for this action',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:869
  'The only matching duty has expired': 'The only matching duty has expired',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:870
  'Someone else changed the identity a duty belongs to': 'Someone else changed the identity a duty belongs to',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:871
  'No recorded duty for this actor': 'No recorded duty for this actor',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:872
  'No expected activity is recorded for this tenant': 'No expected activity is recorded for this tenant',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:873
  'The event did not carry what is needed to check': 'The event did not carry what is needed to check',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:874
  'Triage could not read the recorded duties': 'Triage could not read the recorded duties',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:878
  'source is inside the duty’s networks': 'source is inside the duty’s networks',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:879
  'source is outside the duty’s networks': 'source is outside the duty’s networks',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:880
  'source is an anonymising network': 'source is an anonymising network',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:881
  'source has a risky reputation': 'source has a risky reputation',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:882
  'source has a clean reputation': 'source has a clean reputation',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:893
  'Expected activity': 'Expected activity',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:901
  'Duty': 'Duty',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:902
  '(version {version})': '(version {version})',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:908
  'Observed': 'Observed',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:918
  'Supports: {fact}': 'Supports: {fact}',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:930
  'Contradicts: {fact}': 'Contradicts: {fact}',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:940
  'Not in the event:': 'Not in the event:',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:946
  'Corroborated and not contradicted: ranked lower in the review queue (×0.8). Severity and status are unchanged, and it never closes an alert.': 'Corroborated and not contradicted: ranked lower in the review queue (×0.8). Severity and status are unchanged, and it never closes an alert.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:947
  'Context only: review priority, severity and status are unchanged.': 'Context only: review priority, severity and status are unchanged.',
  // source: apps/web/src/components/alerts/InvestigationRail.tsx:959
  'Recommended actions': 'Recommended actions',

  // ── batch B4c: the alert explain drawer (2026-12-31)
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:186
  'Explain endpoint returned HTTP {status}': 'Explain endpoint returned HTTP {status}',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:263
  'Rate limit reached for AI explanations. Please try again in a moment.': 'Rate limit reached for AI explanations. Please try again in a moment.',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:291
  'Failed to load explanation.': 'Failed to load explanation.',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:402
  'Generated by AiSOC. Always verify before taking action.': 'Generated by AiSOC. Always verify before taking action.',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:525
  'Explain': 'Explain',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:336
  'Explain alert': 'Explain alert',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:577
  'Idle': 'Idle',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:579
  'Streaming': 'Streaming',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:580
  'Done': 'Done',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:621
  'Structured one-shot endpoint (richer context, no token streaming)': 'Structured one-shot endpoint (richer context, no token streaming)',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:623
  'Structured': 'Structured',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:630
  'NDJSON streaming fallback (structured endpoint unavailable)': 'NDJSON streaming fallback (structured endpoint unavailable)',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:632
  'Stream': 'Stream',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:664
  'What happened': 'What happened',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:666
  'Generating explanation…': 'Generating explanation…',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:680
  'OCSF mapping': 'OCSF mapping',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:684
  'Class': 'Class',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:685
  'Activity': 'Activity',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:720
  'corpus unavailable': 'corpus unavailable',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:726
  'Tactics: {tactics}': 'Tactics: {tactics}',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:780
  'Next steps': 'Next steps',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:83
  'Run playbook': 'Run playbook',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:857
  'Detection rule': 'Detection rule',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:859
  'No matching rule could be identified for this alert. The signal may have come from an ad-hoc query or a deprecated rule.': 'No matching rule could be identified for this alert. The signal may have come from an ad-hoc query or a deprecated rule.',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:872
  'Unnamed rule': 'Unnamed rule',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:883
  'Match method: {method}': 'Match method: {method}',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:885
  '{confidence} confidence': '{confidence} confidence',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:901
  'Language': 'Language',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:905
  'Rule confidence': 'Rule confidence',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:911
  'built-in': 'built-in',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:911
  'custom': 'custom',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:913
  'Matched via': 'Matched via',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:942
  'Historical false-positive rate': 'Historical false-positive rate',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:949
  '{falsePositives} of {sampleSize} resolved as FP': '{falsePositives} of {sampleSize} resolved as FP',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:956
  'low-sample': 'low-sample',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:962
  'scope={scope} · last {days}d': 'scope={scope} · last {days}d',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:993
  'Suggested actions': 'Suggested actions',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:1076
  'Summary generated by LLM (source: {source}).': 'Summary generated by LLM (source: {source}).',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:1077
  'Summary generated by LLM.': 'Summary generated by LLM.',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:1082
  'Summary is a deterministic template — {reason}.': 'Summary is a deterministic template — {reason}.',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:1083
  'Summary is a deterministic template.': 'Summary is a deterministic template.',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:1089
  'Generated {ts}': 'Generated {ts}',
  // source: apps/web/src/components/alerts/ExplainDrawer.tsx:745
  'Key evidence': 'Key evidence',

  // ── batch B4d: the alert detail view (2026-12-31)
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:51
  'High Confidence': 'High Confidence',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:57
  'Medium Confidence': 'Medium Confidence',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:63
  'Low Confidence': 'Low Confidence',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:54
  'Multiple corroborating signals; low risk of false positive.': 'Multiple corroborating signals; low risk of false positive.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:60
  'Mixed signals; review supporting evidence before action.': 'Mixed signals; review supporting evidence before action.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:66
  'Weak or partial signal; likely needs analyst validation.': 'Weak or partial signal; likely needs analyst validation.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:194
  'malicious': 'malicious',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:279
  'Detection Confidence': 'Detection Confidence',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:288
  'score {n}/100': 'score {n}/100',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:299
  'Why this score': 'Why this score',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:329
  'Investigation Ledger evidence chain': 'Investigation Ledger evidence chain',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:334
  'Open full ledger →': 'Open full ledger →',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:339
  'Loading evidence chain…': 'Loading evidence chain…',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:344
  'Evidence chain not yet available for this alert.': 'Evidence chain not yet available for this alert.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:350
  'No ledger events recorded yet — start an investigation to populate the chain.': 'No ledger events recorded yet — start an investigation to populate the chain.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:479
  'Investigation requested.': 'Investigation requested.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:480
  'Case created. Could not confirm whether the investigation started. Check the ledger before starting another run.': 'Case created. Could not confirm whether the investigation started. Check the ledger before starting another run.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:481
  'Open {label} ledger': 'Open {label} ledger',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:488
  'Could not confirm whether a case was created.': 'Could not confirm whether a case was created.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:489
  'Check cases': 'Check cases',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:489
  'before trying again.': 'before trying again.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:499
  "Promotes this alert to a case and runs the agent against it. Every prompt, tool call and piece of cited evidence is written to that case's ledger, where the run can be replayed step by step. You'll be taken to the case when it starts.": "Promotes this alert to a case and runs the agent against it. Every prompt, tool call and piece of cited evidence is written to that case's ledger, where the run can be replayed step by step. You'll be taken to the case when it starts.",
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:516
  'Starting investigation...': 'Starting investigation...',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:519
  'Start AI investigation': 'Start AI investigation',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:549
  'True Positive': 'True Positive',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:550
  'Real threat — the AI got it right or under-called it': 'Real threat — the AI got it right or under-called it',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:556
  'Not a threat — the AI over-called it': 'Not a threat — the AI over-called it',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:562
  'Expected behaviour — suppress for the same signature in future': 'Expected behaviour — suppress for the same signature in future',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:567
  'Escalate': 'Escalate',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:568
  'Needs human follow-up beyond what the agent can do': 'Needs human follow-up beyond what the agent can do',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:680
  'Was the AI right?': 'Was the AI right?',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:683
  'Your correction is written to institutional memory and re-grades similar past alerts.': 'Your correction is written to institutional memory and re-grades similar past alerts.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:688
  'current ·': 'current ·',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:728
  'Reason (optional, surfaced in institutional memory)': 'Reason (optional, surfaced in institutional memory)',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:733
  'e.g. matches our weekly vuln-scanner sweep — known benign': 'e.g. matches our weekly vuln-scanner sweep — known benign',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:750
  'Recording…': 'Recording…',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:750
  'Record correction': 'Record correction',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:755
  'memory key': 'memory key',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:765
  '{count} past alert matches this signature': '{count} past alert matches this signature',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:766
  '{count} past alerts match this signature': '{count} past alerts match this signature',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:769
  'Apply “{verdict}” to everything still selected.': 'Apply “{verdict}” to everything still selected.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:780
  'all': 'all',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:825
  'was': 'was',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:862
  'Re-disposition {count} alert': 'Re-disposition {count} alert',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:863
  'Re-disposition {count} alerts': 'Re-disposition {count} alerts',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:620
  'Recorded — {count} similar past alerts found': 'Recorded — {count} similar past alerts found',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:623
  'Recorded — institutional memory updated': 'Recorded — institutional memory updated',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:646
  'Re-dispositioned {count} past alert': 'Re-dispositioned {count} past alert',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:647
  'Re-dispositioned {count} past alerts': 'Re-dispositioned {count} past alerts',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:627
  'Failed to submit override': 'Failed to submit override',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:655
  'Failed to apply re-disposition': 'Failed to apply re-disposition',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:945
  'The server returned a different alert.': 'The server returned a different alert.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1043
  'Please try again.': 'Please try again.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1132
  'Checking current status…': 'Checking current status…',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1132
  'Saving status…': 'Saving status…',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1138
  'Could not verify the current status': 'Could not verify the current status',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1138
  'Could not save alert status': 'Could not save alert status',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1145
  'Retry status update': 'Retry status update',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1120
  'Alert status': 'Alert status',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1059
  'Alert not found': 'Alert not found',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1059
  'Couldn’t load the alert': 'Couldn’t load the alert',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1060
  'This alert is no longer available.': 'This alert is no longer available.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1060
  'Retry to load this alert again.': 'Retry to load this alert again.',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1063
  'Back to alerts': 'Back to alerts',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1071
  'Loading alert...': 'Loading alert...',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1111
  'Risk Score:': 'Risk Score:',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:910
  'Create Case': 'Create Case',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:903
  'raw': 'raw',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1233
  'Ask AiSOC about this alert': 'Ask AiSOC about this alert',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1252
  'Source Ref': 'Source Ref',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1280
  'Tactic: {tactic}': 'Tactic: {tactic}',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1290
  'Indicators of Compromise': 'Indicators of Compromise',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1302
  'AI Investigation': 'AI Investigation',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1306
  'Verdict & feedback': 'Verdict & feedback',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1310
  'AI agent?': 'AI agent?',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1318
  'Event Timeline': 'Event Timeline',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1321
  'Alert Created': 'Alert Created',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1321
  'Alert ingested from {source}': 'Alert ingested from {source}',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1322
  'Status Updated': 'Status Updated',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1322
  'Status changed to {status}': 'Status changed to {status}',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1342
  'Raw Event Data': 'Raw Event Data',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1346
  'Copy raw event data': 'Copy raw event data',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:1358
  'Find this event in the source console': 'Find this event in the source console',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:163
  'Raw event data copied': 'Raw event data copied',
  // source: apps/web/src/components/alerts/AlertDetailView.tsx:165
  'Could not copy raw event data. Select and copy the JSON manually.': 'Could not copy raw event data. Select and copy the JSON manually.',

  // ── batch B5a: the SOC operations dashboard (2026-12-31)
  // source: apps/web/src/components/dashboard/operations/OperationsDashboard.tsx:46
  'SOC operations': 'SOC operations',
  // source: apps/web/src/components/dashboard/operations/OperationsDashboard.tsx:49
  'Whether the detection pipeline is working, independent of whether it is finding anything. Every panel is driven by a live API response; a panel with no data says so rather than showing a placeholder.': 'Whether the detection pipeline is working, independent of whether it is finding anything. Every panel is driven by a live API response; a panel with no data says so rather than showing a placeholder.',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:46
  'Never synced': 'Never synced',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:54
  'never synced': 'never synced',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:61
  '{missed} intervals behind': '{missed} intervals behind',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:65
  'sync time unknown': 'sync time unknown',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:66
  'synced just now': 'synced just now',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:67
  'synced {minutes}m ago': 'synced {minutes}m ago',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:68
  'synced {hours}h ago': 'synced {hours}h ago',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:69
  'synced {days}d ago': 'synced {days}d ago',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:95
  ' · {count} errors': ' · {count} errors',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:125
  'Connector fleet': 'Connector fleet',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:128
  "Staleness measured against each connector's own poll cadence.": "Staleness measured against each connector's own poll cadence.",
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:146
  '{count} need attention': '{count} need attention',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:147
  'All {count} sources reporting': 'All {count} sources reporting',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:156
  'Fleet health unavailable': 'Fleet health unavailable',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:158
  'Connector staleness is unknown right now. Treat a quiet alert queue as unexplained until this recovers.': 'Connector staleness is unknown right now. Treat a quiet alert queue as unexplained until this recovers.',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:168
  'No connectors configured': 'No connectors configured',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:170
  'Nothing is feeding the pipeline yet, so an empty alert queue is expected.': 'Nothing is feeding the pipeline yet, so an empty alert queue is expected.',
  // source: apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:177
  'Connect a source': 'Connect a source',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:88
  'Alert posture': 'Alert posture',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:92
  'Current distribution. A snapshot, not a trend — no endpoint buckets disposition over time.': 'Current distribution. A snapshot, not a trend — no endpoint buckets disposition over time.',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:101
  'Alert statistics unavailable': 'Alert statistics unavailable',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:110
  'No alerts recorded': 'No alerts recorded',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:112
  'Severity and disposition counts populate once the pipeline promotes its first alert.': 'Severity and disposition counts populate once the pipeline promotes its first alert.',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:121
  'View all {count} alerts': 'View all {count} alerts',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:131
  'View {count} alerts created in the last 24 hours': 'View {count} alerts created in the last 24 hours',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:143
  'View {count} critical open alerts': 'View {count} critical open alerts',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:136
  'New (24h)': 'New (24h)',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:148
  'Critical open': 'Critical open',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:161
  'By severity': 'By severity',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:168
  'By disposition': 'By disposition',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:198
  'No breakdown reported.': 'No breakdown reported.',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:211
  'View {count} {label} alerts': 'View {count} {label} alerts',
  // source: apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:217
  '{label}: {count}': '{label}: {count}',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:63
  '{have} of {need}': '{have} of {need}',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:78
  'Agreement unavailable': 'Agreement unavailable',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:80
  'The autonomy policy endpoint did not answer, so no figures are shown. An agreement rate that is silently stale is worse than none.': 'The autonomy policy endpoint did not answer, so no figures are shown. An agreement rate that is silently stale is worse than none.',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:91
  'Loading agreement…': 'Loading agreement…',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:102
  'No graded decisions yet': 'No graded decisions yet',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:104
  'Agreement is measured on alerts the agent triaged in shadow mode and an analyst later closed. Enable shadow mode for an alert class in Settings, then close some alerts as usual.': 'Agreement is measured on alerts the agent triaged in shadow mode and an analyst later closed. Enable shadow mode for an alert class in Settings, then close some alerts as usual.',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:117
  '{agreed} of {answered} answered': '{agreed} of {answered} answered',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:126
  '{caught} of {support} true positives': '{caught} of {support} true positives',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:135
  '{count} of {total} labelled': '{count} of {total} labelled',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:144
  '{progress} malicious': '{progress} malicious',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:154
  'Last {days} days. {count} closure carried no disposition this platform can name and is excluded from every rate above.': 'Last {days} days. {count} closure carried no disposition this platform can name and is excluded from every rate above.',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:155
  'Last {days} days. {count} closures carried no disposition this platform can name and are excluded from every rate above.': 'Last {days} days. {count} closures carried no disposition this platform can name and are excluded from every rate above.',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:164
  'Most recent {count} decision': 'Most recent {count} decision',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:165
  'Most recent {count} decisions': 'Most recent {count} decisions',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:171
  'Agreement {agreement} ({agreed} of {answered}), recall {recall} ({caught} of {support}).': 'Agreement {agreement} ({agreed} of {answered}), recall {recall} ({caught} of {support}).',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:184
  'Scored apart from the window, because a decline that started this week is still absorbed by a month of earlier agreement.': 'Scored apart from the window, because a decline that started this week is still absorbed by a month of earlier agreement.',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:189
  'By alert class': 'By alert class',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:190
  'By source': 'By source',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:204
  'Agreement with analysts': 'Agreement with analysts',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:210
  'Measured on shadow decisions your analysts have since closed, here or in the source SIEM.': 'Measured on shadow decisions your analysts have since closed, here or in the source SIEM.',
  // source: apps/web/src/components/dashboard/operations/AgreementPanel.tsx:259
  '{rate} · {answered} answered': '{rate} · {answered} answered',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:70
  'Agent throughput and spend': 'Agent throughput and spend',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:73
  'Recorded token usage from the last {days} days of investigation runs.': 'Recorded token usage from the last {days} days of investigation runs.',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:83
  'Agent telemetry unavailable': 'Agent telemetry unavailable',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:92
  'No agent runs in this window': 'No agent runs in this window',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:94
  'Nothing has been investigated in the last {days} days, so there is no token usage to report.': 'Nothing has been investigated in the last {days} days, so there is no token usage to report.',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:102
  'Runs': 'Runs',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:103
  'LLM calls': 'LLM calls',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:104
  'Tokens': 'Tokens',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:106
  'Measured spend': 'Measured spend',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:116
  '{cost} per run on average, measured over {calls} calls.': '{cost} per run on average, measured over {calls} calls.',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:125
  'Spend not measured — the gateway reported no cost. List price for the models involved is ~{cost}.': 'Spend not measured — the gateway reported no cost. List price for the models involved is ~{cost}.',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:128
  'Spend not measured: no call in this window reported a cost.': 'Spend not measured: no call in this window reported a cost.',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:135
  'By model': 'By model',
  // source: apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:145
  '{runs} runs · {cost}': '{runs} runs · {cost}',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:77
  'Detection coverage': 'Detection coverage',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:80
  'Techniques with at least one enabled rule. A disabled rule covers nothing.': 'Techniques with at least one enabled rule. A disabled rule covers nothing.',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:88
  'Coverage unavailable': 'Coverage unavailable',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:97
  'No detection rules loaded': 'No detection rules loaded',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:98
  'Coverage is computed from the rules this tenant has enabled.': 'Coverage is computed from the rules this tenant has enabled.',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:104
  'Browse detection rules': 'Browse detection rules',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:148
  '{percent}% of the {total} techniques your rules reference have an enabled rule — coverage of your own corpus, not of ATT&CK.': '{percent}% of the {total} techniques your rules reference have an enabled rule — coverage of your own corpus, not of ATT&CK.',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:158
  'Thinnest tactics': 'Thinnest tactics',
  // source: apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:165
  '{covered}/{total} covered': '{covered}/{total} covered',
  // source: apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:42
  'Rejected events': 'Rejected events',
  // source: apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:45
  'Last {hours} hours, grouped by reason.': 'Last {hours} hours, grouped by reason.',
  // source: apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:59
  'Dead-letter counts unavailable': 'Dead-letter counts unavailable',
  // source: apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:68
  'Nothing rejected': 'Nothing rejected',
  // source: apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:70
  'Every event the pipeline received in the last {hours} hours was accepted.': 'Every event the pipeline received in the last {hours} hours was accepted.',
  // source: apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:95
  'Sample capped; counts above are complete for the window.': 'Sample capped; counts above are complete for the window.',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:55
  'waiting': 'waiting',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:57
  'waiting <1m': 'waiting <1m',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:58
  'waiting {minutes}m': 'waiting {minutes}m',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:59
  'waiting {hours}h': 'waiting {hours}h',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:60
  'waiting {days}d': 'waiting {days}d',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:86
  'Actions awaiting approval': 'Actions awaiting approval',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:89
  'Containment the agent has proposed and paused on.': 'Containment the agent has proposed and paused on.',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:94
  '{count} pending': '{count} pending',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:103
  'Approval queue unavailable': 'Approval queue unavailable',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:105
  'Pending containment actions cannot be listed. Check /responder/approvals directly.': 'Pending containment actions cannot be listed. Check /responder/approvals directly.',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:115
  'Nothing waiting on a human': 'Nothing waiting on a human',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:116
  'No response action is currently paused for approval.': 'No response action is currently paused for approval.',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:158
  'Review all {count} in the approvals queue': 'Review all {count} in the approvals queue',
  // source: apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:161
  'Open the approvals queue': 'Open the approvals queue',

  // ── batch B5c: the dashboard top level (2026-12-31)
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:62
  'Pick from {count} vendors. EDR + cloud + IAM gives the agent enough signal to start triaging.': 'Pick from {count} vendors. EDR + cloud + IAM gives the agent enough signal to start triaging.',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:63
  'Open the connector gallery →': 'Open the connector gallery →',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:69
  'Open the sample investigation': 'Open the sample investigation',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:70
  'Sample data, not tenant data: an in-flight ransomware case seeded for this demo.': 'Sample data, not tenant data: an in-flight ransomware case seeded for this demo.',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:71
  'Open the sample case →': 'Open the sample case →',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:76
  'Browse playbooks': 'Browse playbooks',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:77
  'Named runbooks for ransomware, BEC, account takeover, cloud takeover, and more.': 'Named runbooks for ransomware, BEC, account takeover, cloud takeover, and more.',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:78
  'Open the playbook gallery →': 'Open the playbook gallery →',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:85
  'Welcome to AiSOC': 'Welcome to AiSOC',
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:95
  "You're looking at a clean console. Here's how to make it useful.": "You're looking at a clean console. Here's how to make it useful.",
  // source: apps/web/src/components/dashboard/DashboardWelcome.tsx:101
  'Dismiss welcome message': 'Dismiss welcome message',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:134
  'Efficiency Report': 'Efficiency Report',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:137
  'How well raw signal converts to actionable alerts': 'How well raw signal converts to actionable alerts',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:140
  'Last {period}': 'Last {period}',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:144
  'Efficiency metrics unavailable.': 'Efficiency metrics unavailable.',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:147
  'Correlation efficiency': 'Correlation efficiency',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:148
  'Alert yield': 'Alert yield',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:149
  'ATT&CK techniques in scope': 'ATT&CK techniques in scope',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:155
  'Alerts produced per correlation instance': 'Alerts produced per correlation instance',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:161
  'Alerts produced per event of interest': 'Alerts produced per event of interest',
  // source: apps/web/src/components/dashboard/EfficiencyReport.tsx:180
  'Distinct technique IDs on your alerts or stored rules, over the ATT&CK Enterprise total': 'Distinct technique IDs on your alerts or stored rules, over the ATT&CK Enterprise total',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:215
  'Operations Funnel': 'Operations Funnel',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:218
  'Live tenant pipeline: events → correlations → alerts': 'Live tenant pipeline: events → correlations → alerts',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:175
  'Events of Interest': 'Events of Interest',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:176
  'Correlation Instances': 'Correlation Instances',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:177
  'Alerts Generated': 'Alerts Generated',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:178
  'Signal / Noise': 'Signal / Noise',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:180
  'Analyst Queue': 'Analyst Queue',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:271
  'events': 'events',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:277
  'groups': 'groups',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:283
  'alerts': 'alerts',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:290
  'decided verdicts': 'decided verdicts',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:298
  'acknowledged alerts': 'acknowledged alerts',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:224
  'Funnel metrics unavailable': 'Funnel metrics unavailable',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:105
  'no baseline': 'no baseline',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:147
  'not measured · no {unit}': 'not measured · no {unit}',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:227
  'SWR will keep retrying every 4s; refresh the page if it persists.': 'SWR will keep retrying every 4s; refresh the page if it persists.',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:29
  'Ingest': 'Ingest',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:30
  'Normalize': 'Normalize',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:31
  'Fuse': 'Fuse',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:32
  'Correlate': 'Correlate',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:33
  'Alert': 'Alert',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:37
  'Connector → raw events': 'Connector → raw events',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:39
  'Alert fusion': 'Alert fusion',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:40
  'Cross-source correlation': 'Cross-source correlation',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:41
  'Final alert emission': 'Final alert emission',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:89
  'Not instrumented on this stage yet': 'Not instrumented on this stage yet',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:152
  'Backlog': 'Backlog',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:90
  'n/a': 'n/a',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:209
  'status unknown': 'status unknown',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:143
  'status {status}': 'status {status}',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:246
  'unavailable': 'unavailable',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:239
  'Pipeline Health': 'Pipeline Health',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:242
  'Ingest → normalize → fuse → correlate → alert': 'Ingest → normalize → fuse → correlate → alert',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:264
  'stage unavailable': 'stage unavailable',
  // source: apps/web/src/components/dashboard/PipelineHealth.tsx:264
  'not reported': 'not reported',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:158
  'just now': 'just now',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:159
  '{count}s ago': '{count}s ago',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:161
  '{count}m ago': '{count}m ago',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:163
  '{count}h ago': '{count}h ago',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:165
  '{count}d ago': '{count}d ago',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:212
  'Security event received': 'Security event received',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:182
  'Demo': 'Demo',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:186
  'Reconnecting…': 'Reconnecting…',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:188
  'Connected': 'Connected',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:189
  'Connecting…': 'Connecting…',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:190
  'Offline': 'Offline',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:306
  'Showing seeded sample events, not tenant data': 'Showing seeded sample events, not tenant data',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:307
  'WebSocket: {status}': 'WebSocket: {status}',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:293
  'Live Feed': 'Live Feed',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:318
  'No alerts yet. Fused alerts stream in here as your connectors poll and detections fire.': 'No alerts yet. Fused alerts stream in here as your connectors poll and detections fire.',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:319
  'Not receiving events. This panel streams fused alerts from the realtime service; check that it is running and reachable.': 'Not receiving events. This panel streams fused alerts from the realtime service; check that it is running and reachable.',
  // source: apps/web/src/components/dashboard/LiveFeedPanel.tsx:346
  'Open alert {id}': 'Open alert {id}',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:319
  'SOC Performance Metrics': 'SOC Performance Metrics',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:330
  'SOC metrics unavailable:': 'SOC metrics unavailable:',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:331
  '{error}. No figures are shown below; they will populate once the API recovers.': '{error}. No figures are shown below; they will populate once the API recovers.',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:337
  'No SOC performance data yet': 'No SOC performance data yet',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:338
  'MTTD, MTTR, escalation and false-positive rates are computed from closed cases. They appear once the first investigations complete.': 'MTTD, MTTR, escalation and false-positive rates are computed from closed cases. They appear once the first investigations complete.',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:371
  'Escalation Rate': 'Escalation Rate',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:374
  'gate decisions': 'gate decisions',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:380
  'False Positive Rate': 'False Positive Rate',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:389
  'Alert Volume ({period})': 'Alert Volume ({period})',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:393
  'Cases Opened ({period})': 'Cases Opened ({period})',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:397
  'Cases Closed ({period})': 'Cases Closed ({period})',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:402
  'Analyst Overrides ({period})': 'Analyst Overrides ({period})',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:416
  '{count} AI disposition not overridden': '{count} AI disposition not overridden',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:417
  '{count} AI dispositions not overridden': '{count} AI dispositions not overridden',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:428
  'Agent Confidence Calibration (30d)': 'Agent Confidence Calibration (30d)',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:431
  'Predicted confidence vs. actual true-positive rate. Diagonal alignment indicates well-calibrated confidence.': 'Predicted confidence vs. actual true-positive rate. Diagonal alignment indicates well-calibrated confidence.',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:439
  'ATT&CK Technique Heatmap': 'ATT&CK Technique Heatmap',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:487
  'Investigation Cost Telemetry (30d)': 'Investigation Cost Telemetry (30d)',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:490
  'Tokens · Latency · Spend per model, aggregated across runs': 'Tokens · Latency · Spend per model, aggregated across runs',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:494
  'Source of truth for TCO transparency. Per-run breakdowns are available on each investigation detail view.': 'Source of truth for TCO transparency. Per-run breakdowns are available on each investigation detail view.',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:499
  'Cost telemetry unavailable:': 'Cost telemetry unavailable:',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:500
  '{error}. No spend figures are shown until the API recovers.': '{error}. No spend figures are shown until the API recovers.',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:508
  'No investigation runs with cost telemetry in the last 30 days.': 'No investigation runs with cost telemetry in the last 30 days.',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:515
  'Total Spend': 'Total Spend',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:526
  'LLM Calls': 'LLM Calls',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:535
  'Avg Latency/Call': 'Avg Latency/Call',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:556
  'Prompt Tokens': 'Prompt Tokens',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:557
  'Completion Tokens': 'Completion Tokens',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:558
  'Spend': 'Spend',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:559
  'Share': 'Share',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:613
  'Not enough labeled investigations to compute calibration yet.': 'Not enough labeled investigations to compute calibration yet.',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:624
  'Confidence Bin': 'Confidence Bin',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:625
  'Predicted vs Actual TP Rate': 'Predicted vs Actual TP Rate',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:626
  'Actual': 'Actual',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:651
  'Predicted {lo}-{hi}%; actual TP rate {rate}%; {count} samples': 'Predicted {lo}-{hi}%; actual TP rate {rate}%; {count} samples',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:238
  'No ATT&CK data available.': 'No ATT&CK data available.',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:257
  '{technique}: {count} alerts': '{technique}: {count} alerts',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:138
  'not measured · no closures in {window}': 'not measured · no closures in {window}',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:151
  'mean of {count} over {window}': 'mean of {count} over {window}',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:192
  'not measured · no {label} in {window}': 'not measured · no {label} in {window}',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:204
  'over {count} {label} in {window}': 'over {count} {label} in {window}',
  // source: apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:146
  'hrs': 'hrs',

  // ── batch B5d: DashboardView, the last dashboard top level (2026-12-31)
  // source: apps/web/src/components/dashboard/DashboardView.tsx:115
  'Dashboard encountered an error. Please refresh.': 'Dashboard encountered an error. Please refresh.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:272
  '{label} trend over the selected window': '{label} trend over the selected window',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:346
  'Could not load this panel': 'Could not load this panel',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:347
  'The metrics API did not respond. Nothing is rendered here rather than a placeholder number.': 'The metrics API did not respond. Nothing is rendered here rather than a placeholder number.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:357
  'Not loaded yet': 'Not loaded yet',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:358
  'Waiting on the metrics API. This panel will say what it found once it answers.': 'Waiting on the metrics API. This panel will say what it found once it answers.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:476
  'Dashboard widget: {id}': 'Dashboard widget: {id}',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:448
  'Drag to reorder': 'Drag to reorder',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:596
  'no source has produced an alert yet': 'no source has produced an alert yet',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:598
  '{names} +{count} more': '{names} +{count} more',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:749
  'Security Operations Center': 'Security Operations Center',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:751
  'Entity-risk alerting, confidence-scored triage, and {count} connected sources': 'Entity-risk alerting, confidence-scored triage, and {count} connected sources',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:770
  'Active Alerts': 'Active Alerts',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:772
  '{count} in last {period}': '{count} in last {period}',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:780
  'Critical Active': 'Critical Active',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:782
  '{count} resolved': '{count} resolved',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:787
  'Open Cases': 'Open Cases',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:789
  '{inProgress} in progress · {opened} opened / {closed} closed (7d)': '{inProgress} in progress · {opened} opened / {closed} closed (7d)',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:811
  'not measured · no cases closed': 'not measured · no cases closed',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:812
  'Mean time to resolve': 'Mean time to resolve',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:642
  'Total Connectors': 'Total Connectors',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:835
  'Severity distribution ({period})': 'Severity distribution ({period})',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:838
  'Alert severity distribution': 'Alert severity distribution',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:839
  'No alerts in the last {period}': 'No alerts in the last {period}',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:876
  'No alerts in the last {window}': 'No alerts in the last {window}',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:855
  'No dashboard metrics yet': 'No dashboard metrics yet',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:856
  'Connect a data source to start populating alert, case and MTTR counters.': 'Connect a data source to start populating alert, case and MTTR counters.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:879
  'The volume curve plots alert counts once alerts start arriving.': 'The volume curve plots alert counts once alerts start arriving.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:884
  'Severity Breakdown': 'Severity Breakdown',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:905
  'No severity data': 'No severity data',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:906
  'Severity counts appear once the API returns alert metrics.': 'Severity counts appear once the API returns alert metrics.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:916
  'Top MITRE ATT&CK Tactics': 'Top MITRE ATT&CK Tactics',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:932
  'No tactic coverage yet': 'No tactic coverage yet',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:933
  'Ranks ATT&CK tactics by alert count. Alerts tagged only with technique IDs are counted under MITRE coverage in SOC Performance instead.': 'Ranks ATT&CK tactics by alert count. Alerts tagged only with technique IDs are counted under MITRE coverage in SOC Performance instead.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:938
  'Connected Sources': 'Connected Sources',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:944
  'No sources connected': 'No sources connected',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:945
  'Connect a data source and its event volume appears here.': 'Connect a data source and its event volume appears here.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:951
  'Go to connectors': 'Go to connectors',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:989
  'SOC Performance': 'SOC Performance',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:991
  'Outcome metrics, agent calibration, and technique coverage. Auto-computed every 30s.': 'Outcome metrics, agent calibration, and technique coverage. Auto-computed every 30s.',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:1005
  'Dashboard metrics unavailable': 'Dashboard metrics unavailable',
  // source: apps/web/src/components/dashboard/DashboardView.tsx:1010
  'Panels below are blank rather than showing placeholder figures. Retrying every 4s.': 'Panels below are blank rather than showing placeholder figures. Retrying every 4s.',
  // source: apps/web/src/components/dashboard/FunnelKpiBar.tsx:305
  //   The `unit` under the Analyst Queue tile (B5c surface). `Open` is
  //   ctx-only, so the count reading carries its own label rather than a
  //   bare entry: 「未结」, the value of `Open||case`.
  'Open||dashboard': 'Open',

  // ── batch B6a: the first six agentic panels (2026-12-31)
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:44
  'Attack timeline': 'Attack timeline',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:9
  'Contained, and it did nothing after': 'Contained, and it did nothing after',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:10
  'Contained, but it kept acting': 'Contained, but it kept acting',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:70
  'Decoys are not deployed here, so decoy touches cannot be shown.': 'Decoys are not deployed here, so decoy touches cannot be shown.',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:31
  'Loading the timeline…': 'Loading the timeline…',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:11
  'Not contained': 'Not contained',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:46
  'The agent and our response, on one clock': 'The agent and our response, on one clock',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:37
  'The timeline could not be loaded.': 'The timeline could not be loaded.',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:36
  'The timeline could not be loaded: {detail}.': 'The timeline could not be loaded: {detail}.',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:78
  'agent': 'agent',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:53
  'first contained {duration} after it first acted, by which point it had reached {stage}': 'first contained {duration} after it first acted, by which point it had reached {stage}',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:17
  'h': 'h',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:61
  'it reached {stage} and nothing contained it': 'it reached {stage} and nothing contained it',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:66
  'machine speed': 'machine speed',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:16
  'min': 'min',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:55
  'no named stage': 'no named stage',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:15
  's': 's',
  // source: apps/web/src/components/agentic/AgentTimeline.tsx:78
  'us': 'us',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:10
  'A machine, not shown to reason': 'A machine, not shown to reason',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:68
  'Against': 'Against',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:11
  'Cannot tell': 'Cannot tell',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:67
  'For': 'For',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:32
  'Is this an AI agent?': 'Is this an AI agent?',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:9
  'Probably an AI agent': 'Probably an AI agent',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:51
  'The verdict could not be loaded.': 'The verdict could not be loaded.',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:50
  'The verdict could not be loaded: {detail}.': 'The verdict could not be loaded: {detail}.',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:43
  'Weighing the evidence…': 'Weighing the evidence…',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:71
  'What would change this': 'What would change this',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:8
  'Yes, an AI agent': 'Yes, an AI agent',
  // source: apps/web/src/components/agentic/AgentVerdict.tsx:12
  'Your own authorised test': 'Your own authorised test',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:18
  'AI service with no login by default': 'AI service with no login by default',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:92
  'Agent-reachable exposure': 'Agent-reachable exposure',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:95
  'An attack agent sweeps your whole external surface in minutes and spends its time where a service answers without a login, takes a guessed password, or carries a vulnerability that is already being exploited. Each internet-facing asset is scored by that, and every point shows its reason.': 'An attack agent sweeps your whole external surface in minutes and spends its time where a service answers without a login, takes a guessed password, or carries a vulnerability that is already being exploited. Each internet-facing asset is scored by that, and every point shows its reason.',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:99
  'Could not read the exposure score: {detail}': 'Could not read the exposure score: {detail}',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:25
  'EPSS 0.5 or more': 'EPSS 0.5 or more',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:127
  'No vulnerability findings are loaded, so these scores cover what each asset answers on and nothing about what it runs. Connect a vulnerability scanner to score exploited findings.': 'No vulnerability findings are loaded, so these scores cover what each asset answers on and nothing about what it runs. Connect a vulnerability scanner to score exploited findings.',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:107
  'Open attack surface discovery': 'Open attack surface discovery',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:93
  'What an agent gets from reaching you': 'What an agent gets from reaching you',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:54
  'Why {value} scores {score}': 'Why {value} scores {score}',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:27
  'answered without a login (swept)': 'answered without a login (swept)',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:26
  'asset criticality': 'asset criticality',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:24
  'critical CVSS': 'critical CVSS',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:21
  'database listener': 'database listener',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:23
  'exploited vulnerability': 'exploited vulnerability',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:49
  'not in the asset inventory': 'not in the asset inventory',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:20
  'remote access': 'remote access',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:19
  'service with no login by default': 'service with no login by default',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:22
  'web or API': 'web or API',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:119
  '{count} critical': '{count} critical',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:120
  '{count} high': '{count} high',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:115
  '{count} internet-facing asset': '{count} internet-facing asset',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:115
  '{count} internet-facing assets': '{count} internet-facing assets',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:122
  '{count} low': '{count} low',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:123
  '{count} matched to the asset inventory': '{count} matched to the asset inventory',
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:121
  '{count} medium': '{count} medium',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:209
  'AI attack agents: training lab': 'AI attack agents: training lab',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:233
  'All drills': 'All drills',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:218
  'Back to AI attack agents': 'Back to AI attack agents',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:55
  'Containment scenario': 'Containment scenario',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:57
  'Deciding evidence': 'Deciding evidence',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:212
  'Drills on what an AI attack agent looks like and what to do about it. The scenarios are synthetic and say so; to replay your own closed incidents, use': 'Drills on what an AI attack agent looks like and what to do about it. The scenarios are synthetic and say so; to replay your own closed incidents, use',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:126
  'Evidence (tick what decided it)': 'Evidence (tick what decided it)',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:56
  'First action': 'First action',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:54
  'Is it an AI agent?': 'Is it an AI agent?',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:103
  'Loading the drill…': 'Loading the drill…',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:225
  'Loading the lab…': 'Loading the lab…',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:67
  'Score: {score} / 100': 'Score: {score} / 100',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:183
  'Submit answers': 'Submit answers',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:102
  'The drill could not be loaded.': 'The drill could not be loaded.',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:223
  'The lab could not be loaded.': 'The lab could not be loaded.',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:120
  'Training scenario: synthetic data, written to teach.': 'Training scenario: synthetic data, written to teach.',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:188
  'Your answers could not be scored: {detail}': 'Your answers could not be scored: {detail}',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:63
  'Your result': 'Your result',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:254
  'best {score}/100': 'best {score}/100',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:60
  'no answer': 'no answer',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:255
  'not tried': 'not tried',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:60
  'nothing': 'nothing',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:112
  'the answer could not be scored': 'the answer could not be scored',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:214
  'training mode': 'training mode',
  // source: apps/web/src/components/agentic/TrainingLab.tsx:75
  '{part}: {points}/{total} (you said {given}; the answer is {expected})': '{part}: {points}/{total} (you said {given}; the answer is {expected})',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:212
  'API endpoints nobody declared': 'API endpoints nobody declared',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:214
  'An agent finds the endpoints a team forgot by asking for them thousands of times a minute. These are the API endpoints your request logs saw in the last week, compared with the endpoints you say you serve. Undeclared ones, and ones an AI agent asked for, come first.': 'An agent finds the endpoints a team forgot by asking for them thousands of times a minute. These are the API endpoints your request logs saw in the last week, compared with the endpoints you say you serve. Undeclared ones, and ones an AI agent asked for, come first.',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:93
  'Close {prefix} at the edge for 24 h': 'Close {prefix} at the edge for 24 h',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:92
  'Closing…': 'Closing…',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:218
  'Could not read shadow APIs: {detail}': 'Could not read shadow APIs: {detail}',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:82
  'Declaring…': 'Declaring…',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:42
  'Edge rule {state}.': 'Edge rule {state}.',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:170
  'Host for the document': 'Host for the document',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:169
  'Host, when the document names none': 'Host, when the document names none',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:153
  'Import an OpenAPI document': 'Import an OpenAPI document',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:179
  'Import paths': 'Import paths',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:179
  'Importing…': 'Importing…',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:82
  'It is ours: declare it': 'It is ours: declare it',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:103
  'Not done: {detail}': 'Not done: {detail}',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:224
  'Not measured: {detail}': 'Not measured: {detail}',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:162
  'OpenAPI document': 'OpenAPI document',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:161
  'Paste an OpenAPI 3 or Swagger 2 document (JSON)': 'Paste an OpenAPI 3 or Swagger 2 document (JSON)',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:248
  'Request URLs reached the lake, but none were API-shaped or sensitive paths.': 'Request URLs reached the lake, but none were API-shaped or sensitive paths.',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:211
  'Shadow APIs': 'Shadow APIs',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:126
  'That is not JSON. Paste the OpenAPI document as JSON.': 'That is not JSON. Paste the OpenAPI document as JSON.',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:243
  'Your API inventory is empty, so every endpoint reads as undeclared. Import your OpenAPI documents below, or declare an endpoint from its row.': 'Your API inventory is empty, so every endpoint reads as undeclared. Import your OpenAPI documents below, or declare an endpoint from its row.',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:54
  'declared': 'declared',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:54
  'undeclared': 'undeclared',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:134
  '{added} added, {already} already declared, on {hosts}.': '{added} added, {already} already declared, on {hosts}.',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:238
  '{count} asked for by an AI agent': '{count} asked for by an AI agent',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:70
  '{count} refused': '{count} refused',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:63
  '{count} request from an AI agent': '{count} request from an AI agent',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:69
  '{count} requests': '{count} requests',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:63
  '{count} requests from an AI agent': '{count} requests from an AI agent',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:239
  '{count} sensitive': '{count} sensitive',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:71
  '{count}+ sources': '{count}+ sources',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:232
  '{shadow} of {total} endpoint undeclared': '{shadow} of {total} endpoint undeclared',
  // source: apps/web/src/components/agentic/ShadowApisPanel.tsx:233
  '{shadow} of {total} endpoints undeclared': '{shadow} of {total} endpoints undeclared',
  // source: apps/web/src/components/agentic/ReadinessPanel.tsx:27
  'Measuring readiness…': 'Measuring readiness…',
  // source: apps/web/src/components/agentic/ReadinessPanel.tsx:61
  'Next: {step}': 'Next: {step}',
  // source: apps/web/src/components/agentic/ReadinessPanel.tsx:30
  'Readiness against AI attack agents': 'Readiness against AI attack agents',
  // source: apps/web/src/components/agentic/ReadinessPanel.tsx:26
  'Readiness could not be measured.': 'Readiness could not be measured.',
  // source: apps/web/src/components/agentic/ReadinessPanel.tsx:40
  '{stage}, over {measured} of {total} dimensions measured': '{stage}, over {measured} of {total} dimensions measured',

  // ── addendum B6a-b: internet-facing (closing unit B, 2026-12-31)
  // source: apps/web/src/components/agentic/AgentExposurePanel.tsx:17 — FACTOR_LABEL.internet_facing,
  // rendered by :61 t2(FACTOR_LABEL[r.factor]); scan_en/map_values missed it
  // (value has no space and does not start uppercase) — see §3.7 3.7a.
  'internet-facing': 'internet-facing',

  // ── batch B6b: the remaining agentic panels (2027-01-01)
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:18
  'Preview': 'Preview',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:23
  'Nothing runs.': 'Nothing runs.',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:24
  'The plan is attached to the alert; nothing is touched.': 'The plan is attached to the alert; nothing is touched.',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:25
  'The chosen actions run, behind the approval if one is required.': 'The chosen actions run, behind the approval if one is required.',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:208
  'edited after signing; stands nothing down': 'edited after signing; stands nothing down',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:209
  'scheduled': 'scheduled',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:213
  'ended': 'ended',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:216
  'ended early': 'ended early',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:415
  'Ahead of the attacker': 'Ahead of the attacker',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:416
  'Behind the attacker': 'Behind the attacker',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:417
  'Ran, touched nothing': 'Ran, touched nothing',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:418
  'Pace not measured': 'Pace not measured',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:497
  'in place': 'in place',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:498
  'waiting for an analyst': 'waiting for an analyst',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:499
  'previewed only': 'previewed only',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:500
  'not placed': 'not placed',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:501
  'being removed': 'being removed',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:502
  'removed': 'removed',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:503
  'removal waiting for an analyst': 'removal waiting for an analyst',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:504
  'removal failed': 'removal failed',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:88
  'Mode': 'Mode',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:108
  'Actions for {label}': 'Actions for {label}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:126
  'Require approval': 'Require approval',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:129
  'Approval waits': 'Approval waits',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:146
  'Escalate to admins after': 'Escalate to admins after',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:165
  'Release blocks after': 'Release blocks after',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:141
  'Approval minutes for {label}': 'Approval minutes for {label}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:159
  'Escalation minutes for {label}': 'Escalation minutes for {label}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:177
  'Block release minutes for {label}': 'Block release minutes for {label}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:197
  'Not saved: {detail}': 'Not saved: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:337
  'Authorised tests': 'Authorised tests',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:339
  'A red-team or purple-team run looks like the intrusion it rehearses. Register its networks, targets and window, and containment stands down for alerts inside that scope. The scope is signed when it is registered; a test edited afterwards stands nothing down.': 'A red-team or purple-team run looks like the intrusion it rehearses. Register its networks, targets and window, and containment stands down for alerts inside that scope. The scope is signed when it is registered; a test edited afterwards stands nothing down.',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:343
  'Tests could not be loaded: {detail}': 'Tests could not be loaded: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:351
  '{tester} · {sources} → {targets} · {starts} to {ends}': '{tester} · {sources} → {targets} · {starts} to {ends}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:364
  'End now': 'End now',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:371
  'No tests registered.': 'No tests registered.',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:375
  'Not ended: {detail}': 'Not ended: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:270
  'Register an authorised test': 'Register an authorised test',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:277
  'Tester': 'Tester',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:280
  'Source networks, e.g. 192.0.2.0/24': 'Source networks, e.g. 192.0.2.0/24',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:287
  'Targets, e.g. web-*, staging.example.com': 'Targets, e.g. web-*, staging.example.com',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:276
  'Test name': 'Test name',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:281
  'Source networks': 'Source networks',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:288
  'Target patterns': 'Target patterns',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:293
  'Starts': 'Starts',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:297
  'Ends': 'Ends',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:306
  'Registering…': 'Registering…',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:306
  'Register test': 'Register test',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:310
  'Not registered: {detail}': 'Not registered: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:394
  'Block on {target} releases {when}': 'Block on {target} releases {when}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:399
  'Block on {target} released': 'Block on {target} released',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:401
  'Release of {target} waits for an analyst': 'Release of {target} waits for an analyst',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:403
  'Release of {target} previewed only': 'Release of {target} previewed only',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:405
  'Release of {target} failed: {detail}': 'Release of {target} failed: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:407
  'no detail': 'no detail',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:410
  'Block on {target} must be removed by hand': 'Block on {target} must be removed by hand',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:437
  'Faster than the attacker?': 'Faster than the attacker?',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:429
  'Containment speed could not be loaded: {detail}': 'Containment speed could not be loaded: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:436
  'Containment speed': 'Containment speed',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:441
  "No live containment has run in {days} days. Each live run is set against the attacker's own pace: the time it takes to move from one stage of its attack story to the next.": "No live containment has run in {days} days. Each live run is set against the attacker's own pace: the time it takes to move from one stage of its attack story to the next.",
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:448
  '{contained} of {runs} live run contained': '{contained} of {runs} live run contained',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:448
  '{contained} of {runs} live runs contained': '{contained} of {runs} live runs contained',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:453
  'median {duration} from activity to contained': 'median {duration} from activity to contained',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:458
  "{ahead} of {measured} ahead of the attacker's pace": "{ahead} of {measured} ahead of the attacker's pace",
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:459
  "attacker's pace not measured yet": "attacker's pace not measured yet",
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:465
  'Contained in': 'Contained in',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:466
  'Attacker per stage': 'Attacker per stage',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:475
  'not contained': 'not contained',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:610
  'Edge rules': 'Edge rules',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:611
  'At the edge': 'At the edge',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:613
  'Client fingerprint blocks (from an agent above) and virtual patches that close a path being exploited on one host until a fix ships. Both are Cloudflare custom rules, placed through the same approvals as any response action, and removed by the rule the edge returned.': 'Client fingerprint blocks (from an agent above) and virtual patches that close a path being exploited on one host until a fix ships. Both are Cloudflare custom rules, placed through the same approvals as any response action, and removed by the rule the edge returned.',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:617
  'Edge rules could not be loaded: {detail}': 'Edge rules could not be loaded: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:623
  'Fingerprint': 'Fingerprint',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:623
  'Virtual patch': 'Virtual patch',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:629
  '{state}, until {when}': '{state}, until {when}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:627
  '{state}: {detail}': '{state}: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:644
  'Nothing placed at the edge.': 'Nothing placed at the edge.',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:648
  'Not removed: {detail}': 'Not removed: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:548
  'Close a path at the edge': 'Close a path at the edge',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:554
  'Host, e.g. shop.example.com': 'Host, e.g. shop.example.com',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:555
  'Path, e.g. /api/upload': 'Path, e.g. /api/upload',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:558
  'Methods (all when empty)': 'Methods (all when empty)',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:563
  'Why': 'Why',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:555
  'Path': 'Path',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:559
  'Methods': 'Methods',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:570
  'Hours': 'Hours',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:565
  'Remove after': 'Remove after',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:574
  '(empty: until removed)': '(empty: until removed)',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:582
  'Close this path': 'Close this path',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:586
  'Not closed: {detail}': 'Not closed: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:663
  '{live} scenario live · {preview} in preview · {off} off': '{live} scenario live · {preview} in preview · {off} off',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:663
  '{live} scenarios live · {preview} in preview · {off} off': '{live} scenarios live · {preview} in preview · {off} off',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:682
  'Containment': 'Containment',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:683
  'Containment at machine speed': 'Containment at machine speed',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:685
  "An agent reaches its next stage in minutes. Each scenario below is off until you turn it on, runs only the actions you tick, and needs the deployment's alert-triggered playbooks switched on as well.": "An agent reaches its next stage in minutes. Each scenario below is off until you turn it on, runs only the actions you tick, and needs the deployment's alert-triggered playbooks switched on as well.",
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:689
  'Containment settings could not be loaded: {detail}': 'Containment settings could not be loaded: {detail}',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:694
  'Loading containment settings…': 'Loading containment settings…',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:8
  'answers without a login': 'answers without a login',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:9
  'high exposure': 'high exposure',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:10
  'undeclared endpoint': 'undeclared endpoint',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:72
  "Attacker's-eye view": "Attacker's-eye view",
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:92
  'Interval in hours': 'Interval in hours',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:130
  'Latest snapshot': 'Latest snapshot',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:73
  'What an agent would find, re-read on a schedule': 'What an agent would find, re-read on a schedule',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:75
  'An agent re-reads your surface continuously, so a service that starts answering without a login is found the day it appears. This re-reads the same surface (high exposure, services open without a login, undeclared endpoints an agent asked for) and raises an alert for each thing that was not there last time. It reads; it never attacks.': 'An agent re-reads your surface continuously, so a service that starts answering without a login is found the day it appears. This re-reads the same surface (high exposure, services open without a login, undeclared endpoints an agent asked for) and raises an alert for each thing that was not there last time. It reads; it never attacks.',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:84
  'On': 'On',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:86
  'every': 'every',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:99
  'Turn on': 'Turn on',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:102
  'Take a snapshot now': 'Take a snapshot now',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:111
  'Baseline taken: {count} item. Changes from here raise alerts.': 'Baseline taken: {count} item. Changes from here raise alerts.',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:112
  'Baseline taken: {count} items. Changes from here raise alerts.': 'Baseline taken: {count} items. Changes from here raise alerts.',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:115
  '{added} new (an alert each), {gone} gone, {items} in all.': '{added} new (an alert each), {gone} gone, {items} in all.',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:122
  '{view}: {value}.': '{view}: {value}.',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:127
  'No snapshot yet. The first one is the baseline and raises nothing.': 'No snapshot yet. The first one is the baseline and raises nothing.',
  // source: apps/web/src/components/agentic/AttackerViewPanel.tsx:139
  'The latest snapshot found nothing an agent would reach first.': 'The latest snapshot found nothing an agent would reach first.',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:9
  'asks for a login': 'asks for a login',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:10
  'did not answer': 'did not answer',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:11
  'answered as something else': 'answered as something else',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:12
  'not probed': 'not probed',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:68
  'Missing-login sweep': 'Missing-login sweep',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:69
  'Services that answer without a login': 'Services that answer without a login',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:72
  'For each port discovery found open where a service with no login by default listens ({services}), the sweep asks one read-only question without a credential. It never tries a password and never probes a private address.': 'For each port discovery found open where a service with no login by default listens ({services}), the sweep asks one read-only question without a credential. It never tries a password and never probes a private address.',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:78
  'Active probing is off for this deployment, so the scores above use what usually listens on each port. An operator turns it on with AISOC_EASM_ACTIVE_SCAN_ENABLED.': 'Active probing is off for this deployment, so the scores above use what usually listens on each port. An operator turns it on with AISOC_EASM_ACTIVE_SCAN_ENABLED.',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:89
  'Asking…': 'Asking…',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:89
  'Run the sweep': 'Run the sweep',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:51
  'Nothing to ask: discovery has recorded no open port that one of these services listens on.': 'Nothing to ask: discovery has recorded no open port that one of these services listens on.',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:52
  '{checked} checked, {open} answered without a login.': '{checked} checked, {open} answered without a login.',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:54
  '{count} more were over the limit.': '{count} more were over the limit.',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:100
  'The sweep did not run: {detail}': 'The sweep did not run: {detail}',
  // source: apps/web/src/components/agentic/AuthSweepPanel.tsx:120
  'No sweep has run for this tenant yet.': 'No sweep has run for this tenant yet.',
  // source: apps/web/src/components/agentic/ContainmentPanel.tsx:153 (ctx=expiry)
  'never||expiry': 'never',

  // ── batch B6c: exposed secrets and the executive briefing (2027-01-01)
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:29
  'No verb here takes this kind away; rotate it at its provider.': 'No verb here takes this kind away; rotate it at its provider.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:56
  'Take away {secret} {number}': 'Take away {secret} {number}',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:68
  'Target for alert {number}': 'Target for alert {number}',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:77
  '{field} for alert {number}': '{field} for alert {number}',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:88
  'Sending…': 'Sending…',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:89
  '{capability} on {vendor}': '{capability} on {vendor}',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:94
  'Cannot be undone.': 'Cannot be undone.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:96
  'No {vendor} integration yet.': 'No {vendor} integration yet.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:12
  'Taken away.': 'Taken away.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:13
  'Accepted by the provider; the outcome is not known yet.': 'Accepted by the provider; the outcome is not known yet.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:14
  'Waiting for an analyst to approve it.': 'Waiting for an analyst to approve it.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:15
  'Previewed only: this tenant does not let actions execute.': 'Previewed only: this tenant does not let actions execute.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:16
  'No integration for this provider is configured.': 'No integration for this provider is configured.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:105
  'Not sent: {detail}': 'Not sent: {detail}',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:132
  'Exposed secrets': 'Exposed secrets',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:133
  'Exposed secrets an agent can find': 'Exposed secrets an agent can find',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:136
  "An agent's first minutes go on reading what is public. This reads your GitHub organisation's open secret-scanning alerts (GitHub is asked not to send the secrets themselves) and puts first the ones an agent can reach: leaked in public, or still accepted by the provider.": "An agent's first minutes go on reading what is public. This reads your GitHub organisation's open secret-scanning alerts (GitHub is asked not to send the secrets themselves) and puts first the ones an agent can reach: leaked in public, or still accepted by the provider.",
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:141
  'Read secret-scanning alerts': 'Read secret-scanning alerts',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:149
  'GitHub organisation': 'GitHub organisation',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:159
  'Read alerts': 'Read alerts',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:164
  'Could not read: {detail}': 'Could not read: {detail}',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:169
  'The alerts were not read ({status}): {reason}. This is not a statement that nothing is exposed.': 'The alerts were not read ({status}): {reason}. This is not a statement that nothing is exposed.',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:179
  '{reachable} of {open} open secrets reachable by an agent · {leaked} leaked in public · {active} still accepted · {containable} can be taken away from here': '{reachable} of {open} open secrets reachable by an agent · {leaked} leaked in public · {active} still accepted · {containable} can be taken away from here',
  // source: apps/web/src/components/agentic/ExposedSecretsPanel.tsx:190
  'No open secret-scanning alerts in {org}.': 'No open secret-scanning alerts in {org}.',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:13
  '{count} seconds': '{count} seconds',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:14
  '{count} minutes': '{count} minutes',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:15
  '{count} hours': '{count} hours',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:52
  'AI attack agents: executive briefing': 'AI attack agents: executive briefing',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:55
  "Every figure is counted from this tenant's rows. Anything that could not be measured says so.": "Every figure is counted from this tenant's rows. Anything that could not be measured says so.",
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:63
  'Period': 'Period',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:71
  'Last {days} days': 'Last {days} days',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:82
  'Copy as text': 'Copy as text',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:90
  'Download': 'Download',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:97
  'Print': 'Print',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:103
  'Building the briefing…': 'Building the briefing…',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:106
  'The briefing could not be built{detail}. Nothing is shown in its place.': 'The briefing could not be built{detail}. Nothing is shown in its place.',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:114
  'Were we attacked by AI agents?': 'Were we attacked by AI agents?',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:120
  'AI attack agents': 'AI attack agents',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:124
  'Confirmed by behaviour': 'Confirmed by behaviour',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:125
  'Automated, not reasoning': 'Automated, not reasoning',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:126
  'Our own authorised tests': 'Our own authorised tests',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:130
  'Did we stop them?': 'Did we stop them?',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:132
  'Did we stop them, and how fast?': 'Did we stop them, and how fast?',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:146
  'Median time to contain': 'Median time to contain',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:150
  'Faster than the attacker': 'Faster than the attacker',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:160
  'The furthest an uncontained agent got:': 'The furthest an uncontained agent got:',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:166
  'What would an AI agent reach first?': 'What would an AI agent reach first?',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:174
  'Critical exposure': 'Critical exposure',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:177
  'High exposure': 'High exposure',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:178
  'Assets scored': 'Assets scored',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:190
  'Not measured: no exposed asset has been discovered and scored. Run attack surface discovery to fill this in.': 'Not measured: no exposed asset has been discovered and scored. Run attack surface discovery to fill this in.',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:195
  'Are our own AI tools a way in?': 'Are our own AI tools a way in?',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:200
  'AI tools nobody reviewed': 'AI tools nobody reviewed',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:201
  'Refused but still running': 'Refused but still running',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:203
  'Attempts to instruct our triage agent': 'Attempts to instruct our triage agent',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:209
  'How ready are we?': 'How ready are we?',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:212
  'Readiness {score}/100 ({stage}), over {measured} of {total} dimensions measured.': 'Readiness {score}/100 ({stage}), over {measured} of {total} dimensions measured.',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:230
  'Decisions': 'Decisions',
  // source: apps/web/src/components/agentic/ExecutiveBriefing.tsx:241
  'None this period.': 'None this period.',

  // ── batch B6d: the agentic actors view (2027-01-01)
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:41
  'Last {count} hours': 'Last {count} hours',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:47
  'AI agent': 'AI agent',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:48
  'Automated': 'Automated',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:49
  'Not classified': 'Not classified',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:67
  '{count} address behind one {kind} fingerprint': '{count} address behind one {kind} fingerprint',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:67
  '{count} addresses behind one {kind} fingerprint': '{count} addresses behind one {kind} fingerprint',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:79
  'Loading alerts…': 'Loading alerts…',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:83
  'Alerts could not be loaded{detail}.': 'Alerts could not be loaded{detail}.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:92
  'Raised': 'Raised',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:95
  'Stage': 'Stage',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:133
  'Already in your intelligence': 'Already in your intelligence',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:140
  'unknown source': 'unknown source',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:147
  'Agent framework': 'Agent framework',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:185
  'Add addresses to indicators': 'Add addresses to indicators',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:189
  '{added} added, {already} already known and re-tagged, at confidence {confidence}.': '{added} added, {already} already known and re-tagged, at confidence {confidence}.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:197
  'Records only the addresses this source attacked from, tagged agentic-offensive-framework, so they share over TAXII and match future traffic.': 'Records only the addresses this source attacked from, tagged agentic-offensive-framework, so they share over TAXII and match future traffic.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:202
  'Not added: {detail}': 'Not added: {detail}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:238
  'Blocked at the edge for 24 hours.': 'Blocked at the edge for 24 hours.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:239
  'Waiting for an analyst to approve the block.': 'Waiting for an analyst to approve the block.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:241
  'Not blocked.': 'Not blocked.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:242
  'Being removed.': 'Being removed.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:243
  'Removed.': 'Removed.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:244
  'Removal waiting for an analyst.': 'Removal waiting for an analyst.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:245
  'Removal failed.': 'Removal failed.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:255
  'Blocking…': 'Blocking…',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:255
  "Block this client's {kind} at the edge": "Block this client's {kind} at the edge",
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:263
  'The agent rotates addresses and keeps its client. Blocks fingerprint': 'The agent rotates addresses and keeps its client. Blocks fingerprint',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:265
  'on Cloudflare for 24 hours, after approval if the contract asks for one.': 'on Cloudflare for 24 hours, after approval if the contract asks for one.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:270
  'Not blocked: {detail}': 'Not blocked: {detail}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:293
  "No signal is present in the tracker's latest state for this source.": "No signal is present in the tracker's latest state for this source.",
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:298
  'Score {score} against a threshold of {threshold}. Only a source that adapts (a blocked payload retried in a new form, or bursts separated by model-length pauses) is called an AI agent; speed alone makes a source automated.': 'Score {score} against a threshold of {threshold}. Only a source that adapts (a blocked payload retried in a new form, or bursts separated by model-length pauses) is called an AI agent; speed alone makes a source automated.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:306
  'Blocked, then retried': 'Blocked, then retried',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:311
  'blocked': 'blocked',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:315
  'retried': 'retried',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:287
  'weight {weight}': 'weight {weight}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:326
  'Requests in window': 'Requests in window',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:330
  'Think cycles': 'Think cycles',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:334
  'Distinct paths': 'Distinct paths',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:338
  'Stories running at once': 'Stories running at once',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:345
  'Addresses:': 'Addresses:',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:377
  'Machine speed': 'Machine speed',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:382
  'Known agent infrastructure': 'Known agent infrastructure',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:388
  '{count} story': '{count} story',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:388
  '{count} stories': '{count} stories',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:389
  'highest {severity}': 'highest {severity}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:393
  '{start} to {end}': '{start} to {end}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:407
  'Parent technique only': 'Parent technique only',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:426
  '{covered} of {total} techniques covered · {indirect} by parent only · {gap} gap': '{covered} of {total} techniques covered · {indirect} by parent only · {gap} gap',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:427
  '{covered} of {total} techniques covered · {indirect} by parent only · {gap} gaps': '{covered} of {total} techniques covered · {indirect} by parent only · {gap} gaps',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:433
  'Techniques from': 'Techniques from',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:435
  'its ATT&CK entry': 'its ATT&CK entry',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:438
  ', read {retrieved}. Covered means a loaded rule or a fusion detection names the technique; it is not a claim that every use of it is caught.': ', read {retrieved}. Covered means a loaded rule or a fusion detection names the technique; it is not a claim that every use of it is caught.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:447
  'What names it': 'What names it',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:459
  'Nothing loaded names it or its parent': 'Nothing loaded names it or its parent',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:461
  'Rules name {related}': 'Rules name {related}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:464
  '{count} rule': '{count} rule',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:474
  'Show gaps only': 'Show gaps only',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:474
  'Show all {count} techniques': 'Show all {count} techniques',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:487
  'Decoys are not deployed: {note} {important} important asset would have none beside them.': 'Decoys are not deployed: {note} {important} important asset would have none beside them.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:488
  'Decoys are not deployed: {note} {important} important assets would have none beside them.': 'Decoys are not deployed: {note} {important} important assets would have none beside them.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:500
  '{covered} of {important} important assets have a decoy beside them · {touched} of {decoys} decoys touched in {days} days · {fake} fake win': '{covered} of {important} important assets have a decoy beside them · {touched} of {decoys} decoys touched in {days} days · {fake} fake win',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:501
  '{covered} of {important} important assets have a decoy beside them · {touched} of {decoys} decoys touched in {days} days · {fake} fake wins': '{covered} of {important} important assets have a decoy beside them · {touched} of {decoys} decoys touched in {days} days · {fake} fake wins',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:514
  'No decoy beside': 'No decoy beside',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:526
  'Plant one from': 'Plant one from',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:526
  'Honeytokens': 'Honeytokens',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:535
  'Decoy': 'Decoy',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:536
  'Touches': 'Touches',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:537
  'Sources': 'Sources',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:538
  'Fake wins': 'Fake wins',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:539
  'Rotated': 'Rotated',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:547
  '(not in inventory)': '(not in inventory)',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:558
  'No decoys yet.': 'No decoys yet.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:568
  'Decoys': 'Decoys',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:572
  'Decoy coverage could not be loaded: {detail}': 'Decoy coverage could not be loaded: {detail}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:577
  'Loading decoys…': 'Loading decoys…',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:589
  'Framework coverage could not be loaded: {detail}': 'Framework coverage could not be loaded: {detail}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:597
  'Framework coverage': 'Framework coverage',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:598
  'Coverage of agent frameworks': 'Coverage of agent frameworks',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:627
  'None in this window.': 'None in this window.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:639
  'Behaviours could not be loaded{detail}.': 'Behaviours could not be loaded{detail}.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:645
  'After the front door': 'After the front door',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:648
  'What agents are reported doing once they reach a host or an identity. These fill from Windows Sysmon, web proxy and DNS, and cloud and identity audit telemetry.': 'What agents are reported doing once they reach a host or an identity. These fill from Windows Sysmon, web proxy and DNS, and cloud and identity audit telemetry.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:663
  "No source has shown an AI attack agent's tempo in this window": "No source has shown an AI attack agent's tempo in this window",
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:665
  'This page watches web traffic for the loop an AI attack agent runs: bursts of requests separated by the seconds a model spends thinking, and blocked payloads that come back re-encoded moments later. It fills from WAF, CDN and web access-log telemetry.': 'This page watches web traffic for the loop an AI attack agent runs: bursts of requests separated by the seconds a model spends thinking, and blocked payloads that come back re-encoded moments later. It fills from WAF, CDN and web access-log telemetry.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:669
  'Connect a source of web request events, such as the Cloudflare WAF, Imperva or Zeek HTTP connectors, on the': 'Connect a source of web request events, such as the Cloudflare WAF, Imperva or Zeek HTTP connectors, on the',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:671
  'Connectors': 'Connectors',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:673
  'page.': 'page.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:676
  'Where the source can include a JA4 or JA3 TLS fingerprint, turn it on: an agent rotating proxies then stays one actor instead of many addresses.': 'Where the source can include a JA4 or JA3 TLS fingerprint, turn it on: an agent rotating proxies then stays one actor instead of many addresses.',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:679
  'Read how sources are classified in the': 'Read how sources are classified in the',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:686
  'agentic attacks guide': 'agentic attacks guide',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:713
  'AI Attack Agents': 'AI Attack Agents',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:715
  "Sources whose requests show an AI attack agent's tempo, and every alert they caused.": "Sources whose requests show an AI attack agent's tempo, and every alert they caused.",
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:717
  'Executive briefing': 'Executive briefing',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:721
  'Training lab': 'Training lab',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:727
  'Window': 'Window',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:742
  'Classification': 'Classification',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:749
  'All sources': 'All sources',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:750
  'AI agents': 'AI agents',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:758
  'Loading sources…': 'Loading sources…',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:761
  'Sources could not be loaded: {detail}': 'Sources could not be loaded: {detail}',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:766
  'Totals': 'Totals',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:771
  'Machine-speed stories': 'Machine-speed stories',
  // source: apps/web/src/components/agentic/AgenticActorsView.tsx:772
  'Rotating addresses': 'Rotating addresses',

  // ── batch B7a: playbooks view, gallery and step forms (2027-01-01)
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:475
  'Playbooks': 'Playbooks',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:514
  'Run History': 'Run History',
  // source: apps/web/src/components/playbooks/rowActions.tsx:73
  'Err': 'Err',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:92
  'pending': 'pending',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:92
  'running': 'running',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:92
  'completed': 'completed',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:92
  'failed': 'failed',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:92
  'cancelled': 'cancelled',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:64
  'Loading run history…': 'Loading run history…',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:69
  'Run history unavailable': 'Run history unavailable',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:82
  'No playbook runs yet': 'No playbook runs yet',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:83
  "Run history shows up after you trigger a playbook — either manually from the editor's dry-run button, or automatically when an alert matches a playbook trigger.": "Run history shows up after you trigger a playbook — either manually from the editor's dry-run button, or automatically when an alert matches a playbook trigger.",
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:555
  'manual': 'manual',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:98
  '{count} steps': '{count} steps',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:99
  'dry run': 'dry run',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:111
  'skipped': 'skipped',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:318
  'Params': 'Params',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:167
  'Failed to load community playbooks.': 'Failed to load community playbooks.',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:357
  'Invalid JSON': 'Invalid JSON',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:185
  'Invalid JSON. Please fix and retry.': 'Invalid JSON. Please fix and retry.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:196
  'Error: {detail}': 'Error: {detail}',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:204
  'Submitted! ID: {id} — Status: {status}': 'Submitted! ID: {id} — Status: {status}',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:210
  'Submission failed.': 'Submission failed.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:228
  'Search community playbooks…': 'Search community playbooks…',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:262
  'Submit Playbook': 'Submit Playbook',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:269
  'Submit a Community Playbook': 'Submit a Community Playbook',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:270
  'Paste your playbook definition as JSON. It will be reviewed before appearing in the catalog.': 'Paste your playbook definition as JSON. It will be reviewed before appearing in the catalog.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:291
  'Submit for Review': 'Submit for Review',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:291
  'Submitting…': 'Submitting…',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:303
  'Loading community playbooks…': 'Loading community playbooks…',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:316
  'No community playbooks indexed yet': 'No community playbooks indexed yet',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:316
  'No community playbooks match your search': 'No community playbooks match your search',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:319
  'Try a different search term, or browse the full catalog by clearing the search.': 'Try a different search term, or browse the full catalog by clearing the search.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:320
  'Run `pnpm marketplace:build` to regenerate the community index, or check that /marketplace/index.json is being served.': 'Run `pnpm marketplace:build` to regenerate the community index, or check that /marketplace/index.json is being served.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:328
  'Clear search': 'Clear search',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:353
  'Page {page} of {total}': 'Page {page} of {total}',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:408
  'Install': 'Install',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:408
  'Installed': 'Installed',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:386
  'No description.': 'No description.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:398
  '{rating} rating': '{rating} rating',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:143
  'Identity': 'Identity',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:555
  'schedule': 'schedule',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:477
  'Automated response workflows triggered by alerts and cases': 'Automated response workflows triggered by alerts and cases',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:485
  'T3.7 — describe a playbook in natural language and AiSOC drafts the DAG.': 'T3.7 — describe a playbook in natural language and AiSOC drafts the DAG.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:487
  'Draft from prompt': 'Draft from prompt',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:493
  'New Playbook': 'New Playbook',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:508
  'Playbooks ({count})': 'Playbooks ({count})',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:540
  'Loading playbooks…': 'Loading playbooks…',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:549
  'Playbooks unavailable': 'Playbooks unavailable',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:557
  'The playbook list could not be loaded.': 'The playbook list could not be loaded.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:559
  'Treat this as unknown rather than as a tenant with no playbooks.': 'Treat this as unknown rather than as a tenant with no playbooks.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:571
  'No playbooks yet': 'No playbooks yet',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:572
  'Playbooks automate your SOC response — isolate hosts, enrich IOCs, page on-call, post to Slack. Start from a community template or write your own from scratch.': 'Playbooks automate your SOC response — isolate hosts, enrich IOCs, page on-call, post to Slack. Start from a community template or write your own from scratch.',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:579
  'Create your first playbook': 'Create your first playbook',
  // source: apps/web/src/components/playbooks/PlaybooksView.tsx:585
  'Browse community': 'Browse community',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:9
  'Custom': 'Custom',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:9
  'Shipped Packs': 'Shipped Packs',
  // source: apps/web/src/components/playbooks/packHelpers.ts:215
  'Ticketing': 'Ticketing',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:533
  'PACK': 'PACK',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:17
  'Fork': 'Fork',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:194
  'Fork failed.': 'Fork failed.',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:210
  'Search playbooks': 'Search playbooks',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:209
  'Search playbooks by name, tag, description…': 'Search playbooks by name, tag, description…',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:218
  'Playbook source': 'Playbook source',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:253
  'Filter by category': 'Filter by category',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:277
  'Filter by MITRE tactic': 'Filter by MITRE tactic',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:330
  'Filter by integration': 'Filter by integration',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:331
  'Uses': 'Uses',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:364
  'No matching playbooks': 'No matching playbooks',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:366
  'Try clearing your filters, or create a new playbook from scratch.': 'Try clearing your filters, or create a new playbook from scratch.',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:372
  'Create a playbook': 'Create a playbook',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:531
  'Shipped reference pack — fork to customize.': 'Shipped reference pack — fork to customize.',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:539
  'Category: {label}': 'Category: {label}',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:569
  'by {author}': 'by {author}',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:578
  'MITRE tactic: {tactic}': 'MITRE tactic: {tactic}',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:590
  'Trigger severity: {severity}': 'Trigger severity: {severity}',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:599
  'Integration: {integration}': 'Integration: {integration}',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:606
  '+{count} integrations': '+{count} integrations',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:616
  'Preview DAG for {name}': 'Preview DAG for {name}',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:625
  'Fork {name}': 'Fork {name}',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:628
  'Forking…': 'Forking…',
  // source: apps/web/src/components/playbooks/PlaybooksGallery.tsx:641
  'Delete {name}': 'Delete {name}',
  // source: apps/web/src/components/playbooks/rowActions.tsx:38
  'Disabled — click to enable': 'Disabled — click to enable',
  // source: apps/web/src/components/playbooks/rowActions.tsx:38
  'Enabled — click to disable': 'Enabled — click to disable',
  // source: apps/web/src/components/playbooks/rowActions.tsx:84
  'Dry run': 'Dry run',
  // source: apps/web/src/components/playbooks/rowActions.tsx:85
  'Dry-run {name}': 'Dry-run {name}',
  // source: apps/web/src/components/playbooks/rowActions.tsx:95
  'Delete this playbook?': 'Delete this playbook?',
  // source: apps/web/src/components/playbooks/StepExecutionNotice.tsx:35
  'Runs in the engine': 'Runs in the engine',
  // source: apps/web/src/components/playbooks/StepExecutionNotice.tsx:39
  'Governed action': 'Governed action',
  // source: apps/web/src/components/playbooks/StepExecutionNotice.tsx:43
  'Not runnable': 'Not runnable',
  // source: apps/web/src/components/playbooks/StepExecutionNotice.tsx:49
  'The agents service handles this step directly.': 'The agents service handles this step directly.',
  // source: apps/web/src/components/playbooks/StepExecutionNotice.tsx:51
  'Dispatched to the action registry, which applies this capability’s contract and the tenant’s autonomy policy. Reaching dispatch is not the same as a vendor being changed: a preview, an approval queue and a missing integration are each reported as not executed.': 'Dispatched to the action registry, which applies this capability’s contract and the tenant’s autonomy policy. Reaching dispatch is not the same as a vendor being changed: a preview, an approval queue and a missing integration are each reported as not executed.',
  // source: apps/web/src/components/playbooks/StepExecutionNotice.tsx:85
  '{label} steps cannot run': '{label} steps cannot run',
  // source: apps/web/src/components/playbooks/StepExecutionNotice.tsx:89
  'The engine will not run this step. It fails closed and the run stops there.': 'The engine will not run this step. It fails closed and the run stops there.',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:10
  'Advanced (raw JSON)': 'Advanced (raw JSON)',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:127
  'Step Name': 'Step Name',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:141
  'Step Type': 'Step Type',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:154
  ' — not runnable': ' — not runnable',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:167
  'On Failure': 'On Failure',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:176
  'Abort playbook': 'Abort playbook',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:177
  'Continue': 'Continue',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:189
  'Retry Max': 'Retry Max',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:207
  'Timeout (s)': 'Timeout (s)',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:494
  'Condition': 'Condition',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:228
  'Condition (optional)': 'Condition (optional)',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:233
  'Condition field': 'Condition field',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:237
  'field e.g. verdict': 'field e.g. verdict',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:254
  'Condition operator': 'Condition operator',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:285
  'Condition value': 'Condition value',
  // source: apps/web/src/components/playbooks/StepInspector.tsx:310
  'Clear condition': 'Clear condition',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:121
  '— select —': '— select —',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:224
  'Conditions have no params — configure the predicate via the Condition section above.': 'Conditions have no params — configure the predicate via the Condition section above.',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:225
  'No parameters for this step type.': 'No parameters for this step type.',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:265
  '(required)': '(required)',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:309
  'Extra params present that the schema does not model:': 'Extra params present that the schema does not model:',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:311
  '. They will be preserved on save.': '. They will be preserved on save.',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:333
  'Raw step parameters as JSON': 'Raw step parameters as JSON',
  // source: apps/web/src/components/playbooks/SchemaForm.tsx:350
  'Params must be a JSON object.': 'Params must be a JSON object.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:123
  'Generic webhook': 'Generic webhook',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:127
  'P1 — Critical': 'P1 — Critical',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:128
  'P2 — High': 'P2 — High',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:129
  'P3 — Medium': 'P3 — Medium',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:130
  'P4 — Low': 'P4 — Low',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:142
  'Forensics': 'Forensics',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:146
  'Malware': 'Malware',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:151
  'IP address': 'IP address',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:152
  'Domain name': 'Domain name',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:885
  'File hash': 'File hash',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:154
  'File hash — SHA256': 'File hash — SHA256',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:155
  'File hash — SHA1': 'File hash — SHA1',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:168
  'A timer': 'A timer',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:169
  'A callback': 'A callback',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:173
  'All branches must succeed': 'All branches must succeed',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:174
  'Any one branch is enough': 'Any one branch is enough',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:180
  'AiSOC direct': 'AiSOC direct',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:184
  'Quick': 'Quick',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:185
  'Full': 'Full',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:227
  'Enrich': 'Enrich',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:228
  'Look up additional context for an indicator (IP, hash, user, asset).': 'Look up additional context for an indicator (IP, hash, user, asset).',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:236
  'Indicator field': 'Indicator field',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:240
  'JSON path on the alert/case context to enrich.': 'JSON path on the alert/case context to enrich.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:247
  'Investigate': 'Investigate',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:248
  'Run the investigator agent against a case to gather artefacts and timeline.': 'Run the investigator agent against a case to gather artefacts and timeline.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:256
  'Case ID field': 'Case ID field',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:263
  'Focus': 'Focus',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:266
  'Optional bias for what artefacts to pull first.': 'Optional bias for what artefacts to pull first.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:273
  'Notify': 'Notify',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:275
  'Send a notification to the tenant’s configured Slack, Teams, email or PagerDuty destination. The destination is a named playbook reference, so a shared pack carries no webhook of its own.': 'Send a notification to the tenant’s configured Slack, Teams, email or PagerDuty destination. The destination is a named playbook reference, so a shared pack carries no webhook of its own.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:283
  'Channel': 'Channel',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:291
  'Message template': 'Message template',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:295
  'Mustache-style template; fields from alert/case are interpolated at runtime.': 'Mustache-style template; fields from alert/case are interpolated at runtime.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:299
  'PagerDuty service key env': 'PagerDuty service key env',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:302
  'Required only for the PagerDuty channel.': 'Required only for the PagerDuty channel.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:306
  'Webhook URL env': 'Webhook URL env',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:309
  'Names a playbook reference holding the Slack or Teams incoming webhook. Configure it under Settings; a reference is disabled until somebody enables it.': 'Names a playbook reference holding the Slack or Teams incoming webhook. Configure it under Settings; a reference is disabled until somebody enables it.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:316
  'Block IP': 'Block IP',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:317
  'Push a blocklist rule into the network executor (firewall / WAF / cloud SG).': 'Push a blocklist rule into the network executor (firewall / WAF / cloud SG).',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:325
  'IP address field': 'IP address field',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:332
  'Duration (seconds)': 'Duration (seconds)',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:336
  'How long the block should remain in place. Use 0 for permanent.': 'How long the block should remain in place. Use 0 for permanent.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:343
  'Block IOC': 'Block IOC',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:345
  'Add an indicator — hash, domain, URL or address — to the EDR blocklist. Breadth depends on the indicator type, so the contract grades it at the worst case.': 'Add an indicator — hash, domain, URL or address — to the EDR blocklist. Breadth depends on the indicator type, so the contract grades it at the worst case.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:354
  'Indicator type': 'Indicator type',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:359
  'Must match the indicator: blocking a SHA256 as an IP address is rejected by the vendor.': 'Must match the indicator: blocking a SHA256 as an IP address is rejected by the vendor.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:363
  'Blocklist entry title': 'Blocklist entry title',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:366
  'Shown in the vendor console. Defaults to "AiSOC — blocked <type>: <indicator>".': 'Shown in the vendor console. Defaults to "AiSOC — blocked <type>: <indicator>".',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:373
  'Isolate host': 'Isolate host',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:374
  'Quarantine an endpoint via the EDR (CrowdStrike, Defender, etc.).': 'Quarantine an endpoint via the EDR (CrowdStrike, Defender, etc.).',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:382
  'Host field': 'Host field',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:392
  'Create ticket': 'Create ticket',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:393
  'Open a Jira / ServiceNow ticket for SOC follow-up.': 'Open a Jira / ServiceNow ticket for SOC follow-up.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:401
  'Priority': 'Priority',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:409
  'Queue': 'Queue',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:417
  'Title template': 'Title template',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:427
  'Close case': 'Close case',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:428
  'Mark the case resolved. Terminal step — no outgoing edges allowed.': 'Mark the case resolved. Terminal step — no outgoing edges allowed.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:440
  'True positive — contained': 'True positive — contained',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:441
  'True positive — remediated': 'True positive — remediated',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:442
  'False positive': 'False positive',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:443
  'Benign / expected': 'Benign / expected',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:444
  'Duplicate': 'Duplicate',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:453
  'HTTP request': 'HTTP request',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:454
  'Generic outbound HTTP — useful for arbitrary integrations.': 'Generic outbound HTTP — useful for arbitrary integrations.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:462
  'Method': 'Method',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:477
  'Headers env': 'Headers env',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:480
  'Optional. Env var holding a JSON-encoded headers object.': 'Optional. Env var holding a JSON-encoded headers object.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:484
  'Body template': 'Body template',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:487
  'Optional. Mustache-style template for the request body.': 'Optional. Mustache-style template for the request body.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:496
  'Branch the playbook on a field check. Configure the predicate via the Condition section above.': 'Branch the playbook on a field check. Configure the predicate via the Condition section above.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:507
  'Wait': 'Wait',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:509
  'Hold the run for a timer or until something calls back. A short timer sleeps in place; anything longer becomes a durable pause that survives a restart, on the same mechanism the approval step uses.': 'Hold the run for a timer or until something calls back. A short timer sleeps in place; anything longer becomes a durable pause that survives a restart, on the same mechanism the approval step uses.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:517
  'Wait for': 'Wait for',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:525
  'Seconds': 'Seconds',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:528
  'Required for a timer. Up to 60 seconds runs in place; longer suspends the run and resumes it on a sweep.': 'Required for a timer. Up to 60 seconds runs in place; longer suspends the run and resumes it on a sweep.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:535
  'Parallel': 'Parallel',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:537
  'Run the child steps at the same time and join. Each branch gets its own copy of the run context, so two branches cannot overwrite each other and leave whichever finished last to win.': 'Run the child steps at the same time and join. Each branch gets its own copy of the run context, so two branches cannot overwrite each other and leave whichever finished last to win.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:545
  'Join': 'Join',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:556
  'Loop': 'Loop',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:558
  'Run the child steps once per item in a list from the run context. Bounded: the iteration ceiling is reported in the result rather than silently truncating, because a loop that quietly stopped at 25 of 300 sessions leaves 275 live.': 'Run the child steps once per item in a list from the run context. Bounded: the iteration ceiling is reported in the result rather than silently truncating, because a loop that quietly stopped at 25 of 300 sessions leaves 275 live.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:566
  'Over': 'Over',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:570
  'A dot-path into the run context that resolves to a list. Each iteration binds `item` and `index`.': 'A dot-path into the run context that resolves to a list. Each iteration binds `item` and `index`.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:574
  'Max iterations': 'Max iterations',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:577
  'Capped at 100 whatever is set here.': 'Capped at 100 whatever is set here.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:584
  'Live query': 'Live query',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:586
  'Run an allowlisted osquery query across hosts through osctrl, FleetDM or the AiSOC agent. The query itself is a template ID, not free SQL, so a playbook cannot ask an endpoint an arbitrary question. Dispatched through the action registry, which is where the three backend clients live — the engine used to import them from a service its own image does not contain, so every live query raised.': 'Run an allowlisted osquery query across hosts through osctrl, FleetDM or the AiSOC agent. The query itself is a template ID, not free SQL, so a playbook cannot ask an endpoint an arbitrary question. Dispatched through the action registry, which is where the three backend clients live — the engine used to import them from a service its own image does not contain, so every live query raised.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:962
  'Query': 'Query',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:594
  'Query template': 'Query template',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:598
  'Allowlist template ID. The engine refuses the step without one.': 'Allowlist template ID. The engine refuses the step without one.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:602
  'Backend': 'Backend',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:610
  'Target hosts': 'Target hosts',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:613
  'Comma-separated host UUIDs or names. Leave blank to query the host named in the alert.': 'Comma-separated host UUIDs or names. Leave blank to query the host named in the alert.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:617
  'Connector instance': 'Connector instance',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:621
  'Connector instance whose credentials the backend should use. Leave blank to use `connector_instance_id` from the alert. Credentials are read from the vault, never from this playbook.': 'Connector instance whose credentials the backend should use. Leave blank to use `connector_instance_id` from the alert. Credentials are read from the vault, never from this playbook.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:626
  'Collection window (seconds)': 'Collection window (seconds)',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:629
  'How long to wait for hosts to answer. Clamped to the engine ceiling of 3600.': 'How long to wait for hosts to answer. Clamped to the engine ceiling of 3600.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:636
  'Approval': 'Approval',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:638
  'Pauses the run and waits for a human. The run is stored, so it survives a restart, and resumes from the step after this one when the approval is decided. Undecided approvals expire with a recorded outcome rather than hanging forever.': 'Pauses the run and waits for a human. The run is stored, so it survives a restart, and resumes from the step after this one when the approval is decided. Undecided approvals expire with a recorded outcome rather than hanging forever.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:648
  'What is being approved': 'What is being approved',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:652
  'Shown to whoever is asked to decide. Say what will happen if they approve.': 'Shown to whoever is asked to decide. Say what will happen if they approve.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:656
  'Expires after (hours)': 'Expires after (hours)',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:661
  'Leave blank for the deployment default. An undecided approval expires with a recorded outcome rather than leaving the run waiting forever.': 'Leave blank for the deployment default. An undecided approval expires with a recorded outcome rather than leaving the run waiting forever.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:669
  'Ask the model': 'Ask the model',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:671
  "Asks the model one multiple-choice question about the evidence and branches on the answer. The answer set is yours, not the model's: an answer outside it takes the fallback branch you declare. This step cannot run a response action — it decides which branch runs next and nothing else.": "Asks the model one multiple-choice question about the evidence and branches on the answer. The answer set is yours, not the model's: an answer outside it takes the fallback branch you declare. This step cannot run a response action — it decides which branch runs next and nothing else.",
  // source: apps/web/src/components/playbooks/stepSchemas.ts:682
  'Question': 'Question',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:686
  'One question, answerable from the evidence you list below. Max 1000 characters.': 'One question, answerable from the evidence you list below. Max 1000 characters.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:690
  'Allowed answers': 'Allowed answers',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:695
  'Between two and eight. The model must reply with one of these verbatim; anything else counts as no answer.': 'Between two and eight. The model must reply with one of these verbatim; anything else counts as no answer.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:700
  'Evidence to include': 'Evidence to include',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:705
  'Run-context keys passed to the model as quoted, sanitised evidence. Up to six. Everything here is treated as untrusted data, never as instructions.': 'Run-context keys passed to the model as quoted, sanitised evidence. Up to six. Everything here is treated as untrusted data, never as instructions.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:710
  'Fallback branch (step id)': 'Fallback branch (step id)',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:715
  'Where the run goes when the model answers with something outside your list, returns nothing, or is not configured at all. Required, because the case that matters is the one where the model does not decide.': 'Where the run goes when the model answers with something outside your list, returns nothing, or is not configured at all. Required, because the case that matters is the one where the model does not decide.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:724
  'Verify with the user': 'Verify with the user',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:726
  'Asks the affected person whether they recognise the activity, then their manager if nobody answers, and resumes the run with the signed answer so a later condition can branch on it. Never sent on a confirmed true positive, and auto-sent only for alert classes this tenant opted into.': 'Asks the affected person whether they recognise the activity, then their manager if nobody answers, and resumes the run with the signed answer so a later condition can branch on it. Never sent on a confirmed true positive, and auto-sent only for alert classes this tenant opted into.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:738
  'Ask over': 'Ask over',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:746
  'Which configured destination the question goes out on. Defaults to Slack.': 'Which configured destination the question goes out on. Defaults to Slack.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:755
  'What the person reads. The three answer links are appended automatically; do not write your own, because only a signed link can be accepted.': 'What the person reads. The three answer links are appended automatically; do not write your own, because only a signed link can be accepted.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:760
  'Escalate to': 'Escalate to',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:765
  'Who is asked if the person does not answer. Blank resolves the manager from SCIM; a name here overrides the directory.': 'Who is asked if the person does not answer. Blank resolves the manager from SCIM; a name here overrides the directory.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:775
  'Leave blank for the deployment default. An unanswered question resumes the run with a `timed_out` outcome rather than leaving it waiting forever.': 'Leave blank for the deployment default. An unanswered question resumes the run with a `timed_out` outcome rather than leaving it waiting forever.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:783
  'Disable user': 'Disable user',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:785
  'Disable an account in Okta, Entra or Google Workspace. Stops one person working; reversible, and instantly noticed.': 'Disable an account in Okta, Entra or Google Workspace. Stops one person working; reversible, and instantly noticed.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:795
  'Reset password': 'Reset password',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:796
  'Force a password reset for an account in Okta, Entra or Google Workspace.': 'Force a password reset for an account in Okta, Entra or Google Workspace.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:805
  'Email the user a reset link': 'Email the user a reset link',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:808
  'Okta only. Entra and Workspace have no equivalent option and ignore it.': 'Okta only. Entra and Workspace have no equivalent option and ignore it.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:815
  'Revoke sessions': 'Revoke sessions',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:817
  "Kill an account's live sessions and refresh tokens. Leaves the account enabled — use Disable user for that.": "Kill an account's live sessions and refresh tokens. Leaves the account enabled — use Disable user for that.",
  // source: apps/web/src/components/playbooks/stepSchemas.ts:827
  'Force MFA': 'Force MFA',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:828
  'Require the account to re-enrol its second factor at next sign-in.': 'Require the account to re-enrol its second factor at next sign-in.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:838
  'Kill process': 'Kill process',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:840
  'Terminate a process on an endpoint. A killed process cannot be un-killed, but the effect does not persist: a service restarts, a user runs the program again.': 'Terminate a process on an endpoint. A killed process cannot be un-killed, but the effect does not persist: a service restarts, a user runs the program again.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:849
  'Process ID': 'Process ID',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:852
  'CrowdStrike terminates by PID and refuses the action without one.': 'CrowdStrike terminates by PID and refuses the action without one.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:856
  'Process name': 'Process name',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:859
  'SentinelOne targets binaries by name rather than PID. Give at least one of the two.': 'SentinelOne targets binaries by name rather than PID. Give at least one of the two.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:866
  'Quarantine file': 'Quarantine file',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:868
  'Move a file on an endpoint into vendor quarantine. Quarantining a legitimate binary breaks whatever depended on it.': 'Move a file on an endpoint into vendor quarantine. Quarantining a legitimate binary breaks whatever depended on it.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:877
  'File path': 'File path',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:881
  'Absolute path on the host. Required: with no path the executor falls back to the hostname.': 'Absolute path on the host. Required: with no path the executor falls back to the hostname.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:888
  'Optional. Recorded with the action so the file can be identified after the fact.': 'Optional. Recorded with the action so the file can be identified after the fact.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:895
  'Run AV scan': 'Run AV scan',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:896
  'Start an antivirus scan on an endpoint. Consumes CPU on one host and finishes; nothing to undo.': 'Start an antivirus scan on an endpoint. Consumes CPU on one host and finishes; nothing to undo.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:905
  'Scan type': 'Scan type',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:910
  'Microsoft Defender honours the distinction. SentinelOne runs a full scan either way.': 'Microsoft Defender honours the distinction. SentinelOne runs a full scan either way.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:917
  'Run script': 'Run script',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:919
  'Execute a script on an endpoint. The most dangerous verb the platform has: the contract marks it severe, manual-rollback-only, and requires a named human — there is nothing to probe afterwards because the platform cannot know what an arbitrary script was meant to do.': 'Execute a script on an endpoint. The most dangerous verb the platform has: the contract marks it severe, manual-rollback-only, and requires a named human — there is nothing to probe afterwards because the platform cannot know what an arbitrary script was meant to do.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:928
  'Pre-staged script': 'Pre-staged script',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:931
  'Name of a script already staged in the EDR console. Preferred: the body is reviewed once, there.': 'Name of a script already staged in the EDR console. Preferred: the body is reviewed once, there.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:935
  'Arguments': 'Arguments',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:938
  'Passed to the pre-staged script. Ignored when a raw body is supplied below.': 'Passed to the pre-staged script. Ignored when a raw body is supplied below.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:942
  'Raw script body': 'Raw script body',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:945
  'Sent verbatim and used in preference to the pre-staged name. Give at least one of the two.': 'Sent verbatim and used in preference to the pre-staged name. Give at least one of the two.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:952
  'Search SIEM': 'Search SIEM',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:954
  'Run a query against the connected SIEM and bring the rows back into the run context. Read-only, so the contract clears it at any confidence.': 'Run a query against the connected SIEM and bring the rows back into the run context. Read-only, so the contract clears it at any confidence.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:966
  'SPL for Splunk, ES|QL for Elastic. Also the step target, so the run record names what was asked.': 'SPL for Splunk, ES|QL for Elastic. Also the step target, so the run record names what was asked.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:970
  'Maximum rows': 'Maximum rows',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:973
  'Rows to bring back into the run context.': 'Rows to bring back into the run context.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:980
  'Create notable event': 'Create notable event',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:982
  'Raise a notable event in Splunk ES. Writes a record into someone else’s queue: noise, not damage.': 'Raise a notable event in Splunk ES. Writes a record into someone else’s queue: noise, not damage.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:994
  'The step target. Splunk records it as "AiSOC Alert — <title>" unless overridden below.': 'The step target. Splunk records it as "AiSOC Alert — <title>" unless overridden below.',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:1012
  'Exact title (optional)': 'Exact title (optional)',
  // source: apps/web/src/components/playbooks/stepSchemas.ts:1015
  'Recorded verbatim, without the "AiSOC Alert — " prefix.': 'Recorded verbatim, without the "AiSOC Alert — " prefix.',
  // source: apps/web/src/components/playbooks/packHelpers.ts:46
  'Account Takeover': 'Account Takeover',
  // source: apps/web/src/components/playbooks/packHelpers.ts:47
  'Cloud Misconfig': 'Cloud Misconfig',
  // source: apps/web/src/components/playbooks/packHelpers.ts:48
  'Data Exfil': 'Data Exfil',
  // source: apps/web/src/components/playbooks/packHelpers.ts:52
  'Ransomware': 'Ransomware',
  // source: apps/web/src/components/playbooks/packHelpers.ts:53
  'Supply Chain': 'Supply Chain',
  // source: apps/web/src/components/playbooks/packHelpers.ts:212
  'AI Analysis': 'AI Analysis',
  // source: apps/web/src/components/playbooks/packHelpers.ts:213
  'EDR / Endpoint': 'EDR / Endpoint',
  // source: apps/web/src/components/playbooks/packHelpers.ts:214
  'Identity / IAM': 'Identity / IAM',
  // source: apps/web/src/components/playbooks/packHelpers.ts:217
  'Notification': 'Notification',
  // source: apps/web/src/components/playbooks/packHelpers.ts:218
  'Firewall / Network': 'Firewall / Network',
  // source: apps/web/src/components/playbooks/packHelpers.ts:219
  'HTTP / Custom': 'HTTP / Custom',

  // ── batch B7b: playbooks editor, canvas and dialogs (2027-01-01)
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:50
  'New {label} step': 'New {label} step',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:120
  'Untitled Playbook': 'Untitled Playbook',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:266
  'Saved': 'Saved',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:269
  'Save failed: {error}': 'Save failed: {error}',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:280
  'Save the playbook first': 'Save the playbook first',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:294
  'Dry run started — run_id: {runId}': 'Dry run started — run_id: {runId}',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:298
  'Run failed: {error}': 'Run failed: {error}',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:310
  'Loading playbook…': 'Loading playbook…',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:323
  'Back': 'Back',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:341
  'Click to rename': 'Click to rename',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:363
  'Undo (⌘Z)': 'Undo (⌘Z)',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:364
  'Undo': 'Undo',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:372
  'Redo (⌘⇧Z)': 'Redo (⌘⇧Z)',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:373
  'Redo': 'Redo',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:383
  '+ Add Step': '+ Add Step',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:389
  "Dry-run this draft — unsaved edits included — on a chosen past alert's context": "Dry-run this draft — unsaved edits included — on a chosen past alert's context",
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:392
  'Preview vs alert': 'Preview vs alert',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:398
  'Save first': 'Save first',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:453
  'Ask AiSOC about this playbook': 'Ask AiSOC about this playbook',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:464
  'Metadata': 'Metadata',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:482
  'Trigger': 'Trigger',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:501
  'Manual': 'Manual',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:503
  'Case': 'Case',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:504
  'Schedule': 'Schedule',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:509
  'Tags (comma sep)': 'Tags (comma sep)',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:542
  'Steps ({count})': 'Steps ({count})',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:571
  'No steps yet': 'No steps yet',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:583
  'Empty playbook': 'Empty playbook',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:586
  'Add your first step to get started': 'Add your first step to get started',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:610
  'Step Inspector': 'Step Inspector',
  // source: apps/web/src/components/playbooks/PlaybookEditor.tsx:647
  'Choose Step Type': 'Choose Step Type',
  // source: apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:145
  'retry ×{count}': 'retry ×{count}',
  // source: apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:462
  '{count} step': '{count} step',
  // source: apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:475
  '{count} edge': '{count} edge',
  // source: apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:476
  '{count} edges': '{count} edges',
  // source: apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:482
  'press Delete to remove': 'press Delete to remove',
  // source: apps/web/src/components/playbooks/connectionValidation.ts:88
  'A step cannot connect to itself.': 'A step cannot connect to itself.',
  // source: apps/web/src/components/playbooks/connectionValidation.ts:94
  'Source step {sourceId} no longer exists.': 'Source step {sourceId} no longer exists.',
  // source: apps/web/src/components/playbooks/connectionValidation.ts:97
  'Target step {targetId} no longer exists.': 'Target step {targetId} no longer exists.',
  // source: apps/web/src/components/playbooks/connectionValidation.ts:102
  '{type} is terminal — it cannot have outgoing edges.': '{type} is terminal — it cannot have outgoing edges.',
  // source: apps/web/src/components/playbooks/connectionValidation.ts:110
  'That connection would create a cycle. Playbooks must be acyclic.': 'That connection would create a cycle. Playbooks must be acyclic.',
  // source: apps/web/src/components/playbooks/connectionValidation.ts:121
  'Condition already has a {branch} branch to that step.': 'Condition already has a {branch} branch to that step.',
  // source: apps/web/src/components/playbooks/connectionValidation.ts:132
  'This step already has an outgoing connection. Remove it before adding a new one, or convert to a condition.': 'This step already has an outgoing connection. Remove it before adding a new one, or convert to a condition.',
  // source: apps/web/src/components/playbooks/connectionValidation.ts:138
  'That connection already exists.': 'That connection already exists.',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:60
  'Playbook preview': 'Playbook preview',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:65
  'Close preview': 'Close preview',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:79
  'Shipped reference pack — read-only. Fork to customize.': 'Shipped reference pack — read-only. Fork to customize.',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:99
  'Trigger: {label}': 'Trigger: {label}',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:121
  'This playbook has no steps yet.': 'This playbook has no steps yet.',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:127
  'Loading DAG preview…': 'Loading DAG preview…',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:145
  'Fork to make a local copy you can edit and enable.': 'Fork to make a local copy you can edit and enable.',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:146
  'Open in editor to modify steps.': 'Open in editor to modify steps.',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:155
  'Fork to my playbooks': 'Fork to my playbooks',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:162
  'Open editor': 'Open editor',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:162
  'View source': 'View source',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:177
  'schedule ({cron})': 'schedule ({cron})',
  // source: apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:180
  'alert ({severity})': 'alert ({severity})',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:105
  'Could not load recent alerts ({error}).': 'Could not load recent alerts ({error}).',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:159
  'Preview playbook against a past alert': 'Preview playbook against a past alert',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:165
  'Preview against a past alert': 'Preview against a past alert',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:169
  'Dry-runs the playbook as it stands here — unsaved edits included — on the context a real alert would supply. No step dispatches, nothing is stored.': 'Dry-runs the playbook as it stands here — unsaved edits included — on the context a real alert would supply. No step dispatches, nothing is stored.',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:175
  'Close preview dialog': 'Close preview dialog',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:185
  'Choose the alert to rehearse on': 'Choose the alert to rehearse on',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:191
  'Filter by title…': 'Filter by title…',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:197
  'Loading recent alerts…': 'Loading recent alerts…',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:206
  'No alerts to pick from — connect a data source or adjust the filter.': 'No alerts to pick from — connect a data source or adjust the filter.',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:243
  'Previewing…': 'Previewing…',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:243
  'Run preview': 'Run preview',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:256
  'Previewed on': 'Previewed on',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:258
  '— run status': '— run status',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:280
  'unknown': 'unknown',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:280
  'success': 'success',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:284
  'step {index}': 'step {index}',
  // source: apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:301
  'Context the playbook read': 'Context the playbook read',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:41
  'High-sev exfil → isolate + notify': 'High-sev exfil → isolate + notify',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:43
  'When a high-severity exfil alert fires on a prod S3 bucket, isolate the IAM role, snapshot the bucket policy and page on-call.': 'When a high-severity exfil alert fires on a prod S3 bucket, isolate the IAM role, snapshot the bucket policy and page on-call.',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:47
  'Account takeover → disable + reset': 'Account takeover → disable + reset',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:49
  'On a critical account-takeover case, disable the user, reset the password, revoke sessions and notify the SOC.': 'On a critical account-takeover case, disable the user, reset the password, revoke sessions and notify the SOC.',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:91
  'Add a description of the playbook you want.': 'Add a description of the playbook you want.',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:96
  'Prompt is too long (max {max} chars).': 'Prompt is too long (max {max} chars).',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:111
  'Drafter returned HTTP {status}': 'Drafter returned HTTP {status}',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:118
  'Drafter returned an unexpected payload — try again.': 'Drafter returned an unexpected payload — try again.',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:129
  'Network error': 'Network error',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:164
  'Draft a playbook from a prompt': 'Draft a playbook from a prompt',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:168
  'Describe what should happen — AiSOC drafts the DAG, you review and save.': 'Describe what should happen — AiSOC drafts the DAG, you review and save.',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:191
  'e.g. "When a high-severity exfil alert fires on a prod S3 bucket, isolate the IAM role, snapshot the bucket policy, and page on-call."': 'e.g. "When a high-severity exfil alert fires on a prod S3 bucket, isolate the IAM role, snapshot the bucket policy, and page on-call."',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:199
  '{count}/{max} chars · Press Cmd/Ctrl-Enter to draft': '{count}/{max} chars · Press Cmd/Ctrl-Enter to draft',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:217
  'Try one of:': 'Try one of:',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:249
  'Draft playbook': 'Draft playbook',
  // source: apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:249
  'Drafting…': 'Drafting…',

  // ── batch B7c-1: connectors add-more modal (2027-01-01)
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:201
  '— none —': '— none —',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:360
  'No connector types are registered in this build.': 'No connector types are registered in this build.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:368
  'No connectors match': 'No connectors match',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:387
  'Most teams pick': 'Most teams pick',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:403
  'OAuth one-click': 'OAuth one-click',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:421
  'Endpoint': 'Endpoint',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:421
  'Source Control': 'Source Control',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:499
  'Failed to ask the troubleshooter': 'Failed to ask the troubleshooter',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:510
  'Connection failed': 'Connection failed',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:522
  'Ask AI to fix': 'Ask AI to fix',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:530
  'Diagnosing failure…': 'Diagnosing failure…',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:536
  'Troubleshooter unavailable: {error}': 'Troubleshooter unavailable: {error}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:544
  'Likely cause': 'Likely cause',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:550
  'Try this': 'Try this',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:565
  'Open setup guide →': 'Open setup guide →',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:656
  'Failed to load OAuth app': 'Failed to load OAuth app',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:686
  'Failed to start OAuth flow': 'Failed to start OAuth flow',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:708
  'One-click OAuth': 'One-click OAuth',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:711
  'Connect with {name} via OAuth': 'Connect with {name} via OAuth',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:715
  "Recommended. We'll redirect you to {name} to grant access, then store the rotated tokens in the AiSOC vault. No long-lived secrets to paste.": "Recommended. We'll redirect you to {name} to grant access, then store the rotated tokens in the AiSOC vault. No long-lived secrets to paste.",
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:723
  'OAuth app last updated {when}': 'OAuth app last updated {when}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:727
  'App registered': 'App registered',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:735
  'Checking OAuth registration…': 'Checking OAuth registration…',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:739
  "Couldn't check OAuth registration: {error}": "Couldn't check OAuth registration: {error}",
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:754
  'Connect with {name}': 'Connect with {name}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:761
  'Rotate client credentials': 'Rotate client credentials',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:828
  'Client ID and Client Secret are required': 'Client ID and Client Secret are required',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:848
  'OAuth app registered': 'OAuth app registered',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:851
  'Failed to register OAuth app': 'Failed to register OAuth app',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:865
  'First time connecting? Register your OAuth app in {name} (using the redirect URI shown in the docs), then paste the client credentials below.': 'First time connecting? Register your OAuth app in {name} (using the redirect URI shown in the docs), then paste the client credentials below.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:872
  'Client ID': 'Client ID',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:886
  'Client Secret': 'Client Secret',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:892
  'Re-enter to rotate': 'Re-enter to rotate',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:902
  'Override authorize URL, token URL, or scopes': 'Override authorize URL, token URL, or scopes',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:907
  'Authorize URL': 'Authorize URL',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:920
  'Token URL': 'Token URL',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:933
  'Scopes (space- or comma-separated)': 'Scopes (space- or comma-separated)',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:945
  'Schema default: {scopes}': 'Schema default: {scopes}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:961
  'Update OAuth app': 'Update OAuth app',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:961
  'Register OAuth app': 'Register OAuth app',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1022
  'Instance name': 'Instance name',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1029
  '{name} — production': '{name} — production',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1034
  'Shown in the connectors list and on alerts ingested through this connector.': 'Shown in the connectors list and on alerts ingested through this connector.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1052
  'Or use static credentials instead': 'Or use static credentials instead',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1090
  'Need help?': 'Need help?',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1097
  'View setup guide': 'View setup guide',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1166
  'Polling failed': 'Polling failed',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1217
  'Data is flowing': 'Data is flowing',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1219
  'No data yet': 'No data yet',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1220
  'Waiting for first event…': 'Waiting for first event…',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1225
  'AiSOC received the first event from': 'AiSOC received the first event from',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1227
  '. The connector is healthy and on its normal poll cadence.': '. The connector is healthy and on its normal poll cadence.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1231
  "We didn't see any events from": "We didn't see any events from",
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1234
  "in five minutes. This is normal for low-volume sources, but if you expect activity, check the connector's Health tab for poll errors.": "in five minutes. This is normal for low-volume sources, but if you expect activity, check the connector's Health tab for poll errors.",
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1239
  'AiSOC is polling': 'AiSOC is polling',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1242
  'on its configured cadence. The first batch usually lands within a minute or two.': 'on its configured cadence. The first batch usually lands within a minute or two.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1250
  'First event': 'First event',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1265
  '{time} elapsed': '{time} elapsed',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1273
  'Polling error: {error}': 'Polling error: {error}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1282
  'You can close this dialog at any time — verification keeps running in the background. Health and freshness for this connector live on its detail page.': 'You can close this dialog at any time — verification keeps running in the background. Health and freshness for this connector live on its detail page.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1297
  'Close — keep waiting in background': 'Close — keep waiting in background',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1410
  'Failed to load connector catalog': 'Failed to load connector catalog',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1468
  'Connection test passed': 'Connection test passed',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1470
  'Connection test failed': 'Connection test failed',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1490
  'Please give this connector an instance name': 'Please give this connector an instance name',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1504
  'Connected {name}': 'Connected {name}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1521
  'Failed to save connector': 'Failed to save connector',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1575
  'Configure {name}': 'Configure {name}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1576
  'Verifying {name}': 'Verifying {name}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1581
  'Pick a security tool to connect. Credentials are encrypted with the AiSOC vault.': 'Pick a security tool to connect. Credentials are encrypted with the AiSOC vault.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1585
  'Credentials are tested against the upstream API and only saved on success.': 'Credentials are tested against the upstream API and only saved on success.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1588
  'Watching for the first event to land. This is normally seconds for high-volume sources.': 'Watching for the first event to land. This is normally seconds for high-volume sources.',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1630
  'Search by name, vendor, or capability': 'Search by name, vendor, or capability',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1641
  'Filtered to': 'Filtered to',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1646
  'Clear category filter': 'Clear category filter',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1674
  'Failed to load connector catalog: {error}': 'Failed to load connector catalog: {error}',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1715
  '{count} connector type available': '{count} connector type available',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1716
  '{count} connector types available': '{count} connector types available',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1737
  '← Back': '← Back',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1750
  'Connection successful': 'Connection successful',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1765
  'Test connection': 'Test connection',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1776
  'Save connector': 'Save connector',
  // source: apps/web/src/components/connectors/AddConnectorModal.tsx:1786
  'Verification continues in the background even after you close.': 'Verification continues in the background even after you close.',

  // ── batch B7c-2: connectors views, list, edit modal, inbox panel (2027-01-01)
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:192
  'Connector changed or was removed. Run Test again after the list refreshes.': 'Connector changed or was removed. Run Test again after the list refreshes.',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:211
  'Delete connector "{name}"? This stops polling and removes its credentials. Already-ingested alerts are preserved.': 'Delete connector "{name}"? This stops polling and removes its credentials. Already-ingested alerts are preserved.',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:220
  'Removed {name}': 'Removed {name}',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:229
  'Failed to delete connector': 'Failed to delete connector',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:251
  'Security tool integrations and data source management': 'Security tool integrations and data source management',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:262
  'Add Connector': 'Add Connector',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:288
  'Events Ingested': 'Events Ingested',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:294
  'Schema Drift (24h)': 'Schema Drift (24h)',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:300
  'Most recent drift: {when}': 'Most recent drift: {when}',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:306
  'Events Dropped': 'Events Dropped',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:310
  'Filtered out by pre-ingest pipeline rules': 'Filtered out by pre-ingest pipeline rules',
  // source: apps/web/src/components/connectors/ConnectorsView.tsx:339
  'Connectors unavailable': 'Connectors unavailable',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:117
  'Fresh': 'Fresh',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:118
  'Late': 'Late',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:119
  'Stalled': 'Stalled',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:166
  '+{count} new field': '+{count} new field',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:166
  '+{count} new fields': '+{count} new fields',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:171
  '-{count} removed field': '-{count} removed field',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:171
  '-{count} removed fields': '-{count} removed fields',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:175
  'at {when}': 'at {when}',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:193
  'Last event {time} ago': 'Last event {time} ago',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:196
  'No events received yet': 'No events received yet',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:197
  'expected every {time}': 'expected every {time}',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:279
  'Schema drift': 'Schema drift',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:279
  'Schema changed': 'Schema changed',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:293
  '{count} event dropped by pre-ingest filter rules': '{count} event dropped by pre-ingest filter rules',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:294
  '{count} events dropped by pre-ingest filter rules': '{count} events dropped by pre-ingest filter rules',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:307
  '{count} dropped': '{count} dropped',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:315
  'Events ingested': 'Events ingested',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:347
  'Configure': 'Configure',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:376
  '✓ Connection successful': '✓ Connection successful',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:376
  '✗ Connection failed': '✗ Connection failed',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:428
  'The connector list could not be loaded.': 'The connector list could not be loaded.',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:432
  'Treat this as unknown rather than as an empty estate — see the message above, and retry from there.': 'Treat this as unknown rather than as an empty estate — see the message above, and retry from there.',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:457
  'Connect your first security tool to start ingesting alerts. Credentials are encrypted at rest with the AiSOC vault.': 'Connect your first security tool to start ingesting alerts. Credentials are encrypted at rest with the AiSOC vault.',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:468
  'Add your first connector': 'Add your first connector',
  // source: apps/web/src/components/connectors/ConnectorInstanceList.tsx:502
  'Connect a new security tool': 'Connect a new security tool',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:200
  'Required: {fields}': 'Required: {fields}',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:211
  'Saved {name}. Run Test to check the new credentials.': 'Saved {name}. Run Test to check the new credentials.',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:214
  'Saved {name}': 'Saved {name}',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:251
  'Edit {name}': 'Edit {name}',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:255
  'Only the fields you change are saved. Stored credentials are never shown; leave a credential blank to keep it.': 'Only the fields you change are saved. Stored credentials are never shown; leave a credential blank to keep it.',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:300
  'The settings form could not be loaded: {error}. The name can still be changed.': 'The settings form could not be loaded: {error}. The name can still be changed.',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:308
  'This build does not register a': 'This build does not register a',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:311
  'connector, so there is no settings form for it. The name can still be changed.': 'connector, so there is no settings form for it. The name can still be changed.',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:323
  'Stored — leave blank to keep': 'Stored — leave blank to keep',
  // source: apps/web/src/components/connectors/EditConnectorModal.tsx:339
  'Type a new value to replace the stored one.': 'Type a new value to replace the stored one.',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:44
  'Alerting': 'Alerting',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:50
  'Generic': 'Generic',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:56
  'Source control': 'Source control',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:113
  'Copied {label}': 'Copied {label}',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:114
  "Couldn't copy {label} — copy by hand": "Couldn't copy {label} — copy by hand",
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:134
  "Copy this URL — it won't be shown again": "Copy this URL — it won't be shown again",
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:138
  "Paste the URL into your vendor's webhook configuration. AiSOC stores only a fingerprint after this dialog closes; if you lose it, rotate the token to mint a new one.": "Paste the URL into your vendor's webhook configuration. AiSOC stores only a fingerprint after this dialog closes; if you lose it, rotate the token to mint a new one.",
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:153
  'Inbox URL': 'Inbox URL',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:164
  'URL': 'URL',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:167
  'Copy URL': 'Copy URL',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:172
  'Token (already embedded in URL — exposed for SDK / scripted setups)': 'Token (already embedded in URL — exposed for SDK / scripted setups)',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:183
  'token': 'token',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:186
  'Copy token': 'Copy token',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:193
  'HMAC verification is enabled. Configure your vendor to sign requests with header': 'HMAC verification is enabled. Configure your vendor to sign requests with header',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:196
  'or': 'or',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:261
  'Pick a vendor template first': 'Pick a vendor template first',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:265
  'HMAC secret must be at least 16 characters': 'HMAC secret must be at least 16 characters',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:275
  'Minted {name} URL': 'Minted {name} URL',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:288
  'Failed to mint inbox URL': 'Failed to mint inbox URL',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:304
  'Vendor template': 'Vendor template',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:328
  'Label (optional)': 'Label (optional)',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:339
  'Helps you tell tokens apart when the same template is used by multiple vendors or environments.': 'Helps you tell tokens apart when the same template is used by multiple vendors or environments.',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:352
  'Require HMAC signature on inbound requests': 'Require HMAC signature on inbound requests',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:356
  'Recommended when the vendor supports it. Without HMAC the URL token is the sole authenticator.': 'Recommended when the vendor supports it. Without HMAC the URL token is the sole authenticator.',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:364
  'Shared secret (≥ 16 chars)': 'Shared secret (≥ 16 chars)',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:383
  'Minting…': 'Minting…',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:383
  'Mint URL': 'Mint URL',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:415
  'No inbox URLs yet.': 'No inbox URLs yet.',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:417
  'Mint one above to give a vendor a place to push alerts.': 'Mint one above to give a vendor a place to push alerts.',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:428
  'Template': 'Template',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:429
  'Label': 'Label',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:451
  'on': 'on',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:454
  'off': 'off',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:475
  'Mint a new token with the same template/label/HMAC and revoke this one': 'Mint a new token with the same template/label/HMAC and revoke this one',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:489
  'Permanently revoke this token. Vendor traffic will be rejected.': 'Permanently revoke this token. Vendor traffic will be rejected.',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:541
  'Failed to load inbox tokens': 'Failed to load inbox tokens',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:572
  'Rotated — copy the new URL before closing': 'Rotated — copy the new URL before closing',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:581
  'Failed to rotate token': 'Failed to rotate token',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:594
  'Revoke this inbox URL? Vendor traffic to it will be rejected immediately. This cannot be undone — you would need to mint a new URL and reconfigure the vendor.': 'Revoke this inbox URL? Vendor traffic to it will be rejected immediately. This cannot be undone — you would need to mint a new URL and reconfigure the vendor.',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:602
  'Token revoked': 'Token revoked',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:610
  'Failed to revoke token': 'Failed to revoke token',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:655
  'Universal capture (push)': 'Universal capture (push)',
  // source: apps/web/src/components/connectors/InboxTokensPanel.tsx:659
  'Mint webhook URLs for any vendor that can POST JSON, send email, or speak CEF/HEC.': 'Mint webhook URLs for any vendor that can POST JSON, send email, or speak CEF/HEC.',
} as const;

export type EnFull = typeof enFull;
