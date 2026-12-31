# GLOSSARY.md — 全站中文化定版词表（第一版）

本文件是 `apps/web/src/lib/i18n/full/` 私有目录的**唯一术语定版依据**。后续 B1–B5 及之后的
每一批翻译都按本表取词；表里没有的说法，先在本表补一行再落地，不在批次里临时发明。

适用范围：`apps/web/src/components/` 下 settings、detections、cases、alerts、dashboard 五个区域
（约 92 个非测试 tsx，2,400 条量级硬编码），外加这五区共用的通用 UI 动词与空态/错误句式。

使用方式：

- 句子已在官方 `messages/**` 里的（178 key），**官方译法优先**，本表不覆盖；`t2` 的查找链也是官方先命中
  （`index.ts:88-94`）。
- 本表 §3 的每条都是「英文原句或词 → 中文 → 依据 → 来源」。落地时直接抄「中文」列，不改字、不改标点。
- §5 的 17 条**已于 2026-12-31 全部定版**（见 §5）。落在这些条目上的句子按定版值接线。
- 本表**不改变英文**：英文句子是 key（`enFull.ts:18-27`），任何「换个英文更好翻」的想法都要先改组件、再改本表。

状态（2026-12-31）：§1–§6 全部定稿；§5 的 17 条已于 2026-12-31 由用户全部定版。

---

## 1. 定版基调

先写规则，后写词条。下面九条对每一批都生效；与本表 §3 冲突时，以本节为准。

### 1.1 与上游一致的基调，不改动

1. **「您」，不用「你」。** 上游所有面向用户的第二人称都用「您」：
   `您管理的租户的安全态势`（`apps/web/src/lib/i18n/messages/zh.ts:139`）、
   `您未管理任何租户`（`apps/web/src/lib/i18n/messages/zh.ts:140`）、
   `选择控制台显示的语言。保存在本设备上并同步到您的个人资料。`（`apps/web/src/lib/i18n/messages/zh.ts:233`）。
   新句一律沿用，包括提示、错误、aria 文案。
2. **「仪表板」，不用「仪表盘」「看板」。** `仪表板`（`apps/web/src/lib/i18n/messages/zh.ts:33`）、
   `MSSP 仪表板`（`apps/web/src/lib/i18n/messages/zh.ts:75`）、`成本仪表板`（`apps/web/src/lib/i18n/messages/zh.ts:79`）。
3. **上游既有措辞风格不「优化」。** 上游习惯把「为什么会这样」写完整而不是只说没有：
   `目前还没有任何内容匹配您的检测规则。请在“设置”中连接数据源以开始接收事件。`（`apps/web/src/lib/i18n/messages/zh.ts:94`）、
   `无法读取队列，因此这并不是一个空队列。`（`apps/web/src/lib/i18n/messages/zh.ts:96`）。
   新句沿用这种「先承认现象、再说明原因」的写法，不要压成四字提示。

### 1.2 词条规则

1. **专有名与标准名保留原文**：MITRE ATT&CK、MITRE ATLAS、OCSF、EASM、CSV、SLA、MTTR、MTTD、MTTC、
   MSSP、WAF、CDN、API、EDR / NDR / XDR、SAML / SCIM / SSO、BYOK、LLM、IOC。
   例：`MITRE 覆盖`、`SOC 洞察`、`SAML`/`SCIM` 原样出现在中文句里（`apps/web/src/lib/i18n/messages/zh.ts:34`、`:48`）。
2. **占位符逐字保留，数量一致，名称不改。** `{count}` 仍然是 `{count}`：
   `{count} 条告警`（`apps/web/src/lib/i18n/messages/zh.ts:102`）、
   `{critical} 严重，{high} 高危`（`apps/web/src/lib/i18n/messages/zh.ts:166`）、
   `{stale} 过期，{error} 出错`（`apps/web/src/lib/i18n/messages/zh.ts:171`）。
   少一个占位符就是运行时吞掉一个数字；门禁 `check_i18n_full.py` 按占位符集合比对，不通过不入库。
3. **数字与日期走 Intl，不进词条。** 时间、日期、时间戳由官方格式化器渲染
   （证据：`Used to localize timestamps.`，`apps/web/src/components/settings/SettingsView.tsx:671`）。
   词条里出现裸数字时，改成占位符再加进表，或在调用处用 `values` 传。
4. **简体中文，不用繁体。** 术语取中国大陆安全行业通用叫法（防「入侵指标」写成「入侵指標」这类）。
   港台用语不进词条，即使意思更贴。
5. **按钮、列头优先 ≤4 字。** `清除筛选`、`批量研判`、`已研判`、`未结案件` 这类能压住；
   压不住的准确说法放 `aria-label` / `title` / 说明句，不硬塞进按钮（例：`Bulk triage` 的
   `aria-label` 与可见文案都是 `Bulk triage`，中文两处都用「批量研判」，不做长短两套）。
6. **中文与拉丁字母、数字之间留半角空格。** `SOC 洞察`、`MITRE 覆盖`、`MSSP 仪表板`、
   `{count} 条告警`、`AI 攻击智能体`（`apps/web/src/lib/i18n/messages/zh.ts:40`）。
   不要写成 `SOC洞察`。
7. **界面文案里的引号用全角 “”**，不用「」。例：`请在“设置”中连接数据源`（`apps/web/src/lib/i18n/messages/zh.ts:94`）。
   本文件正文里的「」只用于引述，不进产品界面。
8. **标点跟随原文语气**：英文带句号的中文用「。」；词、短语、列头不带标点
   （`Retention` → `保留期`）；英文 `…` 原样保留（`Loading…` → `加载中…`）。
9. **英文破折号 `—` 在中文里写「——」**，保留原有分句结构，不为了短而合并从句
   （对照 `apps/web/src/lib/i18n/messages/zh.ts:141` 的多分句写法）。

### 1.3 key 与英文的关系

- **key 是组件里的英文原句，逐字**：大小写、标点、`…`、`{name}` 全部照抄（`enFull.ts:18-27`）。
- **改英文必须同批改组件。** `enFull` 是恒等注册表（`enFull.ts:8-16`），门禁强制 value 等于 key；
  只改 `enFull`/`zhFull` 不改组件，等于给一个没人渲染的句子做翻译。
- **运行时拼出来的句子不是 key。** 含 `${...}` 模板或按字段拼标签的
  （`${field.label} retention in days`，`apps/web/src/components/settings/RetentionPanel.tsx:203`），
  按 `index.ts:134-137` 的口径在调用处处理，不进词表。
- **同一英文句子的两种写法是两个 key。** 例如 `Could not load …` 与 `Couldn't load …`
  在组件里并存（`apps/web/src/components/detections/DetectionsView.tsx:613` vs `:721`），
  中文可同译，但英文侧不改写，也不合并 key。

### 1.4 空态、加载、错误句式（三条模板）

| 英文形态 | 中文形态 | 官方先例 |
|---|---|---|
| Loading X… / Reading X…（句式） | 正在加载X… / 正在读取X… | `正在加载组合…`（`apps/web/src/lib/i18n/messages/zh.ts:144`） |
| Could not load X / Couldn't load X（句式） | 无法加载X | `无法加载告警`（`apps/web/src/lib/i18n/messages/zh.ts:95`）、`无法加载案件`（`apps/web/src/lib/i18n/messages/zh.ts:117`） |
| No X yet / Nothing … yet（句式） | 尚无X / 尚未… | `尚无事件`（`apps/web/src/lib/i18n/messages/zh.ts:164`） |

表里的 `X` 是占位写法，不是 key——真实句子是 `Loading retention policy…` 这种完整英文（`apps/web/src/lib/i18n/full/zhFull.ts:36`），照抄整句才进 `t2`。

补充两条惯例：

- 错误句不写「出错啦」「失败了哦」这类口语，写「无法加载X」「无法读取X」，或者按上游写法补一句原因。
- **不许把「未知」写成「空」。** 上游专门区分这两种状态：`无法读取队列，因此这并不是一个空队列。`
  （`apps/web/src/lib/i18n/messages/zh.ts:96`）。同类的
  `Treat this as unknown rather than as a tenant with no roles defined.`
  （`apps/web/src/components/settings/RBACView.tsx:391`）中文必须保留「不能当成空的」这层意思。

---

## 2. 已定版术语

下表是 `feat/i18n-zh` 上已收口的 15 条口径（提交 `e42c42d72` fix(i18n): correct Chinese
terminology in the zh catalogue，落在官方 `messages/zh.ts`）。**新词条不得与之冲突；冲突条目必须进 §5 待拍板，
不许在批次里就地改。**

| 英文 | 定版中文 | 来源 | 备注 |
|---|---|---|---|
| agent | 智能体 | `apps/web/src/lib/i18n/messages/zh.ts:40`（`AI 攻击智能体`）、`:205`（`AI 智能体`） | 不用「代理」「代理程序」；AI 攻击体也不写成「AI 代理」 |
| AI Copilot | AI 助手 | `apps/web/src/lib/i18n/messages/zh.ts:54` | 不写成「副驾驶」「Copilot」 |
| case | 案件 | `apps/web/src/lib/i18n/messages/zh.ts:38`、`:115` | 与 incident 的边界见 §5 P-01 |
| alert | 告警 | `apps/web/src/lib/i18n/messages/zh.ts:36`、`:92` | 复数与量词用「条」：`{count} 条告警`（`:103`） |
| tenant | 租户 | `apps/web/src/lib/i18n/messages/zh.ts:175` | 组合视图里的「客户」是另一层（`客户`，`:222`），不要互换 |
| connector | 连接器 | `apps/web/src/lib/i18n/messages/zh.ts:68`、`:182` | 与 `Integrations`（集成）不同层，见 §3.1 |
| playbook | 剧本 | `apps/web/src/lib/i18n/messages/zh.ts:58` | runbook 另议，见 §5 P-11 |
| detection tuning | 检测调优 | `apps/web/src/lib/i18n/messages/zh.ts:50` | 「tuning」一律「调优」，不写「微调」「调整」 |
| untriaged | 未研判 | `apps/web/src/lib/i18n/messages/zh.ts:178` | 派生：`已研判`（§3.2 `Decided`）、`批量研判`（§3.4） |
| SOC Insights | SOC 洞察 | `apps/web/src/lib/i18n/messages/zh.ts:34` | 保留 `SOC` 原文并留空格 |
| severity 五档 | 严重 / 高危 / 中危 / 低危 / 信息 | `apps/web/src/lib/i18n/messages/zh.ts:107`（critical）、`:108`、`:109`、`:110`、`:111` | `Info` 用「信息」；`Informational` 的写法见 §5 P-06 |
| SLA 筛选与超期 | 超出 SLA | `apps/web/src/lib/i18n/messages/zh.ts:180`（`msspColumn.pastSla`）、`:189`（`msspFilter.sla`）、`:168`（`{count} 超出 SLA`） | 不用「SLA 超期」「逾期」；`Overdue` 另议，见 §3.3 |
| dashboard | 仪表板 | `apps/web/src/lib/i18n/messages/zh.ts:33` | 不用「看板」「面板」 |
| retention / policy | 保留期 / 保留策略 | `apps/web/src/lib/i18n/messages/zh.ts:131`、`apps/web/src/lib/i18n/full/zhFull.ts:35` | `policy` 单独出现时看语境，行政策略写「策略」 |
| open cases | 未结案件（列头可作「未结」） | `apps/web/src/lib/i18n/messages/zh.ts:179`、`apps/web/src/lib/i18n/full/enFull.ts:64` | `Open||case` 的中文取「未结」，与官方「未结案件」同屏一致 |

