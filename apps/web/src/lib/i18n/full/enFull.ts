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
} as const;

export type EnFull = typeof enFull;
