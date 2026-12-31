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

  // ─── B1a: the settings core views (UsersView, AssignRoleModal) ─────────────
  //
  // Terminology as fixed in GLOSSARY §3.1 (B1a block): role=角色, status words
  // are 「已启用」/「已停用」 while the actions stay 「启用」/「停用」, and the
  // English em dash is written 「——」. Bodies of messages are translated
  // whole including the trailing colon the English prompt carries.

  '{email} is now {role} — effective on their next request.': '{email} 现为 {role}——对其下一次请求生效。',
  'Role assignment failed': '无法分配角色',
  'Assign role': '分配角色',
  'disabled — assignments refused': '已停用——拒绝分配角色',
  Role: '角色',
  ' — SSO default': ' —— SSO 默认',
  'Reason (required, audited)': '原因（必填，记录审计）',
  'Why is this role changing? Stored in the audit log with actor, target, old and new role.':
    '为何更改此角色？该说明会连同操作人、目标对象及新旧角色写入审计日志。',
  'Granting admin confers full control of this workspace, including user, role, SSO and audit management. Confirm you intend this.':
    '授予 admin 即赋予本工作区完全控制权，包括用户、角色、SSO 与审计管理。请确认您确实要这样做。',
  'You are the only active admin. Promote another admin before changing your own role — the server refuses this request (409) and the break-glass account is the last door.':
    '您是唯一处于启用状态的管理员。请在更改自己的角色之前先提升另一名管理员——服务器会拒绝该请求（409），而应急账号是最后一道门。',
  Cancel: '取消',
  'Assigning…': '正在分配…',
  'Role unchanged': '角色未更改',
  'Assign {role}': '分配 {role}',

  active: '已启用',
  disabled: '已停用',
  '{email} → {roles}. Their active sessions were revoked; the new permissions apply on their next sign-in.':
    '{email} → {roles}。其活动会话已被撤销；新权限将在其下次登录时生效。',
  'Role change failed': '无法更改角色',
  'Edit roles': '编辑角色',
  'Roles (multi-select — permissions merge)': '角色（多选——权限合并）',
  system: '系统',
  'SSO default': 'SSO 默认',
  'Select at least one role.': '请至少选择一个角色。',
  'Why are these roles changing? Stored in the audit log with actor, target, old and new roles.':
    '为何更改这些角色？该说明会连同操作人、目标对象及新旧角色写入审计日志。',
  'Granting admin confers full control of this workspace — users, roles, SSO and audit. Confirm you intend this.':
    '授予 admin 即赋予本工作区完全控制权——用户、角色、SSO 与审计。请确认您确实要这样做。',
  'You appear to be removing your own admin role. If you are the last active admin the server will refuse this with a 409 — promote another admin first.':
    '您似乎正在移除自己的管理员角色。如果您是最后一个处于启用状态的管理员，服务器将以 409 拒绝该请求——请先提升另一名管理员。',
  'Saving…': '保存中…',
  'No changes': '未做更改',
  'Save {count} role': '保存 {count} 个角色',
  'Save {count} roles': '保存 {count} 个角色',
  'Reason to enable {email} (audited):': '启用 {email} 的原因（记录审计）：',
  'Reason to disable {email} (audited):': '停用 {email} 的原因（记录审计）：',
  'A reason is required.': '必须填写原因。',
  '{email} enabled': '{email} 已启用',
  '{email} disabled — cannot log in; role preserved, active sessions revoked.':
    '{email} 已停用——无法登录；角色保留，活动会话已撤销。',
  'Could not enable this member.': '无法启用此成员。',
  'Could not disable this member.': '无法停用此成员。',
  'You cannot delete your own account. Disable it instead.': '您不能删除自己的账号。请改为停用。',
  'Reason to PERMANENTLY DELETE {email} (audited):': '永久删除 {email} 的原因（记录审计）：',
  'This removes the account for good (audit history is kept). Type the email to confirm:':
    '这将永久移除该账号（审计历史会保留）。请输入邮箱以确认：',
  'Confirmation email did not match. Nothing was deleted.': '确认邮箱不匹配，未删除任何内容。',
  'Delete {email}? SSO users will be re-provisioned as viewer at next login.':
    '删除 {email}？SSO 用户将在下次登录时按查看者角色重新预配。',
  '{email} deleted — sessions revoked, audit written.': '{email} 已删除——会话已撤销，审计已写入。',
  'Could not delete this member.': '无法删除此成员。',
  'Search name or email…': '搜索姓名或邮箱…',
  'All roles': '全部角色',
  'Any status': '任意状态',
  Active: '已启用',
  Disabled: '已停用',
  Search: '搜索',
  '{count} member': '{count} 名成员',
  '{count} members': '{count} 名成员',
  'The user list could not be loaded.': '无法加载用户列表。',
  'Unknown error': '未知错误',
  Retry: '重试',
  'No users match these filters.': '没有用户符合这些筛选条件。',
  'This is an empty result set, not a load failure — the server answered successfully.':
    '这是空结果集，不是加载失败——服务器已成功应答。',
  Name: '姓名',
  Email: '电子邮箱',
  Status: '状态',
  'Role(s)': '角色',
  Provider: '提供方',
  'Last login': '最近登录',
  Created: '创建时间',
  Actions: '操作',
  'Edit role': '编辑角色',
  Disable: '停用',
  Enable: '启用',
  'You cannot delete your own account': '您不能删除自己的账号',
  'Permanently delete this member': '永久删除此成员',
  Delete: '删除',
  '← Prev': '← 上一页',
  '{from}–{to} of {total}': '第 {from}–{to} 条，共 {total} 条',
  'Next →': '下一页 →',
};