**冲突处理条款：** 任何新词条与上表冲突（同一个英文给了第二个中文、或同一个中文给了两个英文），
一律进 §5 待拍板，并在批次说明里点名该条；不许在批次里自行取舍。

---

## 3. 分区对照表

来源列格式：`apps/web/src/...:行号`，取自本卡自写扫描脚本（进程目录 `glossary_scan.py`，扫 JSX 文本节点、
`title=`/`aria-label=`/`placeholder=`/`label=` 等带标签属性、以及 `label:`/`description:` 一类对象字面量）。

### 3.1 settings（106 条）

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Settings sections` | 设置分区 | 直译兜底（官方 `settings.title` 已是「设置」） | `apps/web/src/components/settings/SettingsView.tsx:466` |
| `Profile` | 个人资料 | 行业惯例（GitHub/Okta 类控制台把 profile 叫「个人资料」，不与「账号」混） | `apps/web/src/components/settings/SettingsView.tsx:602` |
| `Workspace` | 工作区 | 行业惯例（与 tenant=租户 分层：工作区是本次部署的容器） | `apps/web/src/components/settings/SettingsView.tsx:731` |
| `Integrations` | 集成 | 行业惯例（integrations 是分类，connector=连接器 是对象） | `apps/web/src/components/settings/SettingsView.tsx:927` |
| `Notifications` | 通知 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:1390` |
| `Appearance` | 外观 | 行业惯例 | `apps/web/src/components/settings/SettingsView.tsx:1530` |
| `Deployment & AI` | 部署与 AI | 直译兜底（`AI` 保留原文，两侧留空格） | `apps/web/src/components/settings/SettingsView.tsx:1683` |
| `Branding` | 品牌 | 官方已定版：`settings.branding` = 「品牌」 | `apps/web/src/components/settings/BrandingPanel.tsx:191` |
| `Retention` | 保留期 | 官方已定版 + `zhFull` 已录入同一译法 | `apps/web/src/components/settings/RetentionPanel.tsx:142` |
| `Raw events` | 原始事件 | 行业惯例（原始事件 ≠ 原始日志，后者是 source log） | `apps/web/src/components/settings/RetentionPanel.tsx:55` |
| `Audit log` | 审计日志 | 官方已定版：`nav.auditLog` = 「审计日志」 | `apps/web/src/components/settings/RetentionPanel.tsx:65` |
| `Rule packs` | 规则包 | 官方已定版：`settings.rulePacks` = 「规则包」 | `apps/web/src/components/settings/RulePacksPanel.tsx:139` |
| `Delegations` | 委派 | 官方已定版：`settings.delegations` = 「委派」 | `apps/web/src/components/settings/DelegationsPanel.tsx:140` |
| `Managed tenant` | 托管租户 | 官方 `mssp.managedBy` = 「托管方」 + tenant=租户 | `apps/web/src/components/settings/DelegationsPanel.tsx:155` |
| `Granted role` | 已授予角色 | 行业惯例（granted 译「已授予」，与本页 `Grant`/`Revoke` 成对） | `apps/web/src/components/settings/DelegationsPanel.tsx:171` |
| `Data residency` | 数据驻留 | 行业惯例（合规语境的 data residency 固定译「数据驻留」） | `apps/web/src/components/settings/ResidencyPanel.tsx:88` |
| `Enforce` | 强制执行 | 直译兜底（本页 `Enforce` 是按钮级状态，比「启用」更准确） | `apps/web/src/components/settings/ResidencyPanel.tsx:120` |
| `Save without enforcing` | 仅保存，不强制执行 | 直译兜底 | `apps/web/src/components/settings/ResidencyPanel.tsx:127` |
| `Two-factor authentication` | 双因素认证 | 官方已定版：`nav.twoFactor` = 「双因素认证」 | `apps/web/src/components/settings/MfaView.tsx:150` |
| `Security key or passkey` | 安全密钥或通行密钥 | 行业惯例（WebAuthn passkey 的官方中文是「通行密钥」） | `apps/web/src/components/settings/MfaView.tsx:264` |
| `Roles & Permissions` | 角色与权限 | 官方已定版：`nav.rolesPermissions` = 「角色与权限」 | `apps/web/src/components/settings/RBACView.tsx:365` |
| `SCIM provisioning` | SCIM 预配 | 行业惯例（Azure AD / Okta 中文界面均用「预配」，不用「供应」） | `apps/web/src/components/settings/ScimTokensPanel.tsx:143` |
| `Rotation grace window` | 轮换宽限期 | 行业惯例（credential rotation = 凭据轮换） | `apps/web/src/components/settings/ScimTokensPanel.tsx:218` |
| `Bring-your-own-LLM (BYOK)` | 自有 LLM（BYOK） | 行业惯例（BYOK=自带密钥，缩写保留；`LLM` 按 §1.2 保留原文） | `apps/web/src/components/settings/BYOKCard.tsx:431` |
| `Air-gapped deployments` | 气隙隔离部署 | 行业惯例（air-gap 中文固定「气隙」或「气隙隔离」，不写「断网」） | `apps/web/src/components/settings/SettingsView.tsx:1726` |
| `Operator allowlist` | 运营方允许列表 | 官方 `mssp.subtitle` 已用「运营方」；allowlist 与 blocklist 一律「允许列表／阻止列表」，不用「白名单」「黑名单」 | `apps/web/src/components/settings/SettingsView.tsx:1758` |
| `Retro-hunt sweeps` | 回溯狩猎扫描 | 官方 `nav.hunt` = 「威胁狩猎」 + sweep=扫描（sweep 的取舍见 §5 P-15） | `apps/web/src/components/settings/RetroHuntSettings.tsx:91` |
| `Your sweep budget` | 您的扫描配额 | 官方「您」+ budget 在配额语境译「配额」 | `apps/web/src/components/settings/RetroHuntSettings.tsx:155` |
| `Recall on malicious` | 恶意样本召回率 | 行业惯例（ML 指标 recall=召回率） | `apps/web/src/components/settings/AutonomyScorecard.tsx:394` |
| `Abstained` | 弃权 | 行业惯例（与「升级」「复核」并列的判定结果） | `apps/web/src/components/settings/AutonomyScorecard.tsx:398` |
| `Could not load the retention policy` | 无法加载保留策略 | 官方已定版：`zhFull` 已录入同一句 | `apps/web/src/components/settings/RetentionPanel.tsx:152` |
| `No connectors yet` | 尚无连接器 | 空态模板 + connector=连接器 | `apps/web/src/components/settings/SettingsView.tsx:962` |

#### 3.1b 批次 B1a：用户与角色核心页（74 条，2026-12-31）

本批只接线 `UsersView.tsx` 与 `AssignRoleModal.tsx`（含两者共用的 `formPrimitives.tsx`——它全是透传属性、
零硬编码文案）。`SettingsView.tsx` 整文件留到 B1b：本轮逐文件扫描结果为 SettingsView 约 225 条、
UsersView 60 条、AssignRoleModal 14 条、formPrimitives 0 条，合计约 299 条，超出单批 250 条闸门；
按「不把一个文件拆成两半接线」的口径，把最大的 SettingsView 整文件挪出，本批落 74 条。

口径要点（与下文各行一一对应）：

- **状态词与动作词分开**：`active`/`Active`/`disabled`/`Disabled` = 「已启用」/「已停用」，
  而 `Enable`/`Disable`（§3.6 已定版）仍是「启用」/「停用」。同一页既能读「已停用」状态，也能点「停用」，不靠猜。
- **单复数两个英文 key、一个中文**：`Save {count} role` / `roles`、`{count} member` / `members`。
  sentence-key 模型下这是两个条目，不是重复（英文侧不许改，中文侧按中文习惯不区分单复数）。
