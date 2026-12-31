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

  // ─── B1c: settings panels ───────────────────────────────────────────────
  //
  // Terminology as fixed in GLOSSARY §3.1/§3.1d: retention=保留期、policy=保留策略、
  // delegations=委派、managed tenant=托管租户、enforce=强制执行、
  // credential=凭据、rotate=轮换、revoke=撤销、white-labelled=白标。
  // Status words keep the B1a reading (已启用/已停用), and `Active` on a
  // credential reuses it rather than taking a context label (GLOSSARY §4.2.4).

  // ── RBACView ────────────────────────────────────────────────────────────
  Edit: '编辑',
  'Users holding this role in this workspace': '本工作区中持有此角色的用户',
  '{count} user': '{count} 名用户',
  '{count} users': '{count} 名用户',
  'New SSO sign-ins are provisioned with this role': '新的 SSO 登录会按此角色预配',
  'SSO default · protected': 'SSO 默认 · 受保护',
  'protected · non-deletable': '受保护 · 不可删除',
  'No permissions assigned': '未分配权限',
  'Name is required': '必须填写名称',
  'Role {role} updated — effective immediately for its {count} member(s).':
    '角色 {role} 已更新——对其 {count} 名成员立即生效。',
  'Role {name} created.': '角色 {name} 已创建。',
  'Save failed': '无法保存',
  'Edit Role — {name}': '编辑角色——{name}',
  'Create Role': '新建角色',
  'Name (machine id, immutable)': '名称（机器标识，不可更改）',
  'e.g. threat-hunter': '例如：threat-hunter',
  'The machine name reaches tokens, audit records and URLs — it cannot be renamed. Edit the display label instead.':
    '机器名会进入令牌、审计记录与 URL——它无法重命名。请改为编辑显示标签。',
  'Lowercase slug: letters, digits and dashes (e.g. threat-hunter). Reserved names (admin, viewer, infosec…) are refused.':
    '小写短标识：字母、数字与连字符（例如 threat-hunter）。保留名称（admin、viewer、infosec…）会被拒绝。',
  'Display label': '显示标签',
  'e.g. Threat Hunter': '例如：Threat Hunter',
  Description: '描述',
  'Optional description': '可选描述',
  'Permissions ({count} selected)': '权限（已选 {count} 项）',
  'Create role': '新建角色',
  'Catalog seeded: {roles} roles, {permissions} permissions, {memberships} memberships.':
    '目录已预置：{roles} 个角色、{permissions} 项权限、{memberships} 条成员关系。',
  'Seeding failed: {detail}': '预置失败：{detail}',
  'Delete role "{name}"? This cannot be undone.': '删除角色“{name}”？此操作无法撤销。',
  'Role {name} deleted.': '角色 {name} 已删除。',
  'Delete failed': '无法删除',
  'Roles & Permissions': '角色与权限',
  'Manage access control for your organization.': '管理您所在组织的访问控制。',
  '+ New Role': '+ 新建角色',
  'Roles unavailable': '角色不可用',
  'The role list could not be loaded.': '无法加载角色列表。',
  'Treat this as unknown rather than as a tenant with no roles defined.':
    '请将其视为未知状态，而不要当成没有定义任何角色的租户。',
  'No roles defined yet': '尚未定义角色',
  "Seed the standard catalog (viewer, infosec, admin) with its permissions, or create a custom role. Seeding is idempotent and backfills existing members' memberships so nobody loses access.":
    '预置标准目录（viewer、infosec、admin）及其权限，或创建自定义角色。预置是幂等的，并会为现有成员补齐成员关系，因此没有人会失去访问权。',
  'Seeding…': '预置中…',
  'Seed roles': '预置角色',

  // ── MfaView ─────────────────────────────────────────────────────────────
  'Could not read your MFA status.': '无法读取您的 MFA 状态。',
  'Could not start enrolment.': '无法开始注册。',
  'That code is not valid. Check that your phone’s clock is correct.':
    '该代码无效。请检查您手机的时间是否准确。',
  'That code is not valid, so the factor was not removed.': '该代码无效，因此未移除该因素。',
  'That security key could not be registered.': '无法注册该安全密钥。',
  'Changing the tenant policy needs the settings:write permission.':
    '更改租户策略需要 settings:write 权限。',
  'Could not change the tenant policy.': '无法更改租户策略。',
  'Two-factor authentication': '双因素认证',
  'A time-based code from an authenticator app, in addition to your password.':
    '除密码之外，还需输入身份验证器应用生成的基于时间的代码。',
  'Checking…': '正在检查…',
  'Enrolled. {count} recovery code left.': '已注册。剩余 {count} 个恢复代码。',
  'Enrolled. {count} recovery codes left.': '已注册。剩余 {count} 个恢复代码。',
  'Not enrolled.': '未注册。',
  ' Your organisation requires it.': ' 您的组织要求使用双因素认证。',
  'Set up': '开始设置',
  'Add this key to your authenticator app, then enter the code it shows.':
    '请将此密钥添加到您的身份验证器应用，然后输入它显示的代码。',
  'Open in your authenticator app': '在身份验证器应用中打开',
  Confirm: '确认',
  'Save these recovery codes. They are shown once and each works once.':
    '请保存这些恢复代码。它们只显示一次，且每个只能使用一次。',
  'Removing your factor needs a current code, so a stolen session cannot strip the thing protecting it.':
    '移除您的因素需要提供当前代码，因此即使会话被盗，也无法剥离正在保护它的东西。',
  'Code or recovery code': '代码或恢复代码',
  Remove: '移除',
  'Security key or passkey': '安全密钥或通行密钥',
  'A hardware key, or the fingerprint or face unlock built into this device. It counts as your second factor on its own, so you do not also need an authenticator app.':
    '硬件密钥，或本设备内置的指纹、面容解锁。它本身即可作为您的第二因素，因此您无需再使用身份验证器应用。',
  'Add a security key': '添加安全密钥',
  'This browser does not support security keys.': '此浏览器不支持安全密钥。',
  'One or more registered.': '已注册一个或多个。',
  'None registered.': '未注册任何密钥。',
  'Require it across this tenant': '在整个租户内强制要求',
  'Everyone signs in with a second factor. Members who have not enrolled are asked to set one up at their next sign-in rather than being locked out.':
    '所有人都需使用第二因素登录。尚未注册的成员会在下次登录时被要求完成注册，而不是被锁在门外。',
  'Stop requiring': '停止强制',
  'Require for everyone': '对所有人强制要求',
  'Currently required': '当前为强制',
  'Currently optional': '当前为可选',
  'Or require it of particular roles': '或仅对特定角色强制要求',
  'Useful when the people who can change things should carry a second factor and the people who can only read need not. Requiring it of everyone above covers every role, whatever is selected here.':
    '当能够改动配置的人应当持有第二因素、而只读人员不必时，此设置很有用。上方「对所有人强制要求」已覆盖全部角色，无论此处如何选择。',

  // ── BrandingPanel ───────────────────────────────────────────────────────
  'Could not load branding.': '无法加载品牌设置。',
  'Primary colour': '主色',
  'Accent colour': '强调色',
  '{field} must be a six-digit hex value such as #1d4ed8':
    '{field}必须是 #1d4ed8 这样的六位十六进制值',
  'Support URL must be an https:// address — it is rendered as a link in email and PDF reports':
    '支持 URL 必须是 https:// 地址——它会作为链接出现在邮件与 PDF 报告中',
  'Branding saved. New approval emails and reports use it.':
    '品牌设置已保存。新的审批邮件与报告将使用它。',
  'This tenant belongs to no operator organisation, so there is nothing to brand.':
    '此租户不属于任何运营方组织，因此没有可设置品牌的内容。',
  'Could not save branding': '无法保存品牌设置',
  Logo: '徽标',
  Favicon: '网站图标',
  '{kind} uploaded. Scriptable content was removed from the SVG before storing it.':
    '{kind}已上传。存储前已移除 SVG 中的可执行内容。',
  '{kind} uploaded.': '{kind}已上传。',
  'Could not upload the asset': '无法上传该资源',
  '{kind} removed. The default mark is used again.': '{kind}已移除。将重新使用默认标识。',
  'Could not remove the asset': '无法移除该资源',
  "The product name, colours and support details this organisation's tenants see — and that appear in approval emails and exported reports.":
    '本组织各租户看到的产品名称、配色与支持信息——它们也会出现在审批邮件与导出的报告中。',
  'Could not load branding': '无法加载品牌设置',
  'Loading branding…': '正在加载品牌设置…',
  'The server did not return a branding record.': '服务器未返回品牌记录。',
  'This tenant belongs to no operator organisation, so there is nothing to brand. Create an organisation and add this tenant to its portfolio first; the fields below will then save.':
    '此租户不属于任何运营方组织，因此没有可设置品牌的内容。请先创建组织并将此租户加入其组合；下方的字段随后即可保存。',
  'Product name': '产品名称',
  'Email sender name': '邮件发件人名称',
  'Security Operations': '安全运营',
  'Support email': '支持邮箱',
  'Support URL': '支持 URL',
  'Footer text': '页脚文本',
  'Shown at the foot of emails and exported reports.': '显示在邮件与导出报告的页脚。',
  'Working…': '处理中…',
  'Save branding': '保存品牌设置',
  'This organisation is white-labelled.': '本组织已启用白标。',
  'Logo and favicon': '徽标与网站图标',
  'SVG, PNG, JPEG or WebP. An SVG is sanitised on upload and what is stored is the sanitised output — nothing re-sanitises when it is rendered.':
    '支持 SVG、PNG、JPEG 或 WebP。SVG 会在上传时净化，存储的是净化后的结果——渲染时不会再做一次净化。',
  'Upload logo': '上传徽标',
  'Upload favicon': '上传网站图标',

  // ── RetentionPanel ──────────────────────────────────────────────────────
  'Could not load the retention policy.': '无法加载保留策略。',
  '{label} must be a whole number of days between {min} and {max}':
    '{label}必须是 {min} 到 {max} 之间的整数天数',
  'Retention saved. The purge worker applies it on its next pass.':
    '保留期已保存。清除工作进程将在下一次运行时应用它。',
  'Retention saved as a stated policy. Nothing is deleted until the purge worker is enabled on this deployment.':
    '保留期已保存为声明式策略。在本次部署启用清除工作进程之前，不会删除任何内容。',
  'Could not save the retention policy': '无法保存保留策略',
  'How long this tenant keeps each class of data. Compliance evidence reads these windows, so they are worth setting even where deletion is not switched on.':
    '本租户对各类数据的保留时长。合规证据会读取这些窗口，因此即使未开启删除，也值得设置。',
  'The server did not return a policy.': '服务器未返回策略。',
  'The purge worker is enabled on this deployment. Data older than the windows below is deleted on its next pass.':
    '本次部署已启用清除工作进程。早于下方窗口的数据将在其下一次运行时被删除。',
  'The purge worker is running in': '清除工作进程正在',
  'dry-run': '试运行',
  'mode: it reports what it would delete and deletes nothing. These windows are a stated policy until dry-run is turned off.':
    '模式下运行：它只报告将会删除什么，不实际删除。在关闭试运行之前，这些窗口只是声明式策略。',
  'The purge worker is': '清除工作进程',
  'not enabled': '未启用',
  'on this deployment, so nothing is deleted on these windows yet. They are still read as your stated retention policy by compliance evidence. An operator enables deletion with':
    '于本次部署，因此这些窗口目前不会删除任何内容。合规证据仍会将它们作为您的声明式保留策略读取。运营方可通过以下环境变量启用删除：',
  '{label} (days)': '{label}（天）',
  '{label} retention in days': '{label}的保留天数',
  'Raw events': '原始事件',
  'Normalised telemetry in the event lake. The largest store, and the one retention costs the most to extend.':
    '事件湖中归一化后的遥测数据。它是最大的存储，也是延长保留期成本最高的一项。',
  Alerts: '告警',
  'Alerts and their triage records in Postgres.': 'Postgres 中的告警及其研判记录。',
  'Administrative and agent-decision history. Usually the longest window, because an auditor asks for it after an incident rather than during one.':
    '管理操作与智能体决策历史。通常是保留最久的窗口，因为审计人员往往是在安全事件之后而非期间索要它。',

  // ── ResidencyPanel ─────────────────────────────────────────────────────
  'Changing this needs settings:write.': '更改此项需要 settings:write 权限。',
  'Not saved: {reason}': '未保存：{reason}',
  'Saved.': '已保存。',
  'Data residency': '数据驻留',
  "Pin this tenant's data to a region (such as eu-west-1) or a geography (such as eu). When enforced, model calls, BYOK endpoints and exports outside it are refused and counted.":
    '将此租户的数据固定到某个区域（例如 eu-west-1）或某个地理范围（例如 eu）。启用强制执行后，超出该范围的模型调用、BYOK 端点与导出都会被拒绝并计数。',
  'Could not load the residency settings ({detail}).': '无法加载数据驻留设置（{detail}）。',
  'Enforced: data stays in {region}': '已强制执行：数据保留在 {region}',
  'Not enforced': '未强制执行',
  'Region or geography': '区域或地理范围',
  Enforce: '强制执行',
  'Save without enforcing': '仅保存，不强制执行',
  Destination: '目标',
  Region: '区域',
  'Against this tenant': '相对本租户',
  'region unknown': '区域未知',
  'in region': '在区域内',
  'outside or unknown': '区域外或未知',
  'no region set': '未设置区域',
  'Could not load the refusals ({detail}).': '无法加载拒绝记录（{detail}）。',
  'Nothing has been refused.': '未拒绝任何请求。',
  'to {actual}, region {expected}': '到 {actual}，区域 {expected}',

  // ── RulePacksPanel ──────────────────────────────────────────────────────
  'Could not load rule packs.': '无法加载规则包。',
  'Name the pack': '请为该规则包填写名称',
  'Rule pack created. Assign it to a managed tenant to make it take effect.':
    '规则包已创建。将其分配给托管租户后才会生效。',
  'Could not create the rule pack': '无法创建规则包',
  'Deleted "{name}".': '已删除“{name}”。',
  'Could not delete the rule pack': '无法删除规则包',
  'Choose the managed tenant to assign this pack to': '请选择要分配给此规则包的托管租户',
  'Assigned "{pack}" to {tenant}.': '已将“{pack}”分配给 {tenant}。',
  'Assigned "{pack}" to the managed tenant.': '已将“{pack}”分配给该托管租户。',
  'Could not assign the rule pack': '无法分配规则包',
  'Curated detection content you own and push to the tenants you manage. A pack takes effect when it is assigned.':
    '由您整理并推送给所管理租户的检测内容。规则包在分配后才会生效。',
  'e.g. Retail baseline': '例如：零售基线',
  'Rule pack name': '规则包名称',
  Category: '分类',
  Optional: '可选',
  'Rule pack category': '规则包分类',
  'Create pack': '创建规则包',
  'Could not read the tenants you manage, so assignment is unavailable on this page load. The packs below are unaffected.':
    '无法读取您管理的租户，因此本次页面加载中无法分配。下方规则包不受影响。',
  'You manage no child tenants, so there is nothing to assign a pack to yet.':
    '您未管理任何子租户，因此暂无可分配规则包的对象。',
  'Could not load rule packs': '无法加载规则包',
  'Loading rule packs…': '正在加载规则包…',
  'No rule packs yet': '尚无规则包',
  'Create one above to group detection content you want to push to the tenants you manage.':
    '请在上方创建一个，用于归组您想推送给所管理租户的检测内容。',
  'Assign to': '分配给',
  Default: '默认',
  Uncategorised: '未分类',
  'Assign {pack} to tenant': '将 {pack} 分配给租户',
  'Choose a tenant…': '选择租户…',
  Assign: '分配',

  // ── DelegationsPanel ────────────────────────────────────────────────────
  'Could not load delegations.': '无法加载委派。',
  'Choose the managed tenant this grant is for': '请选择此授权面向的托管租户',
  'Expiry must be a valid date': '过期时间必须是有效日期',
  'Delegation granted.': '委派已授予。',
  'Could not grant the delegation': '无法授予委派',
  'Delegation revoked.': '委派已撤销。',
  'Could not revoke the delegation': '无法撤销委派',
  "Standing grants your organisation holds into the tenants it manages. Each one is authority over somebody else's data.":
    '您的组织对其管理租户持有的长期授权。每一项都是对他人数据的权限。',
  'Managed tenant': '托管租户',
  'Granted role': '已授予角色',
  Expires: '过期时间',
  'Expires on': '过期日期',
  Grant: '授予',
  'You can only grant a role you hold yourself. A role above yours is refused by the server, and the reason it gives is shown as-is.':
    '您只能授予自己持有的角色。高于您的角色会被服务器拒绝，其给出的原因会原样显示。',
  'Could not read the tenants you manage, so new grants are unavailable on this page load. Existing grants below are unaffected, and tenants are shown by id rather than name.':
    '无法读取您管理的租户，因此本次页面加载中无法新建授权。下方已有授权不受影响，租户将以 ID 而非名称显示。',
  'You manage no child tenants, so there is nothing to delegate.':
    '您未管理任何子租户，因此没有可委派的对象。',
  'Could not load delegations': '无法加载委派',
  'Loading delegations…': '正在加载委派…',
  'No delegations': '尚无委派',
  'Nobody in your organisation holds a standing grant into a managed tenant.':
    '您的组织中没有人对托管租户持有长期授权。',
  Tenant: '租户',
  Granted: '授予时间',
  'Never||expiry': '永不过期',

  // ── ScimTokensPanel ─────────────────────────────────────────────────────
  'Could not load SCIM credentials.': '无法加载 SCIM 凭据。',
  'Name the identity provider this credential is for': '请为该凭据填写身份提供方名称',
  'Expiry must be a whole number of days between 1 and 3650':
    '过期时间必须是 1 到 3650 之间的整数天数',
  'SCIM credential created': 'SCIM 凭据已创建',
  'Could not create the credential': '无法创建凭据',
  'Rotated. The previous secret is revoked now, so the next sync fails until this one is in place.':
    '已轮换。先前的密钥已立即撤销，因此在换上此密钥之前，下一次同步会失败。',
  'Rotated. Both secrets work for {hours} hours.': '已轮换。两个密钥在 {hours} 小时内均有效。',
  'Could not rotate the credential': '无法轮换凭据',
  'Credential revoked. Provisioning with it stops at the next sync.':
    '凭据已撤销。使用它的预配将在下一次同步时停止。',
  'Could not revoke the credential': '无法撤销凭据',
  'Bearer credentials your identity provider uses to create, update and deprovision principals. Each one is scoped to this tenant.':
    '您的身份提供方用来创建、更新和取消预配主体的 Bearer 凭据。每个凭据都限定在本租户范围内。',
  'e.g. corporate-directory': '例如：corporate-directory',
  'Credential name': '凭据名称',
  'Expires in (days)': '过期时间（天）',
  'Leave blank for no expiry': '留空表示不过期',
  'Expires in days': '过期天数',
  'Create credential': '创建凭据',
  'Copy this now. It is stored as a digest and cannot be shown again — if it is lost, rotate.':
    '请立即复制。它以摘要形式存储，无法再次显示——如果丢失，请轮换。',
  'Rotation grace window': '轮换宽限期',
  '24 hours': '24 小时',
  '72 hours': '72 小时',
  'Immediately (after a disclosure)': '立即（发生泄露后）',
  'Could not load SCIM credentials': '无法加载 SCIM 凭据',
  'Loading SCIM credentials…': '正在加载 SCIM 凭据…',
  'No SCIM credentials yet': '尚无 SCIM 凭据',
  "Create one above, then paste it into your identity provider alongside this deployment's /scim/v2 base URL.":
    '请在上方创建一个，然后连同本次部署的 /scim/v2 基础 URL 一起粘贴到您的身份提供方中。',
  State: '状态',
  Revoked: '已撤销',
  Expired: '已过期',
  'Never||usage': '从未',
  Rotate: '轮换',
  // ─── B1d: settings remaining panels ─────────────────────────────────────
  //
  // Terminology as fixed in GLOSSARY §3.1e: autonomy=自主性、posture=态势、
  // agreement=一致率（P-14）、blast radius=影响范围（P-17）、blast 短形=影响、
  // earned autonomy=已获自主性、operator override=运营方覆盖、Auto-exec=自动执行.
  // `Copilot` reads 助手 (§2) and `Autopilot` keeps its name; units stay Latin, so
  // `events/s`, `ms` and `USD` have no entry here (§6.10).
  // ── SecurityLakePanel ───────────────────────────────────────────────────
  'Access key and secret (only outside AWS)': '访问密钥与密钥（仅在 AWS 之外）',
  'Account (partition value)': '账户（分区值）',
  ', delivered up to {when}': '，已投递至 {when}',
  ', nothing delivered yet': '，尚未投递任何内容',
  'Deliver AiSOC findings to a Security Lake custom source as OCSF 1.3 Detection Findings in Parquet. Use the location, provider role and external ID Security Lake gave you when you registered the source.':
    '将 AiSOC 检测结果以 Parquet 格式的 OCSF 1.3 Detection Findings 投递到 Security Lake 自定义数据源。请使用注册该数据源时 Security Lake 提供给您的存储位置、提供方角色与外部 ID。',
  Delivering: '投递中',
  'Could not load the Security Lake settings ({detail}).': '无法加载 Security Lake 设置（{detail}）。',
  'Source location': '源位置',
  'External ID': '外部 ID',
  'Provider role ARN': '提供方角色 ARN',
  'access key': '访问密钥',
  secret: '密钥',
  stored: '已保存',
  'Save and deliver': '保存并投递',
  'Turn off': '关闭',
  'Deliver now': '立即投递',
  'Delivery ran.': '投递已执行。',
  'Delivery did not run ({status}).': '投递未执行（{status}）。',
  'Could not load the delivery log ({detail}).': '无法加载投递日志（{detail}）。',
  'Nothing has been delivered.': '尚未投递任何内容。',
  Delivered: '已投递',
  '{rows} findings': '{rows} 条检测结果',
  // ── ArchiveIcebergPanel ─────────────────────────────────────────────────
  'Archive as an Iceberg table': '归档为 Iceberg 表',
  'Each verified month of the archive is added to an Apache Iceberg table in your bucket, so any Iceberg engine can read it without AiSOC.':
    '归档中每个已核验月份都会加入您存储桶中的 Apache Iceberg 表，因此任何 Iceberg 引擎都能在没有 AiSOC 的情况下读取它。',
  'This needs settings:write.': '此操作需要 settings:write。',
  'Not registered: {reason}': '未注册：{reason}',
  'Added {months}.': '已添加 {months}。',
  'Every verified month is already in the table.': '所有已核验月份都已在该表中。',
  'Could not load the Iceberg table ({detail}).': '无法加载 Iceberg 表（{detail}）。',
  '{months} months, {rows} rows': '{months} 个月份，{rows} 行',
  ', last added {when}': '，最近添加于 {when}',
  'Metadata:': '元数据：',
  'Read it:': '读取方式：',
  'No table yet: it is created when the first archived month is verified.': '尚无表：第一个归档月份通过核验后才会创建。',
  'Last commit failed: {detail}': '最近一次提交失败：{detail}',
  'Add verified months now': '立即添加已核验月份',
  // ── ScaleReportPanel ────────────────────────────────────────────────────
  'Scale report': '规模报告',
  'Built from the committed performance runs. Each figure names the run it came from. Not a service-level objective.':
    '依据已入库的性能测试运行记录构建。每个数值都注明了来自哪次运行。这不是服务级别目标。',
  'Could not load the scale report ({detail}).': '无法加载规模报告（{detail}）。',
  'Latest run: {when}': '最近一次运行：{when}',
  Deployment: '部署',
  'Highest ingest': '最高入库速率',
  'Highest pipeline': '最高流水线速率',
  '(modeled from reference list prices, not measured)': '（按参考目录价估算，非实测）',
  'Storage: {value}': '存储：{value}',
  'USD per raw TB': '每原始 TB 的 USD',
  'Compute per GB ingested: {value}': '每 GB 入库数据计算：{value}',
  'Reference hardware ({vcpus} vCPU, {memory} GiB):': '参考硬件（{vcpus} vCPU、{memory} GiB）：',
  Measured: '已实测',
  'Not measured': '未实测',
  // ── RetroHuntSettings ───────────────────────────────────────────────────
  'Retro-hunt sweeps': '回溯狩猎扫描',
  'When a new indicator arrives, look back over your history for anything that already matched it. Off until you ask, because a sweep reads your past events.':
    '当有新指标到达时，请回溯您的历史数据，找出已经与之匹配的内容。默认关闭，直到您主动开启，因为一次扫描会读取您的历史事件。',
  'Sweep my history when new intel arrives': '新情报到达时扫描我的历史数据',
  'Your operator must also have started the retro-hunt consumer (': '您的运营方还必须已启动回溯狩猎消费程序（',
  '). Both switches have to be on before anything is swept.': '）。两个开关都打开之后才会执行任何扫描。',
  'Also sweep my connected SIEMs': '同时扫描我已连接的 SIEM',
  'Separate from the switch above because it is a separate cost: sweeping the AiSOC lake is free to you, and sweeping a connected SIEM may bill you per query.':
    '与上面的开关分开，因为这是一笔单独的成本：扫描 AiSOC 数据湖对您免费，而扫描已连接的 SIEM 可能按查询次数向您计费。',
  'Look back': '回溯范围',
  'days (1–{max}; the column enforces the same bound)': '天（1–{max}；数据库列强制同样的上下限）',
  'Your sweep budget': '您的扫描配额',
  'Set by your operator, not here: it is the ceiling on what one tenant can cost the deployment.':
    '由您的运营方设定，不在此处设置：它限定了单个租户最多能给本次部署带来多少成本。',
  'This hour': '本小时',
  '{used} of {max}': '已用 {used}，上限 {max}',
  Today: '今日',
  'Declined for budget': '因配额拒绝',
  '{count} sweep has been declined because a budget was exhausted. Surfaced because the symptom otherwise is silence, which looks identical to a feed with nothing to report.':
    '因配额耗尽，已有 {count} 次扫描被拒绝。之所以显示这条提示，是因为否则症状就是静默，与数据源无内容可报告看起来完全一样。',
  '{count} sweeps have been declined because a budget was exhausted. Surfaced because the symptom otherwise is silence, which looks identical to a feed with nothing to report.':
    '因配额耗尽，已有 {count} 次扫描被拒绝。之所以显示这条提示，是因为否则症状就是静默，与数据源无内容可报告看起来完全一样。',
  'Could not save.': '无法保存。',
  'Reading retro-hunt settings…': '正在读取回溯狩猎设置…',
  'Could not read retro-hunt settings': '无法读取回溯狩猎设置',
  'The settings endpoint did not answer.': '设置接口没有响应。',
  'Try again': '再试一次',
  // ── AutonomyScorecard ───────────────────────────────────────────────────
  'Autonomy posture scorecard': '自主性态势记分卡',
  'Current posture': '当前态势',
  Copilot: '助手',
  'Auto-exec': '自动执行',
  'No executor': '无执行器',
  'advisory only': '仅供参考',
  Overridden: '已覆盖',
  'Actions by blast radius': '按影响范围分类的动作',
  'What gates execution': '什么决定执行',
  'Autonomy tier': '自主性层级',
  'set for this tenant': '按本租户单独设定',
  'deployment default': '部署默认值',
  'policy unreadable — held at the conservative floor': '策略不可读——保持在保守下限',
  'This tier executes nothing without a human, not even a read.': '该层级下任何动作都不会在无人工介入时执行，连只读动作也不行。',
  "Without a human it executes up to {impact} impact, and only where the action's own contract allows it.":
    '在没有人工介入时，它最多执行到 {impact} 影响级别，且仅限于该动作自身契约允许的范围。',
  'No executor is registered for': '尚未为以下动作注册执行器',
  '. Thresholds for these change nothing.': '。为这些动作调整阈值不会有任何改变。',
  'Autonomy granted': '已授予的自主性',
  demoted: '已降级',
  'operator override': '运营方覆盖',
  earned: '已获',
  'the evidence no longer supports it': '证据已不再支持该结论',
  'no reason recorded': '未记录原因',
  'met every threshold on its own': '自行达到全部阈值',
  "No measured track record yet. Enable shadow mode for an alert class and the agent's verdicts will be scored against your analysts' own closures, here and in the source SIEM.":
    '尚无实测记录。为某一类告警启用影子模式后，智能体的判定就会与分析师自己的结案结果比对打分，在此处和源 SIEM 中都是如此。',
  'Measured track record, last {days} days': '近 {days} 天的实测记录',
  Agreement: '一致率',
  '{count} answered': '已应答 {count} 条',
  'Recall on malicious': '恶意样本召回率',
  '{count} true positives': '{count} 条真阳性',
  Abstained: '弃权',
  '{count} labelled': '已标注 {count} 条',
  Sample: '样本',
  '{support} / {needed} malicious': '恶意样本 {support} / {needed}',
  'Most recent {count} answered: {rate} agreement. Shown apart from the window because a decline that began this week is still absorbed by a month of earlier agreement.':
    '最近 {count} 条已应答：一致率 {rate}。单独列出是因为本周开始的下降仍会被此前一个月的整体一致率掩盖。',
  'not measured': '未实测',
  '{count} high-blast action auto-execute — review carefully.': '{count} 项高影响动作自动执行——请仔细复核。',
  '{count} high-blast actions auto-execute — review carefully.': '{count} 项高影响动作自动执行——请仔细复核。',
  'High- and critical-blast actions always require a human — no autonomy tier executes them unattended.':
    '高影响与严重影响动作始终需要人工确认——任何自主性层级都不会在无人值守时执行它们。',
  'Nothing here reaches a vendor without a human at the current autonomy tier.':
    '在当前自主性层级下，这里的任何动作都不会在没有人工介入的情况下触达厂商。',
  // ── AutonomyPolicy ──────────────────────────────────────────────────────
  'Per-action confidence thresholds, and the autonomy tier that decides what actually runs without a human.':
    '每项动作的置信度阈值，以及决定哪些动作真正无需人工即可运行的自主性层级。',
  'How tiers map': '层级对应关系',
  '≥ auto': '≥ 自动',
  'agent executes the action silently': '智能体静默执行该动作',
  'review … auto': '复核 … 自动',
  'queues for an analyst to approve': '排入分析师审批队列',
  'escalation … review': '升级 … 复核',
  'pages on-call': '呼叫值班人员',
  '< escalation': '< 升级',
  'agent refuses': '智能体拒绝执行',
  'These thresholds are advisory. Nothing in the response path reads': '这些阈值仅供参考。响应路径中没有任何环节会读取',
  "today — whether a verb reaches a vendor unattended is decided by the autonomy tier above and by the action's own capability contract.":
    '……因此就目前而言，某项动作是否会在无人值守时触达厂商，由上面的自主性层级与该动作自身的能力契约决定。',
  'Defaults are loaded from': '默认值加载自',
  '. Tenant overrides written here are stored in': '。此处写入的租户覆盖值存储在',
  'Could not load autonomy policy': '无法加载自主性策略',
  'No actions registered': '未注册任何动作',
  'No agent actions are registered for this tenant yet. Once the agent runs, this view will show every action it has attempted.':
    '本租户尚未注册任何智能体动作。智能体开始运行后，此视图会显示它尝试过的每一项动作。',
  'tenant override': '租户覆盖',
  default: '默认',
  'no executor': '无执行器',
  'runs unattended': '无人值守运行',
  'human approves': '人工批准',
  'blast: {radius}': '影响：{radius}',
  'Last updated {when}': '最近更新于 {when}',
  'by {actor}': '由 {actor}',
  '— “{reason}”': '—— 原因：“{reason}”',
  'Reset to default': '重置为默认值',
  'Resetting…': '正在重置…',
  Escalation: '升级',
  'Below this confidence the agent refuses.': '低于此置信度时，智能体拒绝执行。',
  Review: '复核',
  'At or above this, the agent queues for analyst review.': '达到或高于此值时，智能体将其排入分析师复核队列。',
  Auto: '自动',
  'At or above this, the agent executes silently.': '达到或高于此值时，智能体静默执行。',
  Reason: '原因',
  '(optional — appears in audit log)': '（可选——会出现在审计日志中）',
  'e.g. "Lower auto threshold during incident response window"': '例如：“在事件响应窗口期下调自动阈值”',
  Discard: '放弃',
  'Save thresholds': '保存阈值',
  '{label} threshold': '{label}阈值',
  'default {value}': '默认 {value}',
  'Could not save thresholds': '无法保存阈值',
  'Could not reset thresholds': '无法重置阈值',
  '{action} thresholds saved': '{action} 的阈值已保存',
  '{action} reverted to default': '{action} 已恢复为默认值',
  'auto must be between 0 and 1': '自动阈值必须在 0 与 1 之间',
  'review must be between 0 and 1': '复核阈值必须在 0 与 1 之间',
  'escalation must be between 0 and 1': '升级阈值必须在 0 与 1 之间',
  'review must be ≤ auto': '复核阈值必须 ≤ 自动阈值',
  'escalation must be ≤ review': '升级阈值必须 ≤ 复核阈值',
  // ── SlackNotificationsPanel ─────────────────────────────────────────────
  'Slack notifications': 'Slack 通知',
  'Send workspace alerts to the channel selected when you created the Slack incoming webhook. These settings are separate from per-device Web Push.':
    '将工作区告警发送到您创建 Slack incoming webhook 时所选的频道。这些设置与按设备设置的 Web Push 相互独立。',
  'Enable Slack alert notifications': '启用 Slack 告警通知',
  'Minimum Slack alert severity': 'Slack 告警最低严重级别',
  'Alerts at or above this severity notify Slack.': '达到或高于此严重级别的告警会通知 Slack。',
  'All severities': '全部严重级别',
  'High and above': '高危及以上',
  'Slack webhook URL': 'Slack webhook 地址',
  'Webhook saved. Leave blank to keep it.': 'webhook 已保存。留空则保持不变。',
  'No webhook saved.': '未保存任何 webhook。',
  'Remove saved webhook': '移除已保存的 webhook',
  'Saving Slack settings…': '正在保存 Slack 设置…',
  'Save Slack settings': '保存 Slack 设置',
  'Loading Slack settings…': '正在加载 Slack 设置…',
  'Add a Slack webhook URL before enabling notifications.': '启用通知前，请先添加 Slack webhook URL。',
  'You do not have permission to view Slack notification settings.': '您没有查看 Slack 通知设置的权限。',
  'Could not load Slack notification settings.': '无法加载 Slack 通知设置。',
  'You do not have permission to change Slack notification settings.': '您没有更改 Slack 通知设置的权限。',
  'Check the Slack incoming webhook URL and settings.': '请检查 Slack incoming webhook 的 URL 与设置。',
  'Could not save Slack notification settings.': '无法保存 Slack 通知设置。',
  'Slack notification settings saved': 'Slack 通知设置已保存',
  // ── TeamsNotificationsPanel ─────────────────────────────────────────────
  'Microsoft Teams notifications': 'Microsoft Teams 通知',
  'Post matching alerts to a Teams channel as soon as they are raised, whether or not a case is opened. Create a Workflows webhook in the channel and paste its URL here. Notifications never change an alert or a case.':
    '符合条件的告警一经产生就投递到 Teams 频道，无论是否已开立案件。请在频道中创建 Workflows webhook，并把它的 URL 粘贴到这里。通知绝不会更改告警或案件。',
  'Enable Teams alert notifications': '启用 Teams 告警通知',
  'Minimum Teams alert severity': 'Teams 告警最低严重级别',
  'Alerts at or above this severity notify Teams, including an alert raised to it later.':
    '达到或高于此严重级别的告警会通知 Teams，包括之后被提升到该级别的告警。',
  'Detection rules': '检测规则',
  'Rule IDs, separated by commas. Leave blank for any rule.': '规则 ID，以逗号分隔。留空表示适用于任意规则。',
  'Teams detection rules': 'Teams 检测规则',
  'Connector types': '连接器类型',
  'Source connector types, such as fortigate, separated by commas. Leave blank for any source.':
    '源连接器类型，例如 fortigate，以逗号分隔。留空表示适用于任意数据源。',
  'Teams connector types': 'Teams 连接器类型',
  'Teams webhook URL': 'Teams webhook 地址',
  'Webhook saved ({host}). Leave blank to keep it.': 'webhook 已保存（{host}）。留空则保持不变。',
  '{count} waiting to be sent.': '{count} 条待发送。',
  'Nothing has been sent to this webhook yet.': '尚未向此 webhook 发送任何通知。',
  'Last notification delivered {when}.': '最近一次通知已于 {when} 投递。',
  'an error': '发生错误',
  'Last attempt {when} failed with {reason}; it will be retried.': '最近一次尝试（{when}）失败：{reason}，将会重试。',
  'Last attempt {when} failed with {reason} and was not retried.': '最近一次尝试（{when}）失败：{reason}，未重试。',
  'Saving Teams settings…': '正在保存 Teams 设置…',
  'Save Teams settings': '保存 Teams 设置',
  'Save a webhook URL first': '请先保存 webhook URL',
  'Sending test…': '正在发送测试…',
  'Send test notification': '发送测试通知',
  'Loading Teams settings…': '正在加载 Teams 设置…',
  'Add a Teams webhook URL before enabling notifications.': '启用通知前，请先添加 Teams webhook URL。',
  'You do not have permission to view Teams notification settings.': '您没有查看 Teams 通知设置的权限。',
  'Could not load Teams notification settings.': '无法加载 Teams 通知设置。',
  'You do not have permission to change Teams notification settings.': '您没有更改 Teams 通知设置的权限。',
  'Check the Teams webhook URL, rule IDs and connector types.': '请检查 Teams webhook URL、规则 ID 与连接器类型。',
  'Could not save Teams notification settings.': '无法保存 Teams 通知设置。',
  'Teams notification settings saved': 'Teams 通知设置已保存',
  'Test notification sent to Teams': '测试通知已发送到 Teams',
  'Teams did not accept the test notification ({reason}).': 'Teams 未接收测试通知（{reason}）。',
  'no response': '无响应',
  'Save a Teams webhook URL before sending a test.': '请先保存 Teams webhook URL，再发送测试。',
  'You do not have permission to send a Teams test notification.': '您没有发送 Teams 测试通知的权限。',
  'Could not send the test notification.': '无法发送测试通知。',

};
