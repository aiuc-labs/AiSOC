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

  // ─── B1b: SettingsView ──────────────────────────────────────────────────────
  //
  // Terms as fixed in GLOSSARY §3.1c. Two readings worth stating because they
  // are one word apart: `Plan` is 「套餐」 (a subscription plan, not a plan of
  // work), and the `Live` provider pill is 「在线」 (calls actually answer)
  // while `Real-time` on the email digest is 「实时」 — a state versus a cadence.
  // `pod` stays Latin because it names the deployment unit.

  // ── shell: header and tab shopfront ───────────────────────────────────────────
  'Settings sections': '设置分区',
  'Configure your account, the workspace, and the integrations that feed the SOC. Most preferences sync across devices; appearance and per-device notification preferences live on this device only.': '配置您的账号、工作区，以及为 SOC 提供数据的集成。多数偏好会跨设备同步；外观与按设备区分的通知偏好仅保存在本设备上。',
  'Profile': '个人资料',
  'Identity and personal display preferences.': '身份与个人显示偏好。',
  'Workspace': '工作区',
  'Tenant, branding, locale.': '租户、品牌、区域设置。',
  'Integrations': '集成',
  'Connected log sources, EDRs, identity providers.': '已连接的日志源、EDR、身份提供方。',
  'Autonomy guardrails': '自主性护栏',
  'Per-action confidence thresholds for agent actions.': '针对智能体各项动作的置信度阈值。',
  'API keys': 'API 密钥',
  'Programmatic access for pipelines and integrations.': '面向流水线与集成的程序化访问。',
  'SCIM provisioning': 'SCIM 预配',
  'Bearer credentials your identity provider uses to create and deprovision principals.': '您的身份提供方用来创建和取消预配主体的 Bearer 凭据。',
  'Branding': '品牌',
  'Product name, colours and support details for this organisation.': '本组织的产品名称、配色与支持信息。',
  'How long this tenant keeps raw events, alerts and audit history.': '本租户保留原始事件、告警与审计历史的时长。',
  'Rule packs': '规则包',
  'Detection content you curate and assign to the tenants you manage.': '由您整理并分配给所管理租户的检测内容。',
  'Delegations': '委派',
  'Standing grants your organisation holds into managed tenants.': '您的组织对托管租户持有的长期授权。',
  'Notifications': '通知',
  'How and when AiSOC should ping you.': 'AiSOC 应以何种方式、在何时提醒您。',
  'Appearance': '外观',
  'Theme, density, animations.': '主题、密度、动画。',
  'Deployment & AI': '部署与 AI',
  'Live air-gap policy and LLM provider snapshot for this AiSOC pod.': '本 AiSOC pod 的实时气隙策略与 LLM 提供方快照。',
  'Audit log': '审计日志',
  'Recent administrative events.': '最近的管理事件。',
  'About': '关于',
  'Version, license, links.': '版本、许可证、链接。',

  // ── Profile ───────────────────────────────────────────────────────────────────
  'Profile updated': '个人资料已更新',
  'Your identity inside this workspace. Used in cases, audit, and assignments.': '您在本工作区中的身份。用于案件、审计与分派。',
  'Save changes': '保存更改',
  'Unnamed user': '未命名用户',
  'Avatar generated from initials.': '头像由姓名首字母生成。',
  'Custom avatars': '自定义头像',
  'Planned for v1.1': '计划于 v1.1 提供',
  'Display name': '显示名称',
  'e.g. Avi Sharma': '例如：Avi Sharma',
  'Used for notifications and login.': '用于通知与登录。',
  'Job title': '职位',
  'e.g. SOC Analyst': '例如：SOC 分析师',
  'Timezone': '时区',
  'Used to localize timestamps.': '用于本地化时间戳。',
  'Profile preferences are persisted to your user account and sync across devices when you sign in.': '个人资料偏好会持久化到您的用户账号，并在您登录后跨设备同步。',

  // ── Workspace ─────────────────────────────────────────────────────────────────
  'Tenant identity and locale settings. Available to workspace administrators.': '租户身份与区域设置。仅工作区管理员可用。',
  'Could not load workspace details': '无法加载工作区详情',
  'Workspace name': '工作区名称',
  'Tenant ID': '租户 ID',
  'Plan': '套餐',
  'Slug': '短标识',
  'Default locale': '默认区域设置',
  'Members': '成员',
  '{count} active operator in this workspace{total}.': '本工作区有 {count} 名启用状态的运营方{total}。',
  '{count} active operators in this workspace{total}.': '本工作区有 {count} 名启用状态的运营方{total}。',
  ' ({total} total)': '（共 {total} 名）',
  'Could not load members': '无法加载成员',
  'Inactive': '已停用',
  'You are the only active admin — promote another admin before changing your own role': '您是唯一处于启用状态的管理员——请在更改自己的角色之前先提升另一名管理员',
  "Change {email}'s role": '更改 {email} 的角色',

  // ── Integrations ──────────────────────────────────────────────────────────────
  'Test sent to {name}': '已向 {name} 发送测试',
  '{name}: {result} • {latency}ms': '{name}：{result} • 耗时 {latency}ms',
  'Failed': '失败',
  'Test request failed': '测试请求失败',
  'Connector enabled': '连接器已启用',
  'Connector disabled': '连接器已停用',
  'Could not update connector': '无法更新连接器',
  'Manage the connectors that stream telemetry into AiSOC.': '管理向 AiSOC 传输遥测数据的连接器。',
  '+ Add connector': '+ 添加连接器',
  'Errors': '错误',
  'Error': '错误',
  'Configuring': '配置中',
  'Could not load integrations': '无法加载集成',
  'No connectors yet': '尚无连接器',
  'Add your first integration to start streaming events into AiSOC.': '添加您的第一个集成，开始向 AiSOC 传输事件。',
  'Add connector': '添加连接器',
  'Type:': '类型：',
  'Last sync': '最近同步',
  '{count} events': '{count} 个事件',
  'Test': '测试',

  // ── API keys ──────────────────────────────────────────────────────────────────
  'Could not load API keys.': '无法加载 API 密钥。',
  'Give the key a name': '请为该密钥填写名称',
  'API key created': 'API 密钥已创建',
  'Could not create the API key': '无法创建 API 密钥',
  'Key revoked': '密钥已撤销',
  'Could not revoke the key': '无法撤销该密钥',
  'Copied to clipboard': '已复制到剪贴板',
  'Long-lived tokens used by pipelines, forwarders, and webhooks.': '供流水线、转发器与 Webhook 使用的长期令牌。',
  'Name||object': '名称',
  'e.g. Detection-as-Code pipeline': '例如：检测即代码流水线',
  'Generating…': '生成中…',
  'Generate key': '生成密钥',
  'Save this key now — it will not be shown again.': '请立即保存此密钥——它不会再次显示。',
  'Copy': '复制',
  'Dismiss': '忽略',
  'Could not load API keys': '无法加载 API 密钥',
  'Loading API keys…': '正在加载 API 密钥…',
  'No API keys yet': '尚无 API 密钥',
  'Create your first key above to authenticate pipelines.': '在上方创建您的第一个密钥，用于流水线鉴权。',
  'Prefix': '前缀',
  'Scopes': '作用域',
  'Last used': '最近使用',
  'Revoke': '撤销',

  // ── Notifications ─────────────────────────────────────────────────────────────
  'Saved on this device': '已保存在本设备',
  'This browser does not support Web Push': '此浏览器不支持 Web Push',
  'Allow notifications in your browser to enable alert push': '请在浏览器中允许通知以启用告警推送',
  'Service worker registration failed': 'Service Worker 注册失败',
  'Web Push is not configured on the server': '服务器未配置 Web Push',
  'Alert push enabled on this device': '已在本设备启用告警推送',
  'Alert push enabled, but preferences could not be saved locally.': '告警推送已启用，但偏好无法保存在本地。',
  'Alert push preferences applied to this device': '告警推送偏好已应用到本设备',
  'Alert push preferences applied, but could not be saved locally.': '告警推送偏好已应用，但无法保存在本地。',
  'Saved locally. Enable Web Push to receive alerts.': '已保存在本地。请启用 Web Push 以接收告警。',
  'Saved locally. No Web Push subscription is active on this device.': '已保存在本地。本设备上没有活动的 Web Push 订阅。',
  'Could not save preferences locally. No Web Push subscription is active on this device.': '无法将偏好保存在本地。本设备上没有活动的 Web Push 订阅。',
  'Saved locally, but push could not be updated': '已保存在本地，但推送无法更新',
  'Preferences could not be saved locally or applied to push': '偏好既无法保存在本地，也无法应用到推送',
  'Configure alert delivery to this device, to Slack and to Microsoft Teams.': '配置向本设备、Slack 与 Microsoft Teams 投递告警的方式。',
  'Desktop notifications': '桌面通知',
  'Enable alert pages for this device. Agent approvals and on-call notices are separate.': '为本设备启用告警提醒。智能体审批与值班通知另走独立通道。',
  'Minimum alert risk to notify': '触发通知的最低告警风险',
  'Inclusive: High also notifies Critical; Medium adds Medium; Low includes all four levels.': '包含式：高危同时通知严重；中危再增加中危；低危包含全部四个级别。',
  'Critical only': '仅严重',
  'High and Critical (default)': '高危与严重（默认）',
  'Medium and above': '中危及以上',
  'Low and above': '低危及以上',
  'Enable / refresh Web Push on this device': '在本设备启用 / 刷新 Web Push',
  'Web Push requires browser permission and VAPID configuration. This per-device threshold affects fused alert push only, not the alert inbox, email digests, playbook notifications, or approval requests.': 'Web Push 需要浏览器授权与 VAPID 配置。此按设备阈值仅影响融合后的告警推送，不影响告警收件箱、邮件摘要、剧本通知或审批请求。',
  'Alert sounds': '告警提示音',
  'Play a short tone when a critical alert arrives.': '收到严重告警时播放简短提示音。',
  'Auto-open Copilot for high-severity alerts': '高危告警时自动打开 AI 助手',
  'Surfaces an investigation suggestion as soon as a critical alert lands.': '严重告警一到达即呈现调查建议。',
  'Email digest frequency': '邮件摘要频率',
  'Roll-up email summarizing alerts and case activity.': '汇总告警与案件活动的汇总邮件。',
  'Real-time': '实时',
  'Hourly': '每小时',
  'Daily': '每天',
  'Off': '关闭',
  'Default time range': '默认时间范围',
  'Used by Hunt, Dashboard, and Cases when you first arrive.': '首次进入威胁狩猎、仪表板与案件时采用的默认范围。',
  'Last 15 minutes': '最近 15 分钟',
  'Last hour': '最近 1 小时',
  'Last 24 hours': '最近 24 小时',
  'Last 7 days': '最近 7 天',

  // ── Appearance ────────────────────────────────────────────────────────────────
  'Tune how AiSOC looks and animates on this device.': '调整 AiSOC 在本设备上的外观与动画。',
  'Theme': '主题',
  'Pick the palette this browser uses. Synced to your user profile.': '选择此浏览器使用的配色。会同步到您的用户资料。',
  'dark': '深色',
  'light': '浅色',
  'Match OS preference': '跟随操作系统偏好',
  'Operations-room dark': '运营指挥室深色',
  'High-contrast light': '高对比度浅色',
  'Density': '密度',
  'comfortable': '舒适',
  'compact': '紧凑',
  'Default — relaxed spacing': '默认——宽松间距',
  'Tighter rows for high-density workloads': '高密度工作负载下更紧凑的行距',
  'Reduce motion': '减少动态效果',
  'Disable non-essential animations. Recommended if you have motion sensitivity.': '关闭非必要的动画。如您对动效敏感，建议开启。',

  // ── Deployment & AI ───────────────────────────────────────────────────────────
  'Air-gap policy, LLM provider snapshot, and per-tenant BYOK overrides for this AiSOC pod.': '本 AiSOC pod 的气隙策略、LLM 提供方快照与按租户的 BYOK 覆盖。',
  'Could not load deployment status': '无法加载部署状态',
  'The air-gap policy and provider snapshot above are sampled live from this pod and mirror the egress gate exactly. To change them cluster-wide, update environment variables and redeploy. See': '上方的气隙策略与提供方快照来自本 pod 的实时采样，与出站网关完全一致。如需在集群范围修改，请更新环境变量并重新部署。请参阅',
  'Air-gapped deployments': '气隙隔离部署',
  '.': '。',
  'Air-gap policy': '气隙策略',
  'Enforced by the egress gate before any outbound HTTP request.': '在任何对外 HTTP 请求之前由出站网关强制执行。',
  'Enabled': '已启用',
  'Policy': '策略',
  'Operator allowlist': '运营方允许列表',
  '— none configured —': '—— 未配置 ——',
  'Always-allowed private suffixes': '始终允许的私有后缀',
  'LLM provider': 'LLM 提供方',
  'Where Explain, triage, and other AI features will call out to.': '解读、研判及其他 AI 功能将调用的目标位置。',
  'Local': '本地',
  'Unconfigured': '未配置',
  'Cloud': '云端',
  'Fallback path': '回退路径',
  'Degraded': '降级',
  'Live': '在线',
  'Air-gap policy is blocking this LLM host.': '气隙策略正在阻止此 LLM 主机。',
  'is not in the operator allowlist. Live AI calls will refuse and Explain will fall back to the deterministic OCSF/MITRE summary. Add the host to': '不在运营方允许列表中。实时 AI 调用会被拒绝，解读将回退到确定性的 OCSF/MITRE 摘要。请将该主机添加到',
  'or switch to a private LLM endpoint.': '或改用私有 LLM 端点。',
  'Falling back to deterministic summaries.': '正在回退到确定性摘要。',
  'The provider is configured but recent calls are failing.': '提供方已配置，但最近的调用正在失败。',
  'Recent calls': '最近的调用',
  'Model': '模型',
  'Base URL': '基础 URL',
  'Host': '主机',
  'API key': 'API 密钥',
  'Set': '已设置',
  'Not set': '未设置',
  'Air-gap compliant': '符合气隙要求',
  'N/A — air-gap off': '不适用——气隙未启用',
  'Yes': '是',
  'No': '否',
  'Custom endpoint': '自定义端点',
  'Not configured': '未配置',

  // ── Audit log ─────────────────────────────────────────────────────────────────
  'Recent administrative events. Full searchable audit history is available via the API.': '最近的管理事件。完整的可检索审计历史可通过 API 获取。',
  'Administrative events are recorded in the searchable audit log.': '管理事件记录在可检索的审计日志中。',
  'Open the audit log': '打开审计日志',

  // ── About ─────────────────────────────────────────────────────────────────────
  'About AiSOC': '关于 AiSOC',
  'Open-source SOC platform — community-built, AGPL-3.0 licensed.': '开源 SOC 平台——社区共建，AGPL-3.0 许可。',
  'Version': '版本',
  'Loading…': '加载中…',
  'Unknown': '未知',
  'Build': '构建',
  'Self-hosted • Docker Compose': '自托管 • Docker Compose',
  'License': '许可证',
  'Source': '源码',
  'AiSOC is community-driven. Issues, ideas, and PRs welcome on GitHub. See the': 'AiSOC 由社区驱动。欢迎在 GitHub 上提交问题、想法与 PR。请参阅',
  'contributing guide': '贡献指南',
  'to get started.': '开始使用。',
  'Changelog →': '更新日志 →',
  'Report a vulnerability →': '报告漏洞 →',

};