- **破折号**一律按 §1.2.9 写「——」；箭头 `→`/`←` 原样保留（§6.10）。
- **`admin` 保持英文**：它是角色标识（§6 数据），出现在中文句里只作宾语，不译。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Assign role` | 分配角色 | 直译兜底（role=角色，与官方 `nav.rolesPermissions`=「角色与权限」同词） | `apps/web/src/components/settings/AssignRoleModal.tsx:67` |
| `Edit roles` / `Edit role` | 编辑角色 / 编辑角色 | 直译兜底；复数与单数是两个英文 key（弹窗标题与行内按钮），中文同词 | `apps/web/src/components/settings/UsersView.tsx:138`、`:482` |
| `Role` | 角色 | 直译兜底 | `apps/web/src/components/settings/AssignRoleModal.tsx:80` |
| `Role(s)` | 角色 | 直译兜底；括号复数在中文无对应，取单数 | `apps/web/src/components/settings/UsersView.tsx:445` |
| `Roles (multi-select — permissions merge)` | 角色（多选——权限合并） | 破折号「——」；multi-select=多选 | `apps/web/src/components/settings/UsersView.tsx:155` |
| `Reason (required, audited)` | 原因（必填，记录审计） | 行业惯例：审计留痕的必填理由写「原因」 | `apps/web/src/components/settings/AssignRoleModal.tsx:104`、`UsersView.tsx:203` |
| `A reason is required.` | 必须填写原因。 | 直译兜底（与上一条同面：标签说「必填」，报错说「必须填写」） | `apps/web/src/components/settings/UsersView.tsx:303` |
| `Why is this role changing? Stored in the audit log with actor, target, old and new role.` | 为何更改此角色？该说明会连同操作人、目标对象及新旧角色写入审计日志。 | 官方 `nav.auditLog`=「审计日志」；actor=操作人 | `apps/web/src/components/settings/AssignRoleModal.tsx:112` |
| `Why are these roles changing? Stored in the audit log with actor, target, old and new roles.` | 为何更改这些角色？该说明会连同操作人、目标对象及新旧角色写入审计日志。 | 同上（复数形式是另一个 key） | `apps/web/src/components/settings/UsersView.tsx:211` |
| `Granting admin confers full control of this workspace, including user, role, SSO and audit management. Confirm you intend this.` | 授予 admin 即赋予本工作区完全控制权，包括用户、角色、SSO 与审计管理。请确认您确实要这样做。 | `admin` 是角色标识（§6 数据）保留原文；SSO 按 §1.2 保留 | `apps/web/src/components/settings/AssignRoleModal.tsx:120` |
| `Granting admin confers full control of this workspace — users, roles, SSO and audit. Confirm you intend this.` | 授予 admin 即赋予本工作区完全控制权——用户、角色、SSO 与审计。请确认您确实要这样做。 | 同上；本句英文比上一句短，是两个 key，中文各自整句 | `apps/web/src/components/settings/UsersView.tsx:219` |
| `You are the only active admin. Promote another admin before changing your own role — the server refuses this request (409) and the break-glass account is the last door.` | 您是唯一处于启用状态的管理员。请在更改自己的角色之前先提升另一名管理员——服务器会拒绝该请求（409），而应急账号是最后一道门。 | break-glass account=应急账号（行业惯例）；`409` 是状态码原样保留 | `apps/web/src/components/settings/AssignRoleModal.tsx:128` |
| `You appear to be removing your own admin role. If you are the last active admin the server will refuse this with a 409 — promote another admin first.` | 您似乎正在移除自己的管理员角色。如果您是最后一个处于启用状态的管理员，服务器将以 409 拒绝该请求——请先提升另一名管理员。 | 同上；措辞比上一条弱（appear to=似乎） | `apps/web/src/components/settings/UsersView.tsx:227` |
| `Role unchanged` | 角色未更改 | 直译兜底（按钮禁用态的原因） | `apps/web/src/components/settings/AssignRoleModal.tsx:147` |
| `No changes` | 未做更改 | 直译兜底（同上的保存态） | `apps/web/src/components/settings/UsersView.tsx:246` |
| `Select at least one role.` | 请至少选择一个角色。 | 直译兜底（沿用「请」句式） | `apps/web/src/components/settings/UsersView.tsx:192` |
| `system` | 系统 | 行业惯例：内置角色徽标，取两字 | `apps/web/src/components/settings/UsersView.tsx:175` |
| `SSO default` | SSO 默认 | 直译兜底；`SSO` 按 §1.2 保留 | `apps/web/src/components/settings/UsersView.tsx:178` |
| ` — SSO default`（含前导空格） | ` —— SSO 默认` | 同上；`<option>` 后缀带的那个空格属于英文原句，两侧都保留 | `apps/web/src/components/settings/AssignRoleModal.tsx:95` |
| `disabled — assignments refused` | 已停用——拒绝分配角色 | 状态词取「已停用」（见本节开头）；破折号「——」 | `apps/web/src/components/settings/AssignRoleModal.tsx:70`、`UsersView.tsx:143` |
| `active` / `Active` | 已启用 | 状态取「已启用」，与动作「启用」分开 | `apps/web/src/components/settings/UsersView.tsx:58`、`:406` |
| `disabled` / `Disabled` | 已停用 | 同上 | `apps/web/src/components/settings/UsersView.tsx:63`、`:407` |
| `All roles` | 全部角色 | 直译兜底（筛选默认项，取「全部」而非「所有」以对齐官方 `All severities`=「全部严重级别」） | `apps/web/src/components/settings/UsersView.tsx:395` |
| `Any status` | 任意状态 | 直译兜底 | `apps/web/src/components/settings/UsersView.tsx:405` |
| `Search` | 搜索 | 官方 `common.search`=「搜索」 | `apps/web/src/components/settings/UsersView.tsx:410` |
| `Search name or email…` | 搜索姓名或邮箱… | 同上；`…` 原样（§1.2.8） | `apps/web/src/components/settings/UsersView.tsx:387` |
| `Name` | 姓名 | 本页是人员姓名列；**注意**：API keys 面板的 `Name` 是「名称」，B1b 接线那一面必须走 ctx（`Name||object`），不能复用本条 | `apps/web/src/components/settings/UsersView.tsx:442` |
| `Email` | 电子邮箱 | 行业惯例（列头与个人资料字段同面，一份译法） | `apps/web/src/components/settings/UsersView.tsx:443` |
| `Status` | 状态 | 官方 `alerts.status`=「状态」 | `apps/web/src/components/settings/UsersView.tsx:444` |
| `Provider` | 提供方 | identity provider=「身份提供方」，列头取「提供方」 | `apps/web/src/components/settings/UsersView.tsx:446` |
| `Last login` | 最近登录 | 直译兜底（对照 §3.2 `Last fired`=「最近触发」的「最近+动词」句式） | `apps/web/src/components/settings/UsersView.tsx:447` |
| `Created` | 创建时间 | 直译兜底（列头加「时间」以区别于动作） | `apps/web/src/components/settings/UsersView.tsx:448` |
| `Actions` | 操作 | 行业惯例（表格末列） | `apps/web/src/components/settings/UsersView.tsx:449` |
| `You cannot delete your own account` | 您不能删除自己的账号 | 直译兜底（`title` 属性，不带句号） | `apps/web/src/components/settings/UsersView.tsx:507` |
| `You cannot delete your own account. Disable it instead.` | 您不能删除自己的账号。请改为停用。 | 同上的完整句版本——两个 key，中文各自完整 | `apps/web/src/components/settings/UsersView.tsx:326` |
| `Permanently delete this member` | 永久删除此成员 | 直译兜底（member=成员，与页面 `Members`=「成员」同词） | `apps/web/src/components/settings/UsersView.tsx:507` |
| `The user list could not be loaded.` | 无法加载用户列表。 | §1.4 错误句模板 | `apps/web/src/components/settings/UsersView.tsx:420` |
| `Unknown error` | 未知错误 | 官方 `common.unknown`=「未知」+ error=错误 | `apps/web/src/components/settings/UsersView.tsx:421` |
| `Retry` | 重试 | 官方 `common.retry` | `apps/web/src/components/settings/UsersView.tsx:423` |
| `No users match these filters.` | 没有用户符合这些筛选条件。 | 官方 `mssp.noMatch` 句式 | `apps/web/src/components/settings/UsersView.tsx:430` |
| `This is an empty result set, not a load failure — the server answered successfully.` | 这是空结果集，不是加载失败——服务器已成功应答。 | §1.1.3「先承认现象、再说明原因」+ §1.4「不许把未知写成空」 | `apps/web/src/components/settings/UsersView.tsx:432` |
| `Role change failed` | 无法更改角色 | §1.4 错误句（无法+动词） | `apps/web/src/components/settings/UsersView.tsx:124` |
| `Role assignment failed` | 无法分配角色 | 同上 | `apps/web/src/components/settings/AssignRoleModal.tsx:53` |
| `← Prev` | ← 上一页 | 箭头原样（§6.10）；`Prev`/`Next` 取「上一页/下一页」 | `apps/web/src/components/settings/UsersView.tsx:529` |
| `Next →` | 下一页 → | 同上 | `apps/web/src/components/settings/UsersView.tsx:540` |
| `Saving…` / `Assigning…` | 保存中… / 正在分配… | 进行时句式（§1.4 同族）；两词各一条 | `apps/web/src/components/settings/UsersView.tsx:244`、`AssignRoleModal.tsx:145` |

模板串（`values` 插值，值只放数据，不放文案）：

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `{email} is now {role} — effective on their next request.` | {email} 现为 {role}——对其下一次请求生效。 | 占位符逐字保留；role 是服务端返回的角色名（数据） | `apps/web/src/components/settings/AssignRoleModal.tsx:46` |
| `Assign {role}` | 分配 {role} | 同上（按钮带角色名） | `apps/web/src/components/settings/AssignRoleModal.tsx:148` |
| `Save {count} role` / `Save {count} roles` | 保存 {count} 个角色 | 单复数两个 key，中文一条口径；量词取「个」 | `apps/web/src/components/settings/UsersView.tsx:248`、`:249` |
| `{count} member` / `{count} members` | {count} 名成员 | 同上；人员量词取「名」（对齐官方 `涉及 {count} 个客户` 之外的「人」用量词） | `apps/web/src/components/settings/UsersView.tsx:414` |
| `{from}–{to} of {total}` | 第 {from}–{to} 条，共 {total} 条 | 分页区间；范围连字符 `–` 原样，`of` 拆成「共…条」 | `apps/web/src/components/settings/UsersView.tsx:532` |
| `{email} → {roles}. Their active sessions were revoked; the new permissions apply on their next sign-in.` | {email} → {roles}。其活动会话已被撤销；新权限将在其下次登录时生效。 | 箭头原样（§6.10）；roles 是角色标识拼接（数据） | `apps/web/src/components/settings/UsersView.tsx:116` |
| `{email} enabled` | {email} 已启用 | 状态词「已启用」（见本节开头） | `apps/web/src/components/settings/UsersView.tsx:309` |
| `{email} disabled — cannot log in; role preserved, active sessions revoked.` | {email} 已停用——无法登录；角色保留，活动会话已撤销。 | 同上 + 破折号「——」 | `apps/web/src/components/settings/UsersView.tsx:310` |
| `{email} deleted — sessions revoked, audit written.` | {email} 已删除——会话已撤销，审计已写入。 | 同上 | `apps/web/src/components/settings/UsersView.tsx:344` |
| `Reason to enable {email} (audited):` / `Reason to disable {email} (audited):` | 启用 {email} 的原因（记录审计）：/ 停用 {email} 的原因（记录审计）： | 浏览器 `prompt` 文案，保留英文的结尾冒号；动作词按 §3.6（启用/停用） | `apps/web/src/components/settings/UsersView.tsx:299`、`:300` |
| `Reason to PERMANENTLY DELETE {email} (audited):` | 永久删除 {email} 的原因（记录审计）： | 同上；英文全大写是原句的强调，中文不另加大写概念、「永久」已足够 | `apps/web/src/components/settings/UsersView.tsx:329` |
| `This removes the account for good (audit history is kept). Type the email to confirm:` | 这将永久移除该账号（审计历史会保留）。请输入邮箱以确认： | 直译兜底；`for good`=永久 | `apps/web/src/components/settings/UsersView.tsx:334` |
| `Confirmation email did not match. Nothing was deleted.` | 确认邮箱不匹配，未删除任何内容。 | §1.1.3（先说现象再说结果） | `apps/web/src/components/settings/UsersView.tsx:337` |
| `Delete {email}? SSO users will be re-provisioned as viewer at next login.` | 删除 {email}？SSO 用户将在下次登录时按查看者角色重新预配。 | viewer=查看者（官方角色名保留英文，中文只译其职能）；预配见 §3.1 `SCIM provisioning` | `apps/web/src/components/settings/UsersView.tsx:340` |
| `Could not enable this member.` / `Could not disable this member.` | 无法启用此成员。/ 无法停用此成员。 | §1.4 错误句模板，两个 key | `apps/web/src/components/settings/UsersView.tsx:314` |
| `Could not delete this member.` | 无法删除此成员。 | 同上 | `apps/web/src/components/settings/UsersView.tsx:347` |

### 3.2 detections（30 条）

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Detection rules` | 检测规则 | 官方已定版：`nav.detectionRules` = 「检测规则」 | `apps/web/src/components/detections/DetectionsView.tsx:394` |
| `Rules` | 规则 | 直译兜底（本页 tab 短标签，与「规则包」区分） | `apps/web/src/components/detections/DetectionsView.tsx:151` |
| `Coverage` | 覆盖 | 官方 `nav.mitreCoverage` = 「MITRE 覆盖」 | `apps/web/src/components/detections/DetectionsView.tsx:156` |
| `Confidence` | 置信度 | 行业惯例（检测置信度，不写「可信度」以免与 trust 混） | `apps/web/src/components/detections/DetectionsView.tsx:162` |
| `Drift` | 漂移 | 行业惯例（rules drift / model drift 通用「漂移」） | `apps/web/src/components/detections/DetectionsView.tsx:168` |
| `Detection Catalog` | 检测目录 | 官方已定版：`nav.detectionCatalog` = 「检测目录」 | `apps/web/src/components/detections/DetectionCatalog.tsx:296` |
| `Detection Tuning` | 检测调优 | 官方已定版：`nav.detectionTuning` = 「检测调优」 | `apps/web/src/components/detections/RuleTuningView.tsx:226` |
| `Detection proposals` | 检测提案 | 行业惯例（detection-as-code 的 proposal 走「提案」，不写「建议」） | `apps/web/src/components/detections/DetectionProposalsView.tsx:270` |
| `Rule exceptions` | 规则例外 | 行业惯例（例外是对象，抑制是动作，见下一条） | `apps/web/src/components/detections/RuleExceptions.tsx:166` |
| `Add suppression` | 添加抑制 | 行业惯例（suppression=抑制；同页 `Add exception` = 添加例外，两者分工固定） | `apps/web/src/components/detections/RuleTuningView.tsx:26` |
| `Suppression candidate` | 抑制候选项 | 同上 | `apps/web/src/components/detections/RuleNoisePanel.tsx:80` |
| `False positive rate` | 误报率 | 行业惯例（false positive=误报，判断结论见 §5 P-03） | `apps/web/src/components/detections/RuleNoisePanel.tsx:57` |
| `High FP rate` | 误报率高 | 同上的中文化：缩写 `FP` 不进中文，句式保留「率高」 | `apps/web/src/components/detections/DriftInbox.tsx:150` |
| `Last fired` | 最近触发 | 行业惯例（rule fires = 规则触发） | `apps/web/src/components/detections/RuleNoisePanel.tsx:58` |
| `Fires` | 触发次数 | 直译兜底（列头三字） | `apps/web/src/components/detections/RuleNoisePanel.tsx:55` |
| `Decided` | 已研判 | 官方 untriaged=「未研判」的反向取值 | `apps/web/src/components/detections/RuleNoisePanel.tsx:56` |
| `Disabled rules` | 已停用规则 | 直译兜底（disabled=停用，与「禁用」相比更贴本产品 `Disable` 按钮） | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:136` |
| `Enabled rules` | 已启用规则 | 直译兜底 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:125` |
| `Active rules` | 生效规则 | 行业惯例（active 指引擎实际加载，与 enabled 开关区分） | `apps/web/src/components/detections/ConfidenceTrends.tsx:161` |
| `Executable rules` | 可执行规则 | 行业惯例（executable 在本页指「编译后可运行」） | `apps/web/src/components/detections/CoverageView.tsx:171` |
| `Techniques covered` | 已覆盖技术 | 官方标准译法：MITRE ATT&CK technique = 技术（tactic=战术） | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:130` |
| `Techniques tagged` | 已标记技术 | 同上 | `apps/web/src/components/detections/CoverageView.tsx:161` |
| `tuning gap (rules disabled)` | 调优缺口（规则已停用） | 官方 detectionTuning=检测调优 + gap=缺口 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:212` |
| `MITRE ATT&CK coverage` | MITRE ATT&CK 覆盖 | 专有名保留 + 官方 `MITRE 覆盖` 句式 | `apps/web/src/components/detections/CoverageView.tsx:86` |
| `AI threat coverage` | AI 威胁覆盖 | 官方已定版：`nav.aiThreatCoverage` = 「AI 威胁覆盖」 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:92` |
| `Backtest over history` | 基于历史回测 | 行业惯例（backtest=回测） | `apps/web/src/components/detections/RuleEditor.tsx:860` |
| `Queue a proposal for evaluation and review` | 提交提案以供评估与复核 | 直译兜底（evaluation=评估，review=复核，与「研判」区分） | `apps/web/src/components/detections/RuleEditor.tsx:525` |
| `Test against a sample event` | 用样例事件测试 | 直译兜底（fixture 的取舍见 §5 P-12） | `apps/web/src/components/detections/RuleEditor.tsx:792` |
| `Native (stable)` | 原生（稳定） | 行业惯例（与 Imported／Community 三档并列） | `apps/web/src/components/detections/CoverageView.tsx:244` |
| `Community` | 社区 | 直译兜底（社区规则，不写「开源」以免与 license 冲突） | `apps/web/src/components/detections/CoverageView.tsx:246` |
| `Imported` | 已导入 | 直译兜底 | `apps/web/src/components/detections/CoverageView.tsx:245` |
| `No rules match your filters` | 没有规则符合您的筛选条件 | 官方 `mssp.noMatch` = 「没有租户符合此筛选条件」 | `apps/web/src/components/detections/DetectionsView.tsx:636` |

### 3.3 cases（28 条）

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `New Case` | 新建案件 | 官方 case=案件 | `apps/web/src/components/cases/CasesView.tsx:309` |
| `Change case status` | 更改案件状态 | 直译兜底 | `apps/web/src/components/cases/CaseWorkspace.tsx:896` |
| `Triaged` | 已研判 | 官方 untriaged=「未研判」 | `apps/web/src/components/cases/CasesView.tsx:81` |
| `Investigating` | 调查中 | 直译兜底（官方 `nav.investigationQueue` = 「调查队列」同族） | `apps/web/src/components/cases/CasesView.tsx:86` |
| `Contained` | 已遏制 | 行业惯例（containment=遏制，官方 `nav.cloudContainment` = 「云端遏制」） | `apps/web/src/components/cases/CasesView.tsx:91` |
| `Resolved` | 已解决 | 直译兜底 | `apps/web/src/components/cases/CasesView.tsx:96` |
| `Closed` | 已关闭 | 直译兜底 | `apps/web/src/components/cases/AnalystWorkload.tsx:80` |
| `Attack chain` | 攻击链 | 行业惯例（kill-chain 的取舍见 §5 P-10） | `apps/web/src/components/cases/CaseWorkspace.tsx:1024` |
| `Attack path` | 攻击路径 | 行业惯例 | `apps/web/src/components/cases/CaseWorkspace.tsx:1004` |
| `Incident timeline` | 事件时间线 | 直译兜底（incident 的边界见 §5 P-01） | `apps/web/src/components/cases/IncidentTimeline.tsx:123` |
| `Incident chronology` | 事件时序 | 直译兜底（chronology 与 timeline 同页不同词，中文也分开） | `apps/web/src/components/cases/IncidentTimeline.tsx:151` |
| `Forensic collection` | 取证采集 | 行业惯例（digital forensics=电子取证） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:133` |
| `Notes & comments` | 备注与评论 | 直译兜底（两条路径并存：`Notes and comments` 另是一个 key） | `apps/web/src/components/cases/CaseWorkspace.tsx:1249` |
| `Tasks` | 任务 | 直译兜底 | `apps/web/src/components/cases/CaseWorkspace.tsx:1162` |
| `Linked alerts` | 关联告警 | 官方 alert=告警 | `apps/web/src/components/cases/CaseWorkspace.tsx:1136` |
| `Related cases` | 关联案件 | 官方 case=案件 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:83` |
| `Shared case` | 共享案件 | 直译兜底 | `apps/web/src/components/cases/SharedCaseView.tsx:85` |
| `Outside responders` | 外部响应人员 | 行业惯例（responder=响应人员） | `apps/web/src/components/cases/CaseSharesPanel.tsx:112` |
| `Expires after` | 过期时间 | 直译兜底 | `apps/web/src/components/cases/CaseSharesPanel.tsx:141` |
| `Regulatory reporting` | 监管报送 | 行业惯例（regulatory reporting 固定「监管报送」） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:166` |
| `Start a clock` | 启动计时 | 直译兜底（clock 在本页指法定时限计时，见 §5 待议项不再扩写） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:184` |
| `Mark filed` | 标记为已报送 | 行业惯例（file a report = 报送） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:98` |
| `Analyst workload` | 分析员工作量 | 直译兜底 | `apps/web/src/components/cases/AnalystWorkload.tsx:54` |
| `Mean to close` | 平均关闭时长 | 直译兜底（与 MTTR 同口径，但不复用 `MTTR` 四个字母） | `apps/web/src/components/cases/AnalystWorkload.tsx:81` |
| `Overdue` | 已超期 | 行业惯例（与官方「超出 SLA」区分：overdue 是案件表内的到期判定，不是 SLA 筛选口径） | `apps/web/src/components/cases/AnalystWorkload.tsx:79` |
| `Export signed JSON for auditor handoff` | 导出带签名的 JSON 供审计交接 | 直译兜底（`JSON` 保留原文） | `apps/web/src/components/cases/InvestigationLedger.tsx:377` |
| `Run an investigation to generate a report.` | 运行调查以生成报告。 | 直译兜底 | `apps/web/src/components/cases/CaseWorkspace.tsx:2201` |
| `No cases match these filters` | 没有案件符合这些筛选条件 | 官方 `mssp.noMatch` 句式 | `apps/web/src/components/cases/CasesView.tsx:498` |

### 3.4 alerts（27 条）

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Critical` | 严重 | 官方已定版：`severity.critical` | `apps/web/src/components/alerts/AlertDetailView.tsx:33` |
| `High` | 高危 | 官方已定版：`severity.high` | `apps/web/src/components/alerts/AlertDetailView.tsx:34` |
| `Medium` | 中危 | 官方已定版：`severity.medium` | `apps/web/src/components/alerts/AlertDetailView.tsx:35` |
| `Low` | 低危 | 官方已定版：`severity.low` | `apps/web/src/components/alerts/AlertDetailView.tsx:36` |
| `Info` | 信息 | 官方已定版：`severity.info` | `apps/web/src/components/alerts/AlertDetailView.tsx:37` |
| `Critical only` | 仅严重 | 官方 `msspFilter.critical` = 「严重告警」的筛选句式 | `apps/web/src/components/settings/SettingsView.tsx:1414` |
| `High and above` | 高危及以上 | 直译兜底（阈值句式统一「X 及以上」） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:85` |
| `Medium and above` | 中危及以上 | 同上 | `apps/web/src/components/settings/SettingsView.tsx:1416` |
| `Low and above` | 低危及以上 | 同上 | `apps/web/src/components/settings/SettingsView.tsx:1417` |
| `All severities` | 全部严重级别 | 官方 `alerts.severity` = 「严重级别」 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:88` |
| `High Confidence` | 高置信度 | 行业惯例（本页三档：高／中／低置信度） | `apps/web/src/components/alerts/AlertDetailView.tsx:50` |
| `Detection Confidence` | 检测置信度 | 同上 | `apps/web/src/components/alerts/AlertDetailView.tsx:275` |
| `Bulk triage` | 批量研判 | 官方 untriaged=未研判 的词根 | `apps/web/src/components/alerts/BulkTriageBar.tsx:111` |
| `Automated triage` | 自动研判 | 同上 | `apps/web/src/components/alerts/InvestigationRail.tsx:412` |
| `Set severity` | 设置严重级别 | 官方 `alerts.severity` = 「严重级别」 | `apps/web/src/components/alerts/BulkTriageBar.tsx:138` |
| `Set status` | 设置状态 | 官方 `alerts.status` = 「状态」 | `apps/web/src/components/alerts/BulkTriageBar.tsx:121` |
| `Assignee` | 负责人 | 官方已定版：`alerts.assignee` = 「负责人」 | `apps/web/src/components/alerts/AlertDetailView.tsx:1243` |
| `Unassigned` | 未分配 | 直译兜底（与本页 `Assignee` 成对） | `apps/web/src/components/cases/AnalystWorkload.tsx:99` |
| `Entities` | 实体 | 行业惯例（entity=实体，与 tenant、user 都不同层） | `apps/web/src/components/alerts/AlertsView.tsx:652` |
| `Entity type` | 实体类型 | 同上 | `apps/web/src/components/alerts/EntityAlertFilter.tsx:54` |
| `Indicators of Compromise` | 入侵指标 | 行业惯例（IOC 的通行中文是「入侵指标」，不是「妥协指标」） | `apps/web/src/components/alerts/AlertDetailView.tsx:1279` |
| `Indicators` | 指标 | 同上（短形式） | `apps/web/src/components/cases/SharedCaseView.tsx:134` |
| `Detection rule` | 检测规则 | 官方已定版：`nav.detectionRules` | `apps/web/src/components/alerts/ExplainDrawer.tsx:819` |
| `Recommended actions` | 建议处置动作 | 行业惯例（recommended 在响应语境是「建议处置」，与 `Suggested` 分开译） | `apps/web/src/components/alerts/InvestigationRail.tsx:926` |
| `Suggested actions` | 建议动作 | 直译兜底（同上，两词不同面） | `apps/web/src/components/alerts/ExplainDrawer.tsx:951` |
| `Next steps` | 后续步骤 | 直译兜底 | `apps/web/src/components/alerts/ExplainDrawer.tsx:764` |
| `Raw Event Data` | 原始事件数据 | 直译兜底（与 `Raw events` 同词根） | `apps/web/src/components/alerts/AlertDetailView.tsx:1331` |
| `Attack story` | 攻击经过 | 行业惯例（story 在本页是叙事时间线，不写「故事」） | `apps/web/src/components/alerts/AttackStory.tsx:195` |
| `Key evidence` | 关键证据 | 直译兜底 | `apps/web/src/components/alerts/ExplainDrawer.tsx:730` |
| `What happened` | 发生了什么 | 直译兜底（口语化提问保留，不压成「经过」） | `apps/web/src/components/alerts/ExplainDrawer.tsx:652` |
| `Risk score` | 风险评分 | 行业惯例 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:480` |
| `Contributing alerts` | 构成告警 | 行业惯例（在实体风险队列里指「贡献到这条实体的告警」） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:561` |
| `Expected activity` | 预期活动 | 官方已定版：`nav.expectedActivity` = 「预期活动」 | `apps/web/src/components/alerts/InvestigationRail.tsx:869` |
| `Matched via` | 匹配方式 | 直译兜底 | `apps/web/src/components/alerts/ExplainDrawer.tsx:876` |
| `Historical false-positive rate` | 历史误报率 | 误报率（§3.2）+ historical | `apps/web/src/components/alerts/ExplainDrawer.tsx:904` |
| `Why this score` | 评分依据 | 直译兜底（英文是问句，中文取名词短语更贴按钮语境） | `apps/web/src/components/alerts/AlertDetailView.tsx:295` |
| `Alert status` | 告警状态 | 官方 alert=告警 | `apps/web/src/components/alerts/AlertDetailView.tsx:1109` |
| `Unresolved` | 未解决 | 官方 `mssp.openAlertsTitle` = 「未处理告警」的邻近概念；本页指 status 不是 resolved/closed | `apps/web/src/components/alerts/AlertsView.tsx:796` |
| `No alerts match these filters` | 没有告警符合这些筛选条件 | 官方 `mssp.noMatch` 句式 | `apps/web/src/components/alerts/AlertsView.tsx:1091` |

### 3.5 dashboard（26 条）

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Operations Funnel` | 运营漏斗 | 官方 `nav.socOperations` = 「SOC 运营」 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:209` |
| `Live tenant pipeline: events → correlations → alerts` | 实时租户管道：事件 → 关联 → 告警 | 官方 alert=告警；箭头 `→` 原样保留不译 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:212` |
| `Events of Interest` | 关注事件 | 行业惯例（EOI 在本产品指归一化后进入研判的候选事件） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:262` |
| `Correlation Instances` | 关联实例 | 行业惯例（correlation instance 是引擎内部一次关联聚合） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:268` |
| `Signal / Noise` | 信噪比 | 行业惯例（signal/noise 在漏斗里就是信噪比，斜杠不保留） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:280` |
| `Analyst Queue` | 分析员队列 | 官方 `nav.investigationQueue` = 「调查队列」句式 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:295` |
| `Alert yield` | 告警产出率 | 行业惯例（yield=产出率，与「产量」区分） | `apps/web/src/components/dashboard/EfficiencyReport.tsx:146` |
| `Pipeline Health` | 处理管道健康 | 行业惯例（pipeline 在数据面固定「管道」；本页说明句也用它） | `apps/web/src/components/dashboard/PipelineHealth.tsx:233` |
| `Ingest → normalize → fuse → correlate → alert` | 接入 → 归一化 → 融合 → 关联 → 告警 | 行业惯例（normalize=归一化、fuse=融合、correlate=关联） | `apps/web/src/components/dashboard/PipelineHealth.tsx:236` |
| `Rejected events` | 被拒事件 | 直译兜底（管道拒收，不是「拒绝访问」） | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:40` |
| `Dead-letter counts unavailable` | 死信计数不可用 | 行业惯例（dead-letter queue 固定「死信队列」） | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:57` |
| `Nothing waiting on a human` | 无人在等待处理的事项 | 直译兜底（本面板的「空」就是这句，保留「不需要人介入」的意思） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:100` |
| `Connector fleet` | 连接器总览 | connector=连接器；fleet 中文不写「舰队」，取「总览」 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:107` |
| `Alert posture` | 告警态势 | 行业惯例（posture=态势，与官方「安全态势」一致） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:86` |
| `Detection coverage` | 检测覆盖 | 官方 `nav.mitreCoverage` 的「覆盖」 | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:75` |
| `Thinnest tactics` | 覆盖最薄弱的战术 | MITRE tactic=战术 + thinnest=最薄弱 | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:151` |
| `Agent throughput and spend` | 智能体吞吐与花费 | agent=智能体；spend 在本产品指 LLM 花费 | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:68` |
| `SOC Performance Metrics` | SOC 绩效指标 | 行业惯例（SOC 保留原文） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:314` |
| `Severity Breakdown` | 严重级别分布 | 官方 `alerts.severity` = 「严重级别」 | `apps/web/src/components/dashboard/DashboardView.tsx:859` |
| `Top MITRE ATT&CK Tactics` | MITRE ATT&CK 主要战术 | 专有名保留 + tactic=战术 | `apps/web/src/components/dashboard/DashboardView.tsx:891` |
| `Escalation Rate` | 升级率 | 行业惯例（escalation 在 SOC 指标里固定「升级」） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:367` |
| `False Positive Rate` | 误报率 | 与 §3.2 同一口径 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:376` |
| `LLM Calls` | LLM 调用次数 | `LLM` 保留原文 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:518` |
| `Total Connectors` | 连接器总数 | connector=连接器 | `apps/web/src/components/dashboard/DashboardView.tsx:792` |
| `Open Cases` | 未结案件 | 官方已定版：`msspColumn.openCases`；本卡 `Open||case` 取「未结」 | `apps/web/src/components/dashboard/DashboardView.tsx:766` |
| `Active Alerts` | 活动告警 | 官方 `mssp.cardActive` = 「{count} 条活动」 | `apps/web/src/components/dashboard/DashboardView.tsx:749` |
| `Welcome to AiSOC` | 欢迎使用 AiSOC | 直译兜底（产品名保留） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:83` |
| `Open the sample case →` | 打开示例案件 → | `Open` 的动作义取「打开」（§4）、箭头保留 | `apps/web/src/components/dashboard/DashboardWelcome.tsx:69` |
| `Connect a source` | 连接数据源 | 官方 `alerts.emptyHint` 用「连接数据源」 | `apps/web/src/components/dashboard/DashboardWelcome.tsx:59` |

### 3.6 通用 UI 动词与句式（33 条）

官方 `common` 段已定版 8 个通用词（`common`（`apps/web/src/lib/i18n/messages/zh.ts:21`）：
保存／取消／重试／加载中…／搜索／关闭／未知／未测量）。组件里这几个词直接落官方 key，
本节不重复登记；下表只登记**组件自己写死、官方目录没有**的动词与句式。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Save changes` | 保存更改 | 官方 `common.save` = 「保存」 | `apps/web/src/components/settings/SettingsView.tsx:616` |
| `Cancel` | 取消 | 官方 `common.cancel` | `apps/web/src/components/settings/AssignRoleModal.tsx:127` |
| `Close` | 关闭 | 官方 `common.close` | `apps/web/src/components/alerts/CreateCaseModal.tsx:152` |
| `Retry` | 重试 | 官方 `common.retry` | `apps/web/src/components/settings/UsersView.tsx:397` |
| `Try again` | 再试一次 | 直译兜底（与 `Retry` 是两个 key，中文也不同词以免同屏重复） | `apps/web/src/components/settings/RetroHuntSettings.tsx:80` |
| `Refresh` | 刷新 | 直译兜底 | `apps/web/src/components/detections/RuleTuningView.tsx:247` |
| `Delete` | 删除 | 直译兜底（不可恢复） | `apps/web/src/components/settings/RBACView.tsx:74` |
| `Remove` | 移除 | 直译兜底（仅解除关联，与 `Delete` 分开） | `apps/web/src/components/settings/BrandingPanel.tsx:333` |
| `Copy` | 复制 | 直译兜底 | `apps/web/src/components/settings/ScimTokensPanel.tsx:199` |
| `Export` | 导出 | 直译兜底 | `apps/web/src/components/cases/InvestigationLedger.tsx:379` |
| `Download PDF` | 下载 PDF | 直译兜底（`PDF` 保留原文） | `apps/web/src/components/cases/CaseWorkspace.tsx:2246` |
| `Clear filters` | 清除筛选 | 直译兜底（列头级 4 字） | `apps/web/src/components/detections/DetectionsView.tsx:648` |
| `Reset filters` | 重置筛选 | 直译兜底（与 `Clear filters` 两个 key，中文也分开） | `apps/web/src/components/detections/RuleTuningView.tsx:524` |
| `Confirm` | 确认 | 直译兜底 | `apps/web/src/components/settings/MfaView.tsx:209` |
| `Dismiss` | 忽略 | 行业惯例（提示条上的 dismiss 是「忽略」，不是「关闭」） | `apps/web/src/components/settings/ScimTokensPanel.tsx:206` |
| `Enable` | 启用 | 直译兜底 | `apps/web/src/components/settings/UsersView.tsx:474` |
| `Disable` | 停用 | 直译兜底（与 `Delete` 分开：停用可恢复） | `apps/web/src/components/settings/UsersView.tsx:465` |
| `Edit` | 编辑 | 直译兜底 | `apps/web/src/components/settings/BYOKCard.tsx:458` |
| `Add` | 添加 | 直译兜底 | `apps/web/src/components/cases/CaseWorkspace.tsx:1218` |
| `Run` | 运行 | 直译兜底 | `apps/web/src/components/detections/ExecutableGapPanel.tsx:65` |
| `Assign` | 分配 | 直译兜底（与本页 `Unassign` 成对） | `apps/web/src/components/settings/RulePacksPanel.tsx:253` |
| `Unassign` | 取消分配 | 直译兜底 | `apps/web/src/components/alerts/BulkTriageBar.tsx:155` |
| `Revoke` | 撤销 | 行业惯例（凭据/委派场景 revoke=撤销，不是「吊销」） | `apps/web/src/components/settings/DelegationsPanel.tsx:265` |
| `Rotate` | 轮换 | 行业惯例（credential rotation=凭据轮换） | `apps/web/src/components/settings/ScimTokensPanel.tsx:285` |
| `Discard` | 放弃 | 直译兜底（未保存的草稿） | `apps/web/src/components/settings/AutonomyPolicy.tsx:442` |
| `Optional` | 可选 | 直译兜底 | `apps/web/src/components/settings/RulePacksPanel.tsx:164` |
| `Loading…` | 加载中… | 官方 `common.loading` 同形 | `apps/web/src/components/detections/ThreatInformedView.tsx:95` |
| `Could not load detection rules` | 无法加载检测规则 | 错误句模板 + 官方 detectionRules | `apps/web/src/components/detections/DetectionsView.tsx:613` |
| `No detection rules yet` | 尚无检测规则 | 空态模板 | `apps/web/src/components/detections/DetectionsView.tsx:623` |
| `Nothing has been refused.` | 未拒绝任何请求。 | 直译兜底（数据驻留面板的「空」） | `apps/web/src/components/settings/ResidencyPanel.tsx:163` |
| `Try again to check for shared evidence.` | 重试以检查共享证据。 | 直译兜底 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:109` |
| `No users match these filters.` | 没有用户符合这些筛选条件。 | 官方 `mssp.noMatch` 句式 | `apps/web/src/components/settings/UsersView.tsx:404` |

---

## 4. ctx 登记区

`ctx` 只在**同一个英文句子在不同表面确实语义不同、且没有通用译法能消解**时使用（`index.ts:47-74`）。
登记表是白名单：不在表里的 ctx 不放行（门禁只校验格式是小写 kebab，语义要靠这张表）。

### 4.1 现有登记（2 条）

**`Open||case` → 未结**

- 裸 `Open`，列头（数量口径）：`apps/web/src/components/cases/AnalystWorkload.tsx:77`
- 同一语义面的复数列头：`Open Cases`，`apps/web/src/components/dashboard/DashboardView.tsx:766`
- 理由：列头是「未结」这个数量口径，与官方 `msspColumn.openCases` =「未结案件」同屏一致；
  若取动词「打开」，列头会读成动作，读者会以为可点击。

**`Open||marketplace` → 打开**

- 链接一：`apps/web/src/app/why-open-source/page.tsx:186`
- 链接二：`apps/web/src/app/(marketing)/sovereign/page.tsx:619`
- 理由：链接上的动词，读作「打开」；与上一条同形不同义，这是 ctx 机制存在的原始用例。

登记时以「同一英文、同一语义面」为准，不按文件数堆条目：本期裸 `Open` 实际只有列头一处渲染，
与之同屏的是 `Open Cases`；两条合起来才算「一个语义面」。

### 4.2 新增 ctx 的判据

四条全中才允许新增，缺一条就走通用译法：

1. **同一英文句子，在两个以上真实位置承载不同语义**（不是不同语气、不同长度）；
2. **没有通用译法能同时读通两处**——只要有一个词两处都成立，就用那一个，不加 ctx；
3. **两个位置都能给出 `file:line`**，且都属于本表覆盖的区域（跨区域也算，但要写清面）；
4. **通用译法已经存在时不许加 ctx**：ctx 条目会永久压过通用条目（`index.ts:61-68`），
   一旦加上，通用句在别处就再也翻不动了。

反向要求：**同形同义的句子不许加 ctx。** 例如 `False Positive` 既是告警状态（`apps/web/src/components/alerts/AlertDetailView.tsx:45`）
又是分析师判定（`:551`），两处都读「误报」，只能有一条裸条目。

新增 ctx 必须同批更新本表、`enFull.ts`、`zhFull.ts` 三处，缺一处门禁不过。

---

## 5. 已定版术语决策（2026-12-31）

下列 17 条已于 2026-12-31 由用户全部定版。每条保留候选记录并标注定版结果；后续批次落在这些条目上的句子，
一律按定版值接线。

### P-01 case 与 incident 的边界

**定版（2026-12-31）：incident=安全事件；event=事件；case=案件。**

- 现状：`case` = 案件（官方已定版），但五个区域里 `incident` 独立出现，且中文「事件」已被 `event` 占用
  （`最近事件`，`apps/web/src/lib/i18n/messages/zh.ts:183`）。
- 候选 A：`incident` = 安全事件。理由：与 `event`=事件 区分，行业里「安全事件」是 incident 的常见译法；
  代价是四种说法（事件/安全事件/案件/告警）同屏，读者要读后缀。
- 候选 B：`incident` = 事件，`event` 保持「事件」，靠上下文区分。理由：句子最短、最像人话；
  代价是与 `Event Timeline`（`apps/web/src/components/alerts/AlertDetailView.tsx:1307`）同屏时两个「事件」指两样东西。
- 候选 C：`case` 与 `incident` 统一译「案件」，英文侧不动。理由：本产品里 promote 之后就是案件，语义确实收敛；
  代价是丢掉了英文刻意保留的两级。
- 受影响：`Promoted to incident`（`apps/web/src/components/alerts/EntityRiskQueue.tsx:508`）、
  `Alert → Incident`（`apps/web/src/components/alerts/EntityRiskQueue.tsx:213`）、
  `Incident Report`（`apps/web/src/components/cases/CaseWorkspace.tsx:2210`）、
  `Manage security investigations and incidents`（`apps/web/src/components/cases/CasesView.tsx:292`）。

### P-02 Disposition / Verdict / Resolution 三个词

**定版（2026-12-31）：Verdict=研判结论；Disposition=处置结论；Resolution=结案意见。**

- 现状：三词同屏不同面，中文若都取「结论」会撞车。
- 候选 A：Disposition=研判结论、Verdict=判定、Resolution=处置结论。理由：保留三个层次（研判→判定→处置）；
  代价是「研判结论」与官方「未研判」连读顺，但「处置结论」偏新词。
- 候选 B：Disposition=处置结论、Verdict=研判结论、Resolution=结案意见。理由：中文更贴实际工作流（处置在前、结案在尾）；
  代价是「处置结论」与「处置动作」容易混。
- 候选 C：三词统一用「结论」+ 限定语（告警结论／案件结论）。理由：最省字；代价是英文三词的区别在中文里消失。
- 受影响：`By disposition`（`apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:159`）、
  `Verdict & feedback`（`apps/web/src/components/alerts/AlertDetailView.tsx:1295`）、
  `Failed to apply re-disposition`（`apps/web/src/components/alerts/AlertDetailView.tsx:646`）、
  `Resolution`（`apps/web/src/components/cases/CaseWorkspace.tsx:1300`）。

### P-03 研判的四个取值（True Positive / False Positive / Benign / Escalate）

**定版（2026-12-31）：True Positive=真阳性；False Positive=误报；Benign=正常行为；Escalate=升级。**

- 候选 A：真阳性／误报／正常行为／升级。理由：与「误报率」「升级率」同根，指标面板不用再换词；代价是「真阳性」偏统计腔。
- 候选 B：真实威胁／误报／预期行为／上报。理由：分析师白话，与 `Expected activity`=预期活动 呼应；
  代价是与「误报率」不同根（误报 vs 真实威胁），同一页两种语气。
- 候选 C：警报已核实／误报／正常／升级。理由：最短、最像按钮；代价是丢了 true positive 的统计含义。
- 受影响：`True Positive`（`apps/web/src/components/alerts/AlertDetailView.tsx:545`）、
  `False Positive`（`apps/web/src/components/alerts/AlertDetailView.tsx:551`）、
  `Benign`（`apps/web/src/components/alerts/AlertDetailView.tsx:557`）、
  `Escalate`（`apps/web/src/components/alerts/AlertDetailView.tsx:563`）。

### P-04 stale 的用词与量词

**定版（2026-12-31）：规则侧 stale=长期未触发、连接器侧 stale=过期，走 ctx 区分。**

- 现状：官方已有 `stale` = 「过期」（`apps/web/src/lib/i18n/messages/zh.ts:227`），但同一英文在
  「规则长期未触发」与「连接器落后轮询」两个面出现，含义不同。
- 候选 A：一律「过期」。理由：与官方一致，零冲突；代价是规则「过期」读起来像被删除，实际只是没再触发。
- 候选 B：规则侧「长期未触发」、连接器侧「过期」。理由：两个面各自准确；代价是同一英文两个中文，必须走 ctx。
- 候选 C：一律「停滞」。理由：覆盖「没在动」的意思，比「过期」少一层「已作废」暗示；代价是与官方术语不一致，
  需要改官方条目（本轮不许）。
- 受影响：`Review stale`（`apps/web/src/components/detections/RuleTuningView.tsx:29`）、
  `Stale`（`apps/web/src/components/detections/DriftInbox.tsx:160`）、
  `Rule is enabled but has not fired recently. Confirm coverage is still relevant.`（`apps/web/src/components/detections/DriftInbox.tsx:55`）、
  `Staleness measured against each connector's own poll cadence.`（`apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:109`）。

### P-05 connector 健康态五个取值

**定版（2026-12-31）：Healthy=正常；Degraded=降级；Failed=失败；Never synced=从未同步；Disabled=已停用。**

- 现状：仪表盘五态 `Healthy` / `Degraded` / `Failed` / `Never synced` / `Disabled`
  （`apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:27`、`:28`、`:29`、`:30`、`:31`），
  而官方 `mssp.cardConnectorHealth` 用的是「{stale} 过期，{error} 出错」（`apps/web/src/lib/i18n/messages/zh.ts:171`）。
- 候选 A：正常／降级／失败／从未同步／已停用。理由：五态一一对应、互不重叠；代价是与官方「过期／出错」两套词并存。
- 候选 B：对齐官方：过期／出错／异常／未同步／已停用。理由：同屏一致；代价是 `Failed` 与 `Degraded` 的层级被抹平。
- 候选 C：健康／降级／故障／从未同步／已停用。理由：「健康」直接对应 Healthy，比「正常」更像状态；代价是缺「出错」这一层口语。
- 受影响：`Healthy`（`apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:27`）、
  `Degraded`（`apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:28`）、
  `Failed`（`apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:29`）、
  `Never synced`（`apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:30`）。

### P-06 Info 与 Informational

**定版（2026-12-31）：Info=信息；Informational=信息。**

- 现状：官方 `severity.info` 档 = 「信息」（`info`，`apps/web/src/lib/i18n/messages/zh.ts:111`），
  但检测目录里第五档写的是 `Informational`（`apps/web/src/components/detections/DetectionCatalog.tsx:346`），
  告警侧是 `Info`（`apps/web/src/components/alerts/AlertDetailView.tsx:37`）。
- 候选 A：两处都「信息」，英文不动。理由：同一档位统一，读者不用判断这是两档还是一档；代价是两个英文仍不同。
- 候选 B：`Info`=信息，`Informational`=提示。理由：保留英文差别；代价是看起来像两个严重级别。
- 候选 C：两处都「提示」，并另开一卡改英文 `Informational`→`Info`。理由：长期最干净；代价是本卡不许改组件，
  需要另立一张组件改动卡。
- 受影响：`Info`（`apps/web/src/components/alerts/AlertDetailView.tsx:37`）、
  `Informational`（`apps/web/src/components/detections/DetectionCatalog.tsx:346`）。

### P-07 置信度徽标 HIGH / MED / LOW

**定版（2026-12-31）：置信度徽标 HIGH=高、MED=中、LOW=低。**

- 现状：告警列表里是三个全大写缩写，等宽字体、10px、固定宽度的 chip
  （`apps/web/src/components/alerts/AlertsView.tsx:142`、`:143`、`:144`），而详情页用全称 `High Confidence`。
- 候选 A：保留 `HIGH`/`MED`/`LOW` 原文。理由：chip 极窄，中文两字会挤；代价是列表页永远中英混排。
- 候选 B：`高`/`中`/`低`。理由：单字一定能放下，且与「高置信度」对得上；代价是脱离上下文时看不出是置信度。
- 候选 C：`危`/`中`/`低`（按严重级别习惯）。理由：最短且符合中文读者的直觉；代价是与 severity 撞词，含义错位。
- 受影响：`HIGH`（`apps/web/src/components/alerts/AlertsView.tsx:142`）、
  `MED`（`apps/web/src/components/alerts/AlertsView.tsx:143`）、
  `LOW`（`apps/web/src/components/alerts/AlertsView.tsx:144`）。

### P-08 ledger 的叫法

**定版（2026-12-31）：ledger=台账。**

- 候选 A：账本。理由：与 `ledger` 的会计隐喻一致、字数短；代价是安全语境里「账本」像区块链。
- 候选 B：台账。理由：中文运维语境里「台账」就是逐笔记录，读者不需要解释；代价是略偏行政味。
- 候选 C：调查记录。理由：最直白，与 `Investigation` 连读；代价是与普通日志混，丢了「不可改、可回放」的含义。
- 受影响：`Ledger`（`apps/web/src/components/cases/CaseWorkspace.tsx:994`）、
  `Investigation Ledger evidence chain`（`apps/web/src/components/alerts/AlertDetailView.tsx:324`）、
  `Ledger unavailable`（`apps/web/src/components/cases/InvestigationLedger.tsx:306`）。

### P-09 war room 的叫法

**定版（2026-12-31）：war room=作战室。**

- 候选 A：作战室。理由：行业直译、识别度高；代价是偏军事味，对外分享链接时略显夸张。
- 候选 B：协同处置室。理由：准确描述「把人拉进一个频道一起处置」；代价是五个字，且产品里没别处用「处置室」。
- 候选 C：应急会议室。理由：最中性，跨部门读者也懂；代价是丢了「处置」这层动作。
- 受影响：`War room`（`apps/web/src/components/cases/WarRoomPanel.tsx:80`）、
  `No war room yet. Opening one creates a channel, invites the assignees and mirrors the case timeline into it.`（`apps/web/src/components/cases/WarRoomPanel.tsx:117`）。

### P-10 kill-chain 与 attack chain 的撞词

**定版（2026-12-31）：kill-chain=杀伤链；Attack chain=攻击链 不变。**

- 现状：`Attack chain` 已定「攻击链」（§3.3），但 MITRE 语境里 `kill-chain stage/phase` 是另一个概念：
  `apps/web/src/components/detections/DetectionsView.tsx:158`、
  `apps/web/src/components/detections/MitreRuleHeatmap.tsx:108`。
- 候选 A：`kill-chain` = 杀伤链。理由：MITRE 语境的固定译法，与「攻击链」区分；代价是「杀伤链」在大陆读起来偏直译。
- 候选 B：`kill-chain` = 攻击链阶段，`Attack chain` 改「攻击链路」以避让。理由：都落在「攻击」上，读者不迷路；
  代价是要动已定版的 `Attack chain`（需用户同意）。
- 候选 C：`kill-chain` = 攻击阶段，不提「链」。理由：最短、最不容易撞；代价是丢了 MITRE 的框架名。
- 受影响：`kill-chain`（`apps/web/src/components/detections/DetectionsView.tsx:158`）、
  `kill-chain phase`（`apps/web/src/components/detections/MitreRuleHeatmap.tsx:108`）、
  `Attack chain`（`apps/web/src/components/cases/CaseWorkspace.tsx:1024`）。

### P-11 runbook 与 playbook、SOP 挤在一句里

**定版（2026-12-31）：runbook=运行手册；SOP=标准操作流程。**

- 现状：`playbook` = 剧本（官方），但同一句里还有 runbook 与 SOP：
  `No runbook, playbook or SOP in the library matches this alert.`（`apps/web/src/components/alerts/InvestigationRail.tsx:635`）。
- 候选 A：runbook=运行手册、SOP=标准操作流程。理由：三个词三个中文，语义不串；代价是这句会很长。
- 候选 B：runbook=处置预案。理由：响应语境里 runbook 更接近「预案」；代价是「预案」与「剧本」的边界仍要靠读者体会。
- 候选 C：runbook 与 SOP 都保留英文，只把 playbook 译剧本。理由：两个词本来就是行业英文原词，读者更认；
  代价是中英混排进句子。
- 受影响：`No runbook, playbook or SOP in the library matches this alert.`（`apps/web/src/components/alerts/InvestigationRail.tsx:635`）、
  `Response runbooks`（`apps/web/src/components/alerts/InvestigationRail.tsx:626`）。

### P-12 fixtures 的叫法

**定版（2026-12-31）：fixtures=样例事件。**

- 候选 A：夹具。理由：测试语境的标准译法，指「固定输入样本」；代价是安全分析师多数没听过这个词。
- 候选 B：样例事件。理由：直白，且与 `Test against a sample event`（§3.2）同词根；代价是丢了「用于回归验证」这层。
- 候选 C：固定样本。理由：兼顾「固定」与「样本」；代价是四个字，列头略长。
- 受影响：`Rule fixtures`（`apps/web/src/components/detections/RuleFixturesPanel.tsx:92`）、
  `Add a benign fixture before this rule can be enabled.`（`apps/web/src/components/detections/RuleFixturesPanel.tsx:106`）。

### P-13 precision 的译法（recall 已定「召回率」）

**定版（2026-12-31）：precision=精确率。**

- 候选 A：精确率。理由：与召回率成对，ML 标准译法；代价是小白读者易与「准确率」混。
- 候选 B：准确率。理由：最通俗；代价是技术上 accuracy≠precision，严格场景会被挑错。
- 候选 C：查准率。理由：中文信息检索的老译法，与「查全率」成对；代价是与「召回率」不成对，同页两套体系。
- 受影响：`Precision is valid detections over valid detections plus false positives, from your analysts' verdicts.`（`apps/web/src/components/detections/CommunityPrecisionPanel.tsx:95`）、
  `Recall on malicious`（`apps/web/src/components/settings/AutonomyScorecard.tsx:394`）。

### P-14 agreement 的译法（智能体判定与分析师判定的一致程度）

**定版（2026-12-31）：agreement=一致率。**

- 候选 A：一致率。理由：直译且准确，指标面板一眼懂；代价是三个字，图表轴标签略长。
- 候选 B：符合率。理由：比「一致率」更书面，常见于质量指标；代价是与「一致」这个词脱钩。
- 候选 C：契合度。理由：更像产品语言，比「率」柔和（它同时用于非百分比场景）；代价是与「率」的量化感不符。
- 受影响：`Agreement`（`apps/web/src/components/dashboard/operations/AgreementPanel.tsx:100`）、
  `Agreement with analysts`（`apps/web/src/components/dashboard/operations/AgreementPanel.tsx:162`）、
  `An agreement rate that is silently stale is worse than none.`（`apps/web/src/components/dashboard/operations/AgreementPanel.tsx:65`）。

### P-15 sweep 的译法

**定版（2026-12-31）：狩猎侧 sweep=扫描、噪声侧 sweep=清扫，走 ctx 区分。**

- 现状：同一英文用在两个面：回溯狩猎的一次「扫描」，和批量收尾的「清扫」。
- 候选 A：一律「扫描」。理由：一处译法、零歧义成本；代价是 `noise sweep` 读成「噪声扫描」不通。
- 候选 B：狩猎侧「扫描」、噪声侧「清扫」。理由：两个面各自准确；代价是同一英文两个中文，需 ctx 支持。
- 候选 C：狩猎侧「回溯」、噪声侧「批量清理」。理由：都不直译 sweep，按动作命名；代价是与英文 key 对应关系变弱。
- 受影响：`Retro-hunt sweeps`（`apps/web/src/components/settings/RetroHuntSettings.tsx:91`）、
  `To close in bulk, use the noise sweep — it snapshots every row first.`（`apps/web/src/components/alerts/BulkTriageBar.tsx:192`）。

### P-16 Explain 的译法

**定版（2026-12-31）：Explain=解读；Deep Explain=深度解读。**

- 候选 A：解读。理由：与告警叙事、AI 解释的气质相符，且不是「解释一下」的口语感；代价是「解读」偏媒体用语。
- 候选 B：解释。理由：最直白，与 `Why this score` 等问句自然衔接；代价是与「展开/收起」类动词混在一起时偏平。
- 候选 C：深度解读（仅 `Deep Explain`）／解释（按钮）。理由：把 AI 增值能力与普通说明分开；代价是一句英文对应两个中文层级，实现上要两条条目。
- 受影响：`Explain`（`apps/web/src/components/alerts/AlertDetailView.tsx:1165`）、
  `Explain alert`（`apps/web/src/components/alerts/ExplainDrawer.tsx:332`）、
  `Open AI deep explain drawer`（`apps/web/src/components/alerts/InvestigationRail.tsx:350`）。

### P-17 blast radius 的译法

**定版（2026-12-31）：blast radius=影响范围。**

- 候选 A：影响范围。理由：中文读者零门槛；代价是丢了「以某个点为中心向外扩散」的意象。
- 候选 B：波及范围。理由：比「影响范围」更有扩散感，且不夸张；代价是略书面。
- 候选 C：爆炸半径。理由：保留原意象，攻击链语境里行业已有人这么用；代价是字面很吓人，对外演示不合适。
- 受影响：`Actions by blast radius`（`apps/web/src/components/settings/AutonomyScorecard.tsx:259`）、
  `The Attack-Path Investigation Agent reconstructs lateral movement and blast radius from linked alerts and graph entities.`（`apps/web/src/components/cases/CaseWorkspace.tsx:1593`）。

---

## 6. 反例与禁区

下列内容**不翻**。批次接线时把它们包进 `t2()` 就是缺陷：轻则渲染出半截中文，重则把可执行内容翻译坏了。
每条给出真实出现位置，便于接线时对照。

### 6.1 规则标识与语料标题（数据，不是文案）

规则名来自社区语料与规则库，是**标识符**：翻译后与 `Sigma` 原文件、GitHub PR、指标口径都对不上。

- `Suspicious PowerShell Encoded Command`（`apps/web/src/components/detections/DetectionsView.tsx:69`）
- `AWS Root Account Usage`（`apps/web/src/components/detections/DetectionCatalog.tsx:47`）
- `Scheduled Task Created via Schtasks`（`apps/web/src/components/detections/DetectionCatalog.tsx:53`）

判别口径：出现在 `name:`/`rule.name`/列表主键位置的一律不动；只有它出现在**说明句**里才随句子翻译。

### 6.2 MITRE 编号与框架标识

- `T1059`（`apps/web/src/components/detections/DetectionsView.tsx:470`）
- `MITRE ATT&CK`（`apps/web/src/components/detections/CoverageView.tsx:86`）
- `ATT&CK`（`apps/web/src/components/alerts/AlertDetailView.tsx:1262`）

技术编号、战术 ID 一律原样；框架名保留英文（`MITRE 覆盖` 这类句式里的 `MITRE` 不动）。

### 6.3 检测语言与表达式

- `Sigma`（`apps/web/src/components/detections/DetectionsView.tsx:494`）
- `YARA`（`apps/web/src/components/detections/DetectionsView.tsx:495`）
- `KQL`（`apps/web/src/components/detections/DetectionsView.tsx:496`）
- `EQL`（`apps/web/src/components/detections/DetectionsView.tsx:497`）
- `Lucene`（`apps/web/src/components/detections/DetectionsView.tsx:498`）
- `Regex`（`apps/web/src/components/detections/DetectionsView.tsx:499`）
- 正则示例、`lolbin`、`process_creation` 一类字段值（`apps/web/src/components/detections/SimpleRuleBuilder.tsx:115`）

语言名、字段名、正则体是**可执行内容**，翻一个字母规则就废。

### 6.4 OCSF 与事件字段名

- `OCSF 1.3 Detection Findings`（`apps/web/src/components/settings/SecurityLakePanel.tsx:126`）
- `OCSF mapping`（标题可译，右侧映射表内容不可，`apps/web/src/components/alerts/ExplainDrawer.tsx:667`）
- `Hostname, username, IP, domain, asset, or URL`（占位提示可译，但用户输入的实体值本身不可译，
  `apps/web/src/components/alerts/EntityAlertFilter.tsx:77`）

### 6.5 环境变量、CLI 与脚本

- `RETENTION_WORKER_ENABLED`（`apps/web/src/components/settings/RetentionPanel.tsx:188`）
- `RETRO_HUNT_ENABLED`（`apps/web/src/components/settings/RetroHuntSettings.tsx:110`）
- `AISOC_AIRGAP_ALLOWLIST`（`apps/web/src/components/settings/SettingsView.tsx:1852`）
- `aisoc detection validate && aisoc detection publish`（`apps/web/src/components/detections/DetectionCatalog.tsx:389`）
- `python3 scripts/build_marketplace.py`（`apps/web/src/components/detections/CoverageView.tsx:90`）
- `scripts/sync_packaged_detection_rulesets.py --check`（`apps/web/src/components/detections/DetectionsView.tsx:587`）

注意 `&amp;` 是 JSX 里 `&` 的实体写法（`ATT&amp;CK Technique Heatmap`，`apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:431`）：
接线时**解码一次**再交给 `t2`，否则中文屏上会出现 `&amp;`；反过来说，解码后也不要再手动转义。

### 6.6 路径、URL 与云资源标识

- `marketplace/index.json`（`apps/web/src/components/detections/CoverageView.tsx:88`）
- `/models`（`apps/web/src/components/settings/BYOKCard.tsx:743`）、`/scim/v2`（`apps/web/src/components/settings/ScimTokensPanel.tsx:235`）
- `services/agents/config/autonomy_policy.yaml`（`apps/web/src/components/settings/AutonomyPolicy.tsx:177`）
- `arn:aws:iam::…:role/…`（`apps/web/src/components/settings/SecurityLakePanel.tsx:178`）
- `s3://aws-security-data-lake-…/ext/aisoc/`（`apps/web/src/components/settings/SecurityLakePanel.tsx:151`）
- `us-east-1`（`apps/web/src/components/settings/SecurityLakePanel.tsx:160`）、`eu`（`apps/web/src/components/settings/ResidencyPanel.tsx:110`）

### 6.7 颜色值与前端类名

- `#0ea5e9`（`apps/web/src/components/settings/BrandingPanel.tsx:257`）
- 任何 `text-*`/`bg-*` 形式的 Tailwind 类字符串（扫描时会被当成文案抓出来，实际是样式）

### 6.8 厂商与产品名

`CrowdStrike Falcon EDR`（`apps/web/src/components/settings/SettingsView.tsx:195`）、
`Microsoft Sentinel`（`apps/web/src/components/dashboard/DashboardView.tsx:147`）、
`AWS CloudTrail`（`apps/web/src/components/dashboard/DashboardView.tsx:148`）、
`Okta Identity`（`apps/web/src/components/dashboard/DashboardView.tsx:149`）、
`Zscaler — DNS / URL Logs`（`apps/web/src/components/settings/SettingsView.tsx:208`）、
`Amazon Security Lake`（`apps/web/src/components/settings/SecurityLakePanel.tsx:123`）、
`Daybreak Blue`（`apps/web/src/components/settings/BYOKCard.tsx:501`）、
`AiSOC`（全站产品名）。

产品名保留原文；只有句子里描述它们的动词与介词随句子翻译。

### 6.9 演示数据与实体取值

- `FIN-LAPTOP-07`（`apps/web/src/components/alerts/EntityRiskQueue.tsx:59`）、`WIN-DC-01`（`apps/web/src/components/detections/RuleEditor.tsx:98`）
- `DESKTOP-7892`（`apps/web/src/components/dashboard/LiveFeedPanel.tsx:86`）
- `Assigned to Sasha Lin`（`apps/web/src/components/cases/CaseWorkspace.tsx:118`）
- `Suspected lateral movement from finance subnet`（`apps/web/src/components/cases/CaseWorkspace.tsx:88`）

演示数据是**数据**，翻成中文会让演示与截图、后端 mock 不一致。要改就改 mock，不要在文案层改。

### 6.10 单位与符号

`Δ pp`（`apps/web/src/components/detections/RuleEditor.tsx:606`）、`Steady p95`（`apps/web/src/components/settings/ScaleReportPanel.tsx:85`）、
`Avg $/Run`（`apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:520`）、`↵`（`apps/web/src/components/cases/CaseWorkspace.tsx:1210`）、
箭头 `→`、乘号 `×`。

单位与符号原样保留；句子里的量词按中文习惯（`{count} 条告警`、`涉及 {count} 个客户`，`apps/web/src/lib/i18n/messages/zh.ts:207`），
但单位本身不改写（`p95` 不是「95 分位」）。

### 6.11 日志原文与事件载荷

原始事件 JSON、`Payload`/`input`/`output` 字段内容、`Replay hashes`（`apps/web/src/components/cases/InvestigationLedger.tsx:808`）
属于证据原文，任何中文化都会破坏可追溯性。这些位置即使有英文长句也不进 `t2`。

---

## 附：本版覆盖与后续

- 扫描口径：`apps/web/src/components/{settings,detections,cases,alerts,dashboard}` 下 92 个非测试 tsx，
  共取到 1,849 条候选（JSX 文本节点、带标签属性、对象字面量 label/description），去重后按语义归类到 §3 的 6 节。
- 本表 175 行词条里，凡引用官方 `messages/zh.ts` 的，都是官方已定版；其余为行业惯例或直译兜底，逐条标了依据。
- 后续批次发现表里缺的说法：**先补本表，再翻译**。表外临时用词一律视为缺陷，回退重做。
