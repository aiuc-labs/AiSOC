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
3. **数字与日期走 Intl，不进词条。** 时间、日期、时间戳由官方格式化器渲染：
   `formatDate` 走 `Intl.DateTimeFormat`（`apps/web/src/lib/i18n/index.ts:122`，实现在 `:128` 的
   `new Intl.DateTimeFormat(...)`，不可解析的时间戳返回「未知」而不是 epoch），百分比走
   `formatPercent` 的 `Intl.NumberFormat`（`:114`）。组件里那句 `Used to localize timestamps.`
   只是时区字段的提示文案（`apps/web/src/components/settings/SettingsView.tsx:674`），不是证据。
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

### 3.1 settings（776 条）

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

#### 3.1c 批次 B1b：SettingsView 主视图（215 条，2026-12-31）

本批接线 `SettingsView.tsx` 整文件：Shell 导航、Profile、Workspace、Integrations、API keys、Notifications、
Appearance、Deployment & AI、Audit log、About 各面板一次落地（模块级 map 的渲染点按 §1.3 在调用处传
`t2(entry.label)`）。扫描登记 216 条，其中主题选项 `system` 与 §3.1b 的 `system` =「系统」**同形同义**，
按 §4.2 反向要求不另立条目、也不加 ctx，故本批实际新增 215 条；§3.1 标题计数因此从 106 累加到 321
（§3.1b 的 74 条是独立批次计数，不并入首轮基数）。

下表 196 行是本批取词记录：其中 `system` 一行标注了去重理由（对应 §3.1b 条目不重复登记），另有 20 条
沿用既有定版不重复列——`Settings sections`、`Profile`、`Workspace`、`Integrations`、`SCIM provisioning`、
`Notifications`、`Appearance`、`Deployment & AI`、`Audit log`、`Air-gapped deployments`、`Operator allowlist`
见 §3.1 首轮表，`Save changes`、`No connectors yet`、`Copy`、`Dismiss`、`Revoke`、`Loading…`、
`Critical only`、`Medium and above`、`Low and above` 见 §3.6 与 §3.1 首轮表。195 + 20 = 215。

口径要点（与下文各行一一对应）：

- **`Plan` =「套餐」**：订阅语境，不写「计划」以免与计划任务混；`pod` 作部署单元保留原文。
- **状态与节奏两词一分**：提供方健康态 `Live` =「在线」（调用真的走得通），邮件频率 `Real-time` =「实时」（节奏）。
- **状态词沿用 §3.1b**：`Enabled` =「已启用」、`Inactive` =「已停用」；`Unconfigured` 与 `Not configured`
  是两个 key、同译「未配置」。
- **`Name` 两处走 ctx**：API keys 面板的字段标签与表头都是 `t2('Name', undefined, 'object')` =「名称」，
  与人员列的裸 `Name` =「姓名」分层，登记见 §4.1。
- **带内联节点的句子按节点拆条**：`See <a>…</a>.` 的句号是独立文本节点，key 为 `.`、中文取全角「。」；
  该值不含汉字，按值豁免登记在 `check_i18n_full.py`（理由见脚本内注释）。
- **含 `&` 的面板标题**：JSX 里写 `&amp;`，解码后的 key 是 `Deployment & AI`。
- **带 `{placeholder}` 的行是模板串**：占位符逐字保留、数量一致（§1.2.2），语言侧只准在 `values` 里放数据。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Configure your account, the workspace, and the integrations that feed the SOC. Most preferences sync across devices; appearance and per-device notification preferences live on this device only.` | 配置您的账号、工作区，以及为 SOC 提供数据的集成。多数偏好会跨设备同步；外观与按设备区分的通知偏好仅保存在本设备上。 | 直译兜底；「您」按 §1.1.1；per-device=按设备（与「跨设备」成对） | `apps/web/src/components/settings/SettingsView.tsx:460` |
| `Identity and personal display preferences.` | 身份与个人显示偏好。 | 直译兜底；identity=身份、display preference=显示偏好 | `apps/web/src/components/settings/SettingsView.tsx:338` |
| `Tenant, branding, locale.` | 租户、品牌、区域设置。 | tenant=租户（§2）、branding=品牌（§3.1）、locale=区域设置 | `apps/web/src/components/settings/SettingsView.tsx:343` |
| `Connected log sources, EDRs, identity providers.` | 已连接的日志源、EDR、身份提供方。 | EDR 按 §1.2.1 保留；identity provider=身份提供方（与「提供方」列头同源） | `apps/web/src/components/settings/SettingsView.tsx:348` |
| `Autonomy guardrails` | 自主性护栏 | autonomy=自主性（本产品指智能体自主决策的限度）+ guardrail=护栏；不写成「自治」 | `apps/web/src/components/settings/SettingsView.tsx:352` |
| `Per-action confidence thresholds for agent actions.` | 针对智能体各项动作的置信度阈值。 | agent=智能体（§2）、confidence=置信度（§3.2）、threshold=阈值 | `apps/web/src/components/settings/SettingsView.tsx:353` |
| `API keys` | API 密钥 | API 按 §1.2.1 保留；key 在本面是凭据，取「密钥」而不与「键」混 | `apps/web/src/components/settings/SettingsView.tsx:1211` |
| `Programmatic access for pipelines and integrations.` | 面向流水线与集成的程序化访问。 | programmatic=程序化；pipelines 在本面是 CI 流水线，与数据面的「管道」（§3.5）分层 | `apps/web/src/components/settings/SettingsView.tsx:358` |
| `Bearer credentials your identity provider uses to create and deprovision principals.` | 您的身份提供方用来创建和取消预配主体的 Bearer 凭据。 | SCIM 预配（§3.1）+ principal=主体；Bearer 保留原文 | `apps/web/src/components/settings/SettingsView.tsx:364` |
| `Branding` | 品牌 | 官方 settings.branding=「品牌」（tab 标签与官方同词） | `apps/web/src/components/settings/SettingsView.tsx:368` |
| `Product name, colours and support details for this organisation.` | 本组织的产品名称、配色与支持信息。 | 直译兜底；colours=配色、organisation=组织 | `apps/web/src/components/settings/SettingsView.tsx:369` |
| `How long this tenant keeps raw events, alerts and audit history.` | 本租户保留原始事件、告警与审计历史的时长。 | raw events=原始事件（§3.1）、audit=审计（官方 nav.auditLog） | `apps/web/src/components/settings/SettingsView.tsx:374` |
| `Rule packs` | 规则包 | 官方 settings.rulePacks=「规则包」 | `apps/web/src/components/settings/SettingsView.tsx:378` |
| `Detection content you curate and assign to the tenants you manage.` | 由您整理并分配给所管理租户的检测内容。 | curate=整理（不写「策展」）；detection content=检测内容 | `apps/web/src/components/settings/SettingsView.tsx:379` |
| `Delegations` | 委派 | 官方 settings.delegations=「委派」 | `apps/web/src/components/settings/SettingsView.tsx:383` |
| `Standing grants your organisation holds into managed tenants.` | 您的组织对托管租户持有的长期授权。 | standing grant=长期授权；managed tenant=托管租户（§3.1） | `apps/web/src/components/settings/SettingsView.tsx:384` |
| `How and when AiSOC should ping you.` | AiSOC 应以何种方式、在何时提醒您。 | ping 在本句是「提醒」，不把 ping 混进中文；「您」按 §1.1.1 | `apps/web/src/components/settings/SettingsView.tsx:389` |
| `Theme, density, animations.` | 主题、密度、动画。 | 直译兜底；三个面板标题各取一词 | `apps/web/src/components/settings/SettingsView.tsx:394` |
| `Live air-gap policy and LLM provider snapshot for this AiSOC pod.` | 本 AiSOC pod 的实时气隙策略与 LLM 提供方快照。 | air-gap=气隙（§3.1）、snapshot=快照；pod 作为部署单元保留原文 | `apps/web/src/components/settings/SettingsView.tsx:400` |
| `Recent administrative events.` | 最近的管理事件。 | 直译兜底；administrative=管理 | `apps/web/src/components/settings/SettingsView.tsx:405` |
| `About` | 关于 | 直译兜底（导航末项，与「关于 AiSOC」同词） | `apps/web/src/components/settings/SettingsView.tsx:409` |
| `Version, license, links.` | 版本、许可证、链接。 | 直译兜底；license=许可证 | `apps/web/src/components/settings/SettingsView.tsx:410` |
| `Profile updated` | 个人资料已更新 | §1.4 成就句；与官方 `settings.title`=「设置」同屏 | `apps/web/src/components/settings/SettingsView.tsx:592` |
| `Your identity inside this workspace. Used in cases, audit, and assignments.` | 您在本工作区中的身份。用于案件、审计与分派。 | case=案件（§2）、assignment=分派（与「分配角色」区分：这里是「被指派」） | `apps/web/src/components/settings/SettingsView.tsx:606` |
| `Unnamed user` | 未命名用户 | 直译兜底（空显示名的占位） | `apps/web/src/components/settings/SettingsView.tsx:633` |
| `Avatar generated from initials.` | 头像由姓名首字母生成。 | 直译兜底；initials=姓名首字母 | `apps/web/src/components/settings/SettingsView.tsx:637` |
| `Custom avatars` | 自定义头像 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:639` |
| `Planned for v1.1` | 计划于 v1.1 提供 | 版本号保留（§6 单位与标识同族）；planned=计划提供 | `apps/web/src/components/settings/SettingsView.tsx:641` |
| `Display name` | 显示名称 | 直译兜底（与用户列的 `Name`=姓名 分层：这是显示用名称） | `apps/web/src/components/settings/SettingsView.tsx:649` |
| `e.g. Avi Sharma` | 例如：Avi Sharma | 示例人名是数据，不译；`e.g.` 取「例如：」 | `apps/web/src/components/settings/SettingsView.tsx:654` |
| `Used for notifications and login.` | 用于通知与登录。 | 直译兜底；hint 句式与「用于本地化时间戳。」同族 | `apps/web/src/components/settings/SettingsView.tsx:657` |
| `Job title` | 职位 | 直译兜底（job title 在中文界面固定「职位」） | `apps/web/src/components/settings/SettingsView.tsx:666` |
| `e.g. SOC Analyst` | 例如：SOC 分析师 | SOC 按 §1.2.1 保留；analyst=分析师（官方 analyst 口径） | `apps/web/src/components/settings/SettingsView.tsx:671` |
| `Timezone` | 时区 | 行业惯例（IANA 时区选择器标题） | `apps/web/src/components/settings/SettingsView.tsx:674` |
| `Used to localize timestamps.` | 用于本地化时间戳。 | 占位提示（不是代码注释）；localize=本地化、timestamp=时间戳 | `apps/web/src/components/settings/SettingsView.tsx:674` |
| `Profile preferences are persisted to your user account and sync across devices when you sign in.` | 个人资料偏好会持久化到您的用户账号，并在您登录后跨设备同步。 | 直译兜底；persist=持久化、sign in=登录 | `apps/web/src/components/settings/SettingsView.tsx:686` |
| `Tenant identity and locale settings. Available to workspace administrators.` | 租户身份与区域设置。仅工作区管理员可用。 | locale settings=区域设置；administrator=管理员（§3.1b 同词） | `apps/web/src/components/settings/SettingsView.tsx:737` |
| `Could not load workspace details` | 无法加载工作区详情 | §1.4 错误句模板（无法加载X） | `apps/web/src/components/settings/SettingsView.tsx:748` |
| `Workspace name` | 工作区名称 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:755` |
| `Tenant ID` | 租户 ID | tenant=租户；ID 保留原文（§1.2.1 同类） | `apps/web/src/components/settings/SettingsView.tsx:756` |
| `Plan` | 套餐 | 行业惯例（订阅语境 plan=套餐，不译「计划」以免与任务混） | `apps/web/src/components/settings/SettingsView.tsx:757` |
| `Slug` | 短标识 | 行业惯例（slug 是 URL 里的短标识，不直译「蛞蝓」） | `apps/web/src/components/settings/SettingsView.tsx:758` |
| `Default locale` | 默认区域设置 | locale=区域设置（与 tab 说明同词） | `apps/web/src/components/settings/SettingsView.tsx:761` |
| `Members` | 成员 | 直译兜底（§3.1b `{count} 名成员` 同词） | `apps/web/src/components/settings/SettingsView.tsx:767` |
| `{count} active operator in this workspace{total}.` | 本工作区有 {count} 名启用状态的运营方{total}。 | operator=运营方（官方 mssp.subtitle）；active 状态取「启用状态」（§3.1b）；{total} 是「（共 N 名）」片段 | `apps/web/src/components/settings/SettingsView.tsx:772` |
| `{count} active operators in this workspace{total}.` | 本工作区有 {count} 名启用状态的运营方{total}。 | 单复数两个英文 key、一条中文（§3.1b 同口径） | `apps/web/src/components/settings/SettingsView.tsx:773` |
| ` ({total} total)` | （共 {total} 名） | 分句片段，前导空格属于英文原句（§3.1b ` — SSO default` 同例）；量词取「名」 | `apps/web/src/components/settings/SettingsView.tsx:778` |
| `Could not load members` | 无法加载成员 | §1.4 错误句模板 | `apps/web/src/components/settings/SettingsView.tsx:793` |
| `Inactive` | 已停用 | 状态词取「已停用」（§3.1b 口径：disabled/Disabled=已停用） | `apps/web/src/components/settings/SettingsView.tsx:810` |
| `You are the only active admin — promote another admin before changing your own role` | 您是唯一处于启用状态的管理员——请在更改自己的角色之前先提升另一名管理员 | `title` 属性版；措辞与 §3.1b 的完整句同源，破折号「——」 | `apps/web/src/components/settings/SettingsView.tsx:827` |
| `Change {email}'s role` | 更改 {email} 的角色 | 模板串；email 是数据，`'s` 属英文所有格，中文不保留 | `apps/web/src/components/settings/SettingsView.tsx:828` |
| `Test sent to {name}` | 已向 {name} 发送测试 | 模板串；name 是连接器名（数据） | `apps/web/src/components/settings/SettingsView.tsx:901` |
| `{name}: {result} • {latency}ms` | {name}：{result} • 耗时 {latency}ms | 模板串；`•` 与 `ms` 原样（§6.10 符号）；冒号中文用全角；latency 在中文界面取「耗时」 | `apps/web/src/components/settings/SettingsView.tsx:907` |
| `Failed` | 失败 | §5 P-05 定版（Failed=失败） | `apps/web/src/components/settings/SettingsView.tsx:909` |
| `Test request failed` | 测试请求失败 | §1.4 错误句（现象直陈） | `apps/web/src/components/settings/SettingsView.tsx:914` |
| `Connector enabled` | 连接器已启用 | connector=连接器（§2）、状态词「已启用」 | `apps/web/src/components/settings/SettingsView.tsx:936` |
| `Connector disabled` | 连接器已停用 | 同上，「已停用」 | `apps/web/src/components/settings/SettingsView.tsx:936` |
| `Could not update connector` | 无法更新连接器 | §1.4 错误句模板 | `apps/web/src/components/settings/SettingsView.tsx:939` |
| `Manage the connectors that stream telemetry into AiSOC.` | 管理向 AiSOC 传输遥测数据的连接器。 | connector=连接器；telemetry=遥测 | `apps/web/src/components/settings/SettingsView.tsx:948` |
| `+ Add connector` | + 添加连接器 | 按钮；`+` 是图标式前缀，原样保留 | `apps/web/src/components/settings/SettingsView.tsx:954` |
| `Errors` | 错误 | 统计格标签；与 STATUS_LABEL 的 `Error` 同译 | `apps/web/src/components/settings/SettingsView.tsx:962` |
| `Error` | 错误 | 连接器状态枚举（与仪表盘「出错」分层：本表取「错误」作列头） | `apps/web/src/components/settings/SettingsView.tsx:279` |
| `Configuring` | 配置中 | 进行时状态（与 `已启用`/`已停用` 并列的第三态） | `apps/web/src/components/settings/SettingsView.tsx:963` |
| `Could not load integrations` | 无法加载集成 | §1.4 错误句模板 | `apps/web/src/components/settings/SettingsView.tsx:976` |
| `Add your first integration to start streaming events into AiSOC.` | 添加您的第一个集成，开始向 AiSOC 传输事件。 | 空态说明；event=事件（§5 P-01） | `apps/web/src/components/settings/SettingsView.tsx:983` |
| `Add connector` | 添加连接器 | 按钮（无 `+` 的版本是另一个 key） | `apps/web/src/components/settings/SettingsView.tsx:989` |
| `Type:` | 类型： | 行内标签；英文冒号改全角（§1.2.8） | `apps/web/src/components/settings/SettingsView.tsx:1020` |
| `Last sync` | 最近同步 | 「最近+动词」句式（§3.1b `Last login`=最近登录 同族） | `apps/web/src/components/settings/SettingsView.tsx:1025` |
| `{count} events` | {count} 个事件 | 模板串；量词取「个」（事件计数） | `apps/web/src/components/settings/SettingsView.tsx:1034` |
| `Test` | 测试 | 直译兜底（连接器测试按钮） | `apps/web/src/components/settings/SettingsView.tsx:1052` |
| `Could not load API keys.` | 无法加载 API 密钥。 | §1.4 错误句模板 | `apps/web/src/components/settings/SettingsView.tsx:1143` |
| `Give the key a name` | 请为该密钥填写名称 | 校验提示沿用「请」句式（§3.1b `请至少选择一个角色。`） | `apps/web/src/components/settings/SettingsView.tsx:1156` |
| `API key created` | API 密钥已创建 | 成就句；key=密钥 | `apps/web/src/components/settings/SettingsView.tsx:1177` |
| `Could not create the API key` | 无法创建 API 密钥 | §1.4 错误句模板 | `apps/web/src/components/settings/SettingsView.tsx:1180` |
| `Key revoked` | 密钥已撤销 | revoke=撤销（§3.6） | `apps/web/src/components/settings/SettingsView.tsx:1191` |
| `Could not revoke the key` | 无法撤销该密钥 | §1.4 错误句模板 | `apps/web/src/components/settings/SettingsView.tsx:1196` |
| `Copied to clipboard` | 已复制到剪贴板 | 直译兜底；clipboard=剪贴板 | `apps/web/src/components/settings/SettingsView.tsx:1204` |
| `Long-lived tokens used by pipelines, forwarders, and webhooks.` | 供流水线、转发器与 Webhook 使用的长期令牌。 | token=令牌（与 key=密钥 分开：这一句说的是令牌形态）；webhook 保留原文 | `apps/web/src/components/settings/SettingsView.tsx:1212` |
| `Name||object` | 名称 | ctx=object：API 密钥的 `Name` 是「名称」，与用户列的 `Name`=姓名 同形不同义（§4 四判据）；ctx 先专后通，压过裸条目 | `apps/web/src/components/settings/SettingsView.tsx:1217` |
| `e.g. Detection-as-Code pipeline` | 例如：检测即代码流水线 | Detection-as-Code=检测即代码（行业固定说法） | `apps/web/src/components/settings/SettingsView.tsx:1222` |
| `Generating…` | 生成中… | 进行时句式（§1.4 同族） | `apps/web/src/components/settings/SettingsView.tsx:1231` |
| `Generate key` | 生成密钥 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:1231` |
| `Save this key now — it will not be shown again.` | 请立即保存此密钥——它不会再次显示。 | 破折号「——」（§1.2.9）；「请」句式 | `apps/web/src/components/settings/SettingsView.tsx:1245` |
| `Could not load API keys` | 无法加载 API 密钥 | §1.4 错误句模板（EmptyState 标题，无句号是另一个 key） | `apps/web/src/components/settings/SettingsView.tsx:1273` |
| `Loading API keys…` | 正在加载 API 密钥… | §1.4 加载句式 + `…` 原样（§1.2.8） | `apps/web/src/components/settings/SettingsView.tsx:1277` |
| `No API keys yet` | 尚无 API 密钥 | §1.4 空态模板「尚无X」 | `apps/web/src/components/settings/SettingsView.tsx:1280` |
| `Create your first key above to authenticate pipelines.` | 在上方创建您的第一个密钥，用于流水线鉴权。 | authenticate=鉴权（不写「认证」以免与身份认证混） | `apps/web/src/components/settings/SettingsView.tsx:1281` |
| `Prefix` | 前缀 | 直译兜底（密钥前缀列） | `apps/web/src/components/settings/SettingsView.tsx:1289` |
| `Scopes` | 作用域 | 行业惯例（OAuth/API scope 中文固定「作用域」） | `apps/web/src/components/settings/SettingsView.tsx:1290` |
| `Last used` | 最近使用 | 「最近+动词」句式 | `apps/web/src/components/settings/SettingsView.tsx:1292` |
| `Saved on this device` | 已保存在本设备 | 直译兜底；偏好按设备保存 | `apps/web/src/components/settings/SettingsView.tsx:1361` |
| `This browser does not support Web Push` | 此浏览器不支持 Web Push | Web Push 产品/标准名保留（§1.2.1 同类） | `apps/web/src/components/settings/SettingsView.tsx:1377` |
| `Allow notifications in your browser to enable alert push` | 请在浏览器中允许通知以启用告警推送 | 「请」句式；alert push=告警推送 | `apps/web/src/components/settings/SettingsView.tsx:1379` |
| `Service worker registration failed` | Service Worker 注册失败 | Service Worker 是浏览器标准名，保留原文 | `apps/web/src/components/settings/SettingsView.tsx:1381` |
| `Web Push is not configured on the server` | 服务器未配置 Web Push | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:1383` |
| `Alert push enabled on this device` | 已在本设备启用告警推送 | 状态词「已启用」 | `apps/web/src/components/settings/SettingsView.tsx:1384` |
| `Alert push enabled, but preferences could not be saved locally.` | 告警推送已启用，但偏好无法保存在本地。 | §1.1.3「先承认现象、再说明原因」 | `apps/web/src/components/settings/SettingsView.tsx:1385` |
| `Alert push preferences applied to this device` | 告警推送偏好已应用到本设备 | applied=已应用（与「已保存」区分：一个到设备，一个到本地存储） | `apps/web/src/components/settings/SettingsView.tsx:1391` |
| `Alert push preferences applied, but could not be saved locally.` | 告警推送偏好已应用，但无法保存在本地。 | 同上 | `apps/web/src/components/settings/SettingsView.tsx:1392` |
| `Saved locally. Enable Web Push to receive alerts.` | 已保存在本地。请启用 Web Push 以接收告警。 | 两句一段；「请」句式 | `apps/web/src/components/settings/SettingsView.tsx:1395` |
| `Saved locally. No Web Push subscription is active on this device.` | 已保存在本地。本设备上没有活动的 Web Push 订阅。 | subscription=订阅；active=活动中的 | `apps/web/src/components/settings/SettingsView.tsx:1396` |
| `Could not save preferences locally. No Web Push subscription is active on this device.` | 无法将偏好保存在本地。本设备上没有活动的 Web Push 订阅。 | §1.4 错误句 + 原因分句 | `apps/web/src/components/settings/SettingsView.tsx:1398` |
| `Saved locally, but push could not be updated` | 已保存在本地，但推送无法更新 | toast 前置状态（后面接错误原因），不带句号 | `apps/web/src/components/settings/SettingsView.tsx:1402` |
| `Preferences could not be saved locally or applied to push` | 偏好既无法保存在本地，也无法应用到推送 | 同上 | `apps/web/src/components/settings/SettingsView.tsx:1403` |
| `Configure alert delivery to this device, to Slack and to Microsoft Teams.` | 配置向本设备、Slack 与 Microsoft Teams 投递告警的方式。 | Slack / Microsoft Teams 是产品名（§6.8）；delivery=投递 | `apps/web/src/components/settings/SettingsView.tsx:1414` |
| `Desktop notifications` | 桌面通知 | 行业惯例（浏览器通知的标准中文） | `apps/web/src/components/settings/SettingsView.tsx:1418` |
| `Enable alert pages for this device. Agent approvals and on-call notices are separate.` | 为本设备启用告警提醒。智能体审批与值班通知另走独立通道。 | page 在本句是「寻呼提醒」不是「页面」；agent=智能体（§2）、on-call=值班 | `apps/web/src/components/settings/SettingsView.tsx:1419` |
| `Minimum alert risk to notify` | 触发通知的最低告警风险 | 直译兜底；risk=风险（§3.4 `Risk score`=风险评分） | `apps/web/src/components/settings/SettingsView.tsx:1425` |
| `Inclusive: High also notifies Critical; Medium adds Medium; Low includes all four levels.` | 包含式：高危同时通知严重；中危再增加中危；低危包含全部四个级别。 | 严重级别五档（§2）；inclusive=包含式，与「及以上」的级联规则对应 | `apps/web/src/components/settings/SettingsView.tsx:1426` |
| `High and Critical (default)` | 高危与严重（默认） | 严重级别五档（§2）；(default) 保留括号与全角 | `apps/web/src/components/settings/SettingsView.tsx:1438` |
| `Enable / refresh Web Push on this device` | 在本设备启用 / 刷新 Web Push | 斜杠两侧留空格，与原文一致 | `apps/web/src/components/settings/SettingsView.tsx:1448` |
| `Web Push requires browser permission and VAPID configuration. This per-device threshold affects fused alert push only, not the alert inbox, email digests, playbook notifications, or approval requests.` | Web Push 需要浏览器授权与 VAPID 配置。此按设备阈值仅影响融合后的告警推送，不影响告警收件箱、邮件摘要、剧本通知或审批请求。 | VAPID 保留（配置项名）；fused=融合（§3.5 fuse=融合）；playbook=剧本（§2） | `apps/web/src/components/settings/SettingsView.tsx:1452` |
| `Alert sounds` | 告警提示音 | 直译兜底（声音设置项） | `apps/web/src/components/settings/SettingsView.tsx:1459` |
| `Play a short tone when a critical alert arrives.` | 收到严重告警时播放简短提示音。 | critical=严重（§2 五档） | `apps/web/src/components/settings/SettingsView.tsx:1460` |
| `Auto-open Copilot for high-severity alerts` | 高危告警时自动打开 AI 助手 | Copilot=AI 助手（§2 定版）；high-severity=高危 | `apps/web/src/components/settings/SettingsView.tsx:1465` |
| `Surfaces an investigation suggestion as soon as a critical alert lands.` | 严重告警一到达即呈现调查建议。 | surface（动词）=呈现；investigation=调查（官方 nav.investigationQueue=调查队列） | `apps/web/src/components/settings/SettingsView.tsx:1466` |
| `Email digest frequency` | 邮件摘要频率 | digest=摘要；frequency=频率 | `apps/web/src/components/settings/SettingsView.tsx:1473` |
| `Roll-up email summarizing alerts and case activity.` | 汇总告警与案件活动的汇总邮件。 | roll-up=汇总；case activity=案件活动 | `apps/web/src/components/settings/SettingsView.tsx:1474` |
| `Real-time` | 实时 | 直译兜底（邮件频率选项） | `apps/web/src/components/settings/SettingsView.tsx:1486` |
| `Hourly` | 每小时 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:1487` |
| `Daily` | 每天 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:1488` |
| `Off` | 关闭 | 与官方 common.close=关闭 同词（此处是「关闭该功能」） | `apps/web/src/components/settings/SettingsView.tsx:1489` |
| `Default time range` | 默认时间范围 | 直译兜底；time range=时间范围 | `apps/web/src/components/settings/SettingsView.tsx:1496` |
| `Used by Hunt, Dashboard, and Cases when you first arrive.` | 首次进入威胁狩猎、仪表板与案件时采用的默认范围。 | 官方 nav.hunt=威胁狩猎、dashboard=仪表板（§2）、case=案件（§2）；三个导航名保留官方叫法 | `apps/web/src/components/settings/SettingsView.tsx:1497` |
| `Last 15 minutes` | 最近 15 分钟 | 时间范围选项；数字与拉丁字母之间留空格（§1.2.6） | `apps/web/src/components/settings/SettingsView.tsx:1509` |
| `Last hour` | 最近 1 小时 | 同上；英文没有数字，中文补「1」以读通 | `apps/web/src/components/settings/SettingsView.tsx:1510` |
| `Last 24 hours` | 最近 24 小时 | 同上 | `apps/web/src/components/settings/SettingsView.tsx:1511` |
| `Last 7 days` | 最近 7 天 | 同上 | `apps/web/src/components/settings/SettingsView.tsx:1512` |
| `Tune how AiSOC looks and animates on this device.` | 调整 AiSOC 在本设备上的外观与动画。 | 直译兜底；animate（动词）=动画表现 | `apps/web/src/components/settings/SettingsView.tsx:1555` |
| `Theme` | 主题 | 直译兜底（外观面板的小标题） | `apps/web/src/components/settings/SettingsView.tsx:1560` |
| `Pick the palette this browser uses. Synced to your user profile.` | 选择此浏览器使用的配色。会同步到您的用户资料。 | palette=配色（与 branding 的 colours 同源） | `apps/web/src/components/settings/SettingsView.tsx:1562` |
| `system` | 系统 | 主题选项；与用户列角色徽标 `system`=系统 同形同义，不加 ctx（§4.4 反向要求） | `apps/web/src/components/settings/SettingsView.tsx:120` |
| `dark` | 深色 | 主题选项；两字（与「浅色」成对） | `apps/web/src/components/settings/SettingsView.tsx:120` |
| `light` | 浅色 | 主题选项 | `apps/web/src/components/settings/SettingsView.tsx:120` |
| `Match OS preference` | 跟随操作系统偏好 | 直译兜底（system 主题的说明） | `apps/web/src/components/settings/SettingsView.tsx:1585` |
| `Operations-room dark` | 运营指挥室深色 | operations room=SOC 指挥室；theme 名保留「深色」 | `apps/web/src/components/settings/SettingsView.tsx:1587` |
| `High-contrast light` | 高对比度浅色 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:1588` |
| `Density` | 密度 | 行业惯例（表格密度设置） | `apps/web/src/components/settings/SettingsView.tsx:1598` |
| `comfortable` | 舒适 | 密度选项（与 `compact` 成对）；两字 | `apps/web/src/components/settings/SettingsView.tsx:121` |
| `compact` | 紧凑 | 密度选项 | `apps/web/src/components/settings/SettingsView.tsx:121` |
| `Default — relaxed spacing` | 默认——宽松间距 | 破折号「——」（§1.2.9）；spacing=间距 | `apps/web/src/components/settings/SettingsView.tsx:1619` |
| `Tighter rows for high-density workloads` | 高密度工作负载下更紧凑的行距 | 直译兜底；row（表格行）=行距 | `apps/web/src/components/settings/SettingsView.tsx:1620` |
| `Reduce motion` | 减少动态效果 | 行业惯例（无障碍选项的标准中文，不写「动画」以免与 animations 混） | `apps/web/src/components/settings/SettingsView.tsx:1630` |
| `Disable non-essential animations. Recommended if you have motion sensitivity.` | 关闭非必要的动画。如您对动效敏感，建议开启。 | §1.1.3 先现象后原因；motion sensitivity=动效敏感 | `apps/web/src/components/settings/SettingsView.tsx:1631` |
| `Air-gap policy, LLM provider snapshot, and per-tenant BYOK overrides for this AiSOC pod.` | 本 AiSOC pod 的气隙策略、LLM 提供方快照与按租户的 BYOK 覆盖。 | air-gap=气隙（§3.1）、BYOK 按 §3.1 保留原文、override=覆盖 | `apps/web/src/components/settings/SettingsView.tsx:1710` |
| `Could not load deployment status` | 无法加载部署状态 | §1.4 错误句模板 | `apps/web/src/components/settings/SettingsView.tsx:1722` |
| `The air-gap policy and provider snapshot above are sampled live from this pod and mirror the egress gate exactly. To change them cluster-wide, update environment variables and redeploy. See` | 上方的气隙策略与提供方快照来自本 pod 的实时采样，与出站网关完全一致。如需在集群范围修改，请更新环境变量并重新部署。请参阅 | egress gate=出站网关；cluster-wide=集群范围；末尾「See」与链接同一句，故不带句号 | `apps/web/src/components/settings/SettingsView.tsx:1745` |
| `.` | 。 | 链接后的句号单独成节点；中文用全角句号，该值不含汉字，须在 check_i18n_full.py 的按值豁免里登记 | `apps/web/src/components/settings/SettingsView.tsx:1755` |
| `Air-gap policy` | 气隙策略 | air-gap=气隙（§3.1）；policy 单独出现取「策略」（§2） | `apps/web/src/components/settings/SettingsView.tsx:1769` |
| `Enforced by the egress gate before any outbound HTTP request.` | 在任何对外 HTTP 请求之前由出站网关强制执行。 | enforce=强制执行（§3.1）、egress=出站 | `apps/web/src/components/settings/SettingsView.tsx:1775` |
| `Enabled` | 已启用 | 状态词（与 `Disabled`=已停用 成对，§3.1b 口径） | `apps/web/src/components/settings/SettingsView.tsx:1780` |
| `Policy` | 策略 | §2 已定：policy 单独出现取「策略」 | `apps/web/src/components/settings/SettingsView.tsx:1785` |
| `— none configured —` | —— 未配置 —— | 破折号：英文单破折号成对出现时中文写「——」（§1.2.9） | `apps/web/src/components/settings/SettingsView.tsx:1799` |
| `Always-allowed private suffixes` | 始终允许的私有后缀 | private suffix=私有后缀（气隙白名单里的域名后缀）；allow 取「允许」与 allowlist 同族 | `apps/web/src/components/settings/SettingsView.tsx:1802` |
| `LLM provider` | LLM 提供方 | LLM 按 §1.2.1 保留；provider=提供方（§3.1b） | `apps/web/src/components/settings/SettingsView.tsx:1842` |
| `Where Explain, triage, and other AI features will call out to.` | 解读、研判及其他 AI 功能将调用的目标位置。 | Explain=解读（§5 P-16）、triage=研判（§2 词根） | `apps/web/src/components/settings/SettingsView.tsx:1848` |
| `Local` | 本地 | 部署形态（与 `Cloud`=云端 成对） | `apps/web/src/components/settings/SettingsView.tsx:1853` |
| `Unconfigured` | 未配置 | 状态（与 `Not configured`=未配置 同译、两个英文 key） | `apps/web/src/components/settings/SettingsView.tsx:1855` |
| `Cloud` | 云端 | 部署形态 | `apps/web/src/components/settings/SettingsView.tsx:1857` |
| `Fallback path` | 回退路径 | fallback=回退（不写「降级」，与 `Degraded`=降级 分开） | `apps/web/src/components/settings/SettingsView.tsx:1860` |
| `Degraded` | 降级 | §5 P-05 定版（Degraded=降级） | `apps/web/src/components/settings/SettingsView.tsx:1862` |
| `Live` | 在线 | 提供方健康态：指调用真的走得通；取「在线」而非「实时」（实时是时间副词） | `apps/web/src/components/settings/SettingsView.tsx:1864` |
| `Air-gap policy is blocking this LLM host.` | 气隙策略正在阻止此 LLM 主机。 | block=阻止；host=主机 | `apps/web/src/components/settings/SettingsView.tsx:1875` |
| `is not in the operator allowlist. Live AI calls will refuse and Explain will fall back to the deterministic OCSF/MITRE summary. Add the host to` | 不在运营方允许列表中。实时 AI 调用会被拒绝，解读将回退到确定性的 OCSF/MITRE 摘要。请将该主机添加到 | 句中夹两个 <code>：本段是主机名之后、环境变量之前的片段，故以「不在」起句；OCSF/MITRE 保留（§1.2.1） | `apps/web/src/components/settings/SettingsView.tsx:1880` |
| `or switch to a private LLM endpoint.` | 或改用私有 LLM 端点。 | 环境变量之后的片段；endpoint=端点 | `apps/web/src/components/settings/SettingsView.tsx:1883` |
| `Falling back to deterministic summaries.` | 正在回退到确定性摘要。 | 进行时句式（§1.4 同族） | `apps/web/src/components/settings/SettingsView.tsx:1892` |
| `The provider is configured but recent calls are failing.` | 提供方已配置，但最近的调用正在失败。 | §1.1.3 先现象后原因 | `apps/web/src/components/settings/SettingsView.tsx:1904` |
| `Recent calls` | 最近的调用 | 直译兜底（键值行标签） | `apps/web/src/components/settings/SettingsView.tsx:1917` |
| `Model` | 模型 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:1921` |
| `Base URL` | 基础 URL | URL 按 §1.2.1 保留；base=基础 | `apps/web/src/components/settings/SettingsView.tsx:1928` |
| `Host` | 主机 | 行业惯例 | `apps/web/src/components/settings/SettingsView.tsx:1937` |
| `API key` | API 密钥 | 与 tab `API keys`=API 密钥 同词 | `apps/web/src/components/settings/SettingsView.tsx:1944` |
| `Set` | 已设置 | 凭据状态（与 `Not set`=未设置 成对） | `apps/web/src/components/settings/SettingsView.tsx:1958` |
| `Not set` | 未设置 | 凭据状态 | `apps/web/src/components/settings/SettingsView.tsx:1958` |
| `Air-gap compliant` | 符合气隙要求 | compliant=符合要求 | `apps/web/src/components/settings/SettingsView.tsx:1961` |
| `N/A — air-gap off` | 不适用——气隙未启用 | N/A=不适用；破折号「——」 | `apps/web/src/components/settings/SettingsView.tsx:1976` |
| `Yes` | 是 | 布尔值展示（中文取单字） | `apps/web/src/components/settings/SettingsView.tsx:1978` |
| `No` | 否 | 布尔值展示 | `apps/web/src/components/settings/SettingsView.tsx:1979` |
| `Custom endpoint` | 自定义端点 | 厂商清单里唯一可译的一条（其余是产品名，§6.8） | `apps/web/src/components/settings/SettingsView.tsx:1675` |
| `Not configured` | 未配置 | 提供方取值 none 的展示（与 `Unconfigured` 同译） | `apps/web/src/components/settings/SettingsView.tsx:1676` |
| `Recent administrative events. Full searchable audit history is available via the API.` | 最近的管理事件。完整的可检索审计历史可通过 API 获取。 | searchable=可检索；API 保留（§1.2.1） | `apps/web/src/components/settings/SettingsView.tsx:2009` |
| `Administrative events are recorded in the searchable audit log.` | 管理事件记录在可检索的审计日志中。 | audit log=审计日志（§3.1） | `apps/web/src/components/settings/SettingsView.tsx:2015` |
| `Open the audit log` | 打开审计日志 | `Open` 的动作义取「打开」（§4.1 同口径） | `apps/web/src/components/settings/SettingsView.tsx:2021` |
| `About AiSOC` | 关于 AiSOC | 产品名保留（§6.8） | `apps/web/src/components/settings/SettingsView.tsx:2069` |
| `Open-source SOC platform — community-built, AGPL-3.0 licensed.` | 开源 SOC 平台——社区共建，AGPL-3.0 许可。 | 破折号「——」；许可证标识保留原文 | `apps/web/src/components/settings/SettingsView.tsx:2070` |
| `Version` | 版本 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:2074` |
| `Unknown` | 未知 | 官方 common.unknown=未知（组件用的是裸词，故在此登记） | `apps/web/src/components/settings/SettingsView.tsx:2079` |
| `Build` | 构建 | 直译兜底（构建来源一行） | `apps/web/src/components/settings/SettingsView.tsx:2083` |
| `Self-hosted • Docker Compose` | 自托管 • Docker Compose | Docker Compose 是产品名（§6.8）；`•` 原样 | `apps/web/src/components/settings/SettingsView.tsx:2083` |
| `License` | 许可证 | 直译兜底 | `apps/web/src/components/settings/SettingsView.tsx:2084` |
| `Source` | 来源 | 两处语义面：`SettingsView.tsx:2085` 是版本／构建／许可证一行的仓库链接（「来源」读得通），`ExecutableGapPanel.tsx:75` 是规则来源列（单元格 `splunk-imports`／`endpoint`，「源码」读不通）。§4.2 判据 2（存在通用译法＝「来源」）成立、判据 4 也要求通用条目先于 ctx，故不开 ctx、只把通用条目值由「源码」修订为「来源」；与 §3.2b 已定版的小写 `source`＝来源同词 | `apps/web/src/components/settings/SettingsView.tsx:2085`、`apps/web/src/components/detections/ExecutableGapPanel.tsx:75` |
| `AiSOC is community-driven. Issues, ideas, and PRs welcome on GitHub. See the` | AiSOC 由社区驱动。欢迎在 GitHub 上提交问题、想法与 PR。请参阅 | 链接前的片段（末尾「See the」与链接同一句，不带句号）；PR 保留缩写 | `apps/web/src/components/settings/SettingsView.tsx:2090` |
| `contributing guide` | 贡献指南 | 链接文字；CONTRIBUTING.md 的中文叫法 | `apps/web/src/components/settings/SettingsView.tsx:2098` |
| `to get started.` | 开始使用。 | 链接后的片段；中文把「to get started」写成「开始使用」 | `apps/web/src/components/settings/SettingsView.tsx:2100` |
| `Changelog →` | 更新日志 → | 箭头 `→` 原样（§6.10） | `apps/web/src/components/settings/SettingsView.tsx:2117` |
| `Report a vulnerability →` | 报告漏洞 → | 箭头 `→` 原样 | `apps/web/src/components/settings/SettingsView.tsx:2125` |

#### 3.1d 批次 B1c：settings 八个面板（234 条，2026-12-31）

本批整文件接线 `RBACView.tsx`、`MfaView.tsx`、`BrandingPanel.tsx`、`RetentionPanel.tsx`、
`ResidencyPanel.tsx`、`RulePacksPanel.tsx`、`DelegationsPanel.tsx`、`ScimTokensPanel.tsx` 八个文件，
登记 234 条：RBAC 39、MFA 36、品牌 34、保留期 21、数据驻留 21、规则包 29、委派 23、SCIM 31。
扫描到的 235 条里，`Audit log` 与 §3.1 首轮表已登记的条目同形同义（B1b 已从 SettingsView 录入），
本批只补来源、不重复登记，故实际新增 234 条；§3.1 标题计数因此从 321 累加到 555。

口径要点（与下文各行一一对应）：

- **`seed` =「预置」**：本批新增口径（标准目录预置角色与权限），与 §3.1 `SCIM provisioning`=「SCIM 预配」同族，
  不用「初始化」（会与部署初始化混）。
- **`purge worker` =「清除工作进程」**：retention 面板的执行体，`worker` 不译「工人」；`dry-run` =「试运行」。
- **`white-labelled` =「白标」**：行业惯例（branding 语境固定说法）。`Logo`=「徽标」、`Favicon`=「网站图标」。
- **`credential` =「凭据」、`secret` =「密钥」**：SCIM 面板两者同屏，与 `token`=「令牌」（§3.1c）、`key`=「密钥」分层。
- **`Never` 走 ctx**：`Never||expiry`=「永不过期」（委派过期列）、`Never||usage`=「从未」（凭据最近使用列），
  登记见 §4.1；裸 `Never` 不登记。
- **`Name` 四处走 ctx=object**：规则包与 SCIM 凭据的名称标签、表头都是 `t2('Name', undefined, 'object')`
  =「名称」，与人员列裸 `Name`=「姓名」分层，登记见 §4.1。
- **运行时拼装的模板进词表、值侧只放数据**：`{label} (days)`、`{label} retention in days`、
  `{field} must be a six-digit hex value such as #1d4ed8` 按 §1.3 在调用处传 `values`；
  `{label}` 的值来自 `t2(field.label)`（字段名本身也是词条），与 §3.1c 的 `{total}` 片段同一做法。
- **模块级 map 的渲染点译值**：`FIELDS`（RetentionPanel）与 `GRACE_CHOICES`（ScimTokensPanel）在渲染处
  调 `t2(field.label)` / `t2(choice.label)`，`source:` 指向字面量。
- **被 `<strong>` / `<code>` 断开的句子按节点拆条**：保留期面板三态各拆成片段，
  `RETENTION_WORKER_ENABLED` 之后的句号复用 B1b 已登记的 `.` 条目（值豁免已定版，本批不新增豁免）。
- **`Active` 复用「已启用」**：SCIM 凭据状态列与 B1a 的账号状态同形同义，按 §4.2.4 不加 ctx。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Edit` | 编辑 | §3.6 通用动词 | `apps/web/src/components/settings/RBACView.tsx:70` |
| `Users holding this role in this workspace` | 本工作区中持有此角色的用户 | 直译兜底（`title` 属性） | `apps/web/src/components/settings/RBACView.tsx:82` |
| `{count} user` / `{count} users` | {count} 名用户 | 单复数两个英文 key、一条中文（§3.1b 口径）；人员量词取「名」 | `apps/web/src/components/settings/RBACView.tsx:84`、`:85` |
| `New SSO sign-ins are provisioned with this role` | 新的 SSO 登录会按此角色预配 | SSO 按 §1.2.1 保留；预配见 §3.1 `SCIM provisioning` | `apps/web/src/components/settings/RBACView.tsx:88` |
| `SSO default · protected` | SSO 默认 · 受保护 | §3.1b `SSO default`=SSO 默认；`·` 原样（§6.10） | `apps/web/src/components/settings/RBACView.tsx:89` |
| `protected · non-deletable` | 受保护 · 不可删除 | 同上；non-deletable=不可删除 | `apps/web/src/components/settings/RBACView.tsx:94` |
| `No permissions assigned` | 未分配权限 | 直译兜底（空态） | `apps/web/src/components/settings/RBACView.tsx:105` |
| `Name is required` | 必须填写名称 | §3.1b `A reason is required.`=必须填写原因。同句式 | `apps/web/src/components/settings/RBACView.tsx:152` |
| `Role {role} updated — effective immediately for its {count} member(s).` | 角色 {role} 已更新——对其 {count} 名成员立即生效。 | 破折号「——」（§1.2.9）；`member(s)` 英文带括号复数，中文不分单复数 | `apps/web/src/components/settings/RBACView.tsx:166` |
| `Role {name} created.` | 角色 {name} 已创建。 | 成就句（对照 §3.1c `API key created`） | `apps/web/src/components/settings/RBACView.tsx:178` |
| `Save failed` | 无法保存 | §1.4 错误句（无法+动词） | `apps/web/src/components/settings/RBACView.tsx:182` |
| `Edit Role — {name}` | 编辑角色——{name} | 破折号「——」 | `apps/web/src/components/settings/RBACView.tsx:193` |
| `Create Role` | 新建角色 | 对照 §3.3 `New Case`=新建案件 | `apps/web/src/components/settings/RBACView.tsx:193` |
| `Name (machine id, immutable)` | 名称（机器标识，不可更改） | machine id=机器标识；immutable=不可更改 | `apps/web/src/components/settings/RBACView.tsx:200` |
| `e.g. threat-hunter` | 例如：threat-hunter | §3.1c `e.g.` 句式；slug 是数据不译（§6.9） | `apps/web/src/components/settings/RBACView.tsx:206` |
| `The machine name reaches tokens, audit records and URLs — it cannot be renamed. Edit the display label instead.` | 机器名会进入令牌、审计记录与 URL——它无法重命名。请改为编辑显示标签。 | token=令牌、audit records=审计记录；破折号 | `apps/web/src/components/settings/RBACView.tsx:210` |
| `Lowercase slug: letters, digits and dashes (e.g. threat-hunter). Reserved names (admin, viewer, infosec…) are refused.` | 小写短标识：字母、数字与连字符（例如 threat-hunter）。保留名称（admin、viewer、infosec…）会被拒绝。 | slug=短标识（§3.1c）；`…` 原样（§1.2.8）；保留角色名是标识（§6.1）不译 | `apps/web/src/components/settings/RBACView.tsx:213` |
| `Display label` | 显示标签 | 与 §3.1c `Display name`=显示名称 分层：label 是自定义标签 | `apps/web/src/components/settings/RBACView.tsx:219` |
| `e.g. Threat Hunter` | 例如：Threat Hunter | 示例人名是数据（§6.9） | `apps/web/src/components/settings/RBACView.tsx:224` |
| `Description` | 描述 | 直译兜底 | `apps/web/src/components/settings/RBACView.tsx:228` |
| `Optional description` | 可选描述 | `Optional`=可选（§3.6） | `apps/web/src/components/settings/RBACView.tsx:233` |
| `Permissions ({count} selected)` | 权限（已选 {count} 项） | 占位符逐字（§1.2.2）；量词取「项」 | `apps/web/src/components/settings/RBACView.tsx:238` |
| `Create role` | 新建角色 | 与 `Create Role` 是两个 key、同一中文（按钮与标题同词） | `apps/web/src/components/settings/RBACView.tsx:273` |
| `Catalog seeded: {roles} roles, {permissions} permissions, {memberships} memberships.` | 目录已预置：{roles} 个角色、{permissions} 项权限、{memberships} 条成员关系。 | seed=预置（本节要点）；catalog=目录（§3.2 `Detection Catalog` 同词） | `apps/web/src/components/settings/RBACView.tsx:358` |
| `Seeding failed: {detail}` | 预置失败：{detail} | 同上；detail 是服务端消息（数据） | `apps/web/src/components/settings/RBACView.tsx:366` |
| `Delete role "{name}"? This cannot be undone.` | 删除角色“{name}”？此操作无法撤销。 | 引号用全角 “”（§1.2.7）；confirm 文案 | `apps/web/src/components/settings/RBACView.tsx:373` |
| `Role {name} deleted.` | 角色 {name} 已删除。 | 成就句 | `apps/web/src/components/settings/RBACView.tsx:376` |
| `Delete failed` | 无法删除 | §1.4 错误句 | `apps/web/src/components/settings/RBACView.tsx:380` |
| `Roles & Permissions` | 角色与权限 | 官方 `nav.rolesPermissions` | `apps/web/src/components/settings/RBACView.tsx:388` |
| `Manage access control for your organization.` | 管理您所在组织的访问控制。 | access control=访问控制；「您」按 §1.1.1 | `apps/web/src/components/settings/RBACView.tsx:389` |
| `+ New Role` | + 新建角色 | `+` 图标式前缀原样（§3.1c `+ Add connector` 同例） | `apps/web/src/components/settings/RBACView.tsx:396`、`:451` |
| `Roles unavailable` | 角色不可用 | FailureBanner 标题；unavailable=不可用 | `apps/web/src/components/settings/RBACView.tsx:407` |
| `The role list could not be loaded.` | 无法加载角色列表。 | §1.4 错误句模板 | `apps/web/src/components/settings/RBACView.tsx:412` |
| `Treat this as unknown rather than as a tenant with no roles defined.` | 请将其视为未知状态，而不要当成没有定义任何角色的租户。 | §1.4 点名条目：保留「不能当成空的」语义，不写「空」 | `apps/web/src/components/settings/RBACView.tsx:414` |
| `No roles defined yet` | 尚未定义角色 | §1.4 空态模板「尚未X」 | `apps/web/src/components/settings/RBACView.tsx:431` |
| `Seed the standard catalog (viewer, infosec, admin) with its permissions, or create a custom role. Seeding is idempotent and backfills existing members' memberships so nobody loses access.` | 预置标准目录（viewer、infosec、admin）及其权限，或创建自定义角色。预置是幂等的，并会为现有成员补齐成员关系，因此没有人会失去访问权。 | idempotent=幂等、backfill=补齐；角色标识保留英文（§6.1） | `apps/web/src/components/settings/RBACView.tsx:432` |
| `Seeding…` | 预置中… | 进行时句式（§1.4） | `apps/web/src/components/settings/RBACView.tsx:444` |
| `Seed roles` | 预置角色 | 同上 | `apps/web/src/components/settings/RBACView.tsx:444` |
| `Could not read your MFA status.` | 无法读取您的 MFA 状态。 | §1.4 错误句；MFA 按 §1.2.1 保留 | `apps/web/src/components/settings/MfaView.tsx:52` |
| `Could not start enrolment.` | 无法开始注册。 | enrolment=注册（MFA 语境，与「预配」分层） | `apps/web/src/components/settings/MfaView.tsx:66` |
| `That code is not valid. Check that your phone’s clock is correct.` | 该代码无效。请检查您手机的时间是否准确。 | §1.1.3 先现象后原因 | `apps/web/src/components/settings/MfaView.tsx:83` |
| `That code is not valid, so the factor was not removed.` | 该代码无效，因此未移除该因素。 | factor=因素（第二因素） | `apps/web/src/components/settings/MfaView.tsx:99` |
| `That security key could not be registered.` | 无法注册该安全密钥。 | security key=安全密钥（§3.1） | `apps/web/src/components/settings/MfaView.tsx:121` |
| `Changing the tenant policy needs the settings:write permission.` | 更改租户策略需要 settings:write 权限。 | 权限名是标识（§6）不译 | `apps/web/src/components/settings/MfaView.tsx:136` |
| `Could not change the tenant policy.` | 无法更改租户策略。 | §1.4 错误句 | `apps/web/src/components/settings/MfaView.tsx:137` |
| `Two-factor authentication` | 双因素认证 | 官方 `nav.twoFactor` | `apps/web/src/components/settings/MfaView.tsx:152` |
| `A time-based code from an authenticator app, in addition to your password.` | 除密码之外，还需输入身份验证器应用生成的基于时间的代码。 | authenticator app=身份验证器应用 | `apps/web/src/components/settings/MfaView.tsx:154` |
| `Checking…` | 正在检查… | §1.4 加载句式 | `apps/web/src/components/settings/MfaView.tsx:163`、`:281` |
| `Enrolled. {count} recovery code left.` / `Enrolled. {count} recovery codes left.` | 已注册。剩余 {count} 个恢复代码。 | 单复数两个 key、一条中文；recovery code=恢复代码 | `apps/web/src/components/settings/MfaView.tsx:169`、`:172` |
| `Not enrolled.` | 未注册。 | 与上条成对 | `apps/web/src/components/settings/MfaView.tsx:175` |
| ` Your organisation requires it.`（含前导空格） | ` 您的组织要求使用双因素认证。` | 前导空格属于英文原句（§3.1b ` — SSO default` 同例） | `apps/web/src/components/settings/MfaView.tsx:176` |
| `Set up` | 开始设置 | 直译兜底（开始 MFA 注册） | `apps/web/src/components/settings/MfaView.tsx:186` |
| `Add this key to your authenticator app, then enter the code it shows.` | 请将此密钥添加到您的身份验证器应用，然后输入它显示的代码。 | 「请」句式 | `apps/web/src/components/settings/MfaView.tsx:193` |
| `Open in your authenticator app` | 在身份验证器应用中打开 | `Open` 的动作义取「打开」（§4.1 同口径） | `apps/web/src/components/settings/MfaView.tsx:202` |
| `Confirm` | 确认 | §3.6 | `apps/web/src/components/settings/MfaView.tsx:217` |
| `Save these recovery codes. They are shown once and each works once.` | 请保存这些恢复代码。它们只显示一次，且每个只能使用一次。 | 直译兜底 | `apps/web/src/components/settings/MfaView.tsx:225` |
| `Removing your factor needs a current code, so a stolen session cannot strip the thing protecting it.` | 移除您的因素需要提供当前代码，因此即使会话被盗，也无法剥离正在保护它的东西。 | §1.1.3 先现象后原因 | `apps/web/src/components/settings/MfaView.tsx:238` |
| `Code or recovery code` | 代码或恢复代码 | 占位提示 | `apps/web/src/components/settings/MfaView.tsx:246` |
| `Remove` | 移除 | §3.6（与 `Delete`=删除 分开） | `apps/web/src/components/settings/MfaView.tsx:256`、`BrandingPanel.tsx:351` |
| `Security key or passkey` | 安全密钥或通行密钥 | §3.1 | `apps/web/src/components/settings/MfaView.tsx:273` |
| `A hardware key, or the fingerprint or face unlock built into this device. It counts as your second factor on its own, so you do not also need an authenticator app.` | 硬件密钥，或本设备内置的指纹、面容解锁。它本身即可作为您的第二因素，因此您无需再使用身份验证器应用。 | hardware key=硬件密钥；second factor=第二因素 | `apps/web/src/components/settings/MfaView.tsx:275` |
| `Add a security key` | 添加安全密钥 | `Add`=添加（§3.6） | `apps/web/src/components/settings/MfaView.tsx:290` |
| `This browser does not support security keys.` | 此浏览器不支持安全密钥。 | 对照 §3.1c `This browser does not support Web Push` 句式 | `apps/web/src/components/settings/MfaView.tsx:294` |
| `One or more registered.` | 已注册一个或多个。 | 直译兜底（状态说明） | `apps/web/src/components/settings/MfaView.tsx:296` |
| `None registered.` | 未注册任何密钥。 | 同上 | `apps/web/src/components/settings/MfaView.tsx:297` |
| `Require it across this tenant` | 在整个租户内强制要求 | require=强制要求（与 `Enforce`=强制执行 分层） | `apps/web/src/components/settings/MfaView.tsx:305` |
| `Everyone signs in with a second factor. Members who have not enrolled are asked to set one up at their next sign-in rather than being locked out.` | 所有人都需使用第二因素登录。尚未注册的成员会在下次登录时被要求完成注册，而不是被锁在门外。 | sign in=登录；locked out=锁在门外 | `apps/web/src/components/settings/MfaView.tsx:307` |
| `Stop requiring` / `Require for everyone` | 停止强制 / 对所有人强制要求 | 两个 key，按钮的两种状态 | `apps/web/src/components/settings/MfaView.tsx:321` |
| `Currently required` / `Currently optional` | 当前为强制 / 当前为可选 | 状态说明，同上 | `apps/web/src/components/settings/MfaView.tsx:324` |
| `Or require it of particular roles` | 或仅对特定角色强制要求 | 直译兜底 | `apps/web/src/components/settings/MfaView.tsx:328` |
| `Useful when the people who can change things should carry a second factor and the people who can only read need not. Requiring it of everyone above covers every role, whatever is selected here.` | 当能够改动配置的人应当持有第二因素、而只读人员不必时，此设置很有用。上方「对所有人强制要求」已覆盖全部角色，无论此处如何选择。 | 本节正文里的「」用于引述按钮文案，产品界面仍用 “” | `apps/web/src/components/settings/MfaView.tsx:330` |
| `Could not load branding.` | 无法加载品牌设置。 | §1.4；branding=品牌（§3.1） | `apps/web/src/components/settings/BrandingPanel.tsx:97` |
| `Primary colour` / `Accent colour` | 主色 / 强调色 | 直译兜底（branding 的 colours 取「配色」见 §3.1c，具体色名取「主色/强调色」） | `apps/web/src/components/settings/BrandingPanel.tsx:113`、`:114`、`:259`、`:264`、`:269`、`:274` |
| `{field} must be a six-digit hex value such as #1d4ed8` | {field}必须是 #1d4ed8 这样的六位十六进制值 | 模板串；色值原样（§6.7） | `apps/web/src/components/settings/BrandingPanel.tsx:117` |
| `Support URL must be an https:// address — it is rendered as a link in email and PDF reports` | 支持 URL 必须是 https:// 地址——它会作为链接出现在邮件与 PDF 报告中 | 协议串原样；破折号「——」 | `apps/web/src/components/settings/BrandingPanel.tsx:125` |
| `Branding saved. New approval emails and reports use it.` | 品牌设置已保存。新的审批邮件与报告将使用它。 | 成就句 | `apps/web/src/components/settings/BrandingPanel.tsx:147` |
| `This tenant belongs to no operator organisation, so there is nothing to brand.` | 此租户不属于任何运营方组织，因此没有可设置品牌的内容。 | operator=运营方（§3.1 allowlist 同词） | `apps/web/src/components/settings/BrandingPanel.tsx:152` |
| `Could not save branding` | 无法保存品牌设置 | §1.4 | `apps/web/src/components/settings/BrandingPanel.tsx:155` |
| `Logo` / `Favicon` | 徽标 / 网站图标 | 行业惯例；两者作为 `{kind}` 的值参与模板串 | `apps/web/src/components/settings/BrandingPanel.tsx:168`、`:193` |
| `{kind} uploaded. Scriptable content was removed from the SVG before storing it.` | {kind}已上传。存储前已移除 SVG 中的可执行内容。 | 模板串；SVG 原样（§1.2.1 同类） | `apps/web/src/components/settings/BrandingPanel.tsx:171` |
| `{kind} uploaded.` | {kind}已上传。 | 同上（未净化的分支） | `apps/web/src/components/settings/BrandingPanel.tsx:174` |
| `Could not upload the asset` | 无法上传该资源 | asset=资源 | `apps/web/src/components/settings/BrandingPanel.tsx:180` |
| `{kind} removed. The default mark is used again.` | {kind}已移除。将重新使用默认标识。 | mark 在本句是「标识」 | `apps/web/src/components/settings/BrandingPanel.tsx:192` |
| `Could not remove the asset` | 无法移除该资源 | §1.4 | `apps/web/src/components/settings/BrandingPanel.tsx:197` |
| `The product name, colours and support details this organisation's tenants see — and that appear in approval emails and exported reports.` | 本组织各租户看到的产品名称、配色与支持信息——它们也会出现在审批邮件与导出的报告中。 | colours=配色（§3.1c）；破折号「——」 | `apps/web/src/components/settings/BrandingPanel.tsx:208` |
| `Could not load branding` | 无法加载品牌设置 | §1.4（EmptyState 标题，无句号是另一个 key） | `apps/web/src/components/settings/BrandingPanel.tsx:216`、`:221` |
| `Loading branding…` | 正在加载品牌设置… | §1.4 加载句式 | `apps/web/src/components/settings/BrandingPanel.tsx:218` |
| `The server did not return a branding record.` | 服务器未返回品牌记录。 | 对照 §3.1c `The server did not return a …` 句式 | `apps/web/src/components/settings/BrandingPanel.tsx:222` |
| `This tenant belongs to no operator organisation, so there is nothing to brand. Create an organisation and add this tenant to its portfolio first; the fields below will then save.` | 此租户不属于任何运营方组织，因此没有可设置品牌的内容。请先创建组织并将此租户加入其组合；下方的字段随后即可保存。 | portfolio=组合（§2 组合视图同词） | `apps/web/src/components/settings/BrandingPanel.tsx:231` |
| `Product name` | 产品名称 | 直译兜底 | `apps/web/src/components/settings/BrandingPanel.tsx:239`、`:244` |
| `Email sender name` | 邮件发件人名称 | sender=发件人 | `apps/web/src/components/settings/BrandingPanel.tsx:249`、`:254` |
| `Security Operations` | 安全运营 | 示例值也是文案（发件人名），随句翻译 | `apps/web/src/components/settings/BrandingPanel.tsx:255` |
| `Support email` / `Support URL` | 支持邮箱 / 支持 URL | URL 按 §1.2.1 保留 | `apps/web/src/components/settings/BrandingPanel.tsx:279`、`:284`、`:289`、`:294` |
| `Footer text` | 页脚文本 | footer=页脚 | `apps/web/src/components/settings/BrandingPanel.tsx:301`、`:306` |
| `Shown at the foot of emails and exported reports.` | 显示在邮件与导出报告的页脚。 | 占位提示 | `apps/web/src/components/settings/BrandingPanel.tsx:307` |
| `Working…` | 处理中… | 进行时句式（§1.4 同族）；五个面板共用一个 key | `apps/web/src/components/settings/BrandingPanel.tsx:318`、`RetentionPanel.tsx:231`、`RulePacksPanel.tsx:181`、`DelegationsPanel.tsx:200`、`ScimTokensPanel.tsx:184` |
| `Save branding` | 保存品牌设置 | `Save`=保存（§3.6） | `apps/web/src/components/settings/BrandingPanel.tsx:318` |
| `This organisation is white-labelled.` | 本组织已启用白标。 | white-labelled=白标（本节要点） | `apps/web/src/components/settings/BrandingPanel.tsx:322` |
| `Logo and favicon` | 徽标与网站图标 | 同 `Logo` / `Favicon` | `apps/web/src/components/settings/BrandingPanel.tsx:328` |
| `SVG, PNG, JPEG or WebP. An SVG is sanitised on upload and what is stored is the sanitised output — nothing re-sanitises when it is rendered.` | 支持 SVG、PNG、JPEG 或 WebP。SVG 会在上传时净化，存储的是净化后的结果——渲染时不会再做一次净化。 | sanitise=净化；格式名保留（§1.2.1 同类） | `apps/web/src/components/settings/BrandingPanel.tsx:330` |
| `Upload logo` / `Upload favicon` | 上传徽标 / 上传网站图标 | `aria-label`，两个 key | `apps/web/src/components/settings/BrandingPanel.tsx:340` |
| `Could not load the retention policy.` | 无法加载保留策略。 | §1.4（带句号版本是另一个 key） | `apps/web/src/components/settings/RetentionPanel.tsx:96` |
| `{label} must be a whole number of days between {min} and {max}` | {label}必须是 {min} 到 {max} 之间的整数天数 | 模板串；`{label}` 来自 `t2(field.label)` | `apps/web/src/components/settings/RetentionPanel.tsx:113` |
| `Retention saved. The purge worker applies it on its next pass.` | 保留期已保存。清除工作进程将在下一次运行时应用它。 | purge worker=清除工作进程（本节要点） | `apps/web/src/components/settings/RetentionPanel.tsx:135` |
| `Retention saved as a stated policy. Nothing is deleted until the purge worker is enabled on this deployment.` | 保留期已保存为声明式策略。在本次部署启用清除工作进程之前，不会删除任何内容。 | stated policy=声明式策略（与「强制执行」成对） | `apps/web/src/components/settings/RetentionPanel.tsx:136` |
| `Could not save the retention policy` | 无法保存保留策略 | §1.4 | `apps/web/src/components/settings/RetentionPanel.tsx:141` |
| `How long this tenant keeps each class of data. Compliance evidence reads these windows, so they are worth setting even where deletion is not switched on.` | 本租户对各类数据的保留时长。合规证据会读取这些窗口，因此即使未开启删除，也值得设置。 | class of data=各类数据；compliance evidence=合规证据 | `apps/web/src/components/settings/RetentionPanel.tsx:154` |
| `The server did not return a policy.` | 服务器未返回策略。 | 对照 §3.1c 同族句式 | `apps/web/src/components/settings/RetentionPanel.tsx:168` |
| `The purge worker is enabled on this deployment. Data older than the windows below is deleted on its next pass.` | 本次部署已启用清除工作进程。早于下方窗口的数据将在其下一次运行时被删除。 | 直译兜底 | `apps/web/src/components/settings/RetentionPanel.tsx:182` |
| `The purge worker is running in` + `dry-run` + `mode: it reports what it would delete and deletes nothing. These windows are a stated policy until dry-run is turned off.` | 清除工作进程正在 + 试运行 + 模式下运行：它只报告将会删除什么，不实际删除。在关闭试运行之前，这些窗口只是声明式策略。 | `<strong>` 断开的三段（B1b 同口径） | `apps/web/src/components/settings/RetentionPanel.tsx:188`、`:189` |
| `The purge worker is` + `not enabled` + `on this deployment, so nothing is deleted on these windows yet. They are still read as your stated retention policy by compliance evidence. An operator enables deletion with` | 清除工作进程 + 未启用 + 于本次部署，因此这些窗口目前不会删除任何内容。合规证据仍会将它们作为您的声明式保留策略读取。运营方可通过以下环境变量启用删除： | 同上；`<code>RETENTION_WORKER_ENABLED</code>` 是禁区（§6.5），其后句号复用 B1b 的 `.` | `apps/web/src/components/settings/RetentionPanel.tsx:195`、`:196` |
| `{label} (days)` | {label}（天） | 模板串；括号用全角 | `apps/web/src/components/settings/RetentionPanel.tsx:211` |
| `{label} retention in days` | {label}的保留天数 | §1.3 点名的运行时模板，调用处传 `values` | `apps/web/src/components/settings/RetentionPanel.tsx:217` |
| `Raw events` | 原始事件 | §3.1 | `apps/web/src/components/settings/RetentionPanel.tsx:55` |
| `Normalised telemetry in the event lake. The largest store, and the one retention costs the most to extend.` | 事件湖中归一化后的遥测数据。它是最大的存储，也是延长保留期成本最高的一项。 | event lake=事件湖、normalised=归一化（§3.5 同词根） | `apps/web/src/components/settings/RetentionPanel.tsx:56` |
| `Alerts` | 告警 | §2 | `apps/web/src/components/settings/RetentionPanel.tsx:60` |
| `Alerts and their triage records in Postgres.` | Postgres 中的告警及其研判记录。 | triage=研判（§2 词根） | `apps/web/src/components/settings/RetentionPanel.tsx:61` |
| `Audit log` | 审计日志 | 官方 `nav.auditLog`；与 §3.1 首轮表同条目，本批只补来源（不计入本批新增） | `apps/web/src/components/settings/RetentionPanel.tsx:65` |
| `Administrative and agent-decision history. Usually the longest window, because an auditor asks for it after an incident rather than during one.` | 管理操作与智能体决策历史。通常是保留最久的窗口，因为审计人员往往是在安全事件之后而非期间索要它。 | agent=智能体（§2）、incident=安全事件（§5 P-01） | `apps/web/src/components/settings/RetentionPanel.tsx:66` |
| `Changing this needs settings:write.` | 更改此项需要 settings:write 权限。 | 权限名是标识（§6）不译 | `apps/web/src/components/settings/ResidencyPanel.tsx:71` |
| `Not saved: {reason}` | 未保存：{reason} | 模板串；reason 是服务端消息（数据） | `apps/web/src/components/settings/ResidencyPanel.tsx:72` |
| `Saved.` | 已保存。 | 成就句 | `apps/web/src/components/settings/ResidencyPanel.tsx:79` |
| `Data residency` | 数据驻留 | §3.1 | `apps/web/src/components/settings/ResidencyPanel.tsx:92` |
| `Pin this tenant's data to a region (such as eu-west-1) or a geography (such as eu). When enforced, model calls, BYOK endpoints and exports outside it are refused and counted.` | 将此租户的数据固定到某个区域（例如 eu-west-1）或某个地理范围（例如 eu）。启用强制执行后，超出该范围的模型调用、BYOK 端点与导出都会被拒绝并计数。 | 区域代码原样（§6.6）；BYOK 按 §3.1 保留 | `apps/web/src/components/settings/ResidencyPanel.tsx:95` |
| `Could not load the residency settings ({detail}).` | 无法加载数据驻留设置（{detail}）。 | 模板串；括号用全角 | `apps/web/src/components/settings/ResidencyPanel.tsx:103` |
| `Enforced: data stays in {region}` | 已强制执行：数据保留在 {region} | 模板串；enforce=强制执行（§3.1） | `apps/web/src/components/settings/ResidencyPanel.tsx:111` |
| `Not enforced` | 未强制执行 | 与上条成对 | `apps/web/src/components/settings/ResidencyPanel.tsx:112` |
| `Region or geography` | 区域或地理范围 | geography 在本面是「地理范围」 | `apps/web/src/components/settings/ResidencyPanel.tsx:116` |
| `Enforce` / `Save without enforcing` | 强制执行 / 仅保存，不强制执行 | §3.1 | `apps/web/src/components/settings/ResidencyPanel.tsx:129`、`:136` |
| `Destination` | 目标 | 直译兜底（表头） | `apps/web/src/components/settings/ResidencyPanel.tsx:142` |
| `Region` | 区域 | 直译兜底（表头） | `apps/web/src/components/settings/ResidencyPanel.tsx:143` |
| `Against this tenant` | 相对本租户 | 表头：以本租户为基准判定 | `apps/web/src/components/settings/ResidencyPanel.tsx:144` |
| `region unknown` | 区域未知 | §1.4「不许把未知写成空」的同族写法 | `apps/web/src/components/settings/ResidencyPanel.tsx:151` |
| `in region` / `outside or unknown` / `no region set` | 在区域内 / 区域外或未知 / 未设置区域 | 三态各自一个 key | `apps/web/src/components/settings/ResidencyPanel.tsx:154`、`:156`、`:157` |
| `Could not load the refusals ({detail}).` | 无法加载拒绝记录（{detail}）。 | refusal=拒绝记录 | `apps/web/src/components/settings/ResidencyPanel.tsx:169` |
| `Nothing has been refused.` | 未拒绝任何请求。 | §3.6 | `apps/web/src/components/settings/ResidencyPanel.tsx:174` |
| `to {actual}, region {expected}` | 到 {actual}，区域 {expected} | 模板串；区域代码是数据 | `apps/web/src/components/settings/ResidencyPanel.tsx:181` |
| `Could not load rule packs.` | 无法加载规则包。 | §1.4；rule pack=规则包（§3.1） | `apps/web/src/components/settings/RulePacksPanel.tsx:65` |
| `Name the pack` | 请为该规则包填写名称 | 对照 §3.1c `Give the key a name`=请为该密钥填写名称 | `apps/web/src/components/settings/RulePacksPanel.tsx:88` |
| `Rule pack created. Assign it to a managed tenant to make it take effect.` | 规则包已创建。将其分配给托管租户后才会生效。 | managed tenant=托管租户（§3.1） | `apps/web/src/components/settings/RulePacksPanel.tsx:97` |
| `Could not create the rule pack` | 无法创建规则包 | §1.4 | `apps/web/src/components/settings/RulePacksPanel.tsx:99` |
| `Deleted "{name}".` | 已删除“{name}”。 | 引号用全角 “”（§1.2.7） | `apps/web/src/components/settings/RulePacksPanel.tsx:110` |
| `Could not delete the rule pack` | 无法删除规则包 | §1.4 | `apps/web/src/components/settings/RulePacksPanel.tsx:114` |
| `Choose the managed tenant to assign this pack to` | 请选择要分配给此规则包的托管租户 | 「请」句式 | `apps/web/src/components/settings/RulePacksPanel.tsx:123` |
| `Assigned "{pack}" to {tenant}.` | 已将“{pack}”分配给 {tenant}。 | 模板串；pack/tenant 是数据 | `apps/web/src/components/settings/RulePacksPanel.tsx:132` |
| `Assigned "{pack}" to the managed tenant.` | 已将“{pack}”分配给该托管租户。 | 原代码用 `?? 'the tenant'` 拼回退值；回退词是文案，单独成 key，不进 `values` | `apps/web/src/components/settings/RulePacksPanel.tsx:133` |
| `Could not assign the rule pack` | 无法分配规则包 | §1.4 | `apps/web/src/components/settings/RulePacksPanel.tsx:136` |
| `Curated detection content you own and push to the tenants you manage. A pack takes effect when it is assigned.` | 由您整理并推送给所管理租户的检测内容。规则包在分配后才会生效。 | curate=整理（§3.1c） | `apps/web/src/components/settings/RulePacksPanel.tsx:147` |
| `e.g. Retail baseline` | 例如：零售基线 | 示例值是文案，随句翻译 | `apps/web/src/components/settings/RulePacksPanel.tsx:161` |
| `Rule pack name` / `Rule pack category` | 规则包名称 / 规则包分类 | `aria-label` | `apps/web/src/components/settings/RulePacksPanel.tsx:162`、`:172` |
| `Category` | 分类 | 直译兜底（标签与表头同词） | `apps/web/src/components/settings/RulePacksPanel.tsx:166`、`:214` |
| `Optional` | 可选 | §3.6 | `apps/web/src/components/settings/RulePacksPanel.tsx:171` |
| `Create pack` | 创建规则包 | 直译兜底 | `apps/web/src/components/settings/RulePacksPanel.tsx:181` |
| `Could not read the tenants you manage, so assignment is unavailable on this page load. The packs below are unaffected.` | 无法读取您管理的租户，因此本次页面加载中无法分配。下方规则包不受影响。 | §1.1.3 先现象后原因 | `apps/web/src/components/settings/RulePacksPanel.tsx:187` |
| `You manage no child tenants, so there is nothing to assign a pack to yet.` | 您未管理任何子租户，因此暂无可分配规则包的对象。 | child tenant=子租户（官方 `您未管理任何租户` 句式） | `apps/web/src/components/settings/RulePacksPanel.tsx:193` |
| `Could not load rule packs` / `Loading rule packs…` / `No rule packs yet` | 无法加载规则包 / 正在加载规则包… / 尚无规则包 | §1.4 三条模板 | `apps/web/src/components/settings/RulePacksPanel.tsx:198`、`:200`、`:203` |
| `Create one above to group detection content you want to push to the tenants you manage.` | 请在上方创建一个，用于归组您想推送给所管理租户的检测内容。 | 空态说明 | `apps/web/src/components/settings/RulePacksPanel.tsx:204` |
| `Assign to` | 分配给 | 表头 | `apps/web/src/components/settings/RulePacksPanel.tsx:216` |
| `Default` | 默认 | 徽标 | `apps/web/src/components/settings/RulePacksPanel.tsx:227` |
| `Uncategorised` | 未分类 | 直译兜底（category 为空时的取值） | `apps/web/src/components/settings/RulePacksPanel.tsx:234` |
| `Assign {pack} to tenant` | 将 {pack} 分配给租户 | `aria-label` 模板串 | `apps/web/src/components/settings/RulePacksPanel.tsx:243` |
| `Choose a tenant…` | 选择租户… | `<option>` 默认项；委派面板共用 | `apps/web/src/components/settings/RulePacksPanel.tsx:246`、`DelegationsPanel.tsx:161` |
| `Assign` | 分配 | §3.6 | `apps/web/src/components/settings/RulePacksPanel.tsx:262` |
| `Could not load delegations.` | 无法加载委派。 | §1.4；delegations=委派（§3.1） | `apps/web/src/components/settings/DelegationsPanel.tsx:72` |
| `Choose the managed tenant this grant is for` | 请选择此授权面向的托管租户 | grant 在本面是「授权」（名词） | `apps/web/src/components/settings/DelegationsPanel.tsx:95` |
| `Expiry must be a valid date` | 过期时间必须是有效日期 | 校验提示 | `apps/web/src/components/settings/DelegationsPanel.tsx:102` |
| `Delegation granted.` / `Delegation revoked.` | 委派已授予。/ 委派已撤销。 | 成就句；revoke=撤销（§3.6） | `apps/web/src/components/settings/DelegationsPanel.tsx:118`、`:131` |
| `Could not grant the delegation` / `Could not revoke the delegation` | 无法授予委派 / 无法撤销委派 | §1.4 | `apps/web/src/components/settings/DelegationsPanel.tsx:120`、`:133` |
| `Standing grants your organisation holds into the tenants it manages. Each one is authority over somebody else's data.` | 您的组织对其管理租户持有的长期授权。每一项都是对他人数据的权限。 | standing grant=长期授权（§3.1c） | `apps/web/src/components/settings/DelegationsPanel.tsx:144` |
| `Managed tenant` | 托管租户 | §3.1 | `apps/web/src/components/settings/DelegationsPanel.tsx:153`、`:158` |
| `Granted role` | 已授予角色 | §3.1 | `apps/web/src/components/settings/DelegationsPanel.tsx:174` |
| `Expires` / `Expires on` | 过期时间 / 过期日期 | 标签与表头同词；`aria-label` 取「过期日期」 | `apps/web/src/components/settings/DelegationsPanel.tsx:185`、`:190`、`:241` |
| `Grant` | 授予 | 与 `Revoke`=撤销 成对 | `apps/web/src/components/settings/DelegationsPanel.tsx:200` |
| `You can only grant a role you hold yourself. A role above yours is refused by the server, and the reason it gives is shown as-is.` | 您只能授予自己持有的角色。高于您的角色会被服务器拒绝，其给出的原因会原样显示。 | as-is=原样 | `apps/web/src/components/settings/DelegationsPanel.tsx:205` |
| `Could not read the tenants you manage, so new grants are unavailable on this page load. Existing grants below are unaffected, and tenants are shown by id rather than name.` | 无法读取您管理的租户，因此本次页面加载中无法新建授权。下方已有授权不受影响，租户将以 ID 而非名称显示。 | ID 保留原文（§1.2.1 同类） | `apps/web/src/components/settings/DelegationsPanel.tsx:212` |
| `You manage no child tenants, so there is nothing to delegate.` | 您未管理任何子租户，因此没有可委派的对象。 | 同规则包面板句式 | `apps/web/src/components/settings/DelegationsPanel.tsx:218` |
| `Could not load delegations` / `Loading delegations…` / `No delegations` | 无法加载委派 / 正在加载委派… / 尚无委派 | §1.4 三条模板 | `apps/web/src/components/settings/DelegationsPanel.tsx:223`、`:225`、`:228` |
| `Nobody in your organisation holds a standing grant into a managed tenant.` | 您的组织中没有人对托管租户持有长期授权。 | 空态说明 | `apps/web/src/components/settings/DelegationsPanel.tsx:229` |
| `Tenant` | 租户 | §2 | `apps/web/src/components/settings/DelegationsPanel.tsx:238` |
| `Granted` | 授予时间 | 列头加「时间」（§3.1b `Created`=创建时间 同例） | `apps/web/src/components/settings/DelegationsPanel.tsx:240` |
| `Never||expiry` | 永不过期 | ctx 登记见 §4.1 | `apps/web/src/components/settings/DelegationsPanel.tsx:263` |
| `Could not load SCIM credentials.` | 无法加载 SCIM 凭据。 | §1.4；credential=凭据（本节要点） | `apps/web/src/components/settings/ScimTokensPanel.tsx:66` |
| `Name the identity provider this credential is for` | 请为该凭据填写身份提供方名称 | identity provider=身份提供方（§3.1c） | `apps/web/src/components/settings/ScimTokensPanel.tsx:79` |
| `Expiry must be a whole number of days between 1 and 3650` | 过期时间必须是 1 到 3650 之间的整数天数 | 与保留期面板同句式 | `apps/web/src/components/settings/ScimTokensPanel.tsx:84` |
| `SCIM credential created` | SCIM 凭据已创建 | 成就句；SCIM 保留原文 | `apps/web/src/components/settings/ScimTokensPanel.tsx:94` |
| `Could not create the credential` / `Could not rotate the credential` / `Could not revoke the credential` | 无法创建凭据 / 无法轮换凭据 / 无法撤销凭据 | §1.4；rotate=轮换、revoke=撤销（§3.6） | `apps/web/src/components/settings/ScimTokensPanel.tsx:96`、`:116`、`:131` |
| `Rotated. The previous secret is revoked now, so the next sync fails until this one is in place.` | 已轮换。先前的密钥已立即撤销，因此在换上此密钥之前，下一次同步会失败。 | secret=密钥（本节要点）；sync=同步 | `apps/web/src/components/settings/ScimTokensPanel.tsx:110` |
| `Rotated. Both secrets work for {hours} hours.` | 已轮换。两个密钥在 {hours} 小时内均有效。 | 模板串 | `apps/web/src/components/settings/ScimTokensPanel.tsx:113` |
| `Credential revoked. Provisioning with it stops at the next sync.` | 凭据已撤销。使用它的预配将在下一次同步时停止。 | provisioning=预配（§3.1） | `apps/web/src/components/settings/ScimTokensPanel.tsx:127` |
| `Bearer credentials your identity provider uses to create, update and deprovision principals. Each one is scoped to this tenant.` | 您的身份提供方用来创建、更新和取消预配主体的 Bearer 凭据。每个凭据都限定在本租户范围内。 | Bearer 保留原文；principal=主体（§3.1c） | `apps/web/src/components/settings/ScimTokensPanel.tsx:149` |
| `e.g. corporate-directory` | 例如：corporate-directory | 示例值是数据 | `apps/web/src/components/settings/ScimTokensPanel.tsx:163` |
| `Credential name` | 凭据名称 | `aria-label` | `apps/web/src/components/settings/ScimTokensPanel.tsx:164` |
| `Expires in (days)` / `Expires in days` | 过期时间（天）/ 过期天数 | 标签与 `aria-label` 两个 key | `apps/web/src/components/settings/ScimTokensPanel.tsx:168`、`:175` |
| `Leave blank for no expiry` | 留空表示不过期 | 占位提示 | `apps/web/src/components/settings/ScimTokensPanel.tsx:173` |
| `Create credential` | 创建凭据 | 直译兜底 | `apps/web/src/components/settings/ScimTokensPanel.tsx:184` |
| `Copy this now. It is stored as a digest and cannot be shown again — if it is lost, rotate.` | 请立即复制。它以摘要形式存储，无法再次显示——如果丢失，请轮换。 | digest=摘要；破折号「——」 | `apps/web/src/components/settings/ScimTokensPanel.tsx:191` |
| `Rotation grace window` | 轮换宽限期 | §3.1 | `apps/web/src/components/settings/ScimTokensPanel.tsx:219`、`:224` |
| `24 hours` / `72 hours` / `Immediately (after a disclosure)` | 24 小时 / 72 小时 / 立即（发生泄露后） | 模块级 `GRACE_CHOICES` 的渲染点译值；disclosure=泄露 | `apps/web/src/components/settings/ScimTokensPanel.tsx:34`、`:35`、`:36` |
| `Could not load SCIM credentials` / `Loading SCIM credentials…` / `No SCIM credentials yet` | 无法加载 SCIM 凭据 / 正在加载 SCIM 凭据… / 尚无 SCIM 凭据 | §1.4 三条模板 | `apps/web/src/components/settings/ScimTokensPanel.tsx:235`、`:237`、`:240` |
| `Create one above, then paste it into your identity provider alongside this deployment's /scim/v2 base URL.` | 请在上方创建一个，然后连同本次部署的 /scim/v2 基础 URL 一起粘贴到您的身份提供方中。 | 路径 `/scim/v2` 原样（§6.6）；base URL=基础 URL（§3.1c） | `apps/web/src/components/settings/ScimTokensPanel.tsx:241` |
| `State` | 状态 | 表头；与 `Status`=状态 同译、两个英文 key | `apps/web/src/components/settings/ScimTokensPanel.tsx:252` |
| `Revoked` / `Expired` | 已撤销 / 已过期 | 凭据状态词，与 `Active`=已启用 并列 | `apps/web/src/components/settings/ScimTokensPanel.tsx:271` |
| `Never||usage` | 从未 | ctx 登记见 §4.1 | `apps/web/src/components/settings/ScimTokensPanel.tsx:283` |
| `Rotate` | 轮换 | §3.6 | `apps/web/src/components/settings/ScimTokensPanel.tsx:293` |

### 3.2 detections（283 条）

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

#### 3.2a 批次 B2a：detections 核心视图（150 条，2026-12-31）

本批整文件接线 `components/detections/` 下最大的两个文件：规则库页面 `DetectionsView.tsx`
（筛选、批量启停、分页、演示横幅）与规则编辑器 `RuleEditor.tsx`（表单、测试台、回测、
提交复核的评测结论）。两文件合计 150 条，低于单批 250 条上限，因此不拆分批次。

登记口径：

- **三处按元素拆句**：`Part of the compiled corpus is missing from this deployment (` /
  `), so the library below is incomplete. …` / `passes.` 围绕内联 `<code>` 的 CLI 检查切断；
  `Would fire on` / `of {total} event(s) ({rate}% hit-rate) …` 围绕强调计数的 `<span>` 切断
  （后者另有单复数两条）。切法是 §1.3「key 是组件里的英文原句，逐字」的直接结果：元素把句子
  切开，key 就只能是切开的几段，JSX 提供的空格留在组件里、不进 key。
- **计数留 span**：`rule selected`/`rules selected`、`hits`、`total hits` 只登记数字之后的词，
  数字本身在独立等宽 `<span>` 里，整句不可能是一个 key。
- **`SEVERITY_LABEL` 只做映射，不新增裸小写 key**：API 返回小写枚举
  `critical`/`high`/`medium`/`low`/`info`，两个组件用常量把它映射为官方已定版五档
  （`Critical`/`High`/`Medium`/`Low`/`Info`）后再 `t2`；渲染形态与改动前 `capitalize`/
  `uppercase` 类给出的英文完全一致，因此入库的是五档显示词，`high` 这类裸小写值不入库。
- **kill-chain=杀伤链**（§5 P-10）：MITRE 语境专用，与 §3.3 的 `Attack chain`=攻击链 分开。
- **`Test against a sample event`=用样例事件测试、`Fixtures`=样例事件**（§5 P-12 定版），
  与 fixtures 同词根；`Sample event (JSON)`=样例事件（JSON）同理。
- **既有 key 复用，只补 `also:` 不另立 key**（12 条，见下表来源之外的 `enFull.ts` 注释）：
  `Detection rules`、`Enabled`、`Disabled`、`Enable`、`Disable`、`Delete`、`Description`、
  `Status`、`Created`、`Saving…`、`Not saved: {reason}`、`Name||object`（ctx 登记见 §4.1）。
- **未入库的 4 条**（本批范围内查出、按 150 条批次口径不扩量，留待 B2b 补登）：
  ` — {count} not found`（`DetectionsView.tsx:396`）、
  `No rules updated — {count} were not found.`（`:400`）、
  `Could not update rules`（`:408`）、
  `Queue a proposal for evaluation and review`（`RuleEditor.tsx:550`）。
  它们当前走「未登记即回退英文」，中文界面里仍显示英文，需在下一批补上。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Author, tune, and operate the active rule library.` | 编写、调优并运营当前生效的规则库。 | 标签页描述（模块常量 `TABS` 的渲染点）；operate=运营 | `apps/web/src/components/detections/DetectionsView.tsx:165` |
| `Rule-centric MITRE ATT&CK heatmap — see what kill-chain stages are well covered and where the tuning gaps are.` | 以规则为中心的 MITRE ATT&CK 热力图——看清哪些杀伤链阶段覆盖充分、调优缺口在哪里。 | MITRE ATT&CK 保留原文（§1.2.1）；kill-chain=杀伤链（§5 P-10） | `apps/web/src/components/detections/DetectionsView.tsx:171` |
| `How trustworthy is your rule library? Distribution, per-tactic averages, and the rules dragging the average down.` | 您的规则库有多可靠？这里是分布、各战术均值，以及把均值拉低的那些规则。 | confidence=置信度、tactic=战术（§3.2 已定版） | `apps/web/src/components/detections/DetectionsView.tsx:177` |
| `Rules that need attention: noisy false-positive rates, low confidence, or stale ones that have stopped firing.` | 需要关注的规则：误报率偏高、置信度偏低，或长期未触发而已经停摆的规则。 | §1.4 提示句；stale=停摆（与 §5 P-04「过期」分工） | `apps/web/src/components/detections/DetectionsView.tsx:183` |
| `Rule enabled` | 规则已启用 | toast 成就句；enabled=已启用（与 `Enabled`=已启用 同词） | `apps/web/src/components/detections/DetectionsView.tsx:324` |
| `Rule disabled` | 规则已停用 | toast 成就句的否定面；disabled=已停用 | `apps/web/src/components/detections/DetectionsView.tsx:324` |
| `Could not update rule` | 无法更新规则 | §1.4 错误句模板（`Could not …` → 无法…） | `apps/web/src/components/detections/DetectionsView.tsx:328` |
| `{count} rule enabled (demo)` | {count} 条规则已启用（演示） | 计数占位句式；单数条，`{count}` 逐字保留 | `apps/web/src/components/detections/DetectionsView.tsx:354` |
| `{count} rules enabled (demo)` | {count} 条规则已启用（演示） | 上条的复数孪生；中文不分单复数，译法同值 | `apps/web/src/components/detections/DetectionsView.tsx:355` |
| `{count} rule disabled (demo)` | {count} 条规则已停用（演示） | 计数占位句式；单数条 | `apps/web/src/components/detections/DetectionsView.tsx:357` |
| `{count} rules disabled (demo)` | {count} 条规则已停用（演示） | 上条的复数孪生 | `apps/web/src/components/detections/DetectionsView.tsx:358` |
| `{count} rule enabled` | {count} 条规则已启用 | 批量操作成功后的计数句；单数条 | `apps/web/src/components/detections/DetectionsView.tsx:388` |
| `{count} rules enabled` | {count} 条规则已启用 | 上条的复数孪生 | `apps/web/src/components/detections/DetectionsView.tsx:389` |
| `{count} rule disabled` | {count} 条规则已停用 | 批量操作成功后的计数句；单数条 | `apps/web/src/components/detections/DetectionsView.tsx:391` |
| `{count} rules disabled` | {count} 条规则已停用 | 上条的复数孪生 | `apps/web/src/components/detections/DetectionsView.tsx:392` |
| `Proposals` | 提案 | `Detection proposals`=检测提案（§3.2）的短形，队列名词 | `apps/web/src/components/detections/DetectionsView.tsx:437` |
| `New rule` | 新建规则 | 按钮；与 `Create rule`=创建规则 同族 | `apps/web/src/components/detections/DetectionsView.tsx:452` |
| `Detection management views` | 检测管理视图 | `role=tablist` 的 aria-label；`views`=视图 | `apps/web/src/components/detections/DetectionsView.tsx:461` |
| `Detection API unreachable — showing curated demo rules so you can explore the workflow.` | 检测 API 不可达——当前展示精选演示规则，便于您了解工作流程。 | 演示态横幅；API 保留原文（§1.2.1） | `apps/web/src/components/detections/DetectionsView.tsx:488` |
| `Search by name, tag, or technique (T1059, lolbin, identity)…` | 按名称、标签或技术搜索（T1059、lolbin、identity）… | 示例值 `T1059`/`lolbin`/`identity` 是搜索能命中的字段值，保留原样（§6.2、§6.3），只译外围框架 | `apps/web/src/components/detections/DetectionsView.tsx:502` |
| `Author, test, and operate detection logic across log sources.` | 跨日志源编写、测试并运营检测逻辑。 | 标签页未匹配时的兜底描述（调用点经三元表达式，来源指向字面量定义行） | `apps/web/src/components/detections/DetectionsView.tsx:427` |
| `All languages` | 全部语言 | 筛选首项；与 `All roles`=全部角色（§3.1b）同词 | `apps/web/src/components/detections/DetectionsView.tsx:526` |
| `Engine (compiled)` | 引擎（已编译） | `aisoc-match` 的展示名；compiled=已编译 | `apps/web/src/components/detections/DetectionsView.tsx:527` |
| `All` | 全部 | 启用状态筛选的首项；与 `All roles`=全部角色（§3.1b）同词 | `apps/web/src/components/detections/DetectionsView.tsx:549` |
| `Bulk rule actions` | 规则批量操作 | 工具栏 aria-label；bulk=批量 | `apps/web/src/components/detections/DetectionsView.tsx:560` |
| `rule selected` | 条规则已选中 | 计数在独立的等宽 `<span>` 里，本条只登记数字之后的词语 | `apps/web/src/components/detections/DetectionsView.tsx:564` |
| `rules selected` | 条规则已选中 | 上条的复数孪生；中文不分单复数 | `apps/web/src/components/detections/DetectionsView.tsx:564` |
| `Clear` | 清除 | 批量栏复位按钮；与 `Clear filters`=清除筛选 是两个长度不同的句子 | `apps/web/src/components/detections/DetectionsView.tsx:589` |
| `{count} matching` | {count} 条匹配 | 计数占位句式 | `apps/web/src/components/detections/DetectionsView.tsx:600` |
| `of {total} in the library — {builtin} loaded by the detection engine, {custom} authored here` | 规则库共 {total} 条——{builtin} 条由检测引擎加载，{custom} 条在此编写 | 三个计数占位逐字保留；library=规则库 | `apps/web/src/components/detections/DetectionsView.tsx:604` |
| `Part of the compiled corpus is missing from this deployment (` | 本次部署缺少部分已编译语料（ | 拆句之一：围绕内联 `<code>` 的 CLI 检查处切断，同 B1b 围绕 `AISOC_AIRGAP_ALLOWLIST` 的切法（§1.3） | `apps/web/src/components/detections/DetectionsView.tsx:622` |
| `), so the library below is incomplete. Rebuild the API image from a tree where` | ），因此下方规则库并不完整。请从 | 拆句之二（同上一句） | `apps/web/src/components/detections/DetectionsView.tsx:624` |
| `passes.` | 校验通过的代码树上重新构建 API 镜像。 | 拆句之三（同上一句）；`passes.` 收束全句 | `apps/web/src/components/detections/DetectionsView.tsx:628` |
| `The built-in rule library could not be read` | 无法读取内置规则库 | §1.4 错误句模板（空态标题） | `apps/web/src/components/detections/DetectionsView.tsx:644` |
| `The detection engine still loads and fires these rules — this service cannot see the compiled corpus to list them. {error}` | 检测引擎仍会加载并触发这些规则——本服务看不到已编译的语料，无法列出它们。{error} | 原为模板串；`{error}` 承接服务端给出的原因 | `apps/web/src/components/detections/DetectionsView.tsx:645` |
| `Could not load detection rules` | 无法加载检测规则 | §1.4 错误句模板 + 官方 `nav.detectionRules`=检测规则 | `apps/web/src/components/detections/DetectionsView.tsx:656` |
| `The detection service did not answer. This is not a report that no rules exist.` | 检测服务没有响应。这不代表没有任何规则。 | §1.4 补充惯例：先陈述症状，再否定「没有规则」这个宽慰读法 | `apps/web/src/components/detections/DetectionsView.tsx:657` |
| `No detection rules yet` | 尚无检测规则 | §1.4 空态模板（`No X yet` → 尚无X） | `apps/web/src/components/detections/DetectionsView.tsx:668` |
| `This deployment carries no compiled detection corpus and no rules have been authored here. Write one in Sigma, KQL, or EQL to start building coverage.` | 本次部署未携带任何已编译的检测语料，且尚未在此编写规则。可用 Sigma、KQL 或 EQL 编写一条，开始建立覆盖。 | 语言名 `Sigma`/`KQL`/`EQL` 保留原文（§6.3） | `apps/web/src/components/detections/DetectionsView.tsx:669` |
| `Create a rule` | 创建规则 | 按钮；与 `New rule`=新建规则 同族 | `apps/web/src/components/detections/DetectionsView.tsx:677` |
| `No rules match your filters` | 没有规则符合您的筛选条件 | 官方 `mssp.noMatch`=「没有租户符合此筛选条件」的句式 | `apps/web/src/components/detections/DetectionsView.tsx:683` |
| `Try clearing the search, switching language, or showing all enabled states.` | 可尝试清除搜索词、切换语言，或显示全部启用状态。 | 空态引导句；三个动作各自保留（清除搜索、切换语言、显示全部启用状态） | `apps/web/src/components/detections/DetectionsView.tsx:684` |
| `Clear filters` | 清除筛选 | 按钮；与上条 `Clear`=清除 分开译 | `apps/web/src/components/detections/DetectionsView.tsx:697` |
| `Deselect all visible rules` | 取消全选可见规则 | 全选复选框的 aria-label（已全选态） | `apps/web/src/components/detections/DetectionsView.tsx:712` |
| `Select all visible rules` | 全选可见规则 | 全选复选框的 aria-label（未全选态） | `apps/web/src/components/detections/DetectionsView.tsx:713` |
| `All {count} visible rule selected` | 已选中全部 {count} 条可见规则 | 计数占位；单数条 | `apps/web/src/components/detections/DetectionsView.tsx:720` |
| `All {count} visible rules selected` | 已选中全部 {count} 条可见规则 | 上条的复数孪生 | `apps/web/src/components/detections/DetectionsView.tsx:721` |
| `Select all {count} visible rule` | 全选 {count} 条可见规则 | 计数占位；单数条 | `apps/web/src/components/detections/DetectionsView.tsx:723` |
| `Select all {count} visible rules` | 全选 {count} 条可见规则 | 上条的复数孪生 | `apps/web/src/components/detections/DetectionsView.tsx:724` |
| `Rule library pages` | 规则库分页 | 分页 `nav` 的 aria-label | `apps/web/src/components/detections/DetectionsView.tsx:743` |
| `Previous` | 上一页 | 分页按钮；上一页 | `apps/web/src/components/detections/DetectionsView.tsx:751` |
| `Page {page} of {count}` | 第 {page} 页，共 {count} 页 | 两个占位逐字保留 | `apps/web/src/components/detections/DetectionsView.tsx:754` |
| `Next` | 下一页 | 分页按钮；下一页 | `apps/web/src/components/detections/DetectionsView.tsx:767` |
| `Couldn't load detection rules` | 无法加载检测规则 | 与 `Could not load detection rules` 同译（§1.3：两个 key 一种措辞） | `apps/web/src/components/detections/DetectionsView.tsx:777` |
| `The detection service didn't respond. Nothing is shown in its place.` | 检测服务没有响应，因此此处不显示任何替代内容。 | §1.4 惯例：症状 + 否定「有替代内容」的读法 | `apps/web/src/components/detections/DetectionsView.tsx:780` |
| `Select rule {name}` | 选择规则 {name} | 卡片复选框的 aria-label；`{name}` 是规则名本身，属数据（§6.1） | `apps/web/src/components/detections/DetectionsView.tsx:829` |
| `Engine` | 引擎 | `aisoc-match` 的短展示名；与 `Engine (compiled)` 分两条 | `apps/web/src/components/detections/DetectionsView.tsx:859` |
| `Loaded and evaluated by the detection engine. Disabling it here stops the engine firing it for this tenant.` | 由检测引擎加载并评估。在此停用后，引擎将不再为本租户触发它。 | 内置徽标的 `title`；§1.1 tenant=租户 | `apps/web/src/components/detections/DetectionsView.tsx:873` |
| `Built-in` | 内置 | 徽标文字；直译兜底 | `apps/web/src/components/detections/DetectionsView.tsx:878` |
| `Live rule matches suppressed by currently saved exceptions` | 被当前已保存例外抑制的实时规则命中 | 计数行的 `title`；exception=例外（§3.2 规则例外） | `apps/web/src/components/detections/DetectionsView.tsx:924` |
| `{count} suppressed by exceptions` | {count} 条被例外抑制 | 计数占位句式 | `apps/web/src/components/detections/DetectionsView.tsx:926` |
| `hits` | 次命中 | 计数在独立 `<span>` 里；单位词取「次命中」（`42 次命中`） | `apps/web/src/components/detections/DetectionsView.tsx:936` |
| `last fired {when}` | 最近触发 {when} | `{when}` 由 date-fns 生成相对时间，不登记（§1.2.3）；fired=触发 | `apps/web/src/components/detections/DetectionsView.tsx:941` |
| `hits not counted here` | 此处不计命中次数 | 内置规则且不计命中时的说明；直译兜底 | `apps/web/src/components/detections/DetectionsView.tsx:948` |
| `no recent hits` | 最近无命中 | 自定义规则的最近命中说明；直译兜底 | `apps/web/src/components/detections/DetectionsView.tsx:950` |
| `Disable rule` | 停用规则 | 开关 aria-label；disable=停用（与 `Disabled`=已停用 同词） | `apps/web/src/components/detections/DetectionsView.tsx:973` |
| `Enable rule` | 启用规则 | 开关 aria-label；enable=启用 | `apps/web/src/components/detections/DetectionsView.tsx:973` |
| `Couldn't load this detection rule` | 无法加载此检测规则 | §1.4 错误句模板 | `apps/web/src/components/detections/RuleEditor.tsx:235` |
| `The detection service is unreachable or the rule no longer exists.` | 检测服务不可达，或该规则已不存在。 | 错误描述；unreachable=不可达 | `apps/web/src/components/detections/RuleEditor.tsx:236` |
| `Back to rules` | 返回规则列表 | 返回链接；直译兜底 | `apps/web/src/components/detections/RuleEditor.tsx:245` |
| `Match — {count} event(s)` | 命中——{count} 条事件 | toast；英文的 `event(s)` 字面保留，中文不必带括号 | `apps/web/src/components/detections/RuleEditor.tsx:290` |
| `No match against the sample` | 样例事件未命中 | 样例（§5 P-12 同词根）；直译兜底 | `apps/web/src/components/detections/RuleEditor.tsx:292` |
| `Demo evaluator: matched {count} event(s) (offline mode)` | 演示评测器：命中 {count} 条事件（离线模式） | 离线降级路径的 toast；demo=演示、evaluator=评测器 | `apps/web/src/components/detections/RuleEditor.tsx:300` |
| `Demo evaluator: no match (offline mode)` | 演示评测器：未命中（离线模式） | 同上（未命中分支） | `apps/web/src/components/detections/RuleEditor.tsx:305` |
| `Save the rule first to backtest it over historical data` | 请先保存规则，再对历史数据回测 | backtest=回测；先保存再回测的操作约束 | `apps/web/src/components/detections/RuleEditor.tsx:314` |
| `Backtest: would fire on {count} of {total} event(s)` | 回测：{total} 条事件中将有 {count} 条命中 | 两个占位逐字保留；backtest=回测 | `apps/web/src/components/detections/RuleEditor.tsx:330` |
| `Backtest failed` | 回测失败 | 错误兜底；直译兜底 | `apps/web/src/components/detections/RuleEditor.tsx:337` |
| `Rule name is required` | 规则名称为必填项 | 表单校验提示；required=必填 | `apps/web/src/components/detections/RuleEditor.tsx:352` |
| `Rule body is empty` | 规则正文为空 | 表单校验提示；body=正文 | `apps/web/src/components/detections/RuleEditor.tsx:356` |
| `Rule created` | 规则已创建 | toast 成就句 | `apps/web/src/components/detections/RuleEditor.tsx:377` |
| `Rule saved` | 规则已保存 | toast 成就句；save=保存 | `apps/web/src/components/detections/RuleEditor.tsx:381` |
| `Backend unavailable — your changes were not persisted.` | 后端不可用——您的修改未保存。 | §1.4 错误句；persisted=保存（未落库） | `apps/web/src/components/detections/RuleEditor.tsx:392` |
| `Delete this rule? This cannot be undone.` | 删除此规则？此操作无法撤销。 | 浏览器 `confirm()` 的提示，是一个句子而非按钮标签 | `apps/web/src/components/detections/RuleEditor.tsx:401` |
| `Rule deleted` | 规则已删除 | toast 成就句 | `apps/web/src/components/detections/RuleEditor.tsx:404` |
| `Could not delete rule` | 无法删除规则 | §1.4 错误句模板 | `apps/web/src/components/detections/RuleEditor.tsx:408` |
| `Rule name is required to propose a change` | 提交提案需要填写规则名称 | 校验提示；补出「填写规则名称」这一动作 | `apps/web/src/components/detections/RuleEditor.tsx:420` |
| `Proposal passed eval — ready for review` | 提案已通过评测——可供复核 | eval=评测、review=复核（与「研判」区分） | `apps/web/src/components/detections/RuleEditor.tsx:492` |
| `Proposal failed eval — MITRE accuracy regression vs. active baseline` | 提案未通过评测——MITRE 准确率相对生效基线回退 | regression=回退、baseline=基线；MITRE 保留原文（§1.2.1） | `apps/web/src/components/detections/RuleEditor.tsx:495` |
| `Proposal queued. The benchmark result could not be recorded.` | 提案已进入队列，但基准结果未能记录。 | benchmark=基准；两句话各自成句 | `apps/web/src/components/detections/RuleEditor.tsx:501` |
| `Could not create proposal: {detail}` | 无法创建提案：{detail} | `{detail}` 逐字保留；`Could not …` → 无法… | `apps/web/src/components/detections/RuleEditor.tsx:507` |
| `Could not create proposal` | 无法创建提案 | §1.4 错误句模板（无原因分支） | `apps/web/src/components/detections/RuleEditor.tsx:508` |
| `← Detection rules` | ← 检测规则 | 箭头保留原样（§6.10） | `apps/web/src/components/detections/RuleEditor.tsx:528` |
| `Editing…` | 正在编辑… | 进行态（§1.4）；编辑中的占位标题 | `apps/web/src/components/detections/RuleEditor.tsx:532` |
| `Creating proposal…` | 正在创建提案… | 提案按钮四态之一（英文是四个独立字符串） | `apps/web/src/components/detections/RuleEditor.tsx:555` |
| `Running eval harness…` | 正在运行评测… | 同上；eval harness=评测 | `apps/web/src/components/detections/RuleEditor.tsx:556` |
| `Attaching verdict…` | 正在附加结论… | 同上；verdict=结论 | `apps/web/src/components/detections/RuleEditor.tsx:557` |
| `Propose for review` | 提交复核 | 按钮；tooltip 是更长的 `Queue a proposal for evaluation and review`（§3.2） | `apps/web/src/components/detections/RuleEditor.tsx:559` |
| `Create rule` | 创建规则 | 按钮；与 `New rule`=新建规则 同译 | `apps/web/src/components/detections/RuleEditor.tsx:570` |
| `Save` | 保存 | 与官方 `common.save`=保存 同译，但属 fork 私有 key（§1.3） | `apps/web/src/components/detections/RuleEditor.tsx:570` |
| `Eval passed — proposal ready for review` | 评测通过——提案可供复核 | 评测结论句；passed=通过 | `apps/web/src/components/detections/RuleEditor.tsx:602` |
| `Eval failed — MITRE accuracy regression` | 评测未通过——MITRE 准确率回退 | 评测结论句；failed=未通过、regression=回退 | `apps/web/src/components/detections/RuleEditor.tsx:603` |
| `View in proposal queue →` | 在提案队列中查看 → | 箭头保留原样（§6.10） | `apps/web/src/components/detections/RuleEditor.tsx:609` |
| `Candidate MITRE` | 候选 MITRE | MITRE 保留原文（§1.2.1）；candidate=候选 | `apps/web/src/components/detections/RuleEditor.tsx:618` |
| `Baseline MITRE` | 基线 MITRE | 同上；baseline=基线 | `apps/web/src/components/detections/RuleEditor.tsx:626` |
| `Gate` | 门槛 | 判定卡里的阈值瓦片（与 `Runtime`=耗时 成对） | `apps/web/src/components/detections/RuleEditor.tsx:643` |
| `Runtime` | 耗时 | 取「耗时」以免读作「运行时长/在线时长」 | `apps/web/src/components/detections/RuleEditor.tsx:651` |
| `GitHub PR` | GitHub PR 链接 | GitHub 是产品名（§6.8）；补「链接」使中文读作标签 | `apps/web/src/components/detections/RuleEditor.tsx:664` |
| `Ask AiSOC about this rule` | 就此规则询问 AiSOC | 助手栏 eyebrow；AiSOC 是产品名（§6.8） | `apps/web/src/components/detections/RuleEditor.tsx:703` |
| `Hide no-code builder` | 隐藏无代码构建器 | 按钮；builder=构建器 | `apps/web/src/components/detections/RuleEditor.tsx:737` |
| `No-code builder` | 无代码构建器 | 按钮（展开态）；与上条同词 | `apps/web/src/components/detections/RuleEditor.tsx:737` |
| `Sigma generated — review, test, and propose it below` | 已生成 Sigma——请在下方复核、测试并提交提案 | toast 成就句；Sigma 是检测语言名，保留原文（§6.3） | `apps/web/src/components/detections/RuleEditor.tsx:747` |
| `Built-in rule` | 内置规则 | 只读提示的标题；直译兜底 | `apps/web/src/components/detections/RuleEditor.tsx:756` |
| `The detection engine loads this rule’s logic from the compiled corpus, so the body below is read-only — an edit here would be stored and never run. Disabling it, or changing its severity, applies to this tenant and reaches the engine on its next overlay reload. Review proposals are available for custom rules.` | 检测引擎从已编译的语料加载此规则的逻辑，因此下方正文为只读——在此修改只会被存储而永远不会运行。停用它或更改其严重级别，会对本租户生效，并在引擎下一次重载叠加层时送达。复核提案仅对自定义规则可用。 | 组件写的 `rule&rsquo;s` 先解码为 `’` 再作为 key（§1.3 逐字）；read-only=只读 | `apps/web/src/components/detections/RuleEditor.tsx:764` |
| `detection logic` | 检测逻辑 | 逻辑区标题的后半句 | `apps/web/src/components/detections/RuleEditor.tsx:780` |
| ` (read-only)` | （只读） | 前导空格属英文句；中文全角括号前不留空格（§1.2.6） | `apps/web/src/components/detections/RuleEditor.tsx:781` |
| `{count} lines` | {count} 行 | 计数占位 + 量词「行」 | `apps/web/src/components/detections/RuleEditor.tsx:783` |
| `Test against a sample event` | 用样例事件测试 | §3.2 既有条目；本批为 `RuleEditor.tsx` 的第二来源（补 `also` 行，不另立 key） | `apps/web/src/components/detections/RuleEditor.tsx:818` |
| `Paste a JSON event and evaluate this rule before going live.` | 粘贴一条 JSON 事件，在上线前评估此规则。 | JSON 保留原文（§1.2.1） | `apps/web/src/components/detections/RuleEditor.tsx:821` |
| `Evaluating…` | 正在评估… | 进行态（§1.4） | `apps/web/src/components/detections/RuleEditor.tsx:832` |
| `Run test` | 运行测试 | 按钮；与 `Run backtest`=运行回测 同族 | `apps/web/src/components/detections/RuleEditor.tsx:832` |
| `Sample event (JSON)` | 样例事件（JSON） | 样例事件（§5 P-12）；JSON 保留原文 | `apps/web/src/components/detections/RuleEditor.tsx:857` |
| `Result` | 结果 | 直译兜底（结果栏标题） | `apps/web/src/components/detections/RuleEditor.tsx:857` |
| `Click “Run test” to evaluate the rule.` | 点击“运行测试”以评估此规则。 | `&ldquo;`/`&rdquo;` 解码为全角引号后作为 key（§1.2.7、§1.3） | `apps/web/src/components/detections/RuleEditor.tsx:862` |
| `Matched {count} events` | {count} 条事件命中 | 计数占位；复数条 | `apps/web/src/components/detections/RuleEditor.tsx:869` |
| `Matched {count} event` | {count} 条事件命中 | 上条的单数孪生 | `apps/web/src/components/detections/RuleEditor.tsx:870` |
| `No match — rule did not fire on this sample.` | 未命中——本规则未在此样例上触发。 | fire=触发（与 §3.2 `Last fired`=最近触发 同词） | `apps/web/src/components/detections/RuleEditor.tsx:879` |
| `Backtest over history` | 基于历史回测 | §3.2 既有条目；本批为 `RuleEditor.tsx` 的第二来源（补 `also` 行，不另立 key） | `apps/web/src/components/detections/RuleEditor.tsx:887` |
| `days` | 天数 | 日期输入前的标签；单用「天」在没有数字时会读成量词，故取「天数」 | `apps/web/src/components/detections/RuleEditor.tsx:890` |
| `Running…` | 正在运行… | 进行态（§1.4） | `apps/web/src/components/detections/RuleEditor.tsx:912` |
| `Run backtest` | 运行回测 | 按钮；backtest=回测 | `apps/web/src/components/detections/RuleEditor.tsx:912` |
| `Save the rule to backtest it against real historical events.` | 保存规则后，即可对真实历史事件回测。 | 直译兜底；先保存后回测 | `apps/web/src/components/detections/RuleEditor.tsx:919` |
| `Run a backtest to see how many past events this rule would have fired on.` | 运行回测，即可看到此规则在过去会触发多少次。 | 直译兜底；回测的用途说明 | `apps/web/src/components/detections/RuleEditor.tsx:923` |
| `Would fire on` | 会有 | 按强调计数的 `<span>` 拆出的前半句（`会有 12 条命中…`） | `apps/web/src/components/detections/RuleEditor.tsx:931` |
| `of {total} event ({rate}% hit-rate) over the last {days}d.` | 条命中，占 {total} 条事件（{rate}% 命中率），最近 {days} 天。 | 拆句后半句；`d` 展开为「天」，中文在该位置没有日缩写 | `apps/web/src/components/detections/RuleEditor.tsx:936` |
| `of {total} events ({rate}% hit-rate) over the last {days}d.` | 条命中，占 {total} 条事件（{rate}% 命中率），最近 {days} 天。 | 上条的复数孪生 | `apps/web/src/components/detections/RuleEditor.tsx:941` |
| `What does this rule catch? Why does it matter? Link to threat intel if useful.` | 此规则抓什么？为什么重要？如有需要可附上威胁情报链接。 | 占位提示；threat intel=威胁情报 | `apps/web/src/components/detections/RuleEditor.tsx:974` |
| `Severity` | 严重级别 | 官方 `alerts.severity`=严重级别 | `apps/web/src/components/detections/RuleEditor.tsx:979` |
| `Fixtures` | 样例事件 | §5 P-12 定版：fixtures=样例事件，与 `Test against a sample event` 同词根 | `apps/web/src/components/detections/RuleEditor.tsx:1001` |
| `Events this rule must fire on and must stay silent on. Needed before it can be enabled; every edit is checked against them.` | 此规则必须触发、且必须保持静默的事件。启用前需要先有样例事件；每次修改都会对照它们校验。 | 样例事件的说明句；fire=触发、silent=保持静默 | `apps/web/src/components/detections/RuleEditor.tsx:1002` |
| `Enabled — running live` | 已启用——正在实时运行 | 状态按钮；running live=正在实时运行 | `apps/web/src/components/detections/RuleEditor.tsx:1022` |
| `Disabled — not running` | 已停用——未运行 | 状态按钮；not running=未运行 | `apps/web/src/components/detections/RuleEditor.tsx:1022` |
| `Tag the techniques (e.g. T1059.001) this rule covers.` | 标记此规则覆盖的技术（如 T1059.001）。 | 技术编号是示例值，保留原样（§6.2） | `apps/web/src/components/detections/RuleEditor.tsx:1042` |
| `Tags` | 标签 | 直译兜底（表单分区标签） | `apps/web/src/components/detections/RuleEditor.tsx:1057` |
| `Updated` | 更新时间 | 与 `Created`=创建时间（B1a）成对 | `apps/web/src/components/detections/RuleEditor.tsx:1080` |
| `total hits` | 次累计命中 | 计数在独立 `<span>` 里；单位短语取「次累计命中」 | `apps/web/src/components/detections/RuleEditor.tsx:1090` |
| `Critical` | 严重 | 官方 `severity.critical`=严重；`SEVERITY_LABEL` 只做枚举→显示值映射 | `apps/web/src/components/detections/DetectionsView.tsx:141` |
| `High` | 高危 | 官方 `severity.high`=高危 | `apps/web/src/components/detections/DetectionsView.tsx:142` |
| `Medium` | 中危 | 官方 `severity.medium`=中危 | `apps/web/src/components/detections/DetectionsView.tsx:143` |
| `Low` | 低危 | 官方 `severity.low`=低危 | `apps/web/src/components/detections/DetectionsView.tsx:144` |
| `Info` | 信息 | 官方 `severity.info`=信息（§5 P-06）；卡片徽标可出现第五档 | `apps/web/src/components/detections/DetectionsView.tsx:145` |

#### 3.2b 批次 B2b：detections 目录与覆盖视图（247 条，2026-12-31）

本批整文件接线 `components/detections/` 下剩余的八个视图：社区检测目录 `DetectionCatalog.tsx`（19 条）、
MITRE 覆盖矩阵 `CoverageView.tsx`（30 条）、规则热力图 `MitreRuleHeatmap.tsx`（14 条）、调优工作台
`RuleTuningView.tsx`（51 条）、提案队列 `DetectionProposalsView.tsx`（47 条）、AI 威胁覆盖
`AiThreatCoverageView.tsx`（15 条）、威胁情报缺口 `ThreatInformedView.tsx`（32 条）、置信度面板
`ConfidenceTrends.tsx`（29 条），八文件 237 条，加 B2a 遗留补登 4 条，先落表 241 行。

派单口径的 243 处登记点已含这 4 条，而且 `Search rules…`（`DetectionCatalog.tsx:329`、
`RuleTuningView.tsx:483`）与 `Loading coverage…`（`CoverageView.tsx:81`、
`AiThreatCoverageView.tsx:116`）两个句子各在两个文件出现一次、按 key 只登一行（第二条调用点走
`also:`），去重后 241 行。收尾复核按调用点复扫，又发现 6 个 key 组件里早已是 `t2(...)` 调用、
首轮按文件登记时漏项，已在表末补登（见下条），本表最终 247 行、`enFull.ts` 由 900 条增至 1147 条：
243 登记点 − 2 重复合并 + 6 补登 = 247 行。

登记口径：

- **B2a 遗留补登 4 条在表末**：` — {count} not found`（`DetectionsView.tsx:396`）、
  `No rules updated — {count} were not found.`（同文件 `:400`）、`Could not update rules`（同文件 `:408`）、
  `Queue a proposal for evaluation and review`（`RuleEditor.tsx:553`）。B2a 按 150 条批次口径查明后留待本批补齐；
  末句的中文早在 §3.2 定版为「提交提案以供评估与复核」，本批只是把它落到真实调用行——§3.2 记的 `:525` 与
  §3.2a 记的 `:550` 都不是 `t2(` 调用点，正确行号是 `:553`。
- **复用既有 key 4 条，不重复登记**：`Search`（`DetectionCatalog.tsx:336`）、`All severities`、
  `not measured`（`RuleTuningView.tsx:704`，`DetectionProposalsView.tsx:87`、`:97`、`:107`、`:115`）、
  `active`（`ConfidenceTrends.tsx:198`）四个句子在此前批次已有词条，本批直接沿用，中文不另立。
- **B2a 导语订正**：`enFull.ts` 的 B2a 分组导语原文把这批句子一并说成「§3.2 既有条目」，实际其中十二条
  是更早批次已入库的 key 复用（`Detection rules`、`Enabled`、`Disabled`、`Enable`、`Disable`、`Delete`、
  `Description`、`Status`、`Created`、`Saving…`、`Not saved: {reason}`、`Name||object`），而
  `Could not load detection rules`、`No detection rules yet`、`Clear filters`、`Test against a sample event`、
  `Backtest over history` 五条虽在 §3.2／§3.6 早已定版中文，词条本身是 B2a 首次入库；`Queue a proposal for
  evaluation and review` 同样定版在前、入库在后（B2b）。导语已按此改写，免得后人误以为这几条在 B2a 之前
  就已躺在目录里。
- **两处按元素拆句**（`CoverageView.tsx:90-96`、`:109-113`）：`Could not load ` + `<code>marketplace/index.json</code>` +
  `. Run ` + `<code>python3 scripts/build_marketplace.py</code>` + ` to generate it.` 切成三段；
  `Live coverage matrix derived from ` + `<code>marketplace/index.json</code>` + `. Counts reflect … 切成两段。
  路径与脚本名原样保留（§6.5／§6.6），JSX 供给的空格留在组件里、不进 key（§1.3）。
- **单复数孪生**：`{count} technique`/`techniques`、`{count} gap`/`gaps`、`{count} rule`/`rules`、
  `{count} connected source`/`sources`、`{id} — {count} rule`/`rules`、`{count} rule for ATT&CK {id} …`/
  `{count} rules for ATT&CK {id} …` 各自是两个英文 key；中文不分单复数，每对同值。`1 rule` 这类字面量同理单列。
- **API 小写枚举先映射成显示词再取词**：`LEVEL_LABEL`（`DetectionCatalog.tsx:47`）把 `informational` 等
  五个值映射为 `Informational`／`Low`／… 之后再 `t2`，所以入库的是显示词、不是裸小写值；`Informational`
  =信息按 §5 P-06 与 `Info`=信息 同词。`TIER_LABEL`（`CoverageView.tsx:42`）、提案状态表
  （`DetectionProposalsView.tsx:29`）、严重度（`RuleTuningView.tsx`）同法；`humanizeTactic()` 的产出与
  `Unmapped`=未映射 也先落词再 `t2`（`MitreRuleHeatmap.tsx:268`、`ConfidenceTrends.tsx`）。
- **实体解码一次**：`ATT&amp;CK` 与 `Couldn&apos;t` 进目录时已解码为 `ATT&CK`、`Couldn't`（§6.5）。
- **`Review stale`=复查长期未触发**（§5 P-04 规则侧口径），不取连接器侧的「过期」。
- **`Name` 走既有 ctx**：目录排序项 `t2('Name', undefined, 'object')`（`DetectionCatalog.tsx:374`）标的是
  对象（规则）的名称、不是人的姓名，§4.1 已补登这个位置，没有新增 ctx。
- **收尾补登 6 条（表末六行）**：`Informational`（`DetectionCatalog.tsx:361`）、
  `Detection Catalog`（同文件 `:311`）、`Detection proposals`（`DetectionProposalsView.tsx:304`）、
  `Refresh`（`RuleTuningView.tsx:262`）、`Reset filters`（同文件 `:547`）、`Confidence`（同文件 `:581`）。
  六条在组件里都是既有的 `t2(...)` 调用，首轮按文件登记时漏项；`Informational` 的中文按 §5 P-06 定版
  （与 `Info`=信息 同词）。P-06 记的 `DetectionCatalog.tsx:346` 是该文件的产品映射行、不是 `t2(`
  调用点，正确行号是 `:361`；§3.2 里 `Confidence`／`Detection Catalog`／`Detection proposals` 三行与
  §3.6 里 `Refresh`／`Reset filters` 两行记的首扫行号同样偏早，本批不动旧行，以本节表末补登的实扫行号为准。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `No content available` | 暂无内容 | 展开详情时后端未返回正文的兜底 | `apps/web/src/components/detections/DetectionCatalog.tsx:130` |
| `Failed to load rule content.` | 无法加载规则内容。 | §1.4 错误句模板 | `apps/web/src/components/detections/DetectionCatalog.tsx:132` |
| `No description provided.` | 未提供说明。 | 空描述兜底 | `apps/web/src/components/detections/DetectionCatalog.tsx:153` |
| `No ratings` | 暂无评分 | 评价数为 0 时的占位 | `apps/web/src/components/detections/DetectionCatalog.tsx:175` |
| `{count} installs` | {count} 次安装 | 计数占位；安装量量词取「次」 | `apps/web/src/components/detections/DetectionCatalog.tsx:178` |
| `by {name}` | 作者：{name} | 作者署名；name 是规则作者（数据） | `apps/web/src/components/detections/DetectionCatalog.tsx:198` |
| `✓ Installed` | ✓ 已安装 | 按钮已完成态；`✓` 原样保留（§6.10） | `apps/web/src/components/detections/DetectionCatalog.tsx:209` |
| `Install Rule` | 安装规则 | 按钮（无 `✓` 的版本是另一个 key） | `apps/web/src/components/detections/DetectionCatalog.tsx:209` |
| `Could not load the detection catalog.` | 无法加载检测目录。 | §1.4 错误句模板 | `apps/web/src/components/detections/DetectionCatalog.tsx:276` |
| `Browse and install community Sigma detection rules for your SOC.` | 浏览并安装社区 Sigma 检测规则，供您的 SOC 使用。 | Sigma 是检测语言名，保留原文（§6.3）；SOC 按 §1.2.1 保留 | `apps/web/src/components/detections/DetectionCatalog.tsx:313` |
| `{count} rules` | {count} 条规则 | 计数占位；量词取「条」 | `apps/web/src/components/detections/DetectionCatalog.tsx:317` |
| `Search rules…` | 搜索规则… | 搜索框占位；`…` 原样（§1.2.8）；两个文件同一句，按 key 只登一次 | `apps/web/src/components/detections/DetectionCatalog.tsx:329`、`RuleTuningView.tsx:483` |
| `All Products` | 全部产品 | 产品筛选首项 | `apps/web/src/components/detections/DetectionCatalog.tsx:345` |
| `All Levels` | 全部级别 | 级别筛选首项 | `apps/web/src/components/detections/DetectionCatalog.tsx:356` |
| `Popular` | 热门 | 排序按钮（按安装量） | `apps/web/src/components/detections/DetectionCatalog.tsx:374` |
| `Top Rated` | 评分最高 | 排序按钮（按评分） | `apps/web/src/components/detections/DetectionCatalog.tsx:374` |
| `Loading detection catalog…` | 正在加载检测目录… | §1.4 加载句式 + `…` | `apps/web/src/components/detections/DetectionCatalog.tsx:383` |
| `No detection rules found.` | 未找到检测规则。 | 空结果态（有筛选条件时也走这一句） | `apps/web/src/components/detections/DetectionCatalog.tsx:401` |
| `Publish rules with` | 发布规则需运行 | 后半截是 CLI 命令（§6.5）不翻，故在行内 `<code>` 前切断 | `apps/web/src/components/detections/DetectionCatalog.tsx:403` |
| `Loading coverage…` | 正在加载覆盖情况… | §1.4 加载句式；两个文件同一句，按 key 只登一次 | `apps/web/src/components/detections/CoverageView.tsx:81`、`AiThreatCoverageView.tsx:116` |
| `MITRE ATT&CK coverage` | MITRE ATT&CK 覆盖 | §3.2 既有条目；本批首次入库 | `apps/web/src/components/detections/CoverageView.tsx:88` |
| `Could not load` | 无法加载 | 拆句之一：反引号路径是独立 `<code>` 节点（§6.6） | `apps/web/src/components/detections/CoverageView.tsx:90` |
| `. Run` | 。请运行 | 拆句之二；英文句逗号在中文断开处换全角句号 | `apps/web/src/components/detections/CoverageView.tsx:92` |
| `to generate it.` | 生成该文件。 | 拆句之三 | `apps/web/src/components/detections/CoverageView.tsx:96` |
| `Live coverage matrix derived from` | 基于以下文件实时生成的覆盖矩阵： | 拆句之一 | `apps/web/src/components/detections/CoverageView.tsx:109` |
| `. Counts reflect detection rules and playbooks with at least one mapped MITRE technique. Sub-techniques inherit their parent tactic.` | 。计数包含至少映射了一项 MITRE 技术的检测规则与剧本。子技术沿用其父技术的战术。 | 拆句之二；playbook=剧本（§2）、tactic=战术（§3.2） | `apps/web/src/components/detections/CoverageView.tsx:111` |
| `AI threat coverage: MITRE ATLAS and the OWASP Top 10 for LLM Applications` | AI 威胁覆盖：MITRE ATLAS 与 OWASP LLM 应用 Top 10 | 链接文案；框架名保留原文（§6.2） | `apps/web/src/components/detections/CoverageView.tsx:117` |
| `Techniques tagged` | 已标记技术 | §3.2 既有条目 | `apps/web/src/components/detections/CoverageView.tsx:168` |
| `on executable rules, across all tiers` | 统计对象为可执行规则，覆盖全部层级 | 卡片副文；executable=可执行（§3.2） | `apps/web/src/components/detections/CoverageView.tsx:170` |
| `on executable rules in {tier} tier ({count} shown)` | 统计对象为 {tier} 层的可执行规则（已显示 {count} 项） | `{tier}` 的值由 `TIER_LABEL` 先翻再传，语言侧只放已翻好的层名 | `apps/web/src/components/detections/CoverageView.tsx:171` |
| `Native` | 原生 | 三档层名之一；与 `Native (stable)`=「原生（稳定）」同词根 | `apps/web/src/components/detections/CoverageView.tsx:42` |
| `Imported` | 已导入 | §3.2 既有条目 | `apps/web/src/components/detections/CoverageView.tsx:42` |
| `Community` | 社区 | §3.2 既有条目 | `apps/web/src/components/detections/CoverageView.tsx:42` |
| `Executable rules` | 可执行规则 | §3.2 既有条目 | `apps/web/src/components/detections/CoverageView.tsx:181` |
| `loaded by the engine, of {count} on disk` | 由引擎加载，磁盘上共 {count} 条 | 卡片副文；engine=引擎（§3.2a） | `apps/web/src/components/detections/CoverageView.tsx:182` |
| `Rules with MITRE` | 带 MITRE 标记的规则 | 卡片标题；MITRE 保留原文 | `apps/web/src/components/detections/CoverageView.tsx:185` |
| `across the whole library, not only what runs` | 统计整个规则库，不限于实际运行的部分 | 卡片副文；library=规则库（§3.2a） | `apps/web/src/components/detections/CoverageView.tsx:186` |
| `Detection rules on disk` | 磁盘上的检测规则 | 卡片标题 | `apps/web/src/components/detections/CoverageView.tsx:190` |
| `Not loaded` | 未加载 | 卡片标题（隔离规则的口径） | `apps/web/src/components/detections/CoverageView.tsx:210` |
| `on disk for provenance and coverage mapping; no evaluator here, so they never fire` | 保存在磁盘上用于溯源与覆盖映射；此处没有评测器，因此它们从不触发 | 卡片副文；provenance=溯源、evaluator=评测器（§3.2a） | `apps/web/src/components/detections/CoverageView.tsx:211` |
| `All tiers` | 全部层级 | 层级筛选首项；与 `All`=全部 同族 | `apps/web/src/components/detections/CoverageView.tsx:254` |
| `Native (stable)` | 原生（稳定） | §3.2 既有条目 | `apps/web/src/components/detections/CoverageView.tsx:255` |
| `Heatmap intensity = number of rules covering the technique:` | 热力图深浅＝覆盖该技术的规则数量： | 图例说明；`=` 换全角「＝」 | `apps/web/src/components/detections/CoverageView.tsx:286` |
| `1 rule` | 1 条规则 | 图例第一档；数字是文案的一部分，不改成占位符 | `apps/web/src/components/detections/CoverageView.tsx:289` |
| `No techniques covered for this tier yet.` | 该层级尚无已覆盖的技术。 | 空矩阵 | `apps/web/src/components/detections/CoverageView.tsx:314` |
| `{count} technique` | {count} 项技术 | 计数占位；单数条，技术量词取「项」 | `apps/web/src/components/detections/CoverageView.tsx:345` |
| `{count} techniques` | {count} 项技术 | 上条的复数孪生；中文不分单复数 | `apps/web/src/components/detections/CoverageView.tsx:345` |
| `{id} — {count} rule` | {id}——{count} 条规则 | 单元格 `title`；单数条，破折号「——」 | `apps/web/src/components/detections/CoverageView.tsx:372` |
| `{id} — {count} rules` | {id}——{count} 条规则 | 上条的复数孪生 | `apps/web/src/components/detections/CoverageView.tsx:372` |
| `Couldn't load detection coverage` | 无法加载检测覆盖 | ErrorState 标题（§1.4） | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:98` |
| `The detection service didn't respond. Try reloading once it's back.` | 检测服务没有响应。待其恢复后请重新加载。 | ErrorState 描述；§1.4「先承认现象、再给出路」 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:99` |
| `No MITRE-mapped rules yet` | 尚无映射到 MITRE 的规则 | 空态标题（§1.4「尚无X」） | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:109` |
| `Once your detection rules carry MITRE ATT&CK tactic and technique tags, they'll appear here grouped by kill-chain phase.` | 当您的检测规则带上 MITRE ATT&CK 战术与技术标签后，就会按杀伤链阶段分组显示在这里。 | kill-chain phase=杀伤链阶段（§5 P-10）；tactic=战术、technique=技术（§3.2） | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:110` |
| `Total rules` | 规则总数 | 摘要卡；与 `Total Rules`=规则总数 同译、两个 key | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:124` |
| `Enabled rules` | 已启用规则 | §3.2 既有条目 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:129` |
| `Techniques covered` | 已覆盖技术 | §3.2 既有条目 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:134` |
| `Disabled rules` | 已停用规则 | §3.2 既有条目 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:140` |
| `Unmapped` | 未映射 | `humanizeTactic` 对未标注战术的兜底 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:268` |
| `{active} enabled / {total} total` | {active} 条已启用 / 共 {total} 条 | 单元格 `title` 片段；两个占位逐字保留 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:177` |
| `{count} disabled` | {count} 条已停用 | `title` 片段；与 `Disabled`=已停用 同词 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:182` |
| `No rules` | 无规则 | 空战术列的占位 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:198` |
| `Active rules:` | 生效规则： | 图例前缀；冒号改全角 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:210` |
| `tuning gap (rules disabled)` | 调优缺口（规则已停用） | §3.2 既有条目 | `apps/web/src/components/detections/MitreRuleHeatmap.tsx:221` |
| `All suggestions` | 全部建议 | 建议筛选首项 | `apps/web/src/components/detections/RuleTuningView.tsx:25` |
| `Add suppression` | 添加抑制 | §3.2 既有条目 | `apps/web/src/components/detections/RuleTuningView.tsx:27` |
| `Raise threshold` | 提高阈值 | 建议档：把阈值往上调 | `apps/web/src/components/detections/RuleTuningView.tsx:28` |
| `Tune confidence` | 调优置信度 | tuning 一律「调优」（§2） | `apps/web/src/components/detections/RuleTuningView.tsx:29` |
| `Review stale` | 复查长期未触发 | §5 P-04 规则侧 stale=长期未触发；不取「过期」（那是连接器侧） | `apps/web/src/components/detections/RuleTuningView.tsx:30` |
| `Healthy` | 健康 | 规则健康态；与摘要卡 `Healthy` 是同一个 key | `apps/web/src/components/detections/RuleTuningView.tsx:31` |
| `Acknowledged "{name}"` | 已确认“{name}” | toast 成就句；引号全角（§1.2.7） | `apps/web/src/components/detections/RuleTuningView.tsx:161` |
| `Applied "{action}" to "{name}"` | 已将“{action}”应用到“{name}” | toast；`{action}` 是已翻好的动作名 | `apps/web/src/components/detections/RuleTuningView.tsx:162` |
| `Action failed` | 操作失败 | toast 兜底（§1.4 现象直陈） | `apps/web/src/components/detections/RuleTuningView.tsx:169` |
| `Dismissed "{name}" from the workbench` | 已将“{name}”从工作台移除 | toast 成就句；workbench=工作台 | `apps/web/src/components/detections/RuleTuningView.tsx:183` |
| `Dismiss failed` | 移除失败 | toast 兜底；dismiss 在本页是「移除」 | `apps/web/src/components/detections/RuleTuningView.tsx:186` |
| `Auto-tune enabled on "{name}"` | 已对“{name}”启用自动调优 | toast 成就句；auto-tune=自动调优 | `apps/web/src/components/detections/RuleTuningView.tsx:203` |
| `Auto-tune disabled on "{name}"` | 已对“{name}”停用自动调优 | toast 成就句的否定面 | `apps/web/src/components/detections/RuleTuningView.tsx:204` |
| `Toggle failed` | 切换失败 | toast 兜底 | `apps/web/src/components/detections/RuleTuningView.tsx:208` |
| `Detection Tuning` | 检测调优 | §3.2 既有条目 | `apps/web/src/components/detections/RuleTuningView.tsx:241` |
| `Live tuning workbench for noisy or under-performing detection rules. Suggestions are scored from real false-positive rates, hit volume, and confidence — no more static dashboards.` | 面向高噪声或表现不佳检测规则的实时调优工作台。建议依据真实误报率、命中量与置信度打分——不再是静态仪表板。 | 误报率（§3.2）、dashboard=仪表板（§2）、破折号「——」 | `apps/web/src/components/detections/RuleTuningView.tsx:243` |
| `Refreshing…` | 正在刷新… | 进行态（§1.4） | `apps/web/src/components/detections/RuleTuningView.tsx:252` |
| `Updated {when}` | 更新于 {when} | `{when}` 由 `toLocaleTimeString` 生成（§1.2.3） | `apps/web/src/components/detections/RuleTuningView.tsx:255` |
| `Couldn't load tuning suggestions` | 无法加载调优建议 | ErrorState 标题（§1.4） | `apps/web/src/components/detections/RuleTuningView.tsx:306` |
| `The detection tuning service didn't respond. Try again or check the service status.` | 检测调优服务没有响应。请重试或检查服务状态。 | ErrorState 描述；「请」句式 | `apps/web/src/components/detections/RuleTuningView.tsx:307` |
| `No tuning suggestions right now` | 当前没有调优建议 | 空态标题（健康态） | `apps/web/src/components/detections/RuleTuningView.tsx:321` |
| `Try clearing filters or widening the search.` | 可尝试清除筛选或放宽搜索条件。 | 空态引导句（筛选态） | `apps/web/src/components/detections/RuleTuningView.tsx:325` |
| `All enabled rules are within healthy false-positive bounds. We will surface tuning suggestions automatically as the picture changes.` | 所有已启用规则的误报率都在健康区间内。情况变化后，调优建议会自动显示。 | 空态说明；先陈述现状，再说明后续（§1.1.3） | `apps/web/src/components/detections/RuleTuningView.tsx:326` |
| `Total Rules` | 规则总数 | 摘要卡标签；与 `Total rules`=规则总数 同译、两个 key | `apps/web/src/components/detections/RuleTuningView.tsx:394` |
| `Avg FP Rate` | 平均误报率 | `FP` 缩写不进中文（§3.2 `High FP rate`=误报率高 同口径） | `apps/web/src/components/detections/RuleTuningView.tsx:399` |
| `Auto-Tuned` | 已自动调优 | 摘要卡标签 | `apps/web/src/components/detections/RuleTuningView.tsx:421` |
| `{count} actionable` | {count} 条待处理 | 计数占位；actionable=待处理 | `apps/web/src/components/detections/RuleTuningView.tsx:396` |
| `{count} noisy rules` | {count} 条噪声规则 | 计数占位；noisy=噪声 | `apps/web/src/components/detections/RuleTuningView.tsx:401` |
| `{percent}% of population` | 占全量 {percent}% | 计数占位；百分号原样 | `apps/web/src/components/detections/RuleTuningView.tsx:414` |
| `rules opted in` | 已选择加入的规则 | 自动调优卡的副文 | `apps/web/src/components/detections/RuleTuningView.tsx:423` |
| `Search rules` | 搜索规则 | 搜索框的 aria-label（无省略号是另一个 key） | `apps/web/src/components/detections/RuleTuningView.tsx:484` |
| `Filter by suggestion` | 按建议筛选 | `sr-only` 标签 | `apps/web/src/components/detections/RuleTuningView.tsx:489` |
| `Filter by severity` | 按严重级别筛选 | `sr-only` 标签 | `apps/web/src/components/detections/RuleTuningView.tsx:505` |
| `Enabled only` | 仅已启用 | 复选框标签 | `apps/web/src/components/detections/RuleTuningView.tsx:527` |
| `Include dismissed` | 包含已移除 | 复选框标签；dismissed=已移除 | `apps/web/src/components/detections/RuleTuningView.tsx:537` |
| `Rule` | 规则 | 表头 | `apps/web/src/components/detections/RuleTuningView.tsx:577` |
| `Suggestion` | 建议 | 表头 | `apps/web/src/components/detections/RuleTuningView.tsx:578` |
| `FP Rate` | 误报率 | 表头；与行内 `FP rate`=误报率 分开（两个 key） | `apps/web/src/components/detections/RuleTuningView.tsx:579` |
| `Hits` | 命中次数 | 表头；与 `总命中` 口径同族 | `apps/web/src/components/detections/RuleTuningView.tsx:580` |
| `Auto-Tune` | 自动调优 | 表头（开关列） | `apps/web/src/components/detections/RuleTuningView.tsx:582` |
| `Dismissed` | 已移除 | 行内徽标；dismiss 在本页是「移除」 | `apps/web/src/components/detections/RuleTuningView.tsx:653` |
| ` • last hit {when}` |  • 最近命中 {when} | 行内副文；前导空格与 `•` 原样 | `apps/web/src/components/detections/RuleTuningView.tsx:665` |
| ` • never fired` |  • 从未触发 | 行内副文（无触发时间） | `apps/web/src/components/detections/RuleTuningView.tsx:668` |
| `of {count} decided` | 共 {count} 条已研判 | 误报率副文；decided=已研判（§3.2） | `apps/web/src/components/detections/RuleTuningView.tsx:699` |
| `Toggle auto-tune for {name}` | 切换“{name}”的自动调优 | 开关的 aria-label | `apps/web/src/components/detections/RuleTuningView.tsx:718` |
| `Rule is already disabled` | 规则已停用 | 按钮禁用态的 `title` | `apps/web/src/components/detections/RuleTuningView.tsx:743` |
| `Applying…` | 正在应用… | 进行态（§1.4） | `apps/web/src/components/detections/RuleTuningView.tsx:747` |
| `Acknowledging…` | 正在确认… | 进行态（§1.4） | `apps/web/src/components/detections/RuleTuningView.tsx:756` |
| `Acknowledge` | 确认 | 行内动作按钮 | `apps/web/src/components/detections/RuleTuningView.tsx:756` |
| `Dismissing…` | 正在移除… | 进行态（§1.4） | `apps/web/src/components/detections/RuleTuningView.tsx:765` |
| `Page {page} of {total} • {count} rules` | 第 {page} 页，共 {total} 页 • {count} 条规则 | 分页条；三个占位逐字保留，`•` 原样 | `apps/web/src/components/detections/RuleTuningView.tsx:807` |
| `Proposed` | 已提出 | 提案状态标签；toast 复用同一 key | `apps/web/src/components/detections/DetectionProposalsView.tsx:29` |
| `In review` | 复核中 | 提案状态标签；review=复核 | `apps/web/src/components/detections/DetectionProposalsView.tsx:30` |
| `Eval passed` | 评测通过 | 提案状态标签；eval=评测 | `apps/web/src/components/detections/DetectionProposalsView.tsx:32` |
| `Eval failed` | 评测未通过 | 提案状态标签 | `apps/web/src/components/detections/DetectionProposalsView.tsx:35` |
| `Approved` | 已批准 | 提案状态标签；toast 复用同一 key | `apps/web/src/components/detections/DetectionProposalsView.tsx:36` |
| `Rejected` | 已拒绝 | 提案状态标签；toast 复用同一 key | `apps/web/src/components/detections/DetectionProposalsView.tsx:37` |
| `Promoted` | 已提升 | 提案状态标签；promote=提升 | `apps/web/src/components/detections/DetectionProposalsView.tsx:38` |
| `Proposal metrics unavailable ({reason}).` | 提案指标不可用（{reason}）。 | 指标条降级文案；`{reason}` 承接服务端原因 | `apps/web/src/components/detections/DetectionProposalsView.tsx:60` |
| `Acceptance` | 通过率 | 指标瓦片：已通过/已决策 | `apps/web/src/components/detections/DetectionProposalsView.tsx:86` |
| `Decision latency` | 决策耗时 | 指标瓦片；latency 取「耗时」（§3.2a `Runtime` 同词） | `apps/web/src/components/detections/DetectionProposalsView.tsx:96` |
| `Backtest noise` | 回测噪声 | 指标瓦片；backtest=回测（§3.2） | `apps/web/src/components/detections/DetectionProposalsView.tsx:106` |
| `Gap → proposal` | 缺口 → 提案 | 指标瓦片；箭头原样（§6.10） | `apps/web/src/components/detections/DetectionProposalsView.tsx:115` |
| `{accepted} accepted / {decided} decided` | 已通过 {accepted} / 已决策 {decided} | 两个占位逐字保留 | `apps/web/src/components/detections/DetectionProposalsView.tsx:90` |
| `{hours}h median` | 中位数 {hours} 小时 | `h` 展开成「小时」，中文无小时缩写位 | `apps/web/src/components/detections/DetectionProposalsView.tsx:97` |
| `p90 {p90}h over {decided} decided` | p90 {p90} 小时，共 {decided} 条已决策 | `p90` 是分位名，保留原文；两个占位逐字保留 | `apps/web/src/components/detections/DetectionProposalsView.tsx:100` |
| `median would-fire rate · max {max} · {count} backtested` | 命中率中位数 · 最高 {max} · {count} 条已回测 | `·` 原样；两个占位逐字保留 | `apps/web/src/components/detections/DetectionProposalsView.tsx:110` |
| `Coverage gaps unavailable ({reason}).` | 覆盖缺口不可用（{reason}）。 | 缺口面板降级文案 | `apps/web/src/components/detections/DetectionProposalsView.tsx:133` |
| `Where your connected sources lack rules` | 已连接数据源缺少规则的位置 | 缺口面板标题 | `apps/web/src/components/detections/DetectionProposalsView.tsx:148` |
| `{count} gap` | {count} 个缺口 | 计数占位；单数条 | `apps/web/src/components/detections/DetectionProposalsView.tsx:151` |
| `{count} gaps` | {count} 个缺口 | 上条的复数孪生 | `apps/web/src/components/detections/DetectionProposalsView.tsx:151` |
| ` ranked over ` | ，来自  | 拆句中的介词短语；英文原有前后空格，中文用逗号收束 | `apps/web/src/components/detections/DetectionProposalsView.tsx:154` |
| `{count} connected source` | {count} 个已连接数据源 | 计数占位；单数条 | `apps/web/src/components/detections/DetectionProposalsView.tsx:155` |
| `{count} connected sources` | {count} 个已连接数据源 | 上条的复数孪生 | `apps/web/src/components/detections/DetectionProposalsView.tsx:155` |
| `Open the rule editor. This gap: {product} / {family}.` | 打开规则编辑器。此缺口：{product} / {family}。 | 链接的 `title`；两个占位是数据 | `apps/web/src/components/detections/DetectionProposalsView.tsx:182` |
| `Open rule editor` | 打开规则编辑器 | 缺口行的行动链接 | `apps/web/src/components/detections/DetectionProposalsView.tsx:187` |
| `This proposal carries no positive fixtures, so there is nothing to prove it fires on. Add one before approving.` | 此提案没有任何正样例事件，因而无法证明它会被触发。请在批准前添加一条。 | fixtures=样例事件（§5 P-12）；fire=触发 | `apps/web/src/components/detections/DetectionProposalsView.tsx:226` |
| `The candidate rule did not pass its own fixtures: it must fire on every positive and stay silent on every negative.` | 候选规则未通过自身的样例事件校验：它必须在每条正样例上触发，并在每条负样例上保持静默。 | candidate=候选（§3.2a）、silent=保持静默 | `apps/web/src/components/detections/DetectionProposalsView.tsx:241` |
| `Could not approve proposal` | 无法批准提案 | 把 `` `${decision}` `` 的英文动词拆成两个 key | `apps/web/src/components/detections/DetectionProposalsView.tsx:265` |
| `Could not reject proposal` | 无法拒绝提案 | 同上（拒绝分支） | `apps/web/src/components/detections/DetectionProposalsView.tsx:265` |
| `Promoted to active rule —` | 已提升为生效规则—— | toast 前半句，后半是 PR 链接 | `apps/web/src/components/detections/DetectionProposalsView.tsx:278` |
| `Open PR` | 打开 PR | toast 内的链接文字 | `apps/web/src/components/detections/DetectionProposalsView.tsx:285` |
| `Promoted to active rule` | 已提升为生效规则 | 无 PR 时的完整成就句 | `apps/web/src/components/detections/DetectionProposalsView.tsx:290` |
| `Promote blocked — check eval gate` | 提升被阻断——请检查评测门槛 | toast 错误句；gate=门槛（§3.2a） | `apps/web/src/components/detections/DetectionProposalsView.tsx:295` |
| `Detection-as-code lifecycle. Every proposal is graded by` | 检测即代码生命周期。每份提案都会由 | 拆句之一：中间是 `<code>run_evals.py</code>`（§6.5 不翻） | `apps/web/src/components/detections/DetectionProposalsView.tsx:307` |
| `and a ≥ 1pp MITRE accuracy regression vs. the active baseline blocks promotion to a live rule.` | 评测，且相对生效基线的 MITRE 准确率回退 ≥ 1pp 会阻止其提升为实时规则。 | 拆句之二；`≥`/`pp` 原样（§6.10） | `apps/web/src/components/detections/DetectionProposalsView.tsx:311` |
| `← Active rules` | ← 生效规则 | 返回链接；箭头原样（§6.10） | `apps/web/src/components/detections/DetectionProposalsView.tsx:321` |
| `Couldn't load proposals` | 无法加载提案 | ErrorState 标题（§1.4） | `apps/web/src/components/detections/DetectionProposalsView.tsx:357` |
| `The detection-as-code service didn't respond.` | 检测即代码服务没有响应。 | ErrorState 描述 | `apps/web/src/components/detections/DetectionProposalsView.tsx:358` |
| `No proposals yet` | 尚无提案 | 空态标题（§1.4「尚无X」） | `apps/web/src/components/detections/DetectionProposalsView.tsx:364` |
| `Proposals appear here as soon as someone POSTs to /api/v1/detection-proposals or imports a detection from the catalog with the eval gate enabled.` | 一旦有人向 /api/v1/detection-proposals 发起 POST，或从目录中导入检测规则并启用评测门槛，提案就会出现在这里。 | 空态说明；路径原样（§6.6） | `apps/web/src/components/detections/DetectionProposalsView.tsx:365` |
| `Regression` | 回退 | 评测卡：相对基线的回退 | `apps/web/src/components/detections/DetectionProposalsView.tsx:426` |
| `PASS` | 通过 | 评测门槛结论（与 `FAIL` 成对） | `apps/web/src/components/detections/DetectionProposalsView.tsx:450` |
| `FAIL` | 未通过 | 评测门槛结论的否定面 | `apps/web/src/components/detections/DetectionProposalsView.tsx:450` |
| `Approve` | 批准 | 按钮 | `apps/web/src/components/detections/DetectionProposalsView.tsx:463` |
| `Reject` | 拒绝 | 按钮 | `apps/web/src/components/detections/DetectionProposalsView.tsx:469` |
| `Promote → Active` | 提升为生效规则 | 按钮；箭头原样保留在英文侧，中文按动宾写法 | `apps/web/src/components/detections/DetectionProposalsView.tsx:478` |
| `View PR` | 查看 PR | PR 链接 | `apps/web/src/components/detections/DetectionProposalsView.tsx:500` |
| `Covered` | 已覆盖 | ATLAS/OWASP 条目的覆盖态 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:10` |
| `Through ATT&CK only` | 仅通过 ATT&CK | 间接覆盖态；`ATT&CK` 保留原文（§6.2） | `apps/web/src/components/detections/AiThreatCoverageView.tsx:11` |
| `Gap` | 缺口 | 无规则覆盖态 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:12` |
| `{covered} of {total} covered by a loaded rule` | 已由已加载规则覆盖 {covered}/{total} | 两个占位逐字保留 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:26` |
| `, {count} only through the ATT&CK technique ATLAS adapts` | ，另有 {count} 项仅通过 ATLAS 所对应的 ATT&CK 技术覆盖 | 条件片段，自带前导逗号 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:31` |
| `, {count} with no rule.` | ，{count} 项无规则。 | 条件片段的收尾句 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:35` |
| `{count} rule for ATT&CK {id}; none written for AI systems.` | 针对 ATT&CK {id} 有 {count} 条规则；尚无面向 AI 系统的规则。 | 单数条；`{id}` 是技术编号（§6.2） | `apps/web/src/components/detections/AiThreatCoverageView.tsx:62` |
| `{count} rules for ATT&CK {id}; none written for AI systems.` | 针对 ATT&CK {id} 有 {count} 条规则；尚无面向 AI 系统的规则。 | 上条的复数孪生 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:62` |
| `Not loaded: {names}` | 未加载：{names} | 未加载规则名单；`{names}` 是逗号拼接的数据 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:72` |
| `AI threat coverage` | AI 威胁覆盖 | §3.2 既有条目；本批首次入库 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:108` |
| `Which AI-specific threats the rules AiSOC loads detect. A technique counts as covered only by a loaded rule tagged for it. Coverage that comes only from a generic ATT&CK rule is shown separately.` | AiSOC 加载的规则能检测哪些 AI 专属威胁。一项技术只有在存在为其打标的已加载规则时才算被覆盖。仅由通用 ATT&CK 规则带来的覆盖会单独显示。 | 页面说明；逐句保留「先定义、再交代例外」的结构 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:110` |
| `Coverage could not be loaded: {reason}` | 无法加载覆盖情况：{reason} | 错误句；`{reason}` 承接 error.message | `apps/web/src/components/detections/AiThreatCoverageView.tsx:119` |
| `Framework` | 框架 | 单选组的 aria-label | `apps/web/src/components/detections/AiThreatCoverageView.tsx:128` |
| `Not directly covered only` | 仅显示未被直接覆盖的项 | 复选框标签；按动作读通，不逐词硬译 | `apps/web/src/components/detections/AiThreatCoverageView.tsx:147` |
| `source` | 来源 | 框架来源链接文字（链接地址不翻，§6.6） | `apps/web/src/components/detections/AiThreatCoverageView.tsx:154` |
| `Could not save the profile.` | 无法保存威胁画像。 | 保存失败兜底（§1.4） | `apps/web/src/components/detections/ThreatInformedView.tsx:67` |
| `Threat-informed coverage gaps` | 威胁情报驱动的覆盖缺口 | 页面标题；threat-informed=威胁情报驱动 | `apps/web/src/components/detections/ThreatInformedView.tsx:79` |
| `The ATT&CK techniques used by threat groups that target your sectors and countries, with no executable detection rule. Groups and their techniques come from MITRE ATT&CK; the sectors and countries they target come from the MISP galaxy. Both are pinned.` | 针对您所在行业与国家/地区的威胁组织所使用的 ATT&CK 技术，且尚无对应的可执行检测规则。组织及其技术来自 MITRE ATT&CK；其针对的行业与国家/地区来自 MISP galaxy。两者均已固定版本。 | 页面说明；`ATT&amp;CK` 解码一次（§6.5）、MISP galaxy 是产品/数据源名（§6.8） | `apps/web/src/components/detections/ThreatInformedView.tsx:81` |
| `Threat profile` | 威胁画像 | 区块 aria-label | `apps/web/src/components/detections/ThreatInformedView.tsx:87` |
| `Your threat profile` | 您的威胁画像 | 区块标题；「您」按 §1.1.1 | `apps/web/src/components/detections/ThreatInformedView.tsx:89` |
| `Couldn't load the threat profile.` | 无法加载威胁画像。 | 错误句（§1.4） | `apps/web/src/components/detections/ThreatInformedView.tsx:100` |
| `Sectors you operate in` | 您所在的行业 | 画像字段标签 | `apps/web/src/components/detections/ThreatInformedView.tsx:105` |
| `Countries you operate in` | 您所在的国家/地区 | 画像字段标签（`htmlFor` 指向的可见标签） | `apps/web/src/components/detections/ThreatInformedView.tsx:125` |
| `Remove {name}` | 移除“{name}” | 已选国家的删除按钮 aria-label | `apps/web/src/components/detections/ThreatInformedView.tsx:134` |
| `Add a country` | 添加国家/地区 | 输入框占位 | `apps/web/src/components/detections/ThreatInformedView.tsx:143` |
| `Only countries some profiled group is recorded targeting can be chosen.` | 只能选择已有画像中的组织被记录为针对的国家/地区。 | 可选范围的说明句 | `apps/web/src/components/detections/ThreatInformedView.tsx:166` |
| `Save profile` | 保存画像 | 按钮（保存中态是另一个 key `Saving…`） | `apps/web/src/components/detections/ThreatInformedView.tsx:176` |
| `No sector` | 未选择行业 | 画像为空的占位 | `apps/web/src/components/detections/ThreatInformedView.tsx:192` |
| `No country` | 未选择国家/地区 | 画像为空的占位 | `apps/web/src/components/detections/ThreatInformedView.tsx:193` |
| `Ranking…` | 正在排序… | 进行态（§1.4） | `apps/web/src/components/detections/ThreatInformedView.tsx:199` |
| `Couldn't load the ranking.` | 无法加载排序结果。 | 错误句（§1.4） | `apps/web/src/components/detections/ThreatInformedView.tsx:202` |
| `Summary` | 概要 | 统计格区块的 aria-label | `apps/web/src/components/detections/ThreatInformedView.tsx:208` |
| `Relevant groups` | 相关组织 | 统计格标签 | `apps/web/src/components/detections/ThreatInformedView.tsx:210` |
| `Techniques they use` | 它们使用的技术 | 统计格标签 | `apps/web/src/components/detections/ThreatInformedView.tsx:211` |
| `With an executable rule` | 已有可执行规则 | 统计格标签；executable=可执行（§3.2） | `apps/web/src/components/detections/ThreatInformedView.tsx:212` |
| `Weighted coverage` | 加权覆盖 | 统计格标签 | `apps/web/src/components/detections/ThreatInformedView.tsx:213` |
| `{count} of {total} groups have no recorded sector or country and are not ranked for anyone.` | {total} 个组织中有 {count} 个未记录行业或国家/地区，因而不会为任何人排序。 | 盲区声明；两个占位逐字保留 | `apps/web/src/components/detections/ThreatInformedView.tsx:222` |
| `Ranked techniques` | 已排序技术 | 表格区块的 aria-label | `apps/web/src/components/detections/ThreatInformedView.tsx:229` |
| `All techniques, gaps first` | 全部技术，缺口优先 | 勾选「同时显示已覆盖」后的标题 | `apps/web/src/components/detections/ThreatInformedView.tsx:233` |
| `Gaps ({count})` | 缺口（{count}） | 缺口标题；计数占位 | `apps/web/src/components/detections/ThreatInformedView.tsx:234` |
| `Show covered techniques too` | 同时显示已覆盖的技术 | 复选框标签 | `apps/web/src/components/detections/ThreatInformedView.tsx:238` |
| `Every technique these groups are recorded using has at least one executable rule.` | 这些组织被记录的每项技术都至少有一条可执行规则。 | 空态说明（表示已覆盖，不是加载失败） | `apps/web/src/components/detections/ThreatInformedView.tsx:243` |
| `Technique` | 技术 | 表头 | `apps/web/src/components/detections/ThreatInformedView.tsx:250` |
| `Score` | 分值 | 表头 | `apps/web/src/components/detections/ThreatInformedView.tsx:251` |
| `Groups using it` | 使用该技术的组织 | 表头 | `apps/web/src/components/detections/ThreatInformedView.tsx:253` |
| `none` | 无 | 无可执行规则时的单元格值 | `apps/web/src/components/detections/ThreatInformedView.tsx:266` |
| ` and {count} more` | ，另有 {count} 个 | 组织名单的省略后缀；前导空格属英文原句 | `apps/web/src/components/detections/ThreatInformedView.tsx:270` |
| `Couldn't load confidence trends` | 无法加载置信度趋势 | ErrorState 标题（§1.4） | `apps/web/src/components/detections/ConfidenceTrends.tsx:117` |
| `No rule has been scored yet` | 尚无规则被评分 | 空态标题（有规则但都未评分） | `apps/web/src/components/detections/ConfidenceTrends.tsx:133` |
| `No rules yet` | 尚无规则 | 空态标题（规则库为空） | `apps/web/src/components/detections/ConfidenceTrends.tsx:133` |
| `{count} rules are loaded by the detection engine and none carries a confidence score — the compiled corpus records a rule's logic, severity and ATT&CK mapping and nothing operational. Set a confidence on a rule, or author your own, and it appears here.` | 检测引擎已加载 {count} 条规则，但没有任何一条带有置信度评分——已编译语料只记录规则的逻辑、严重级别与 ATT&CK 映射，不含运行期信息。为某条规则设置置信度，或自行编写一条，它就会出现在这里。 | 空态说明；「计数占位 + 解释 + 出路」三段保留 | `apps/web/src/components/detections/ConfidenceTrends.tsx:136` |
| `Once you author or import a few detection rules, this view tracks how confident the library is per MITRE tactic and surfaces the weakest rules to tune first.` | 一旦您编写或导入若干检测规则，本视图会按 MITRE 战术跟踪规则库的置信度，并优先列出最需要调优的弱规则。 | 空态说明；tune=调优（§2） | `apps/web/src/components/detections/ConfidenceTrends.tsx:140` |
| `Avg confidence` | 平均置信度 | 摘要卡标签 | `apps/web/src/components/detections/ConfidenceTrends.tsx:156` |
| `Active {value}/100` | 生效规则 {value}/100 | 摘要卡副文；`/100` 是刻度，原样 | `apps/web/src/components/detections/ConfidenceTrends.tsx:159` |
| `Median` | 中位数 | 摘要卡标签 | `apps/web/src/components/detections/ConfidenceTrends.tsx:162` |
| `Active rules` | 生效规则 | 摘要卡标签；§3.2 `Active rules` 同词 | `apps/web/src/components/detections/ConfidenceTrends.tsx:170` |
| `Below trust gate` | 低于信任门槛 | 摘要卡标签；gate=门槛（§3.2a） | `apps/web/src/components/detections/ConfidenceTrends.tsx:176` |
| `< 60/100 confidence` | 置信度 < 60/100 | 摘要卡副文；`<` 与刻度原样 | `apps/web/src/components/detections/ConfidenceTrends.tsx:179` |
| `Confidence distribution` | 置信度分布 | 直方图区块标题与 aria-label（同一个 key 两处渲染） | `apps/web/src/components/detections/ConfidenceTrends.tsx:185` |
| `Active rules shown stacked on enabled rules` | 生效规则叠加显示在已启用规则之上 | 区块副标题（说明堆叠口径） | `apps/web/src/components/detections/ConfidenceTrends.tsx:193` |
| `Where the rule library sits today on the 0–100 confidence scale. Bars fill more darkly with their` | 规则库目前在 0–100 置信度刻度上的位置。柱条按其 | 拆句之一：中间是 `<em>active</em>` | `apps/web/src/components/detections/ConfidenceTrends.tsx:197` |
| `share so a tall but pale bar means many disabled rules in that band.` | 占比加深颜色，因此高而浅的柱条意味着该区间有很多已停用规则。 | 拆句之二 | `apps/web/src/components/detections/ConfidenceTrends.tsx:199` |
| `Average confidence by MITRE tactic` | 按 MITRE 战术统计的平均置信度 | 区块 aria-label | `apps/web/src/components/detections/ConfidenceTrends.tsx:214` |
| `Confidence by MITRE tactic` | 按 MITRE 战术的置信度 | 区块标题 | `apps/web/src/components/detections/ConfidenceTrends.tsx:219` |
| `Lower bars = tuning priority` | 柱条越低，越应优先调优 | 区块副标题；`=` 换成中文表述 | `apps/web/src/components/detections/ConfidenceTrends.tsx:222` |
| `Each row averages the confidence of every rule whose primary MITRE tactic falls in that column. Faded portion of each bar shows the gap between all rules and the *active* rules — wide gaps mean low-confidence rules have been disabled but never retired.` | 每一行取主 MITRE 战术落在该列的所有规则置信度的均值。每根柱条的浅色部分显示全部规则与“生效”规则之间的差距——差距越大，说明低置信度规则被停用了却从未退役。 | 英文用 `*active*` 做强调，中文按 §1.2.7 换成全角引号 | `apps/web/src/components/detections/ConfidenceTrends.tsx:226` |
| `No rules tagged with a MITRE tactic yet.` | 尚无标记了 MITRE 战术的规则。 | 按战术的空态 | `apps/web/src/components/detections/ConfidenceTrends.tsx:233` |
| `Lowest confidence` | 置信度最低 | 榜单标题（同时作 aria-label） | `apps/web/src/components/detections/ConfidenceTrends.tsx:246` |
| `Tune or retire — these rules are dragging the average down.` | 调优或退役——这些规则正在拉低均值。 | 榜单副标题；retire=退役 | `apps/web/src/components/detections/ConfidenceTrends.tsx:247` |
| `Highest confidence` | 置信度最高 | 榜单标题（同时作 aria-label） | `apps/web/src/components/detections/ConfidenceTrends.tsx:252` |
| `High-trust rules — copy their tradecraft when you author new coverage.` | 高可信规则——编写新覆盖时可以参考它们的做法。 | 榜单副标题；tradecraft=做法 | `apps/web/src/components/detections/ConfidenceTrends.tsx:253` |
| `No rules to show.` | 无可显示的规则。 | 榜单空态 | `apps/web/src/components/detections/ConfidenceTrends.tsx:376` |
| `{count} rules between {range} confidence, {active} active` | {count} 条规则置信度处于 {range} 区间，其中 {active} 条生效 | 直方图柱的 aria-label；三个占位逐字保留 | `apps/web/src/components/detections/ConfidenceTrends.tsx:284` |
| `{count} active` | {count} 条生效 | 直方图柱下方的生效计数 | `apps/web/src/components/detections/ConfidenceTrends.tsx:305` |
| `{active}/{total} active` | {active}/{total} 条生效 | 战术条的生效计数；两个占位逐字保留 | `apps/web/src/components/detections/ConfidenceTrends.tsx:345` |
| `FP rate` | 误报率 | 榜单行的指标名；与表头 `FP Rate` 是两个 key | `apps/web/src/components/detections/ConfidenceTrends.tsx:431` |
| ` — {count} not found` | ——{count} 条未找到 | 批量结果的差额后缀；英文前导空格不进中文值 | `apps/web/src/components/detections/DetectionsView.tsx:396` |
| `No rules updated — {count} were not found.` | 未更新任何规则——有 {count} 条未找到。 | 全部命中失败时的 toast | `apps/web/src/components/detections/DetectionsView.tsx:400` |
| `Could not update rules` | 无法更新规则 | §1.4 错误句模板（复数版本） | `apps/web/src/components/detections/DetectionsView.tsx:408` |
| `Queue a proposal for evaluation and review` | 提交提案以供评估与复核 | §3.2 定版；B2a 已接线但未入库，本批补登 | `apps/web/src/components/detections/RuleEditor.tsx:553` |
| `Informational` | 信息 | §5 P-06 定版（`Info`=信息 同词）；首轮行扫漏登，本批补登 | `apps/web/src/components/detections/DetectionCatalog.tsx:361` |
| `Detection Catalog` | 检测目录 | §3.2 既有条目（官方 `nav.detectionCatalog`）；本批补登 | `apps/web/src/components/detections/DetectionCatalog.tsx:311` |
| `Detection proposals` | 检测提案 | §3.2 既有条目（detection-as-code 的 proposal 走「提案」）；本批补登 | `apps/web/src/components/detections/DetectionProposalsView.tsx:304` |
| `Refresh` | 刷新 | §3.6 既有条目（直译兜底）；本批补登 | `apps/web/src/components/detections/RuleTuningView.tsx:262` |
| `Reset filters` | 重置筛选 | §3.6 既有条目（与 `Clear filters` 两个 key，中文也分开）；本批补登 | `apps/web/src/components/detections/RuleTuningView.tsx:547` |
| `Confidence` | 置信度 | §3.2 既有条目（置信度，不写「可信度」以免与 trust 混）；本批补登 | `apps/web/src/components/detections/RuleTuningView.tsx:581` |


#### 3.2c 批次 B2c：detections 作业面板与构建器（173 条，2026-12-31）

本批是 detections 区的收官批，整文件接线 `components/detections/`
下最后九个文件：噪声面板 `RuleNoisePanel.tsx`（11 条）、规则例外
`RuleExceptions.tsx`（41 条）、样例事件 `RuleFixturesPanel.tsx`（27
条）、漂移收件箱 `DriftInbox.tsx`（17 条）、可执行缺口
`ExecutableGapPanel.tsx`（7 条）、无代码构建器
`SimpleRuleBuilder.tsx`（12 条）、SIEM 内容
`SiemContentView.tsx`（18 条）、贡献者榜
`ContributorLeaderboard.tsx`（18 条）、社区精确率
`CommunityPrecisionPanel.tsx`（22 条），九文件 173 条，低于单批 250
条闸门。

条数构成：173 = 159 条 `t2('…')` 字面量直取 + 2 条三元表达式分支（`RuleNoisePanel.tsx:39`／`:40`，fires 单复数孪生）+ 12 条 `t2(常量[...])` 动态取词的显示词（`High FP`／`Low conf.`／三条 `ISSUE_META` 说明／`contains`／`starts with`／`ends with`／`Platinum`~`Bronze` 四枚徽章名）；另复用 18 条既有 key 的调用点，不重复登记。`enFull.ts`／`zhFull.ts` 由 1147 条增至 1320 条。

登记口径：

- **本区定版值全部落地**：P-04 规则侧 `Stale`=长期未触发 与它那句「已启用但近期未触发」的说明、
  P-12 `Rule fixtures`=规则样例事件／`benign fixture`=良性样例事件、P-13 `Precision`=精确率；
  §3.2 既有的 `Fires`／`Decided`／`False positive rate`／`Last fired`／`Suppression candidate`／
  `Rule exceptions`、§3.6 的 `Run`，本批一律照抄，不另立中文。
- **模板串改 `values` 插值**：`${...}` 模板一律改成 `{name}` 占位 + `values`，`enFull` 里的 key
  是带占位符的整句（`{fires} fires · {candidates} suppression candidate`），中文侧占位逐字保留。
- **单复数孪生**：`{fires} fires · {candidates} suppression candidate`／`… candidates` 是两个英文 key，
  中文不分单复数、两行同值；`{count} executable rules across {categories} categories` 同理合并成
  `{count}+ rules` 一条模板（原先是四个字面量 `50+ rules`／`20+ rules`／`10+ rules`／`1+ rules`）。
- **数字在独立 span 里的只登记单位词**：`rules`（`ContributorLeaderboard.tsx:179`）只翻单位，
  数字本身是另一段带样式的节点，整句不可能是一个 key（与 B2a 的 `rule selected` 同一处理）。
- **按元素拆句**：`Submit your first rule using the` + 内联链接 + `and earn your first badge.` 切成三段，
  链接文字 `detection rule PR template` 单列一条（§1.3：元素把句子切开，key 就只能是被切开的几段）。
- **小写形态照抄、不合并 key**：`enabled`／`disabled`／`could not check`／`never`／`field`／`value`／`rules`／
  `request failed` 是组件里实际渲染的小写词，按 §1.3「大小写逐字」各自成 key，不与 `Enabled`／`Field`
  等另一写法合并；中文可取同一个词。
- **定义域里的枚举先映射成显示词再取词**：`ISSUE_META`／`FILTER_LABEL`（`DriftInbox.tsx:41`、`:69`）、
  `OPERATORS`（`SimpleRuleBuilder.tsx:21`）、`BADGE_LABEL`（`ContributorLeaderboard.tsx:31`）四个模块级
  常量保存的是显示词，`t2(常量[...])` 在渲染处取词，入库的是这些显示词（`High FP`／`Low conf.`／
  `contains`／`Platinum` …），不是 API 的小写枚举值。
- **关闭一个旧冲突**：`Stale` 的裸条目在此成立（规则侧面），连接器侧的「过期」留到 B5 走 ctx，
  本批不提前加 ctx（§4.2 第 4 条：通用条目已存在时不许用 ctx 压过它）。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Rule noise` | 规则噪声 | 直译兜底（noise=噪声，与告警侧「噪声清扫」同词根） | `apps/web/src/components/detections/RuleNoisePanel.tsx:26` |
| `Fires and decided false-positive rate per rule over the last {windowDays} days. A rule is a suppression candidate at 90% or more false positives over at least 10 decided alerts, with no true positive.` | 近 {windowDays} 天内每条规则的触发次数与已研判误报率。某条规则若误报率达到 90% 及以上、已研判告警不少于 10 条且没有真阳性，即为抑制候选项。 | §3.2 既有条目（Fires=触发次数、False positive rate=误报率、Suppression candidate=抑制候选项）+ §5 P-03（false positive=误报、true positive=真阳性） | `apps/web/src/components/detections/RuleNoisePanel.tsx:29` |
| `Could not load rule noise` | 无法加载规则噪声 | §1.4 错误句模板 | `apps/web/src/components/detections/RuleNoisePanel.tsx:51` |
| `No rule raised an alert in this window.` | 该时间窗内没有任何规则触发告警。 | 空态直译兜底（window=时间窗） | `apps/web/src/components/detections/RuleNoisePanel.tsx:59` |
| `Fires` | 触发次数 | §3.2 既有条目（列头三字） | `apps/web/src/components/detections/RuleNoisePanel.tsx:65` |
| `Decided` | 已研判 | §3.2 既有条目（官方 untriaged=未研判 的反向取值） | `apps/web/src/components/detections/RuleNoisePanel.tsx:66` |
| `False positive rate` | 误报率 | §3.2 既有条目 | `apps/web/src/components/detections/RuleNoisePanel.tsx:67` |
| `Last fired` | 最近触发 | §3.2 既有条目（rule fires=规则触发） | `apps/web/src/components/detections/RuleNoisePanel.tsx:68` |
| `Suppression candidate` | 抑制候选项 | §3.2 既有条目（徽标与同页列头同一句） | `apps/web/src/components/detections/RuleNoisePanel.tsx:91` |
| `{fires} fires · {candidates} suppression candidate` | {fires} 次触发 · {candidates} 条抑制候选项 | 统计行的三元分支；§3.2 既有条目 Fires=触发次数、Suppression candidate=抑制候选项；两个占位逐字保留，`·` 原样（§1.2.8） | `apps/web/src/components/detections/RuleNoisePanel.tsx:39` |
| `{fires} fires · {candidates} suppression candidates` | {fires} 次触发 · {candidates} 条抑制候选项 | 上条的单复数孪生：arg 是三元表达式（`:39` `:40`），单复数两个 key 各登一行、中文不分单复数同值 | `apps/web/src/components/detections/RuleNoisePanel.tsx:40` |
| `Suggestions and types come from recent alerts.` | 建议与类型取自最近的告警。 | 直译兜底（提示条，说明字段建议的来源） | `apps/web/src/components/detections/RuleExceptions.tsx:52` |
| `No recent fields found. Enter fields manually.` | 未找到最近的字段。请手动输入字段。 | 空态 + 出路句式（§1.4） | `apps/web/src/components/detections/RuleExceptions.tsx:53` |
| `Suggestions unavailable. Enter fields and types manually.` | 建议不可用。请手动输入字段与类型。 | §1.4 错误句模板 + 出路 | `apps/web/src/components/detections/RuleExceptions.tsx:58` |
| `Enter an exception name and reason before saving.` | 保存前请填写例外名称与原因。 | 校验提示直译兜底 | `apps/web/src/components/detections/RuleExceptions.tsx:110` |
| `Enter an exception name before saving.` | 保存前请填写例外名称。 | 校验提示直译兜底 | `apps/web/src/components/detections/RuleExceptions.tsx:112` |
| `Enter a reason before saving.` | 保存前请填写原因。 | 校验提示直译兜底 | `apps/web/src/components/detections/RuleExceptions.tsx:113` |
| `Enter a distinct field and a value for every condition.` | 每个条件都要填写互不相同的字段和值。 | 校验提示直译兜底（distinct=互不相同） | `apps/web/src/components/detections/RuleExceptions.tsx:121` |
| `Enter a whole number within the safe integer range.` | 请输入安全整数范围内的整数。 | 校验提示直译兜底（safe integer 是程序员的整数上界，不译成「安全」） | `apps/web/src/components/detections/RuleExceptions.tsx:127` |
| `Choose true or false for {field}.` | 请为 {field} 选择 true 或 false。 | 布尔字段的校验提示；`true`/`false` 是写入条件的取值，原样保留（§6.3） | `apps/web/src/components/detections/RuleExceptions.tsx:130` |
| `{matched} of {scanned} recent alerts matched.` | 最近 {scanned} 条告警中有 {matched} 条匹配。 | 预览结果；两个占位逐字保留 | `apps/web/src/components/detections/RuleExceptions.tsx:146` |
| `No alerts for this rule in the last 30 days.` | 最近 30 天内没有该规则的告警。 | 空态直译兜底 | `apps/web/src/components/detections/RuleExceptions.tsx:150` |
| `Exception request failed.` | 例外请求失败。 | §1.4 错误句模板（动词失败的兜底） | `apps/web/src/components/detections/RuleExceptions.tsx:164` |
| `Rule exceptions` | 规则例外 | §3.2 既有条目（区块 aria-label） | `apps/web/src/components/detections/RuleExceptions.tsx:172` |
| `Exceptions` | 例外 | 直译兜底（本区块标题，与 aria-label 的「规则例外」分工） | `apps/web/src/components/detections/RuleExceptions.tsx:177` |
| `{count} suppressed` | {count} 条已抑制 | 标题旁的抑制计数；量词取「条」 | `apps/web/src/components/detections/RuleExceptions.tsx:180` |
| `Loading field suggestions…` | 正在加载字段建议… | §1.4 加载句式 | `apps/web/src/components/detections/RuleExceptions.tsx:195` |
| `Add exception` | 添加例外 | 直译兜底（同页 Add suppression=添加抑制 的平行说法） | `apps/web/src/components/detections/RuleExceptions.tsx:199` |
| `Suppress this rule for this tenant when all conditions in any one exception match. Changes apply on the next engine refresh.` | 当任一例外中的全部条件都匹配时，为本租户抑制该规则。更改将在下一次引擎刷新时生效。 | 说明句直译兜底；tenant=租户（§2）、suppress=抑制（§3.2） | `apps/web/src/components/detections/RuleExceptions.tsx:204` |
| `{count} live matches suppressed` | {count} 条实时匹配已抑制 | 计数句；live matches=实时匹配 | `apps/web/src/components/detections/RuleExceptions.tsx:221` |
| `Added by {name}` | 添加人：{name} | 署名行；name 是操作人账号（数据） | `apps/web/src/components/detections/RuleExceptions.tsx:231` |
| `Expiration: {when}` | 到期时间：{when} | 字段行；expiry 取「到期」（与 §4.1 `Never||expiry`=永不过期 同面） | `apps/web/src/components/detections/RuleExceptions.tsx:233` |
| `Never expires` | 永不过期 | 与 §4.1 `Never||expiry`=永不过期 同面（本句是裸句子，不加 ctx） | `apps/web/src/components/detections/RuleExceptions.tsx:236` |
| `Exception name (required to save)` | 例外名称（保存时必填） | 字段标签；括号说明随句翻译 | `apps/web/src/components/detections/RuleExceptions.tsx:242` |
| `Exception name` | 例外名称 | 同一字段的 aria-label 与占位提示（两个调用点同一句） | `apps/web/src/components/detections/RuleExceptions.tsx:247` |
| `Reason (required to save)` | 原因（保存时必填） | 字段标签 | `apps/web/src/components/detections/RuleExceptions.tsx:255` |
| `Reason for suppressing alerts` | 抑制告警的原因 | 占位提示；suppress=抑制（§3.2） | `apps/web/src/components/detections/RuleExceptions.tsx:261` |
| `Exact matches only.` | 仅精确匹配。 | 说明句（本区块条件只做等值匹配） | `apps/web/src/components/detections/RuleExceptions.tsx:269` |
| `Field {index}` | 字段 {index} | 按行编号的 aria-label；占位逐字保留 | `apps/web/src/components/detections/RuleExceptions.tsx:284` |
| `Field` | 字段 | 占位提示（与带编号的 aria-label 是两个 key） | `apps/web/src/components/detections/RuleExceptions.tsx:285` |
| `equals` | 等于 | 条件行的运算符显示词；写入条件的是字段与值，运算符只是人读的说明，与「包含／开头是／结尾是」成组 | `apps/web/src/components/detections/RuleExceptions.tsx:291` |
| `Type {index}` | 类型 {index} | 按行编号的 aria-label | `apps/web/src/components/detections/RuleExceptions.tsx:294` |
| `Value {index}` | 值 {index} | 按行编号的 aria-label（布尔与文本两个分支共用） | `apps/web/src/components/detections/RuleExceptions.tsx:305` |
| `Choose…` | 请选择… | 空选项；`…` 原样（§1.2.8） | `apps/web/src/components/detections/RuleExceptions.tsx:309` |
| `Value` | 值 | 占位提示（与带编号的 aria-label 是两个 key） | `apps/web/src/components/detections/RuleExceptions.tsx:317` |
| `Remove condition {index}` | 移除条件 {index} | 按行编号的 aria-label；remove=移除（§3.6） | `apps/web/src/components/detections/RuleExceptions.tsx:326` |
| `Multiple types observed. Choose the type in your event.` | 观察到多种类型。请按您的事件选择类型。 | 提示句；「您」按 §1.1.1 | `apps/web/src/components/detections/RuleExceptions.tsx:337` |
| `Add condition` | 添加条件 | 按钮直译兜底 | `apps/web/src/components/detections/RuleExceptions.tsx:351` |
| `Expires (local time, optional)` | 到期时间（本地时间，可选） | 字段标签；local time=本地时间 | `apps/web/src/components/detections/RuleExceptions.tsx:354` |
| `Preview checks up to 500 recent alerts for this rule over the last 30 days.` | 预览会在最近 30 天内最多检查该规则的 500 条告警。 | 说明句直译兜底 | `apps/web/src/components/detections/RuleExceptions.tsx:363` |
| `Preview impact` | 预览影响 | 按钮（preview=预览、impact=影响） | `apps/web/src/components/detections/RuleExceptions.tsx:368` |
| `Save exception` | 保存例外 | 按钮；官方 `common.save`=保存 | `apps/web/src/components/detections/RuleExceptions.tsx:375` |
| `The event must be a JSON object.` | 事件必须是一个 JSON 对象。 | 校验提示；`JSON` 原样（§6.3 同类的技术词） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:43` |
| `Could not add the fixture.` | 无法添加样例事件。 | §1.4 错误句模板 + fixture=样例事件（§5 P-12） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:57` |
| `Could not remove the fixture.` | 无法移除样例事件。 | §1.4 错误句模板 + §5 P-12 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:70` |
| `Loading fixtures…` | 正在加载样例事件… | §1.4 加载句式 + §5 P-12 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:76` |
| `Couldn't load this rule's fixtures.` | 无法加载该规则的样例事件。 | §1.4 错误句模板 + §5 P-12；`&apos;` 解码一次（§6.5） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:80` |
| `Rule fixtures` | 规则样例事件 | §5 P-12 定版（fixtures=样例事件）；区块 aria-label | `apps/web/src/components/detections/RuleFixturesPanel.tsx:94` |
| `{positive} true-positive · {negative} benign` | {positive} 条真阳性 · {negative} 条正常行为 | 计数行；true positive=真阳性、benign=正常行为（§5 P-03） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:97` |
| `not measured: add a true-positive fixture` | 未实测：请添加一条真阳性样例事件 | 照应同页 `not measured`=未实测（不写成「空」或 0，§1.4 补充条）+ §5 P-03/P-12 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:104` |
| `the saved rule passes all of them` | 已保存的规则全部通过 | 评测结果句；saved rule=已保存的规则 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:106` |
| `the saved rule fails: {reason}` | 已保存的规则未通过：{reason} | 评测结果句；reason 为空时回落到 `see below` | `apps/web/src/components/detections/RuleFixturesPanel.tsx:109` |
| `see below` | 见下文 | 回落短语（失败原因见下方） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:110` |
| `Add a benign fixture before this rule can be enabled.` | 启用该规则前请先添加一条良性样例事件。 | §5 P-12（fixture=样例事件、benign=良性，与 P-03 的 Benign=正常行为 同词根） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:116` |
| `must fire` | 必须触发 | 样例事件徽标；fires=触发（§3.2） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:135` |
| `must not fire` | 不得触发 | 同上（成对的两个 key，英文不改写） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:135` |
| `unlabelled` | 未标注 | 标签缺省的占位 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:137` |
| `passes` | 通过 | 评测结果徽标；与 fails=未通过 成对 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:141` |
| `fired` | 已触发 | 评测结果徽标（该样例事件触发了规则） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:143` |
| `did not fire` | 未触发 | 同上（成对的第三个取值） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:144` |
| `Remove fixture {label}` | 移除样例事件 {label} | 删除按钮的 aria-label；§5 P-12 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:152` |
| `Fixture kind` | 样例事件类型 | 分段控件的 aria-label；kind=类型（与正/负样例并列） | `apps/web/src/components/detections/RuleFixturesPanel.tsx:165` |
| `True positive` | 真阳性 | §5 P-03 定版 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:177` |
| `Benign` | 正常行为 | §5 P-03 定版 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:177` |
| `Label (what this event is)` | 标签（这条事件是什么） | 输入框占位；括号内是说明句 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:184` |
| `Fixture label` | 样例事件标签 | 输入框 aria-label；§5 P-12 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:185` |
| `Fixture event (JSON)` | 样例事件（JSON） | 输入框 aria-label；§5 P-12 + `JSON` 原样 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:192` |
| `Adding…` | 添加中… | 进行态（§1.4）；`…` 原样 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:202` |
| `Add fixture` | 添加样例事件 | 按钮；§5 P-12 | `apps/web/src/components/detections/RuleFixturesPanel.tsx:202` |
| `Couldn't load drift inbox` | 无法加载漂移收件箱 | §1.4 错误句模板 + drift=漂移（§3.2）、inbox=收件箱 | `apps/web/src/components/detections/DriftInbox.tsx:110` |
| `Nothing here can be judged yet` | 暂无可判定的内容 | 空态标题（有规则但都缺评分依据，§1.4 补充条：不许写成「空」） | `apps/web/src/components/detections/DriftInbox.tsx:128` |
| `No rules need attention` | 没有需要关注的规则 | 空态标题（规则都健康） | `apps/web/src/components/detections/DriftInbox.tsx:129` |
| `Every scored rule is healthy. {count} rules loaded by the detection engine carry no confidence, false-positive rate or trigger history, so drift cannot be assessed for them — this is not a clean bill of health for those rules.` | 每条已评分的规则都正常。检测引擎已加载的 {count} 条规则没有置信度、误报率或触发历史，因此无法评估它们的漂移——这不代表那些规则状态良好。 | 空态说明；破折号按 §1.2.9 写「——」，末尾「不是健康证明」这层不许丢（§1.4 补充条） | `apps/web/src/components/detections/DriftInbox.tsx:133` |
| `Every active rule is firing on schedule with healthy confidence and a tolerable false-positive rate. Drop back into the rule list to author new coverage.` | 每条生效规则都按计划触发，置信度正常，误报率也在可接受范围内。可回到规则列表编写新的覆盖。 | 空态说明；active rule=生效规则（§3.2）、false-positive rate=误报率 | `apps/web/src/components/detections/DriftInbox.tsx:137` |
| `Need attention` | 需要关注 | 摘要卡标签（待处理规则的计数） | `apps/web/src/components/detections/DriftInbox.tsx:152` |
| `High FP rate` | 误报率高 | §3.2 既有条目（同一句在筛选与摘要卡两处渲染） | `apps/web/src/components/detections/DriftInbox.tsx:157` |
| `Low confidence` | 置信度低 | 直译兜底（confidence=置信度，§3.2） | `apps/web/src/components/detections/DriftInbox.tsx:162` |
| `Stale` | 长期未触发 | §5 P-04 定版（规则侧 stale=长期未触发；连接器侧的「过期」在 B5 走 ctx） | `apps/web/src/components/detections/DriftInbox.tsx:167` |
| `No rules in this bucket` | 该分类下没有规则 | 空态标题；bucket=分类（筛选桶） | `apps/web/src/components/detections/DriftInbox.tsx:200` |
| `Switch to another bucket to see rules that need attention.` | 切换到其他分类可查看需要关注的规则。 | 空态说明；出路句式（§1.4） | `apps/web/src/components/detections/DriftInbox.tsx:201` |
| `never` | 从未 | 最近触发时间的取值位（小写 key 与 `Never` 系列是两个 key）；与 §4.1 `Never||usage`=从未 同面 | `apps/web/src/components/detections/DriftInbox.tsx:226` |
| `Rules the engine runs` | 引擎运行的规则 | 标题直译兜底（executable=引擎实际加载，§3.2 `Executable rules`=可执行规则） | `apps/web/src/components/detections/ExecutableGapPanel.tsx:48` |
| `A rule runs once it is compiled and, if imported, replayed through its connector and watched to fire. That proves it is reachable, not that it detects an attack.` | 规则在编译后即可运行；如果是导入的规则，还会经其连接器回放并观察是否触发。这只能说明规则可达，不能说明它能检测到攻击。 | 说明句；connector=连接器（§2）、imported=已导入（§3.2）；末句「诚实性」不许弱化 | `apps/web/src/components/detections/ExecutableGapPanel.tsx:51` |
| `Could not load the rule counts ({reason}).` | 无法加载规则计数（{reason}）。 | §1.4 错误句模板；reason 是接口给出的原文 | `apps/web/src/components/detections/ExecutableGapPanel.tsx:58` |
| `{executable} of {onDisk} rules on disk run; {notExecutable} do not yet.` | 磁盘上的 {onDisk} 条规则中有 {executable} 条可运行；{notExecutable} 条尚不可运行。 | 计数句；三个占位逐字保留、量词取「条」 | `apps/web/src/components/detections/ExecutableGapPanel.tsx:63` |
| `Run` | 运行 | §3.6 既有条目（列头） | `apps/web/src/components/detections/ExecutableGapPanel.tsx:76` |
| `Not yet` | 尚未运行 | §1.4「尚未…」句式（列头，与可运行数并列） | `apps/web/src/components/detections/ExecutableGapPanel.tsx:77` |
| `Main reason` | 主要原因 | 列头直译兜底 | `apps/web/src/components/detections/ExecutableGapPanel.tsx:78` |
| `Generate Sigma` | 生成 Sigma | 按钮；`Sigma` 是检测语言名，保留原文（§6.3） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:98` |
| `Rule title` | 规则标题 | 输入框占位 | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:106` |
| `log source product (e.g. windows)` | 日志源产品（例如 windows） | 占位提示；`windows` 是 logsource 的 product 取值，原样（§6.3） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:112` |
| `category (e.g. process_creation)` | 类别（例如 process_creation） | 占位提示；`process_creation` 是 logsource 的 category 取值，原样（§6.3） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:118` |
| `field` | 字段 | 占位提示（小写形态，与 `Field` 是两个 key） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:129` |
| `value` | 值 | 占位提示（小写形态，与 `Value` 是两个 key） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:148` |
| `Remove condition` | 移除条件 | 按钮的 aria-label | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:158` |
| `+ Add condition` | + 添加条件 | 按钮；`+` 是符号原样（§6.10） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:176` |
| `Generates a Sigma rule (all conditions ANDed) into the editor — then test, backtest, and propose it through the governed lifecycle.` | 生成一条 Sigma 规则（所有条件以 AND 连接）并放入编辑器——随后即可测试、回测，并通过受管控的生命周期提交提案。 | 说明句；`Sigma`/`AND` 是检测语言与连接符，原样（§6.3）；backtest=回测（§3.2） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:192` |
| `request failed` | 请求失败 | §1.4 错误句兜底（小写形态，来自 catch） | `apps/web/src/components/detections/SiemContentView.tsx:65` |
| `Refreshed from {count} source(s)` | 已从 {count} 个来源刷新 | toast；`source(s)` 的英文单复数在这里是一个 key，中文不分单复数 | `apps/web/src/components/detections/SiemContentView.tsx:84` |
| `refresh failed` | 刷新失败 | §1.4 错误句兜底 | `apps/web/src/components/detections/SiemContentView.tsx:88` |
| `Loading SIEM content…` | 正在加载 SIEM 内容… | §1.4 加载句式；`SIEM` 原样（§1.2） | `apps/web/src/components/detections/SiemContentView.tsx:95` |
| `SIEM content unavailable` | SIEM 内容不可用 | 错误态标题（§1.4） | `apps/web/src/components/detections/SiemContentView.tsx:101` |
| `The API could not be reached: {reason}. Nothing is shown rather than something invented.` | 无法访问 API：{reason}。此处宁可不显示内容，也不虚构。 | 错误态说明；`API` 原样（§1.2）；末句是诚实性声明，不许弱化 | `apps/web/src/components/detections/SiemContentView.tsx:102` |
| `SIEM content` | SIEM 内容 | 页面标题 | `apps/web/src/components/detections/SiemContentView.tsx:114` |
| `Read-only inventory of the detection content your SIEM runs, with outcomes this platform attributed.` | 您的 SIEM 所运行的检测内容清单（只读），并附带本平台归因的结果。 | 页面说明；read-only=只读、attributed=归因 | `apps/web/src/components/detections/SiemContentView.tsx:116` |
| `Refresh inventory` | 刷新清单 | 按钮；refresh=刷新（§3.6） | `apps/web/src/components/detections/SiemContentView.tsx:128` |
| `No SIEM content in the inventory` | 清单中没有 SIEM 内容 | 空态标题 | `apps/web/src/components/detections/SiemContentView.tsx:135` |
| `Connect a Splunk or Elastic connector under Integrations, then refresh. The Sentinel and QRadar legs plug into the same seam and are tracked follow-ups.` | 在集成下接入 Splunk 或 Elastic 连接器后刷新。Sentinel 与 QRadar 两条支路接入同一接口，属已跟踪的后续工作。 | 空态说明；Splunk／Elastic／Sentinel／QRadar 是产品名，原样（§6.8）；Integrations=集成、connector=连接器（§2） | `apps/web/src/components/detections/SiemContentView.tsx:136` |
| `Kind` | 类型 | 列头（规则类型） | `apps/web/src/components/detections/SiemContentView.tsx:147` |
| `Vendor state` | 厂商状态 | 列头；vendor=厂商（state 取「状态」） | `apps/web/src/components/detections/SiemContentView.tsx:148` |
| `Attributed alerts` | 已归因告警 | 列头；alert=告警（§2） | `apps/web/src/components/detections/SiemContentView.tsx:150` |
| `Content v` | 内容版本 | 列头；`v` 是内容版本号的前缀，中文取「版本」以免与单元格里的 `v3` 重复 | `apps/web/src/components/detections/SiemContentView.tsx:153` |
| `could not check` | 无法检查 | 厂商启用态的三取值之一（小写形态），与 enabled／disabled 成组 | `apps/web/src/components/detections/SiemContentView.tsx:168` |
| `enabled` | 已启用 | 厂商启用态（小写形态的显示词，与 §3.6 `Enable`=启用 同词根） | `apps/web/src/components/detections/SiemContentView.tsx:170` |
| `of {count}` | 共 {count} 条 | 误报率的分母（`12.3% of 34` → `12.3% 共 34 条`）；占位逐字保留 | `apps/web/src/components/detections/SiemContentView.tsx:182` |
| `Detection rule contributors` | 检测规则贡献者 | 标题；detection rule=检测规则（§3.2） | `apps/web/src/components/detections/ContributorLeaderboard.tsx:79` |
| `Community members and teams that contribute Sigma rules, platform-native detections, and cross-platform translations to the open-source detection corpus.` | 向开源检测语料贡献 Sigma 规则、平台原生检测与跨平台转换的社区成员与团队。 | 说明句；`Sigma` 原样（§6.3）、native=原生（§3.2）；open-source 的「开源」不进 §6.8 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:82` |
| `Contribute a rule` | 贡献规则 | 链接按钮 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:93` |
| `{count}+ rules` | {count}+ 条规则 | 徽章档位的门槛；`+` 是符号原样（§6.10），量词取「条」 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:117` |
| `Sort by` | 排序方式 | 排序控件标签 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:127` |
| `Rule count` | 规则数 | 排序项（按规则数排序） | `apps/web/src/components/detections/ContributorLeaderboard.tsx:139` |
| `rules` | 条规则 | 计数后的单位（数字在独立加粗 span 里，整句不可能是一个 key） | `apps/web/src/components/detections/ContributorLeaderboard.tsx:179` |
| `The community leaderboard grows as detection rule PRs are merged.` | 随着检测规则 PR 被合并，社区排行榜会逐步增长。 | 空态说明；`PR` 原样 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:190` |
| `Submit your first rule using the` | 提交第一条规则时使用 | 空态句围绕内联链接切断的第一段（§1.3） | `apps/web/src/components/detections/ContributorLeaderboard.tsx:193` |
| `detection rule PR template` | 检测规则 PR 模板 | 链接文本；`PR` 原样 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:200` |
| `and earn your first badge.` | 并赢得您的第一枚徽章。 | 空态句的第二段；「您」按 §1.1.1 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:202` |
| `Corpus:` | 语料： | 页脚标签；corpus=语料（§6.1 语境里规则语料） | `apps/web/src/components/detections/ContributorLeaderboard.tsx:209` |
| `{count} executable rules across {categories} categories` | {count} 条可执行规则，覆盖 {categories} 个类别 | 页脚计数句；executable=可执行（§3.2）；两个占位逐字保留 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:216` |
| `Badge tiers update as PRs are merged.` | 徽章等级随 PR 合并而更新。 | 页脚说明；`PR` 原样 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:223` |
| `no verdicts` | 暂无研判结论 | 精确率为空时的取值；verdict=研判结论（§5 P-02） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:62` |
| `Not saved ({status}).` | 未保存（{status}）。 | 保存失败的兜底；status 是 HTTP 状态码 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:77` |
| `Rule precision, here and across deployments` | 规则精确率：本部署与跨部署 | 区块标题；precision=精确率（§5 P-13） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:96` |
| `Precision is valid detections over valid detections plus false positives, from your analysts' verdicts. Opting in shares counts for shipped rules only, never your own rules, alert content or entities.` | 精确率是有效检出数除以有效检出数加误报数，数据来自您分析师的研判结论。选择加入后只会共享已发布规则的计数，绝不包含您自己的规则、告警内容或实体。 | §5 P-13 定义句（precision=精确率）；verdict=研判结论（§5 P-02）、false positive=误报（§5 P-03）；`&apos;` 解码一次（§6.5）；句尾的隐私边界不许弱化 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:99` |
| `Could not load the sharing setting ({reason}).` | 无法加载共享设置（{reason}）。 | §1.4 错误句模板 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:107` |
| `Share this tenant's verdict counts on shipped rules` | 共享本租户对已发布规则的研判计数 | 复选框标签；tenant=租户（§2）、verdict=研判结论（§5 P-02）、shipped=已发布 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:115` |
| `Exchanged with {collector}` | 与 {collector} 交换数据 | 采集器地址行的第一段（后面接「最近读取」或「尚未读取」） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:119` |
| `, last read {when}` | ，最近读取于 {when} | 采集器地址行的第二段；前导逗号属英文原句（§1.3） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:121` |
| `, not yet read` | ，尚未读取 | 上一条的另一个分支（同一句的第二段，两个 key） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:124` |
| `This deployment is not connected to a community collector, so nothing is exchanged.` | 本部署未连接社区收集器，因此不交换任何内容。 | 说明句；collector=收集器（与「采集器」同词，本句用「收集器」指社区侧服务） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:125` |
| `Last publish failed: {reason}` | 上次发布失败：{reason} | 发布失败的说明；reason 是后端给出的原文（数据） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:131` |
| `What this tenant contributes ({count} rules)` | 本租户贡献的内容（{count} 条规则） | 折叠区标题；计数占位逐字保留 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:141` |
| `Summed with other opted-in tenants here; a rule is sent only with {count} or more verdicts in total.` | 在此与其它已选择加入的租户汇总；某条规则的研判总数达到 {count} 条或以上时才会发送。 | 说明句；opted-in=已选择加入、verdict=研判结论（§5 P-02） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:144` |
| `{rule}: {decided} decided, {valid} valid, {falsePositives} false positive` | {rule}：{decided} 条已研判，{valid} 条有效，{falsePositives} 条误报 | 预览清单的一行；四个占位逐字保留；decided=已研判（§3.2）、false positive=误报（§5 P-03） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:152` |
| `Could not load rule precision ({reason}).` | 无法加载规则精确率（{reason}）。 | §1.4 错误句模板 + §5 P-13 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:169` |
| `No rule has fired in the last 30 days.` | 最近 30 天内没有规则触发。 | 空态直译兜底（fires=触发，§3.2） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:174` |
| `Here` | 本部署 | 列头（与「跨部署」成对，指本租户所在部署的统计） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:180` |
| `Across deployments` | 跨部署 | 列头（pooled 口径，与「本部署」成对） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:181` |
| `({count} decided)` | （{count} 条已研判） | 括号注计数；占位逐字保留 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:191` |
| `({deployments} deployments, {decided} decided)` | （{deployments} 个部署，{decided} 条已研判） | 跨部署单元格的括号注；两个占位逐字保留 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:198` |
| `not published` | 未发布 | 跨部署列的空态（该规则未发布到社区）→ 不是 0 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:203` |
| `your own rule, not pooled` | 您自己的规则，不参与汇总 | 跨部署列的空态（自有规则不进汇总池） | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:204` |
| `High FP` | 误报率高 | 筛选按钮的短标签（§3.2 `High FP rate`=误报率高 的同义短写）；FILTER_LABEL 映射后取词 | `apps/web/src/components/detections/DriftInbox.tsx:71` |
| `Low conf.` | 置信度低 | 筛选按钮的短标签（`Low confidence`=置信度低 的缩写形态，英文不改写） | `apps/web/src/components/detections/DriftInbox.tsx:72` |
| `False-positive rate is above the tuning gate. Tune the rule or raise its confidence threshold.` | 误报率高于调优门槛。请调优该规则，或提高其置信度阈值。 | ISSUE_META 的徽标说明；tuning gate=调优门槛（§3.2a gate=门槛）、confidence threshold=置信度阈值 | `apps/web/src/components/detections/DriftInbox.tsx:45` |
| `Rule confidence has decayed. Either re-tune against fresh telemetry or retire it.` | 规则置信度已衰减。请基于最新遥测重新调优，或将其退役。 | ISSUE_META 的徽标说明；tune=调优（§2）、retire=退役（与 B2b 同词） | `apps/web/src/components/detections/DriftInbox.tsx:51` |
| `Rule is enabled but has not fired recently. Confirm coverage is still relevant.` | 规则已启用但近期未触发。请确认该覆盖是否仍然适用。 | §5 P-04（规则侧 stale 的说明句，取「长期未触发」这一面） | `apps/web/src/components/detections/DriftInbox.tsx:57` |
| `contains` | 包含 | 条件运算符的显示词（写入 Sigma 的是 id 里的字段修正符，label 只供人读）；与「等于／开头是／结尾是」成组 | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:23` |
| `starts with` | 开头是 | 同上（对应 Sigma 的 startswith 修正符，修正符本身不翻） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:24` |
| `ends with` | 结尾是 | 同上（对应 endswith） | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:25` |
| `Platinum` | 白金 | 徽章档位名（社区贡献等级），按贵金属直译 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:32` |
| `Gold` | 黄金 | 同上 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:33` |
| `Silver` | 白银 | 同上 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:34` |
| `Bronze` | 青铜 | 同上 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:35` |

**复用既有 key（18 条，不重复登记）**：

| 英文 | 已定版中文 | 本批调用点 |
|---|---|---|
| `Rule` | 规则 | `apps/web/src/components/detections/RuleNoisePanel.tsx:64、SiemContentView.tsx:145、CommunityPrecisionPanel.tsx:179` |
| `not measured` | 未实测 | `apps/web/src/components/detections/RuleNoisePanel.tsx:99、SiemContentView.tsx:186` |
| `Remove {name}` | 移除“{name}” | `apps/web/src/components/detections/RuleExceptions.tsx:214` |
| `Remove` | 移除 | `apps/web/src/components/detections/RuleExceptions.tsx:217、RuleFixturesPanel.tsx:154` |
| `Reason` | 原因 | `apps/web/src/components/detections/RuleExceptions.tsx:260` |
| `Cancel` | 取消 | `apps/web/src/components/detections/RuleExceptions.tsx:378` |
| `Enabled` | 已启用 | `apps/web/src/components/detections/DriftInbox.tsx:239` |
| `Disabled` | 已停用 | `apps/web/src/components/detections/DriftInbox.tsx:239` |
| `Confidence` | 置信度 | `apps/web/src/components/detections/DriftInbox.tsx:270` |
| `FP rate` | 误报率 | `apps/web/src/components/detections/DriftInbox.tsx:277、SiemContentView.tsx:151` |
| `Name` | 姓名 | `apps/web/src/components/detections/ContributorLeaderboard.tsx:139` |
| `All` | 全部 | `apps/web/src/components/detections/DriftInbox.tsx:187（FILTER_LABEL 的动态取词）` |
| `No-code builder` | 无代码构建器 | `apps/web/src/components/detections/SimpleRuleBuilder.tsx:88` |
| `Refreshing…` | 正在刷新… | `apps/web/src/components/detections/SiemContentView.tsx:128` |
| `disabled` | 已停用 | `apps/web/src/components/detections/SiemContentView.tsx:172（小写形态）` |
| `The detection service didn't respond. Try reloading once it's back.` | 检测服务没有响应。待其恢复后请重新加载。 | `apps/web/src/components/detections/DriftInbox.tsx:111` |
| `Changing this needs settings:write.` | 更改此项需要 settings:write 权限。 | `apps/web/src/components/detections/CommunityPrecisionPanel.tsx:76` |
| `Source` | 来源 | `apps/web/src/components/detections/ExecutableGapPanel.tsx:75（B1b 登记的通用条目，本批修订为「来源」后此处复用）` |

**豁免与待确认**：

- **不包 `t2`（禁区）**：`SimpleRuleBuilder.tsx` 的 `title: Untitled detection` 与 `status: experimental`
  （生成的 Sigma 正文）、logsource 的 `windows`／`process_creation` 取值、`level` 五档小写值、
  `RuleFixturesPanel.tsx:196` 的 JSON 占位（`{"event_name": "ConsoleLogin", …}`）、`RuleExceptions.tsx`
  类型下拉的 `Text`／`Integer`／`Boolean` 与 `true`／`false`（`fieldType()` 与接口出的字段建议逐字比对这些
  取值）、`SiemContentView.tsx` 的 `ATT&CK` 表头与 `v{version}` 版本号、`Detections` 区的规则名与实体值。
- **列头 `Source` 复用通用条目，语义面在词条上统一**：`ExecutableGapPanel.tsx:75` 的 `Source` 是规则
  来源列（单元格是 `splunk-imports`／`endpoint` 一类），与 B1b 登记的 `Source`（`SettingsView.tsx:2085`
  的源码地址格）同形不同义。§4.2 第 4 条本来禁止用 ctx 压过已存在的通用条目，第 2 条判据又指出「来源」
  两处都读得通，因此不开 ctx：把 §3.1c 的通用条目由「源码」修订为「来源」（依据列已同步），本处直接复用，
  `enFull.ts` 的 `also:` 注释登记了两个调用点。

动态取词（`t2(常量[...])`，字面量不在 `t2(` 里，调用点扫描看不见）共 6 处，涉及显示词 17 个去重，其中 15 个本批新增登记、`All`／`equals` 两个沿用既有词条：

- `DriftInbox.tsx:187 t2(FILTER_LABEL[opt]) → All / High FP / Low conf. / Stale`
- `DriftInbox.tsx:254 t2(meta.description) → 三条 ISSUE_META 说明句`
- `DriftInbox.tsx:260 t2(meta.label) → High FP rate / Low confidence / Stale`
- `SimpleRuleBuilder.tsx:141 t2(op.label) → equals / contains / starts with / ends with`
- `ContributorLeaderboard.tsx:114 t2(BADGE_LABEL[t.tier]) → Platinum / Gold / Silver / Bronze`
- `ContributorLeaderboard.tsx:163 t2(BADGE_LABEL[c.badge]) → 同上`
### 3.3 cases（444 条）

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

#### 3.3a 批次 B3a：案件工作区核心（207 条，2026-12-31）

本批接线 `CaseWorkspace.tsx`（153 条）、`CasesView.tsx`（38 条）、`CaseResolutionEditor.tsx`（11 条），扫描登记 202 条。其中 15 条沿用既有定版、不重复登记：`New Case`、`Change case status`、`Triaged`、`Investigating`、`Contained`、`Resolved`、`Closed`、`Attack path`、`Attack chain`、`Notes & comments`、`Tasks`、`Linked alerts`、`No cases match these filters`、`Run an investigation to generate a report.` 见 §3.3 首轮表，`Assignee` 见 §3.4。

收尾体检另登记 5 条：`CaseWorkspace.tsx` 的 `SEVERITY_LABEL`（`:235-241`）把数据库枚举拼成显示值，渲染点是 `t2(SEVERITY_LABEL[…] ?? …)`（`:901`、`:1966`）。`t2` 是精确匹配，小写 `critical` 与 §3.4 首字母大写的 `Critical` 是两个 key——只登记后者，中文页会把大小写两种形态之一的英文原样渲染出来（`uppercase` 类下读作 `CRITICAL`）。故本批按 §3.4 五档口径补登 5 条，英文侧仍与改造前渲染值逐字一致（未改组件）。

合计登记 207 条，其中 15 条沿用既有定版，本批新增 192 条；§3.3 标题计数因此从 28 累加到 220。

口径要点（与下文各行一一对应）：

- **状态词与页签名沿用既有词根**：`New`/`New case`=新建、`Triaged`…`Closed` 取 §3.3 首轮表；页签 `overview`/`investigation`/`report`=概览／调查／报告，`Ledger`=台账（§5 P-08）、`Timeline`=时间线、`chronology`=时序（§3.3 `Incident chronology`=事件时序）。
- **`Resolution`=结案意见（§5 P-02）、`Incident Report`=安全事件报告（§5 P-01）**：同一屏既有 case=案件 又有 incident=安全事件，两个词不互换。
- **任务三态**：`todo`/`in progress`/`done` = 待处理／进行中／完成，取中文项目管理惯用词；`done` 同时服务任务态与智能体步骤态（`AGENT_LABELS` 的 `completed` 也映射到它），故取「完成」而非「已完成」。
- **风险四档**：`Critical risk`…`Low risk` = 严重／高／中／低 + 风险；与 severity 五档（严重／高危／中危／低危／信息）分层，前者是 risk 档位，后者是严重级别。
- **图论用语分开**：`node`=节点、`edge`=边、`entity`=实体、`connection`=连接、`link`=链节（攻击链上的一段，与「链接」「关联」区分）、`graph`=关系图（页面单字眉标，避免与对象名「攻击图」撞词）。
- **量词**：告警用「条」（官方 `{count} 条告警`）、案件用「起」、步骤用「步」、关系用「条」、泛指的 `+{count} more` 用「个」。
- **单复数两个英文 key、一条中文**：`node`/`nodes`、`edge`/`edges`、`link`/`links`、`entity`/`entities`、`connection`/`connections`，以及 `New Case`/`New case`、`Couldn't`/`Could not`。
- **禁区未包**（§6）：演示数据（如 `Suspected lateral movement from finance subnet`、`Assigned to Sasha Lin`）、`↵` 键符、`Download PDF` / `Download .md` 的 `PDF` 与 `.md`、`HTML`、`Δ pp`/`Δt`、`MITRE ATT&CK:`、`P{prio}`、`h-*`/`bg-*`/`text-*` 类名、`MMM d, HH:mm`。
- **保留原文术语不进 `t2`**：`SLA` 是 §1.2.1 保留原文术语，`CaseWorkspace.tsx` 的 `SLA` 标签位已由 `t2('SLA')` 回退为字面量 `label="SLA"`（同 §6.10 口径）：中文渲染原文即正确行为，`t2` 是精确匹配，包成 key 只会产生永不命中的调用；本批无其他保留原文术语被 `t2` 包裹的调用点。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `the response did not confirm the resolution for this case` | 该案件的响应未确认结案意见 | 错误句模板（§1.4 现象直陈）；resolution 取 §5 P-02 定版「结案意见」；本句是 Error 消息兜底片段，首字母小写是原句形态 | `apps/web/src/components/cases/CaseResolutionEditor.tsx:59` |
| `Resolution saved; a {kind} value is shown` | 结案意见已保存；当前显示的是{kind}的取值 | 「结案意见已保存」+ `{kind}` 插值；英文分号在中文取「；」，kind 是数据（较新／不同） | `apps/web/src/components/cases/CaseResolutionEditor.tsx:90` |
| `newer` | 较新 | 结案意见版本比对结果，取「较新」保留形容词词性，与下一条成对 | `apps/web/src/components/cases/CaseResolutionEditor.tsx:62` |
| `different` | 不同 | 同上，取「不同」 | `apps/web/src/components/cases/CaseResolutionEditor.tsx:62` |
| `Resolution saved` | 结案意见已保存 | 成就句；resolution=结案意见（§5 P-02） | `apps/web/src/components/cases/CaseResolutionEditor.tsx:93` |
| `Resolution kept as a draft (writes disabled in demo)` | 结案意见已保留为草稿（演示环境已禁用写入） | demo 在此是状态说明而非演示数据，取「演示环境」；writes disabled 与 `Demo data — writes disabled` 同译「已禁用写入」 | `apps/web/src/components/cases/CaseResolutionEditor.tsx:99` |
| `no confirmation was received` | 未收到确认 | 原因兜底片段，§1.4 现象直陈「未收到确认」 | `apps/web/src/components/cases/CaseResolutionEditor.tsx:101` |
| `Resolution not saved — {reason}` | 结案意见未保存 —— {reason} | 破折号「——」（§1.2.9）；`{reason}` 是上游错误片段（数据） | `apps/web/src/components/cases/CaseResolutionEditor.tsx:103` |
| `Resolution save could not be confirmed — {reason}` | 无法确认结案意见已保存 —— {reason} | §1.4 错误句模板（无法+动词）+ 破折号 | `apps/web/src/components/cases/CaseResolutionEditor.tsx:105` |
| `Final summary, root cause, remediation…` | 最终总结、根因、补救措施… | placeholder 提示；root cause=根因、remediation=补救措施、summary=总结；`…` 原样（§1.2.8） | `apps/web/src/components/cases/CaseResolutionEditor.tsx:139` |
| `Save resolution` | 保存结案意见 | 按钮；save 走官方 `common.save`=保存，resolution=结案意见 | `apps/web/src/components/cases/CaseResolutionEditor.tsx:149` |
| `New` | 新建 | 案件状态首态；取「新建」，与 `New Case`=新建案件 同一词根 | `apps/web/src/components/cases/CasesView.tsx:77` |
| `Triaged` | 已研判 | 沿用 §3.3 首轮表 `Triaged`=已研判 | `apps/web/src/components/cases/CasesView.tsx:82` |
| `Investigating` | 调查中 | 沿用 §3.3 首轮表 `Investigating`=调查中 | `apps/web/src/components/cases/CasesView.tsx:87` |
| `Contained` | 已遏制 | 沿用 §3.3 首轮表 `Contained`=已遏制 | `apps/web/src/components/cases/CasesView.tsx:92` |
| `Resolved` | 已解决 | 沿用 §3.3 首轮表 `Resolved`=已解决 | `apps/web/src/components/cases/CasesView.tsx:97` |
| `Closed` | 已关闭 | 沿用 §3.3 首轮表 `Closed`=已关闭 | `apps/web/src/components/cases/CasesView.tsx:102` |
| `{count} alerts` | {count} 条告警 | 量词取「条」，对齐官方 `{count} 条告警`；alert=告警（§2） | `apps/web/src/components/cases/CasesView.tsx:149` |
| `Open summary for {id}` | 打开 {id} 的摘要 | aria 文案；open 的动作用法取「打开」（§4），`{id}` 是案件号（数据） | `apps/web/src/components/cases/CasesView.tsx:181` |
| `Open a print-ready case summary (HTML → Save as PDF)` | 打开可打印的案件摘要（HTML → 另存为 PDF） | title；print-ready=可打印；`→` 原样（§6.10）；`Save as PDF` 取浏览器中文菜单原词「另存为 PDF」 | `apps/web/src/components/cases/CasesView.tsx:182` |
| `Summary unavailable` | 摘要不可用 | §1.4 错误句（不可用），与 §3.3 `Summary unavailable` 同词根 | `apps/web/src/components/cases/CasesView.tsx:189` |
| `Opening…` | 正在打开… | 进行时句式（§1.4 同族）；`…` 原样 | `apps/web/src/components/cases/CasesView.tsx:196` |
| `Open summary` | 打开摘要 | 按钮，与上一条互为交互态，两个 key | `apps/web/src/components/cases/CasesView.tsx:196` |
| `Manage security investigations and incidents` | 管理安全调查与安全事件 | incident 按 §5 P-01 取「安全事件」，与 case=案件 分层；investigation=调查 | `apps/web/src/components/cases/CasesView.tsx:295` |
| `New Case` | 新建案件 | 沿用 §3.3 首轮表 `New Case`=新建案件 | `apps/web/src/components/cases/CasesView.tsx:312` |
| `New case` | 新建案件 | 弹窗标题；与 `New Case` 是大小写两个 key，中文同词 | `apps/web/src/components/cases/CasesView.tsx:316` |
| `Create case` | 创建案件 | 提交按钮；create=创建，与 new=新建 分层（一个开弹窗、一个真写库） | `apps/web/src/components/cases/CasesView.tsx:317` |
| `What happened, and how it was reported` | 发生了什么，以及是如何上报的 | 描述框占位；直译兜底，保留原句「现象+来源」两段结构 | `apps/web/src/components/cases/CasesView.tsx:319` |
| `Created {id}` | 已创建 {id} | 成就句；`{id}` 是案件号，缺号时走下一条 `case` 兜底 | `apps/web/src/components/cases/CasesView.tsx:327` |
| `case` | 案件 | 兜底名词（`created.caseNumber ?? t2('case')`），取「案件」 | `apps/web/src/components/cases/CasesView.tsx:327` |
| `Status counts show only the {count} newest cases.` | 状态计数只统计最新的 {count} 起案件。 | 量词取「起」（案件），与 §3.3 `{count} 起案件` 同口径；newest=最新 | `apps/web/src/components/cases/CasesView.tsx:344` |
| `Case status counts` | 案件状态计数 | aria 分组名；直译兜底 | `apps/web/src/components/cases/CasesView.tsx:346` |
| `All Cases` | 全部案件 | 筛选默认项；取「全部案件」，对齐 §3.1b `All roles`=全部角色 的「全部」 | `apps/web/src/components/cases/CasesView.tsx:376` |
| `Search cases…` | 搜索案件… | 官方 `common.search`=搜索 + `…` 原样（§1.2.8） | `apps/web/src/components/cases/CasesView.tsx:424` |
| `Filter cases by severity` | 按严重级别筛选案件 | aria 文案；severity 作字段名取「严重级别」（官方 `alerts.severity`） | `apps/web/src/components/cases/CasesView.tsx:438` |
| `All Severities` | 全部严重级别 | 同上；取「全部严重级别」，对齐 §3.4 `All severities` | `apps/web/src/components/cases/CasesView.tsx:443` |
| `— cases` | — 案件 | 计数兜底片段；前导破折号属于英文原句，两侧一并保留（§3.1b ` — SSO default` 同例） | `apps/web/src/components/cases/CasesView.tsx:451` |
| `Showing {from}–{to} cases` | 显示第 {from}–{to} 起案件 | 量词「起」；范围连字符 `–` 原样；Showing 取「显示第…起」以补出中文量词 | `apps/web/src/components/cases/CasesView.tsx:452` |
| `{count} cases` | {count} 起案件 | 同上 | `apps/web/src/components/cases/CasesView.tsx:453` |
| `Case pages` | 案件分页 | aria 分页名；pagination=分页 | `apps/web/src/components/cases/CasesView.tsx:458` |
| `Previous page` | 上一页 | 分页按钮，对齐 §3.1b `← Prev`=上一页 | `apps/web/src/components/cases/CasesView.tsx:461` |
| `Page {number}` | 第 {number} 页 | 分页当前页；`{number}` 是页码（数据） | `apps/web/src/components/cases/CasesView.tsx:463` |
| `Next page` | 下一页 | 分页按钮，对齐 §3.1b `Next →`=下一页 | `apps/web/src/components/cases/CasesView.tsx:466` |
| `The case service did not answer. This is not a report that no cases exist — retry, or check the API is reachable.` | 案件服务没有响应。这并不是“没有案件”的结论 —— 请重试，或检查 API 是否可达。 | §1.1.3（先说现象再说明原因）+ §1.4「不许把未知写成空」；`API` 保留原文 | `apps/web/src/components/cases/CasesView.tsx:480` |
| `No cases on this page` | 本页没有案件 | 空态模板（§1.4），平台内「本页没有…」句式 | `apps/web/src/components/cases/CasesView.tsx:491` |
| `The case list may have changed. Return to a previous page to see the remaining cases.` | 案件列表可能已变化。请返回上一页查看剩余的案件。 | 直译兜底；保留「可能已变化」的不确定性，不写成「已变化」 | `apps/web/src/components/cases/CasesView.tsx:492` |
| `No cases match these filters` | 没有案件符合这些筛选条件 | 沿用 §3.3 首轮表 `No cases match these filters`=没有案件符合这些筛选条件 | `apps/web/src/components/cases/CasesView.tsx:501` |
| `Try clearing the status, severity, or search filter to widen the view.` | 请清除状态、严重级别或搜索筛选，以扩大查看范围。 | 「请」句式；status=状态（官方 `alerts.status`）、severity=严重级别 | `apps/web/src/components/cases/CasesView.tsx:502` |
| `Cases bundle related alerts, evidence, and analyst notes into a single investigation. Promote alerts to a case from the Alerts tab, or click ‘New Case’ to start a manual investigation.` | 案件把相关告警、证据与分析员备注归并为同一次调查。请在“告警”标签页把告警升级为案件，或点击“新建案件”开始手动调查。 | 长说明；弯引号 `‘New Case’` 在中文取全角「“新建案件”」（§1.2.7）并与按钮译法一致；`Promote`=升级（把告警升级为案件） | `apps/web/src/components/cases/CasesView.tsx:521` |
| `Mark task {status}` | 将任务标记为 {status} | aria 文案；`{status}` 插的是已译任务态（待处理／进行中／完成） | `apps/web/src/components/cases/CaseWorkspace.tsx:348` |
| `Move to {status}` | 移动到 {status} | title 属性，与上一条同源；两个 key（Mark task / Move to） | `apps/web/src/components/cases/CaseWorkspace.tsx:349` |
| `Investigation complete — report ready` | 调查已完成 —— 报告已就绪 | 破折号「——」；两个短句各自成句，与原句分句结构一致 | `apps/web/src/components/cases/CaseWorkspace.tsx:546` |
| `Investigation failed: {reason}` | 调查失败：{reason} | 冒号取全角（§1.2.8）；`{reason}` 是错误片段数据 | `apps/web/src/components/cases/CaseWorkspace.tsx:567` |
| `Agent investigation started` | 智能体调查已启动 | 成就句；agent=智能体（§2） | `apps/web/src/components/cases/CaseWorkspace.tsx:598` |
| `unknown error` | 未知错误 | 官方 `common.unknown`=未知 + error=错误，作原因兜底的小写片段 | `apps/web/src/components/cases/CaseWorkspace.tsx:623` |
| `Could not reach the investigation service` | 无法连接调查服务 | §1.4 错误句模板（无法+动词） | `apps/web/src/components/cases/CaseWorkspace.tsx:638` |
| `Investigation could not start: {reason}` | 调查无法启动：{reason} | 同上，句式换成「无法启动」的表态 | `apps/web/src/components/cases/CaseWorkspace.tsx:643` |
| `Summary opened — use Print → Save as PDF to archive` | 摘要已打开 —— 请使用“打印”→“另存为 PDF”归档 | 破折号「——」；`Print` / `Save as PDF` 取浏览器中文菜单原词「打印」「另存为 PDF」，`→` 原样 | `apps/web/src/components/cases/CaseWorkspace.tsx:694` |
| `Backend offline` | 后端离线 | 直译兜底；backend=后端 | `apps/web/src/components/cases/CaseWorkspace.tsx:696` |
| `Summary unavailable: {reason}` | 摘要不可用：{reason} | 错误句 + 全角冒号；`{reason}` 数据 | `apps/web/src/components/cases/CaseWorkspace.tsx:697` |
| `Case reopened — {status}` | 案件已重新打开 —— {status} | 破折号「——」；`{status}` 插的是已译状态名（`STATUS_LABEL`） | `apps/web/src/components/cases/CaseWorkspace.tsx:724` |
| `Status set to {status}` | 状态已设为 {status} | 同上，非重开路径的表述 | `apps/web/src/components/cases/CaseWorkspace.tsx:725` |
| `the case service rejected the write` | 案件服务拒绝了本次写入 | 原因片段；write 取「写入」（与 `writes disabled`=已禁用写入 同词） | `apps/web/src/components/cases/CaseWorkspace.tsx:732` |
| `Status unchanged — {reason}` | 状态未更改 —— {reason} | 破折号「——」；「未更改」比「未变」更贴状态列语义 | `apps/web/src/components/cases/CaseWorkspace.tsx:733` |
| `Saved locally (writes disabled in demo)` | 已保存在本地（演示环境已禁用写入） | 与第 6 行同口径（演示环境已禁用写入） | `apps/web/src/components/cases/CaseWorkspace.tsx:762` |
| `the case service did not return a task ID` | 案件服务未返回任务 ID | 原因片段；`ID` 保留原文（§1.2.1 同类） | `apps/web/src/components/cases/CaseWorkspace.tsx:766` |
| `Task added` | 任务已添加 | 成就句 | `apps/web/src/components/cases/CaseWorkspace.tsx:773` |
| `Task not saved — {reason}` | 任务未保存 —— {reason} | 破折号「——」；`{reason}` 数据 | `apps/web/src/components/cases/CaseWorkspace.tsx:777` |
| `Could not confirm the task was saved. Check the task list before retrying.` | 无法确认任务已保存。重试前请先检查任务列表。 | §1.4「无法确认…」+ 指令句；retry=重试（官方 `common.retry`） | `apps/web/src/components/cases/CaseWorkspace.tsx:779` |
| `the case service did not confirm the task` | 案件服务未确认该任务 | 原因片段；confirm=确认 | `apps/web/src/components/cases/CaseWorkspace.tsx:804` |
| `Task status not saved — {reason}` | 任务状态未保存 —— {reason} | 破折号「——」 | `apps/web/src/components/cases/CaseWorkspace.tsx:818` |
| `Could not confirm the task status. Check the task before retrying.` | 无法确认任务状态。重试前请先检查该任务。 | 同上句式，宾语换成「任务状态」 | `apps/web/src/components/cases/CaseWorkspace.tsx:820` |
| `Couldn't load case` | 无法加载案件 | §1.4 错误句（无法加载X）；`Couldn't` 与 `Could not` 是两个 key、中文同译（§1.3） | `apps/web/src/components/cases/CaseWorkspace.tsx:846` |
| `Back to cases` | 返回案件列表 | 返回导航；back to=返回 | `apps/web/src/components/cases/CaseWorkspace.tsx:854` |
| `Cases` | 案件 | 面包屑；取「案件」（§2） | `apps/web/src/components/cases/CaseWorkspace.tsx:877` |
| `Demo data — writes disabled` | 演示数据 —— 已禁用写入 | 演示数据（§6.9 该词是界面状态说明，取「演示数据」）+ 破折号「——」 | `apps/web/src/components/cases/CaseWorkspace.tsx:885` |
| `Change case status` | 更改案件状态 | 沿用 §3.3 首轮表 `Change case status`=更改案件状态 | `apps/web/src/components/cases/CaseWorkspace.tsx:935` |
| `Investigating…` | 调查中… | 进行时句式；与状态名 `Investigating` 是两个 key，中文一并取「调查中…」 | `apps/web/src/components/cases/CaseWorkspace.tsx:960` |
| `Investigate with agent` | 用智能体调查 | 按钮；agent=智能体（§2）、investigate=用…调查 | `apps/web/src/components/cases/CaseWorkspace.tsx:960` |
| `Assignee` | 负责人 | 沿用 §3.4 官方 `alerts.assignee`=负责人 | `apps/web/src/components/cases/CaseWorkspace.tsx:993` |
| `{when} left` | 剩余 {when} | 「剩余 + 时长」语序；`{when}` 是 `formatDistanceToNow` 生成的相对时长（数据，不进词条） | `apps/web/src/components/cases/CaseWorkspace.tsx:1010` |
| `overview` | 概览 | 工作区页签（`TAB_LABEL`）；取「概览」，对齐 §3.2／§3.1 的「概览」 | `apps/web/src/components/cases/CaseWorkspace.tsx:244` |
| `investigation` | 调查 | 页签；调查 | `apps/web/src/components/cases/CaseWorkspace.tsx:245` |
| `report` | 报告 | 页签；报告 | `apps/web/src/components/cases/CaseWorkspace.tsx:250` |
| `Ledger` | 台账 | 页签；§5 P-08 定版「台账」 | `apps/web/src/components/cases/CaseWorkspace.tsx:249` |
| `Auditable agent decision log — every prompt, tool call, and decision is durably stored and replayable forever` | 可审计的智能体决策日志 —— 每一次提示、工具调用与决策都会被持久保存，并且永久可回放 | title；durably stored=持久保存、replayable=可回放、prompt=提示；破折号「——」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1038` |
| `audit` | 审计 | 页签眉标；审计（官方 `nav.auditLog`=审计日志 同词根） | `apps/web/src/components/cases/CaseWorkspace.tsx:1040` |
| `Attack path` | 攻击路径 | 沿用 §3.3 首轮表 `Attack path`=攻击路径 | `apps/web/src/components/cases/CaseWorkspace.tsx:246` |
| `Reconstructed attack graph from the Attack-Path Investigation Agent` | 由攻击路径调查智能体重构的攻击图 | title；智能体名按其职能译「攻击路径调查智能体」，graph 在此指对象「攻击图」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1048` |
| `graph` | 关系图 | 页签眉标；取「关系图」，与对象名「攻击图」分层，避免同屏两个「攻击图」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1050` |
| `Timeline` | 时间线 | 页签；时间线，对齐 §3.3 `Incident timeline`=事件时间线 的词根 | `apps/web/src/components/cases/CaseWorkspace.tsx:248` |
| `Every linked alert at its own event time, with the raw events behind it` | 每条关联告警都按其自身的事件时间排列，并附上它背后的原始事件 | 直译兜底；event time=事件时间、raw events=原始事件（§3.1） | `apps/web/src/components/cases/CaseWorkspace.tsx:1058` |
| `chronology` | 时序 | 页签眉标；时序，对齐 §3.3 `Incident chronology`=事件时序（chronology 与 timeline 同页不同词） | `apps/web/src/components/cases/CaseWorkspace.tsx:1060` |
| `Attack chain` | 攻击链 | 沿用 §3.3 首轮表 `Attack chain`=攻击链 | `apps/web/src/components/cases/CaseWorkspace.tsx:247` |
| `Ranked temporal timeline of related alerts that form the attack chain` | 构成攻击链的关联告警按时间排序的时间线 | 直译兜底；ranked=按…排序、temporal=按时间 | `apps/web/src/components/cases/CaseWorkspace.tsx:1068` |
| `timeline` | 时间线 | 页签眉标；时间线 | `apps/web/src/components/cases/CaseWorkspace.tsx:1070` |
| `Ask AiSOC about this case` | 就本案件询问 AiSOC | 产品名保留；ask=询问 | `apps/web/src/components/cases/CaseWorkspace.tsx:1154` |
| `Linked alerts` | 关联告警 | 沿用 §3.3 首轮表 `Linked alerts`=关联告警 | `apps/web/src/components/cases/CaseWorkspace.tsx:1177` |
| `Linked alerts ({count})` | 关联告警（{count}） | 同上 + 计数；括号取全角（§1.2.8） | `apps/web/src/components/cases/CaseWorkspace.tsx:1179` |
| `No alerts linked` | 尚未关联告警 | 空态模板「尚无X」（§1.4） | `apps/web/src/components/cases/CaseWorkspace.tsx:1183` |
| `Link alerts from the alerts feed.` | 请从告警列表中关联告警。 | 「请」句式；feed=列表 | `apps/web/src/components/cases/CaseWorkspace.tsx:1184` |
| `open` | 未结（不接线） | 关联告警条目上的状态词；原文是告警状态枚举值，按 §6.4 字段值口径**不接线**——B5d-hotfix 起 `CaseWorkspace.tsx:1196` 已回退字面量 `open`，渲染与 B5d 前一致；中文口径仍按 §2 `Open||case`=未结、官方 `mssp.openAlertsTitle`=未处理告警，待该面接线时再取词 | `apps/web/src/components/cases/CaseWorkspace.tsx:1196` |
| `Tasks` | 任务 | 沿用 §3.3 首轮表 `Tasks`=任务 | `apps/web/src/components/cases/CaseWorkspace.tsx:1205` |
| `Couldn't refresh tasks. Showing the last loaded tasks.` | 无法刷新任务。这里显示的是最近一次加载的任务。 | §1.1.3（先说现象再说明原因）：刷新失败但仍显示上次加载的数据 | `apps/web/src/components/cases/CaseWorkspace.tsx:1208` |
| `Couldn't load tasks.` | 无法加载任务。 | §1.4 错误句（无法加载X） | `apps/web/src/components/cases/CaseWorkspace.tsx:1208` |
| `Retry tasks` | 重试任务 | 官方 `common.retry`=重试 + 宾语「任务」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1214` |
| `Loading tasks…` | 正在加载任务… | §1.4 加载句式 + `…` 原样 | `apps/web/src/components/cases/CaseWorkspace.tsx:1218` |
| `No tasks yet` | 尚无任务 | §1.4 空态模板「尚无X」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1232` |
| `Add the first one below.` | 请在下方添加第一项。 | 「请」句式；one 指任务，中文不硬塞「任务」二字 | `apps/web/src/components/cases/CaseWorkspace.tsx:1232` |
| `Add task and press ↵` | 添加任务后按 ↵ | `↵` 是键符，原样保留（§6.10）；add task=添加任务 | `apps/web/src/components/cases/CaseWorkspace.tsx:1253` |
| `Add` | 添加 | 按钮；官方 `common` 无 add，取「添加」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1261` |
| `Quiet so far` | 暂无动态 | 活动流空态；取「暂无动态」，不写成「安静」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1277` |
| `Activity, comments, and agent runs will appear here.` | 活动、评论与智能体运行记录都会显示在这里。 | 直译兜底；agent runs=智能体运行记录 | `apps/web/src/components/cases/CaseWorkspace.tsx:1278` |
| `Notes and comments` | 备注与评论 | 沿用 §3.3 首轮表 `Notes & comments`=备注与评论（与 `Notes and comments` 两条路径、两个 key） | `apps/web/src/components/cases/CaseWorkspace.tsx:1291` |
| `Notes & comments` | 备注与评论 | 同上；`&amp;` 解码后是 `&`（§3.1c 同例） | `apps/web/src/components/cases/CaseWorkspace.tsx:1292` |
| `Drop your findings, IOCs, or next steps…` | 写下您的发现、IOC 或后续步骤… | IOC 保留原文（§1.2.1）；next steps=后续步骤（§3.4 同词） | `apps/web/src/components/cases/CaseWorkspace.tsx:1298` |
| `Post` | 发布 | 评论动作按钮；post=发布 | `apps/web/src/components/cases/CaseWorkspace.tsx:1313` |
| `Could not confirm comment` | 无法确认评论 | §1.4 错误句（无法确认…） | `apps/web/src/components/cases/CaseWorkspace.tsx:1318` |
| `It may have been saved. Check the timeline before posting again.` | 它可能已经保存。再次发布前请先检查时间线。 | §1.1.3 + 指令句；timeline=时间线 | `apps/web/src/components/cases/CaseWorkspace.tsx:1320` |
| `Check timeline` | 检查时间线 | 按钮；check=检查 | `apps/web/src/components/cases/CaseWorkspace.tsx:1327` |
| `Finish the current draft before restoring this comment.` | 恢复这条评论前，请先完成当前草稿。 | 句式保留原语序；restore=恢复、draft=草稿 | `apps/web/src/components/cases/CaseWorkspace.tsx:1329` |
| `Restore failed draft` | 恢复失败的草稿 | restore=恢复、failed draft=失败的草稿 | `apps/web/src/components/cases/CaseWorkspace.tsx:1336` |
| `Resolution` | 结案意见 | §5 P-02 定版：Resolution=结案意见 | `apps/web/src/components/cases/CaseWorkspace.tsx:1343` |
| `Agent investigation` | 智能体调查 | agent=智能体（§2）+ investigation=调查 | `apps/web/src/components/cases/CaseWorkspace.tsx:1373` |
| `Use “Investigate with agent” in the header to run the recon, forensic, and responder agents on this case.` | 请使用页头的“用智能体调查”，在本案件上运行侦察、取证与响应智能体。 | 引号内文案与按钮 `Investigate with agent`=用智能体调查 一致，取全角引号（§1.2.7）；recon/forensic/responder=侦察/取证/响应 | `apps/web/src/components/cases/CaseWorkspace.tsx:1375` |
| `Investigation in progress…` | 调查进行中… | 进行时句式；in progress 在此是调查进度而非任务态，取「进行中」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1387` |
| `Agents are working. Steps appear below in real-time.` | 智能体正在工作，步骤会实时显示在下方。 | 直译兜底；real-time=实时（§3.1c `Real-time`） | `apps/web/src/components/cases/CaseWorkspace.tsx:1389` |
| `Investigation failed` | 调查失败 | 现象直陈（§1.4） | `apps/web/src/components/cases/CaseWorkspace.tsx:1401` |
| `Investigation complete` | 调查已完成 | 成就句；complete=已完成 | `apps/web/src/components/cases/CaseWorkspace.tsx:1427` |
| `View full report` | 查看完整报告 | 按钮；view full report=查看完整报告 | `apps/web/src/components/cases/CaseWorkspace.tsx:1433` |
| `Recon` | 侦察 | 阶段名；reconnaissance 取「侦察」，与眉标 `recon` 同词 | `apps/web/src/components/cases/CaseWorkspace.tsx:1440` |
| `IOCs found:` | 发现的 IOC： | `IOC` 保留原文；冒号取全角 | `apps/web/src/components/cases/CaseWorkspace.tsx:1446` |
| `Forensic` | 取证 | 阶段名；取证，对齐 §3.3 `Forensic collection`=取证采集 的词根 | `apps/web/src/components/cases/CaseWorkspace.tsx:1473` |
| `Root cause hypothesis:` | 根因假设： | 根因（§3.3 `Run an investigation…` 同词根）+ hypothesis=假设；冒号全角 | `apps/web/src/components/cases/CaseWorkspace.tsx:1480` |
| `{percent}% confidence` | {percent}% 置信度 | confidence=置信度（§3.2）；`{percent}%` 是数值插值，数字与 `%` 间不加空格（官方百分比写法） | `apps/web/src/components/cases/CaseWorkspace.tsx:1493` |
| `Response` | 响应 | 阶段名；responder=响应（响应人员／响应智能体），取「响应」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1501` |
| `Critical risk` | 严重风险 | 风险四档首位；severity 五档的 critical 取「严重」，此处是 risk 档位，加「风险」以区分 | `apps/web/src/components/cases/CaseWorkspace.tsx:254` |
| `High risk` | 高风险 | 「高风险」，与 §3.4 `High`=高危 分层（高危是严重级别，高风险是风险档） | `apps/web/src/components/cases/CaseWorkspace.tsx:255` |
| `Medium risk` | 中风险 | 同上；「中风险」 | `apps/web/src/components/cases/CaseWorkspace.tsx:256` |
| `Low risk` | 低风险 | 同上；「低风险」 | `apps/web/src/components/cases/CaseWorkspace.tsx:257` |
| `Agent audit log ({count} steps)` | 智能体审计日志（{count} 步） | 审计日志（官方 `nav.auditLog`）；量词取「步」（智能体步骤） | `apps/web/src/components/cases/CaseWorkspace.tsx:1558` |
| `Loading case context…` | 正在加载案件上下文… | §1.4 加载句式；context=上下文 | `apps/web/src/components/cases/CaseWorkspace.tsx:1590` |
| `The attack-path graph appears once the case is loaded.` | 案件加载完成后会显示攻击路径图。 | 直译兜底；loaded=加载完成 | `apps/web/src/components/cases/CaseWorkspace.tsx:1592` |
| `Failed to load attack path` | 无法加载攻击路径 | §1.4 错误句（无法加载X） | `apps/web/src/components/cases/CaseWorkspace.tsx:1611` |
| `No attack path yet` | 尚无攻击路径 | 空态模板「尚无X」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1635` |
| `The Attack-Path Investigation Agent reconstructs lateral movement and blast radius from linked alerts and graph entities. Run an investigation or link more alerts to surface a path here.` | 攻击路径调查智能体会根据关联告警与图实体重构横向移动与影响范围。请运行一次调查，或关联更多告警，以便在这里呈现路径。 | lateral movement=横向移动、blast radius=影响范围（§5 P-17）、graph entities=图实体；「请」句式 | `apps/web/src/components/cases/CaseWorkspace.tsx:1637` |
| `Reconstructed attack path` | 重构后的攻击路径 | reconstructed=重构后的 | `apps/web/src/components/cases/CaseWorkspace.tsx:1655` |
| `node` | 节点 | 图节点，取「节点」（单数形式） | `apps/web/src/components/cases/CaseWorkspace.tsx:1657` |
| `nodes` | 节点 | 同上；英文单复数两个 key、中文一条口径（§3.1b 同例） | `apps/web/src/components/cases/CaseWorkspace.tsx:1645` |
| `edge` | 边 | 图边，取「边」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1658` |
| `edges` | 边 | 同上；英文单复数两个 key、中文一条 | `apps/web/src/components/cases/CaseWorkspace.tsx:1658` |
| `depth ≤ 4` | 深度 ≤ 4 | `≤` 与数字原样（§6.10）；depth=深度 | `apps/web/src/components/cases/CaseWorkspace.tsx:1658` |
| `attack path` | 攻击路径 | 面板眉标的小写形式；与页签名 `Attack path` 是两个 key、中文同词 | `apps/web/src/components/cases/CaseWorkspace.tsx:1662` |
| `risk score:` | 风险评分： | 风险评分（§3.4 `Risk score` 同词）+ 全角冒号 | `apps/web/src/components/cases/CaseWorkspace.tsx:1682` |
| `+{count} more` | 另有 {count} 个 | `+` 是省略计数符号，中文改写成「另有 {count} 个」；量词「个」（节点） | `apps/web/src/components/cases/CaseWorkspace.tsx:1689` |
| `Relationships` | 关系 | 图面板标题；relationship=关系，不写成「关系数」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1701` |
| `+{count} more relationships` | 另有 {count} 条关系 | 同上；量词取「条」（关系） | `apps/web/src/components/cases/CaseWorkspace.tsx:1718` |
| `The attack-chain timeline appears once the case is loaded.` | 案件加载完成后会显示攻击链时间线。 | 直译兜底 | `apps/web/src/components/cases/CaseWorkspace.tsx:1821` |
| `Failed to load attack chain` | 无法加载攻击链 | §1.4 错误句（无法加载X） | `apps/web/src/components/cases/CaseWorkspace.tsx:1841` |
| `No attack chain yet` | 尚无攻击链 | 空态模板「尚无X」 | `apps/web/src/components/cases/CaseWorkspace.tsx:1870` |
| `An attack chain forms once two or more alerts in the {window} window share entities or MITRE techniques. Link more alerts to the case or widen the window.` | 当 {window} 时间窗内至少有两条告警共享实体或 MITRE 技术时，才会形成攻击链。请为该案件关联更多告警，或放宽时间窗。 | two or more=至少两条；window=时间窗（`{window}` 是查询参数数据）；`MITRE` 保留原文 | `apps/web/src/components/cases/CaseWorkspace.tsx:1872` |
| `Reconstructed attack chain` | 重构后的攻击链 | reconstructed=重构后的 | `apps/web/src/components/cases/CaseWorkspace.tsx:1898` |
| `link` | 链节 | 攻击链上的一段取「链节」，与「链接」「关联」区分；与 `{count} 条关系` 的量词分层 | `apps/web/src/components/cases/CaseWorkspace.tsx:1900` |
| `links` | 链节 | 同上；英文单复数两个 key、中文一条 | `apps/web/src/components/cases/CaseWorkspace.tsx:1900` |
| `entity` | 实体 | 实体，对齐 §3.4 `Entities`=实体 | `apps/web/src/components/cases/CaseWorkspace.tsx:1646` |
| `entities` | 实体 | 同上；英文单复数两个 key、中文一条 | `apps/web/src/components/cases/CaseWorkspace.tsx:1901` |
| `connection` | 连接 | 图上的连接，取「连接」 | `apps/web/src/components/cases/CaseWorkspace.tsx:2063` |
| `connections` | 连接 | 同上；英文单复数两个 key、中文一条 | `apps/web/src/components/cases/CaseWorkspace.tsx:2063` |
| `window` | 时间窗 | 攻击链眉标；取「时间窗」（与「窗口」区分：这里是时间范围） | `apps/web/src/components/cases/CaseWorkspace.tsx:1902` |
| `signature:` | 签名： | 链指纹；signature=签名 + 全角冒号 | `apps/web/src/components/cases/CaseWorkspace.tsx:1906` |
| `Confidence is derived from average link score and chain length` | 置信度由平均链节评分与链长推导 | confidence=置信度（§3.2）；link score=链节评分、chain length=链长 | `apps/web/src/components/cases/CaseWorkspace.tsx:1916` |
| `confidence {percent}%` | 置信度 {percent}% | 同上 + 百分比插值 | `apps/web/src/components/cases/CaseWorkspace.tsx:1918` |
| `Ranked by relevance to the seed alert, read oldest-first. Deltas are measured from the seed` | 按与种子告警的相关性排序，从最早开始阅读。时间差以种子告警为基准计算 | seed alert=种子告警；Deltas=时间差（相对种子告警） | `apps/web/src/components/cases/CaseWorkspace.tsx:1931` |
| `at` | 于 | 时间行前缀；取「于」（“… 于 种子告警”），介词而非「在」以保持短 | `apps/web/src/components/cases/CaseWorkspace.tsx:1935` |
| `, which is not itself a step below.` | ，种子本身不是下方的步骤。 | 分句片段；英文前导逗号在中文取「，」，并补出「种子」以免指代丢失 | `apps/web/src/components/cases/CaseWorkspace.tsx:1941` |
| `offset from the seed alert, not from the row above` | 相对种子告警的偏移量，而不是相对上一行 | title；offset=偏移量；row above=上一行 | `apps/web/src/components/cases/CaseWorkspace.tsx:1975` |
| `score {value}` | 评分 {value} | 评分（§3.4 `Risk score`=风险评分 的短形式）+ 数值插值 | `apps/web/src/components/cases/CaseWorkspace.tsx:1998` |
| `distance {value}` | 距离 {value} | 距离 + 数值插值 | `apps/web/src/components/cases/CaseWorkspace.tsx:2000` |
| `Shared with previous link: {kind}` | 与上一链节共享：{kind} | 共现要素；`{kind}` 是要素类型（数据） | `apps/web/src/components/cases/CaseWorkspace.tsx:2013` |
| `Entities in chain ({count})` | 链中的实体（{count}） | 链中的实体 + 全角括号与计数 | `apps/web/src/components/cases/CaseWorkspace.tsx:2059` |
| `Chain computed at` | 攻击链计算于 | computed at=计算于（时间点） | `apps/web/src/components/cases/CaseWorkspace.tsx:2087` |
| `seed alert` | 种子告警 | seed alert=种子告警 | `apps/web/src/components/cases/CaseWorkspace.tsx:2095` |
| `Attack chain time window` | 攻击链时间窗 | aria 文案；攻击链 + 时间窗 | `apps/web/src/components/cases/CaseWorkspace.tsx:2113` |
| `recon` | 侦察 | `AGENT_LABELS` 眉标；侦察 | `apps/web/src/components/cases/CaseWorkspace.tsx:2156` |
| `forensic` | 取证 | 同上；取证 | `apps/web/src/components/cases/CaseWorkspace.tsx:2157` |
| `responder` | 响应 | 同上；响应 | `apps/web/src/components/cases/CaseWorkspace.tsx:2158` |
| `done` | 完成 | 任务态／步骤态共用；取「完成」（`AGENT_LABELS` 的 `completed` 也映射到它），不用「已完成」以同时适配两种语境 | `apps/web/src/components/cases/CaseWorkspace.tsx:232` |
| `error` | 出错 | 步骤态；取「出错」，与连接器状态 `Error`=错误 分层（§3.1 已注明两词分开） | `apps/web/src/components/cases/CaseWorkspace.tsx:2161` |
| `Live agent steps` | 实时智能体步骤 | real-time=实时；agent steps=智能体步骤 | `apps/web/src/components/cases/CaseWorkspace.tsx:2175` |
| `No report yet` | 尚无报告 | 空态模板「尚无X」 | `apps/web/src/components/cases/CaseWorkspace.tsx:2244` |
| `Run an investigation to generate a report.` | 运行调查以生成报告。 | 沿用 §3.3 首轮表 `Run an investigation to generate a report.`=运行调查以生成报告。 | `apps/web/src/components/cases/CaseWorkspace.tsx:2245` |
| `Incident Report` | 安全事件报告 | incident 按 §5 P-01 取「安全事件」→ 安全事件报告（与 case=案件 同屏分层） | `apps/web/src/components/cases/CaseWorkspace.tsx:2254` |
| `Download .md` | 下载 .md | `.md` 是文件扩展名，原样保留（§6.9 数据类） | `apps/web/src/components/cases/CaseWorkspace.tsx:2270` |
| `Download PDF` | 下载 PDF | PDF 保留原文（§1.2.1 同类：标准／格式名不译） | `apps/web/src/components/cases/CaseWorkspace.tsx:2290` |
| `PDF error: {reason}` | PDF 错误：{reason} | PDF 保留原文 + 全角冒号；`{reason}` 数据 | `apps/web/src/components/cases/CaseWorkspace.tsx:2298` |
| `PDF download failed` | PDF 下载失败 | 现象直陈（§1.4） | `apps/web/src/components/cases/CaseWorkspace.tsx:2235` |
| `Failed to load the incident timeline` | 无法加载事件时间线 | §1.4 错误句（无法加载X）；incident timeline=事件时间线（§3.3） | `apps/web/src/components/cases/CaseWorkspace.tsx:2384` |
| `No timeline yet` | 尚无时间线 | 空态模板「尚无X」 | `apps/web/src/components/cases/CaseWorkspace.tsx:2393` |
| `This case has no chronology to show.` | 该案件没有可展示的时序。 | chronology=时序（与 `Timeline`=时间线 分开，§3.3 `Incident chronology` 同口径） | `apps/web/src/components/cases/CaseWorkspace.tsx:2394` |
| `by` | 由 | 时间线的操作人行前缀；取「由」 | `apps/web/src/components/cases/CaseWorkspace.tsx:306` |
| `todo` | 待处理 | 任务三态首态；中文项目管理惯用词取「待处理」（同屏 `in progress`=进行中、`done`=完成） | `apps/web/src/components/cases/CaseWorkspace.tsx:230` |
| `in progress` | 进行中 | 任务态；取「进行中」（同屏 `todo`=待处理、`done`=完成） | `apps/web/src/components/cases/CaseWorkspace.tsx:231` |

补登：`SEVERITY_LABEL` 枚举值（5 条，收尾体检发现）

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `critical` | 严重 | §3.4 `Critical`=严重 的小写枚举形态；`t2` 精确匹配，大小写是两个 key，不登记则中文页渲染大写英文 | `apps/web/src/components/cases/CaseWorkspace.tsx:236` |
| `high` | 高危 | §3.4 `High`=高危 的小写枚举形态；`t2` 精确匹配，大小写是两个 key，不登记则中文页渲染大写英文 | `apps/web/src/components/cases/CaseWorkspace.tsx:237` |
| `medium` | 中危 | §3.4 `Medium`=中危 的小写枚举形态；`t2` 精确匹配，大小写是两个 key，不登记则中文页渲染大写英文 | `apps/web/src/components/cases/CaseWorkspace.tsx:238` |
| `low` | 低危 | §3.4 `Low`=低危 的小写枚举形态；`t2` 精确匹配，大小写是两个 key，不登记则中文页渲染大写英文 | `apps/web/src/components/cases/CaseWorkspace.tsx:239` |
| `info` | 信息 | §3.4 `Info`=信息 的小写枚举形态；`t2` 精确匹配，大小写是两个 key，不登记则中文页渲染大写英文 | `apps/web/src/components/cases/CaseWorkspace.tsx:240` |

#### 3.3b 批次 B3b：案件侧面板（224 条，2026-12-31）

本批接线 cases 区其余十个侧面板：`InvestigationLedger.tsx`（56 条）、`ForensicCollectionPanel.tsx`（30 条）、`RegulatoryClocksPanel.tsx`（26 条）、`replay/ReplayControls.tsx`（24 条）、`CaseSharesPanel.tsx`（23 条）、`SharedCaseView.tsx`（18 条）、`RelatedCasesPanel.tsx`（16 条）、`AnalystWorkload.tsx`（12 条）、`WarRoomPanel.tsx`（10 条）、`IncidentTimeline.tsx`（9 条），合计登记 224 条。

交接清单实测 223 条（先前按 150 条估算，属过期估计），收尾时补登 1 条——`InvestigationLedger.tsx:780` 的 `Couldn't load explanation: {reason}`（explanation=解读，§5 P-16），故本批为 224 条；224 条全部是本次新增登记，既有 key 一个未重复。

其中 14 条的展示词沿用 §3.3 首轮表已预留的行，本轮接线后才真正登记，用词与首轮表逐字一致：`Incident timeline`、`Incident chronology`、`Forensic collection`、`Related cases`、`Shared case`、`Outside responders`、`Expires after`、`Regulatory reporting`、`Start a clock`、`Mark filed`、`Analyst workload`、`Mean to close`、`Overdue`、`Export signed JSON for auditor handoff`。其余 210 条为本批新定词。

§3.3 标题计数沿用 §3.3a 的「批次累计新增」记账法，从 220 累加到 444（220 + 224）。该口径按批次各自计数、不与首轮表的预留行去重：§3.3 去重后的 key 数为 430（28 + 192 + 224 − 14）。

口径要点（与下文各行一一对应）：

- **面板名与既有术语一律沿用定版**：war room=作战室（§5 P-09）、ledger=台账（§5 P-08）、incident=安全事件（§5 P-01）、chronology=时序（与 timeline=时间线 分开）、explanation=解读（§5 P-16）、indicator=指标（§3.4）、severity 取 §3.4 五档；`agent`=智能体（§2），筛选器读作「按智能体筛选」。
- **回放控件**：`replay`=回放；`Pause replay`/`Play replay`=暂停回放／播放回放，`Replay playing`/`Replay paused`=回放播放中／回放已暂停；节奏二选一 `Fixed`=固定步长、`Realtime`=实时；`Speed`=播放速度与 `Replay speed`=回放速度是两个 key，不合并。
- **监管报送**：`regime`=报送制度、`clock`=计时（法定时限）、`filed`=报送、`authority`=主管机关；`Open` 在计时卡里是状态「未结」，与动作 open（`Open failed.`=打开失败）分开。
- **取证采集状态机**：`waiting for approval`/`denied`/`expired`/`started` = 等待审批／已拒绝／已过期／已启动；`approved; did not run ({state})` 保留分号连接，取「已批准；未执行（{state}）」。
- **共享链接**：`scope`=可见范围、`expiry`=有效期、`recipient`=接收人、`organisation`=组织（保留英式拼写）、`revoked`=已撤销；`Shared with {recipient}{organisation} until {expires}.` 两个相邻占位符之间不加中文标点。
- **量词**：告警用「条」、案件用「起」、事件用「个」、步骤用「步」、数据行用「行」、模型用「个」、采集项用「个」、匹配项用「个」、链接用「个」；`{count} bytes` 保留原单位「字节」。
- **单复数两个英文 key、一条中文**：` · {count} event`/` · {count} events`、`Would collect {count} artifact`/`Would collect {count} artifacts`、`{count} row`/`{count} rows`、`{count} model`/`{count} models`、`{count} active link`/`{count} active links`、`{count} shared alert`/`{count} shared alerts`、`{count} shared observable`/`{count} shared observables`、`used {count} time`/`used {count} times`，以及 ` Showing {count} match; …`/` Showing {count} matches; …`。
- **前导空格与句子片段是原句的一部分**：` · hosts: {hosts}`、` · users: {users}`、` · IPs: {ips}`、` · {count} event(s)`、` Showing {count} match(es)…`、` shown (more on the Velociraptor server)`、` for {stages}`、`. Requesting creates an approval; …`、` (the case has no ATT&CK tactics yet, so the baseline only)`，拼接处既不加空格也不删空格。
- **禁区未包**（§6）：`Slack`/`Teams`/`Velociraptor`/`AiSOC`/`JSON`/`API`/`UTC`/`USD`/`ID`/`IP`/`ATT&CK` 等厂商名、单位与框架标识原样；`▶︎`/`⏸︎` 图标字形原样；载荷区四处按 §6.11 保持英文——`Replay hashes`（`InvestigationLedger.tsx:826`）、`input`（`:831`）、`output`（`:834`）、`Payload`（`:842`）。

遗留项（本批未改，待下一轮定夺）：`InvestigationLedger.tsx:319` 的提示句英文写作 `Investigate with AI`，而页头按钮是 `Investigate with agent`（§3.3a 定版「用智能体调查」）；译文按英文原句取「用 AI 调查」，与按钮显示不一致。改英文原句或改译文都超出本批「只译文案、不动组件措辞」的范围，先记为遗留。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `War room` | 作战室 | 面板名与 aria 同词；war room=作战室（§5 P-09），Slack 频道隐喻不外译 | `apps/web/src/components/cases/WarRoomPanel.tsx:87` |
| `not mirroring — {error}` | 未在镜像 —— {error} | 破折号「——」；mirror=镜像，`{error}` 是上游错误（数据） | `apps/web/src/components/cases/WarRoomPanel.tsx:35` |
| `waiting for the first sync` | 等待首次同步 | 状态句；首次同步未发生，直译兜底 | `apps/web/src/components/cases/WarRoomPanel.tsx:42` |
| `mirroring · last synced {time}` | 正在镜像 · 上次同步 {time} | 间隔号「·」原样（§6.10）；`{time}` 是本地格式化时间（数据） | `apps/web/src/components/cases/WarRoomPanel.tsx:46` |
| `Open failed.` | 打开失败。 | §1.4 错误句；open 在此是「打开作战室」的动作 | `apps/web/src/components/cases/WarRoomPanel.tsx:75` |
| `Open in Slack` | 在 Slack 中打开 | `Slack` 是厂商名，保留原文（§6.8） | `apps/web/src/components/cases/WarRoomPanel.tsx:97` |
| `Open in Teams` | 在 Teams 中打开 | `Teams` 是厂商名，保留原文（§6.8） | `apps/web/src/components/cases/WarRoomPanel.tsx:105` |
| `Couldn't load war rooms for this case.` | 无法加载该案件的作战室。 | war room=作战室（§5 P-09）；§1.4 错误句模板（现象直陈，不写成「找不到」） | `apps/web/src/components/cases/WarRoomPanel.tsx:120` |
| `No war room yet. Opening one creates a channel, invites the assignees and mirrors the case timeline into it.` | 尚无作战室。开设一个会创建频道、邀请负责人，并把案件时间线镜像到其中。 | war room=作战室（§5 P-09）；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/WarRoomPanel.tsx:125` |
| `(closed)` | （已关闭） | 状态后缀；closed=已关闭（§3.3 首轮表 `Closed` 同词根），括号取全角 | `apps/web/src/components/cases/WarRoomPanel.tsx:135` |
| `The case could not be loaded ({status}).` | 无法加载该案件（{status}）。 | case=案件（官方）；§1.4 错误句模板（现象直陈，不写成「找不到」）；括号取全角（§1.2.8） | `apps/web/src/components/cases/SharedCaseView.tsx:44` |
| `The comment was not saved ({status}).` | 评论未保存（{status}）。 | comment=评论；括号取全角（§1.2.8） | `apps/web/src/components/cases/SharedCaseView.tsx:72` |
| `Shared from AiSOC` | 由 AiSOC 共享 | 来源标识；`AiSOC` 保留原文（§6.8） | `apps/web/src/components/cases/SharedCaseView.tsx:87` |
| `Shared case` | 共享案件 | §3.3 首轮表 `Shared case`=共享案件 | `apps/web/src/components/cases/SharedCaseView.tsx:94` |
| `This page needs the full link you were sent, including the part after the #.` | 本页面需要您收到的完整链接，包含 # 之后的部分。 | `#` 是 URL 片段分隔符，原样（§6.6） | `apps/web/src/components/cases/SharedCaseView.tsx:98` |
| `not set` | 未设置 | 空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/SharedCaseView.tsx:105` |
| `Shared with {recipient}{organisation} until {expires}. The sharing team can see each time this page is opened.` | 共享给 {recipient}{organisation}，有效期至 {expires}。共享团队可以看到本页面每次被打开的时间。 | 两个相邻占位符之间不加中文标点；`{expires}` 是格式化时间（数据） | `apps/web/src/components/cases/SharedCaseView.tsx:111` |
| `No alerts are linked to this case.` | 该案件尚未关联任何告警。 | alert=告警（§2）；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/SharedCaseView.tsx:125` |
| `time not recorded` | 时间未记录 | 空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/SharedCaseView.tsx:134` |
| ` · hosts: {hosts}` |  · 主机：{hosts} | 前导空格与间隔号属原句（同 §3.3 首轮表 ` — SSO default` 处理）；`IP`/`hosts` 作字段名取「主机」 | `apps/web/src/components/cases/SharedCaseView.tsx:135` |
| ` · users: {users}` |  · 用户：{users} | 同上；users=用户 | `apps/web/src/components/cases/SharedCaseView.tsx:136` |
| ` · IPs: {ips}` |  · IP 地址：{ips} | 同上；IP 保留原文（§6.6） | `apps/web/src/components/cases/SharedCaseView.tsx:137` |
| `No indicators are recorded on this case's alerts.` | 该案件的告警上没有记录任何指标。 | indicator=指标（§3.4）；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/SharedCaseView.tsx:151` |
| `No comments yet.` | 尚无评论。 | comment=评论；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/SharedCaseView.tsx:170` |
| `Indicators` | 指标 | §3.4 `Indicators`=指标（`Indicators of Compromise` 的短形式） | `apps/web/src/components/cases/SharedCaseView.tsx:148` |
| `Comments` | 评论 | comment=评论（与 `Notes & comments`=备注与评论 同词根，§3.3） | `apps/web/src/components/cases/SharedCaseView.tsx:168` |
| `Add a comment for the team` | 为团队添加评论 | comment=评论 | `apps/web/src/components/cases/SharedCaseView.tsx:189` |
| `Send comment` | 发送评论 | comment=评论 | `apps/web/src/components/cases/SharedCaseView.tsx:202` |
| `{count} shared alert` | {count} 条共享告警 | share=共享；告警用「条」 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:26` |
| `{count} shared alerts` | {count} 条共享告警 | share=共享；告警用「条」 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:26` |
| `Showing {shown} of {total} shared alerts.` | 显示 {total} 条共享告警中的 {shown} 条。 | share=共享；告警用「条」 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:44` |
| `{count} shared observable` | {count} 个共享可观测对象 | observable=可观测对象；可观测对象用「个」 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:55` |
| `{count} shared observables` | {count} 个共享可观测对象 | observable=可观测对象；可观测对象用「个」 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:55` |
| `Showing {shown} of {total} shared observables.` | 显示 {total} 个共享可观测对象中的 {shown} 个。 | observable=可观测对象；可观测对象用「个」 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:71` |
| `Related cases` | 关联案件 | case=案件（官方） | `apps/web/src/components/cases/RelatedCasesPanel.tsx:94` |
| `Shared alerts or exact observable matches in this tenant. Review the evidence to decide whether the cases belong to the same incident.` | 本租户内的共享告警或完全匹配的可观测对象。请审阅证据，判断这些案件是否属于同一起安全事件。 | incident=安全事件（§5 P-01） | `apps/web/src/components/cases/RelatedCasesPanel.tsx:102` |
| `Could not load related cases.` | 无法加载关联案件。 | case=案件（官方）；§1.4 错误句模板（现象直陈，不写成「找不到」） | `apps/web/src/components/cases/RelatedCasesPanel.tsx:120` |
| `Try again to check for shared evidence.` | 重试以检查共享证据。 | share=共享 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:121` |
| `Retrying…` | 正在重试… | `…` 原样（§1.2.8） | `apps/web/src/components/cases/RelatedCasesPanel.tsx:128` |
| `Finding related cases…` | 正在查找关联案件… | case=案件（官方）；`…` 原样（§1.2.8） | `apps/web/src/components/cases/RelatedCasesPanel.tsx:132` |
| `No related cases found` | 未找到关联案件 | case=案件（官方）；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/RelatedCasesPanel.tsx:134` |
| `Ranked by shared alerts, then shared observables, then newest case.` | 依次按共享告警、共享可观测对象与最新案件排序。 | observable=可观测对象 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:138` |
| ` Showing {count} match; additional related cases exist.` | 显示 {count} 个匹配项；还存在其他关联案件。 | case=案件（官方）；匹配项用「个」 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:142` |
| ` Showing {count} matches; additional related cases exist.` | 显示 {count} 个匹配项；还存在其他关联案件。 | case=案件（官方）；匹配项用「个」 | `apps/web/src/components/cases/RelatedCasesPanel.tsx:143` |
| `Open` | 未结 | 计时状态首态；此处指「时限尚未结案」取「未结」，非动作 open（动作见 ctx=case／marketplace 两条）。**B5d-hotfix**：这条裸词条已按 ctx-only 政策删除，`STATE_LABEL`（`:25-31`）经 `:62` 的 `t2(STATE_LABEL[clock.state])` 渲染，故该面恢复 B5d 前的英文回退态（B5d 前即渲染英文，不是本次新增的退化）；待 cases 区域批次以专用 ctx 接线（如 `regulatory-clock`）后重登记，挂账跟踪 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:26` |
| `Overdue` | 已超期 | 与 §3.3 首轮表 `Overdue`=已超期 同词根 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:27` |
| `Filed on time` | 按时报送 | file a report=报送；on time=按时 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:28` |
| `Filed late` | 逾期报送 | 同上；late=逾期 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:29` |
| `Not required` | 无需报送 | 无需报送；与 `Why not required` 成对 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:30` |
| `Due {due} UTC to {authority}` | 应于 {due}（UTC）向{authority}报送 | `UTC` 保留原文（§6.10）；due=应于…报送 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:77` |
| `Due {due} UTC to {authority} ({distance} left)` | 应于 {due}（UTC）向{authority}报送（剩余 {distance}） | authority=主管机关；括号取全角（§1.2.8） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:66` |
| `Due {due} UTC to {authority} ({distance} past due)` | 应于 {due}（UTC）向{authority}报送（已超出 {distance}） | authority=主管机关；括号取全角（§1.2.8） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:72` |
| `the authority` | 该主管机关 | 原因兜底片段；authority=主管机关 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:46` |
| `Reference: {reference}` | 报送编号：{reference} | 报送编号；reference 在此是监管回执号（数据） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:82` |
| `Note: {note}` | 备注：{note} | 冒号取全角「：」（§1.2.8） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:86` |
| `Draft report` | 起草报告 | 直译兜底 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:102` |
| `{label} reference` | {label} 报送编号 | `{label}` 插的是已译监管制度名 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:107` |
| `Authority reference` | 主管机关报送编号 | 同上报送编号的口径 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:109` |
| `Mark filed` | 标记为已报送 | §3.3 首轮表 `Mark filed`=标记为已报送 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:118` |
| `{label} reason not required` | {label} 无需报送的原因 | 同上；reason not required=无需报送的原因 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:121` |
| `Why not required` | 为何无需报送 | 直译兜底 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:123` |
| `Choose at least one regime and when the clock starts.` | 请至少选择一个报送制度，并选择计时开始时间。 | regime=报送制度 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:172` |
| `Regulatory reporting` | 监管报送 | §3.3 首轮表 `Regulatory reporting`=监管报送 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:187` |
| `Start the clocks that apply to this incident. Deadlines are computed in UTC from the time you give.` | 为本安全事件启动适用的计时。截止时间按您给出的时间以 UTC 计算。 | incident=安全事件（§5 P-01） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:190` |
| `Could not load clocks: {reason}` | 无法加载计时：{reason} | clock=计时（法定时限）；§1.4 错误句模板（现象直陈，不写成「找不到」）；冒号取全角「：」（§1.2.8） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:195` |
| `No reporting clocks started.` | 尚无已启动的报送计时。 | clock=计时（法定时限）；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:199` |
| `Start a clock` | 启动计时 | §3.3 首轮表 `Start a clock`=启动计时 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:211` |
| `Starts {from}` | 起算于 {from} | 直译兜底 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:214` |
| `Clock starts at` | 计时开始时间 | 直译兜底 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:227` |
| `Start` | 启动 | 按钮；与 `Start a clock` 同一动作，取「启动」 | `apps/web/src/components/cases/RegulatoryClocksPanel.tsx:236` |
| `Incident timeline` | 事件时间线 | §3.3 首轮表 `Incident timeline`=事件时间线 | `apps/web/src/components/cases/IncidentTimeline.tsx:125` |
| `{count} alert` | {count} 条告警 | alert=告警（§2）；告警用「条」 | `apps/web/src/components/cases/IncidentTimeline.tsx:127` |
| ` · {count} event` |  · {count} 个事件 | 事件用「个」 | `apps/web/src/components/cases/IncidentTimeline.tsx:129` |
| ` · {count} events` |  · {count} 个事件 | 事件用「个」 | `apps/web/src/components/cases/IncidentTimeline.tsx:129` |
| `No alerts are linked to this case yet, so there is no chronology to show.` | 该案件尚未关联告警，因此没有可展示的时序。 | chronology=时序（与 timeline=时间线 分开，§3.3）；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/IncidentTimeline.tsx:151` |
| `Incident chronology` | 事件时序 | §3.3 首轮表 `Incident chronology`=事件时序 | `apps/web/src/components/cases/IncidentTimeline.tsx:155` |
| `Not placed in an attack story` | 未归入攻击叙事 | attack story=攻击叙事；与 attack chain／attack path 分开（§3.3、P-10） | `apps/web/src/components/cases/IncidentTimeline.tsx:162` |
| `alert` | 告警 | 单字词条（步骤类型）；alert=告警 | `apps/web/src/components/cases/IncidentTimeline.tsx:95` |
| `event` | 事件 | 单字词条（步骤类型）；event=事件 | `apps/web/src/components/cases/IncidentTimeline.tsx:193` |
| `Forensic collection` | 取证采集 | §3.3 首轮表 `Forensic collection`=取证采集 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:142` |
| `waiting for approval` | 等待审批 | 审批态；与 `approved; did not run ({state})` 同一状态机 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:39` |
| `denied` | 已拒绝 | 审批态；取「已拒绝」 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:40` |
| `expired` | 已过期 | 审批态；取「已过期」（与共享链接 `expired` 同词） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:41` |
| `started` | 已启动 | 采集态；取「已启动」 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:49` |
| `approved; did not run ({state})` | 已批准；未执行（{state}） | 分号连接两段，`{state}` 是上游状态码（数据） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:45` |
| `Read failed: {error}` | 读取失败：{error} | §1.4 错误句模板（现象直陈，不写成「找不到」）；冒号取全角「：」（§1.2.8） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:65` |
| `read {time}` | 读取于 {time} | 直译兜底 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:73` |
| `No artifact has produced rows yet.` | 尚无采集项产生数据行。 | artifact=产物；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:76` |
| `{count} row` | {count} 行 | 数据行用「行」 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:83` |
| `{count} rows` | {count} 行 | 数据行用「行」 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:83` |
| ` shown (more on the Velociraptor server)` | 已展示（更多内容在 Velociraptor 服务器上） | `Velociraptor` 是产品名，保留原文（§6.8）；本片段紧接 `{count} rows` | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:84` |
| `Request failed.` | 请求失败。 | §1.4 错误句模板（现象直陈，不写成「找不到」） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:116` |
| `Read failed.` | 读取失败。 | §1.4 错误句模板（现象直陈，不写成「找不到」） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:130` |
| `Hostname` | 主机名 | 主机名；与 `主机` 区分（hostname 是字段名，host 是实体） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:153` |
| `Operating system` | 操作系统 | 操作系统；直译兜底 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:162` |
| `Requesting…` | 正在请求… | `…` 原样（§1.2.8） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:184` |
| `Request collection` | 请求采集 | 直译兜底 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:184` |
| `Planning…` | 正在规划… | `…` 原样（§1.2.8） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:191` |
| `Couldn't load the collection plan.` | 无法加载采集计划。 | §1.4 错误句模板（现象直陈，不写成「找不到」） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:194` |
| `Would collect {count} artifact` | 将采集 {count} 个采集项 | 单复数两条 key（`artifact`／`artifacts`），中文同一条 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:199` |
| `Would collect {count} artifacts` | 将采集 {count} 个采集项 | artifact=产物；采集项用「个」 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:199` |
| ` for {stages}` | 针对 {stages} | 句子片段；`{stages}` 是已译阶段名列表（数据） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:203` |
| ` (the case has no ATT&CK tactics yet, so the baseline only)` | （该案件尚无 ATT&CK 战术，因此只采集基线项） | `ATT&CK` 是框架名，保留原文（§2、§6.2） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:204` |
| `. Requesting creates an approval; it runs once another analyst approves it.` | 。请求会创建一条审批；需另一位分析员批准后才会执行。 | 句子片段：前接 `{count} artifacts`，故以「。」起句 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:205` |
| `Couldn't load forensic collections for this case.` | 无法加载该案件的取证采集。 | forensic=取证；§1.4 错误句模板（现象直陈，不写成「找不到」） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:230` |
| `No collection requested on this case.` | 该案件尚无采集请求。 | case=案件（官方）；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:233` |
| `{count} artifacts` | {count} 个采集项 | artifact=产物；采集项用「个」 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:242` |
| `Reading…` | 正在读取… | `…` 原样（§1.2.8） | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:254` |
| `Read results` | 读取结果 | 直译兜底 | `apps/web/src/components/cases/ForensicCollectionPanel.tsx:13` |
| `Outside responders` | 外部响应人员 | §3.3 首轮表 `Outside responders`=外部响应人员 | `apps/web/src/components/cases/CaseSharesPanel.tsx:114` |
| `could not load shares` | 无法加载共享 | §1.4 错误句；原因兜底片段（首字母小写是原句形态） | `apps/web/src/components/cases/CaseSharesPanel.tsx:118` |
| `{count} active link` | {count} 个有效链接 | 链接用「个」 | `apps/web/src/components/cases/CaseSharesPanel.tsx:119` |
| `{count} active links` | {count} 个有效链接 | 链接用「个」 | `apps/web/src/components/cases/CaseSharesPanel.tsx:119` |
| `Share this case` | 共享此案件 | 按钮；share=共享、case=案件 | `apps/web/src/components/cases/CaseSharesPanel.tsx:122` |
| `Close` | 关闭 | 按钮；取「关闭」动词（与 `(closed)` 的状态义分开） | `apps/web/src/components/cases/CaseSharesPanel.tsx:122` |
| `Recipient email` | 接收人邮箱 | 直译兜底 | `apps/web/src/components/cases/CaseSharesPanel.tsx:130` |
| `Organisation (optional)` | 组织（可选） | 英式拼写 organisation；括号取全角 | `apps/web/src/components/cases/CaseSharesPanel.tsx:139` |
| `Expires after` | 过期时间 | §3.3 首轮表 `Expires after`=过期时间 | `apps/web/src/components/cases/CaseSharesPanel.tsx:147` |
| `3 days` | 3 天 | 时长选项；数字与单位之间加空格对齐 `24 hours` | `apps/web/src/components/cases/CaseSharesPanel.tsx:36` |
| `7 days` | 7 天 | 同上 | `apps/web/src/components/cases/CaseSharesPanel.tsx:37` |
| `30 days` | 30 天 | 同上 | `apps/web/src/components/cases/CaseSharesPanel.tsx:38` |
| `They always see the title, severity, status and description. Also share:` | 他们始终可以看到标题、严重级别、状态与描述。另外共享： | share=共享 | `apps/web/src/components/cases/CaseSharesPanel.tsx:163` |
| `Alerts (title, severity, time, hosts, users, IPs)` | 告警（标题、严重级别、时间、主机、用户、IP） | 共享范围枚举，逐项按 §2 词根；`IP` 保留原文 | `apps/web/src/components/cases/CaseSharesPanel.tsx:28` |
| `Comment thread, including internal comments` | 评论串，含内部评论 | thread=评论串；internal comments=内部评论 | `apps/web/src/components/cases/CaseSharesPanel.tsx:30` |
| `Let them add comments` | 允许其添加评论 | 动态取词（`SCOPE_LABELS`）的显示值；直译兜底 | `apps/web/src/components/cases/CaseSharesPanel.tsx:31` |
| `Create link` | 创建链接 | 直译兜底 | `apps/web/src/components/cases/CaseSharesPanel.tsx:177` |
| `Copy this link now. It will not be shown again.` | 立即复制此链接。它不会再次显示。 | 直译兜底 | `apps/web/src/components/cases/CaseSharesPanel.tsx:181` |
| `revoked` | 已撤销 | 共享链接状态；取「已撤销」，与 `Revoke`=撤销 同词根 | `apps/web/src/components/cases/CaseSharesPanel.tsx:201` |
| `until {time}` | 有效期至 {time} | 有效期至；`{time}` 是本地格式化时间（数据） | `apps/web/src/components/cases/CaseSharesPanel.tsx:203` |
| `summary only` | 仅摘要 | 共享范围；summary=摘要 | `apps/web/src/components/cases/CaseSharesPanel.tsx:207` |
| `used {count} time` | 已使用 {count} 次 | 单复数两条 key，中文同一条（次数用「次」） | `apps/web/src/components/cases/CaseSharesPanel.tsx:210` |
| `used {count} times` | 已使用 {count} 次 | 同上 | `apps/web/src/components/cases/CaseSharesPanel.tsx:210` |
| `Analyst workload` | 分析员工作量 | §3.3 首轮表 `Analyst workload`=分析员工作量 | `apps/web/src/components/cases/AnalystWorkload.tsx:60` |
| `last {count} days` | 最近 {count} 天 | 直译兜底 | `apps/web/src/components/cases/AnalystWorkload.tsx:64` |
| `Couldn't load workload. The cases API didn't respond.` | 无法加载工作量。案件 API 没有响应。 | case=案件（官方）；§1.4 错误句模板（现象直陈，不写成「找不到」） | `apps/web/src/components/cases/AnalystWorkload.tsx:71` |
| `No case has an assignee in this window, so there is no workload to show.` | 此时间窗内没有案件有负责人，因此没有可展示的工作量。 | case=案件（官方）；空态／缺省态模板（§1.4「尚无／没有」句） | `apps/web/src/components/cases/AnalystWorkload.tsx:75` |
| ` {count} open case(s) are unassigned.` | 另有 {count} 起未结案件未分配负责人。 | case=案件（官方）；案件用「起」 | `apps/web/src/components/cases/AnalystWorkload.tsx:77` |
| `This analyst has closed no cases in the window, so there is nothing to average.` | 该分析员在此时间窗内没有关闭任何案件，因此没有可平均的数据。 | case=案件（官方） | `apps/web/src/components/cases/AnalystWorkload.tsx:37` |
| `no data` | 无数据 | 空值占位；取「无数据」 | `apps/web/src/components/cases/AnalystWorkload.tsx:16` |
| `over {count}` | 基于 {count} 起 | 工具提示；over 在此是「基于多少次关闭计算」，补出量词「起」 | `apps/web/src/components/cases/AnalystWorkload.tsx:46` |
| `Analyst` | 分析员 | 表头；analyst=分析员（与 `分析人员` 区分：本表统一「分析员」） | `apps/web/src/components/cases/AnalystWorkload.tsx:84` |
| `High / critical` | 高危 / 严重 | 严重级别嵌套写法；按 §3.4 五档取「高危 / 严重」 | `apps/web/src/components/cases/AnalystWorkload.tsx:86` |
| `Mean to close` | 平均关闭时长 | §3.3 首轮表 `Mean to close`=平均关闭时长 | `apps/web/src/components/cases/AnalystWorkload.tsx:89` |
| `Unassigned` | 未分配 | §3.4 `Unassigned`=未分配 | `apps/web/src/components/cases/AnalystWorkload.tsx:107` |
| `Investigation replay controls` | 调查回放控件 | replay=回放 | `apps/web/src/components/cases/replay/ReplayControls.tsx:74` |
| `Fixed` | 固定步长 | 回放节奏二选一；fixed cadence=固定步长 | `apps/web/src/components/cases/replay/ReplayControls.tsx:83` |
| `Fixed 1s cadence per step (good for screen recording)` | 每步固定 1 秒节奏（适合录屏） | title；`1s` 单位原样（§6.10） | `apps/web/src/components/cases/replay/ReplayControls.tsx:81` |
| `Realtime` | 实时 | 回放节奏二选一；取「实时」 | `apps/web/src/components/cases/replay/ReplayControls.tsx:90` |
| `Use each step's own duration (real agent pacing, clamped 50–8000ms)` | 按每步自身时长播放（真实智能体节奏，限制在 50–8000ms） | title；`ms` 与范围连字符原样（§6.10） | `apps/web/src/components/cases/replay/ReplayControls.tsx:88` |
| `Step backward` | 后退一步 | aria；step=步骤、backward=后退一步 | `apps/web/src/components/cases/replay/ReplayControls.tsx:101` |
| `Previous step` | 上一步 | title；与 `Next step` 成对 | `apps/web/src/components/cases/replay/ReplayControls.tsx:102` |
| `Pause replay` | 暂停回放 | aria；replay=回放 | `apps/web/src/components/cases/replay/ReplayControls.tsx:111` |
| `Play replay` | 播放回放 | aria；同上 | `apps/web/src/components/cases/replay/ReplayControls.tsx:111` |
| `Pause` | 暂停 | title；动作词，取「暂停」 | `apps/web/src/components/cases/replay/ReplayControls.tsx:113` |
| `Play` | 播放 | title；动作词，取「播放」 | `apps/web/src/components/cases/replay/ReplayControls.tsx:113` |
| `⏸︎ Pause` | ⏸︎ 暂停 | 按钮内文字含图标字形 `⏸︎`，字形原样保留（§6.10） | `apps/web/src/components/cases/replay/ReplayControls.tsx:115` |
| `▶︎ Play` | ▶︎ 播放 | 按钮内文字含图标字形 `▶︎`，字形原样保留（§6.10） | `apps/web/src/components/cases/replay/ReplayControls.tsx:115` |
| `Step forward` | 前进一步 | aria；与 `Step backward` 成对 | `apps/web/src/components/cases/replay/ReplayControls.tsx:122` |
| `Next step` | 下一步 | title；同上 | `apps/web/src/components/cases/replay/ReplayControls.tsx:123` |
| `Stop and rewind` | 停止并回退 | aria；rewind=回退 | `apps/web/src/components/cases/replay/ReplayControls.tsx:132` |
| `Rewind to first step` | 回退到第一步 | title；first step=第一步 | `apps/web/src/components/cases/replay/ReplayControls.tsx:133` |
| `Speed` | 播放速度 | 标签；取「播放速度」的短形 | `apps/web/src/components/cases/replay/ReplayControls.tsx:142` |
| `Replay speed` | 回放速度 | aria；与 `Speed` 是两个 key | `apps/web/src/components/cases/replay/ReplayControls.tsx:149` |
| `Seek to step` | 跳转到步骤 | aria；seek=跳转到 | `apps/web/src/components/cases/replay/ReplayControls.tsx:169` |
| `No events` | 无事件 | 空态（§1.4） | `apps/web/src/components/cases/replay/ReplayControls.tsx:191` |
| `Step {current} of {total}` | 第 {current} 步，共 {total} 步 | 计数句；两个占位符都要保住（gate 按多重集比对） | `apps/web/src/components/cases/replay/ReplayControls.tsx:192` |
| `Replay playing` | 回放播放中 | 状态播报；aria-live | `apps/web/src/components/cases/replay/ReplayControls.tsx:218` |
| `Replay paused` | 回放已暂停 | 状态播报；与 `Replay playing` 成对 | `apps/web/src/components/cases/replay/ReplayControls.tsx:218` |
| `Ledger unavailable` | 台账不可用 | §1.4 错误句（不可用）；ledger=台账（§5 P-08） | `apps/web/src/components/cases/InvestigationLedger.tsx:306` |
| `The investigation ledger API isn't reachable. Make sure the API service is running.` | 调查台账 API 不可达。请确认 API 服务正在运行。 | `API` 保留原文（§2）；撤销缩写会与运维口径脱节 | `apps/web/src/components/cases/InvestigationLedger.tsx:308` |
| `No investigations recorded yet` | 尚无调查记录 | 空态模板「尚无X」；investigation=调查 | `apps/web/src/components/cases/InvestigationLedger.tsx:317` |
| `Click ‘Investigate with AI’ in the header to launch the agent. Every prompt, tool call, and decision will be logged here for replay and audit.` | 请点击页头的“用 AI 调查”启动智能体。每一次提示、工具调用与决策都会记录在这里，供回放与审计。 | 弯引号 `‘…’` 取全角「“…”」（§1.2.7）；英文原句里的按钮名是 `Investigate with AI`，按原句取「用 AI 调查」；页头按钮实为 `Investigate with agent`（§3.3a `用智能体调查`），两处名称待统一，见 §3.3b 遗留项 | `apps/web/src/components/cases/InvestigationLedger.tsx:319` |
| `Filter by event kind` | 按事件类型筛选 | aria；event kind=事件类型 | `apps/web/src/components/cases/InvestigationLedger.tsx:352` |
| `All kinds ({count})` | 全部类型（{count}） | 筛选项；括号取全角 | `apps/web/src/components/cases/InvestigationLedger.tsx:354` |
| `Filter by agent` | 按智能体筛选 | agent=智能体（§2） | `apps/web/src/components/cases/InvestigationLedger.tsx:368` |
| `All agents` | 全部智能体 | 筛选项；agent=智能体（§2） | `apps/web/src/components/cases/InvestigationLedger.tsx:370` |
| `Export signed JSON for auditor handoff` | 导出带签名的 JSON 供审计交接 | §3.3 首轮表同条；`JSON` 保留原文 | `apps/web/src/components/cases/InvestigationLedger.tsx:381` |
| `Export` | 导出 | 按钮；取「导出」 | `apps/web/src/components/cases/InvestigationLedger.tsx:383` |
| `Decision timeline` | 决策时间线 | 面板名；decision=决策、timeline=时间线 | `apps/web/src/components/cases/InvestigationLedger.tsx:417` |
| `{shown} of {total}` | {shown} / 共 {total} | 计数句；斜杠两侧留空格（与 `第 x 页` 类句式区分） | `apps/web/src/components/cases/InvestigationLedger.tsx:420` |
| `Couldn't load events: {reason}` | 无法加载事件：{reason} | §1.4 错误句模板（现象直陈，不写成「找不到」）；冒号取全角「：」（§1.2.8） | `apps/web/src/components/cases/InvestigationLedger.tsx:432` |
| `Waiting for the agent…` | 正在等待智能体… | 进行时句式（§1.4 同族）；`…` 原样 | `apps/web/src/components/cases/InvestigationLedger.tsx:437` |
| `The agent is still planning. Steps will stream in here as soon as it makes its first decision.` | 智能体仍在规划。它做出第一个决策后，步骤会立即在此处实时显示。 | 两段独立成句，与原句分句结构一致 | `apps/web/src/components/cases/InvestigationLedger.tsx:441` |
| `No events recorded` | 尚无已记录的事件 | 空态模板「尚无X」 | `apps/web/src/components/cases/InvestigationLedger.tsx:437` |
| `This run has no events that match the active filters. Clear filters or pick a different run from the toolbar.` | 本次运行没有符合当前筛选条件的事件。请清除筛选，或从工具栏选择其他运行。 | 「没有符合…的…」句式（§1.4）；run=运行 | `apps/web/src/components/cases/InvestigationLedger.tsx:444` |
| `Live — tailing for new events` | 实时 —— 正在追踪新事件 | 破折号「——」；tail=追踪（tail -f 的运维用法） | `apps/web/src/components/cases/InvestigationLedger.tsx:466` |
| `Why this step?` | 为什么是这一步？ | AI 解读面板标题；取问句形态（§5 P-16 解读） | `apps/web/src/components/cases/InvestigationLedger.tsx:475` |
| `Select a step` | 选择一个步骤 | 空态；select=选择 | `apps/web/src/components/cases/InvestigationLedger.tsx:477` |
| `Click any decision in the timeline to see the literal prompt, response, evidence, and downstream effects.` | 点击时间线中的任一决策，查看原始提示、响应、证据与后续影响。 | literal=原始；downstream effects=后续影响 | `apps/web/src/components/cases/InvestigationLedger.tsx:479` |
| `Run ID` | 运行 ID | 统计项；`ID` 保留原文（§3.3a 同口径） | `apps/web/src/components/cases/InvestigationLedger.tsx:534` |
| `Iterations` | 迭代次数 | 统计项；取「迭代次数」 | `apps/web/src/components/cases/InvestigationLedger.tsx:537` |
| `Tokens / cost` | Token 数 / 成本 | 统计项；Token 原词保留（§6.10），斜杠两侧留空格 | `apps/web/src/components/cases/InvestigationLedger.tsx:539` |
| `Started · duration` | 开始时间 · 时长 | 统计项；间隔号「·」原样（§6.10） | `apps/web/src/components/cases/InvestigationLedger.tsx:548` |
| `Error:` | 错误： | 标签；冒号取全角（§1.2.8） | `apps/web/src/components/cases/InvestigationLedger.tsx:558` |
| `{count} events recorded` | 已记录 {count} 个事件 | 计数句；事件用「个」，过去时用「已记录」 | `apps/web/src/components/cases/InvestigationLedger.tsx:562` |
| `Cost by model` | 各模型成本 | 表头；by 取「各」 | `apps/web/src/components/cases/InvestigationLedger.tsx:599` |
| `{count} model` | {count} 个模型 | model=模型；模型用「个」 | `apps/web/src/components/cases/InvestigationLedger.tsx:602` |
| `{count} models` | {count} 个模型 | 模型用「个」 | `apps/web/src/components/cases/InvestigationLedger.tsx:602` |
| `Prompt tokens include cache reads and writes. Reported cache costs are already included in the total. Coverage shows how many calls reported each component.` | 提示 Token 数包含缓存读取与写入。已上报的缓存成本已计入总计。覆盖率表示有多少次调用上报了该组成项。 | 长说明；prompt/completion/cache 三个计量词与表头保持一致 | `apps/web/src/components/cases/InvestigationLedger.tsx:607` |
| `Calls` | 调用次数 | 表头；取「调用次数」 | `apps/web/src/components/cases/InvestigationLedger.tsx:615` |
| `Prompt tok` | 提示 Token | 表头缩写；按 `prompt`=提示 保留缩写「Token」 | `apps/web/src/components/cases/InvestigationLedger.tsx:616` |
| `Completion tok` | 补全 Token | 表头缩写；completion=补全 | `apps/web/src/components/cases/InvestigationLedger.tsx:617` |
| `Prompt cache` | 提示缓存 | 表头；cache=缓存 | `apps/web/src/components/cases/InvestigationLedger.tsx:618` |
| `Cost (USD)` | 成本（USD） | 表头；`USD` 是货币代码，原样（§6.10） | `apps/web/src/components/cases/InvestigationLedger.tsx:619` |
| `Latency` | 延迟 | 表头；取「延迟」 | `apps/web/src/components/cases/InvestigationLedger.tsx:620` |
| `~{cost} est.` | ~{cost}（估算） | `~` 与 `est.`（估算）分离：`~` 原样、est. 取「估算」 | `apps/web/src/components/cases/InvestigationLedger.tsx:669` |
| `cost not measured` | 成本未计量 | 现象直陈；measured=计量 | `apps/web/src/components/cases/InvestigationLedger.tsx:670` |
| `(no summary)` | （无摘要） | 占位；括号取全角 | `apps/web/src/components/cases/InvestigationLedger.tsx:746` |
| `step #{seq}` | 步骤 #{seq} | `#` 与序号相连，原样（§6.10） | `apps/web/src/components/cases/InvestigationLedger.tsx:793` |
| `Artifacts ({count})` | 产物（{count}） | 产物=artifact；括号取全角 | `apps/web/src/components/cases/InvestigationLedger.tsx:851` |
| `Came from` | 来自 | 关系标签；与 `Led to` 成对（来源／去向） | `apps/web/src/components/cases/InvestigationLedger.tsx:862` |
| `(beginning of run)` | （运行的开始） | 占位；run=运行 | `apps/web/src/components/cases/InvestigationLedger.tsx:864` |
| `Led to` | 导致 | 同上 | `apps/web/src/components/cases/InvestigationLedger.tsx:867` |
| `(end of run)` | （运行的结束） | 同上；与 `(beginning of run)` 成对 | `apps/web/src/components/cases/InvestigationLedger.tsx:869` |
| `copy` | 复制 | 微标签；取「复制」短形（与 `Copy hash` 是两个 key） | `apps/web/src/components/cases/InvestigationLedger.tsx:893` |
| `Copy hash` | 复制哈希 | title；hash=哈希 | `apps/web/src/components/cases/InvestigationLedger.tsx:891` |
| `Hash copied` | 哈希已复制 | 成就句；取「哈希已复制」 | `apps/web/src/components/cases/InvestigationLedger.tsx:888` |
| `{count} bytes` | {count} 字节 | 单位按原单位（§6.10） | `apps/web/src/components/cases/InvestigationLedger.tsx:957` |
| `Stored externally:` | 存储于外部： | 冒号取全角；externally=外部 | `apps/web/src/components/cases/InvestigationLedger.tsx:972` |
| `Empty artifact` | 空产物 | 空态；artifact=产物 | `apps/web/src/components/cases/InvestigationLedger.tsx:975` |
| `Ledger exported — verifiable JSON` | 台账已导出 —— 可校验的 JSON | 破折号「——」；`JSON` 保留原文 | `apps/web/src/components/cases/InvestigationLedger.tsx:282` |
| `Export failed: {reason}` | 导出失败：{reason} | §1.4 错误句 + 全角冒号；`{reason}` 是错误片段 | `apps/web/src/components/cases/InvestigationLedger.tsx:285` |
| `Export failed` | 导出失败 | §1.4 错误句 | `apps/web/src/components/cases/InvestigationLedger.tsx:285` |
| `Couldn't load explanation: {reason}` | 无法加载解读：{reason} | §1.4 错误句（无法加载X）；explanation=解读（§5 P-16） | `apps/web/src/components/cases/InvestigationLedger.tsx:780` |

### 3.4 alerts（372 条）

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Critical` | 严重 | 官方已定版：`severity.critical` | `apps/web/src/components/alerts/AlertDetailView.tsx:34` |
| `High` | 高危 | 官方已定版：`severity.high` | `apps/web/src/components/alerts/AlertDetailView.tsx:35` |
| `Medium` | 中危 | 官方已定版：`severity.medium` | `apps/web/src/components/alerts/AlertDetailView.tsx:36` |
| `Low` | 低危 | 官方已定版：`severity.low` | `apps/web/src/components/alerts/AlertDetailView.tsx:37` |
| `Info` | 信息 | 官方已定版：`severity.info` | `apps/web/src/components/alerts/AlertDetailView.tsx:38` |
| `Critical only` | 仅严重 | 官方 `msspFilter.critical` = 「严重告警」的筛选句式 | `apps/web/src/components/settings/SettingsView.tsx:1414` |
| `High and above` | 高危及以上 | 直译兜底（阈值句式统一「X 及以上」） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:85` |
| `Medium and above` | 中危及以上 | 同上 | `apps/web/src/components/settings/SettingsView.tsx:1416` |
| `Low and above` | 低危及以上 | 同上 | `apps/web/src/components/settings/SettingsView.tsx:1417` |
| `All severities` | 全部严重级别 | 官方 `alerts.severity` = 「严重级别」 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:88` |
| `High Confidence` | 高置信度 | 行业惯例（本页三档：高／中／低置信度），§5 P-22 | `apps/web/src/components/alerts/AlertDetailView.tsx:51` |
| `Detection Confidence` | 检测置信度 | 同上 | `apps/web/src/components/alerts/AlertDetailView.tsx:279` |
| `Bulk triage` | 批量研判 | 官方 untriaged=未研判 的词根 | `apps/web/src/components/alerts/BulkTriageBar.tsx:111` |
| `Automated triage` | 自动研判 | 同上 | `apps/web/src/components/alerts/InvestigationRail.tsx:412` |
| `Set severity` | 设置严重级别 | 官方 `alerts.severity` = 「严重级别」 | `apps/web/src/components/alerts/BulkTriageBar.tsx:138` |
| `Set status` | 设置状态 | 官方 `alerts.status` = 「状态」 | `apps/web/src/components/alerts/BulkTriageBar.tsx:121` |
| `Assignee` | 负责人 | 官方已定版：`alerts.assignee` = 「负责人」 | `apps/web/src/components/alerts/AlertDetailView.tsx:1254` |
| `Unassigned` | 未分配 | 直译兜底（与本页 `Assignee` 成对） | `apps/web/src/components/cases/AnalystWorkload.tsx:99` |
| `Entities` | 实体 | 行业惯例（entity=实体，与 tenant、user 都不同层） | `apps/web/src/components/alerts/AlertsView.tsx:652` |
| `Entity type` | 实体类型 | 同上 | `apps/web/src/components/alerts/EntityAlertFilter.tsx:54` |
| `Indicators of Compromise` | 入侵指标 | 行业惯例（IOC 的通行中文是「入侵指标」，不是「妥协指标」），§5 P-22 | `apps/web/src/components/alerts/AlertDetailView.tsx:1290` |
| `Indicators` | 指标 | 同上（短形式） | `apps/web/src/components/cases/SharedCaseView.tsx:134` |
| `Detection rule` | 检测规则 | 官方已定版：`nav.detectionRules` | `apps/web/src/components/alerts/ExplainDrawer.tsx:819` |
| `Recommended actions` | 建议处置动作 | 行业惯例（recommended 在响应语境是「建议处置」，与 `Suggested` 分开译） | `apps/web/src/components/alerts/InvestigationRail.tsx:926` |
| `Suggested actions` | 建议动作 | 直译兜底（同上，两词不同面） | `apps/web/src/components/alerts/ExplainDrawer.tsx:951` |
| `Next steps` | 后续步骤 | 直译兜底 | `apps/web/src/components/alerts/ExplainDrawer.tsx:764` |
| `Raw Event Data` | 原始事件数据 | 直译兜底（与 `Raw events` 同词根） | `apps/web/src/components/alerts/AlertDetailView.tsx:1342` |
| `Attack story` | 攻击经过 | 行业惯例（story 在本页是叙事时间线，不写「故事」） | `apps/web/src/components/alerts/AttackStory.tsx:195` |
| `Key evidence` | 关键证据 | 直译兜底 | `apps/web/src/components/alerts/ExplainDrawer.tsx:730` |
| `What happened` | 发生了什么 | 直译兜底（口语化提问保留，不压成「经过」） | `apps/web/src/components/alerts/ExplainDrawer.tsx:652` |
| `Risk score` | 风险评分 | 行业惯例 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:480` |
| `Contributing alerts` | 构成告警 | 行业惯例（在实体风险队列里指「贡献到这条实体的告警」） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:561` |
| `Expected activity` | 预期活动 | 官方已定版：`nav.expectedActivity` = 「预期活动」 | `apps/web/src/components/alerts/InvestigationRail.tsx:869` |
| `Matched via` | 匹配方式 | 直译兜底 | `apps/web/src/components/alerts/ExplainDrawer.tsx:876` |
| `Historical false-positive rate` | 历史误报率 | 误报率（§3.2）+ historical | `apps/web/src/components/alerts/ExplainDrawer.tsx:904` |
| `Why this score` | 为何是这个评分 | §5 P-22 定版：逐字问句（接线后是段落小标题，不是按钮，原「名词短语」依据随之作废） | `apps/web/src/components/alerts/AlertDetailView.tsx:299` |
| `Alert status` | 告警状态 | 官方 alert=告警 | `apps/web/src/components/alerts/AlertDetailView.tsx:1120` |
| `Unresolved` | 未解决 | 官方 `mssp.openAlertsTitle` = 「未处理告警」的邻近概念；本页指 status 不是 resolved/closed | `apps/web/src/components/alerts/AlertsView.tsx:796` |
| `No alerts match these filters` | 没有告警符合这些筛选条件 | 官方 `mssp.noMatch` 句式 | `apps/web/src/components/alerts/AlertsView.tsx:1091` |

#### 3.4a 批次 B4a：告警队列、批量研判条、实体筛选与升级案件弹窗（102 条，2026-12-31）

本批整文件接线 `components/alerts/` 下五个文件：`AlertsView.tsx`（44 条）、`CreateCaseModal.tsx`（21 条）、`BulkTriageBar.tsx`（15 条）、`AttackStory.tsx`（13 条）、`EntityAlertFilter.tsx`（9 条），合计登记 102 条。

事实链：扫描器下限 **71** → 实测接线 **123 键**（1.73×，与 B3b 的 1.7× 同量级）→ 其中 **21 条沿用既有词条**、**本批新增 102 条**。扫描器少算的部分是多行 JSX 文本节点、`${...}` 模板串里的散文和对象映射里的 label，逐行核对源码后按「界面上人类要读的字符串」清点（明细见批次卡 §1）。

§3.4 标题计数沿用 §3.3a 起的「批次累计新增」记账法：27 + 102 = **129**。该口径按批次计数、不与首轮表的预留行去重；表内实际数据行是 39 + 102 = 141 行，首轮表标题（27）与它的 39 行之间的 12 行差额在本单之前就存在，本单未改动它。

口径要点（与下文各行一一对应）：

- **表外词先补表**：本批遇到的 13 个词根全部先在 §5 P-18 定版（`leave as is`=保持不变、`no change`=无变更、`Progression`=攻击进展、`Evidence`=证据、`Page size`=每页条数、`Page {page}`=第 {page} 页、`Prev`=上一页、`Total`=总计、`View mode`=视图模式、`Raise an alert`=上报告警、`Risk-Based Alerting`=基于风险的告警、`Showing {shown} of {total}`、`detection’s` 的所有格处理），再据此校准 TSV。
- **状态枚举仍未翻译，属于设计如此**：`BulkTriageBar.tsx:35` 的 `STATUSES`、`:36` 的 `SEVERITIES` 在 `<option>` 里原样渲染（§6.4 字段值口径），中文词已在 §5 P-19 定版但不登记词条；同一处的 `dismissed` 取「已忽略」，与检测目录侧 `Dismissed`=已移除 分属两个面。
- **官方 `severity.*` 优先**：`CreateCaseModal` 的四个严重级别选项与 `AlertsView` 的统计卡/筛选按钮直接走官方 key（`t('severity.critical')` 等），因此本批少了 4 条本该新增的 `Critical`/`High`/`Medium`/`Low` 词条（批次卡 D1/D3）。`SEVERITY_CONFIG`/`STATUS_CONFIG`/`CONFIDENCE_ROW_CONFIG` 三张表的 `label` 字段改成了显式 switch（D2/D5），未知 severity 的回退从写死的 `Critical` 改为显示原值。
- **占位符句子 19 条**：逐条核对过调用处的实参类型。其中 `Showing {shown} of {total}` 的 `{total}` 不是裸数字，而是 `t('alerts.count')` 的结果串（`{count} 条告警`），所以中文写成「显示 {shown} 条，共 {total}」——若照常规补一个「条」会渲染成「共 42 条告警 条」。
- **未翻译的字段值**（§6.4）：`Status: {status} ×` 的 `{status}`、`Detection confidence: {label}` 的 `{label}`、`Updated {count} alert ({summary}).` 的 `{summary}`（`set_status=open` 这类 `k=v` 串）在中文页仍是英文原值。这是后端字段口径，本批不为它编译名。
- **禁区未包**（§6 逐条）：`CrowdStrike`/`Splunk`/`AWS Security Hub`/`Okta`/`Microsoft Sentinel`（§6.8 厂商名）、`MOCK_ALERTS` 的 10 条演示标题与说明（§6.9）、`{techniqueId}`/`{stage.label}`（§6.2 MITRE 编号与战术名）、`/100`（§6.10）、`{action.action}`/`{action.rationale}`/`{action.risk}`（§6.11 后端原文）、`ALERT_ENTITY_LABELS` 的 User/Host/IP/Domain（实体类型映射在 `@/lib/alertEntityFilter`，不在本批五个文件内）。
- **收尾时按 §1.2/§1.4 改写了 9 行 TSV**（只改中文、不动英文 key，逐条留痕）：`Loading cases…`/`Loading connectors…` 由「加载X中…」改为「正在加载X…」（§1.4 句式，`zhFull.ts` 里 15 条 `Loading …` 全是这个句式）；`No open cases yet — …`/`No connectors on alerts yet.` 由「还没有…」改为「尚无…」（§1.4 空态模板，`zhFull.ts` 无「还没有」写法）；两处 `「仅未解决」` 改为 `“仅未解决”`（§1.2.7 界面引号用全角 “”）；三处「试试…」改为「可尝试…」（§3.2 既有句式 `Try clearing filters or widening the search.`=可尝试清除筛选或放宽搜索条件）；`Showing {shown} of {total}` 去掉尾部多余量词（见上条）。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `All types` | 全部类型 | all=全部（§3.4 `All severities`=全部严重级别）；types=类型 | `apps/web/src/components/alerts/EntityAlertFilter.tsx:63` |
| `Apply entity filter` | 应用实体筛选 | entity=实体（§3.4）、filter by=按…筛选；apply=应用（§3.6 动词面） | `apps/web/src/components/alerts/EntityAlertFilter.tsx:92` |
| `Choose a type and enter at least two characters for suggestions from recent alerts. The applied value matches exactly, including letter case. All types searches across entity kinds.` | 选择类型并输入至少两个字符，即可从近期告警中获得建议。应用后的取值精确匹配，区分字母大小写。全部类型会在各类实体中检索。 | alert=告警、entity=实体（§3.4）；exactly=精确匹配；句式照 §1.4 说明句（先动作再效果） | `apps/web/src/components/alerts/EntityAlertFilter.tsx:96` |
| `Entity` | 实体 | §3.4 既有行 `Entities`=实体；单数形态同词根 | `apps/web/src/components/alerts/EntityAlertFilter.tsx:107` |
| `Entity type` | 实体类型 | §3.4 既有行 `Entity type`=实体类型 | `apps/web/src/components/alerts/EntityAlertFilter.tsx:56` |
| `Entity value` | 实体取值 | 与 §3.4 `Entity type`=实体类型 成对；value 取「取值」而不是「值」（同屏与 type 分开读） | `apps/web/src/components/alerts/EntityAlertFilter.tsx:70` |
| `Filter alerts by entity` | 按实体筛选告警 | alert=告警（§2）；filter by=按…筛选 | `apps/web/src/components/alerts/EntityAlertFilter.tsx:41` |
| `Hostname, username, IP, domain, asset, or URL` | 主机名、用户名、IP、域名、资产或 URL | `IP`/`URL` 保留原文（§1.2.1）；并列项用顿号，问号不回填 | `apps/web/src/components/alerts/EntityAlertFilter.tsx:79` |
| `Remove entity filter` | 移除实体筛选 | 与 §3.4 `Remove status filter`=移除状态筛选 同构；entity=实体 | `apps/web/src/components/alerts/EntityAlertFilter.tsx:102` |
| `Apply` | 应用 | 按钮动词，与 `Apply to all {count}`=应用到全部 同词根 | `apps/web/src/components/alerts/BulkTriageBar.tsx:176` |
| `Apply to all {count}` | 应用到全部 {count} 条 | apply=应用、all=全部；告警量词「条」（§2） | `apps/web/src/components/alerts/BulkTriageBar.tsx:223` |
| `Bulk triage` | 批量研判 | §3.4 既有行 `Bulk triage`=批量研判（官方 untriaged=未研判） | `apps/web/src/components/alerts/BulkTriageBar.tsx:113` |
| `Set severity` | 设置严重级别 | §3.4 既有行 `Set severity`=设置严重级别 | `apps/web/src/components/alerts/BulkTriageBar.tsx:140` |
| `Set status` | 设置状态 | §3.4 既有行 `Set status`=设置状态 | `apps/web/src/components/alerts/BulkTriageBar.tsx:123` |
| `The bulk triage request failed.` | 批量研判请求失败。 | §3.4 `Bulk triage`=批量研判；request failed=请求失败（同 `zhFull.ts` 的 `Request failed.`=请求失败。） | `apps/web/src/components/alerts/BulkTriageBar.tsx:98` |
| `To close in bulk, use the noise sweep — it snapshots every row first.` | 如需批量关闭，请使用清扫——它会先为每一行做快照。 | §5 P-15 噪声侧 sweep=清扫；snapshot=快照；§1.2.9 破折号写「——」 | `apps/web/src/components/alerts/BulkTriageBar.tsx:194` |
| `Unassign` | 取消分配 | §3.6 既有行 `Unassign`=取消分配 | `apps/web/src/components/alerts/BulkTriageBar.tsx:157` |
| `Updated {count} alert ({summary}).` | 已更新 {count} 条告警（{summary}）。 | 单复数两个 key、一条中文（§1.3）；`{summary}` 是 `k=v` 摘要串（§6.4 字段值，不译）；括号取全角 | `apps/web/src/components/alerts/BulkTriageBar.tsx:202` |
| `Updated {count} alerts ({summary}).` | 已更新 {count} 条告警（{summary}）。 | 上条的复数双生；中文同串 | `apps/web/src/components/alerts/BulkTriageBar.tsx:203` |
| `leave as is` | 保持不变 | §5 P-18 `leave as is`=保持不变 | `apps/web/src/components/alerts/BulkTriageBar.tsx:128` |
| `no change` | 无变更 | §5 P-18 `no change`=无变更 | `apps/web/src/components/alerts/BulkTriageBar.tsx:82` |
| `{count} alert match and nothing was changed.` | 匹配 {count} 条告警，未做任何变更。 | 单数形态；nothing was changed=未做任何变更（被动改主动） | `apps/web/src/components/alerts/BulkTriageBar.tsx:213` |
| `{count} alerts match and nothing was changed.` | 匹配 {count} 条告警，未做任何变更。 | 上条的复数双生；中文同串 | `apps/web/src/components/alerts/BulkTriageBar.tsx:214` |
| `{count} selected` | 已选 {count} 条 | selected=已选；告警量词「条」（§2） | `apps/web/src/components/alerts/BulkTriageBar.tsx:117` |
| `A single source. Corroboration across sources is what raises confidence in a verdict, and there is none here.` | 仅有单一来源。跨来源的相互印证才能提高研判结论的置信度，而这里没有这种印证。 | corroboration=相互印证、verdict=研判结论（§5 P-02）、confidence=置信度（§3.4） | `apps/web/src/components/alerts/AttackStory.tsx:291` |
| `Attack story` | 攻击经过 | §3.4 既有行 `Attack story`=攻击经过 | `apps/web/src/components/alerts/AttackStory.tsx:197` |
| `Evidence` | 证据 | §5 P-18 `Evidence`=证据（§3.4 只有 `Key evidence`=关键证据） | `apps/web/src/components/alerts/AttackStory.tsx:272` |
| `No ATT&CK tactic is mapped to this alert, so there is no progression to show. That is a gap in the detection’s metadata rather than a statement about the activity.` | 这条告警没有映射任何 ATT&CK 战术，因此没有可展示的攻击进展。这是检测元数据的缺口，而不是对活动本身的结论。 | §6.2 `ATT&CK` 原样；progression=攻击进展、detection's metadata=检测元数据（§5 P-18）；gap=缺口 | `apps/web/src/components/alerts/AttackStory.tsx:217` |
| `No actions have been recommended for this alert.` | 这条告警没有建议任何动作。 | §3.4 `Recommended actions`=建议处置动作 的动词面；recommend 作动词取「建议」 | `apps/web/src/components/alerts/AttackStory.tsx:324` |
| `No evidence source is attributable to this alert yet.` | 这条告警目前还无法归属到任何证据来源。 | evidence source=证据来源（§5 P-18）；attributable=可归属；空态模板「尚无／还没有」→ 本句取「无法归属」 | `apps/web/src/components/alerts/AttackStory.tsx:276` |
| `One stage observed. This is a single-stage detection, not a chain — nothing has been inferred about what came before or after.` | 仅观察到一个阶段。这是单阶段检测，不是一条链——对之前或之后发生过什么没有任何推断。 | stage=阶段（与 §5 P-18 `Progression`=攻击进展 同区）；chain=链；infer=推断 | `apps/web/src/components/alerts/AttackStory.tsx:261` |
| `Progression` | 攻击进展 | §5 P-18 `Progression`=攻击进展 | `apps/web/src/components/alerts/AttackStory.tsx:211` |
| `Risk: {risk}` | 风险：{risk} | §3.4 `Risk score`=风险评分 的短形态；`{risk}` 是分数（数据，不译） | `apps/web/src/components/alerts/AttackStory.tsx:344` |
| `Scored by fusion from corroboration and source reliability. Independent of severity, and not a probability that the verdict is correct.` | 由融合引擎根据印证程度与来源可靠性评分。与严重级别无关，也不代表研判结论正确的概率。 | fusion=融合（§3.5 `fuse`=融合）、severity=严重级别（§3.4）、verdict=研判结论（§5 P-02） | `apps/web/src/components/alerts/AttackStory.tsx:312` |
| `Selecting an action stages it for approval. Nothing executes from this panel.` | 选中一个动作会将其暂存以待审批。此面板不会执行任何操作。 | stage 作动词=暂存；approval=审批；此面板=this panel | `apps/web/src/components/alerts/AttackStory.tsx:366` |
| `{count} action staged. Submitting sends them for approval under the tenant's autonomy policy — nothing executes from this panel.` | 已暂存 {count} 个动作。提交后会按租户的自主策略送审——此面板不会执行任何操作。 | 单数形态；autonomy policy=自主策略（§3.1 `Autonomy` 同区）；动作量词「个」 | `apps/web/src/components/alerts/AttackStory.tsx:362` |
| `{count} actions staged. Submitting sends them for approval under the tenant's autonomy policy — nothing executes from this panel.` | 已暂存 {count} 个动作。提交后会按租户的自主策略送审——此面板不会执行任何操作。 | 上条的复数双生；中文同串 | `apps/web/src/components/alerts/AttackStory.tsx:363` |
| `(optional)` | （可选） | §3.6 `Optional`=可选；括号取全角（§1.2.8） | `apps/web/src/components/alerts/CreateCaseModal.tsx:207` |
| `Add to case` | 添加到案件 | §2 case=案件；add=添加（§3.6） | `apps/web/src/components/alerts/CreateCaseModal.tsx:297` |
| `Add to existing case` | 添加到现有案件 | 同上；existing=现有 | `apps/web/src/components/alerts/CreateCaseModal.tsx:184` |
| `Alert added to {number}` | 告警已添加到 {number} | §2 alert=告警；`{number}` 是案件编号（数据） | `apps/web/src/components/alerts/CreateCaseModal.tsx:84` |
| `Case title must be at least 3 characters.` | 案件标题至少需要 3 个字符。 | case=案件、title=标题；字符数照原文 3 | `apps/web/src/components/alerts/CreateCaseModal.tsx:95` |
| `Could not create the case. Please try again.` | 无法创建案件，请重试。 | §1.4 错误句（无法X）；please try again=请重试（§3.6 `Retry`=重试） | `apps/web/src/components/alerts/CreateCaseModal.tsx:112` |
| `Could not link the alert. Please try again.` | 无法关联该告警，请重试。 | 同上；link=关联 | `apps/web/src/components/alerts/CreateCaseModal.tsx:129` |
| `Could not load open cases.` | 无法加载未结案件。 | §1.4 无法加载X；§2 open cases=未结案件 | `apps/web/src/components/alerts/CreateCaseModal.tsx:258` |
| `Create new case` | 新建案件 | §3.3 `New case`=新建案件 | `apps/web/src/components/alerts/CreateCaseModal.tsx:174` |
| `Create or update case from alert` | 由告警创建或更新案件 | case=案件、alert=告警；from=由 | `apps/web/src/components/alerts/CreateCaseModal.tsx:140` |
| `Created {number} from alert` | 已由告警创建 {number} | toast 成就句；`{number}` 是案件编号（数据）；中文倒装为「已由告警创建」 | `apps/web/src/components/alerts/CreateCaseModal.tsx:83` |
| `Loading cases…` | 正在加载案件… | §1.4 `Loading X…`=正在加载X…（`zhFull.ts` 里 15 条 `Loading …` 全是这个句式） | `apps/web/src/components/alerts/CreateCaseModal.tsx:248` |
| `No open cases yet — create a new one instead.` | 尚无未结案件——请改为新建一个。 | §1.4 空态模板「尚无X」；§1.2.9 破折号「——」；instead=请改为（不写语气词） | `apps/web/src/components/alerts/CreateCaseModal.tsx:271` |
| `No selectable open cases were returned.` | 没有返回可选的未结案件。 | §1.4 空态；selectable=可选；被动改主动 | `apps/web/src/components/alerts/CreateCaseModal.tsx:272` |
| `Open case` | 未结案件 | §2 的 ctx 条目（`Open` 加 case 语境）=未结；此处是分区标题，取「未结案件」 | `apps/web/src/components/alerts/CreateCaseModal.tsx:238` |
| `Pick a case to add this alert to.` | 请选择一个要添加此告警的案件。 | 祈使句取「请选择」（§1.4 说明句语气）；case=案件 | `apps/web/src/components/alerts/CreateCaseModal.tsx:121` |
| `Promote alert to case` | 将告警提升为案件 | §3.2 `Promoted`=已提升；promote=提升 | `apps/web/src/components/alerts/CreateCaseModal.tsx:149` |
| `Select a case…` | 选择案件… | select=选择；省略号原样（§1.2.8） | `apps/web/src/components/alerts/CreateCaseModal.tsx:248` |
| `Short case title` | 简短的案件标题 | case title=案件标题；short=简短 | `apps/web/src/components/alerts/CreateCaseModal.tsx:202` |
| `Title` | 标题 | 列头单词，直译兜底（§1.2.5 按钮/列头 ≤4 字） | `apps/web/src/components/alerts/CreateCaseModal.tsx:194` |
| `Why is this alert being promoted?` | 为什么提升这条告警？ | §3.2 promote=提升；问句口语直译，与 §3.4 `Why this score`=评分依据 分开（那条是按钮、本条是提示） | `apps/web/src/components/alerts/CreateCaseModal.tsx:215` |
| `+ Create Alert` | + 创建告警 | create=创建、alert=告警；前导 `+` 原样 | `apps/web/src/components/alerts/AlertsView.tsx:721` |
| `ALERT` | 告警 | 列头全大写形态，取「告警」（§2） | `apps/web/src/components/alerts/AlertsView.tsx:1102` |
| `Alert counts` | 告警计数 | 统计条 aria-label；counts=计数 | `apps/web/src/components/alerts/AlertsView.tsx:835` |
| `Alert created` | 告警已创建 | toast 成就句；§2 alert=告警 | `apps/web/src/components/alerts/AlertsView.tsx:732` |
| `Alert queue. Press J or K to move the selection, Enter to open the selected alert, Escape to close the rail.` | 告警队列。按 J 或 K 移动选择，按 Enter 打开选中的告警，按 Esc 关闭侧栏。 | 键名 J/K/Enter/Escape 原样（§6.5 操作指令不译）；rail=侧栏 | `apps/web/src/components/alerts/AlertsView.tsx:1078` |
| `All connectors` | 全部连接器 | §2 connector=连接器；all=全部（§3.4 `All severities`） | `apps/web/src/components/alerts/AlertsView.tsx:370` |
| `All statuses` | 全部状态 | §3.4 `Set status`=状态；all=全部 | `apps/web/src/components/alerts/AlertsView.tsx:358` |
| `Connector` | 连接器 | §2 已定版 connector=连接器 | `apps/web/src/components/alerts/AlertsView.tsx:363` |
| `Could not load connectors.` | 无法加载连接器。 | §1.4 无法加载X；§2 connector=连接器 | `apps/web/src/components/alerts/AlertsView.tsx:379` |
| `Create alert` | 创建告警 | 提交按钮；create=创建 | `apps/web/src/components/alerts/AlertsView.tsx:726` |
| `Created in last {hours}h ×` | 最近 {hours} 小时内创建 × | `{hours}h` 展开为「{hours} 小时」（§6.10 单位取中文）；`×` 原样 | `apps/web/src/components/alerts/AlertsView.tsx:399` |
| `Detection confidence: {label}` | 检测置信度：{label} | §3.4 `Detection Confidence`=检测置信度；`{label}` 是后端枚举（§6.4，不译） | `apps/web/src/components/alerts/AlertsView.tsx:155` |
| `Entities` | 实体 | §3.4 既有行 `Entities`=实体 | `apps/web/src/components/alerts/AlertsView.tsx:698` |
| `False Positive` | 误报 | §5 P-03 定版 False Positive=误报 | `apps/web/src/components/alerts/AlertsView.tsx:213` |
| `HIGH` | 高 | §5 P-07 定版 HIGH=高（单字，chip 极窄） | `apps/web/src/components/alerts/AlertsView.tsx:223` |
| `LOW` | 低 | §5 P-07 定版 LOW=低 | `apps/web/src/components/alerts/AlertsView.tsx:227` |
| `Loading connectors…` | 正在加载连接器… | §1.4 `Loading X…`=正在加载X… | `apps/web/src/components/alerts/AlertsView.tsx:379` |
| `MED` | 中 | §5 P-07 定版 MED=中 | `apps/web/src/components/alerts/AlertsView.tsx:225` |
| `No alerts match these filters` | 没有告警符合这些筛选条件 | §3.4 既有行 `No alerts match these filters`=没有告警符合这些筛选条件 | `apps/web/src/components/alerts/AlertsView.tsx:1142` |
| `No connectors on alerts yet.` | 告警上尚无连接器。 | §1.4 空态模板「尚无X」（`zhFull.ts` 无「还没有」写法）；connector=连接器 | `apps/web/src/components/alerts/AlertsView.tsx:379` |
| `Page size` | 每页条数 | §5 P-18 `Page size`=每页条数 | `apps/web/src/components/alerts/AlertsView.tsx:1245` |
| `Page {page}` | 第 {page} 页 | §5 P-18 `Page {page}`=第 {page} 页 | `apps/web/src/components/alerts/AlertsView.tsx:1261` |
| `Prev` | 上一页 | §5 P-18 `Prev`=上一页（§3.1 `← Prev`=← 上一页） | `apps/web/src/components/alerts/AlertsView.tsx:1259` |
| `Raise an alert` | 上报告警 | §5 P-18 `Raise an alert`=上报告警（标题），与提交按钮 `Create alert`=创建告警 分开 | `apps/web/src/components/alerts/AlertsView.tsx:725` |
| `Real-time security event monitoring and triage` | 实时安全事件监控与研判 | triage=研判（§3.4）、real-time=实时（§3.1 `Real-time`=实时）；event=事件（§5 P-01 事件面） | `apps/web/src/components/alerts/AlertsView.tsx:677` |
| `Remove created-within-hours filter` | 移除创建时间筛选 | 与 §3.4 `Remove status filter`=移除状态筛选 同构；created within hours=创建时间 | `apps/web/src/components/alerts/AlertsView.tsx:395` |
| `Remove status filter` | 移除状态筛选 | 移除+状态+筛选；§3.4 `Set status`=状态 | `apps/web/src/components/alerts/AlertsView.tsx:405` |
| `Remove unresolved-only filter` | 移除“仅未解决”筛选 | §3.4 `Unresolved`=未解决 + only=仅；引号取全角 “”（§1.2.7） | `apps/web/src/components/alerts/AlertsView.tsx:385` |
| `Risk-Based Alerting · entity-centric triage queue` | 基于风险的告警 · 以实体为中心的研判队列 | §5 P-18 RBA=基于风险的告警；entity=实体（§3.4）、triage=研判；间隔号 `·` 原样（§6.10） | `apps/web/src/components/alerts/AlertsView.tsx:676` |
| `Select all alerts on this page` | 选中本页全部告警 | 表头复选框 aria-label；this page=本页 | `apps/web/src/components/alerts/AlertsView.tsx:1091` |
| `Select {title}` | 选择 {title} | `{title}` 是告警标题（数据）；select=选择 | `apps/web/src/components/alerts/AlertsView.tsx:489` |
| `Showing {shown} of {total}` | 显示 {shown} 条，共 {total} | §5 P-18：调用处传进来的 `{total}` 是已格式化的计数串（`{count} 条告警`），中文不再补量词 | `apps/web/src/components/alerts/AlertsView.tsx:1242` |
| `Status: {status} ×` | 状态：{status} × | §3.4 `Set status`=状态；`{status}` 是 API 枚举原值（§6.4）；`×` 原样 | `apps/web/src/components/alerts/AlertsView.tsx:409` |
| `TIME` | 时间 | 列头全大写形态，取「时间」 | `apps/web/src/components/alerts/AlertsView.tsx:1109` |
| `Total` | 总计 | §5 P-18 `Total`=总计（列头，不带标点） | `apps/web/src/components/alerts/AlertsView.tsx:837` |
| `Try another connector or clear the filters to widen the search.` | 可尝试换一个连接器，或清除筛选条件以扩大搜索范围。 | 句式对齐 §3.2 `Try clearing filters or widening the search.`=可尝试清除筛选或放宽搜索条件；widen=扩大 | `apps/web/src/components/alerts/AlertsView.tsx:1144` |
| `Try another entity value or clear the filters to widen the search.` | 可尝试换一个实体取值，或清除筛选条件以扩大搜索范围。 | 同上；entity value=实体取值 | `apps/web/src/components/alerts/AlertsView.tsx:1146` |
| `Try clearing the severity, status, unresolved-only, or creation-time filters to widen the search.` | 可尝试清除严重级别、状态、“仅未解决”或创建时间筛选，以扩大搜索范围。 | 同上；severity=严重级别、status=状态；引号取全角 “”（§1.2.7） | `apps/web/src/components/alerts/AlertsView.tsx:1147` |
| `Unresolved` | 未解决 | §3.4 既有行 `Unresolved`=未解决 | `apps/web/src/components/alerts/AlertsView.tsx:844` |
| `Unresolved only ×` | 仅未解决 × | §3.4 `Unresolved`=未解决 + only=仅；`×` 原样 | `apps/web/src/components/alerts/AlertsView.tsx:389` |
| `View mode` | 视图模式 | §5 P-18 `View mode`=视图模式（`role=tablist` 的 aria-label） | `apps/web/src/components/alerts/AlertsView.tsx:683` |
| `Who reported it, what they saw, and when` | 谁上报的、看到了什么、发生在什么时候 | §3.3 `how it was reported`=是如何上报的；描述框占位，三段并列照原文 | `apps/web/src/components/alerts/AlertsView.tsx:728` |
| `{count} total` | 共 {count} 条 | 统计句；告警量词「条」（§2）；与列头 `Total`=总计 分开 | `apps/web/src/components/alerts/AlertsView.tsx:412` |
| `{count}/page` | 每页 {count} 条 | 分页条选项；page=每页，与 `Page size`=每页条数 同词根 | `apps/web/src/components/alerts/AlertsView.tsx:1251` |
#### 3.4b 批次 B4b：实体风险队列与调查侧栏（115 条，2026-12-31）

本批整文件接线 `components/alerts/` 下两个文件：`InvestigationRail.tsx`（75 条）、`EntityRiskQueue.tsx`（40 条），合计登记 115 条。B4a 收尾时按估算把这两个文件留给 B4b；实测 `EntityRiskQueue` 45 个、`InvestigationRail` 83 个字面量。

事实链：扫描器下限 **49**（`EntityRiskQueue.tsx` 21 + `InvestigationRail.tsx` 28）→ 实测接线 **132 键**（45 + 83，另加 `bandFor()` 的 4 个档位标签）→ 其中 **12 条沿用既有词条**、**1 条按禁区豁免**（`IP`）、**本批新增 115 条**。扫描器之差同 B4a：多行 JSX 文本节点、`${...}` 模板串里的散文、`t2(cfg.label)` 这类对象映射里的 label 都读不到（明细见批次卡 §1、§4）。

§3.4 标题计数沿用 §3.3a 起的「批次累计新增」记账法：129 + 115 = **244**。其中 115 条全新；12 条复用（`Host`、`Promoted`、`{count} alert`、`{count} alerts`、`Close`、`Loading…`、`Risk: {risk}`、`Severity`、`Tenant`、`audit`、`by {actor}`、`case`）不计入；4 条档位标签（`Critical`/`High`/`Medium`/`Low`）已在 §3.4 首轮表登记。

口径要点（与下文各行一一对应）：

- **表外词先补表**：本批遇到的 14 个词根全部先在 §5 P-20 定版（`groundedness`=依据充分度、`duty`=值班职责、`chunk`=分块、`envelope`=告警信封、`Story`=经过、`Details`=详情、`Seen on`=出现于、`decay window`=衰减窗口、`principal`=主体、`narrative`=叙事、`BAND`=档位、`entity-incidents`=实体安全事件、`Rail`=侧栏、`Matched on`=匹配依据），再据此校准 TSV；前 4 条在 `zhFull.ts` 与 §3 表里都没有先例。
- **档位标签走既有四档，不新增词条**：`EntityRiskQueue.tsx:440` 的 `t2(band.label)` 取 `bandFor()`（`:183-206`）返回的 `Critical`/`High`/`Medium`/`Low`，四条都已在 §3.4 首轮表登记。`b4b_verify.py` 的`bandFor()` 提取是空的（`block()` 在返回类型那个 `}` 处就截断了），这 4 条不在它的 wired 清单里——工具已知限制，不影响 UNCOVERED=0 的结论。
- **`describeQueueFailure` 的签名扩了一个可选参数**（批次卡 D1）：`(error, t: TranslateSentence = NO_TRANSLATION)`，默认恒等函数，主组件传 `t2`。`EntityRiskHonesty.test.tsx` 直接断言它的英文返回，测试零改动仍然通过。
- **未翻译的字段值**（§6.4/§6.11）：`{status}`（HTTP 状态码）、`{detail}`（后端错误原文）、`{query}`（检索串）、`{list}`（引用清单）、`{version}`、`{score}`、`{value}` 原样透传；`EXPECTED_ACTIVITY_STATUS[...] ?? ea.status` 与`EXPECTED_ACTIVITY_FACT[...] ?? f.fact` 的回退分支会把未登记的枚举值直接渲染出来（§5 P-19 同口径：等哪个值真被渲染时再定词）。
- **禁区未包**（§6 逐条）：`IP`（§1.2.1，中英同形，登记会触发 `check_i18n_full.py` 门禁 [7] 未翻译）、`MOCK_ENTITIES`/`MOCK_ALERTS` 的演示主机名与告警标题（§6.9）、`Okta`/`CrowdStrike`/`Splunk`（§6.8，出现在演示数据里）、`text-[10px]`/`bg-red-500/10` 一类类名串（§6.7）、`×`/`→`/`≥`/`/100`（§6.10）。逐条清单见批次卡 §4。
- **多行 JSX 文本合并单键 5 处、转义字节归正 6 行**（批次卡 D4/D6）：被 JSX 换行切碎的句子合并成一个 key；`&apos;`→`'` 3 行、`\u2019`→`’` 2 行、`\u00d7`→`×` 1 行，使 key 与 TSV 逐字节一致（否则 `t2` 的精确匹配命中不了）。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `User` | 用户 | 实体类型取值（`EntityRiskQueue.tsx:39` 的 `label`）；官方 `nav.users`=用户，与既有 `Host`=主机 成对 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:39` |
| `Domain` | 域名 | §3.4a 既有行 `Hostname, username, IP, domain, …`=…IP、域名…；domain 取「域名」，不写「域」 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:42` |
| `Cannot reach the API from this browser. The entity queue is unknown, not empty.` | 无法从此浏览器访问 API。实体队列处于未知状态，不能当作空的。 | §1.4 错误句（无法X）；`unknown, not empty` 是本批主口径「未知状态，不能当作空的」；browser=浏览器 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:147` |
| `The API rejected this request as malformed, so this is a console bug rather than an outage. The entity queue is unknown, not empty.` | API 判定此请求格式不正确，因此这是控制台的缺陷，而不是服务中断。实体队列处于未知状态，不能当作空的。 | malformed=格式不正确、console bug=控制台缺陷、outage=服务中断；「这是…而不是…」照 §1.4 说明句 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:150` |
| `Not authorised to read the entity-risk queue. The queue is unknown, not empty.` | 无权读取实体风险队列。该队列处于未知状态，不能当作空的。 | §1.4 403 语义；authorised=有权（不写「被授权」）；主口径同首条 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:153` |
| `This deployment does not expose the entity-risk queue. Risk-Based Alerting needs the fusion service.` | 本次部署未提供实体风险队列。基于风险的告警需要融合服务。 | deployment=部署（§3.1 `Deployment & AI`=部署与 AI）、§5 P-18 `Risk-Based Alerting`=基于风险的告警、fusion=融合（§3.5 `fuse`=融合） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:156` |
| `The fusion service returned {status}. The entity queue is unknown, not empty.` | 融合服务返回 {status}。实体队列处于未知状态，不能当作空的。 | 原模板串 `${error.status}` 改成 `{status}`（偏差 D2）；`{status}` 是 HTTP 状态码（§6.4 数据原值） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:159` |
| `The entity-risk queue request failed with HTTP {status}. The queue is unknown, not empty.` | 实体风险队列请求失败，HTTP 状态为 {status}。该队列处于未知状态，不能当作空的。 | 同上；request failed=请求失败（§3.4a `The bulk triage request failed.`=批量研判请求失败。） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:163` |
| `Could not load the entity-risk queue: {detail}. The queue is unknown, not empty.` | 无法加载实体风险队列：{detail}。该队列处于未知状态，不能当作空的。 | §1.4 无法加载X；`{detail}` 是后端错误原文（§6.11 证据原文不译） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:168` |
| `Alert → Incident` | 告警 → 安全事件 | §2 `alert`=告警 + §5 P-01 `incident`=安全事件；箭头 `→` 原样（§6.10） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:232` |
| `2026 bar ≥ 50:1` | 2026 年门槛 ≥ 50:1 | bar=门槛（KPI 阈值）；`≥` 与 `50:1` 是符号与比值，原样（§6.10）；`2026` 后补「年」 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:262` |
| `Seen on` | 出现于 | §5 P-20 `Seen on`=出现于 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:367` |
| `{count} alert on {host}` | {host} 上有 {count} 条告警 | 单数形态；§1.3 单复数两键、中文同串；告警量词「条」（§2）；`{host}` 是主机名（§6.9 数据） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:375` |
| `{count} alerts on {host}` | {host} 上有 {count} 条告警 | 上条的复数双生；中文同串 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:376` |
| `Risk contributions over time for {entity}` | {entity} 的风险贡献变化 | 图表 aria-label；contribution=贡献（与 `Contributing alerts`=构成告警 同词根）；`{entity}` 是实体取值（数据） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:424` |
| `Risk score` | 风险评分 | §3.4 既有行 `Risk score`=风险评分（逐字一致） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:509` |
| `threshold {value}` | 阈值 {value} | threshold=阈值（§3.1 `Per-action confidence thresholds`=置信度阈值 同词根）；`{value}` 是分数 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:515` |
| `Alerts (window)` | 告警（窗口） | §5 P-20 window 口径注：带限定语取「窗口」；括号全角（§1.2.8） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:520` |
| `Promoted to incident` | 已提升为安全事件 | §3.2 `Promoted`=已提升 复用 + §5 P-01 `incident`=安全事件；不新增专用键（偏差 D5） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:537` |
| `View all alerts for this entity` | 查看该实体的全部告警 | §1.2.5 按钮句式（动词开头）；entity=实体（§3.4） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:588` |
| `Includes matching alerts outside the current risk window.` | 包含当前风险窗口之外的匹配告警。 | 说明句（§1.4 先结论后限定）；matching=匹配的；risk window 口径见 §5 P-20 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:591` |
| `Contributing alerts` | 构成告警 | §3.4 既有行 `Contributing alerts`=构成告警（逐字一致） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:594` |
| `No contributions in the current decay window.` | 当前衰减窗口内没有任何贡献。 | §1.4 空态模板「没有任何…」；decay window 见 §5 P-20 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:598` |
| `Entity-risk queue unavailable:` | 实体风险队列不可用： | §1.4 不可用句；冒号全角（§1.2.8）；与下条是两个键（原文一句，拆开才能各自成句） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:698` |
| `No entity or alert counts are shown below.` | 下方不显示任何实体或告警计数。 | 承接上条；counts=计数（§3.4a `Alert counts`=告警计数）；below=下方 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:700` |
| `Active entities` | 活跃实体 | active=活跃（§3.1 的 `active`=已启用 是状态词，此处是统计口径，取「活跃」）；entity=实体 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:707` |
| `threshold {value} pts` | 阈值 {value} 分 | pts=分（§6.10 单位取中文）；与 `threshold {value}` 是两个键（后者无单位） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:719` |
| `entity-incidents` | 实体安全事件 | §5 P-20 `entity-incidents`=实体安全事件（统计卡副标题） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:733` |
| `current decay window` | 当前衰减窗口 | §5 P-20 `decay window`=衰减窗口；此处是计数卡的限定语，加「当前」 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:747` |
| `All entities` | 全部实体 | all=全部（§3.4a `All types`=全部类型 同构）；entity=实体 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:765` |
| `Promoted only` | 仅已提升 | §3.2 `Promoted`=已提升 + only=仅（同 §3.4a `Unresolved only ×`=仅未解决 ×） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:776` |
| `{count} shown` | 显示 {count} 条 | shown=显示；量词「条」（§2）；与 §3.4a `{count} total`=共 {count} 条 分开（一个说已显示、一个说总计） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:780` |
| `ENTITY` | 实体 | 列头全大写形态，取「实体」（§1.2.5 ≤4 字） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:787` |
| `RISK` | 风险 | 列头全大写形态，取「风险」（§3.4 `Risk score`=风险评分 的词根） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:788` |
| `BAND` | 档位 | §5 P-20 `BAND`=档位（两字列头） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:789` |
| `The entity queue could not be loaded.` | 无法加载实体队列。 | §1.4 无法加载X；与首段 `Could not load the entity-risk queue: {detail}.` 是两个键（此处无 detail） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:795` |
| `Treat this as unknown rather than as an empty queue — see the message above.` | 请将其视为未知，而不是当作空队列——见上方提示。 | 破折号「——」（§1.2.9）；unknown/empty 主口径同上；原文两行合并（偏差 D4） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:798` |
| `No entities have crossed the promotion threshold yet.` | 尚无实体越过提升阈值。 | §1.4 空态「尚无…」；promotion threshold=提升阈值（§3.2 promote=提升） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:809` |
| `No entities are currently being tracked.` | 当前没有正在跟踪的实体。 | §1.4 空态；tracked=跟踪；与上条是两个键（阈值未到 vs 根本没数据） | `apps/web/src/components/alerts/EntityRiskQueue.tsx:810` |
| `Decay window: 24h · half-life: 4h` | 衰减窗口：24 小时 · 半衰期：4 小时 | `24h`→「24 小时」、`4h`→「4 小时」（§6.10 单位取中文）；间隔号 `·` 原样；half-life=半衰期 | `apps/web/src/components/alerts/EntityRiskQueue.tsx:813` |
| `Principals` | 主体 | §5 P-20 `principal`=主体（沿用 §3.1 既有 `principals`=主体） | `apps/web/src/components/alerts/InvestigationRail.tsx:72` |
| `Network` | 网络 | 关联实体的分组名，取「网络」；与 `Host`=主机、`Workflow`=工作流 同级 | `apps/web/src/components/alerts/InvestigationRail.tsx:73` |
| `Workflow` | 工作流 | 关联实体的分组名，直译兜底取「工作流」（workflow 的通行中文，与 §3.2 的流程类词不撞） | `apps/web/src/components/alerts/InvestigationRail.tsx:74` |
| `Investigation rail` | 调查侧栏 | §5 P-20 `Rail`=侧栏；investigation=调查（同 `Investigation view`=调查视图） | `apps/web/src/components/alerts/InvestigationRail.tsx:127` |
| `Couldn't load the alert envelope.` | 无法加载告警信封。 | §1.4 无法加载X；envelope 见 §5 P-20；`Couldn&apos;t`→`Couldn't` 字节归正（偏差 D6） | `apps/web/src/components/alerts/InvestigationRail.tsx:129` |
| `The alert API didn't respond. Try selecting the alert again or open the full detail view.` | 告警 API 没有响应。请重新选择该告警，或打开完整详情视图。 | §1.4 错误句 + 建议句；两个具体动作照原文并列（不走 §3.4a 的「可尝试…」笼统式）；detail view=详情视图 | `apps/web/src/components/alerts/InvestigationRail.tsx:131` |
| `Story` | 经过 | §5 P-20 `Story`=经过（沿用 §3.4 `Attack story`=攻击经过） | `apps/web/src/components/alerts/InvestigationRail.tsx:208` |
| `Details` | 详情 | §5 P-20 `Details`=详情（沿用 `zhFull.ts:196` 的 details=详情） | `apps/web/src/components/alerts/InvestigationRail.tsx:209` |
| `Investigation view` | 调查视图 | 视图切换容器 aria-label；§3.4a `View mode`=视图模式 的视图面；investigation=调查 | `apps/web/src/components/alerts/InvestigationRail.tsx:215` |
| `Close investigation rail` | 关闭调查侧栏 | 关闭按钮 aria-label；§3.6 `Close`=关闭 + §5 P-20 rail=侧栏 | `apps/web/src/components/alerts/InvestigationRail.tsx:264` |
| `Investigation rail (no alert selected)` | 调查侧栏（未选择告警） | 空态变体；括号全角（§1.2.8）；no alert selected=未选择告警 | `apps/web/src/components/alerts/InvestigationRail.tsx:280` |
| `Select an alert to investigate` | 选择一条告警开始调查 | §1.4 空态引导句（祈使句取「选择」）；investigate=调查 | `apps/web/src/components/alerts/InvestigationRail.tsx:282` |
| `Click a row in the queue on the left. The rail will show the fusion narrative, related entities, recent events, and recommended actions.` | 点击左侧队列中的一行。侧栏会显示融合叙事、关联实体、最近事件与建议处置动作。 | narrative=叙事（§5 P-20）、rail=侧栏、§3.4 `Recommended actions`=建议处置动作；原文两行合并（偏差 D4） | `apps/web/src/components/alerts/InvestigationRail.tsx:284` |
| `Alert summary` | 告警摘要 | aria-label；summary=摘要（§3.1 `Email digest frequency`=邮件摘要频率 同词）；alert=告警（§2） | `apps/web/src/components/alerts/InvestigationRail.tsx:327` |
| `risk {score}` | 风险 {score} | §3.4 `Risk score`=风险评分 的短形态；`{score}` 是分数（数据） | `apps/web/src/components/alerts/InvestigationRail.tsx:346` |
| `Open AI deep explain drawer` | 打开 AI 深度解读抽屉 | §5 P-16 `Deep Explain`=深度解读；drawer=抽屉（本组件既有叫法）；`AI` 保留原文（§1.2） | `apps/web/src/components/alerts/InvestigationRail.tsx:355` |
| `Run the LLM deep-explain for this alert` | 对此告警执行 LLM 深度解读 | `LLM` 保留原文（§1.2）；run=执行（§3.6 `Run`=运行 的动词面） | `apps/web/src/components/alerts/InvestigationRail.tsx:356` |
| `Deep Explain` | 深度解读 | §5 P-16 定版：`Deep Explain`=深度解读 | `apps/web/src/components/alerts/InvestigationRail.tsx:27` |
| `Open full detail →` | 打开完整详情 → | `Open` 的动作义取「打开」（§3.1 `Open the audit log`=打开审计日志 同口径）；箭头 `→` 原样（§6.10） | `apps/web/src/components/alerts/InvestigationRail.tsx:365` |
| `Automated triage` | 自动研判 | §3.4 既有行 `Automated triage`=自动研判（逐字一致） | `apps/web/src/components/alerts/InvestigationRail.tsx:418` |
| `Not triaged yet. Every fused alert is queued for the triage agent; if this stays empty, check the agents service.` | 尚未研判。每条融合后的告警都会排队交给研判智能体；若此处一直为空，请检查智能体服务。 | §2 `untriaged`=未研判；fused=融合后；agent=智能体（§2）；原文两行合并（偏差 D4） | `apps/web/src/components/alerts/InvestigationRail.tsx:421` |
| `confidence {value}/100` | 置信度 {value}/100 | §3.4 `Detection Confidence`=检测置信度 的短形态；`/100` 原样（§6.10） | `apps/web/src/components/alerts/InvestigationRail.tsx:433` |
| `groundedness {value}` | 依据充分度 {value} | §5 P-20 `groundedness`=依据充分度；`{value}` 是百分比串（数据） | `apps/web/src/components/alerts/InvestigationRail.tsx:437` |
| `not assessed` | 未评估 | §5 P-20 附注：字段为 null 时的兜底文案；assess=评估（与「未研判」「未测量」同为「未X」形态） | `apps/web/src/components/alerts/InvestigationRail.tsx:402` |
| `Cited but not present in the evidence: {list}` | 已引用但证据中并不存在：{list} | §5 P-18 `Evidence`=证据；cited=已引用；`{list}` 是后端给出的、不在证据中的引用清单（数据） | `apps/web/src/components/alerts/InvestigationRail.tsx:450` |
| `Source address` | 源地址 | §5 P-20 口径注：`Source`=来源 与 `Source address`=源地址 是两个面 | `apps/web/src/components/alerts/InvestigationRail.tsx:486` |
| `dataset {version}` | 数据集 {version} | IP 分类数据集的版本行；dataset=数据集；`{version}` 是数据 | `apps/web/src/components/alerts/InvestigationRail.tsx:498` |
| `Tor exit relay` | Tor 出口中继 | `Tor` 是产品/网络名，保留原文（§6.8）；exit relay=出口中继 | `apps/web/src/components/alerts/InvestigationRail.tsx:512` |
| `The address is published as a Tor exit relay. The originating network is not observable.` | 该地址被公布为 Tor 出口中继，因此无法观测其来源网络。 | 被动改主动（「该地址被公布为…」）；observable=可观测（§3.3 `shared observable`=共享可观测对象 同词根）；originating network=来源网络 | `apps/web/src/components/alerts/InvestigationRail.tsx:514` |
| `VPN exit` | VPN 出口 | `VPN` 保留原文（§1.2.1）；exit=出口 | `apps/web/src/components/alerts/InvestigationRail.tsx:517` |
| `The address is on a list of VPN exit nodes supplied by this tenant.` | 该地址在此租户提供的 VPN 出口节点列表中。 | tenant=租户（§2）；supplied by=提供的；node=节点 | `apps/web/src/components/alerts/InvestigationRail.tsx:519` |
| `Public proxy` | 公共代理 | proxy=代理（§2 `agent`=智能体 的备注已说明不混用「代理」）；public=公共 | `apps/web/src/components/alerts/InvestigationRail.tsx:522` |
| `The address is on a list of open proxies supplied by this tenant.` | 该地址在此租户提供的开放代理列表中。 | 上条的完整句；open proxies=开放代理（与 `Public proxy`=公共代理 同一面的长短两说，英文本就两个词） | `apps/web/src/components/alerts/InvestigationRail.tsx:524` |
| `Residential proxy` | 住宅代理 | residential=住宅；住宅代理是行业固定叫法（与数据中心代理相对） | `apps/web/src/components/alerts/InvestigationRail.tsx:527` |
| `The address is on a list of residential proxy exits supplied by this tenant.` | 该地址在此租户提供的住宅代理出口列表中。 | 同 `Residential proxy` 条；exits=出口 | `apps/web/src/components/alerts/InvestigationRail.tsx:529` |
| `Hosting provider` | 托管服务商 | hosting=托管（§3.1 `Managed tenant`=托管租户 同层）；provider=服务商 | `apps/web/src/components/alerts/InvestigationRail.tsx:532` |
| `The address belongs to a cloud or hosting range, not to a consumer network.` | 该地址属于云或托管地址段，而不是消费者网络。 | range=地址段；consumer network=消费者网络；「属于…而不是…」照原文对比结构 | `apps/web/src/components/alerts/InvestigationRail.tsx:534` |
| `Narrative` | 叙事 | §5 P-20 `narrative`=叙事（分区标题） | `apps/web/src/components/alerts/InvestigationRail.tsx:548` |
| `Related entities` | 关联实体 | related=关联；entity=实体（§3.4） | `apps/web/src/components/alerts/InvestigationRail.tsx:569` |
| `Response runbooks` | 响应运行手册 | §5 P-11 定版：runbook=运行手册；response=响应 | `apps/web/src/components/alerts/InvestigationRail.tsx:639` |
| `The knowledge base didn't answer, so no runbook match is shown.` | 知识库没有响应，因此不显示任何运行手册匹配结果。 | §1.4 错误句（知识库没有响应）；runbook 见 §5 P-11；`didn&apos;t`→`didn't` 字节归正（偏差 D6） | `apps/web/src/components/alerts/InvestigationRail.tsx:642` |
| `Matching runbooks…` | 正在匹配运行手册… | 进行时句式同 §1.4 `Loading X…`=正在加载X…；match=匹配 | `apps/web/src/components/alerts/InvestigationRail.tsx:645` |
| `No runbook, playbook or SOP in the library matches this alert.` | 库中没有运行手册、剧本或标准操作流程与此告警匹配。 | §5 P-11：runbook=运行手册、playbook=剧本（§2）、SOP=标准操作流程，三词三中文 | `apps/web/src/components/alerts/InvestigationRail.tsx:648` |
| `chunk {index}/{total}` | 分块 {index}/{total} | §5 P-20 `chunk`=分块；`{index}`/`{total}` 是序号与总数（数据） | `apps/web/src/components/alerts/InvestigationRail.tsx:672` |
| `open source document` | 打开来源文档 | 小写按钮文案；`open`=打开（同上）；source document=来源文档（§5 P-20 `Source`=来源） | `apps/web/src/components/alerts/InvestigationRail.tsx:684` |
| `Matched on:` | 匹配依据： | §5 P-20 `Matched on`=匹配依据；冒号全角（§1.2.8） | `apps/web/src/components/alerts/InvestigationRail.tsx:693` |
| `Recent events` | 最近事件 | recent=最近；event=事件（§5 P-01 事件面） | `apps/web/src/components/alerts/InvestigationRail.tsx:709` |
| `Event timeline — hover or focus a point to highlight its row` | 事件时间线——将鼠标悬停或聚焦到某个点位即可高亮对应行 | aria-label；破折号「——」（§1.2.9）；hover=悬停、focus=聚焦；row=行 | `apps/web/src/components/alerts/InvestigationRail.tsx:750` |
| `Business context` | 业务上下文 | business=业务；context=上下文 | `apps/web/src/components/alerts/InvestigationRail.tsx:835` |
| `Tenant rules applied before triage:` | 研判前已应用的租户规则： | tenant=租户（§2）；rules=规则（§3.1 `Rule packs`=规则包 同词根）；冒号全角 | `apps/web/src/components/alerts/InvestigationRail.tsx:838` |
| `[cites: {list}]` | [引用：{list}] | 方括号原样（§6.10）；内部冒号取全角；cites=引用（同 `Cited`=已引用） | `apps/web/src/components/alerts/InvestigationRail.tsx:854` |
| `Matches a recorded duty` | 与一条已记录的值班职责匹配 | §5 P-20 `duty`=值班职责；recorded=已记录 | `apps/web/src/components/alerts/InvestigationRail.tsx:866` |
| `The actor has a duty, but not for this target` | 该操作人有值班职责，但不包含此目标 | actor=操作人（§3.1 既有行 `…actor, target, old and new role`=…操作人、目标对象及新旧角色）；target=目标 | `apps/web/src/components/alerts/InvestigationRail.tsx:867` |
| `The actor has a duty, but not for this action` | 该操作人有值班职责，但不包含此动作 | 上条的动作面变体；action=动作 | `apps/web/src/components/alerts/InvestigationRail.tsx:868` |
| `The only matching duty has expired` | 唯一匹配的值班职责已过期 | expired=已过期；the only=唯一 | `apps/web/src/components/alerts/InvestigationRail.tsx:869` |
| `Someone else changed the identity a duty belongs to` | 他人更改了该值班职责所属的身份 | identity=身份；belongs to 的定语从句在中文里倒装为「…所属的身份」 | `apps/web/src/components/alerts/InvestigationRail.tsx:870` |
| `No recorded duty for this actor` | 该操作人没有已记录的值班职责 | §1.4 空态「没有…」；duty 见 §5 P-20 | `apps/web/src/components/alerts/InvestigationRail.tsx:871` |
| `No expected activity is recorded for this tenant` | 本租户未记录任何预期活动 | §3.4 `Expected activity`=预期活动；tenant=租户 | `apps/web/src/components/alerts/InvestigationRail.tsx:872` |
| `The event did not carry what is needed to check` | 事件中没有核对所需的信息 | carry=携带（从句拆成「核对所需的信息」）；check=核对 | `apps/web/src/components/alerts/InvestigationRail.tsx:873` |
| `Triage could not read the recorded duties` | 研判无法读取已记录的值班职责 | §2 triage=研判；read=读取（同 §1.4 无法读取X） | `apps/web/src/components/alerts/InvestigationRail.tsx:874` |
| `source is inside the duty’s networks` | 来源位于该值班职责的网络内 | 所有格不加「的」（§5 P-18 detection’s 口径）；networks=网络；`\u2019`→`’` 字节归正（偏差 D6） | `apps/web/src/components/alerts/InvestigationRail.tsx:878` |
| `source is outside the duty’s networks` | 来源位于该值班职责的网络之外 | 上条的反向；outside=之外 | `apps/web/src/components/alerts/InvestigationRail.tsx:879` |
| `source is an anonymising network` | 来源是匿名网络 | anonymising=匿名（「匿名网络」是行业说法，不写「正在匿名化的网络」）；source=来源 | `apps/web/src/components/alerts/InvestigationRail.tsx:880` |
| `source has a risky reputation` | 来源信誉有风险 | reputation=信誉（IP 信誉是固定叫法）；risky=有风险 | `apps/web/src/components/alerts/InvestigationRail.tsx:881` |
| `source has a clean reputation` | 来源信誉良好 | 上条的反向；clean=良好（不写「干净」） | `apps/web/src/components/alerts/InvestigationRail.tsx:882` |
| `Expected activity` | 预期活动 | §3.4 既有行 `Expected activity`=预期活动（官方 `nav.expectedActivity`，逐字一致） | `apps/web/src/components/alerts/InvestigationRail.tsx:893` |
| `Duty` | 值班职责 | §5 P-20 `duty`=值班职责（分区标题用短形） | `apps/web/src/components/alerts/InvestigationRail.tsx:901` |
| `(version {version})` | （版本 {version}） | 括号全角（§1.2.8）；`{version}` 是版本号（数据） | `apps/web/src/components/alerts/InvestigationRail.tsx:902` |
| `Observed` | 观测到 | 预期活动状态词：observed=观测到（与「已解决」类状态同为结果态，不写「已观测」以免与 `expired`=已过期 的时态混） | `apps/web/src/components/alerts/InvestigationRail.tsx:908` |
| `Supports: {fact}` | 支持：{fact} | supports=支持（该证据对事实的支持）；冒号全角；`{fact}` 先经 `EXPECTED_ACTIVITY_FACT` 映射再插值（偏差 D7） | `apps/web/src/components/alerts/InvestigationRail.tsx:918` |
| `Contradicts: {fact}` | 矛盾：{fact} | 上条的反向；contradicts=矛盾 | `apps/web/src/components/alerts/InvestigationRail.tsx:930` |
| `Not in the event:` | 事件中缺少： | `missing` 字段的分区标题；取「事件中缺少：」（比「不在事件中：」顺）；冒号全角 | `apps/web/src/components/alerts/InvestigationRail.tsx:940` |
| `Corroborated and not contradicted: ranked lower in the review queue (×0.8). Severity and status are unchanged, and it never closes an alert.` | 已获印证且无矛盾：在复核队列中排名靠后（×0.8）。严重级别与状态均不变，且绝不会关闭告警。 | corroborated=已获印证（§3.4a `Corroboration across sources`=跨来源的相互印证）；`×0.8` 的乘号是符号原样（§6.10，`\u00d7`→`×` 字节归正 D6）；severity=严重级别（§3.4）、status=状态 | `apps/web/src/components/alerts/InvestigationRail.tsx:946` |
| `Context only: review priority, severity and status are unchanged.` | 仅供参考：复核优先级、严重级别与状态均不变。 | context=上下文（「仅供参考」比「仅上下文」可读）；unchanged=不变（同上条句尾） | `apps/web/src/components/alerts/InvestigationRail.tsx:947` |
| `Recommended actions` | 建议处置动作 | §3.4 既有行 `Recommended actions`=建议处置动作（逐字一致） | `apps/web/src/components/alerts/InvestigationRail.tsx:959` |
#### 3.4c 批次 B4c：告警解读抽屉（43 条，2026-12-31）

本批接线 `components/alerts/ExplainDrawer.tsx` 单文件，合计登记 43 条。同目录的 `AlertDetailView.tsx` 按批次划分留给 B4d，本批没有动它。

事实链（`b4c_verify.py` 逐 `t2` 调用点口径，落库前后均可运行）：实测 wired **55**（D11 前 52，本轮状态徽标与置信度映射新增 3 次调用）= 本批新增 **43** + 复用已登记 **12**（`Category`、`Close`、`Error`、`Loading…`、`Retry`、`Severity`、`Source`、`Status`、`Unknown error` 九条，加 D11 用到的 `HIGH`／`MED`／`LOW` 三条）；`UNCOVERED = 0`、`STALE-TSV = 0`。另 **1 条按禁区豁免**（`MITRE ATT&CK`，§6.2）：它是 JSX 文本、不进 `t2`，所以不计入 wired，只在泄漏扫描里作为唯一豁免项出现。

§3.4 标题计数沿用 §3.3a 起的「批次累计新增」记账法：244 + 43 = **287**。43 条全新；12 条复用不计入。

口径要点（与下文各行一一对应）：

- **表外词先补表**：本批遇到的 15 个词根全部先在 §5 P-21 定版（`Idle`=空闲、`Streaming`=流式输出中、`Done`=已完成、`Structured`=结构化、`Stream`=流式、`Class`=类、`Activity`=活动、`Language`=语言、`Rule confidence`=规则置信度、`built-in`=内置、`custom`=自定义、`Explain alert`=解读告警、`scope={scope} · last {days}d`=范围={scope} · 近 {days} 天、`low-sample`=样本不足、`corpus unavailable`=语料不可用），再据此校准 TSV。
- **置信度徽标改走 P-07 的三个大写键（D11）**：`RuleLineage.confidence` 的小写枚举 `high`／`medium`／`low` 已被 `SEVERITY_LABEL` 占用为严重级别，因此组件里落一张显式映射表（`:846-850`），三值各一次字面量调用、未知名回退原值；`HIGH`／`MED`／`LOW` 三条因此计为复用，不进本批 43 条。口径见 §5 P-21 末段。
- **偏差 D2／D3／D4／D5／D8／D9**：LLM 披露句按有无 `source`、有无 `reason` 拆成四条整句键（D2）；误报率比例式倒装、两个占位符位置对调（D3）；三处被 JSX 换行切碎的句子合并成单键（D4）；带 `${...}` 的模板串改成 `{name}` + `values`（D5）；两处 `aria-label` 补齐（D8）；`useCallback` 补 `t2` 依赖（D9）。逐条见批次卡的偏差表。
- **未翻译的字段值**（§6.4／§6.11）：`{status}`（HTTP 状态码）、`{method}`（匹配方式枚举）、`{scope}`（取样面枚举）、`{source}`（`structured`／`stream`）、`{reason}`（后端原因原文）、`{ts}`（已格式化时间串）、`{tactics}`（后端数组 join）全部原样透传；`rule_description`、`fpr.notes`、`s.steps[].title`、`c.description` 等后端长文本同样不进词表。
- **禁区未包**（§6 逐条）：`MITRE ATT&CK`（§6.2）、`OCSF`／`NDJSON`（§6.4）、`HTTP`／`AI`／`LLM`（§1.2.1）、`AiSOC`（§6.8）、`%`、`·`、`=`、`…`、`→`（§6.10）；组件里的 `text-[10px]`、`bg-emerald-500/10` 一类类名不在文案面（§6.7）。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Explain endpoint returned HTTP {status}` | 解读接口返回 HTTP {status} | §1.4 错误句；`HTTP` 保留原文（§1.2.1）；`{status}` 是 HTTP 状态码（§6.4 数据原值）；endpoint=接口 | `apps/web/src/components/alerts/ExplainDrawer.tsx:186` |
| `Rate limit reached for AI explanations. Please try again in a moment.` | AI 解读已达速率上限，请稍后重试。 | §1.4 错误句 + 建议句；rate limit=速率上限；`AI` 保留原文；explanations=解读（§5 P-16） | `apps/web/src/components/alerts/ExplainDrawer.tsx:263` |
| `Failed to load explanation.` | 无法加载解读。 | §1.4 无法加载X；explanation=解读（§5 P-16 `Explain`=解读） | `apps/web/src/components/alerts/ExplainDrawer.tsx:291` |
| `Generated by AiSOC. Always verify before taking action.` | 由 AiSOC 生成。执行前请务必核实。 | generated by=由…生成；`AiSOC` 产品名原样（§6.8）；verify=核实（人工复核口径）；always=务必 | `apps/web/src/components/alerts/ExplainDrawer.tsx:402` |
| `Explain` | 解读 | §5 P-16 定版：`Explain`=解读（抽屉页头小标题） | `apps/web/src/components/alerts/ExplainDrawer.tsx:525` |
| `Explain alert` | 解读告警 | §5 P-16 `Explain`=解读 + 官方 `alert`=告警（§2）；`aria-label` 四字（§1.2.5） | `apps/web/src/components/alerts/ExplainDrawer.tsx:336` |
| `Idle` | 空闲 | §5 P-21 `Idle`=空闲（状态徽标首态） | `apps/web/src/components/alerts/ExplainDrawer.tsx:577` |
| `Streaming` | 流式输出中 | §5 P-21 `Streaming`=流式输出中（令牌级流式进行态） | `apps/web/src/components/alerts/ExplainDrawer.tsx:579` |
| `Done` | 已完成 | §5 P-21 `Done`=已完成（沿用 `zhFull.ts:1684` 的「已完成」结果态） | `apps/web/src/components/alerts/ExplainDrawer.tsx:580` |
| `Structured one-shot endpoint (richer context, no token streaming)` | 结构化一次性接口（上下文更丰富，不做令牌级流式输出） | 括号全角（§1.2.8）；one-shot=一次性；token streaming=令牌级流式输出；`title` 提示串 | `apps/web/src/components/alerts/ExplainDrawer.tsx:621` |
| `Structured` | 结构化 | §5 P-21 `Structured`=结构化（来源徽标的一态） | `apps/web/src/components/alerts/ExplainDrawer.tsx:623` |
| `NDJSON streaming fallback (structured endpoint unavailable)` | NDJSON 流式回退（结构化接口不可用） | `NDJSON` 是格式名原样（§1.2.1）；fallback=回退；unavailable=不可用（§1.4 句式） | `apps/web/src/components/alerts/ExplainDrawer.tsx:630` |
| `Stream` | 流式 | §5 P-21 `Stream`=流式（与 `Streaming` 是两个键：名词面 vs 进行态） | `apps/web/src/components/alerts/ExplainDrawer.tsx:632` |
| `What happened` | 发生了什么 | §3.4 首轮表既有行 `What happened`=发生了什么（逐字一致） | `apps/web/src/components/alerts/ExplainDrawer.tsx:664` |
| `Generating explanation…` | 正在生成解读… | §1.4 进行时句式（正在X…）；`…` 原样（§1.2.8） | `apps/web/src/components/alerts/ExplainDrawer.tsx:666` |
| `OCSF mapping` | OCSF 映射 | `OCSF` 标准名原样（§1.2.1、§6.4）；mapping=映射 | `apps/web/src/components/alerts/ExplainDrawer.tsx:680` |
| `Class` | 类 | §5 P-21 `Class`=类（OCSF `frame.class`，与 `Category`=分类 分属两键） | `apps/web/src/components/alerts/ExplainDrawer.tsx:684` |
| `Activity` | 活动 | §5 P-21 `Activity`=活动（OCSF `frame.activity`，词根同 §3.4 `Expected activity`=预期活动） | `apps/web/src/components/alerts/ExplainDrawer.tsx:685` |
| `corpus unavailable` | 语料不可用 | §5 P-21 `corpus unavailable`=语料不可用（`corpus`=语料，`zhFull.ts:987`） | `apps/web/src/components/alerts/ExplainDrawer.tsx:720` |
| `Tactics: {tactics}` | 战术：{tactics} | tactic=战术（§3.4 `Attack story` 相领域）；冒号全角（§1.2.8）；`{tactics}` 是后端数组 join 后的原值（§6.4） | `apps/web/src/components/alerts/ExplainDrawer.tsx:726` |
| `Next steps` | 后续步骤 | §3.4 首轮表既有行 `Next steps`=后续步骤（逐字一致） | `apps/web/src/components/alerts/ExplainDrawer.tsx:780` |
| `Run playbook` | 运行剧本 | 官方 `playbook`=剧本（§2）；run=运行（§3.6 `Run`=运行） | `apps/web/src/components/alerts/ExplainDrawer.tsx:83` |
| `Detection rule` | 检测规则 | 官方 `nav.detectionRules`=检测规则（§3.4 首轮表逐字一致）；本文件两处（空态与卡片）同键 | `apps/web/src/components/alerts/ExplainDrawer.tsx:857` |
| `No matching rule could be identified for this alert. The signal may have come from an ad-hoc query or a deprecated rule.` | 未能为该告警识别出匹配的规则。该信号可能来自临时查询或已弃用的规则。 | §1.4 空态说明句；identify=识别；ad-hoc query=临时查询；deprecated=已弃用（§3.2 同词）；signal=信号 | `apps/web/src/components/alerts/ExplainDrawer.tsx:859` |
| `Unnamed rule` | 未命名规则 | §1.4「未X」形态；rule=规则 | `apps/web/src/components/alerts/ExplainDrawer.tsx:872` |
| `Match method: {method}` | 匹配方式：{method} | match method=匹配方式（§3.4 `Matched via`=匹配方式 同词，两键同译）；冒号全角（§1.2.8）；`{method}` 是枚举原值（§6.4） | `apps/web/src/components/alerts/ExplainDrawer.tsx:883` |
| `{confidence} confidence` | 置信度 {confidence} | 英文「形容词+名词」，中文倒装成「置信度+档位」；`{confidence}` 经 D11 映射为 §5 P-07 的高／中／低，不再透出枚举英文 | `apps/web/src/components/alerts/ExplainDrawer.tsx:885` |
| `Language` | 语言 | §5 P-21 `Language`=语言（沿用 `zhFull.ts:977` 的 `All languages`=全部语言） | `apps/web/src/components/alerts/ExplainDrawer.tsx:901` |
| `Rule confidence` | 规则置信度 | §5 P-21 `Rule confidence`=规则置信度（沿用 `zhFull.ts:1546`）；与 `{confidence} confidence`=置信度 {confidence} 是两个对象 | `apps/web/src/components/alerts/ExplainDrawer.tsx:905` |
| `built-in` | 内置 | §5 P-21 `built-in`=内置（沿用 `zhFull.ts:1021` 的 `Built-in`=内置） | `apps/web/src/components/alerts/ExplainDrawer.tsx:911` |
| `custom` | 自定义 | §5 P-21 `custom`=自定义（沿用 `zhFull.ts:355` 的 `Custom endpoint`=自定义端点） | `apps/web/src/components/alerts/ExplainDrawer.tsx:911` |
| `Matched via` | 匹配方式 | §3.4 首轮表既有行 `Matched via`=匹配方式（逐字一致） | `apps/web/src/components/alerts/ExplainDrawer.tsx:913` |
| `Historical false-positive rate` | 历史误报率 | §3.4 首轮表既有行（逐字一致）；误报率（§3.2）+ historical | `apps/web/src/components/alerts/ExplainDrawer.tsx:942` |
| `{falsePositives} of {sampleSize} resolved as FP` | {sampleSize} 条已研判告警中 {falsePositives} 条为误报 | 英文 A of B 的比例式在中文倒装成「B 中 A」，两个占位符位置对调（偏差 D3）；resolved=已研判（§2 `untriaged`=未研判 的反面）；FP=误报（§3.4 `False Positive`=误报）；量词「条」 | `apps/web/src/components/alerts/ExplainDrawer.tsx:949` |
| `low-sample` | 样本不足 | §5 P-21 `low-sample`=样本不足（`Sample`=样本，`zhFull.ts:811`） | `apps/web/src/components/alerts/ExplainDrawer.tsx:956` |
| `scope={scope} · last {days}d` | 范围={scope} · 近 {days} 天 | §5 P-21 定版：`scope` 取「范围」；`=` 与 `·` 符号原样（§6.10）；`{days}d`→「近 {days} 天」（§6.10 单位取中文） | `apps/web/src/components/alerts/ExplainDrawer.tsx:962` |
| `Suggested actions` | 建议动作 | §3.4 首轮表既有行 `Suggested actions`=建议动作（逐字一致） | `apps/web/src/components/alerts/ExplainDrawer.tsx:993` |
| `Summary generated by LLM (source: {source}).` | 摘要由 LLM 生成（来源：{source}）。 | §1.2.6 中英之间留半角空格；`LLM` 原样（§1.2.1）；括号与冒号全角（§1.2.8）；`{source}` 是 `structured`/`stream` 原值（§6.4，D2 拆成两条整句键） | `apps/web/src/components/alerts/ExplainDrawer.tsx:1076` |
| `Summary generated by LLM.` | 摘要由 LLM 生成。 | 上条的无 source 变体（D2）；两句各自成句、不合并 | `apps/web/src/components/alerts/ExplainDrawer.tsx:1077` |
| `Summary is a deterministic template — {reason}.` | 摘要为确定性模板——{reason}。 | 破折号「——」（§1.2.9）；deterministic=确定性；template=模板；`{reason}` 是后端给出的原因原值（§6.4） | `apps/web/src/components/alerts/ExplainDrawer.tsx:1082` |
| `Summary is a deterministic template.` | 摘要为确定性模板。 | 上条的无 reason 变体（D2） | `apps/web/src/components/alerts/ExplainDrawer.tsx:1083` |
| `Generated {ts}` | 生成于 {ts} | generated=生成；中文补出介词「于」；`{ts}` 是调用处已用 `toLocaleString` 格式化好的串（§1.2.3 不让词条碰数字格式化） | `apps/web/src/components/alerts/ExplainDrawer.tsx:1089` |
| `Key evidence` | 关键证据 | §3.4 首轮表既有行 `Key evidence`=关键证据（逐字一致） | `apps/web/src/components/alerts/ExplainDrawer.tsx:745` |
#### 3.4d 批次 B4d：告警详情视图（85 条，2026-12-31）

本批接线 `components/alerts/AlertDetailView.tsx` 单文件，合计登记 85 条。B4a/B4b/B4c 三批都按原计划把它留到最后（`ExplainDrawer.tsx` 先单独成 B4c），本批是 alerts 区的收口批次。

事实链（`b4d_verify.py` 逐 `t2` 调用点口径，落库前运行）：实测 wired **111** = 本批新增 **85** + 复用已登记 **26**（`Agent investigation`、`Alerts`、`Applying…`、`Assignee`、`Benign`、`Created`、`Critical`、`Description`、`Details`、`Explain`、`False Positive`、`High`、`Info`、`Investigating`、`Low`、`Medium`、`New`、`Resolved`、`Source`、`Tags`、`Tenant`、`Triaged`、`Unassigned`、`none`、`overview`、`timeline`）；`UNCOVERED = 0`、`STALE-TSV = 0`、`TSV-NOT-IN-SOURCE = 0`。另 **3 条按禁区豁免**（`MITRE ATT&CK`、`full_log`、`Raw event data not available for this alert.`），不计入 wired，只在泄漏扫描里作为豁免项出现。

§3.4 标题计数沿用 §3.3a 起的「批次累计新增」记账法：287 + 85 = **372**。85 条全新；26 条复用与 3 条豁免不计入。

口径要点（与下文各行一一对应）：

- **表外词先补表**：本批遇到的 18 个词根全部先在 §5 P-22 定版（`institutional memory`=组织记忆、`memory key`=记忆键、`re-disposition`=重新处置、`override`=改判、`Why this score`=为何是这个评分、`score {n}/100`=评分 {n}/100、`Detection Confidence`=检测置信度、`High`/`Medium`/`Low Confidence`=高/中/低置信度、`evidence chain`=证据链、`Source Ref`=来源引用、`Indicators of Compromise`=入侵指标、`raw`=原始数据、`current ·`=当前 ·、`was`=原为、`all`=全部、`before trying again.`=再重试），再据此校准 TSV。
- **`Why this score` 是改判**：§3.4 首轮表原取「评分依据」，接线后这一行是置信度分项列表的段落小标题（`:299`），不是按钮，PM 定版取逐字问句「为何是这个评分」；首轮表该行已按 P-22 同步修订，依据栏原话（「中文取名词短语更贴按钮语境」）作废。
- **§3.4 首轮表本文件 12 行的来源列已按接线后行号刷新**：接线使该文件移位（+109/−98 行），严重级别五行 33-37→34-38、`High Confidence` :50→:51、`Detection Confidence` :275→:279、`Assignee` :1243→:1254、`Indicators of Compromise` :1279→:1290、`Raw Event Data` :1331→:1342、`Why this score` :295→:299、`Alert status` :1109→:1120；逐条用「该行必须含该字面量」复核，mismatch=0。
- **偏差 D1-D7**（批次卡 §5 全表）：D1 `Raw Event Data` PM 简报误记为「已注册可复用」（`zhFull` 只有 `Raw events`=原始事件，键不同），实为新增；D2 `Applying…` 已注册（`正在应用…`），由新增转复用；D3 接线点 111 ＞ 简报预算 104，多出 8 条全部来自扫描器四类盲区（对象映射 `label`/`description`、反引号模板串、JSX 内联散文、非首行属性），仍在 150 上限内；D4 `:1138` 失败提示的半角冒号改全角 `：`（§1.2.8）；D5 `:1111` `{t2('Risk Score:')} <span>` 之间的半角空格保留，防中文标签与数字粘连；D6 `copyRawEvent` 增第二参（`(json, t2)`），模块级函数才能接词表且保持 `t2(` 形态可被静态识别；D7 三处原有 `{' '}` 在包 `t2()` 后保留（`:489`、`:688`、`:825`），否则无译文时的英文回退会与后续节点粘字。
- **上送后端的 3 处文案不译**（§6.11 证据原文/接口载荷）：`Investigation — {title}`（`:430`）、`Opened from alert: {title}`（`:431`）、`Opened from the alert detail view by an analyst.`（`:460`）。它们是写进案件的标题与描述，会原样回显在案件列表与台账里；翻译它们等于让后端存中文、与英文界面不一致。
- **未翻译的字段值**（§6.4/§6.2）：`Alert ingested from {source}` 的 `{source}`（连接器名）、`Tactic: {tactic}` 的 `{tactic}`（ATT&CK 战术名）、`Open {label} ledger` 的 `{label}`、`score {n}/100` 的 `{n}`。`Status changed to {status}` 的 `{status}` 是 `alert.status` 枚举原值，会渲染成「状态已变更为 new」——而同屏下拉框的可见选项走 `t2(STATUS_CONFIG[..].label)` 是中文，**两者不一致**（登记为遗留，见批次卡 §5/§7：修正需把 `{status}` 改成 `t2(STATUS_CONFIG[alert.status].label)`，属接线内改动，未获批准前不动）。
- **禁区未包**（§6 逐条）：`MITRE ATT&CK`（§6.2）、`full_log` 与 `Raw event data not available for this alert.`（§6.11，整块 JSON 载荷随原文显示）、`MOCK_ALERT` 的演示标题与 `confidenceRationale[].label`（§6.9，扫描器把它们误扩张成 key，差集见批次卡 §1）、`CrowdStrike`（§6.8）、`date-fns` 格式串 `'MMM d, yyyy HH:mm:ss'`/`'MMM d, HH:mm'`（§1.2.3，属格式化层改造，见批次卡 §7 遗留）、`·`/`→`/`/100`/`—`（§6.10）。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `High Confidence` | 高置信度 | §5 P-22 三档标签之一；`CONFIDENCE_CONFIG.high.label`，在 `:219` 徽标与 `:285` 分项标题两处渲染；`Confidence`=置信度（`zhFull.ts:1379`） | `apps/web/src/components/alerts/AlertDetailView.tsx:51` |
| `Medium Confidence` | 中置信度 | §5 P-22 同组；`:219`/`:285`；与 P-07 的三个大写徽标键（`HIGH`/`MED`/`LOW`=高/中/低）是两个键、两份值 | `apps/web/src/components/alerts/AlertDetailView.tsx:57` |
| `Low Confidence` | 低置信度 | §5 P-22 同组；`:219`/`:285` | `apps/web/src/components/alerts/AlertDetailView.tsx:63` |
| `Multiple corroborating signals; low risk of false positive.` | 多个信号相互印证；误报风险低。 | `CONFIDENCE_CONFIG.high.description`（`:54`），在 `:216` 作徽标 `title` 提示；corroborating=相互印证（§3.4a `Corroboration across sources`=跨来源的相互印证）；false positive=误报（§3.4）；分号照原文（§1.2.8） | `apps/web/src/components/alerts/AlertDetailView.tsx:54` |
| `Mixed signals; review supporting evidence before action.` | 信号混杂；采取动作前请先复核佐证。 | `CONFIDENCE_CONFIG.medium.description`（`:60`）；supporting evidence 取「佐证」（复核佐证 = review the evidence that supports the call；`zhFull.ts` 无「支撑」先例，不新造「支撑证据」）；review=复核 | `apps/web/src/components/alerts/AlertDetailView.tsx:60` |
| `Weak or partial signal; likely needs analyst validation.` | 信号薄弱或不完整；大概率需要分析师验证。 | `CONFIDENCE_CONFIG.low.description`（`:66`）；analyst=分析师（`zhFull.ts:189` 的 `e.g. SOC Analyst`=例如：SOC 分析师）；validation=验证 | `apps/web/src/components/alerts/AlertDetailView.tsx:66` |
| `malicious` | 恶意 | `:194` 的 IOC 行小写标签（`:194` 在 `malicious &&` 为真时渲染，值来自 `ioc.malicious`）；同词根见 `zhFull.ts:807` 的 `Recall on malicious`=恶意样本召回率 | `apps/web/src/components/alerts/AlertDetailView.tsx:194` |
| `Detection Confidence` | 检测置信度 | §5 P-22；§3.4 首轮表已有该行（从未落库），本批按首轮表逐字登记；`:279` 的 `Section title` | `apps/web/src/components/alerts/AlertDetailView.tsx:279` |
| `score {n}/100` | 评分 {n}/100 | §5 P-22；`/100` 按 §6.10 原样（不折成百分比）；`{n}` 在调用处已 `Math.round`（`:288`），词条不碰数字（§1.2.3） | `apps/web/src/components/alerts/AlertDetailView.tsx:288` |
| `Why this score` | 为何是这个评分 | §5 P-22（本批改判：§3.4 首轮表原取名词短语「评分依据」，接线后它是段落小标题不是按钮，首轮表已同步修订）；`score`=评分（§3.4 `Risk score`=风险评分） | `apps/web/src/components/alerts/AlertDetailView.tsx:299` |
| `Investigation Ledger evidence chain` | 调查台账证据链 | §5 P-08 `ledger`=台账；investigation=调查；evidence chain=证据链（§5 P-22）；`:329` 分区标题 | `apps/web/src/components/alerts/AlertDetailView.tsx:329` |
| `Open full ledger →` | 打开完整台账 → | open=打开（§3.1 `Open the audit log`=打开审计日志）；full ledger=完整台账（P-08）；箭头 `→` 原样（§6.10）；`:334` 的链接 | `apps/web/src/components/alerts/AlertDetailView.tsx:334` |
| `Loading evidence chain…` | 正在加载证据链… | §1.4 进行态「正在X…」；evidence chain=证据链；`…` 原样（§1.2.8） | `apps/web/src/components/alerts/AlertDetailView.tsx:339` |
| `Evidence chain not yet available for this alert.` | 该告警尚无可用证据链。 | §1.4 空态「尚无」；unavailable=不可用；`this alert`=该告警；`:344` 的 SWR 错误态 | `apps/web/src/components/alerts/AlertDetailView.tsx:344` |
| `No ledger events recorded yet — start an investigation to populate the chain.` | 尚未记录任何台账事件——启动一次调查即可填充证据链。 | §1.4「尚未…」；破折号「——」（§1.2.9）；populate=填充；`:350` 的空列表态 | `apps/web/src/components/alerts/AlertDetailView.tsx:350` |
| `Investigation requested.` | 已请求调查。 | `:479` 的待确认态；被动改主动「已请求调查」；investigation=调查 | `apps/web/src/components/alerts/AlertDetailView.tsx:479` |
| `Case created. Could not confirm whether the investigation started. Check the ledger before starting another run.` | 案件已创建，但无法确认调查是否已启动。请在启动新一轮调查前先查看台账。 | `:480` 的「案件建成但启动未确认」态（成因见 `:439` 注释：缺响应不能证明插入被回滚）；case=案件（§2）、ledger=台账（P-08）；前三句是「结果 + 无法确认 + 建议」，中文用「但」把前两句连成一句转折 | `apps/web/src/components/alerts/AlertDetailView.tsx:480` |
| `Open {label} ledger` | 打开 {label} 台账 | `{label}` 是案件号或 id（`:457-458`），后端原值（§6.4）；台账 P-08；按钮句式（§1.2.5） | `apps/web/src/components/alerts/AlertDetailView.tsx:481` |
| `Could not confirm whether a case was created.` | 无法确认是否已创建案件。 | §1.4 无法X；case=案件（§2）；`:488` 的失败提示 | `apps/web/src/components/alerts/AlertDetailView.tsx:488` |
| `Check cases` | 查看案件 | `Check`=查看（§3.6 动词面）；case=案件；四字按钮（§1.2.5）；与 `before trying again.` 拼成一句 | `apps/web/src/components/alerts/AlertDetailView.tsx:489` |
| `before trying again.` | 再重试。 | §5 P-22；`:489` 的句内片段，与同行的 `Check cases` 链接拼成 `Could not confirm … Check cases before trying again.` | `apps/web/src/components/alerts/AlertDetailView.tsx:489` |
| `Promotes this alert to a case and runs the agent against it. Every prompt, tool call and piece of cited evidence is written to that case's ledger, where the run can be replayed step by step. You'll be taken to the case when it starts.` | 把此告警提升为案件，并针对它运行智能体。每一次提示、每次工具调用与每一条被引用的证据都会写入该案件的台账，可逐步回放整轮调查。调查一启动就会带您进入该案件。 | `:499` 的按钮 `title`；promote=提升（§3.2 `Promoted`=已提升）、agent=智能体（§2）、ledger=台账（P-08）；`that case's` 的所有格不加「的」（§5 P-18 detection’s 口径）；replay=回放、step by step=逐步 | `apps/web/src/components/alerts/AlertDetailView.tsx:499` |
| `Starting investigation...` | 正在启动调查… | §1.4 进行态；英文三点省略号统一成 `…`（`zhFull.ts` 既有 `Loading …` 系列同做法，§1.2.8）；`:516` 的提交中态 | `apps/web/src/components/alerts/AlertDetailView.tsx:516` |
| `Start AI investigation` | 启动 AI 调查 | `AI` 保留原文（§1.2.1）；investigation=调查；`:519` 主按钮 | `apps/web/src/components/alerts/AlertDetailView.tsx:519` |
| `True Positive` | 真阳性 | §5 P-03 定版「真阳性」（逐字）；`:549` 的 `VERDICT_OPTIONS.label` | `apps/web/src/components/alerts/AlertDetailView.tsx:549` |
| `Real threat — the AI got it right or under-called it` | 真实威胁——AI 判断正确或判断不足 | `:550` 的取值说明；`Real threat`=真实威胁（与下条 `Not a threat`=并非威胁 成对）；under-call=判断不足；破折号「——」（§1.2.9） | `apps/web/src/components/alerts/AlertDetailView.tsx:550` |
| `Not a threat — the AI over-called it` | 并非威胁——AI 判断过度 | `:556`；over-call=判断过度；与上条是同一个 `verdict` 的正反两面 | `apps/web/src/components/alerts/AlertDetailView.tsx:556` |
| `Expected behaviour — suppress for the same signature in future` | 预期行为——后续对相同特征予以抑制 | `:562`；expected=预期（§3.4 `Expected activity`=预期活动）、behaviour=行为、signature=特征；suppress=抑制（§1.4 静默语义，与 `Benign`=正常行为 区分：一个是处置动作、一个是判定值） | `apps/web/src/components/alerts/AlertDetailView.tsx:562` |
| `Escalate` | 升级 | §5 P-03「升级」（逐字）；`:567` 的第四个取值 | `apps/web/src/components/alerts/AlertDetailView.tsx:567` |
| `Needs human follow-up beyond what the agent can do` | 需要智能体能力之外的人工跟进 | `:568`；human follow-up=人工跟进；agent=智能体（§2）；`beyond what …` 处理成「…能力之外的」 | `apps/web/src/components/alerts/AlertDetailView.tsx:568` |
| `Was the AI right?` | AI 判断对了吗？ | `:680` 的面板首句，问句照译；全角问号（§1.2.8）；`AI` 保留原文 | `apps/web/src/components/alerts/AlertDetailView.tsx:680` |
| `Your correction is written to institutional memory and re-grades similar past alerts.` | 您的更正会写入组织记忆，并重新评估类似的历史告警。 | §5 P-22 组织记忆；被动改主动（「您的更正会写入…」）；re-grade=重新评估（§2 `untriaged`=未研判 的判定词根）；`:683` | `apps/web/src/components/alerts/AlertDetailView.tsx:683` |
| `current ·` | 当前 · | §5 P-22；`:688` 与 `none`=无（`:788`）成对的选区状态词；后面紧跟 `t2(VERDICT_LABEL[…])` 的判定值，中文只给「当前」+ 间隔号；`·` 原样（§6.10） | `apps/web/src/components/alerts/AlertDetailView.tsx:688` |
| `Reason (optional, surfaced in institutional memory)` | 原因（可选，会显示在组织记忆里） | §5 P-22 组织记忆；括号全角（§1.2.8）；surfaced=会显示（不写「浮出」）；`:728` 的输入框标签 | `apps/web/src/components/alerts/AlertDetailView.tsx:728` |
| `e.g. matches our weekly vuln-scanner sweep — known benign` | 例如：与我们每周的漏洞扫描结果一致——已知为正常行为 | `:733` 的 `placeholder`；`e.g.`→「例如：」；vuln-scanner sweep=漏洞扫描（sweep 在噪声侧才是 §5 P-15 的「清扫」，这里指例行扫描动作）；benign=正常行为（§5 P-03）；破折号「——」 | `apps/web/src/components/alerts/AlertDetailView.tsx:733` |
| `Recording…` | 正在记录… | §1.4 进行态；`:750` 的三元（提交中 vs 常态）；`…` 原样 | `apps/web/src/components/alerts/AlertDetailView.tsx:750` |
| `Record correction` | 记录更正 | 按钮常态；record=记录、correction=更正（`:528` 注释「clicks the corrected verdict」）；四字（§1.2.5） | `apps/web/src/components/alerts/AlertDetailView.tsx:750` |
| `memory key` | 记忆键 | §5 P-22 记忆键；`:755` 的等宽小字 `memory key · {memoryKey}`；键名是 category + connector + primary technique 的粗签名（`:533-535`） | `apps/web/src/components/alerts/AlertDetailView.tsx:755` |
| `{count} past alert matches this signature` | {count} 条历史告警符合此特征 | 单数形态；§1.3 单复数两键、中文同串；past alert=历史告警；signature=特征；量词「条」（§2）；`{count}` 由 `candidates.length` 传入（`:765`） | `apps/web/src/components/alerts/AlertDetailView.tsx:765` |
| `{count} past alerts match this signature` | {count} 条历史告警符合此特征 | 上条的复数双生；中文同串（§1.3） | `apps/web/src/components/alerts/AlertDetailView.tsx:766` |
| `Apply “{verdict}” to everything still selected.` | 对仍处于选中状态的告警应用“{verdict}”。 | `{verdict}` 是 `t2(VERDICT_LABEL[verdict])` 的**中文**结果（`:770`），引号内渲染成「误报」而不是枚举值；全角引号 “”（§1.2.7）；still selected=仍处于选中状态 | `apps/web/src/components/alerts/AlertDetailView.tsx:769` |
| `all` | 全部 | §5 P-22；`:780` 的选区操作，与同排 `none`=无（`zhFull.ts:1339`）成对；沿用 `All`=全部（`zhFull.ts:979`） | `apps/web/src/components/alerts/AlertDetailView.tsx:780` |
| `was` | 原为 | §5 P-22「原为」；`:825` 的历史判定前缀，与紧跟的 P-03 判定值连读成「原为 误报」 | `apps/web/src/components/alerts/AlertDetailView.tsx:825` |
| `Re-disposition {count} alert` | 重新处置 {count} 条告警 | 单数；§5 P-22 重新处置（P-02 `Disposition`=处置结论 的动词面）；量词「条」（§2）；`:862` 的按钮 | `apps/web/src/components/alerts/AlertDetailView.tsx:862` |
| `Re-disposition {count} alerts` | 重新处置 {count} 条告警 | 上条的复数双生；中文同串（§1.3） | `apps/web/src/components/alerts/AlertDetailView.tsx:863` |
| `Recorded — {count} similar past alerts found` | 已记录——发现 {count} 条类似的历史告警 | `:620` 的落库成功 toast；recorded=已记录；`found` 被动改主动；破折号「——」；`{count}` 是后端返回的候选数 | `apps/web/src/components/alerts/AlertDetailView.tsx:620` |
| `Recorded — institutional memory updated` | 已记录——组织记忆已更新 | `:623`；§5 P-22 组织记忆；updated=已更新（`Status Updated`=状态已更新 同一时态口径） | `apps/web/src/components/alerts/AlertDetailView.tsx:623` |
| `Re-dispositioned {count} past alert` | 已重新处置 {count} 条历史告警 | 结果态；§5 P-22「已重新处置」；`:646` | `apps/web/src/components/alerts/AlertDetailView.tsx:646` |
| `Re-dispositioned {count} past alerts` | 已重新处置 {count} 条历史告警 | 上条的复数双生；中文同串（§1.3） | `apps/web/src/components/alerts/AlertDetailView.tsx:647` |
| `Failed to submit override` | 无法提交改判 | §1.4 无法X；override=改判（§5 P-22）；`:627` 的 toast 兜底（后端有 message 时直接用后端原文，§6.11） | `apps/web/src/components/alerts/AlertDetailView.tsx:627` |
| `Failed to apply re-disposition` | 无法应用重新处置 | §1.4 无法X；re-disposition=重新处置（§5 P-22）；`:655` | `apps/web/src/components/alerts/AlertDetailView.tsx:655` |
| `The server returned a different alert.` | 服务器返回了另一条告警。 | `:945` 的写回校验（PATCH 后返回的 `id` 与当前告警不一致）；server=服务器；alert=告警 | `apps/web/src/components/alerts/AlertDetailView.tsx:945` |
| `Please try again.` | 请重试。 | 建议句；`zhFull.ts:2034`/`:2035` 的「请重试」同句式；`:1043` 与上句成对 | `apps/web/src/components/alerts/AlertDetailView.tsx:1043` |
| `Checking current status…` | 正在检查当前状态… | §1.4 进行态；`:1132` 的 `statusPhase === 'checking'` 分支（写前先读，见 `:982` 注释）；`…` 原样 | `apps/web/src/components/alerts/AlertDetailView.tsx:1132` |
| `Saving status…` | 正在保存状态… | 同上，`:1132` 的 `awaitingPrevious` 分支；status=状态 | `apps/web/src/components/alerts/AlertDetailView.tsx:1132` |
| `Could not verify the current status` | 无法核实当前状态 | §1.4 无法X；verify=核实（`zhFull.ts:2313` 同键同译）；`:1138` 的失败提示 | `apps/web/src/components/alerts/AlertDetailView.tsx:1138` |
| `Could not save alert status` | 无法保存告警状态 | §1.4 无法X；alert status=告警状态（§3.4）；`：{failure.message}` 用全角冒号接后端原文（§1.2.8，偏差 D4） | `apps/web/src/components/alerts/AlertDetailView.tsx:1138` |
| `Retry status update` | 重试状态更新 | 按钮；retry=重试（`zhFull.ts:775` 的 `Try again`=再试一次 同词族）；status update=状态更新；`:1145` | `apps/web/src/components/alerts/AlertDetailView.tsx:1145` |
| `Alert status` | 告警状态 | §3.4 首轮表逐字一致；`:1120` 的 `aria-label`（下拉框可见文案是状态枚举原值，§6.4） | `apps/web/src/components/alerts/AlertDetailView.tsx:1120` |
| `Alert not found` | 未找到告警 | `:1059` 的 404 分支；not found=未找到；alert=告警 | `apps/web/src/components/alerts/AlertDetailView.tsx:1059` |
| `Couldn’t load the alert` | 无法加载此告警 | §1.4 无法加载X；弯引号 `’` 逐字保留（§1.3 key 照抄，不做 ASCII 归正）；`:1059` | `apps/web/src/components/alerts/AlertDetailView.tsx:1059` |
| `This alert is no longer available.` | 此告警已不可用。 | `:1060` 的空态说明；no longer available=已不可用；与上句是标题 + 说明两句 | `apps/web/src/components/alerts/AlertDetailView.tsx:1060` |
| `Retry to load this alert again.` | 请重试以重新加载此告警。 | 建议句；retry=重试、重新加载；`:1060` 的重试链接说明 | `apps/web/src/components/alerts/AlertDetailView.tsx:1060` |
| `Back to alerts` | 返回告警列表 | 返回导航；alerts=告警列表（`zhFull.ts` 的 `Alerts`=告警 列表位）；`:1063` | `apps/web/src/components/alerts/AlertDetailView.tsx:1063` |
| `Loading alert...` | 正在加载告警… | §1.4 进行态；英文三点省略号统一成 `…`（同上 `Starting investigation...`）；`:1071` | `apps/web/src/components/alerts/AlertDetailView.tsx:1071` |
| `Risk Score:` | 风险评分： | §3.4 `Risk score`=风险评分；冒号全角（§1.2.8）；`:1111` 冒号后保留半角空格再接数字（偏差 D5：`{t2('Risk Score:')} <span>`，空格是 JSX 文本节点，删掉会跟数字粘成「风险评分：95」以外的不一致排版） | `apps/web/src/components/alerts/AlertDetailView.tsx:1111` |
| `Create Case` | 创建案件 | 按钮；case=案件（§2）；`:910` | `apps/web/src/components/alerts/AlertDetailView.tsx:910` |
| `raw` | 原始数据 | §5 P-22（页签值：`:1190` 的三元数组、`:1201` 的 `t2(tab)`）；与 `Raw events`=原始事件（`zhFull.ts:549`）、`Raw Event Data`=原始事件数据 三者同根不同层 | `apps/web/src/components/alerts/AlertDetailView.tsx:903` |
| `Ask AiSOC about this alert` | 向 AiSOC 询问此告警 | `AiSOC` 产品名原样（§6.8）；ask … about=向…询问；`:1233` 的 Copilot 入口 | `apps/web/src/components/alerts/AlertDetailView.tsx:1233` |
| `Source Ref` | 来源引用 | §5 P-22 来源引用；`:1252` 的 `Field` 标签（值是 `alert.sourceRef`，外部事件号，不译，§6.4） | `apps/web/src/components/alerts/AlertDetailView.tsx:1252` |
| `Tactic: {tactic}` | 战术：{tactic} | §3.4 `Tactics: {tactics}`=战术：{tactics} 的单数形（两键同译）；冒号全角（§1.2.8）；`{tactic}` 是 ATT&CK 战术名原值（§6.2，如 `Execution`） | `apps/web/src/components/alerts/AlertDetailView.tsx:1280` |
| `Indicators of Compromise` | 入侵指标 | §3.4 首轮表逐字一致（行业标准译名，§5 P-22）；`:1290` 的 `Section title` | `apps/web/src/components/alerts/AlertDetailView.tsx:1290` |
| `AI Investigation` | AI 调查 | `AI` 保留原文（§1.2.1）；investigation=调查；`:1302` 的右栏分区标题 | `apps/web/src/components/alerts/AlertDetailView.tsx:1302` |
| `Verdict & feedback` | 研判结论与反馈 | §5 P-02 `Verdict`=研判结论；feedback=反馈；`&`→「与」；`:1306` | `apps/web/src/components/alerts/AlertDetailView.tsx:1306` |
| `AI agent?` | AI 智能体？ | §2 `agent`=智能体；`AI` 与中文之间留半角空格（§1.2.6）；全角问号；`:1310` 的分区标题 | `apps/web/src/components/alerts/AlertDetailView.tsx:1310` |
| `Event Timeline` | 事件时间线 | event=事件、timeline=时间线（`zhFull.ts:1652` 的 `timeline`=时间线）；`:1318` | `apps/web/src/components/alerts/AlertDetailView.tsx:1318` |
| `Alert Created` | 告警已创建 | `:1321` 的时间线事件名；完成态用「已」，与 `Status Updated`=状态已更新 成对；alert=告警 | `apps/web/src/components/alerts/AlertDetailView.tsx:1321` |
| `Alert ingested from {source}` | 告警接入自 {source} | `:1321`；ingest=接入（连接器把告警收进来）；`{source}` 是 `alert.source` 的连接器名原值（§6.8/§6.9，如 `CrowdStrike`） | `apps/web/src/components/alerts/AlertDetailView.tsx:1321` |
| `Status Updated` | 状态已更新 | `:1322` 的时间线事件名；完成态「已更新」 | `apps/web/src/components/alerts/AlertDetailView.tsx:1322` |
| `Status changed to {status}` | 状态已变更为 {status} | `:1322`；`{status}` 是 `alert.status` 的**枚举原值**（`new`/`triaged`/`investigating`/`resolved`/`false_positive`），按 §6.4 字段值口径不译（同 §5 P-19：等哪个值真要在中文界面改叫法时再定词） | `apps/web/src/components/alerts/AlertDetailView.tsx:1322` |
| `Raw Event Data` | 原始事件数据 | §3.4 首轮表逐字一致；本批实为**新增**而非复用（偏差 D1：`zhFull` 只有 `Raw events`=原始事件，键不同不能复用）；`:1342` 的 `Section title` | `apps/web/src/components/alerts/AlertDetailView.tsx:1342` |
| `Copy raw event data` | 复制原始事件数据 | copy=复制；`:1346` 的 `aria-label` 与 `:1347` 的 `title` 同键同译（两处一个 key） | `apps/web/src/components/alerts/AlertDetailView.tsx:1346` |
| `Find this event in the source console` | 在源控制台中找到此事件 | `:1358` 的 `full_log` 外链说明；source console=源控制台（厂商自己的控制台，不写「来源控制台」）；`full_log` 字段名本身原样（§6.11） | `apps/web/src/components/alerts/AlertDetailView.tsx:1358` |
| `Raw event data copied` | 已复制原始事件数据 | `:163` 的 toast 成功态；copied 完成态取「已复制」；raw event data=原始事件数据 | `apps/web/src/components/alerts/AlertDetailView.tsx:163` |
| `Could not copy raw event data. Select and copy the JSON manually.` | 无法复制原始事件数据。请手动选中并复制 JSON。 | §1.4 无法X + 建议句；`JSON` 保留原文（§1.2.1）；`:165` 的 toast 失败态（`copyRawEvent` 的第二参 `t2`，偏差 D6） | `apps/web/src/components/alerts/AlertDetailView.tsx:165` |
### 3.5 dashboard（283 条）

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Operations Funnel` | 运营漏斗 | 官方 `nav.socOperations` = 「SOC 运营」 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:215` |
| `Live tenant pipeline: events → correlations → alerts` | 实时租户管道：事件 → 关联 → 告警 | 官方 alert=告警；箭头 `→` 原样保留不译 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:218` |
| `Events of Interest` | 关注事件 | 行业惯例（EOI 在本产品指归一化后进入研判的候选事件） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:268` |
| `Correlation Instances` | 关联实例 | 行业惯例（correlation instance 是引擎内部一次关联聚合） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:274` |
| `Signal / Noise` | 信噪比 | 行业惯例（signal/noise 在漏斗里就是信噪比，斜杠不保留） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:286` |
| `Analyst Queue` | 分析员队列 | 官方 `nav.investigationQueue` = 「调查队列」句式 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:301` |
| `Alert yield` | 告警产出率 | 行业惯例（yield=产出率，与「产量」区分） | `apps/web/src/components/dashboard/EfficiencyReport.tsx:148` |
| `Pipeline Health` | 处理管道健康 | 行业惯例（pipeline 在数据面固定「管道」；本页说明句也用它） | `apps/web/src/components/dashboard/PipelineHealth.tsx:239` |
| `Ingest → normalize → fuse → correlate → alert` | 接入 → 归一化 → 融合 → 关联 → 告警 | 行业惯例（normalize=归一化、fuse=融合、correlate=关联） | `apps/web/src/components/dashboard/PipelineHealth.tsx:242` |
| `Rejected events` | 被拒事件 | 直译兜底（管道拒收，不是「拒绝访问」） | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:42` |
| `Dead-letter counts unavailable` | 死信计数不可用 | 行业惯例（dead-letter queue 固定「死信队列」） | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:59` |
| `Nothing waiting on a human` | 无人在等待处理的事项 | 直译兜底（本面板的「空」就是这句，保留「不需要人介入」的意思） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:115` |
| `Connector fleet` | 连接器总览 | connector=连接器；fleet 中文不写「舰队」，取「总览」 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:125` |
| `Alert posture` | 告警态势 | 行业惯例（posture=态势，与官方「安全态势」一致） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:88` |
| `Detection coverage` | 检测覆盖 | 官方 `nav.mitreCoverage` 的「覆盖」 | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:77` |
| `Thinnest tactics` | 覆盖最薄弱的战术 | MITRE tactic=战术 + thinnest=最薄弱 | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:158` |
| `Agent throughput and spend` | 智能体吞吐与花费 | agent=智能体；spend 在本产品指 LLM 花费 | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:70` |
| `SOC Performance Metrics` | SOC 绩效指标 | 行业惯例（SOC 保留原文） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:319` |
| `Severity Breakdown` | 严重级别分布 | 官方 `alerts.severity` = 「严重级别」 | `apps/web/src/components/dashboard/DashboardView.tsx:884` |
| `Top MITRE ATT&CK Tactics` | MITRE ATT&CK 主要战术 | 专有名保留 + tactic=战术 | `apps/web/src/components/dashboard/DashboardView.tsx:916` |
| `Escalation Rate` | 升级率 | 行业惯例（escalation 在 SOC 指标里固定「升级」） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:371` |
| `False Positive Rate` | 误报率 | 与 §3.2 同一口径 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:380` |
| `LLM Calls` | LLM 调用次数 | `LLM` 保留原文 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:526` |
| `Total Connectors` | 连接器总数 | connector=连接器 | `apps/web/src/components/dashboard/DashboardView.tsx:817` |
| `Open Cases` | 未结案件 | 官方已定版：`msspColumn.openCases`；本卡 `Open||case` 取「未结」 | `apps/web/src/components/dashboard/DashboardView.tsx:787` |
| `Active Alerts` | 活动告警 | 官方 `mssp.cardActive` = 「{count} 条活动」 | `apps/web/src/components/dashboard/DashboardView.tsx:770` |
| `Welcome to AiSOC` | 欢迎使用 AiSOC | 直译兜底（产品名保留） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:85` |
| `Open the sample case →` | 打开示例案件 → | `Open` 的动作义取「打开」（§4）、箭头保留 | `apps/web/src/components/dashboard/DashboardWelcome.tsx:71` |
| `Connect a source` | 连接数据源 | 官方 `alerts.emptyHint` 用「连接数据源」 | `apps/web/src/components/dashboard/DashboardWelcome.tsx:61` |

#### 3.5a 批次 B5a：SOC 运营仪表板 operations 面板（99 条，2026-12-31）

本批整文件接线 `components/dashboard/operations/` 下八个非测试组件：`OperationsDashboard.tsx`（2 条）、`ConnectorFleetPanel.tsx`（18）、`AlertPosturePanel.tsx`（15）、`AgreementPanel.tsx`（21）、`AgentThroughputPanel.tsx`（14）、`DetectionCoveragePanel.tsx`（9）、`RejectedEventsPanel.tsx`（6）、`ResponseActionsPanel.tsx`（14），合计登记 99 条。该目录的测试文件不在本批范围内。

事实链（`b5a_verify.py` 逐 `t2` 调用点口径，落库前运行）：实测 wired **115** = 本批新增 **99** + 复用已登记 **16**（`Healthy`、`Degraded`、`Failed`、`Disabled`、`{count} events`、`Total`、`not measured`、`Agreement`、`Recall on malicious`、`Abstained`、`Sample`、`~{cost} est.`、`cost not measured`、`Techniques covered`、`Active rules`、`{count} disabled`）；`UNCOVERED = 0`、`STALE-TSV = 0`、`TSV-NOT-IN-SOURCE = 0`、`PLACEHOLDER-BAD = 0`（8 文件全部），落库后用 `b5a_post_landing.py` 复核 99 行双侧齐全、译文漂移 0。另 **3 处按禁区豁免**（§6.4 线上枚举值：`severity` 与 `status` 两个字面量，共三处引用——`:28` 的 `BreakdownFilter` 类型字面量、`:162` 的 `filter="severity"`、`:169` 的 `filter="status"`），不计入 wired，只在泄漏扫描里作为豁免项出现。

§3.5 标题计数沿用 §3.4 起的「批次累计新增」记账法：26 + 99 = **125**。99 条全新；16 条复用与 3 处豁免不计入。该口径按批次计数、不与首轮表的预留行去重；§3.5 首轮表标题（26）与表内实际 29 行数据行之间的 3 行差额在本单之前就存在，本单未改动它。

口径要点（与下文各行一一对应）：

- **表外词先补表**：本批遇到的表外词全部先在 §5 P-23 定版（`Tokens`=Token 数、`labelled`=已标注、`Sample capped`=样本已截断、`Spend not measured`=成本未计量、`list price`=标价、`dead-letter`=死信、`containment`=遏制 等），再据此校准 TSV。其中 `Tokens` 一条同时写明 token 的两义（凭据义=令牌、LLM 计量义=Token 保留原文），`cost`/`spend` 的分工（成本／花费）也在同一段定下。
- **§3.5 首轮表 8 行的来源列已按接线后行号刷新**（接线使这八个文件移位）：`Rejected events` :40→:42、`Dead-letter counts unavailable` :57→:59、`Nothing waiting on a human` :100→:115、`Connector fleet` :107→:125、`Alert posture` :86→:88、`Detection coverage` :75→:77、`Thinnest tactics` :151→:158、`Agent throughput and spend` :68→:70；逐条用「该行必须含该字面量」复核，mismatch=0。
- **D5 同屏异词收敛（只改中文，不改接线）**：①「成本未计量」概念统一——`Spend not measured` 两个新键取「成本未计量」，与既有 `cost not measured`=成本未计量 一致（`zhFull.ts` 的 `Tokens / cost`=Token 数 / 成本 也确认 cost=成本）；②`Active rules` 概念统一「生效规则」，故本批三处散文的 `enabled rule` 由「启用规则」改「生效规则」，与既有 `Active rules`=生效规则 及 `Every active rule is firing…`=每条生效规则… 同词；③`~{cost} est.` 一律 `~{cost}（估算）`（既有键的原值，候选「约 {cost}（估算）」弃用）。三处收敛都落在既有词条或本批新键上，没有新增键、没有改键。
- **D6**：本批唯一一处 `corpus` 取「语料」，不用「语料库」，与 `zhFull.ts` 的 `compiled corpus`=已编译语料 一致。
- **D3 两行量词带汉字**：`{label}: {count}` 与 `{have} of {need}` 都是占位符 + 标点的纯格式串，按「优先自然带汉字」定为 `{label}：{count} 条` 与 `{have} / {need} 条`（前者的 `{label}` 是 `humanise(key)` 的枚举原值，后者的两个占位符同单位），因此 `check_i18n_full.py` 的 [7] 没有新增豁免：`ALLOW_NON_CJK_KEYS` 仍是 0 条、`ALLOW_NON_CJK_VALUES` 仍是既有的 1 条（句末句号）。
- **D1 导出 helper 的可选 `t2`**：`formatStaleness`、`formatWaitingFor`、`formatRate`、`formatProgress` 各加一个 `t2: Translator = t2En` 形参（B4b `describeQueueFailure` 的同一模式），单测不带 locale provider 直接调用时仍返回英文原句，测试零改动。
- **未翻译的字段值**（§6.4/§6.6）：`{label}: {count}` 的 `{label}`（`humanise(key)` 的 severe/处置枚举名）、`/responder/approvals`（路由）、`{count}` 与 `{cost}`（调用处已格式化，§1.2.3）、`SIEM`。
- **禁区未包**（§6 逐条）：`ATT&CK`（§6.2）、`SIEM`（§6.8）、`LLM`（§1.2.1，保留原文）、`·`/`<`/`/`/`~`（§6.10）、`severity`/`status` 两个线上枚举值（§6.4，见上文豁免）。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `SOC operations` | SOC 运营 | 官方 `nav.socOperations`=「SOC 运营」（§2）；`:46` 的 `h1` | `apps/web/src/components/dashboard/operations/OperationsDashboard.tsx:46` |
| `Whether the detection pipeline is working, independent of whether it is finding anything. Every panel is driven by a live API response; a panel with no data says so rather than showing a placeholder.` | 检测管道是否在正常工作，与它是否发现了任何东西无关。每个面板都由实时 API 响应驱动；没有数据的面板会直接说明这一点，而不是显示一个占位符。 | `:49` 的分区说明；pipeline=管道（§3.5 首轮表 `Pipeline Health`=处理管道健康）；placeholder=占位符（`zhFull.ts` 无先例，本批取通行译法）；分号照原文（§1.2.8） | `apps/web/src/components/dashboard/operations/OperationsDashboard.tsx:49` |
| `Never synced` | 从未同步 | §5 P-05 五态之一「从未同步」；`:46` 的 `STATE_STYLE.unproven.label`，由 `:85` 渲染 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:46` |
| `never synced` | 从未同步 | 上条的小写变体（§1.3 大小写两键、中文同串）；`:54` 的 `formatStaleness` 首分支 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:54` |
| `{missed} intervals behind` | 落后 {missed} 个轮询间隔 | §5 P-23 `interval`=轮询间隔；`:61`；`{missed}` 是 `toFixed(1)` 的串（`:56`），渲染成「落后 1.5 个轮询间隔」 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:61` |
| `sync time unknown` | 同步时间未知 | §5 P-23；`:65` 的 `seconds_since_sync === null` 兜底；不写「未知的同步时间」，保持等宽栏的短形状 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:65` |
| `synced just now` | 刚刚完成同步 | §5 P-23 `synced`=完成同步；`:66` 的 `< 90s` 分支；补出「完成」是因为「刚刚同步」会被读成进行时 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:66` |
| `synced {minutes}m ago` | {minutes} 分钟前完成同步 | `:67`；`{minutes}m` 的 `m` 归并进「分钟」（§6.10 单位取中文），不直译 `m` | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:67` |
| `synced {hours}h ago` | {hours} 小时前完成同步 | `:68`；同上去单位后缀 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:68` |
| `synced {days}d ago` | {days} 天前完成同步 | `:69`；同上去单位后缀 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:69` |
| ` · {count} errors` |  · {count} 个错误 | `:95` 的句内追加片；**键首的前导空格与 `·` 原样**（§6.10），删掉会与同行的 `{count} events` 粘成「12 个事件·1 个错误」 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:95` |
| `Connector fleet` | 连接器总览 | §3.5 首轮表逐字一致（`fleet` 不写「舰队」取「总览」）；`:125` 的 `h2` | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:125` |
| `Staleness measured against each connector's own poll cadence.` | 按各连接器自身的轮询节奏衡量过期程度。 | §5 P-04 `stale`=过期；§5 P-23 `poll cadence`=轮询节奏；`:128`；JSX 写的是 `&apos;`，键是解码后的句子（§1.3） | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:128` |
| `{count} need attention` | {count} 个需关注 | `:146` 的徽标；`need attention` 取「需关注」（`zhFull.ts` 的 `Rules that need attention`=需要关注的规则 是同根长形）；`{count}` 是 failed + degraded（`:115`） | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:146` |
| `All {count} sources reporting` | 全部 {count} 个数据源上报正常 | `:147` 的绿色徽标；source=数据源（官方 `alerts.emptyHint`=连接数据源）；`:131-135` 的注释说明零连接器时不显示这句 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:147` |
| `Fleet health unavailable` | 连接器总览健康状态不可用 | §1.4 错误态「X 不可用」；`:156` 的 `ErrorState.title`；fleet=总览（本段第 12 条） | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:156` |
| `Connector staleness is unknown right now. Treat a quiet alert queue as unexplained until this recovers.` | 当前无法确定连接器的过期情况。在它恢复之前，请把安静的告警队列视为原因不明。 | `:158` 的 `ErrorState.description`；staleness=过期情况（P-04）；`Treat … as unexplained`=视为原因不明（不写「当作未解释」）；保留「请把…」的建议语气 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:158` |
| `No connectors configured` | 尚未配置连接器 | §1.4 空态「尚未…」；`:168`；configured=配置 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:168` |
| `Nothing is feeding the pipeline yet, so an empty alert queue is expected.` | 目前还没有任何数据接入管道，因此告警队列为空是正常现象。 | §1.4 空态说明；feed=接入；expected 取「正常现象」而不是「预期」，避免与 `Expected activity`=预期活动 撞词 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:170` |
| `Connect a source` | 连接数据源 | §3.5 首轮表逐字一致（官方 `alerts.emptyHint` 用「连接数据源」）；`:177` 的空态动作 | `apps/web/src/components/dashboard/operations/ConnectorFleetPanel.tsx:177` |
| `Alert posture` | 告警态势 | §3.5 首轮表逐字一致；`:88` 的 `h2` | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:88` |
| `Current distribution. A snapshot, not a trend — no endpoint buckets disposition over time.` | 当前分布。这是一次快照，而不是趋势——没有任何接口按时间对处置结论分桶统计。 | `:92` 的分区说明；disposition=处置结论（§5 P-02）、snapshot=快照、buckets=分桶统计；「不是趋势」用破折号承接（§1.2.9） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:92` |
| `Alert statistics unavailable` | 告警统计不可用 | §1.4 不可用模板；`:101`；alert statistics=告警统计 | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:101` |
| `No alerts recorded` | 尚无告警记录 | §1.4 空态「尚无…」；`:110` | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:110` |
| `Severity and disposition counts populate once the pipeline promotes its first alert.` | 管道产出第一条告警后，严重级别与处置结论的计数才会出现。 | `:112` 的空态说明；promote 取「产出」（§3.2 `Promoted`=已提升 的同词根，此处指管道把事件提升成告警）；severity=严重级别（官方 `alerts.severity`） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:112` |
| `View all {count} alerts` | 查看全部 {count} 条告警 | `:121` 的 `aria-label`；view=查看（§3.6 动词面）；量词「条」（§2） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:121` |
| `View {count} alerts created in the last 24 hours` | 查看最近 24 小时创建的 {count} 条告警 | `:131` 的 `aria-label`；`created_within_hours=24` 的 URL 参数不译（§6.6），只译可读句 | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:131` |
| `View {count} critical open alerts` | 查看 {count} 条严重未结告警 | `:143` 的 `aria-label`；critical=严重、open=未结（§5 P-19 的状态面用「未结」） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:143` |
| `New (24h)` | 新增（24 小时） | `:136` 的统计卡小标题；`24h` 展开成「24 小时」（§6.10 单位取中文）；括号全角（§1.2.8） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:136` |
| `Critical open` | 严重未结 | `:148`；与同排 `New (24h)`=新增（24 小时）对称，严重 + 未结 | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:148` |
| `By severity` | 按严重级别 | `:161` 的分组标题；by=按（`zhFull.ts` 的 `By model`/`By source` 同句式） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:161` |
| `By disposition` | 按处置结论 | `:168`；disposition=处置结论（§5 P-02） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:168` |
| `No breakdown reported.` | 未报告分布明细。 | `:198` 的空分布态；report=报告，取「未报告分布明细」；句末全角句号（§1.2.8） | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:198` |
| `View {count} {label} alerts` | 查看 {count} 条 {label} 告警 | `:211`/`:230` 的 `aria-label`；`{label}` 是下条 `humanise(key)` 的枚举值（§6.4），仍是英文原值 | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:211` |
| `{label}: {count}` | {label}：{count} 条 | `:217` 的 `title` 与 `:220` 的 `sr-only`；**D3**：加量词「条」而不是只换冒号——`{label}` 是 `humanise(key)` 的严重级别/处置枚举名（§6.4 原值），量词让「Critical：12 条」在中文里成句 | `apps/web/src/components/dashboard/operations/AlertPosturePanel.tsx:217` |
| `{have} of {need}` | {have} / {need} 条 | `:63` 的 `formatProgress`；**D3**：`{have}`/`{need}` 是样本数与阈值（`:143` 传 `w.labelled` 与 `thresholds.min_decisions`），两者同单位，`{have} / {need} 条` 读作「47 / 100 条」；导出 helper 的第二参是 `t2: Translator = t2En`（D1） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:63` |
| `Agreement unavailable` | 一致率不可用 | §5 P-14 `agreement`=一致率；§1.4 不可用模板；`:78` 的 `ErrorState.title` | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:78` |
| `The autonomy policy endpoint did not answer, so no figures are shown. An agreement rate that is silently stale is worse than none.` | 自主性策略接口没有应答，因此不显示任何数字。一个悄悄过期的一致率，比没有更糟。 | `:80`；autonomy policy=自主性策略（`zhFull.ts` 的 `autonomy tier`=自主性层级）；stale=过期（P-04）；「悄悄过期的一致率，比没有更糟」保留原对比 | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:80` |
| `Loading agreement…` | 正在加载一致率… | §1.4 进行态「正在X…」；`:91`；`…` 原样（§1.2.8） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:91` |
| `No graded decisions yet` | 尚无已评分判定 | §1.4 空态「尚无…」；`:102`；graded=已评分（`:98` 的 `resolved === 0` 是判据） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:102` |
| `Agreement is measured on alerts the agent triaged in shadow mode and an analyst later closed. Enable shadow mode for an alert class in Settings, then close some alerts as usual.` | 一致率基于智能体在影子模式下研判、且分析师随后已结案的告警来衡量。请在“设置”中为某一类告警启用影子模式，然后照常结案一些告警。 | `:104`；§5 P-14 一致率 + `shadow mode`=影子模式（`zhFull.ts` 有 `Enable shadow mode for an alert class` 的先例）；`Settings` 取「设置」（官方 `nav.settings`），引号全角（§1.2.7） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:104` |
| `{agreed} of {answered} answered` | 已应答 {answered} 条，其中一致 {agreed} 条 | `:117`；`of` 改成「已应答 N 条，其中一致 M 条」的中文语序，避免「N / M 已应答」的歧义 | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:117` |
| `{caught} of {support} true positives` | {caught} / {support} 条真阳性 | `:126`；§5 P-03 真阳性；`{caught}`/`{support}` 同单位，用 `/` 连读 | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:126` |
| `{count} of {total} labelled` | 已标注 {count} / {total} 条 | `:135`；`labelled`=已标注（§5 P-23，复用 `zhFull.ts` 的 `{count} labelled`=已标注 {count} 条 口径）；`{count}` 是弃权数、`{total}` 是已标注总数 | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:135` |
| `{progress} malicious` | 恶意样本 {progress} | `:144`；`{progress}` 是整串（`:145` 传 `formatProgress(...)`），中文只补「恶意样本」前缀；malicious=恶意（§3.4 `malicious`=恶意） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:144` |
| `Last {days} days. {count} closure carried no disposition this platform can name and is excluded from every rate above.` | 最近 {days} 天。有 {count} 条结案没有本平台能命名的处置结论，已从上述所有比率中排除。 | `:154` 的单数分支（`w.unlabeled === 1`）；closure=结案（`zhFull.ts` 的 `Resolution saved`=结案意见已保存 同词根）；「本平台能命名」= this platform can name | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:154` |
| `Last {days} days. {count} closures carried no disposition this platform can name and are excluded from every rate above.` | 最近 {days} 天。有 {count} 条结案没有本平台能命名的处置结论，已从上述所有比率中排除。 | 上条的复数键（§1.3 两键同译）；`:155` | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:155` |
| `Most recent {count} decision` | 最近 {count} 条判定 | `:164`；decision=判定（§5 P-14 的判定面）；量词「条」 | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:164` |
| `Most recent {count} decisions` | 最近 {count} 条判定 | 上条的复数键（§1.3 同译）；`:165` | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:165` |
| `Agreement {agreement} ({agreed} of {answered}), recall {recall} ({caught} of {support}).` | 一致率 {agreement}（已应答 {answered} 条，一致 {agreed} 条），召回率 {recall}（{support} 条真阳性中命中 {caught} 条）。 | `:171`；一句同时带两个率：一致率（P-14）与召回率（§5 P-13 `recall`=召回率）；括号里两个 `of` 各自展开，不写成「M of N」直译 | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:171` |
| `Scored apart from the window, because a decline that started this week is still absorbed by a month of earlier agreement.` | 与时间窗分开评分，因为本周才开始的下降，仍会被此前一个月的一致率掩盖。 | `:184`；window=时间窗（`zhFull.ts` 的 `in this window`=此时间窗内 先例）；scored apart from the window=与时间窗分开评分 | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:184` |
| `By alert class` | 按告警类别 | `:189`；alert class=告警类别（`zhFull.ts` 的 `an alert class`=某一类告警） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:189` |
| `By source` | 按来源 | `:190`；source=来源（`zhFull.ts` 的 `Source`=来源） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:190` |
| `Agreement with analysts` | 与分析师的一致率 | §5 P-14；`:204` 的 `aria-label` 与 `:207` 的 `h2` 同键同译；analyst=分析师 | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:204` |
| `Measured on shadow decisions your analysts have since closed, here or in the source SIEM.` | 基于您的分析师此后已结案的影子判定来衡量，无论是在此处还是在源 SIEM 中结案。 | `:210`；shadow decisions=影子判定（影子模式句先例）；SIEM 保留原文（§6.8） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:210` |
| `{rate} · {answered} answered` | {rate} · 已应答 {answered} 条 | `:259` 的分布行；`{rate}` 是 `formatRate` 的「67.5%」或「未实测」；`·` 原样（§6.10） | `apps/web/src/components/dashboard/operations/AgreementPanel.tsx:259` |
| `Agent throughput and spend` | 智能体吞吐与花费 | §3.5 首轮表逐字一致；`:70` 的 `h2`；spend=花费（§5 P-23：spend=花费、cost=成本，两个不同面） | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:70` |
| `Recorded token usage from the last {days} days of investigation runs.` | 最近 {days} 天调查运行中记录的 token 用量。 | `:73`；§5 P-23 的 `token`（LLM 计量义）保留原文，句中小写 `token usage` 取「token 用量」；investigation run=调查运行 | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:73` |
| `Agent telemetry unavailable` | 智能体遥测不可用 | §1.4 不可用模板；`:83`；telemetry=遥测（`zhFull.ts` 的 `Normalised telemetry`=归一化后的遥测数据） | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:83` |
| `No agent runs in this window` | 此时间窗内没有智能体运行记录 | §1.4 空态；`:92`；window=时间窗；run=运行记录 | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:92` |
| `Nothing has been investigated in the last {days} days, so there is no token usage to report.` | 最近 {days} 天没有进行任何调查，因此没有可报告的 token 用量。 | `:94`；「没有任何调查」承接 investigate；token usage 见上条 | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:94` |
| `Runs` | 运行次数 | `:102` 的 `Stat` 标签；与「运行记录」同根，短标签取「运行次数」以对齐同排 `LLM calls`=LLM 调用次数 | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:102` |
| `LLM calls` | LLM 调用次数 | `:103`；§3.5 首轮表有 `LLM Calls`=LLM 调用次数（`SOCMetricsDashboard` 面），本处小写复数形态单列一键；`LLM` 保留原文（§1.2.1） | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:103` |
| `Tokens` | Token 数 | §5 P-23：LLM 计量义取「Token 数」，复用 `zhFull.ts` 的 `Tokens / cost`=Token 数 / 成本 先例；凭据义一律「令牌」（`zhFull.ts` 的 `Long-lived tokens`=长期令牌） | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:104` |
| `Measured spend` | 实测花费 | §5 P-23 `spend`=花费、`measured`=实测（`zhFull.ts` 的 `not measured`=未实测 同根）；`:106`；无实测时该卡显示 `—`（`:107`） | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:106` |
| `{cost} per run on average, measured over {calls} calls.` | 平均每次运行 {cost}，基于 {calls} 次实测调用。 | `:116`；`{cost}`/`{calls}` 都是调用处格式化好的串（§1.2.3 不让词条碰数字）；measured over=基于…实测调用 | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:116` |
| `Spend not measured — the gateway reported no cost. List price for the models involved is ~{cost}.` | 成本未计量——网关没有报告成本。所涉模型的标价约为 {cost}。 | `:125` 的「有估算无实测」分支；§5 P-23：`Spend not measured`=成本未计量、`list price`=标价、`~{cost}` 原样（§6.10）；**D5** 收敛：同一概念全批一律「成本未计量」，句内 `no cost` 同取「成本」 | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:125` |
| `Spend not measured: no call in this window reported a cost.` | 成本未计量：此时间窗内没有任何调用报告成本。 | `:128` 的「无任何调用上报成本」分支；同 D5 取值；冒号全角（§1.2.8） | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:128` |
| `By model` | 按模型 | `:135` 的分组标题；model 是别名原值（`:141`） | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:135` |
| `{runs} runs · {cost}` | {runs} 次运行 · {cost} | `:145`；`{cost}` 三元里含 `~{cost} est.`=~{cost}（估算）与 `cost not measured`=成本未计量（两个既有键复用）；`·` 原样（§6.10） | `apps/web/src/components/dashboard/operations/AgentThroughputPanel.tsx:145` |
| `Detection coverage` | 检测覆盖 | §3.5 首轮表逐字一致；`:77` 的 `h2` | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:77` |
| `Techniques with at least one enabled rule. A disabled rule covers nothing.` | 至少有一条生效规则的技术。被停用的规则不覆盖任何内容。 | `:80`；**D5** 收敛：`Active rules` 概念一律「生效规则」，故 `enabled rule` 取「生效规则」；disabled=停用；technique=技术 | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:80` |
| `Coverage unavailable` | 覆盖情况不可用 | §1.4 不可用模板；`:88`；coverage=覆盖情况（`zhFull.ts` 的 `Loading coverage…`=正在加载覆盖情况…） | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:88` |
| `No detection rules loaded` | 尚未加载检测规则 | §1.4 空态「尚未…」；`:97`；detection rule=检测规则（官方 `nav.detectionRules`） | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:97` |
| `Coverage is computed from the rules this tenant has enabled.` | 覆盖情况根据此租户已生效的规则计算。 | `:98`；`has enabled` 取「已生效」（D5）；tenant=租户（`zhFull.ts` 的 `this tenant`=此租户） | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:98` |
| `Browse detection rules` | 浏览检测规则 | `:104` 的空态动作；browse=浏览 | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:104` |
| `{percent}% of the {total} techniques your rules reference have an enabled rule — coverage of your own corpus, not of ATT&CK.` | 您规则所引用的 {total} 项技术中，有 {percent}% 拥有生效的规则——这是对您自有语料的覆盖，而不是对 ATT&CK 的覆盖。 | `:148`；`{percent}`/`{total}` 由调用处算出（`:149`）；D5：`enabled rule`=生效规则；**D6**：`corpus`=语料（`zhFull.ts` 的 `compiled corpus`=已编译语料 口径），不用「语料库」；`ATT&CK` 原样（§6.2） | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:148` |
| `Thinnest tactics` | 覆盖最薄弱的战术 | §3.5 首轮表逐字一致；`:158`；thinnest=最薄弱 | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:158` |
| `{covered}/{total} covered` | {covered}/{total} 项已覆盖 | `:165`；两个占位符都是整数（`:166-167`）；`/` 原样（§6.10）；covered=已覆盖 | `apps/web/src/components/dashboard/operations/DetectionCoveragePanel.tsx:165` |
| `Rejected events` | 被拒事件 | §3.5 首轮表逐字一致；`:42` 的 `h2`；与 `zhFull.ts` 的 `Rejected`=已拒绝 是两个面（一个事件类名、一个动作结果） | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:42` |
| `Last {hours} hours, grouped by reason.` | 最近 {hours} 小时，按原因分组。 | `:45`；grouped by reason=按原因分组；`{hours}` 是 `WINDOW_HOURS` | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:45` |
| `Dead-letter counts unavailable` | 死信计数不可用 | §3.5 首轮表逐字一致；§5 P-23 `dead-letter`=死信（行业固定叫法「死信队列」的词根）；`:59` | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:59` |
| `Nothing rejected` | 没有事件被拒 | §1.4 空态；`:68`；不写「没有东西被拒绝」 | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:68` |
| `Every event the pipeline received in the last {hours} hours was accepted.` | 最近 {hours} 小时内管道收到的每个事件都已被接受。 | `:70`；accepted=已被接受；pipeline=管道 | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:70` |
| `Sample capped; counts above are complete for the window.` | 样本已截断；上述计数对该时间窗仍然是完整的。 | §5 P-23 `Sample capped`=样本已截断；`:95` 的 `data.truncated` 分支；后半句保留原对照（截断的是样本，不是计数） | `apps/web/src/components/dashboard/operations/RejectedEventsPanel.tsx:95` |
| `waiting` | 等待中 | `:55` 的 `created_at` 不可解析兜底；`formatWaitingFor` 的 `now` 有默认值、`t2: Translator = t2En`（D1） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:55` |
| `waiting <1m` | 等待 <1 分钟 | `:57`；`<1m` 展开成「<1 分钟」（§6.10），`<` 原样 | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:57` |
| `waiting {minutes}m` | 等待 {minutes} 分钟 | `:58`；去单位后缀（同上） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:58` |
| `waiting {hours}h` | 等待 {hours} 小时 | `:59`；同上 | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:59` |
| `waiting {days}d` | 等待 {days} 天 | `:60`；同上 | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:60` |
| `Actions awaiting approval` | 待审批动作 | `:86` 的 `h2`；approval=审批（`zhFull.ts` 的 `Agent approvals`=智能体审批 先例） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:86` |
| `Containment the agent has proposed and paused on.` | 智能体已提出并暂停等待确认的遏制动作。 | `:89`；containment=遏制（§5 P-23，复用 `Contained`=已遏制）；proposed and paused on=已提出并暂停等待确认 | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:89` |
| `{count} pending` | {count} 条待审批 | `:94` 的徽标；pending=待审批（与标题「待审批动作」同根） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:94` |
| `Approval queue unavailable` | 审批队列不可用 | §1.4 不可用模板；`:103`；approval queue=审批队列（`zhFull.ts` 的 `analyst approve`=分析师审批队列） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:103` |
| `Pending containment actions cannot be listed. Check /responder/approvals directly.` | 无法列出待审批的遏制动作。请直接查看 /responder/approvals。 | `:105`；遏制见第 92 条；`/responder/approvals` 是路由原样（§6.6） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:105` |
| `Nothing waiting on a human` | 无人在等待处理的事项 | §3.5 首轮表逐字一致；`:115` | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:115` |
| `No response action is currently paused for approval.` | 当前没有因等待审批而暂停的响应动作。 | §1.4 空态说明；response action=响应动作；paused for approval=因等待审批而暂停 | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:116` |
| `Review all {count} in the approvals queue` | 在审批队列中查看全部 {count} 条 | `:158`；review=查看（§3.6）；`{count}` 取 `data.total`（`:159`） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:158` |
| `Open the approvals queue` | 打开审批队列 | `:161`；open=打开（§3.4d `Open full ledger →`=打开完整台账） | `apps/web/src/components/dashboard/operations/ResponseActionsPanel.tsx:161` |

#### 3.5b 批次 B5c：仪表盘顶层面板（115 条，2026-12-31）

本批整文件接线 `components/dashboard/` 下六个顶层组件：`DashboardWelcome.tsx`（11 条）、`EfficiencyReport.tsx`（10 条）、`FunnelKpiBar.tsx`（17 处接线／16 条去重）、`PipelineHealth.tsx`（19 条）、`LiveFeedPanel.tsx`（17 条）、`SOCMetricsDashboard.tsx`（43 处接线／42 条去重），按去重归属合计登记 **115** 条（11 + 10 + 16 + 19 + 17 + 42）。`DashboardView.tsx` 不在本批（顺延 B5d），它的字面量既不计入登记、也不计入未覆盖。

事实链（`b5c_verify.py` 的逐 `t2` 调用点口径 + `b5c_post_landing.py` 落库后复核）：实测 wired **131 处** = **127 个去重键**（本批新增 **115** + 复用已登记 **12**）+ **4 处跨文件重复接线**（见下一段）。复用的 12 个键是 `Calls`=调用次数、`Model`=模型、`Refresh`=刷新、`Runs`=运行次数、`Errors`=错误、`OCSF mapping`=OCSF 映射、`Live`=在线、`Loading…`=加载中…、`open`=未结、`MTTD`（透传，见 D6）、`not measured`=未实测、`Connect a source`=连接数据源（§3.5 首轮表）。`UNCOVERED = 0`、`STALE-TSV = 0`、`PLACEHOLDER-BAD = 0`（六文件全部）；落库后 `b5c_post_landing.py` 复核 115 行在 enFull/zhFull 双侧齐全、译文漂移 0。

**Multi-file 口径注**：131 处接线 = **127 个去重键 + 4 处跨文件复用**。四个键各在两个文件里出现一次——`Last {period}`（`FunnelKpiBar.tsx:221`/`:239`/`:263` 与 `EfficiencyReport.tsx:140`）、`decided verdicts`（`FunnelKpiBar.tsx:290` 与 `SOCMetricsDashboard.tsx:383`）、`not measured`（`FunnelKpiBar.tsx:147` 与 `SOCMetricsDashboard.tsx:532`）、`Live`（`PipelineHealth.tsx:248` 与 `LiveFeedPanel.tsx` 的药丸）。本段表格按**键**一行一条（115 行），不因跨文件复用而重复登记。

§3.5 标题计数沿用 §3.4 起的「批次累计新增」记账法：26 + 99 + 115 = **240**。115 条全新；12 个复用键与 51 处豁免不计入。该口径按批次计数、不与首轮表的预留行去重；首轮表标题（26）与表内 29 行数据行之间的 3 行差额在本单之前就存在，本单未改动首轮表，也未改动它的 26 这个计数。

口径要点（与下文各行一一对应）：

- **§3.5 首轮表 16 行的来源列已按 B5c 接线后行号刷新**（六个顶层组件的接线使行号位移）：`Operations Funnel` :209→:215、`Live tenant pipeline…` :212→:218、`Events of Interest` :262→:268、`Correlation Instances` :268→:274、`Signal / Noise` :280→:286、`Analyst Queue` :295→:301（`FunnelKpiBar.tsx`）、`Alert yield` :146→:148（`EfficiencyReport.tsx`）、`Pipeline Health` :233→:239、`Ingest → normalize…` :236→:242（`PipelineHealth.tsx`）、`SOC Performance Metrics` :314→:319、`Escalation Rate` :367→:371、`False Positive Rate` :376→:380、`LLM Calls` :518→:526（`SOCMetricsDashboard.tsx`）、`Welcome to AiSOC` :83→:85、`Open the sample case →` :69→:71、`Connect a source` :59→:61（`DashboardWelcome.tsx`）；逐条用「该行必须含该字面量」复核，mismatch=0。2 行（`Severity Breakdown`、`Top MITRE ATT&CK Tactics`，`DashboardView.tsx`）已由 B5d 接线（`:884`/`:916`），自本单起纳入机检（`b5d_refcheck.py`），不再挂「暂不可机检」。
- **沿用注（12 个复用键，不另立词条）**：`Calls`=调用次数（`SOCMetricsDashboard.tsx:555`）、`Model`=模型（`:553`）、`Refresh`=刷新（`:324`）、`Runs`=运行次数（`:525`/`:554`）、`Errors`=错误（`PipelineHealth.tsx:164`）、`OCSF mapping`=OCSF 映射（`:147`）、`Live`=在线（`PipelineHealth.tsx:248` + `LiveFeedPanel` 由 `statusToLabel` 返回的 ``Live`` 药丸）、`Loading…`=加载中…（`PipelineHealth.tsx:253`）、`open`=未结（`FunnelKpiBar.tsx:305`）、`MTTD`（透传，见 D6）、`not measured`=未实测（`FunnelKpiBar.tsx:147` + `SOCMetricsDashboard.tsx:532`）、`Connect a source`=连接数据源（`DashboardWelcome.tsx:61`，§3.5 首轮表逐字一致）。`Refresh` 与 `Loading…` 同时也登记在 §3.6，本段只声明复用、不重复登记。
- **表外词先补表（D7）**：115 条里只有 `gate decisions`=闸门判定、`Confidence Bin`=置信度区间 两个词在 `zhFull.ts` 与 §3 查不到逐字先例，先在 §5 P-24 定版再落 TSV 与接线。其余 113 条全部由既有定版承接（§5 P-23 的 `spend`=花费、`telemetry`=遥测、`closure`=结案、`Token` 词族，§5 P-24 的 `runbook`=运行手册 与 `Prompt/Completion Tokens`），本批未新增 §5 条目。
- **D1 模块级映射保持英文、渲染点翻译**：`PipelineHealth.tsx:28-42` 的 `STAGE_LABELS`／`STAGE_DESCRIPTIONS` 仍是英文 `Record<…, string>`，翻译发生在调用点 `t2(STAGE_LABELS[stage.stage])`（`:139`/`:147`/`:187`/`:192`/`:208`/`:211`）——交给 `t2` 的是映射**值**（英文字面量），不是变量名。验证器为此新增「按 key 展开同文件字面量映射」的解析（B5a 的解析器跟不到 `NAME[...]`，会把这两张表算成零接线）。
- **D2 被测试钉住英文的导出函数，在渲染点翻译**：`LiveFeedPanel.tsx:174` 的 `statusToLabel` 被 `LiveFeedPanel.test.tsx` 断言英文字面量，故它保持返回 `Demo`/`Reconnecting…`/`Connected`/`Connecting…`/`Offline`，六个标签在 `:310` 的 `t2(pill.label)` 统一翻译。同一处的 `WebSocket: {status}` 取「WebSocket 状态：{status}」——半角冒号改全角并补「状态」，`{status}` 是 `RealtimeStatus` 原值（§6.4）。
- **D3 量词与标点（两处纯格式串）**：`{technique}: {count} alerts` 定为 `{technique}：{count} 条告警`（`:257`），`over {count} {label} in {window}` 定为「{window} 内基于 {count} 条{label}」（`:204`）——前者冒号全角、后者补量词，中文才成句。反方向的收敛是**注脚单位不加量词**：`events`/`groups`/`alerts`/`decided verdicts`/`acknowledged alerts`/`open`（`FunnelKpiBar.tsx:271-305`）数字都在上一行，注脚里再写「条」会悬空。因此 `check_i18n_full.py` 的 [7] 没有新增豁免：`ALLOW_NON_CJK_KEYS` 仍是 0 条、`ALLOW_NON_CJK_VALUES` 仍是既有的 1 条（句末句号）。
- **D4 helper 取 translator 作必填参数**：`FunnelKpiBar.tsx:99` 的 `formatDelta`、`LiveFeedPanel.tsx:152` 的 `relativeTime` 与 `:193` 的 `eventFromMessage` 都把 `t2` 作为必填形参传入（不是可选默认值，也不是在非组件函数里调 hook），因此没有条件 hook、也没有「组件外调 `useT2`」的隐患；单测不带 locale provider 时仍走英文原句。
- **D5 同屏异词收敛（只改中文）**：①`alerts` 注脚取「告警」不加量词，与已登记 `Alerts`=告警 同词（§5 P-24）；②`decided verdicts` 取「已研判结论」，按 §5 P-02 `Verdict`=研判结论 与 §2 的「已研判」，不写「已判定结论」；③`Backlog`=积压、`n/a`=不适用 复用既有键，未另立新词；④`hrs`=小时——单位归并进中文（§6.10），值在上一行。
- **D6 禁区与透传**：`MTTD` 随 `TILE_LABELS` 整表交给 `:242` 的 `t2(l)`，词表里没有对应条目，`t2` 回落原串——即接线前的渲染结果（§1.2.1 三个缩写保留原文），**这不是泄漏**，验证器把它记在 `PASS_THROUGH` 而不是 `EXEMPT`。原样保留的还有 `p95`（`PipelineHealth.tsx:158`）、列头 `N`（`SOCMetricsDashboard.tsx:627`）、`Avg $/Run`（`:528`）、`·`/`→`/`%`/`/`/`<`（§6.10），ATT&CK 战术名与技术名、厂商名、演示模型名、`AiSOC`（§6.2/§6.8/§6.9），以及字段值 `{status}`/`{error}`/`{technique}`/`{id}`（§6.4/§6.11）。
- **豁免要点（51 处，与接线回报逐条对齐）**：`SOCMetricsDashboard.tsx` 30 处——缩写 3（`MTTD`/`MTTR`/`MTTC` 的 KPI 标签）、符号 1（`Avg $/Run`）、列头 1（`N`）、ATT&CK 战术名 9、技术名 12、演示模型名 4（含 `totals.model` 的 `all`）；`LiveFeedPanel.tsx` 20 处——`Severity` 类型字面量 5、`DEMO_EVENTS` 的事件文本 7、厂商名 7、产品名 1（`AiSOC` 的 source 兜底）；`PipelineHealth.tsx` 1 处（`p95`）。豁免项**不计入 wired**，只在泄漏扫描里作为豁免出现。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Pick from {count} vendors. EDR + cloud + IAM gives the agent enough signal to start triaging.` | 从 {count} 家厂商中选择。EDR + 云 + IAM 可提供足够信号，让智能体开始研判。 | `:62` 的正文；`{count}` 取 `CONNECTOR_COUNT`（由连接器注册表生成、CI 校验，§6.4 数据不译）；`EDR`/`IAM` 保留原文（§1.2.1）；agent=智能体（§2）；triage=研判（`zhFull.ts` 的 `Explain, triage, and other AI features`=解读、研判…）；vendor=厂商 | `apps/web/src/components/dashboard/DashboardWelcome.tsx:62` |
| `Open the connector gallery →` | 打开连接器库 → | `:63` 的 CTA；open=打开（§3.6 动词面）；gallery 取「库」而不是「画廊」，与下条 `Open the playbook gallery →`=打开剧本库 → 同句式；`→` 原样（§6.10） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:63` |
| `Open the sample investigation` | 打开示例调查 | `:69` 的提示卡标题；sample=示例（`zhFull.ts` 的 `Sample data`=示例数据 先例）；investigation=调查（§3.4d `AI Investigation`=AI 调查） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:69` |
| `Sample data, not tenant data: an in-flight ransomware case seeded for this demo.` | 示例数据，不是租户数据：一个为本演示预置的进行中勒索案件。 | `:70`；sample data=示例数据、tenant=租户（`zhFull.ts` 的 `this tenant`=此租户）；seeded=预置（`zhFull.ts` 的 `Catalog seeded:`=已预置…）；in-flight=进行中；ransomware=勒索软件；冒号全角（§1.2.8） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:70` |
| `Open the sample case →` | 打开示例案件 → | §3.5 首轮表逐字一致（`:69`→接线后 `:71`）；open=打开（§3.6）；`→` 原样（§6.10） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:71` |
| `Browse playbooks` | 浏览剧本 | `:76` 的提示卡标题；官方 `nav.playbooks`=剧本；browse 取「浏览」（不写「逛」） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:76` |
| `Named runbooks for ransomware, BEC, account takeover, cloud takeover, and more.` | 勒索软件、BEC、账号接管、云账号接管等场景的具名运行手册。 | `:77`；§5 P-24 沿用注 `runbook`=运行手册（§5 P-11 定版）；named=具名（与 `runbook` 合成「具名运行手册」）；`BEC` 保留原文（行业固定缩写，§1.2.1）；account/cloud takeover=账号接管／云账号接管；句末全角句号 | `apps/web/src/components/dashboard/DashboardWelcome.tsx:77` |
| `Open the playbook gallery →` | 打开剧本库 → | `:78` 的 CTA；官方 `nav.playbooks`=剧本 + gallery=库（与 `Open the connector gallery →`=打开连接器库 → 同句式）；`→` 原样（§6.10） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:78` |
| `Welcome to AiSOC` | 欢迎使用 AiSOC | §3.5 首轮表逐字一致（产品名保留，§6.8）；`:85` 的 `aria-label` 与 `:92` 的横幅标题同键同译 | `apps/web/src/components/dashboard/DashboardWelcome.tsx:85` |
| `You're looking at a clean console. Here's how to make it useful.` | 您看到的是一个干净的控制台。以下说明如何让它发挥作用。 | `:95` 的字面量含撇号（enFull 用双引号包裹）；console=控制台；两句照原文断句（§1.2.9），「您」随官方语气（§1.2.5）；clean 取「干净」而不是「清洁」 | `apps/web/src/components/dashboard/DashboardWelcome.tsx:95` |
| `Dismiss welcome message` | 关闭欢迎信息 | `:101` 的 `aria-label`；此处按钮调用 `:45-55` 的 `dismiss()` 把整个横幅卸载，故取「关闭欢迎信息」。**与 §3.6 的 `Dismiss`=忽略 不同源**（那是提示条上的动词面），落库值未改，本单按偏差上报（`Dismiss` 的动词面与这个无障碍标签面不同源） | `apps/web/src/components/dashboard/DashboardWelcome.tsx:101` |
| `Efficiency Report` | 效率报告 | `:134` 的 `h2`；efficiency=效率（`zhFull.ts` 的 `Correlation efficiency`=关联效率 同族）；report=报告 | `apps/web/src/components/dashboard/EfficiencyReport.tsx:134` |
| `How well raw signal converts to actionable alerts` | 原始信号转化为可处置告警的效果 | `:137` 的分区说明；raw signal=原始信号；convert=转化；actionable=可处置（`zhFull.ts` 的 `{count} actionable`={count} 条待处理 是队列面，本句是修饰 alerts 的形容词面）；alert=告警 | `apps/web/src/components/dashboard/EfficiencyReport.tsx:137` |
| `Last {period}` | 最近 {period} | `:140` 与 `FunnelKpiBar.tsx:221`/`:239`/`:263` 同一键（跨文件复用）；`{period}` 是 `Period` 变量原值 `1h/24h/7d/30d`（§6.4 数据不译）；last 取「最近」，与 `zhFull.ts` 的 `Last sync`=最近同步 同词 | `apps/web/src/components/dashboard/EfficiencyReport.tsx:140` |
| `Efficiency metrics unavailable.` | 效率指标不可用。 | §1.4 不可用模板；`:144` 是错误态唯一一行，句末全角句号（§1.2.8）；metrics=指标 | `apps/web/src/components/dashboard/EfficiencyReport.tsx:144` |
| `Correlation efficiency` | 关联效率 | `:147` 的 `BarRow` 标签；correlation=关联（§3.5 首轮表 `Correlation Instances`=关联实例） | `apps/web/src/components/dashboard/EfficiencyReport.tsx:147` |
| `Alert yield` | 告警产出率 | §3.5 首轮表逐字一致（告警产出率）；§5 P-24 沿用注；`:148` 与 `:160` 的加载态同键 | `apps/web/src/components/dashboard/EfficiencyReport.tsx:148` |
| `ATT&CK techniques in scope` | ATT&CK 技术覆盖范围 | `:149`；`ATT&CK` 原样（§6.2）；technique=技术（§3.5 首轮表 `Thinnest tactics` 的 tactic=战术 同族）；in scope=覆盖范围；`:166-173` 的注释说明它不是「MITRE 覆盖率」 | `apps/web/src/components/dashboard/EfficiencyReport.tsx:149` |
| `Alerts produced per correlation instance` | 每个关联实例产出的告警数 | `:155` 的 `BarRow` 说明；produced=产出；per=每个…；量词「数」让「产出的告警数」成句（§1.2.3 不让词条碰数字） | `apps/web/src/components/dashboard/EfficiencyReport.tsx:155` |
| `Alerts produced per event of interest` | 每个关注事件产出的告警数 | `:161`；event of interest=关注事件（§3.5 首轮表 `Events of Interest`=关注事件）；同上不加量词于名词前 | `apps/web/src/components/dashboard/EfficiencyReport.tsx:161` |
| `Distinct technique IDs on your alerts or stored rules, over the ATT&CK Enterprise total` | 您的告警或已存规则中出现过的不同技术编号，相对于 ATT&CK Enterprise 总数 | `:180`；distinct technique IDs=不同技术编号（编号本身原样，§6.2）；stored rules=已存规则；`ATT&CK Enterprise` 原样（§6.2） | `apps/web/src/components/dashboard/EfficiencyReport.tsx:180` |
| `Operations Funnel` | 运营漏斗 | §3.5 首轮表逐字一致（运营漏斗，`:209`→接线后 `:215`）；`:257` 的成功态同键 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:215` |
| `Live tenant pipeline: events → correlations → alerts` | 实时租户管道：事件 → 关联 → 告警 | §3.5 首轮表逐字一致（`:212`→`:218`）；箭头 `→` 原样（§6.10）；tenant=租户 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:218` |
| `Events of Interest` | 关注事件 | §3.5 首轮表逐字一致（关注事件，`:262`→`:268`）；`TILE_LABELS` 表项，经 `:242` 的 `t2(l)` 渲染 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:175` |
| `Correlation Instances` | 关联实例 | §3.5 首轮表逐字一致（关联实例，`:268`→`:274`）；同上经 `t2(l)` 渲染 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:176` |
| `Alerts Generated` | 已生成告警 | `:177` 的 `TILE_LABELS` 表项（§3.5 首轮表没有这一行，只有 `Active Alerts`=活动告警）；generated 完成态取「已生成」，与 `Funnel metrics` 的进行时区分 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:177` |
| `Signal / Noise` | 信噪比 | §3.5 首轮表逐字一致（信噪比，斜杠不保留，`:280`→`:286`） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:178` |
| `Analyst Queue` | 分析员队列 | §3.5 首轮表逐字一致（分析员队列，`:295`→`:301`）；与官方 `nav.investigationQueue`=调查队列 是两个面 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:180` |
| `events` | 事件 | `:271` 的注脚单位；event=事件；**注脚不加量词**——数字在上一行，写成「条」会悬空（§5 P-24 对 `alerts` 的同口径） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:271` |
| `groups` | 组 | `:277` 的注脚单位；`groups` 数的是关联实例，取「组」；同上不加量词 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:277` |
| `alerts` | 告警 | `:283` 的注脚单位；**§5 P-24 定版**：取「告警」不加量词，与已登记 `Alerts`=告警 同词，也与同排 `events`=事件、`groups`=组 的写法一致 | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:283` |
| `decided verdicts` | 已研判结论 | `:290` 的注脚单位；**§5 P-24 定版**：取「已研判结论」（§5 P-02 `Verdict`=研判结论 + §2 的「已研判」），不写「已判定结论」；同一键也用于 `SOCMetricsDashboard.tsx:383`（跨文件复用） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:290` |
| `acknowledged alerts` | 已确认告警 | `:298` 的注脚单位；acknowledged=已确认；alerts=告警；同上不加量词（与 `open`=未结 同排） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:298` |
| `Funnel metrics unavailable` | 漏斗指标不可用 | §1.4 不可用模板；`:224` 的错误态标题；funnel metrics=漏斗指标；无句末标点（标题行，§1.2.8） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:224` |
| `no baseline` | 无基线 | `:105` 的 `formatDelta` 分支（`deltaPercent === null`）；baseline=基线；不写「无基准」以免与 `zhFull.ts` 的 `baseline` 计费义混同；`formatDelta` 的 `t2` 是必填参数（偏差 D4） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:105` |
| `not measured · no {unit}` | 未实测 · 无{unit} | `:147` 的未实测注脚；复用既有 `not measured`=未实测（`zhFull.ts`）+ 空格·空格 原样（§6.10）；`{unit}` 是本文件五个注脚之一（`events`/`groups`/`alerts`/`decided verdicts`/`acknowledged alerts`）；同一键的 `not measured` 也用于 `SOCMetricsDashboard.tsx:532` | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:147` |
| `SWR will keep retrying every 4s; refresh the page if it persists.` | SWR 会每 4 秒重试一次；如果持续失败，请刷新页面。 | `:227`；`SWR` 保留原文（§1.2.1 依赖名）；`4s` 展开成「每 4 秒」（§6.10 单位取中文）；分号全角（§1.2.8） | `apps/web/src/components/dashboard/FunnelKpiBar.tsx:227` |
| `Ingest` | 接入 | §3.5 首轮表 `Ingest → normalize → …` 逐字一致（接入）；`STAGE_LABELS` 表项（`:29`），由 `:139`/`:187`/`:208` 的 `t2(STAGE_LABELS[…])` 渲染（偏差 D1） | `apps/web/src/components/dashboard/PipelineHealth.tsx:29` |
| `Normalize` | 归一化 | §3.5 首轮表逐字一致（归一化）；同上经 `t2(STAGE_LABELS[…])` 渲染 | `apps/web/src/components/dashboard/PipelineHealth.tsx:30` |
| `Fuse` | 融合 | §3.5 首轮表逐字一致（融合）；同上 | `apps/web/src/components/dashboard/PipelineHealth.tsx:31` |
| `Correlate` | 关联 | §3.5 首轮表逐字一致（关联）；同上 | `apps/web/src/components/dashboard/PipelineHealth.tsx:32` |
| `Alert` | 告警 | `:33` 的阶段名（§3.5 首轮表 `Ingest → … → alert` 的末段=告警）；名词面，与 `Alert fusion`=告警融合 同根 | `apps/web/src/components/dashboard/PipelineHealth.tsx:33` |
| `Connector → raw events` | 连接器 → 原始事件 | `:37` 的 `STAGE_DESCRIPTIONS` 表项；connector=连接器；raw events=原始事件（§3.4d `Raw Event Data`=原始事件数据 同根）；`→` 原样（§6.10） | `apps/web/src/components/dashboard/PipelineHealth.tsx:37` |
| `Alert fusion` | 告警融合 | `:39`；fusion=融合（与 `Fuse`=融合 同根，名词面合成「告警融合」） | `apps/web/src/components/dashboard/PipelineHealth.tsx:39` |
| `Cross-source correlation` | 跨源关联 | `:40`；cross-source=跨源；correlation=关联 | `apps/web/src/components/dashboard/PipelineHealth.tsx:40` |
| `Final alert emission` | 最终告警产出 | `:41`；emission 取「产出」而不是「发射」（这是告警从管道出来，不是无线电）；final=最终 | `apps/web/src/components/dashboard/PipelineHealth.tsx:41` |
| `Not instrumented on this stage yet` | 此环节尚未接入监测 | `:89` 的 `title` 提示；instrumented=接入监测（不是「插桩」）；`:118-130` 的注释说明未接监测的格子不能读成 0 | `apps/web/src/components/dashboard/PipelineHealth.tsx:89` |
| `Backlog` | 积压 | `:152` 的 `dt` 标签；积压（复用既有 `Backlog`=积压，`zhFull.ts`）；`:154` 的未实测分支该格显示 `n/a` | `apps/web/src/components/dashboard/PipelineHealth.tsx:152` |
| `n/a` | 不适用 | `:90` 的 `NotMeasured` 药丸文本；取「不适用」而不是官方 `common.unknown`=未知——这里不是「不知道」，是「该环节本就不报这个字段」；`:85` 的注释写明「absence never reads as zero」 | `apps/web/src/components/dashboard/PipelineHealth.tsx:90` |
| `status unknown` | 状态未知 | `:209` 的 `aria-label`；status=状态；`:203` 的 `MissingStage` 分支（成功响应里缺该环节） | `apps/web/src/components/dashboard/PipelineHealth.tsx:209` |
| `status {status}` | 状态 {status} | `:143` 的 `aria-label`；`{status}` 是 `PipelineStage['status']` 的枚举原值 `green/yellow/red`（§6.4 数据不译，只译可读前缀） | `apps/web/src/components/dashboard/PipelineHealth.tsx:143` |
| `unavailable` | 不可用 | `:246` 的短状态词（错误时替代 `Live`）；§1.4 不可用模板的短形；与 `stage unavailable`=环节不可用 同词根 | `apps/web/src/components/dashboard/PipelineHealth.tsx:246` |
| `Pipeline Health` | 处理管道健康 | §3.5 首轮表逐字一致（处理管道健康，`:233`→`:239`） | `apps/web/src/components/dashboard/PipelineHealth.tsx:239` |
| `Ingest → normalize → fuse → correlate → alert` | 接入 → 归一化 → 融合 → 关联 → 告警 | §3.5 首轮表逐字一致（`:236`→`:242`）；五段与五个阶段名同词；箭头 `→` 原样（§6.10） | `apps/web/src/components/dashboard/PipelineHealth.tsx:242` |
| `stage unavailable` | 环节不可用 | `:264` 的三元错误分支；stage=环节（与 `Not instrumented on this stage yet`=此环节… 同词）；unavailable=不可用 | `apps/web/src/components/dashboard/PipelineHealth.tsx:264` |
| `not reported` | 未上报 | `:264` 的三元正常分支（成功响应但缺该环节）；report=上报；不写「未报告」以免与「未上报」两个词族并存 | `apps/web/src/components/dashboard/PipelineHealth.tsx:264` |
| `just now` | 刚刚 | `:158` 的 `relativeTime` 首分支（`diff < 1`）；取「刚刚」，与 `zhFull.ts` 的 `synced just now`=刚刚完成同步 同词 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:158` |
| `{count}s ago` | {count} 秒前 | `:159`；`s` 归并成「秒」（§6.10 单位取中文）；`{count}` 由调用处算好（§1.2.3） | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:159` |
| `{count}m ago` | {count} 分钟前 | `:161`；`m`→分钟，同上；不写成「{count} 分前」 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:161` |
| `{count}h ago` | {count} 小时前 | `:163`；`h`→小时 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:163` |
| `{count}d ago` | {count} 天前 | `:165`；`d`→天；四个时间档同构，`relativeTime` 的 `t2` 是必填参数（偏差 D4） | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:165` |
| `Security event received` | 收到安全事件 | `:212` 的兜底标题（实时消息既无 title 也无 description 时）；security event=安全事件 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:212` |
| `Demo` | 演示 | `:182` 的 `statusToLabel` 返回值，由 `:310` 的 `t2(pill.label)` 渲染（偏差 D2）；取「演示」，与 `demo`=演示 同词（§5 P-23 的 `demoFallback` 面） | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:182` |
| `Reconnecting…` | 正在重连… | `:186`；`…` 原样（§1.2.8）；恢复态（掉线后自动重试），`:17-19` 的注释定义五态 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:186` |
| `Connected` | 已连接 | `:188`；连接已建立但尚无事件；完成态「已连接」 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:188` |
| `Connecting…` | 正在连接… | `:189`；握手进行中；进行态「正在连接…」，与 `Loading…`=加载中… 同句式 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:189` |
| `Offline` | 离线 | `:190`；socket 断开且无内容可显示；「离线」 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:190` |
| `Showing seeded sample events, not tenant data` | 显示的是预置示例事件，不是租户数据 | `:306` 的 `title` 提示（仅 demo 药丸）；seeded sample events=预置示例事件（`zhFull.ts` 的 `Catalog seeded:`=已预置…）；tenant data=租户数据 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:306` |
| `WebSocket: {status}` | WebSocket 状态：{status} | `:307` 的 `title` 提示；**D2**：半角冒号改全角并补「状态」，读作「WebSocket 状态：open」；`{status}` 是 `RealtimeStatus` 原值（`connecting`/`open`/`closed`，§6.4 数据不译） | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:307` |
| `Live Feed` | 实时事件流 | `:293` 的 `h3`；取「实时事件流」而不是「实时源」（面板里流的是告警行）；与 `Live`=在线 是两个面 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:293` |
| `No alerts yet. Fused alerts stream in here as your connectors poll and detections fire.` | 尚无告警。当连接器轮询、检测触发时，融合后的告警会从这里实时流入。 | `:318` 的空态（socket 已开）；§1.4 空态「尚无…」；fused alerts=融合后的告警；connectors poll=连接器轮询；detections fire=检测触发 | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:318` |
| `Not receiving events. This panel streams fused alerts from the realtime service; check that it is running and reachable.` | 未收到事件。此面板从实时服务接收融合告警流；请检查该服务是否正在运行且可访问。 | `:319` 的空态（socket 不通）；realtime service=实时服务；`check that it is running and reachable` 取「是否正在运行且可访问」，保留可执行的排障动作；分号全角（§1.2.8） | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:319` |
| `Open alert {id}` | 打开告警 {id} | `:346` 的行链接 `title`；open=打开（§3.6）；`{id}` 是告警 id 原值（§6.4/§6.11） | `apps/web/src/components/dashboard/LiveFeedPanel.tsx:346` |
| `SOC Performance Metrics` | SOC 绩效指标 | §3.5 首轮表逐字一致（`:314`→`:319`）；`SOC` 保留原文（§1.2.1） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:319` |
| `SOC metrics unavailable:` | SOC 指标不可用： | `:330` 的错误块前缀；metrics=指标（与 `SOC Performance Metrics`=SOC 绩效指标 是两个词：绩效面／数据面）；冒号全角（§1.2.8），与下条拼成一句 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:330` |
| `{error}. No figures are shown below; they will populate once the API recovers.` | {error}。下方不显示任何数字；接口恢复后会自动填充。 | `:331` 的后半句；`{error}` 是 `error.message` 原值（§6.4/§6.11，不译）；figures=数字；分号全角（§1.2.8）；「接口恢复后」= once the API recovers | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:331` |
| `No SOC performance data yet` | 尚无 SOC 绩效数据 | `:337` 的 `EmptyState.title`；§1.4 空态「尚无…」 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:337` |
| `MTTD, MTTR, escalation and false-positive rates are computed from closed cases. They appear once the first investigations complete.` | MTTD、MTTR、升级率与误报率由已结案件计算得出，将在首批调查完成后出现。 | `:338` 的空态说明；`MTTD`/`MTTR` 原样（§1.2.1）；escalation=升级（§3.5 首轮表 `Escalation Rate`=升级率）；closed cases=已结案件（§5 P-23 `closure`=结案 同族）；investigations=调查 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:338` |
| `Escalation Rate` | 升级率 | §3.5 首轮表逐字一致（`:367`→`:371`） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:371` |
| `gate decisions` | 闸门判定 | **§5 P-24 定版**（闸门判定）；`:374` 作为 `denominatorLabel` 喂给 `:192` 的 `not measured · no {label}…` 与 `:204` 的 `over {count} {label}…`；与既有 `Gate`=门槛 分根（那是阈值） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:374` |
| `False Positive Rate` | 误报率 | §3.5 首轮表逐字一致（`:376`→`:380`）；与 §3.2 同一口径 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:380` |
| `Alert Volume ({period})` | 告警量（{period}） | `:389` 的 KPI 标签；alert volume=告警量；`{period}` 是周期原值（§6.4）；括号全角（§1.2.8）；本组四个 KPI 同构 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:389` |
| `Cases Opened ({period})` | 新开案件（{period}） | `:393`；opened 完成态取「新开」（与 `Closed`=已结 成对）；case=案件（官方 `nav.cases`=案件） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:393` |
| `Cases Closed ({period})` | 已结案件（{period}） | `:397`；closed=已结（§5 P-23 `closure`=结案 同族）；不与 `Resolved` 混用 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:397` |
| `Analyst Overrides ({period})` | 分析师改判（{period}） | `:402`；override=改判（`zhFull.ts` 的 `Failed to submit override`=无法提交改判）；analyst=分析师；`:405-410` 的注释说明这个数不是「有处置的告警数」 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:402` |
| `{count} AI disposition not overridden` | 另有 {count} 条 AI 处置结论未被改判 | `:416` 的单数分支（`ai_dispositions_7d === 1`）；AI 保留原文（§1.2.1）；disposition=处置结论（§5 P-02）；`not overridden` 取「未被改判」；「另有」承接同卡的改判数 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:416` |
| `{count} AI dispositions not overridden` | 另有 {count} 条 AI 处置结论未被改判 | 上条的复数键（§1.3 两键同译）；`:417` | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:417` |
| `Agent Confidence Calibration (30d)` | 智能体置信度校准（30 天） | `:428`；agent=智能体（§2）；confidence=置信度（`zhFull.ts` 的 `Confidence distribution`=置信度分布）；calibration=校准；`30d` 展开成「30 天」（§6.10） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:428` |
| `Predicted confidence vs. actual true-positive rate. Diagonal alignment indicates well-calibrated confidence.` | 预测置信度与实际真阳性率的对比。沿对角线分布表示置信度校准良好。 | `:431`；predicted=预测、actual=实际；true-positive=真阳性（§5 P-03）；`vs.` 在中文里读作「与实际…的对比」；diagonal alignment=沿对角线分布；well-calibrated=校准良好 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:431` |
| `ATT&CK Technique Heatmap` | ATT&CK 技术热力图 | `:439`；`ATT&CK` 原样（§6.2）；technique=技术；heatmap=热力图（`zhFull.ts` 已有「MITRE ATT&CK 热力图」先例） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:439` |
| `Investigation Cost Telemetry (30d)` | 调查成本遥测（30 天） | `:487`；investigation=调查；cost=成本、telemetry=遥测（§5 P-23）；`30d`=30 天（§6.10） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:487` |
| `Tokens · Latency · Spend per model, aggregated across runs` | 按模型统计的 Token 数 · 延迟 · 花费，跨所有运行汇总 | `:490`；Token 词族按 §5 P-23（LLM 计量义=Token 数）；latency=延迟（`zhFull.ts` 的 `Latency`=延迟）；spend=花费（§5 P-23，与 cost=成本 分工）；`·` 原样（§6.10）；aggregated across runs=跨所有运行汇总 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:490` |
| `Source of truth for TCO transparency. Per-run breakdowns are available on each investigation detail view.` | TCO 透明度的唯一数据来源。每次运行的明细可在各个调查详情视图中查看。 | `:494`；source of truth=唯一数据来源；`TCO` 保留原文（§1.2.1）；per-run breakdowns=每次运行的明细；investigation detail view=调查详情视图 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:494` |
| `Cost telemetry unavailable:` | 成本遥测不可用： | `:499` 的错误块前缀；cost telemetry=成本遥测（§5 P-23）；冒号全角（§1.2.8） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:499` |
| `{error}. No spend figures are shown until the API recovers.` | {error}。接口恢复前不显示任何花费数字。 | `:500`；`{error}` 原值（§6.11）；spend=花费（§5 P-23）；「接口恢复前不显示任何花费数字」 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:500` |
| `No investigation runs with cost telemetry in the last 30 days.` | 最近 30 天内没有带成本遥测的调查运行。 | `:508`；investigation run=调查运行（§5 P-23）；cost telemetry=成本遥测；`in the last 30 days`=最近 30 天内；句末全角句号 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:508` |
| `Total Spend` | 总花费 | `:515`；spend=花费（§5 P-23 `spend`=花费／`cost`=成本 分工）；total=总 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:515` |
| `LLM Calls` | LLM 调用次数 | §3.5 首轮表逐字一致（`:518`→`:526`）；`LLM` 保留原文（§1.2.1）；与既有 `Calls`=调用次数 是两个键（这里是「LLM 调用次数」整词） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:526` |
| `Avg Latency/Call` | 平均单次调用延迟 | `:535`；`Avg` 展开成「平均」、`/Call` 展开成「单次调用」（§6.10 斜杠在中文里不成句）；latency=延迟 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:535` |
| `Prompt Tokens` | 提示 Token 数 | **§5 P-24 沿用注**（提示 Token 数）；`:556` 的列头，输入侧；Token 词族按 §5 P-23（计量义保留 `Token` 原文并加量词「数」） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:556` |
| `Completion Tokens` | 补全 Token 数 | **§5 P-24 沿用注**（补全 Token 数）；`:557` 的列头，输出侧；与 `Prompt Tokens`=提示 Token 数 成对 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:557` |
| `Spend` | 花费 | `:558` 的列头；spend=花费（§5 P-23） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:558` |
| `Share` | 占比 | `:559` 的列头；share=占比（`zhFull.ts` 已有「占比」词根）；`:564` 的 `sharePct` 是相对最高花费的条形宽度，不是总占比——词条保持中性 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:559` |
| `Not enough labeled investigations to compute calibration yet.` | 已标注的调查数量不足以计算校准。 | `:613` 的校准空态；labeled=已标注（§5 P-23 `labelled`=已标注 的美式拼写，同一概念）；calibration=校准；句末全角句号 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:613` |
| `Confidence Bin` | 置信度区间 | **§5 P-24 定版**（置信度区间）；`:624` 的校准表首列；`bin` 取「区间」（`zhFull.ts` 的「{count} 条规则置信度处于 {range} 区间」先例），不取「分桶」（§5 P-23 `buckets`=分桶统计 是动作面） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:624` |
| `Predicted vs Actual TP Rate` | 预测 vs 实际真阳性率 | `:625` 的列头；`vs` 原样（§6.10 符号）；`TP`=真阳性（§5 P-03 的英文缩写保留，与 `Predicted`=预测、`Actual`=实际 同排） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:625` |
| `Actual` | 实际 | `:626` 的列头；取「实际」，与 `Predicted`=预测 成对（`zhFull.ts` 的 `Actual`=实际 同词） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:626` |
| `Predicted {lo}-{hi}%; actual TP rate {rate}%; {count} samples` | 预测 {lo}-{hi}%；实际真阳性率 {rate}%；{count} 个样本 | `:651` 的行 `title`；`{lo}`/`{hi}` 是 `toFixed(0)` 的整数（§1.2.3）；`%` 原样（§6.10）；samples=样本；`{count}` 是分桶样本数 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:651` |
| `No ATT&CK data available.` | 暂无 ATT&CK 数据。 | `:238` 的热力图空态；`ATT&CK` 原样（§6.2）；句末全角句号 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:238` |
| `{technique}: {count} alerts` | {technique}：{count} 条告警 | `:257` 的热力格 `title`；**D3**：冒号全角 + 量词「条」（「T1059 …：42 条告警」）；`{technique}` 是 API 值原样（如 `T1059 Command & Scripting`，§6.9） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:257` |
| `not measured · no closures in {window}` | 未实测 · {window} 内没有结案 | `:138` 的 `MeanHoursCard` 未实测提示；closure=结案（§5 P-23）；`·` 原样（§6.10）；`{window}` 是 `period` 或字面量 `30d`（MTTR 固定 30 天，`:360`） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:138` |
| `mean of {count} over {window}` | {window} 内 {count} 个样本的均值 | `:151` 的均值提示；`{count}`=`sample_count`（`:149-151`）；mean=均值；「{window} 内 {count} 个样本的均值」把 `of`/`over` 两个介词都落成中文语序 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:151` |
| `not measured · no {label} in {window}` | 未实测 · {window} 内没有{label} | `:192` 的 `RateCard` 未实测提示；`{label}` 是 `denominatorLabel`，本页传 `gate decisions`=闸门判定 与 `decided verdicts`=已研判结论（§5 P-24）；`·` 原样（§6.10） | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:192` |
| `over {count} {label} in {window}` | {window} 内基于 {count} 条{label} | `:204` 的比率提示；**D3**：加量词「条」（「24h 内基于 24 条闸门判定」）；`{count}`=`sample_count` | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:204` |
| `hrs` | 小时 | `:146` 的 `MeanHoursCard` 单位；`hrs` 归并成「小时」（§6.10 单位取中文），值 `hours.toFixed(1)` 在上一行 | `apps/web/src/components/dashboard/SOCMetricsDashboard.tsx:146` |

#### 3.5c 批次 B5d：仪表板主视图 DashboardView（43 条，2026-12-31）

本批接线 `components/dashboard/` 的最后一个顶层组件 `DashboardView.tsx`（单文件），登记 **42** 条。自此 `components/dashboard/` 下九个非测试组件全部接线完毕（§3.5 首轮表 + §3.5a + §3.5b + 本节）。

同批 amend 进来的 hotfix 另补 **1** 条：`Open||dashboard`=未结（`FunnelKpiBar.tsx:305`，B5c 面的 Analyst Queue 瓦片 `unit`；见本节末「B5d-hotfix」口径要点与 §5 P-25 第 7 条）。故本节 **43 条** = 42 条 DashboardView + 1 条 hotfix 补登；TSV 43 行 = 已落库的 `b5d_entries.tsv` 42 行 + `b5d_hotfix_entry.tsv` 1 行，下表 42 行按该顺序逐键生成；hotfix 补登的 1 条不在表内（登记见 §4.1、§5 P-25 第 7 条与本节末「B5d-hotfix」口径要点）。

事实链（`b5d_verify.py` 的 `t2`/`t` 逐调用点口径，落库前跑；落库后 `b5d_post_landing.py` 复核）：实测 wired **51** = 本批新增 **42** + 复用已登记 **9**（`Alerts`、`Retry`、`Critical`、`High`、`Medium`、`Low`、`Info`、`Last {period}`、`Alert Volume ({period})`）；`UNCOVERED = 0`、`STALE-TSV = 0`、`PLACEHOLDER-BAD = 0`；落库后 42 行在 enFull/zhFull 双侧齐全、译文漂移 0，条目数 2310 → **2352**（两文件同数）；hotfix 删 2 条裸键、增 1 条 ctx 键后为 **2351**（`check_i18n_full.py`：enFull 2351 / zhFull 2351、0 backlog）。hotfix 后用放宽「落库前断言」的同款脚本复算（`b5d_verify_postlanding.py`：只把 `already registered` 由 `SystemExit` 改为提示，其余判定不变）：`DashboardView.tsx` 的 `wired` 仍为 **51**、`new in tsv` 42、`already registered` 9（`Alerts`、`Retry`、`Critical`、`High`、`Medium`、`Low`、`Info`、`Last {period}`、`Alert Volume ({period})`）、`UNCOVERED = 0`、`STALE-TSV = 0`、`PLACEHOLDER-BAD = 0`——本单未改动 `DashboardView.tsx` 的任何一个调用点。泄漏扫描（`scan_en.py`，单文件口径）收工：`keys = 49`、`UNREGISTERED = 0`、`LEAKED = 9` = 8 处技术属性取值（`dataKey`、`layout`、`dropEffect`、`effectAllowed`：`:53`/`:56`/`:73`/`:95`/`:98`/`:100`/`:463`/`:491`）+ `MTTR`（`:803`，§1.2.1 豁免），均为既定豁免，不计入未本地化。

§3.5 标题计数沿用批次累计记账法：26 + 99 + 115 + 42 + 1（hotfix）= **283**。43 条全新（42 条 DashboardView + 1 条 hotfix 补登）；9 个复用键与 9 处泄漏豁免不计入。**条目总数与批次累计是两个账**：`2310 + 43 − 2（hotfix 删掉的裸键）= 2351`，与 `check_i18n_full.py` 的 enFull 2351 / zhFull 2351 逐字相符。

口径要点（与下文各行一一对应）：

- **`MTTR` 不包 `t2`（PM 裁决①）**：`:803` 的 `label="MTTR"` 保持英文。§1.2.1 把 MTTD/MTTR/MTTC 归为保留原文的缩写，无 CJK 值可落；同形先例是 B5c 的 `SOCMetricsDashboard.tsx` KPI 缩写标签。验证器把它登记在 `EXEMPT`（不是 `PASS_THROUGH`），泄漏扫描里它按豁免口径出现，不计入未本地化。
- **`describeConnectedSources` 的翻译器是必填形参（PM 裁决②）**：`:590` 的 helper 以 `t: (sentence, values) => string` 必填参数接收翻译器，唯一调用点 `:826` 传 `t2`；因此它的两条句子走 `t(...)` 而不是 `t2(...)`，`b5d_verify.py` 同时扫 `t2(`与 `t(`（只扫 `t2` 会把这两行当成 `STALE-TSV`）。`ConnectedSourceCount.test.tsx` 不直接调用该函数，仍按英文原句断言，本单无测试改动。
- **`No alerts in the last {period}`（`:839`）与 `No alerts in the last {window}`（`:876`）两键分立（PM 裁决③）**：前者的 `{period}` 是短标签 `periodLabel`（宏观面的严重级别条），后者的 `{window}` 是 `TIME_WINDOW_LONG_LABEL[timeWindow]` 去掉 `Last ` 前缀的长标签（卷尾环图的空态），两种数据形态不能合成一键。`{window}` 的命名沿用 §5 P-24 的 `not measured · no {window}`（`SOCMetricsDashboard` 先例）。两行都落在从 `:839`/`:876` 开始的 `t2(` 调用上，由 `b5d_refcheck.py` 逐行断言。
- **TSV 第 18 行微调（`已关闭 → 已结`、`（7d）→（7 天）`）**：`{inProgress} in progress · {opened} opened / {closed} closed (7d)` 的中文由「进行中 {inProgress} · 开启 {opened} / 已关闭 {closed}（7d）」改为「进行中 {inProgress} · 开启 {opened} / 已结 {closed}（7 天）」，依据是 closed/closure 词族定版（§5 P-24 `Cases Closed`=已结案件、§5 P-25 ⑤ `closure`=结案）与 §6.10 单位归并先例（`Investigation Cost Telemetry (30d)`=调查成本遥测（30 天），§3.5b）；其余 41 行未动，计数算式保持闭合（TSV 42 行、enFull/zhFull 2310 → 2352）。
- **表外词只走 §5 P-25 六条**（第 7 条是 hotfix 补登的 `Open||dashboard`，不在本批 42 条内，见本节末 P-25）：`Security Operations Center`=安全运营中心、`SOC Performance`=SOC 绩效、`Mean time to resolve`=平均解决时长、`{count} opened`=开启 {count} 条、`closure`=结案、`Dashboard widget`=仪表板小部件。其余 36 条由既有定版承接（§3.5 首轮表与 §5 P-23/P-24）。
- **首轮表 5 行来源已刷新，两处「暂不可机检」已摘除**：`Active Alerts` :749→:770、`Open Cases` :766→:787、`Total Connectors` :792→:817、`Severity Breakdown` :859→:884、`Top MITRE ATT&CK Tactics` :891→:916，逐条用「该行必须含该字面量」复核，mismatch=0。§3.5b 里那条「2 行仍是裸 JSX 文本」已改成已接线口径。
- **测试改动 hunk 记录：0 处**（见下表后的「测试基线」段）。接线期红的 `DashboardReorder`（6）、`DashboardHonesty`（2）、`DashboardFirstPaint`（1）在接线单元已随 `DashboardView.tsx` 的可感知面修好，本单复跑全绿；`MitrePanelWording.test.tsx` 的 3 例是接线前的既有红线（详见下段）。
- **B5d-hotfix：撤回两条裸词条（ctx-only 回归，2026-12-31）**：B5d 落库时混进两条裸词条 `Open`（来源标 `RegulatoryClocksPanel.tsx:26`）与 `open`（来源标 `CaseWorkspace.tsx:930`，该行实为注释，真正的渲染点是 `:1196`），违反 ctx-only 设计（`lib/i18n/full/index.ts` 头注 Context disambiguation 一节：`Open` 恰是该节举的跨面例子，裸句子只为「跨面语义稳定」的键免挂 ctx），被 `t2.test.ts` 的负向用例（`never renders the context suffix`，`t2('zh', 'Open', undefined, 'cas')` 必须回落英文原文 `Open`）拦截——裸 `Open` 进了 `zhFull`，这个断言就返回「未结」。处置：删两条裸词条及 `enFull` 的身份镜像（`'Open': 'Open'`、`'open': 'open'`），`zhFull` 同步删除；调用点普查 3 处——`FunnelKpiBar.tsx:305`（a 类，B5c 面的计数注脚，改 `t2('Open', undefined, 'dashboard')`，走新增的 `Open||dashboard`，见 §4.1 与 §5 P-25 第 7 条）、`CaseWorkspace.tsx:1196`（b 类，告警状态枚举值，按 §6.4 字段值口径豁免、回退字面量 `open`）、`AnalystWorkload.tsx:85`（c 类，列头本就带 `case` ctx，未动）；`DashboardView.tsx:787` 的 `Open Cases`=未结案件 是整句键，不受影响。删完后 `enFull` 的 `'Open||dashboard': 'Open'` 与组件字面量互为镜像：任何未挂 ctx 的 `t2('Open')` 现在渲染英文原文，与 B5d 之前一致。

下表 42 行按 TSV 顺序逐键生成：来源列取接线后的 `t2`/`t` 调用点行号，`b5d_refcheck.py` 逐行断言该行含该键字面量；42 行 = TSV 42 行 = enFull/zhFull 本批新增 42 条，计数闭合。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Dashboard encountered an error. Please refresh.` | 仪表板发生错误，请刷新。 | `:115` 的错误边界标题；dashboard=仪表板（`zhFull.ts:295`）；§1.4 状态模板 + 建议句，`Please refresh.` 取祈使「请刷新」（§1.2.5）；句末全角句号（§1.2.8） | `apps/web/src/components/dashboard/DashboardView.tsx:115` |
| `{label} trend over the selected window` | {label} 在所选时间窗内的趋势 | `:272` 的图表 `ariaLabel`；trend=趋势；over the selected window=在所选时间窗内（`Time window`=时间窗）；`{label}` 由调用处传入已译指标名，`over` 落在「内」 | `apps/web/src/components/dashboard/DashboardView.tsx:272` |
| `Could not load this panel` | 无法加载此面板 | `:346` 的 `PanelUnavailable` 默认标题；§1.4「无法X」；panel=面板（`zhFull.ts` 的 `Panel` 词根） | `apps/web/src/components/dashboard/DashboardView.tsx:346` |
| `The metrics API did not respond. Nothing is rendered here rather than a placeholder number.` | 指标 API 没有响应。这里不渲染任何内容，而不是显示一个占位数字。 | `:347` 的默认说明；§6.11 `API` 保留原文；metrics=指标、respond=响应；`rather than a placeholder number` 取「而不是显示一个占位数字」——`:345-349` 的注释说明空白是有意的（0 会被读成实测值） | `apps/web/src/components/dashboard/DashboardView.tsx:347` |
| `Not loaded yet` | 尚未加载 | `:357` 的 `pending` 分支标题；§1.2 完成态取「尚未」；与「加载中…」分开（那是进行态） | `apps/web/src/components/dashboard/DashboardView.tsx:357` |
| `Waiting on the metrics API. This panel will say what it found once it answers.` | 正在等待指标 API。它返回后，此面板会说明发现了什么。 | `:358` 的 `pending` 分支说明；进行态「正在等待」（§1.4）、answers 取「返回」（HTTP 语义）、`what it found` 取「发现了什么」；两句按原句断（§1.2.9） | `apps/web/src/components/dashboard/DashboardView.tsx:358` |
| `Dashboard widget: {id}` | 仪表板小部件：{id} | `:476` 的容器 `aria-label`；**§5 P-25 ⑥** `Dashboard widget`=仪表板小部件；冒号全角（§1.2.8）；`{id}` 是 `WidgetId` 技术标识（`bottom-row` 等，§6.4/§6.11） | `apps/web/src/components/dashboard/DashboardView.tsx:476` |
| `Drag to reorder` | 拖动以重新排序 | `:482` 的 `aria-label` 与 `:483` 的 `title` 同键同译；drag=拖动；reorder=重新排序；与 `Drag to reorder` 在两个可感知面上一致 | `apps/web/src/components/dashboard/DashboardView.tsx:482` |
| `no source has produced an alert yet` | 尚无数据源产生告警 | `describeConnectedSources` 的第一分支（`:596`），经必填形参 `t` 翻译（PM 裁决②）；原句小写起，中文不补主语；source=数据源 | `apps/web/src/components/dashboard/DashboardView.tsx:596` |
| `{names} +{count} more` | {names}，另有 {count} 个 | `:598` 的第二分支；`+{count} more` 取「，另有 {count} 个」——`+` 在中文里不成词，改成「另有」并把量词放在 `{count}` 后；`{names}` 是数据源名原值（§6.8） | `apps/web/src/components/dashboard/DashboardView.tsx:598` |
| `Security Operations Center` | 安全运营中心 | `:749` 的页面主标题 `h2`；**§5 P-25 ①** 定版；「运营」与官方 `nav.socOperations`=「SOC 运营」同词 | `apps/web/src/components/dashboard/DashboardView.tsx:749` |
| `Entity-risk alerting, confidence-scored triage, and {count} connected sources` | 实体风险告警、置信度评分研判，以及 {count} 个已连接数据源 | `:751` 的副标题；entity risk=实体风险（§5 P-20）、triage=研判（§2）、confidence-scored=置信度评分；`{count}` 是已连接数据源数（`:752` 传 `activeSourceCount` 或 `—`） | `apps/web/src/components/dashboard/DashboardView.tsx:751` |
| `Active Alerts` | 活动告警 | `:770` 的卡标签；§3.5 首轮表逐字一致（活动告警，官方 `mssp.cardActive`=「{count} 条活动」） | `apps/web/src/components/dashboard/DashboardView.tsx:770` |
| `{count} in last {period}` | 最近 {period} 内 {count} 条 | `:772` 的卡副标题；`{count}`=`alerts.total`、`{period}`=`periodLabel`（`1h/24h/7d/30d`，§6.4）；last 取「最近」；量词「条」在 `{count}` 后才成句 | `apps/web/src/components/dashboard/DashboardView.tsx:772` |
| `Critical Active` | 严重未结 | `:780` 的卡标签；与 §3.5a 的 `Critical open`=严重未结 同族，`Active` 在未结义上取「未结」；severity=severity 官方枚举取「严重」 | `apps/web/src/components/dashboard/DashboardView.tsx:780` |
| `{count} resolved` | 已解决 {count} 条 | `:782` 的卡副标题；resolved=已解决（`zhFull.ts:1572` 的 `Resolved`=已解决）；量词「条」在计数后才成句 | `apps/web/src/components/dashboard/DashboardView.tsx:782` |
| `Open Cases` | 未结案件 | `:787` 的卡标签；§3.5 首轮表逐字一致（未结案件，官方 `msspColumn.openCases`） | `apps/web/src/components/dashboard/DashboardView.tsx:787` |
| `{inProgress} in progress · {opened} opened / {closed} closed (7d)` | 进行中 {inProgress} · 开启 {opened} / 已结 {closed}（7 天） | `:789` 的卡副标题；**本单微调**——「已关闭」改「已结」（§5 P-24 `Cases Closed`=已结案件、§5 P-25 ⑤ `closure`=结案）、`(7d)` 改「（7 天）」（§6.10 单位归并，先例 `Investigation Cost Telemetry (30d)`=调查成本遥测（30 天））；`·` 原样（§6.10） | `apps/web/src/components/dashboard/DashboardView.tsx:789` |
| `not measured · no cases closed` | 未实测 · 没有案件结案 | `:811` 的 MTTR 未实测分支；not measured=未实测（`zhFull.ts`）、`·` 原样；`no cases closed` 取「没有案件结案」（§5 P-25 ⑤ 的 closure=结案 词族） | `apps/web/src/components/dashboard/DashboardView.tsx:811` |
| `Mean time to resolve` | 平均解决时长 | `:812` 的 MTTR 卡副标题；**§5 P-25 ③** 定版；MTTR 缩写本身按 §1.2.1 保留（`:803` 的 `label="MTTR"` 不上线） | `apps/web/src/components/dashboard/DashboardView.tsx:812` |
| `Total Connectors` | 连接器总数 | `:817` 的卡标签；§3.5 首轮表逐字一致（连接器总数）；`:818` 的值来自 `connectorsApi.list()`，与 `Connected Sources`=已连接数据源 分两个口径 | `apps/web/src/components/dashboard/DashboardView.tsx:817` |
| `Severity distribution ({period})` | 严重级别分布（{period}） | `:835` 的严重级别条标题；severity=严重级别（官方 `alerts.severity`）、distribution=分布；`{period}`=`periodLabel`；括号用全角（§6.10） | `apps/web/src/components/dashboard/DashboardView.tsx:835` |
| `Alert severity distribution` | 告警严重级别分布 | `:838` 的 `ariaLabel`；与 `:835` 同义但独立成键（短标签 vs 长标签，可感知面不需要 `{period}`） | `apps/web/src/components/dashboard/DashboardView.tsx:838` |
| `No alerts in the last {period}` | 最近 {period} 内没有告警 | `:839` 的 `emptyMessage`；`{period}` 是短标签 `periodLabel`（PM 裁决③）；与 `:876` 的 `{window}` 长标签两键分立 | `apps/web/src/components/dashboard/DashboardView.tsx:839` |
| `No alerts in the last {window}` | 最近 {window} 内没有告警 | `:876` 的 `emptyTitle`；`{window}` 是 `TIME_WINDOW_LONG_LABEL[timeWindow]` 去掉前缀 `Last ` 的长窗标签（如「24 小时」），与上一行两键分立（PM 裁决③）；`{window}` 命名沿用 §5 P-24 的 `not measured · no {window}` | `apps/web/src/components/dashboard/DashboardView.tsx:876` |
| `No dashboard metrics yet` | 尚无仪表板指标 | `:855` 的 `emptyTitle`；§1.2 取「尚无…」；dashboard=仪表板 | `apps/web/src/components/dashboard/DashboardView.tsx:855` |
| `Connect a data source to start populating alert, case and MTTR counters.` | 连接数据源后，告警、案件与 MTTR 计数就会开始填充。 | `:856` 的 `emptyDescription`；§3.5 首轮表 `Connect a source`=连接数据源 同族；`MTTR` 保留（§1.2.1）；case=案件（§2） | `apps/web/src/components/dashboard/DashboardView.tsx:856` |
| `The volume curve plots alert counts once alerts start arriving.` | 告警开始到达后，曲线就会绘制告警计数。 | `:879` 的 `emptyDescription`；curve 取「曲线」、plot 取「绘制」；once=…后；与 `:870` 的 `RechartsArea` 数据源一致 | `apps/web/src/components/dashboard/DashboardView.tsx:879` |
| `Severity Breakdown` | 严重级别分布 | `:884` 的饼图标题；§3.5 首轮表逐字一致（严重级别分布）；breakdown=分布（与 `Severity distribution` 同译，不写「明细」） | `apps/web/src/components/dashboard/DashboardView.tsx:884` |
| `No severity data` | 尚无严重级别数据 | `:905` 的 `emptyTitle`；§1.2 取「尚无…数据」 | `apps/web/src/components/dashboard/DashboardView.tsx:905` |
| `Severity counts appear once the API returns alert metrics.` | API 返回告警指标后，严重级别计数才会出现。 | `:906` 的 `emptyDescription`；§6.11 `API` 保留；counts=计数；句末全角句号 | `apps/web/src/components/dashboard/DashboardView.tsx:906` |
| `Top MITRE ATT&CK Tactics` | MITRE ATT&CK 主要战术 | `:916` 的柱状图标题；§3.5 首轮表逐字一致（MITRE ATT&CK 主要战术）；`ATT&CK` 原样（§6.2） | `apps/web/src/components/dashboard/DashboardView.tsx:916` |
| `No tactic coverage yet` | 尚无战术覆盖 | `:932` 的 `emptyTitle`；tactic=战术（§3.5 首轮表 `Thinnest tactics`）；coverage=覆盖 | `apps/web/src/components/dashboard/DashboardView.tsx:932` |
| `Ranks ATT&CK tactics by alert count. Alerts tagged only with technique IDs are counted under MITRE coverage in SOC Performance instead.` | 按告警数量对 ATT&CK 战术排序。仅带技术 ID 标记的告警，将改在 SOC 绩效下的 MITRE 覆盖中计数。 | `:933` 的 `emptyDescription`；`:924-931` 的注释说明为何这里数战术而技术另计；technique=技术、`MITRE coverage`=MITRE 覆盖；`SOC Performance`=SOC 绩效（§5 P-25 ②） | `apps/web/src/components/dashboard/DashboardView.tsx:933` |
| `Connected Sources` | 已连接数据源 | `:938` 的区块标题；source=数据源，与 `Connectors`=连接器 分层（数据源是产出告警的那一侧） | `apps/web/src/components/dashboard/DashboardView.tsx:938` |
| `No sources connected` | 尚无已连接的数据源 | `:944` 的 `emptyTitle`；§1.2 取「尚无…」；与 `No sources connected` 的可感知面只有这一处 | `apps/web/src/components/dashboard/DashboardView.tsx:944` |
| `Connect a data source and its event volume appears here.` | 连接数据源后，其事件量就会显示在这里。 | `:945` 的 `emptyDescription`；event volume=事件量（§3.5a 的 `{count} events`=事件 同族） | `apps/web/src/components/dashboard/DashboardView.tsx:945` |
| `Go to connectors` | 前往连接器 | `:951` 的 CTA；go to=前往（§3.6 动词面）；connectors=连接器 | `apps/web/src/components/dashboard/DashboardView.tsx:951` |
| `SOC Performance` | SOC 绩效 | `:989` 的区块 `h2`；**§5 P-25 ②** 定版；`SOC Performance Metrics`=SOC 绩效指标（`zhFull.ts:2519`）的短形 | `apps/web/src/components/dashboard/DashboardView.tsx:989` |
| `Outcome metrics, agent calibration, and technique coverage. Auto-computed every 30s.` | 结果指标、智能体校准与技术覆盖。每 30 秒自动计算一次。 | `:991` 的说明句；outcome metrics=结果指标、calibration=校准（`zhFull.ts` 的 `Calibration`）、agent=智能体（§2）；`30s` 归并成「每 30 秒」（§6.10）；两句断句照原文（§1.2.9） | `apps/web/src/components/dashboard/DashboardView.tsx:991` |
| `Dashboard metrics unavailable` | 仪表板指标不可用 | `:1005` 的错误态标题；§1.4「不可用」模板；与 `Could not load this panel` 分层（那是单面板失败） | `apps/web/src/components/dashboard/DashboardView.tsx:1005` |
| `Panels below are blank rather than showing placeholder figures. Retrying every 4s.` | 下方面板为空白，而不是显示占位数字。每 4 秒重试一次。 | `:1010` 的错误态说明；blank 取「空白」、`placeholder figures` 取「占位数字」（与 `:347` 同词）；`4s` 归并成「每 4 秒」（§6.10） | `apps/web/src/components/dashboard/DashboardView.tsx:1010` |

测试基线（本单复跑，`pnpm` 入口下 `vitest` 不在根依赖里，实际命令是 `apps/web/node_modules/.bin/vitest run src/components/dashboard`）：111 例里 108 绿、3 红，3 红全部在 `MitrePanelWording.test.tsx`（`:54` 的 `emptyTitle="…tactic"`、`:78` 与 `:97` 的 `label="ATT&CK techniques in scope"`）——这三条断言对的是接线前的纯 JSX 文本形态（`emptyTitle="…"`/`label="…"`），接线后它们变成 `emptyTitle={t2('…')}`/`label={t2('…')}`，加上源码是 CRLF（`:77` 的 `indexOf(… + ‘\n’)` 在 CRLF 下永远不命中）。交接基线 `b5d_test_raw.txt`/`b5d_test_raw2.txt` 记的就是这 3 例、同三行，与本单复跑逐行一致；本单按「不动测试结构、不改查询方式」的红线未修它们，登记为遗留。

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

#### 3.1e 批次 B1d：settings 剩余面板（221 条，2026-12-31）

本批整文件接线 `SecurityLakePanel.tsx`、`ScaleReportPanel.tsx`、`RetroHuntSettings.tsx`、
`AutonomyScorecard.tsx`、`AutonomyPolicy.tsx`、`ArchiveIcebergPanel.tsx`、`SlackNotificationsPanel.tsx`、
`TeamsNotificationsPanel.tsx` 八个文件——B1c 之后 settings 目录的最后一批。

登记口径：本批不按行扫文本，而是按调用点用 TypeScript AST 重扫（`t2(` 与经参数传入的 `t(`），
得到 230 条字面量去重 key，另有 8 条只经变量传入的句子（`TIER_SOURCE_LABEL` 三条、
`validate()` 原因句五条），合计 238 条候选；其中 13 条 enFull 已有（`.`、`Actions`、
`Autonomy guardrails`、`Changing this needs settings:write.`、`Critical only`、`Failed`、
`Low and above`、`Medium and above`、`Not saved: {reason}`、`Off`、`Region`、`Saved.`、`Saving…`），
只补来源注释、不重复登记。剩下 225 条里 4 条按禁区不登记（见下条），**实际入库 221 条**，
§3.1 标题计数因此从 555 累加到 776。

（任务卡给的 205 条把两类渲染点漏在扫描外：`t2(<三元表达式>)` 的两条分支，以及
`postureSummary`／`formatRate`／`describeLastAttempt` 这种「句子写在辅助函数里、调用处才拿到 `t`」
的写法。按「每个渲染点都要有词条」补齐后为 225 条，逐条来源行号见下表，
经变量传入的几条来源指向字面量定义行而非渲染行。）

口径要点（与下文各行一一对应）：

- **`blast` 短形与全文分开**：`blast: {radius}`、`high-blast` 取「影响」，`Actions by blast radius`
  取「影响范围」（§5 P-17 定版）。
- **`Copilot` =「助手」、`Autopilot` 保留原文**：官方 `AI Copilot`=AI 助手（§2，且明写不写 Copilot）；
  `Autopilot` 是产品能力名，按 §1.2.1 保留，因此**不入库**（见下条）。
- **`earned autonomy` =「已获自主性」、`operator override` =「运营方覆盖」、`Auto-exec` =「自动执行」**：
  本批新定，与 §3.1 `Autonomy guardrails`=自主性护栏、`Operator allowlist`=运营方允许列表 同词根；
  `tenant override` 同族取「租户覆盖」。
- **4 条候选不登记**：`Autopilot` 与单位 `events/s`、`ms`、`USD`。它们在中英文里写法相同，
  组件不登记时 `t2` 直接回退到 key，渲染结果正是要显示的样子；反过来说，若登记进 `zhFull`，
  值里没有汉字，`check_i18n_full.py` 的 [7] 会按「未翻译」判失败，而该脚本本批不许改动。
- **`High and above`、`All severities`、`Detection rules`、`Discard`、`Try again`、`Retro-hunt sweeps`、
  `Your sweep budget`、`Recall on malicious`、`Abstained`** 已在 §3.1 首轮表定版，本批沿用中文并补来源。
- **`Agreement` =「一致率」（§5 P-14）、`sweep` =「扫描」（§5 P-15 狩猎侧）**，本批沿用。
- **`secret` =「密钥」**：沿用 §3.1d 的口径，与同屏 `access key`=「访问密钥」分开；
  `stored` 是「已保存」状态词。
- **`URL` 在标签位译「地址」**：`Slack webhook URL`／`Teams webhook URL` 整条只有产品名与 URL，
  中文无法成句且值里没有汉字（同上门禁问题），标签位取「webhook 地址」，正文句子里仍写 URL。
- **句子片段保留原有标点**：`, delivered up to {when}`、`). Both switches have to be on …`、
  `. Tenant overrides written here are stored in`、`— “{reason}”` 的起首标点属英文原句（英文在
  `<code>` 处断开，中文在同一处断开），中文照抄标点并补足最小成句成分。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Access key and secret (only outside AWS)` | 访问密钥与密钥（仅在 AWS 之外） | 直译兜底；secret 沿用 §3.1d 的「密钥」，access key 取「访问密钥」 | `apps/web/src/components/settings/SecurityLakePanel.tsx:204` |
| `Account (partition value)` | 账户（分区值） | partition value=分区值（Security Lake 自定义源的分区账户口径） | `apps/web/src/components/settings/SecurityLakePanel.tsx:178` |
| `, delivered up to {when}` | ，已投递至 {when} | 句子片段：前置逗号属英文原句（§3.1b 同例）；deliver=投递 | `apps/web/src/components/settings/SecurityLakePanel.tsx:151` |
| `, nothing delivered yet` | ，尚未投递任何内容 | 空态模板「尚未X」（§1.4） | `apps/web/src/components/settings/SecurityLakePanel.tsx:155` |
| `Deliver AiSOC findings to a Security Lake custom source as OCSF 1.3 Detection Findings in Parquet. Use the location, provider role and external ID Security Lake gave you when you registered the source.` | 将 AiSOC 检测结果以 Parquet 格式的 OCSF 1.3 Detection Findings 投递到 Security Lake 自定义数据源。请使用注册该数据源时 Security Lake 提供给您的存储位置、提供方角色与外部 ID。 | findings=检测结果；OCSF 1.3 Detection Findings 按 §6.4 原样；provider role=提供方角色（与下方 `Provider role ARN` 同词） | `apps/web/src/components/settings/SecurityLakePanel.tsx:135` |
| `Delivering` | 投递中 | 进行态，与「已投递」成对 | `apps/web/src/components/settings/SecurityLakePanel.tsx:149` |
| `Could not load the Security Lake settings ({detail}).` | 无法加载 Security Lake 设置（{detail}）。 | §1.4 错误句模板 | `apps/web/src/components/settings/SecurityLakePanel.tsx:142` |
| `Source location` | 源位置 | location=位置（Security Lake 里的 S3 位置） | `apps/web/src/components/settings/SecurityLakePanel.tsx:160` |
| `External ID` | 外部 ID | external ID 是 Security Lake 注册数据源时的标识，ID 按 §1.2.1 保留 | `apps/web/src/components/settings/SecurityLakePanel.tsx:196` |
| `Provider role ARN` | 提供方角色 ARN | provider role=提供方角色；ARN 保留（§6.6 云资源标识） | `apps/web/src/components/settings/SecurityLakePanel.tsx:187` |
| `access key` | 访问密钥 | 文本框占位：凭据已存时提示可留空 | `apps/web/src/components/settings/SecurityLakePanel.tsx:208` |
| `secret` | 密钥 | §3.1d secret=密钥，同面沿用 | `apps/web/src/components/settings/SecurityLakePanel.tsx:215` |
| `stored` | 已保存 | 状态词，与 §3.1a「已启用/已停用」同句式 | `apps/web/src/components/settings/SecurityLakePanel.tsx:208` |
| `Save and deliver` | 保存并投递 | 按钮动宾短语，与 `Deliver now`=立即投递 同面 | `apps/web/src/components/settings/SecurityLakePanel.tsx:229` |
| `Turn off` | 关闭 | turn off 在本页是把开关关掉，不是「停用」某个对象 | `apps/web/src/components/settings/SecurityLakePanel.tsx:239` |
| `Deliver now` | 立即投递 | deliver now=立即投递 | `apps/web/src/components/settings/SecurityLakePanel.tsx:247` |
| `Delivery ran.` | 投递已执行。 | 成就句，与 `Delivery did not run` 成对 | `apps/web/src/components/settings/SecurityLakePanel.tsx:115` |
| `Delivery did not run ({status}).` | 投递未执行（{status}）。 | §1.4 错误句；status 是 HTTP 状态码，原样占位 | `apps/web/src/components/settings/SecurityLakePanel.tsx:116` |
| `Could not load the delivery log ({detail}).` | 无法加载投递日志（{detail}）。 | §1.4 错误句模板；delivery log=投递日志 | `apps/web/src/components/settings/SecurityLakePanel.tsx:258` |
| `Nothing has been delivered.` | 尚未投递任何内容。 | 空态模板「尚未X」（§1.4） | `apps/web/src/components/settings/SecurityLakePanel.tsx:263` |
| `Delivered` | 已投递 | 状态词 | `apps/web/src/components/settings/SecurityLakePanel.tsx:269` |
| `{rows} findings` | {rows} 条检测结果 | findings=检测结果（与上方长句同词）；行量词取「条」 | `apps/web/src/components/settings/SecurityLakePanel.tsx:274` |
| `Archive as an Iceberg table` | 归档为 Iceberg 表 | archive=归档；Iceberg 是表格式名，保留 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:72` |
| `Each verified month of the archive is added to an Apache Iceberg table in your bucket, so any Iceberg engine can read it without AiSOC.` | 归档中每个已核验月份都会加入您存储桶中的 Apache Iceberg 表，因此任何 Iceberg 引擎都能在没有 AiSOC 的情况下读取它。 | verified=已核验（与 §3.1 「已」状态词同句式）；bucket=存储桶 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:76` |
| `This needs settings:write.` | 此操作需要 settings:write。 | 权限名是标识（§6.1）不译；改写句式比 §3.1d 的 `Changing this needs settings:write.` 短，中文同样取「此操作需要」 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:49` |
| `Not registered: {reason}` | 未注册：{reason} | 失败提示；reason 是服务端消息（数据） | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:50` |
| `Added {months}.` | 已添加 {months}。 | 成就句；months 是月份列表（数据） | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:58` |
| `Every verified month is already in the table.` | 所有已核验月份都已在该表中。 | 直译兜底（幂等提示） | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:59` |
| `Could not load the Iceberg table ({detail}).` | 无法加载 Iceberg 表（{detail}）。 | §1.4 错误句模板 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:82` |
| `{months} months, {rows} rows` | {months} 个月份，{rows} 行 | 两个占位逐字保留（§1.2.2）；量词按中文习惯 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:89` |
| `, last added {when}` | ，最近添加于 {when} | 句子片段：前置逗号属英文原句；与 SecurityLakePanel 的「已投递至」分开用词 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:94` |
| `Metadata:` | 元数据： | metadata 是 Iceberg 表的位置，取「元数据」 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:100` |
| `Read it:` | 读取方式： | 后面跟一条 duckdb 命令原文 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:104` |
| `No table yet: it is created when the first archived month is verified.` | 尚无表：第一个归档月份通过核验后才会创建。 | 空态模板「尚无X」+「才会」句式 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:110` |
| `Last commit failed: {detail}` | 最近一次提交失败：{detail} | Iceberg commit=提交；detail 是服务端消息 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:115` |
| `Add verified months now` | 立即添加已核验月份 | 按钮：add … now=立即添加 | `apps/web/src/components/settings/ArchiveIcebergPanel.tsx:123` |
| `Scale report` | 规模报告 | scale report=规模报告（性能规模口径） | `apps/web/src/components/settings/ScaleReportPanel.tsx:70` |
| `Built from the committed performance runs. Each figure names the run it came from. Not a service-level objective.` | 依据已入库的性能测试运行记录构建。每个数值都注明了来自哪次运行。这不是服务级别目标。 | committed=已入库；run=运行；SLO 拒否句按原意保留三层 | `apps/web/src/components/settings/ScaleReportPanel.tsx:74` |
| `Could not load the scale report ({detail}).` | 无法加载规模报告（{detail}）。 | §1.4 错误句模板 | `apps/web/src/components/settings/ScaleReportPanel.tsx:80` |
| `Latest run: {when}` | 最近一次运行：{when} | latest run=最近一次运行；日期由调用处格式化后传入 | `apps/web/src/components/settings/ScaleReportPanel.tsx:85` |
| `Deployment` | 部署 | 与 §3.1 `Deployment & AI`=部署与 AI 同词 | `apps/web/src/components/settings/ScaleReportPanel.tsx:90` |
| `Highest ingest` | 最高入库速率 | 列头；ingest 指事件入库，单位 events/s 由下一列原样给出 | `apps/web/src/components/settings/ScaleReportPanel.tsx:91` |
| `Highest pipeline` | 最高流水线速率 | 列头；pipeline=流水线（与 §3.1d 保留期面板的 purge worker 同层概念） | `apps/web/src/components/settings/ScaleReportPanel.tsx:92` |
| `(modeled from reference list prices, not measured)` | （按参考目录价估算，非实测） | modeled=估算；reference list prices=参考目录价 | `apps/web/src/components/settings/ScaleReportPanel.tsx:121` |
| `Storage: {value}` | 存储：{value} | 成本项标签 | `apps/web/src/components/settings/ScaleReportPanel.tsx:115` |
| `USD per raw TB` | 每原始 TB 的 USD | raw TB=原始 TB；USD 是币种代码，句中出现不译 | `apps/web/src/components/settings/ScaleReportPanel.tsx:116` |
| `Compute per GB ingested: {value}` | 每 GB 入库数据计算：{value} | compute per GB ingested=每 GB 入库数据的计算成本 | `apps/web/src/components/settings/ScaleReportPanel.tsx:126` |
| `Reference hardware ({vcpus} vCPU, {memory} GiB):` | 参考硬件（{vcpus} vCPU、{memory} GiB）： | vCPU/GiB 是单位，原样；顿号连接两项 | `apps/web/src/components/settings/ScaleReportPanel.tsx:137` |
| `Measured` | 已实测 | measured 状态词 | `apps/web/src/components/settings/ScaleReportPanel.tsx:141` |
| `Not measured` | 未实测 | not measured 状态词；与 `Measured` 成对，中文不省略「实测」 | `apps/web/src/components/settings/ScaleReportPanel.tsx:61` |
| `Retro-hunt sweeps` | 回溯狩猎扫描 | §3.1 已定版（nav.hunt=威胁狩猎 + sweep=扫描，见 §5 P-15） | `apps/web/src/components/settings/RetroHuntSettings.tsx:97` |
| `When a new indicator arrives, look back over your history for anything that already matched it. Off until you ask, because a sweep reads your past events.` | 当有新指标到达时，请回溯您的历史数据，找出已经与之匹配的内容。默认关闭，直到您主动开启，因为一次扫描会读取您的历史事件。 | indicator=指标；sweep=扫描（P-15 狩猎侧）；「您」按 §1.1.1 | `apps/web/src/components/settings/RetroHuntSettings.tsx:100` |
| `Sweep my history when new intel arrives` | 新情报到达时扫描我的历史数据 | intel=情报；勾选项写成第一人称动作 | `apps/web/src/components/settings/RetroHuntSettings.tsx:115` |
| `Your operator must also have started the retro-hunt consumer (` | 您的运营方还必须已启动回溯狩猎消费程序（ | operator=运营方（§3.1 `Operator allowlist`）；consumer=消费程序；此条是 <code> 之前的片段 | `apps/web/src/components/settings/RetroHuntSettings.tsx:118` |
| `). Both switches have to be on before anything is swept.` | ）。两个开关都打开之后才会执行任何扫描。 | 此条是 <code> 之后的片段，故以「）」起句；sweep=扫描 | `apps/web/src/components/settings/RetroHuntSettings.tsx:120` |
| `Also sweep my connected SIEMs` | 同时扫描我已连接的 SIEM | SIEM 按 §1.2.1 保留 | `apps/web/src/components/settings/RetroHuntSettings.tsx:134` |
| `Separate from the switch above because it is a separate cost: sweeping the AiSOC lake is free to you, and sweeping a connected SIEM may bill you per query.` | 与上面的开关分开，因为这是一笔单独的成本：扫描 AiSOC 数据湖对您免费，而扫描已连接的 SIEM 可能按查询次数向您计费。 | lake=数据湖；per query=按查询次数；「您」 | `apps/web/src/components/settings/RetroHuntSettings.tsx:137` |
| `Look back` | 回溯范围 | look back 是回溯天数，取「回溯范围」而不是动词「往回看」 | `apps/web/src/components/settings/RetroHuntSettings.tsx:144` |
| `days (1–{max}; the column enforces the same bound)` | 天（1–{max}；数据库列强制同样的上下限） | column 指后端数据库列；占位符与连接号 – 原样（§6.10） | `apps/web/src/components/settings/RetroHuntSettings.tsx:159` |
| `Your sweep budget` | 您的扫描配额 | §3.1 已定版（官方「您」+ budget=配额） | `apps/web/src/components/settings/RetroHuntSettings.tsx:165` |
| `Set by your operator, not here: it is the ceiling on what one tenant can cost the deployment.` | 由您的运营方设定，不在此处设置：它限定了单个租户最多能给本次部署带来多少成本。 | operator=运营方；ceiling=上限，按句意写成「限定了…最多能…」 | `apps/web/src/components/settings/RetroHuntSettings.tsx:168` |
| `This hour` | 本小时 | 配额卡片的时间片标签 | `apps/web/src/components/settings/RetroHuntSettings.tsx:172` |
| `{used} of {max}` | 已用 {used}，上限 {max} | 两个占位逐字保留；中文补「已用/上限」以免读成除法 | `apps/web/src/components/settings/RetroHuntSettings.tsx:174` |
| `Today` | 今日 | 配额卡片的时间片标签 | `apps/web/src/components/settings/RetroHuntSettings.tsx:176` |
| `Declined for budget` | 因配额拒绝 | declined=拒绝；budget=配额（§3.1） | `apps/web/src/components/settings/RetroHuntSettings.tsx:180` |
| `{count} sweep has been declined because a budget was exhausted. Surfaced because the symptom otherwise is silence, which looks identical to a feed with nothing to report.` | 因配额耗尽，已有 {count} 次扫描被拒绝。之所以显示这条提示，是因为否则症状就是静默，与数据源无内容可报告看起来完全一样。 | 单数句也是 {count}（英文两个 key、一条中文，§3.1b 口径）；sweep=扫描 | `apps/web/src/components/settings/RetroHuntSettings.tsx:187` |
| `{count} sweeps have been declined because a budget was exhausted. Surfaced because the symptom otherwise is silence, which looks identical to a feed with nothing to report.` | 因配额耗尽，已有 {count} 次扫描被拒绝。之所以显示这条提示，是因为否则症状就是静默，与数据源无内容可报告看起来完全一样。 | 复数句：与单数句两个 key、同一中文 | `apps/web/src/components/settings/RetroHuntSettings.tsx:188` |
| `Could not save.` | 无法保存。 | §1.4 错误句（兜底，无 detail） | `apps/web/src/components/settings/RetroHuntSettings.tsx:57` |
| `Reading retro-hunt settings…` | 正在读取回溯狩猎设置… | §1.4 加载句式 | `apps/web/src/components/settings/RetroHuntSettings.tsx:68` |
| `Could not read retro-hunt settings` | 无法读取回溯狩猎设置 | §1.4 错误句；无句号，与英文一致 | `apps/web/src/components/settings/RetroHuntSettings.tsx:75` |
| `The settings endpoint did not answer.` | 设置接口没有响应。 | endpoint=接口；did not answer=没有响应 | `apps/web/src/components/settings/RetroHuntSettings.tsx:79` |
| `Try again` | 再试一次 | §3.1 已定版（与 `Retry`=重试 是两个 key，中文也不同词） | `apps/web/src/components/settings/RetroHuntSettings.tsx:86` |
| `Autonomy posture scorecard` | 自主性态势记分卡 | autonomy=自主性（§3.1 `Autonomy guardrails`）；posture=态势（§3.1 `Alert posture`）；scorecard=记分卡 | `apps/web/src/components/settings/AutonomyScorecard.tsx:244` |
| `Current posture` | 当前态势 | current posture；与上一条同词 | `apps/web/src/components/settings/AutonomyScorecard.tsx:248` |
| `Copilot` | 助手 | 官方 `AI Copilot`=AI 助手（§2 定版，也不写成 Copilot）；裸 Copilot 同词根取「助手」 | `apps/web/src/components/settings/AutonomyScorecard.tsx:258` |
| `Auto-exec` | 自动执行 | Auto-exec 是 auto-execute 的缩写，取「自动执行」 | `apps/web/src/components/settings/AutonomyScorecard.tsx:265` |
| `No executor` | 无执行器 | executor 指真正执行动作的组件；与 `No executor is registered for` 同词 | `apps/web/src/components/settings/AutonomyScorecard.tsx:268` |
| `advisory only` | 仅供参考 | advisory only：阈值不影响响应路径，取「仅供参考」 | `apps/web/src/components/settings/AutonomyScorecard.tsx:270` |
| `Overridden` | 已覆盖 | overridden 状态词（动作被运营方或租户覆盖） | `apps/web/src/components/settings/AutonomyScorecard.tsx:273` |
| `Actions by blast radius` | 按影响范围分类的动作 | §5 P-17 定版 blast radius=影响范围；此条是 aria-label，非列头短形 | `apps/web/src/components/settings/AutonomyScorecard.tsx:279` |
| `What gates execution` | 什么决定执行 | what gates execution=执行由什么把关 | `apps/web/src/components/settings/AutonomyScorecard.tsx:319` |
| `Autonomy tier` | 自主性层级 | tier=层级（与 `How tiers map`=层级对应关系 同词） | `apps/web/src/components/settings/AutonomyScorecard.tsx:322` |
| `set for this tenant` | 按本租户单独设定 | tenant policy 面：来源徽标之一 | `apps/web/src/components/settings/AutonomyScorecard.tsx:306` |
| `deployment default` | 部署默认值 | environment 面：来源徽标之一 | `apps/web/src/components/settings/AutonomyScorecard.tsx:307` |
| `policy unreadable — held at the conservative floor` | 策略不可读——保持在保守下限 | policy unreadable；破折号「——」；conservative floor=保守下限 | `apps/web/src/components/settings/AutonomyScorecard.tsx:308` |
| `This tier executes nothing without a human, not even a read.` | 该层级下任何动作都不会在无人工介入时执行，连只读动作也不行。 | not even a read=连只读也不行 | `apps/web/src/components/settings/AutonomyScorecard.tsx:326` |
| `Without a human it executes up to {impact} impact, and only where the action's own contract allows it.` | 在没有人工介入时，它最多执行到 {impact} 影响级别，且仅限于该动作自身契约允许的范围。 | impact 由调用处把 high_blast 之类替换成带空格的形式；contract=契约 | `apps/web/src/components/settings/AutonomyScorecard.tsx:328` |
| `No executor is registered for` | 尚未为以下动作注册执行器 | 片段：后面紧跟动作名列表，英文无冒号，中文也不加 | `apps/web/src/components/settings/AutonomyScorecard.tsx:337` |
| `. Thresholds for these change nothing.` | 。为这些动作调整阈值不会有任何改变。 | 片段：前面是动作名列表，故以「。」起句；change nothing=不会有任何改变 | `apps/web/src/components/settings/AutonomyScorecard.tsx:339` |
| `Autonomy granted` | 已授予的自主性 | earned autonomy 区块标题；earned=已获、grant=授予 | `apps/web/src/components/settings/AutonomyScorecard.tsx:363` |
| `demoted` | 已降级 | demoted 状态词（曾获授权后被收回） | `apps/web/src/components/settings/AutonomyScorecard.tsx:382` |
| `operator override` | 运营方覆盖 | operator=运营方（§3.1 `Operator allowlist`）；override=覆盖 | `apps/web/src/components/settings/AutonomyScorecard.tsx:384` |
| `earned` | 已获 | earned 徽标：与 §3.1e `earned autonomy`=已获自主性 同词根，徽标位取两字 | `apps/web/src/components/settings/AutonomyScorecard.tsx:385` |
| `the evidence no longer supports it` | 证据已不再支持该结论 | the evidence no longer supports it：降级原因的兜底句 | `apps/web/src/components/settings/AutonomyScorecard.tsx:389` |
| `no reason recorded` | 未记录原因 | no reason recorded：覆盖原因的兜底句 | `apps/web/src/components/settings/AutonomyScorecard.tsx:391` |
| `met every threshold on its own` | 自行达到全部阈值 | met every threshold on its own：未靠覆盖、自己达标的授权 | `apps/web/src/components/settings/AutonomyScorecard.tsx:392` |
| `No measured track record yet. Enable shadow mode for an alert class and the agent's verdicts will be scored against your analysts' own closures, here and in the source SIEM.` | 尚无实测记录。为某一类告警启用影子模式后，智能体的判定就会与分析师自己的结案结果比对打分，在此处和源 SIEM 中都是如此。 | shadow mode=影子模式；closure=结案；source SIEM=源 SIEM | `apps/web/src/components/settings/AutonomyScorecard.tsx:407` |
| `Measured track record, last {days} days` | 近 {days} 天的实测记录 | track record=记录；measured=实测（与 `Measured` 同词） | `apps/web/src/components/settings/AutonomyScorecard.tsx:416` |
| `Agreement` | 一致率 | §5 P-14 定版 agreement=一致率 | `apps/web/src/components/settings/AutonomyScorecard.tsx:420` |
| `{count} answered` | 已应答 {count} 条 | answered=已应答；条对应判定条目 | `apps/web/src/components/settings/AutonomyScorecard.tsx:422` |
| `Recall on malicious` | 恶意样本召回率 | §3.1 已定版（ML 指标 recall=召回率） | `apps/web/src/components/settings/AutonomyScorecard.tsx:425` |
| `{count} true positives` | {count} 条真阳性 | true positives=真阳性（行业惯例） | `apps/web/src/components/settings/AutonomyScorecard.tsx:427` |
| `Abstained` | 弃权 | §3.1 已定版（与「升级」「复核」并列的判定结果） | `apps/web/src/components/settings/AutonomyScorecard.tsx:430` |
| `{count} labelled` | 已标注 {count} 条 | labelled=已标注 | `apps/web/src/components/settings/AutonomyScorecard.tsx:432` |
| `Sample` | 样本 | Sample 指已标注样量，取两字列头 | `apps/web/src/components/settings/AutonomyScorecard.tsx:435` |
| `{support} / {needed} malicious` | 恶意样本 {support} / {needed} | 两个占位逐字保留；needed 是所需下限 | `apps/web/src/components/settings/AutonomyScorecard.tsx:439` |
| `Most recent {count} answered: {rate} agreement. Shown apart from the window because a decline that began this week is still absorbed by a month of earlier agreement.` | 最近 {count} 条已应答：一致率 {rate}。单独列出是因为本周开始的下降仍会被此前一个月的整体一致率掩盖。 | agreement=一致率（P-14）；window=窗口，按句意写「此前一个月」 | `apps/web/src/components/settings/AutonomyScorecard.tsx:447` |
| `not measured` | 未实测 | formatRate 的兜底句（无分母时），与 `Not measured` 同词 | `apps/web/src/components/settings/AutonomyScorecard.tsx:147` |
| `{count} high-blast action auto-execute — review carefully.` | {count} 项高影响动作自动执行——请仔细复核。 | high-blast=高影响（blast 短形取「影响」，§3.1e 依据 P-17）；破折号「——」；单数句 | `apps/web/src/components/settings/AutonomyScorecard.tsx:205` |
| `{count} high-blast actions auto-execute — review carefully.` | {count} 项高影响动作自动执行——请仔细复核。 | 复数句：两个 key、同一中文 | `apps/web/src/components/settings/AutonomyScorecard.tsx:208` |
| `High- and critical-blast actions always require a human — no autonomy tier executes them unattended.` | 高影响与严重影响动作始终需要人工确认——任何自主性层级都不会在无人值守时执行它们。 | high-blast=高影响、critical-blast=严重影响（critical 仍取「严重」，§2）；破折号「——」 | `apps/web/src/components/settings/AutonomyScorecard.tsx:218` |
| `Nothing here reaches a vendor without a human at the current autonomy tier.` | 在当前自主性层级下，这里的任何动作都不会在没有人工介入的情况下触达厂商。 | reach a vendor=触达厂商；at the current tier=在当前层级下 | `apps/web/src/components/settings/AutonomyScorecard.tsx:221` |
| `Per-action confidence thresholds, and the autonomy tier that decides what actually runs without a human.` | 每项动作的置信度阈值，以及决定哪些动作真正无需人工即可运行的自主性层级。 | confidence=置信度（§3.2）；autonomy tier=自主性层级 | `apps/web/src/components/settings/AutonomyPolicy.tsx:130` |
| `How tiers map` | 层级对应关系 | How tiers map：说明置信度落在哪个区间的对应关系 | `apps/web/src/components/settings/AutonomyPolicy.tsx:150` |
| `≥ auto` | ≥ 自动 | 图例徽标：符号 ≥ 原样（§6.10），auto=自动 | `apps/web/src/components/settings/AutonomyPolicy.tsx:153` |
| `agent executes the action silently` | 智能体静默执行该动作 | agent=智能体（§2）；silently=静默 | `apps/web/src/components/settings/AutonomyPolicy.tsx:153` |
| `review … auto` | 复核 … 自动 | 图例区间；省略号 … 原样（§1.2.8） | `apps/web/src/components/settings/AutonomyPolicy.tsx:156` |
| `queues for an analyst to approve` | 排入分析师审批队列 | queues for an analyst to approve：审批队列 | `apps/web/src/components/settings/AutonomyPolicy.tsx:157` |
| `escalation … review` | 升级 … 复核 | 图例区间；escalation=升级（§3.1e） | `apps/web/src/components/settings/AutonomyPolicy.tsx:160` |
| `pages on-call` | 呼叫值班人员 | pages on-call：page 是呼号动作，不是「页面」 | `apps/web/src/components/settings/AutonomyPolicy.tsx:160` |
| `< escalation` | < 升级 | 图例徽标：符号 < 原样 | `apps/web/src/components/settings/AutonomyPolicy.tsx:163` |
| `agent refuses` | 智能体拒绝执行 | agent refuses | `apps/web/src/components/settings/AutonomyPolicy.tsx:163` |
| `These thresholds are advisory. Nothing in the response path reads` | 这些阈值仅供参考。响应路径中没有任何环节会读取 | 片段：后面紧跟 <code>aisoc_autonomy_thresholds</code>；advisory=仅供参考（与 `advisory only` 同词） | `apps/web/src/components/settings/AutonomyPolicy.tsx:170` |
| `today — whether a verb reaches a vendor unattended is decided by the autonomy tier above and by the action's own capability contract.` | ……因此就目前而言，某项动作是否会在无人值守时触达厂商，由上面的自主性层级与该动作自身的能力契约决定。 | 片段：前面是 <code>；句首省略号对应被断开处；verb=动作；capability contract=能力契约 | `apps/web/src/components/settings/AutonomyPolicy.tsx:175` |
| `Defaults are loaded from` | 默认值加载自 | 片段：后面跟配置路径；defaults=默认值 | `apps/web/src/components/settings/AutonomyPolicy.tsx:179` |
| `. Tenant overrides written here are stored in` | 。此处写入的租户覆盖值存储在 | 片段：前面是配置路径，故以「。」起句；tenant override=租户覆盖（§3.1e） | `apps/web/src/components/settings/AutonomyPolicy.tsx:183` |
| `Could not load autonomy policy` | 无法加载自主性策略 | §1.4 错误句；autonomy policy=自主性策略 | `apps/web/src/components/settings/AutonomyPolicy.tsx:200` |
| `No actions registered` | 未注册任何动作 | 空态标题（`No X` 空态句式） | `apps/web/src/components/settings/AutonomyPolicy.tsx:206` |
| `No agent actions are registered for this tenant yet. Once the agent runs, this view will show every action it has attempted.` | 本租户尚未注册任何智能体动作。智能体开始运行后，此视图会显示它尝试过的每一项动作。 | 空态模板「尚未X」+ 智能体 | `apps/web/src/components/settings/AutonomyPolicy.tsx:208` |
| `tenant override` | 租户覆盖 | override 徽标；operator override=运营方覆盖 的同族说法 | `apps/web/src/components/settings/AutonomyPolicy.tsx:301` |
| `default` | 默认 | 徽标：未覆盖的动作取默认阈值 | `apps/web/src/components/settings/AutonomyPolicy.tsx:305` |
| `no executor` | 无执行器 | 徽标；与记分卡的 `no executor` 同一中文 | `apps/web/src/components/settings/AutonomyPolicy.tsx:315` |
| `runs unattended` | 无人值守运行 | runs unattended：effective_auto_execute 为真 | `apps/web/src/components/settings/AutonomyPolicy.tsx:319` |
| `human approves` | 人工批准 | human approves | `apps/web/src/components/settings/AutonomyPolicy.tsx:323` |
| `blast: {radius}` | 影响：{radius} | blast 短形取「影响」（§3.1e 依据 P-17）；radius 是服务端枚举值（数据） | `apps/web/src/components/settings/AutonomyPolicy.tsx:341` |
| `Last updated {when}` | 最近更新于 {when} | last updated；时间由调用处格式化 | `apps/web/src/components/settings/AutonomyPolicy.tsx:351` |
| `by {actor}` | 由 {actor} | 片段：接在时间之后；actor=操作人（§3.1b 同词） | `apps/web/src/components/settings/AutonomyPolicy.tsx:358` |
| `— “{reason}”` | —— 原因：“{reason}” | 片段：接在操作人之后；破折号「——」+ 全角引号（§1.2.7）；补「原因」二字使中文成句 | `apps/web/src/components/settings/AutonomyPolicy.tsx:360` |
| `Reset to default` | 重置为默认值 | reset to default：把该动作的阈值恢复默认 | `apps/web/src/components/settings/AutonomyPolicy.tsx:377` |
| `Resetting…` | 正在重置… | 进行态（§1.4） | `apps/web/src/components/settings/AutonomyPolicy.tsx:377` |
| `Escalation` | 升级 | 阈值标签：置信度低于此值即升级由人工处置 | `apps/web/src/components/settings/AutonomyPolicy.tsx:385` |
| `Below this confidence the agent refuses.` | 低于此置信度时，智能体拒绝执行。 | below this confidence：阈值说明句 | `apps/web/src/components/settings/AutonomyPolicy.tsx:387` |
| `Review` | 复核 | 阈值标签：达到此值进入分析师复核 | `apps/web/src/components/settings/AutonomyPolicy.tsx:394` |
| `At or above this, the agent queues for analyst review.` | 达到或高于此值时，智能体将其排入分析师复核队列。 | at or above this：阈值说明句式统一「达到或高于此值」 | `apps/web/src/components/settings/AutonomyPolicy.tsx:396` |
| `Auto` | 自动 | 阈值标签：达到此值即自动执行 | `apps/web/src/components/settings/AutonomyPolicy.tsx:403` |
| `At or above this, the agent executes silently.` | 达到或高于此值时，智能体静默执行。 | 同上句式 | `apps/web/src/components/settings/AutonomyPolicy.tsx:405` |
| `Reason` | 原因 | §3.1b 已定版（reason=原因，记录审计的说明） | `apps/web/src/components/settings/AutonomyPolicy.tsx:427` |
| `(optional — appears in audit log)` | （可选——会出现在审计日志中） | 括号补充语；破折号「——」；audit log=审计日志 | `apps/web/src/components/settings/AutonomyPolicy.tsx:429` |
| `e.g. "Lower auto threshold during incident response window"` | 例如：“在事件响应窗口期下调自动阈值” | placeholder 示例句用全角引号（§1.2.7）；auto threshold=自动阈值 | `apps/web/src/components/settings/AutonomyPolicy.tsx:435` |
| `Discard` | 放弃 | §3.1 已定版（未保存的草稿） | `apps/web/src/components/settings/AutonomyPolicy.tsx:452` |
| `Save thresholds` | 保存阈值 | 按钮：save thresholds | `apps/web/src/components/settings/AutonomyPolicy.tsx:465` |
| `{label} threshold` | {label}阈值 | 滑杆的 aria-label，label 取「升级/复核/自动」，中文不加空格（同为汉字） | `apps/web/src/components/settings/AutonomyPolicy.tsx:529` |
| `default {value}` | 默认 {value} | 滑杆下方的默认值提示；value 是格式化后的百分比 | `apps/web/src/components/settings/AutonomyPolicy.tsx:533` |
| `Could not save thresholds` | 无法保存阈值 | §1.4 错误句；无句号，与英文一致 | `apps/web/src/components/settings/AutonomyPolicy.tsx:275` |
| `Could not reset thresholds` | 无法重置阈值 | §1.4 错误句 | `apps/web/src/components/settings/AutonomyPolicy.tsx:292` |
| `{action} thresholds saved` | {action} 的阈值已保存 | 成就句；action 是动作标识（§6.1 数据，不译） | `apps/web/src/components/settings/AutonomyPolicy.tsx:270` |
| `{action} reverted to default` | {action} 已恢复为默认值 | reverted to default | `apps/web/src/components/settings/AutonomyPolicy.tsx:287` |
| `auto must be between 0 and 1` | 自动阈值必须在 0 与 1 之间 | validate() 的 reason，经 t2(validation.reason) 渲染；阈值是 0–1 的置信度 | `apps/web/src/components/settings/AutonomyPolicy.tsx:81` |
| `review must be between 0 and 1` | 复核阈值必须在 0 与 1 之间 | 同上 | `apps/web/src/components/settings/AutonomyPolicy.tsx:83` |
| `escalation must be between 0 and 1` | 升级阈值必须在 0 与 1 之间 | 同上 | `apps/web/src/components/settings/AutonomyPolicy.tsx:85` |
| `review must be ≤ auto` | 复核阈值必须 ≤ 自动阈值 | ≤ 是校验用的数学符号，原样（§6.10） | `apps/web/src/components/settings/AutonomyPolicy.tsx:87` |
| `escalation must be ≤ review` | 升级阈值必须 ≤ 复核阈值 | 同上 | `apps/web/src/components/settings/AutonomyPolicy.tsx:89` |
| `Slack notifications` | Slack 通知 | 产品名 Slack 保留，notifications=通知 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:62` |
| `Send workspace alerts to the channel selected when you created the Slack incoming webhook. These settings are separate from per-device Web Push.` | 将工作区告警发送到您创建 Slack incoming webhook 时所选的频道。这些设置与按设备设置的 Web Push 相互独立。 | workspace=工作区（§3.1）；incoming webhook 是 Slack 的固定形态名，保留英文；Web Push 保留（§3.1 首轮表同面） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:64` |
| `Enable Slack alert notifications` | 启用 Slack 告警通知 | 开关标签；enable=启用（§3.6） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:71` |
| `Minimum Slack alert severity` | Slack 告警最低严重级别 | severity=严重级别（官方 `alerts.severity`） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:78` |
| `Alerts at or above this severity notify Slack.` | 达到或高于此严重级别的告警会通知 Slack。 | at or above this severity：阈值说明句式 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:78` |
| `All severities` | 全部严重级别 | §3.1 已定版（官方 `alerts.severity`） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:89` |
| `High and above` | 高危及以上 | §3.1 已定版（阈值句式统一「X 及以上」） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:86` |
| `Slack webhook URL` | Slack webhook 地址 | webhook 保留原文（§3.1 首轮表）；URL 在标签位译「地址」，否则整条无中文（门禁 [7] 逐字比对值） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:92` |
| `Webhook saved. Leave blank to keep it.` | webhook 已保存。留空则保持不变。 | leave blank to keep it=留空则保持不变；本句与 Teams 同形同义，两个 key 一条中文 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:92` |
| `No webhook saved.` | 未保存任何 webhook。 | 空态提示 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:92` |
| `Remove saved webhook` | 移除已保存的 webhook | 复选框标签；remove=移除（§3.6，与 Delete=删除 分开） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:117` |
| `Saving Slack settings…` | 正在保存 Slack 设置… | 进行态（§1.4） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:121` |
| `Save Slack settings` | 保存 Slack 设置 | 按钮；settings=设置 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:121` |
| `Loading Slack settings…` | 正在加载 Slack 设置… | §1.4 加载句式 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:125` |
| `Add a Slack webhook URL before enabling notifications.` | 启用通知前，请先添加 Slack webhook URL。 | 前置条件校验提示；「请先」句式 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:33` |
| `You do not have permission to view Slack notification settings.` | 您没有查看 Slack 通知设置的权限。 | 403 分支；权限句式与 §3.1 同族 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:23` |
| `Could not load Slack notification settings.` | 无法加载 Slack 通知设置。 | §1.4 错误句模板 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:24` |
| `You do not have permission to change Slack notification settings.` | 您没有更改 Slack 通知设置的权限。 | 403 分支 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:51` |
| `Check the Slack incoming webhook URL and settings.` | 请检查 Slack incoming webhook 的 URL 与设置。 | 422 分支；incoming webhook 保留英文 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:53` |
| `Could not save Slack notification settings.` | 无法保存 Slack 通知设置。 | §1.4 错误句模板 | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:54` |
| `Slack notification settings saved` | Slack 通知设置已保存 | toast 成就句（无句号，与英文一致） | `apps/web/src/components/settings/SlackNotificationsPanel.tsx:48` |
| `Microsoft Teams notifications` | Microsoft Teams 通知 | 产品名 Microsoft Teams 保留，notifications=通知 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:122` |
| `Post matching alerts to a Teams channel as soon as they are raised, whether or not a case is opened. Create a Workflows webhook in the channel and paste its URL here. Notifications never change an alert or a case.` | 符合条件的告警一经产生就投递到 Teams 频道，无论是否已开立案件。请在频道中创建 Workflows webhook，并把它的 URL 粘贴到这里。通知绝不会更改告警或案件。 | matching=符合条件；raised=产生；case=案件（§2）；Workflows webhook 是 Teams 的产品名 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:124` |
| `Enable Teams alert notifications` | 启用 Teams 告警通知 | 开关标签 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:131` |
| `Minimum Teams alert severity` | Teams 告警最低严重级别 | severity=严重级别 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:138` |
| `Alerts at or above this severity notify Teams, including an alert raised to it later.` | 达到或高于此严重级别的告警会通知 Teams，包括之后被提升到该级别的告警。 | raised to it later=之后被提升到该级别（和 §3.1e escalation=升级 同词根） | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:138` |
| `Detection rules` | 检测规则 | §3.1 已定版（官方 `nav.detectionRules`） | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:152` |
| `Rule IDs, separated by commas. Leave blank for any rule.` | 规则 ID，以逗号分隔。留空表示适用于任意规则。 | rule IDs=规则 ID（标识保留） | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:152` |
| `Teams detection rules` | Teams 检测规则 | aria-label：与上方可见标签同一中文，补 Teams 区分平台 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:154` |
| `Connector types` | 连接器类型 | connector=连接器（§2） | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:160` |
| `Source connector types, such as fortigate, separated by commas. Leave blank for any source.` | 源连接器类型，例如 fortigate，以逗号分隔。留空表示适用于任意数据源。 | fortigate 是连接器 id（§6.9 数据）；source=源（数据源） | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:160` |
| `Teams connector types` | Teams 连接器类型 | aria-label | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:162` |
| `Teams webhook URL` | Teams webhook 地址 | webhook 保留原文；URL 在标签位译「地址」（与 Slack 同口径） | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:169` |
| `Webhook saved ({host}). Leave blank to keep it.` | webhook 已保存（{host}）。留空则保持不变。 | host 是已保存 URL 的主机名（数据）；与无 host 版是两个 key | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:172` |
| `{count} waiting to be sent.` | {count} 条待发送。 | pending=待发送；条对应通知 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:209` |
| `Nothing has been sent to this webhook yet.` | 尚未向此 webhook 发送任何通知。 | 空态模板「尚未X」 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:21` |
| `Last notification delivered {when}.` | 最近一次通知已于 {when} 投递。 | last notification delivered | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:23` |
| `an error` | 发生错误 | an error：作为失败原因的外层兜底词，嵌在「失败：{reason}」里 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:28` |
| `Last attempt {when} failed with {reason}; it will be retried.` | 最近一次尝试（{when}）失败：{reason}，将会重试。 | 两个占位逐字保留；retrying 分支 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:30` |
| `Last attempt {when} failed with {reason} and was not retried.` | 最近一次尝试（{when}）失败：{reason}，未重试。 | 同上，not retried 分支 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:31` |
| `Saving Teams settings…` | 正在保存 Teams 设置… | 进行态（§1.4） | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:215` |
| `Save Teams settings` | 保存 Teams 设置 | 按钮 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:215` |
| `Save a webhook URL first` | 请先保存 webhook URL | 按钮 disabled 时的 title 提示 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:221` |
| `Sending test…` | 正在发送测试… | 进行态（§1.4） | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:224` |
| `Send test notification` | 发送测试通知 | 按钮；send test notification | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:224` |
| `Loading Teams settings…` | 正在加载 Teams 设置… | §1.4 加载句式 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:229` |
| `Add a Teams webhook URL before enabling notifications.` | 启用通知前，请先添加 Teams webhook URL。 | 前置条件校验提示 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:66` |
| `You do not have permission to view Teams notification settings.` | 您没有查看 Teams 通知设置的权限。 | 403 分支 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:56` |
| `Could not load Teams notification settings.` | 无法加载 Teams 通知设置。 | §1.4 错误句模板 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:57` |
| `You do not have permission to change Teams notification settings.` | 您没有更改 Teams 通知设置的权限。 | 403 分支 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:86` |
| `Check the Teams webhook URL, rule IDs and connector types.` | 请检查 Teams webhook URL、规则 ID 与连接器类型。 | 422 分支 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:88` |
| `Could not save Teams notification settings.` | 无法保存 Teams 通知设置。 | §1.4 错误句模板 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:89` |
| `Teams notification settings saved` | Teams 通知设置已保存 | toast 成就句 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:83` |
| `Test notification sent to Teams` | 测试通知已发送到 Teams | toast 成就句 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:101` |
| `Teams did not accept the test notification ({reason}).` | Teams 未接收测试通知（{reason}）。 | did not accept=未接收；reason 是服务端返回或 `no response` | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:104` |
| `no response` | 无响应 | no response：作为 reason 传入的兜底词 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:105` |
| `Save a Teams webhook URL before sending a test.` | 请先保存 Teams webhook URL，再发送测试。 | 409 分支 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:111` |
| `You do not have permission to send a Teams test notification.` | 您没有发送 Teams 测试通知的权限。 | 403 分支 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:113` |
| `Could not send the test notification.` | 无法发送测试通知。 | §1.4 错误句模板 | `apps/web/src/components/settings/TeamsNotificationsPanel.tsx:114` |

### 3.7 agentic（412 条）

本区自 B6a 起建，只覆盖 `apps/web/src/components/agentic/` 的**非测试组件**：该目录共 12 个非测试组件（另有 11 个测试文件不在任何批次范围），B6d 之后**已全部覆盖，无未覆盖组件**——B6a 接线并登记其中 6 个（`AgentTimeline.tsx`、`AgentVerdict.tsx`、`AgentExposurePanel.tsx`、`TrainingLab.tsx`、`ShadowApisPanel.tsx`、`ReadinessPanel.tsx`，见 §3.7a），B6b 覆盖 `ContainmentPanel.tsx`、`AttackerViewPanel.tsx`、`AuthSweepPanel.tsx`（见 §3.7b），B6c 覆盖 `ExposedSecretsPanel.tsx`、`ExecutiveBriefing.tsx`（见 §3.7c），B6d 覆盖 `AgenticActorsView.tsx`（见 §3.7d）。区头条数只计各批**新增**、复用已登记不复计：119 + 131 + 59 + 103 = 412。

#### 3.7a 批次 B6a：agentic 智能体区六组件（119 条，2026-12-31）

本批整文件接线六个组件：`AgentTimeline.tsx`（18 条）、`AgentVerdict.tsx`（12 条，复用 1）、`AgentExposurePanel.tsx`（25 条，复用 1，追加 1）、`TrainingLab.tsx`（25 条）、`ShadowApisPanel.tsx`（33 条，复用 1）、`ReadinessPanel.tsx`（5 条，复用 1），登记 **119** 条（主表 118 + 追加 1）。

事实链（`b6a_verify.py` 逐 `t2` 调用点口径，落库后以 `--post-landing` 复跑，原始输出 `s2_verify_postlanding.txt`）：实测 wired **123 处** = **122 个去重键**（本批新增 **119** + 复用已登记 **3**：`Reading…`、`not measured`、`{confidence} confidence`）+ **1 处跨文件重复**（`Reading…` 在 `AgentExposurePanel.tsx` 与 `ShadowApisPanel.tsx` 各一次）。`UNCOVERED = 0`、`STALE-TSV = 0`、`PLACEHOLDER-BAD = 0`（34 个模板键 + 追加表 1 条非模板键，逐调用点核对 `values` 对象与键内占位符集合相等）；`EXEMPT` 与 `PASS_THROUGH` 均为空。落库后 `b6a_post_landing.py` 复核 119 行在 enFull/zhFull 双侧齐全、译文漂移 0、en 侧逐条仍是身份行（`s3_post_landing.txt`）。

返工记录：首轮按句拆分的形态经 PM 裁决**全部返工为整句模板键**（`b6a_inventory.md` §10.6 逐条列出原句还原依据）；返工期 12 条「未落库态」的 vitest 红在落库后逐条转绿（`s5_4_vitest_verbose.txt`），测试文件一字未改。

计数算式：

```
119 = 18 + 12 + 25 + 25 + 33 + 5 = 118（主表）+ 1（追加 internet-facing）
模板键 34（TSV 内）+ 静态 85 = 119；另有复用的 {confidence} confidence 是第 35 个模板键
35 = 34（表内模板键）+ 1（复用键），不重复计入
122 = 119 + 3；123 处 = 122 + 1（Reading… 跨文件）
落库：enFull 2351 → 2469（+118）→ 2470（+1）；zhFull 同数同序
```

口径要点（与下文各行一一对应）：

- **`AgentVerdict` 的 verdict 与 §5 P-03 的 Verdict 分根**：组件里的 `verdict` 是「这是不是 AI 智能体」的判定（`ai_agent`／`likely_ai_agent`／`automated`／`inconclusive`／`authorised_test`），与 §5 P-03 的案件研判结论（True Positive／False Positive／Benign／Escalate）不是同一个词面，中文各自独立、禁止互相借用（沿用 §5 P-02 的三词边界）。
- **`t2('s')`／`t2('min')`／`t2('h')` 只作时长量词**（附录 A 注）：`duration()` 的单位后缀，渲染形如 `45 s`／`6 min`／`1.5 h`。`h` 不得用作 host／high／hour-window 等缩写，`s` 不得作复数后缀或秒以外含义，`min` 不得作 minimum；需要新语义时另立整句键。
- **`TrainingLab.tsx:212` 的富文本导语是唯一特殊形态**（PM 裁决②）：`Drills on what an AI attack agent looks like…` 这句是「片段键 + `<Link>` 节点」的结构——占位符插不进 React 节点，所以保留片段键（收尾停在 `, use`）+ 两个链接键（`training mode`、`Back to AI attack agents`），句末的 `.` 与空格留在 JSX 里，中文按英文语序落。拆句改结构超出本批范围，登记为后续 polish 候选。
- **`Edge rule {state}.` 的 `{state}` 是 API 原值**（`rule.state.replace(/_/g, ' ')`，如 `pending`／`active`）：中文行渲染成「边缘规则状态：{state}。」，与英文行同等程度地保留 API 值——沿用 `b6a_inventory.md` §5 的 EXEMPT 口径，不另立规则状态映射。
- **`internet-facing` 是收尾单 B 补登的（含一条教训）**：`AgentExposurePanel.tsx:17` 的 `FACTOR_LABEL.internet_facing`，经 `:61` 的 `t2(FACTOR_LABEL[r.factor])` 渲染，中文「互联网暴露」。它同时暴露了一个盲区：`scan_en.py` 与 harness 的 `map_values()` 都按「值含空格或首字母大写」筛映射值，这条两个条件都不满足，于是从附录 A、TSV 与 `keys=` 计数里**一起漏掉**——同批其余 10 条 `FACTOR_LABEL` 值因为含空格而都在。处置：harness 增加 `WHOLE_MAP`（显式声明「这张表的每个值都是键」的映射表），并新增 `b6a_mapscan.py` 把六个文件里**每一张**对象／数组映射表逐值核到三态之一（已注册 REG／本批 TSV／`DEREF` 覆盖），未登记即失败（`s2_mapscan.txt`：文本值 23 个全部命中，`UNCLASSIFIED = 0`、`MISSING = 0`）。教训：**一个映射值会不会成为键，不能由它的形状推断**。
- **三对复数键成对落库，中文同值属预期**（PM 裁决④）：`{count} internet-facing asset(s)`、`{count} request(s) from an AI agent`、`{shadow} of {total} endpoint(s) undeclared`——保留双臂是为了英文侧的三目选择不被破坏，中文无单复数故同译；harness 的 `PAIRS` 断言两臂都 wired 且都在表。
- **占位符沿用先例**：本批共 19 个占位符名，其中 8 个在落库前的 2351 条里已有先例（`{count}`、`{detail}`、`{expected}`、`{hosts}`、`{score}`、`{state}`、`{total}`、`{value}`），11 个是本批首见（`{added}`、`{already}`、`{duration}`、`{given}`、`{measured}`、`{part}`、`{points}`、`{prefix}`、`{shadow}`、`{stage}`、`{step}`）；全部是 `{小写单词}` 形态，`check_i18n_full.py` 的 [4] 校验通过、未新增豁免。
- **表外词由既有定版承接**：本批未新增 §5 决策条目；`verdict` 自身走上一条，其余词根（agent=智能体、exposure=暴露、containment=遏制、asset inventory=资产台账、edge=边缘、OpenAPI=原样）均取自 §2／§5 既有条目或 `zhFull.ts` 先例。
- **§5 散文的 zhFull 行号修正（S-A）**：本批顺带修正 §5 散文 9 处（10 条引用）`zhFull.ts` 行号——B5d hotfix 删行后未复跑 refcheck 的遗留，逐条锚定验证 mismatch=0（2026-12-31）。

下表 119 行按落库顺序（主表 118 行在前、追加 1 行在末）逐键生成：依据列按**键**取附录 A 的「词根/说明」列（该附录的 NEW 键集合与 TSV 双向比对一致，不按行序对齐——`internet-facing` 在附录里归位到 `AgentExposurePanel.tsx` 小节），来源列取 `enFull.ts` 已落库的 `// source:` 注释行号；生成脚本逐行断言「该行含该键字面量、en 为身份、zh 等于 TSV 值」，与 `b6a_refcheck.py` 的 [§3.7] 层同一口径。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Attack timeline` | 攻击时间线 | aria-label，h3 同句 | `apps/web/src/components/agentic/AgentTimeline.tsx:44` |
| `Contained, and it did nothing after` | 已遏制，之后没有任何动作 | `VERDICT.contained.label` | `apps/web/src/components/agentic/AgentTimeline.tsx:9` |
| `Contained, but it kept acting` | 已遏制，但它仍在活动 | `VERDICT.contained_but_kept_acting.label` | `apps/web/src/components/agentic/AgentTimeline.tsx:10` |
| `Decoys are not deployed here, so decoy touches cannot be shown.` | 此处未部署诱饵，因此无法显示诱饵触碰。 | 空态说明 | `apps/web/src/components/agentic/AgentTimeline.tsx:70` |
| `Loading the timeline…` | 正在加载时间线… | 加载态 | `apps/web/src/components/agentic/AgentTimeline.tsx:31` |
| `Not contained` | 未遏制 | `VERDICT.not_contained.label` | `apps/web/src/components/agentic/AgentTimeline.tsx:11` |
| `The agent and our response, on one clock` | 智能体与我们的响应，同一条时间轴 | h3 | `apps/web/src/components/agentic/AgentTimeline.tsx:46` |
| `The timeline could not be loaded.` | 无法加载时间线。 | 错误态（无 message） | `apps/web/src/components/agentic/AgentTimeline.tsx:37` |
| `The timeline could not be loaded: {detail}.` | 无法加载时间线：{detail}。 | 错误态（带 message） | `apps/web/src/components/agentic/AgentTimeline.tsx:36` |
| `agent` | 智能体 | 行动方标签 = 智能体 | `apps/web/src/components/agentic/AgentTimeline.tsx:78` |
| `first contained {duration} after it first acted, by which point it had reached {stage}` | 在它首次行动后 {duration} 完成首次遏制，彼时它已到达 {stage} | 处置时点整句 | `apps/web/src/components/agentic/AgentTimeline.tsx:53` |
| `h` | 小时 | **时长量词（小时）**，见附录注 | `apps/web/src/components/agentic/AgentTimeline.tsx:17` |
| `it reached {stage} and nothing contained it` | 它已到达 {stage}，而没有任何环节将其遏制 | 未处置整句 | `apps/web/src/components/agentic/AgentTimeline.tsx:61` |
| `machine speed` | 机器速度 | 速度徽标 | `apps/web/src/components/agentic/AgentTimeline.tsx:66` |
| `min` | 分钟 | **时长量词（分钟）**，见附录注 | `apps/web/src/components/agentic/AgentTimeline.tsx:16` |
| `no named stage` | 未命名阶段 | 阶段缺失回退 | `apps/web/src/components/agentic/AgentTimeline.tsx:55` |
| `s` | 秒 | **时长量词（秒）**，见附录注 | `apps/web/src/components/agentic/AgentTimeline.tsx:15` |
| `us` | 我方 | 我方（对侧 agent = 智能体） | `apps/web/src/components/agentic/AgentTimeline.tsx:78` |
| `A machine, not shown to reason` | 一台机器，未显现推理行为 | `ANSWER.automated.label` | `apps/web/src/components/agentic/AgentVerdict.tsx:10` |
| `Against` | 反证 | 反证小节 | `apps/web/src/components/agentic/AgentVerdict.tsx:68` |
| `Cannot tell` | 无法判断 | `ANSWER.inconclusive.label` | `apps/web/src/components/agentic/AgentVerdict.tsx:11` |
| `For` | 支持 | 支持小节 | `apps/web/src/components/agentic/AgentVerdict.tsx:67` |
| `Is this an AI agent?` | 这是 AI 智能体吗？ | aria-label + h3（两处同键） | `apps/web/src/components/agentic/AgentVerdict.tsx:32` |
| `Probably an AI agent` | 很可能是 AI 智能体 | `ANSWER.likely_ai_agent.label` | `apps/web/src/components/agentic/AgentVerdict.tsx:9` |
| `The verdict could not be loaded.` | 无法加载判定。 | 错误态（无 message） | `apps/web/src/components/agentic/AgentVerdict.tsx:51` |
| `The verdict could not be loaded: {detail}.` | 无法加载判定：{detail}。 | 错误态（带 message） | `apps/web/src/components/agentic/AgentVerdict.tsx:50` |
| `Weighing the evidence…` | 正在权衡证据… | 加载态 | `apps/web/src/components/agentic/AgentVerdict.tsx:43` |
| `What would change this` | 什么能改变这一判定 | h4 | `apps/web/src/components/agentic/AgentVerdict.tsx:71` |
| `Yes, an AI agent` | 是，AI 智能体 | `ANSWER.ai_agent.label` | `apps/web/src/components/agentic/AgentVerdict.tsx:8` |
| `Your own authorised test` | 您自己的授权测试 | `ANSWER.authorised_test.label` | `apps/web/src/components/agentic/AgentVerdict.tsx:12` |
| `AI service with no login by default` | 默认无需登录的 AI 服务 | `FACTOR_LABEL.ai_service_unauthenticated_by_default` | `apps/web/src/components/agentic/AgentExposurePanel.tsx:18` |
| `Agent-reachable exposure` | 智能体可达的暴露面 | aria-label | `apps/web/src/components/agentic/AgentExposurePanel.tsx:92` |
| `An attack agent sweeps your whole external surface in minutes and spends its time where a service answers without a login, takes a guessed password, or carries a vulnerability that is already being exploited. Each internet-facing asset is scored by that, and every point shows its reason.` | 攻击智能体能在几分钟内扫遍您的整个对外表面，并把时间花在这些地方：某个服务无需登录就会应答、接受猜出来的口令，或带有已被实际利用的漏洞。每一项互联网暴露资产都据此评分，每一点得分都会给出理由。 | 面板导语（整段一句键） | `apps/web/src/components/agentic/AgentExposurePanel.tsx:95` |
| `Could not read the exposure score: {detail}` | 无法读取暴露评分：{detail} | 错误态 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:99` |
| `EPSS 0.5 or more` | EPSS 0.5 及以上 | `FACTOR_LABEL.likely_exploitation`；EPSS 不译 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:25` |
| `No vulnerability findings are loaded, so these scores cover what each asset answers on and nothing about what it runs. Connect a vulnerability scanner to score exploited findings.` | 尚未加载任何漏洞发现，因此这些评分只覆盖每项资产对外应答的内容，完全不涉及它实际运行的组件。接入漏洞扫描器后即可对已被利用的漏洞计分。 | 无漏洞数据提示 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:127` |
| `Open attack surface discovery` | 打开攻击面发现 | 链接（`/easm`） | `apps/web/src/components/agentic/AgentExposurePanel.tsx:107` |
| `What an agent gets from reaching you` | 智能体触达您这里能得到什么 | h2 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:93` |
| `Why {value} scores {score}` | {value} 为什么得 {score} 分 | aria-label（原为模板串） | `apps/web/src/components/agentic/AgentExposurePanel.tsx:54` |
| `answered without a login (swept)` | 无需登录即可应答（已扫到） | `FACTOR_LABEL.confirmed_no_auth` | `apps/web/src/components/agentic/AgentExposurePanel.tsx:27` |
| `asset criticality` | 资产重要性 | `FACTOR_LABEL.asset_criticality` | `apps/web/src/components/agentic/AgentExposurePanel.tsx:26` |
| `critical CVSS` | CVSS 达严重级 | `FACTOR_LABEL.critical_cvss`；CVSS 不译 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:24` |
| `database listener` | 数据库监听端口 | `FACTOR_LABEL.database_listener` | `apps/web/src/components/agentic/AgentExposurePanel.tsx:21` |
| `exploited vulnerability` | 已被利用的漏洞 | `FACTOR_LABEL.exploited_vulnerability` | `apps/web/src/components/agentic/AgentExposurePanel.tsx:23` |
| `not in the asset inventory` | 不在资产清单中 | 资产未匹配 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:49` |
| `remote access` | 远程访问 | `FACTOR_LABEL.remote_access` | `apps/web/src/components/agentic/AgentExposurePanel.tsx:20` |
| `service with no login by default` | 默认无需登录的服务 | `FACTOR_LABEL.service_unauthenticated_by_default` | `apps/web/src/components/agentic/AgentExposurePanel.tsx:19` |
| `web or API` | Web 或 API | `FACTOR_LABEL.web_or_api` | `apps/web/src/components/agentic/AgentExposurePanel.tsx:22` |
| `{count} critical` | {count} 个严重 | P-07：严重 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:119` |
| `{count} high` | {count} 个高危 | P-07：高 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:120` |
| `{count} internet-facing asset` | {count} 个互联网暴露资产 | 单数臂 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:115` |
| `{count} internet-facing assets` | {count} 个互联网暴露资产 | 复数臂（成对提交） | `apps/web/src/components/agentic/AgentExposurePanel.tsx:115` |
| `{count} low` | {count} 个低危 | P-07：低 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:122` |
| `{count} matched to the asset inventory` | {count} 个已匹配到资产清单 | 匹配计数 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:123` |
| `{count} medium` | {count} 个中危 | P-07：中 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:121` |
| `AI attack agents: training lab` | AI 攻击智能体：训练实验室 | h1 | `apps/web/src/components/agentic/TrainingLab.tsx:209` |
| `All drills` | 全部演练 | 返回列表 | `apps/web/src/components/agentic/TrainingLab.tsx:233` |
| `Back to AI attack agents` | 返回 AI 攻击智能体 | 链接 | `apps/web/src/components/agentic/TrainingLab.tsx:218` |
| `Containment scenario` | 遏制场景 | `parts.scenario` + Choice legend | `apps/web/src/components/agentic/TrainingLab.tsx:55` |
| `Deciding evidence` | 决定性证据 | `parts.evidence` | `apps/web/src/components/agentic/TrainingLab.tsx:57` |
| `Drills on what an AI attack agent looks like and what to do about it. The scenarios are synthetic and say so; to replay your own closed incidents, use` | 演练 AI 攻击智能体是什么样、以及该如何应对。场景均为合成数据，并在界面上注明；若要复演您自己已关闭的事件，请使用 | 富文本片段（后接 `<Link>training mode</Link>`，见 §10.5） | `apps/web/src/components/agentic/TrainingLab.tsx:212` |
| `Evidence (tick what decided it)` | 证据（勾选起决定作用的项） | legend | `apps/web/src/components/agentic/TrainingLab.tsx:126` |
| `First action` | 首个动作 | `parts.action` + legend | `apps/web/src/components/agentic/TrainingLab.tsx:56` |
| `Is it an AI agent?` | 这是 AI 智能体吗？ | `parts.verdict` + legend | `apps/web/src/components/agentic/TrainingLab.tsx:54` |
| `Loading the drill…` | 正在加载演练… | 加载态 | `apps/web/src/components/agentic/TrainingLab.tsx:103` |
| `Loading the lab…` | 正在加载实验室… | 加载态 | `apps/web/src/components/agentic/TrainingLab.tsx:225` |
| `Score: {score} / 100` | 得分：{score} / 100 | 总分；`/100` 保留 | `apps/web/src/components/agentic/TrainingLab.tsx:67` |
| `Submit answers` | 提交答案 | 提交按钮 | `apps/web/src/components/agentic/TrainingLab.tsx:183` |
| `The drill could not be loaded.` | 无法加载演练。 | 错误态 | `apps/web/src/components/agentic/TrainingLab.tsx:102` |
| `The lab could not be loaded.` | 无法加载实验室。 | 错误态 | `apps/web/src/components/agentic/TrainingLab.tsx:223` |
| `Training scenario: synthetic data, written to teach.` | 训练场景：合成数据，为教学而写。 | P-12 演示声明 | `apps/web/src/components/agentic/TrainingLab.tsx:120` |
| `Your answers could not be scored: {detail}` | 无法为您的答案评分：{detail} | 错误态 | `apps/web/src/components/agentic/TrainingLab.tsx:188` |
| `Your result` | 您的结果 | aria-label | `apps/web/src/components/agentic/TrainingLab.tsx:63` |
| `best {score}/100` | 最佳 {score}/100 | 历史最佳 | `apps/web/src/components/agentic/TrainingLab.tsx:254` |
| `no answer` | 未作答 | 未作答回退（`show()`） | `apps/web/src/components/agentic/TrainingLab.tsx:60` |
| `not tried` | 未尝试 | 未尝试 | `apps/web/src/components/agentic/TrainingLab.tsx:255` |
| `nothing` | 无 | 空数组回退（`show()`） | `apps/web/src/components/agentic/TrainingLab.tsx:60` |
| `the answer could not be scored` | 该答案无法评分 | 无 Error 时的兜底 | `apps/web/src/components/agentic/TrainingLab.tsx:112` |
| `training mode` | 训练模式 | 链接（`/training`） | `apps/web/src/components/agentic/TrainingLab.tsx:214` |
| `{part}: {points}/{total} (you said {given}; the answer is {expected})` | {part}：{points}/{total}（您答 {given}；正确答案是 {expected}） | 分项结果整句 | `apps/web/src/components/agentic/TrainingLab.tsx:75` |
| `API endpoints nobody declared` | 无人申报的 API 端点 | h2 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:212` |
| `An agent finds the endpoints a team forgot by asking for them thousands of times a minute. These are the API endpoints your request logs saw in the last week, compared with the endpoints you say you serve. Undeclared ones, and ones an AI agent asked for, come first.` | 智能体每分钟请求成千上万次，正是这样找出团队早已忘记的端点。以下是您的请求日志在过去一周里看到的 API 端点，并与您声称自己提供的端点作对比。未申报的、以及曾被 AI 智能体请求过的排在前面。 | 面板导语 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:214` |
| `Close {prefix} at the edge for 24 h` | 在边缘封禁 {prefix} 24 小时 | 边缘封禁按钮；`24 h` 含时长量词（见附录注） | `apps/web/src/components/agentic/ShadowApisPanel.tsx:93` |
| `Closing…` | 正在封禁… | 进行态（B6b 复用同句） | `apps/web/src/components/agentic/ShadowApisPanel.tsx:92` |
| `Could not read shadow APIs: {detail}` | 无法读取影子 API：{detail} | 错误态 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:218` |
| `Declaring…` | 正在申报… | 进行态 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:82` |
| `Edge rule {state}.` | 边缘规则状态：{state}。 | 规则落地结果 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:42` |
| `Host for the document` | 文档所属主机 | input aria-label | `apps/web/src/components/agentic/ShadowApisPanel.tsx:170` |
| `Host, when the document names none` | 主机，文档未指明时使用 | input placeholder | `apps/web/src/components/agentic/ShadowApisPanel.tsx:169` |
| `Import an OpenAPI document` | 导入 OpenAPI 文档 | form aria-label | `apps/web/src/components/agentic/ShadowApisPanel.tsx:153` |
| `Import paths` | 导入路径 | 按钮 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:179` |
| `Importing…` | 正在导入… | 进行态 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:179` |
| `It is ours: declare it` | 这是我们自己的：申报它 | 按钮 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:82` |
| `Not done: {detail}` | 未执行：{detail} | 声明失败 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:103` |
| `Not measured: {detail}` | 未实测：{detail} | 未测量态 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:224` |
| `OpenAPI document` | OpenAPI 文档 | textarea aria-label | `apps/web/src/components/agentic/ShadowApisPanel.tsx:162` |
| `Paste an OpenAPI 3 or Swagger 2 document (JSON)` | 粘贴 OpenAPI 3 或 Swagger 2 文档（JSON） | textarea placeholder | `apps/web/src/components/agentic/ShadowApisPanel.tsx:161` |
| `Request URLs reached the lake, but none were API-shaped or sensitive paths.` | 请求 URL 已进入数据湖，但没有一条形如 API 或属于敏感路径。 | 空态 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:248` |
| `Shadow APIs` | 影子 API | aria-label | `apps/web/src/components/agentic/ShadowApisPanel.tsx:211` |
| `That is not JSON. Paste the OpenAPI document as JSON.` | 这不是 JSON。请把 OpenAPI 文档以 JSON 粘贴。 | 导入校验 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:126` |
| `Your API inventory is empty, so every endpoint reads as undeclared. Import your OpenAPI documents below, or declare an endpoint from its row.` | 您的 API 清单为空，因此每个端点都会显示为未申报。请在下方导入 OpenAPI 文档，或在对应行上申报该端点。 | 空台账提示 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:243` |
| `declared` | 已申报 | 端点状态 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:54` |
| `undeclared` | 未申报 | 端点状态 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:54` |
| `{added} added, {already} already declared, on {hosts}.` | 新增 {added} 个，{already} 个此前已申报，位于 {hosts}。 | 导入结果 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:134` |
| `{count} asked for by an AI agent` | {count} 个曾被 AI 智能体请求 | 智能体命中计数 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:238` |
| `{count} refused` | {count} 次被拒绝 | 拒绝计数 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:70` |
| `{count} request from an AI agent` | {count} 次来自 AI 智能体的请求 | 单数臂 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:63` |
| `{count} requests` | {count} 次请求 | 总请求计数 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:69` |
| `{count} requests from an AI agent` | {count} 次来自 AI 智能体的请求 | 复数臂（成对提交） | `apps/web/src/components/agentic/ShadowApisPanel.tsx:63` |
| `{count} sensitive` | {count} 个敏感 | 敏感计数 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:239` |
| `{count}+ sources` | {count}+ 个来源 | `+` 表"至少"，属键体 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:71` |
| `{shadow} of {total} endpoint undeclared` | {total} 个端点中有 {shadow} 个未申报 | 单数臂 | `apps/web/src/components/agentic/ShadowApisPanel.tsx:232` |
| `{shadow} of {total} endpoints undeclared` | {total} 个端点中有 {shadow} 个未申报 | 复数臂（成对提交） | `apps/web/src/components/agentic/ShadowApisPanel.tsx:233` |
| `Measuring readiness…` | 正在评估就绪度… | 加载态 | `apps/web/src/components/agentic/ReadinessPanel.tsx:27` |
| `Next: {step}` | 下一步：{step} | 下一步 | `apps/web/src/components/agentic/ReadinessPanel.tsx:61` |
| `Readiness against AI attack agents` | 针对 AI 攻击智能体的就绪度 | aria-label + h2 | `apps/web/src/components/agentic/ReadinessPanel.tsx:30` |
| `Readiness could not be measured.` | 无法评估就绪度。 | 错误态 | `apps/web/src/components/agentic/ReadinessPanel.tsx:26` |
| `{stage}, over {measured} of {total} dimensions measured` | {stage}，{total} 个维度中已测量 {measured} 个 | 就绪度摘要整句 | `apps/web/src/components/agentic/ReadinessPanel.tsx:40` |
| `internet-facing` | 互联网暴露 | `FACTOR_LABEL.internet_facing`（`:17` 定义，`:61` 的 `t2(FACTOR_LABEL[r.factor])` 渲染）；**收尾单 B 补登**：值不含空格且首字母小写，`scan_en.py` 与 harness 的 `map_values()` 双条件筛选把它从附录 A、TSV 与 `keys=` 计数一并漏掉——与 `{count} internet-facing asset`=互联网暴露资产 同根 | `apps/web/src/components/agentic/AgentExposurePanel.tsx:17` |

> 分账：本表 119 行 = 主表 `b6a_entries.tsv` 118 行 + 追加表 `b6a_addendum.tsv` 1 行（`internet-facing`，`map_values()` 盲区补登；附录 A 中该行归位在 `AgentExposurePanel.tsx` 小节，见 3.7a 口径要点）。

#### 3.7b 批次 B6b：agentic 攻击面与 AuthSweep 三面板（131 条，2026-12-31）

本批整文件接线三个组件：`ContainmentPanel.tsx`（98 条）、`AttackerViewPanel.tsx`（18 条）、`AuthSweepPanel.tsx`（15 条），登记 **131** 条（`answers without a login` 记在 `AttackerViewPanel.tsx`，`AuthSweepPanel.tsx` 同样渲染它）。

事实链（`b6b_verify.py` 逐 `t2` 调用点口径，落库后以 `--post-landing` 复跑，原始输出 `s2_verify_prelanding.txt`、`s4_post_landing.txt`）：实测 wired **154 处** = **151 个去重键**（本批新增 **131** + 复用已登记 **20**）+ 3 处跨调用重复（`Off`、`h` 各重复 1 次，`answers without a login` 跨两文件 1 次）。`UNCOVERED = 0`、`STALE-TSV = 0`、`PLACEHOLDER-BAD = 0`；`EXEMPT` 与 `PASS_THROUGH` 均为空（`b6b_mapscan.py`：三文件的映射表逐值核到三态，`MISSING = 0`、`UNCLASSIFIED = 0`）。落库后 `b6b_post_landing.py` 复核 131 行在 enFull/zhFull 双侧齐全、译文漂移 0、covered = 151。

计数算式：

```
131 = 98（ContainmentPanel）+ 18（AttackerViewPanel）+ 15（AuthSweepPanel）
151 = 131（新）+ 20（复用已登记）；154 处 = 151 + 3（跨调用重复）
37 = 131 条里含占位符的模板键；94 = 纯静态键
落库：enFull 2470 → 2601（+131）；zhFull 2470 → 2601（+131）
```

口径要点（与下文各行一一对应）：

- **两处 ctx 调用：一条新增、一条复用。** `never||expiry`（`ContainmentPanel.tsx` 的 `t2('never', undefined, 'expiry')`）是**新增** ctx 键——词表里只有大写 `Never||expiry`（`DelegationsPanel.tsx` 的过期列），键按字面匹配，两者不是一条；中文同取「永不过期」，§4.1 已补登。`Name||object` 是**复用**（`ContainmentPanel.tsx` 的测试名称输入框），沿用「名称」。
- **三对复数键成对落库，中文同值属预期。** `{contained} of {runs} live run contained`／`… live runs contained`、`{live} scenario live · …`／`{live} scenarios live · …`、`Baseline taken: {count} item. …`／`… items. …`——保留双臂是为了英文侧的三目选择不被破坏，中文无单复数故同译；harness 的 `PAIRS` 断言两臂都 wired 且都在表。
- **`{view}` 等 API 原值是数据面原值，保留并登记 polish 候选。** `{view}: {value}.` 的 `{view}` 取值是 `no auth`／`exposure`／`shadow api`，中文行渲染成「{view} 视图：{value}。」，与 §3.7a `Edge rule {state}.` 同一 EXEMPT 口径；`{view}` 的英文形态是否中文化（而非在组件里加映射）登记为后续 polish 候选。
- **`Require approval`=需要审批，审批分钟数族沿用 §3.3 审批口径。** `Require approval`=需要审批、`Approval waits`=审批等待、`Approval minutes for {label}`={label} 的审批等待分钟数、`Escalation minutes for {label}`={label} 的升级分钟数、`Block release minutes for {label}`={label} 的封禁解除分钟数——与 §3.3 的 `Actions awaiting approval`=待审批动作、`waiting for approval`=等待审批 同词根，minute 一律「分钟」（时长量词口径见 §3.7a）。
- **`Edge rules` 一族由字符串拼接改整句键（结构性修复记录）。** 原组件把「前缀 + 状态词 + 句点」拼成一句，接线时改成整句模板键（`{state}` 由 `rule.state.replace(/_/g, ' ')` 传入），中文才能按语序落成「边缘规则状态：{state}。」；同族还有 `Not removed: {detail}`／`Not closed: {detail}` 的冒号句式、`{state}, until {when}` 与 `{state}: {detail}` 两条（后者补一个中文词根「详情」，否则纯标点模板会被门禁 [7] 判成未翻译）。
- **`sweep` 按 §5 P-15 取狩猎侧「扫描」**（`Missing-login sweep`=缺登录扫描、`Run the sweep`=运行扫描）；`block` 分封禁动作与边缘封堵两面（与 §3.7a 「在边缘封禁 {prefix}」同动词族）；`probe`=探测与「扫描」分根，见 §5 P-26。
- **B6a 九条第二人称归一化（统一为「您」）。** 本批不引入新的第二人称（`An agent re-reads your surface…` 译为「智能体持续重读对外表面……」、`until you turn it on` 译为「在开启前」）；B6a 遗留的 9 条第二人称原形已按 §1.1 一次性归一为「您」，`zhFull.ts` 现无第二人称原形，本表 §3.7a 侧与 `b6a_entries.tsv` 同批同步。
- **顺带修正 §5 散文与 §3.x 表行的 zhFull 行号 15 处（11 行）。** refcheck 扩层（[2] 层升到 P-18..P-26）与整文件扫描暴露的 HEAD 既存漂移，逐条以「旧 ref 恰命中 1 行 + 目标行含字面量」锚定替换，并用写出该引用的提交复核原义（`7b9eef6bc`、`f31a70333`、`ecf14ddb7`、`80f1e1734`），涉及 §3.4c／§3.4d／§3.5c 表行与 §5 P-20／P-21／P-22 散文。
- **PowerShell 重定向的编码坑（备注）**：`check_i18n_full.py` 等脚本的 stdout 在 PowerShell 5.1 下用 `>`／`Tee-Object` 落盘默认是 UTF-16 LE，事后按文本比对会读成乱码；本批复跑一律显式 `Out-File -Encoding utf8`。

下表 131 行按落库顺序逐键生成（脚本 `s2_section.py`）：来源列取组件里该键字面量所在的行号（ctx 键按 base 句定位），并逐行断言「来源行含键字面量、`enFull.ts` 仍是身份行（ctx 键右侧=原句 `never`）、`zhFull.ts` 值等于 TSV 值」，与 `b6b_refcheck.py` 的 [1c] 层同一口径。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Preview` | 预览 | 预览｜§3.3 preview 语义面 | `apps/web/src/components/agentic/ContainmentPanel.tsx:18` |
| `Nothing runs.` | 不执行任何操作。 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:23` |
| `The plan is attached to the alert; nothing is touched.` | 方案只附到告警上，不触碰任何对象。 | 整句；词根 告警（§2 alert=告警） | `apps/web/src/components/agentic/ContainmentPanel.tsx:24` |
| `The chosen actions run, behind the approval if one is required.` | 所选动作会执行；若需要审批，则在审批之后执行。 | 整句；词根 审批（§3.3 审批口径） | `apps/web/src/components/agentic/ContainmentPanel.tsx:25` |
| `edited after signing; stands nothing down` | 签名后被编辑；不会停止任何遏制 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:208` |
| `scheduled` | 已排期 | 直译；无先例词根，未立 §5 条目 | `apps/web/src/components/agentic/ContainmentPanel.tsx:209` |
| `ended` | 已结束 | 直译；无先例词根，未立 §5 条目 | `apps/web/src/components/agentic/ContainmentPanel.tsx:213` |
| `ended early` | 提前结束 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:216` |
| `Ahead of the attacker` | 快于攻击者 | 攻击者｜**§5 P-26**（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/ContainmentPanel.tsx:415` |
| `Behind the attacker` | 慢于攻击者 | 攻击者｜**§5 P-26**（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/ContainmentPanel.tsx:416` |
| `Ran, touched nothing` | 已执行，未触及任何对象 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:417` |
| `Pace not measured` | 节奏未实测 | 整句；词根 实测（§3.7a not measured=未实测） | `apps/web/src/components/agentic/ContainmentPanel.tsx:418` |
| `in place` | 已就位 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:497` |
| `waiting for an analyst` | 等待分析员 | 整句；词根 分析员（§3.3 另一位分析员批准） | `apps/web/src/components/agentic/ContainmentPanel.tsx:498` |
| `previewed only` | 仅预览 | 整句；词根 预览（§3.3 preview 语义面） | `apps/web/src/components/agentic/ContainmentPanel.tsx:499` |
| `not placed` | 未放置 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:500` |
| `being removed` | 正在移除 | 整句；词根 移除（§3.3 移除） | `apps/web/src/components/agentic/ContainmentPanel.tsx:501` |
| `removed` | 已移除 | 移除｜§3.3 移除 | `apps/web/src/components/agentic/ContainmentPanel.tsx:502` |
| `removal waiting for an analyst` | 移除等待分析员 | 整句；词根 分析员（§3.3 另一位分析员批准） | `apps/web/src/components/agentic/ContainmentPanel.tsx:503` |
| `removal failed` | 移除失败 | 整句；词根 移除（§3.3 移除） | `apps/web/src/components/agentic/ContainmentPanel.tsx:504` |
| `Mode` | 模式 | 模式｜§3.7a Training mode=训练模式 同根 | `apps/web/src/components/agentic/ContainmentPanel.tsx:88` |
| `Actions for {label}` | {label} 的动作 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:108` |
| `Require approval` | 需要审批 | 整句；词根 需要审批（§3.3 审批口径） | `apps/web/src/components/agentic/ContainmentPanel.tsx:126` |
| `Approval waits` | 审批等待 | 整句；词根 审批等待（§3.3 Actions awaiting approval=待审批动作；waiting for approval=等待审批） | `apps/web/src/components/agentic/ContainmentPanel.tsx:129` |
| `Escalate to admins after` | 升级给管理员前等待 | 整句；词根 升级给管理员（§3.4 Escalate=升级；admin=管理员（§3.1b）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:146` |
| `Release blocks after` | 封禁解除前等待 | 解除｜**§5 P-26**（封禁的解除，刻意不取「释放」） | `apps/web/src/components/agentic/ContainmentPanel.tsx:165` |
| `Approval minutes for {label}` | {label} 的审批等待分钟数 | 整句；词根 审批分钟数（§3.3 审批 + min=分钟（§3.7a 时长量词）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:141` |
| `Escalation minutes for {label}` | {label} 的升级分钟数 | 整句；词根 升级分钟数（§3.4 Escalate=升级） | `apps/web/src/components/agentic/ContainmentPanel.tsx:159` |
| `Block release minutes for {label}` | {label} 的封禁解除分钟数 | 解除｜**§5 P-26**（封禁的解除，刻意不取「释放」） | `apps/web/src/components/agentic/ContainmentPanel.tsx:177` |
| `Not saved: {detail}` | 未保存：{detail} | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:197` |
| `Authorised tests` | 授权测试 | 整句；词根 授权测试（§3.7a Your own authorised test=您自己的授权测试） | `apps/web/src/components/agentic/ContainmentPanel.tsx:337` |
| `A red-team or purple-team run looks like the intrusion it rehearses. Register its networks, targets and window, and containment stands down for alerts inside that scope. The scope is signed when it is registered; a test edited afterwards stands nothing down.` | 红队或紫队的演练看起来与它所演练的入侵无异。登记其网络、目标与时间窗后，该范围内的告警将停止遏制。范围在登记时即签名；此后被编辑过的测试不会停止任何遏制。 | 红队／紫队｜**§5 P-26**（演练语境，不取「红蓝对抗」的「蓝队」） | `apps/web/src/components/agentic/ContainmentPanel.tsx:339` |
| `Tests could not be loaded: {detail}` | 无法加载测试：{detail} | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:343` |
| `{tester} · {sources} → {targets} · {starts} to {ends}` | {tester} · {sources} → {targets} · {starts} 至 {ends} | 整句；词根 目标（§3.4 目标） | `apps/web/src/components/agentic/ContainmentPanel.tsx:351` |
| `End now` | 立即结束 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:364` |
| `No tests registered.` | 尚未登记任何测试。 | 整句；词根 测试（§3.7a 授权测试） | `apps/web/src/components/agentic/ContainmentPanel.tsx:371` |
| `Not ended: {detail}` | 未结束：{detail} | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:375` |
| `Register an authorised test` | 登记授权测试 | 整句；词根 授权测试（§3.7a 授权测试） | `apps/web/src/components/agentic/ContainmentPanel.tsx:270` |
| `Tester` | 测试人 | 测试人｜授权测试表单字段 | `apps/web/src/components/agentic/ContainmentPanel.tsx:277` |
| `Source networks, e.g. 192.0.2.0/24` | 源网络，例如 192.0.2.0/24 | 整句；词根 源网络（授权测试表单字段，直译词根） | `apps/web/src/components/agentic/ContainmentPanel.tsx:280` |
| `Targets, e.g. web-*, staging.example.com` | 目标，例如 web-*、staging.example.com | 整句；词根 目标（§3.4 目标） | `apps/web/src/components/agentic/ContainmentPanel.tsx:287` |
| `Test name` | 测试名称 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:276` |
| `Source networks` | 源网络 | 整句；词根 源网络（授权测试表单字段，直译词根） | `apps/web/src/components/agentic/ContainmentPanel.tsx:281` |
| `Target patterns` | 目标模式 | 整句；词根 目标（§3.4 目标） | `apps/web/src/components/agentic/ContainmentPanel.tsx:288` |
| `Starts` | 开始时间 | 直译；无先例词根，未立 §5 条目 | `apps/web/src/components/agentic/ContainmentPanel.tsx:293` |
| `Ends` | 结束时间 | 直译；无先例词根，未立 §5 条目 | `apps/web/src/components/agentic/ContainmentPanel.tsx:297` |
| `Registering…` | 正在登记… | 直译；无先例词根，未立 §5 条目 | `apps/web/src/components/agentic/ContainmentPanel.tsx:306` |
| `Register test` | 登记测试 | 整句；词根 测试（§3.7a 授权测试） | `apps/web/src/components/agentic/ContainmentPanel.tsx:306` |
| `Not registered: {detail}` | 未登记：{detail} | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:310` |
| `Block on {target} releases {when}` | {target} 的封禁将于 {when} 解除 | 解除｜**§5 P-26**（封禁的解除，刻意不取「释放」） | `apps/web/src/components/agentic/ContainmentPanel.tsx:394` |
| `Block on {target} released` | {target} 的封禁已解除 | 解除｜**§5 P-26**（封禁的解除，刻意不取「释放」） | `apps/web/src/components/agentic/ContainmentPanel.tsx:399` |
| `Release of {target} waits for an analyst` | {target} 的解除等待分析员 | 解除｜**§5 P-26**（封禁的解除，刻意不取「释放」） | `apps/web/src/components/agentic/ContainmentPanel.tsx:401` |
| `Release of {target} previewed only` | {target} 的解除仅预览 | 解除｜**§5 P-26**（封禁的解除，刻意不取「释放」） | `apps/web/src/components/agentic/ContainmentPanel.tsx:403` |
| `Release of {target} failed: {detail}` | {target} 的解除失败：{detail} | 解除｜**§5 P-26**（封禁的解除，刻意不取「释放」） | `apps/web/src/components/agentic/ContainmentPanel.tsx:405` |
| `no detail` | 无详情 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:407` |
| `Block on {target} must be removed by hand` | {target} 的封禁需手工移除 | 整句；词根 封禁（§3.7a Close … at the edge=在边缘封禁…；封禁动作面） | `apps/web/src/components/agentic/ContainmentPanel.tsx:410` |
| `Faster than the attacker?` | 比攻击者更快吗？ | 攻击者｜**§5 P-26**（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/ContainmentPanel.tsx:437` |
| `Containment speed could not be loaded: {detail}` | 无法加载遏制速度：{detail} | 整句；词根 遏制（§5 P-23 containment=遏制（Contained=已遏制同根）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:429` |
| `Containment speed` | 遏制速度 | 整句；词根 遏制（§5 P-23 containment=遏制（Contained=已遏制同根）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:436` |
| `No live containment has run in {days} days. Each live run is set against the attacker's own pace: the time it takes to move from one stage of its attack story to the next.` | 最近 {days} 天没有执行过实际遏制。每次实际运行都对照攻击者自身的节奏衡量：即它从攻击经过的一个阶段推进到下一个阶段所需的时间。 | 攻击者｜**§5 P-26**（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/ContainmentPanel.tsx:441` |
| `{contained} of {runs} live run contained` | {runs} 次实际运行中有 {contained} 次已遏制 | 整句；词根 已遏制（§3.7a Contained=已遏制） | `apps/web/src/components/agentic/ContainmentPanel.tsx:448` |
| `{contained} of {runs} live runs contained` | {runs} 次实际运行中有 {contained} 次已遏制 | 整句；词根 已遏制（§3.7a Contained=已遏制） | `apps/web/src/components/agentic/ContainmentPanel.tsx:448` |
| `median {duration} from activity to contained` | 从活动到遏制的中位时长 {duration} | 整句；词根 已遏制（§3.7a Contained=已遏制） | `apps/web/src/components/agentic/ContainmentPanel.tsx:453` |
| `{ahead} of {measured} ahead of the attacker's pace` | {measured} 次中有 {ahead} 次快于攻击者节奏 | 攻击者｜**§5 P-26**（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/ContainmentPanel.tsx:458` |
| `attacker's pace not measured yet` | 攻击者节奏尚未实测 | 攻击者｜**§5 P-26**（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/ContainmentPanel.tsx:459` |
| `Contained in` | 遏制用时 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:465` |
| `Attacker per stage` | 攻击者每阶段 | 攻击者｜**§5 P-26**（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/ContainmentPanel.tsx:466` |
| `not contained` | 未遏制 | 整句；词根 已遏制（§3.7a Contained=已遏制） | `apps/web/src/components/agentic/ContainmentPanel.tsx:475` |
| `Edge rules` | 边缘规则 | 整句；词根 边缘规则（§3.7a Edge rule=边缘规则） | `apps/web/src/components/agentic/ContainmentPanel.tsx:610` |
| `At the edge` | 在边缘 | 整句；词根 边缘（§3.7a 边缘（在边缘封禁 {prefix}）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:611` |
| `Client fingerprint blocks (from an agent above) and virtual patches that close a path being exploited on one host until a fix ships. Both are Cloudflare custom rules, placed through the same approvals as any response action, and removed by the rule the edge returned.` | 客户端指纹封禁（由上游智能体下发）与虚拟补丁，用于在修复发布前封堵某台主机上正被利用的路径。两者都是 Cloudflare 自定义规则，与任何响应动作一样经同一套审批落地，并按边缘返回的规则移除。 | 虚拟补丁｜**§5 P-26 定版**（WAF 行业通用叫法，与 edge=边缘 同组） | `apps/web/src/components/agentic/ContainmentPanel.tsx:613` |
| `Edge rules could not be loaded: {detail}` | 无法加载边缘规则：{detail} | 整句；词根 边缘规则（§3.7a Edge rule=边缘规则） | `apps/web/src/components/agentic/ContainmentPanel.tsx:617` |
| `Fingerprint` | 指纹 | 指纹｜**§5 P-26 定版**；先例 GL:575 的 `fingerprint`=指纹 | `apps/web/src/components/agentic/ContainmentPanel.tsx:623` |
| `Virtual patch` | 虚拟补丁 | 虚拟补丁｜**§5 P-26 定版**（WAF 行业通用叫法，与 edge=边缘 同组） | `apps/web/src/components/agentic/ContainmentPanel.tsx:623` |
| `{state}, until {when}` | {state}，直到 {when} | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:629` |
| `{state}: {detail}` | {state}，详情：{detail} | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:627` |
| `Nothing placed at the edge.` | 边缘上尚未放置任何规则。 | 整句；词根 边缘（§3.7a 边缘（在边缘封禁 {prefix}）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:644` |
| `Not removed: {detail}` | 未移除：{detail} | 整句；词根 移除（§3.3 移除） | `apps/web/src/components/agentic/ContainmentPanel.tsx:648` |
| `Close a path at the edge` | 在边缘封堵路径 | 整句；词根 边缘（§3.7a 边缘（在边缘封禁 {prefix}）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:548` |
| `Host, e.g. shop.example.com` | 主机，例如 shop.example.com | 整句；词根 主机（§3.3 Host=主机） | `apps/web/src/components/agentic/ContainmentPanel.tsx:554` |
| `Path, e.g. /api/upload` | 路径，例如 /api/upload | 整句；词根 路径（§3.7a 导入路径/敏感路径 同根） | `apps/web/src/components/agentic/ContainmentPanel.tsx:555` |
| `Methods (all when empty)` | 方法（留空表示全部） | 整句；词根 方法（HTTP methods，直译词根） | `apps/web/src/components/agentic/ContainmentPanel.tsx:558` |
| `Why` | 理由 | 理由｜自由文本字段，取「理由」与 Reason=原因 分开 | `apps/web/src/components/agentic/ContainmentPanel.tsx:563` |
| `Path` | 路径 | 路径｜§3.7a 导入路径/敏感路径 同根 | `apps/web/src/components/agentic/ContainmentPanel.tsx:555` |
| `Methods` | 方法 | 方法｜HTTP methods，直译词根 | `apps/web/src/components/agentic/ContainmentPanel.tsx:559` |
| `Hours` | 小时数 | 小时数｜§3.7a h=小时（时长量词） | `apps/web/src/components/agentic/ContainmentPanel.tsx:570` |
| `Remove after` | 移除前等待 | 整句；词根 移除（§3.3 Remove=移除） | `apps/web/src/components/agentic/ContainmentPanel.tsx:565` |
| `(empty: until removed)` | （留空：直到手动移除） | 整句；词根 移除（§3.3 移除） | `apps/web/src/components/agentic/ContainmentPanel.tsx:574` |
| `Close this path` | 封堵此路径 | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:582` |
| `Not closed: {detail}` | 未封堵：{detail} | 整句直译 | `apps/web/src/components/agentic/ContainmentPanel.tsx:586` |
| `{live} scenario live · {preview} in preview · {off} off` | {live} 个场景在线 · {preview} 个处于预览 · {off} 个关闭 | 整句；词根 预览（§3.3 preview 语义面） | `apps/web/src/components/agentic/ContainmentPanel.tsx:663` |
| `{live} scenarios live · {preview} in preview · {off} off` | {live} 个场景在线 · {preview} 个处于预览 · {off} 个关闭 | 整句；词根 预览（§3.3 preview 语义面） | `apps/web/src/components/agentic/ContainmentPanel.tsx:663` |
| `Containment` | 遏制 | 遏制｜§5 P-23 containment=遏制（Contained=已遏制同根） | `apps/web/src/components/agentic/ContainmentPanel.tsx:682` |
| `Containment at machine speed` | 机器速度的遏制 | 整句；词根 机器速度的遏制（§3.7a machine speed=机器速度；containment=遏制（§5 P-23）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:683` |
| `An agent reaches its next stage in minutes. Each scenario below is off until you turn it on, runs only the actions you tick, and needs the deployment's alert-triggered playbooks switched on as well.` | 智能体几分钟内就能推进到下一阶段。下列每个场景在开启前均处于关闭状态，只运行已勾选的动作，并且还需要该部署中由告警触发的剧本一并开启。 | 整句；词根 剧本（§2 playbook=剧本） | `apps/web/src/components/agentic/ContainmentPanel.tsx:685` |
| `Containment settings could not be loaded: {detail}` | 无法加载遏制设置：{detail} | 整句；词根 遏制（§5 P-23 containment=遏制（Contained=已遏制同根）） | `apps/web/src/components/agentic/ContainmentPanel.tsx:689` |
| `Loading containment settings…` | 正在加载遏制设置… | 整句；词根 遏制（§5 P-23 containment=遏制） | `apps/web/src/components/agentic/ContainmentPanel.tsx:694` |
| `answers without a login` | 无需登录即可应答 | 整句；词根 登录（§3.7a 无需登录） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:8` |
| `high exposure` | 高暴露 | 整句；词根 暴露（§3.7a 暴露面/互联网暴露） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:9` |
| `undeclared endpoint` | 未申报端点 | 整句；词根 端点（§3.7a API 端点） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:10` |
| `Attacker's-eye view` | 攻击者视角 | 攻击者｜**§5 P-26**（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:72` |
| `Interval in hours` | 间隔小时数 | 整句；词根 间隔（§5 P-23 interval=轮询间隔 同根） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:92` |
| `Latest snapshot` | 最近一次快照 | 整句；词根 快照（§3.4 快照） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:130` |
| `What an agent would find, re-read on a schedule` | 智能体将会发现什么，按计划重读 | 重读｜**§5 P-26**（按计划重读同一批对外表面） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:73` |
| `An agent re-reads your surface continuously, so a service that starts answering without a login is found the day it appears. This re-reads the same surface (high exposure, services open without a login, undeclared endpoints an agent asked for) and raises an alert for each thing that was not there last time. It reads; it never attacks.` | 智能体持续重读对外表面，因此某项服务一旦开始无需登录即可应答，当天就会被发现。此功能重读同一批对外表面（高暴露、无需登录即开放的服务、智能体请求过的未申报端点），并对每一项上次不存在的对象上报告警。它只读取，从不发起攻击。 | 重读｜**§5 P-26**（按计划重读同一批对外表面） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:75` |
| `On` | 开启 | 开启｜与 Off=关闭 成对（§3.3） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:84` |
| `every` | 每 | 每｜间隔句的频度词 | `apps/web/src/components/agentic/AttackerViewPanel.tsx:86` |
| `Turn on` | 开启 | 整句；词根 开启（与 Turn off=关闭 成对） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:99` |
| `Take a snapshot now` | 立即取一次快照 | 整句；词根 快照（§3.4 快照） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:102` |
| `Baseline taken: {count} item. Changes from here raise alerts.` | 基线已建立：{count} 项。此后发生变化都会上报告警。 | 整句；词根 基线（§3.4 no baseline=无基线） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:111` |
| `Baseline taken: {count} items. Changes from here raise alerts.` | 基线已建立：{count} 项。此后发生变化都会上报告警。 | 整句；词根 基线（§3.4 no baseline=无基线） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:112` |
| `{added} new (an alert each), {gone} gone, {items} in all.` | 新增 {added} 项（各报一条告警），消失 {gone} 项，共计 {items} 项。 | 整句；词根 告警（§2 alert=告警） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:115` |
| `{view}: {value}.` | {view} 视图：{value}。 | 整句直译 | `apps/web/src/components/agentic/AttackerViewPanel.tsx:122` |
| `No snapshot yet. The first one is the baseline and raises nothing.` | 尚无快照。第一次快照即为基线，不会上报任何内容。 | 整句；词根 快照（§3.4 快照） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:127` |
| `The latest snapshot found nothing an agent would reach first.` | 最近一次快照没有发现智能体会优先触达的内容。 | 整句；词根 快照（§3.4 快照） | `apps/web/src/components/agentic/AttackerViewPanel.tsx:139` |
| `asks for a login` | 要求登录 | 整句；词根 登录（§3.7a 无需登录） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:9` |
| `did not answer` | 未应答 | 整句直译 | `apps/web/src/components/agentic/AuthSweepPanel.tsx:10` |
| `answered as something else` | 以其他身份应答 | 整句直译 | `apps/web/src/components/agentic/AuthSweepPanel.tsx:11` |
| `not probed` | 未探测 | 探测｜**§5 P-26**（与 §5 P-15 的 sweep=扫描 分根） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:12` |
| `Missing-login sweep` | 缺登录扫描 | 整句；词根 扫描（§5 P-15 狩猎侧 sweep=扫描） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:68` |
| `Services that answer without a login` | 无需登录即可应答的服务 | 整句；词根 登录（§3.7a 无需登录） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:69` |
| `For each port discovery found open where a service with no login by default listens ({services}), the sweep asks one read-only question without a credential. It never tries a password and never probes a private address.` | 对资产发现中每个已被确认开放、且由默认无需登录的服务所监听的端口（{services}），扫描都会在不携带凭据的情况下提出一个只读问题。它从不尝试口令，也从不探测私网地址。 | 探测｜**§5 P-26**（与 §5 P-15 的 sweep=扫描 分根） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:72` |
| `Active probing is off for this deployment, so the scores above use what usually listens on each port. An operator turns it on with AISOC_EASM_ACTIVE_SCAN_ENABLED.` | 此部署未启用主动探测，因此上述评分采用的是各端口通常监听的服务。运维人员可用 AISOC_EASM_ACTIVE_SCAN_ENABLED 开启。 | 整句；词根 端口（§3.7a 端口 同根） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:78` |
| `Asking…` | 正在询问… | 直译；无先例词根，未立 §5 条目 | `apps/web/src/components/agentic/AuthSweepPanel.tsx:89` |
| `Run the sweep` | 运行扫描 | 整句；词根 扫描（§5 P-15 狩猎侧 sweep=扫描） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:89` |
| `Nothing to ask: discovery has recorded no open port that one of these services listens on.` | 没有可询问的对象：资产发现未记录到这些服务所监听的任何开放端口。 | 整句；词根 资产发现（§3.7a Open attack surface discovery=打开攻击面发现） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:51` |
| `{checked} checked, {open} answered without a login.` | 已检查 {checked} 个，其中 {open} 个无需登录即可应答。 | 整句；词根 登录（§3.7a 无需登录） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:52` |
| `{count} more were over the limit.` | 另有 {count} 个超出上限。 | 整句直译 | `apps/web/src/components/agentic/AuthSweepPanel.tsx:54` |
| `The sweep did not run: {detail}` | 扫描未运行：{detail} | 整句；词根 扫描（§5 P-15 狩猎侧 sweep=扫描） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:100` |
| `No sweep has run for this tenant yet.` | 此租户尚未运行过扫描。 | 整句；词根 租户（§2 tenant=租户） | `apps/web/src/components/agentic/AuthSweepPanel.tsx:120` |
| `never\|\|expiry` | 永不过期 | ctx 键：base=`never`；§4.1 补登，值与 `Never\|\|expiry` 同 | `apps/web/src/components/agentic/ContainmentPanel.tsx:153` |

#### 3.7c 批次 B6c：agentic 暴露与简报两面板（59 条，2027-01-01）

本批整文件接线两个组件：`ExposedSecretsPanel.tsx`（24 条）、`ExecutiveBriefing.tsx`（35 条），登记 **59** 条。

事实链（`b6c_verify.py` 逐 `t2` 调用点口径，落库后以 `b6c_post_landing.py` 复跑，原始输出 `s4_post_landing.txt`）：实测 `t2` 调用点 **70 处**（`ExposedSecretsPanel.tsx` 23 + `ExecutiveBriefing.tsx` 47），去重后 **65 个键**（`ExposedSecretsPanel.tsx` 26 + `ExecutiveBriefing.tsx` 39，两文件无交集）= 本批新增 **59** + 复用已登记 **6**（`Back to AI attack agents`、`Contained`、`Not contained`、`Not measured`、`Reading…`、`alert`）。`UNCOVERED = 0`、`STALE-TSV = 0`、`PLACEHOLDER-BAD = 0`；`EXEMPT` 与 `PASS_THROUGH` 均为空（`b6c_mapscan.py`：两文件的映射表逐值核到三态，`MISSING = 0`、`UNCLASSIFIED = 0`）。

计数算式：

```
59 = 24（ExposedSecretsPanel）+ 35（ExecutiveBriefing）
65 = 59（新）+ 6（复用已登记）；70 处调用点 = 23 + 47
16 = 59 条里含占位符的模板键；43 = 纯静态键
0 = ctx 键（本批无新增 ctx，也无需 base 句处理）
落库：enFull 2601 → 2660（+59）；zhFull 2601 → 2660（+59）
```

落库与测试：`b6c_add_entries.py` 读 TSV 写两侧词表（无内嵌值），落库前 4 条「未落库态」的 vitest 红在落库后逐条转绿（`--reporter=verbose`，2 文件 6 用例全绿，`s5_g4b_vitest_verbose.txt`），测试文件一字未改。

口径要点（与下文各行一一对应）：

- **`{detail}` 错误句族统一（B6b 口径延续）。** `Not sent: {detail}`／`Could not read: {detail}` 走 B6b 的「动词 + 全角冒号 + {detail}」句式。例外是 `The briefing could not be built{detail}. Nothing is shown in its place.`：它的 `{detail}` 值自带半角冒号前缀（`error instanceof Error ? ': msg' : ''`），模板里**不再写冒号**；该值可为**空串**，命中后渲染成「无法生成简报。此处不显示任何替代内容。」，不吞词。
- **`Last {days} days` 模板句取代逐周期键。** 原实现按周期各写一键（`Last 7 days`／`Last 30 days`／`Last 90 days`），本批改为一个模板键 `Last {days} days`（`days` 取 7／30／90），一个键覆盖三个周期；已注册的 `Last 7 days`=最近 7 天 本件**不再使用**（键仍在词表里，`Last 24 hours`=最近 24 小时 属 B6d 范围）。
- **时长用整句模板 `{count} seconds`／`{count} minutes`／`{count} hours`。** 三个键须**逐字等于**组件文本（组件按量级选句），不复用 §3.7a 的 `s`／`min`／`h` 量词键——那是纯单位后缀，这里是整句；中文分别为「{count} 秒／分钟／小时」。
- **复数在中文侧消失，成对／多臂键保留英文三目选择。** `{reachable} of {open} open secrets reachable by an agent · …` 这类键内英文用 `secret(s)` 三目选择或多臂拼接，中文无单复数故同译；保留原形是为了英文侧的选择逻辑不被破坏，与 §3.7a／§3.7b 的 `PAIRS` 口径一致。
- **`OUTCOME` 的五个状态值是映射表解引用（非调用点字面量）。** 键字面量写在 `ExposedSecretsPanel.tsx:11-17` 的 `OUTCOME` 映射声明里，`:100` 的 `t2(OUTCOME[result.status])` 是唯一调用点；本表与 `enFull.ts` 的 `// source:` 均指向映射声明行，`b6c_inventory.md` 附录 A 记的是 `:100` 调用点——两者指同一处接线。该映射经 `b6c_mapscan.py` 逐值核到 `WHOLE_MAP` 三态（`04_mapscan.txt`：text 值 5 个全部命中，`MISSING = 0`）。
- **`ExecutiveBriefing.tsx:160` 的片段键 `The furthest an uncontained agent got:` 是特殊形态。** 结构是「片段键 + `<span>` 阶段节点 + 句点」，占位符插不进 React 节点，故保留片段键；与 §3.7a `TrainingLab.tsx:212` 同类，登记为后续 polish 候选，不在本批拆句。
- **表外词由既有定版承接。** 本批未新增 §5 决策条目；`attacker`=攻击者 走 **§5 P-26**，`critical`=严重 走 **§5 P-07**，`secret`=凭据、`exposure`=暴露、`readiness`=就绪度、`authorised test`=授权测试 取自 §3.7a／§3.7b 既有条目或 `zhFull.ts` 先例。

下表 59 行按落库顺序逐键生成（脚本 `s1_gen_section.py`）：依据列取 `b6c_inventory.md` 附录 A 的「词根与依据」列，来源列取组件里该键字面量所在的行号（与 `enFull.ts` 的 `// source:` 注释逐条比对相等），并逐行断言「来源行含键字面量、`enFull.ts` 仍是身份行、`zhFull.ts` 值等于 TSV 值」，与 `b6c_refcheck.py` 的 [1d] 层同一口径。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `No verb here takes this kind away; rotate it at its provider.` | 此处没有可收回此类凭据的动作；请到提供方处轮换。 | secret=凭据（§3.7 区口径）；verb=动作 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:29` |
| `Take away {secret} {number}` | 收回 {secret} {number} | take away=收回；aria-label | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:56` |
| `Target for alert {number}` | 告警 {number} 的目标 | alert=告警（§2） | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:68` |
| `{field} for alert {number}` | 告警 {number} 的 {field} | 参数名保持 API 原值 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:77` |
| `Sending…` | 发送中… | 进行时加载态；`…` 原样 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:88` |
| `{capability} on {vendor}` | 在 {vendor} 上执行 {capability} | 枚举原值进占位符（B6b `{view}` 口径） | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:89` |
| `Cannot be undone.` | 此操作无法撤销。 | 不可逆提示 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:94` |
| `No {vendor} integration yet.` | 尚未接入 {vendor}。 | integration=接入 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:96` |
| `Taken away.` | 已收回。 | `OUTCOME.executed` | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:12` |
| `Accepted by the provider; the outcome is not known yet.` | 提供方已接受；结果尚不可知。 | `OUTCOME.awaiting_completion` | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:13` |
| `Waiting for an analyst to approve it.` | 正在等待分析员审批。 | `OUTCOME.pending_approval`；analyst=分析员、approve=审批（§3.7b） | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:14` |
| `Previewed only: this tenant does not let actions execute.` | 仅预览：此租户不允许执行动作。 | `OUTCOME.dry_run`；previewed only=仅预览（§3.7b） | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:15` |
| `No integration for this provider is configured.` | 未配置该提供方的集成。 | `OUTCOME.no_integration` | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:16` |
| `Not sent: {detail}` | 未发送：{detail} | 冒号句式同 B6b `Not saved: {detail}` | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:105` |
| `Exposed secrets` | 已暴露凭据 | section aria-label；exposure=暴露 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:132` |
| `Exposed secrets an agent can find` | 智能体能找到的已暴露凭据 | h2；agent=智能体 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:133` |
| `An agent's first minutes go on reading what is public. This reads your GitHub organisation's open secret-scanning alerts (GitHub is asked not to send the secrets themselves) and puts first the ones an agent can reach: leaked in public, or still accepted by the provider.` | 智能体最初几分钟都在阅读公开信息。这里读取您 GitHub 组织未关闭的凭据扫描告警（已要求 GitHub 不发送凭据本身），并优先列出智能体能触达的告警：在公开渠道泄露，或仍被提供方接受。 | 第二人称统一「您」（§1.1）；secret-scanning=凭据扫描 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:136` |
| `Read secret-scanning alerts` | 读取凭据扫描告警 | form aria-label | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:141` |
| `GitHub organisation` | GitHub 组织 | placeholder + aria-label 同句，一 key 两处 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:149` |
| `Read alerts` | 读取告警 | 按钮（read=读取，与 `Reading…`=正在读取… 同根） | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:159` |
| `Could not read: {detail}` | 读取失败：{detail} | §1.4 错误句模板 + 全角冒号（§1.2.8） | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:164` |
| `The alerts were not read ({status}): {reason}. This is not a statement that nothing is exposed.` | 未读取到告警（{status}）：{reason}。这不代表没有任何暴露。 | status/reason 为 API 原值；“不是什么都没暴露”保留否定语义 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:169` |
| `{reachable} of {open} open secrets reachable by an agent · {leaked} leaked in public · {active} still accepted · {containable} can be taken away from here` | {open} 条未关闭凭据告警中 {reachable} 条可被智能体触达 · {leaked} 条在公开渠道泄露 · {active} 条仍被接受 · {containable} 条可在此收回 | 英文 `secret(s)` 三目单复数在中文侧消失（同 B6a 复数键口径）；`·` 原样 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:179` |
| `No open secret-scanning alerts in {org}.` | {org} 中没有未关闭的凭据扫描告警。 | 空态 | `apps/web/src/components/agentic/ExposedSecretsPanel.tsx:190` |
| `{count} seconds` | {count} 秒 | 时长量词（§3.7a 附录注口径的整句版） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:13` |
| `{count} minutes` | {count} 分钟 | 同上 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:14` |
| `{count} hours` | {count} 小时 | 同上 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:15` |
| `AI attack agents: executive briefing` | AI 攻击智能体：管理层简报 | AI attack agents=AI 攻击智能体（`Back to AI attack agents` 先例）；executive briefing=管理层简报、briefing=简报 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:52` |
| `Every figure is counted from this tenant's rows. Anything that could not be measured says so.` | 每个数字都按本租户的数据行统计。任何无法实测的项目都会如实说明。 | measured=实测（`Not measured`=未实测） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:55` |
| `Period` | 统计周期 | sr-only 标签 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:63` |
| `Last {days} days` | 最近 {days} 天 | 与 `Last 7 days`=最近 7 天 同根；改模板后 7/30/90 一个键且 `Last 90 days` 不再漏 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:71` |
| `Copy as text` | 复制为文本 | 按钮 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:82` |
| `Download` | 下载 | 按钮（词表侧只有 `Download .md`/`Download PDF`，键不同，本条为新增） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:90` |
| `Print` | 打印 | 按钮 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:97` |
| `Building the briefing…` | 正在生成简报… | 加载态 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:103` |
| `The briefing could not be built{detail}. Nothing is shown in its place.` | 无法生成简报{detail}。此处不显示任何替代内容。 | `{detail}` 带半角冒号前缀，故模板里不再写冒号 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:106` |
| `Were we attacked by AI agents?` | 我们是否遭到 AI 智能体攻击？ | aria-label + h2 同句 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:114` |
| `AI attack agents` | AI 攻击智能体 | Figure 标签 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:120` |
| `Confirmed by behaviour` | 经行为确认 | behaviour=行为（§2） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:124` |
| `Automated, not reasoning` | 自动化，未显现推理 | 与 B6a `A machine, not shown to reason`=一台机器，未显现推理行为 同根 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:125` |
| `Our own authorised tests` | 我方自己的授权测试 | authorised test=授权测试（§3.7b） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:126` |
| `Did we stop them?` | 我们是否阻止了它们？ | section aria-label（h2 是长句，故意分键） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:130` |
| `Did we stop them, and how fast?` | 我们是否阻止了它们，速度如何？ | h2 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:132` |
| `Median time to contain` | 遏制耗时中位数 | median=中位数（既有先例）；contain=遏制 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:146` |
| `Faster than the attacker` | 快于攻击者 | attacker=攻击者（**§5 P-26**）；与 `Ahead of the attacker`=快于攻击者 同根 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:150` |
| `The furthest an uncontained agent got:` | 未被遏制的智能体最远到达： | **片段键** + `<span>` 阶段 + 句点（保留红色强调） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:160` |
| `What would an AI agent reach first?` | AI 智能体会最先触达什么？ | aria-label + h2 同句 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:166` |
| `Critical exposure` | 严重暴露 | critical=严重（**§5 P-07**） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:174` |
| `High exposure` | 高暴露 | 与 B6b `high exposure`=高暴露 同根；大小写不同故新键 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:177` |
| `Assets scored` | 已评分资产 | asset=资产、scored=已评分 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:178` |
| `Not measured: no exposed asset has been discovered and scored. Run attack surface discovery to fill this in.` | 未实测：尚未发现并评分任何暴露资产。请运行攻击面发现来填充此项。 | attack surface discovery=攻击面发现 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:190` |
| `Are our own AI tools a way in?` | 我方自己的 AI 工具是入口吗？ | aria-label + h2 同句 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:195` |
| `AI tools nobody reviewed` | 无人审查的 AI 工具 | review=审查 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:200` |
| `Refused but still running` | 已拒绝但仍在运行 | 状态描述 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:201` |
| `Attempts to instruct our triage agent` | 试图指示我方研判智能体的尝试 | triage=研判（§2 untriaged=未研判 同根）；instruct=指示 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:203` |
| `How ready are we?` | 我方就绪度如何？ | aria-label + h2 同句；readiness=就绪度（§3.7a） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:209` |
| `Readiness {score}/100 ({stage}), over {measured} of {total} dimensions measured.` | 就绪度 {score}/100（{stage}），{total} 个维度中已测量 {measured} 个。 | 与 §3.7a `{stage}, over {measured} of {total} dimensions measured`=… {total} 个维度中已测量 {measured} 个 同句式 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:212` |
| `Decisions` | 决策 | aria-label + h2 同句 | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:230` |
| `None this period.` | 本周期内没有。 | 空态；period=周期（同 #30 词根） | `apps/web/src/components/agentic/ExecutiveBriefing.tsx:241` |

#### 3.7d 批次 B6d：agentic 行动方视图（121 条，2027-01-01）

本批整文件接线一个组件：`AgenticActorsView.tsx`（819 行），登记 **121** 条（NEW 103 + REUSE 18）；agentic 区 12 个非测试组件至此全部覆盖（见 §3.7 区头）。

事实链（`b6d_scan.py` 盘点 → `b6d_verify.py` 逐 `t2` 调用点口径，落库后以 `--post-landing` 复跑；原始输出 `07_recount.txt`、`09_post_landing.txt`、`10_vitest_verbose.txt`）：实测 `t2` 调用点 **109 处**，字面量接线 **111 次**（**106 个**去重字面量键），另有 **5 处**映射解引用、**15 个**只在映射/数组声明里出现的键，合计 **121 个去重键** = 本批新增 **103** + 复用已登记 **18**。文本层朴素统计 `t2(` 子串得 **120 行**（`useT2(` 经大小写折叠一并计入；区分大小写则 **105 行**），与上述 **109 处**调用点的差额 **11 行**全部来自口径而非漏算：**15 行** `const t2 = useT2();` 声明行误匹配（+15），**4 处**一行多调用（组件 185／255／474／526 行的三元与内联双调用）在文本层只占 1 行（-4），15 - 4 = 11。`UNCOVERED = 0`、`wired literals outside the TSV = 0`、`STALE-TSV = 0`、`PLACEHOLDER-BAD = 0`。落库后 [5] 层 **121 行 0 问题**（`new 103, reuse 18`）、[6] 层 enFull／zhFull **各 0 个键登记两次**；`check_i18n_full.py` **2763/2763 exit 0**、`npx tsc --noEmit` **0 error**、`npx vitest run --reporter=verbose AgenticActorsView t2` **3 文件 52 用例全绿**，测试文件一字未改。

计数算式：

```
121 = 103（新）+ 18（复用已登记）
121 = 106（t2 字面量键）+ 15（只在映射/数组声明里出现的键）
109 处 t2 调用点 = 104（字面量调用点）+ 5（映射解引用调用点）；字面量接线 111 次
22 = MODE_LABEL 3 + outcome 8 + STATUS_LABEL 3 + WINDOWS 3 + 合计标签 5（映射/数组声明值总数）
7 = 成对复数键对数；6 = 片段键组（5 组建键 + 1 组数据加标点不立键）
落库：enFull 2660 → 2763（+103）；zhFull 2660 → 2763（+103）
```

缺陷与处置记录（本批特有，三项）：

- **`Status` 键重复登记（真缺陷，也是「净增 103 而非 104」的根因）。** HEAD 在 `enFull.ts:232` 已有**裸标识符键** `Status: 'Status',`（`zhFull.ts:120` 同形，值「状态」，来源 `UsersView.tsx:444`；`:229-231` 是它的 source／also 注释），追加块又写了一份**带引号**的 `'Status': 'Status',`——同一对象字面量出现两个同名属性，运行时后者覆盖前者、值相同，渲染上看不出来，只有键数暴露：修前快照 `07a` 报 duplicate keys = `['Status']`、occurrences 2764 / unique 2763、TSV NEW 104 与增量 103 不符、`AGREE False`。早期排查之所以判成「HEAD 没有」，是用 `'Status':`（带引号）去检索裸标识符键。处置：删除追加块的 `// source:` + `'Status': ...` 两行，在该条 HEAD 既有条目的 also 链补 `//   also: .../AgenticActorsView.tsx:446`（沿用 `:230` 的 also 先例，不重写既有身份行），TSV 该行 NEW → REUSE。修后 `07b`：duplicate keys 0、occurrences = unique = 2763、三处计数皆 103、`AGREE True`。
- **verifier 两处口径缺陷（先修脚本，再让「0 问题」有意义）。** 一是 ENTRY 正则只认带引号的键，删掉重复项后会把 `Status` 判成 `MISSING-EN`，已改为同时接受裸标识符键（与门禁 `parse_catalogue` 口径一致）；二是它把「源注释必须等于 `// source: 本组件:行号`」套用到全部 121 行，17 行 REUSE 因此全报 `SOURCE-DRIFT`，已按 state 分流——NEW 要求源注释精确指向本组件行号，REUSE 不要求指向本组件但仍断言 EN 身份行、zh 值等于 TSV、键字面量确在组件内、条目自带 `// source:` 溯源（这是收紧而非放松：修前 REUSE 行的断言被噪音盖住）。同时新增 **[6] 同一目录重复登记检测器**，专防上一条那类缺陷复发。
- **`zhFull.ts` 区头补齐（R1b）。** 前任落库漏了中文侧批次区头，已按 B6b `:2732`／B6c `:2865` 同层级同格式补 `  // ── 批次 B6d：agentic 行动方视图（2027-01-01）`（现 `:2926`，条目自 `:2927` 起）。

口径要点（与下文各行一一对应）：

- **术语沿用，另有五条新词根先补 §5 再翻译。** `agent`=智能体、`attacker`=攻击者（**§5 P-26**）、`critical`=严重（**§5 P-07**）、`secret`=凭据、`severity`=高危／中危／低危、`untriaged`=未研判 均走既有定版；本批新词 `actor`=行动方、`decoy`=诱饵、`honeytoken`=蜜罐令牌、`tempo`=节奏、`story`=攻击经过 已按附录「先补表，再翻译」的规则登记进 **§5 P-27**（行内用词与表内逐条对应）。
- **`{kind}` 类 API 原值进占位符，不另立映射。** `Block this client's {kind} at the edge` 的 `{kind}` 取 `actor.tls_kind.toUpperCase()`（`ja4`／`JA4` 因此是两条键，键面不合并），`highest {severity}` 取告警严重级别枚举，`Score {score}` 取 `toFixed(2)`，`{start} to {end}` 取 `when()` 结果——口径同 §3.7a `Edge rule {state}.` 与 §3.7b `{view}: {value}.` 的 EXEMPT 先例。
- **错误句族的两种 `{detail}` 形态并存。** `Not added: {detail}`／`Not blocked: {detail}`／`Decoy coverage could not be loaded: {detail}`／`Framework coverage could not be loaded: {detail}`／`Sources could not be loaded: {detail}` 走「动词 + 全角冒号 + {detail}」；`Alerts could not be loaded{detail}.` 与 `Behaviours could not be loaded{detail}.` 的 `{detail}` 值自带半角冒号前缀（`error instanceof Error ? ': ' + message : ''`），模板里**不再写冒号**、且可为空串（§3.7c 口径）。
- **`WINDOWS` 改模板键（B6c 同款）。** 原按周期各写一键，本批把 24 小时臂改为 `Last {count} hours`（count=24）并保留 `Last {days} days`（days=7／30），一个键覆盖一族；已登记 `Last 24 hours`=最近 24 小时、`Last 7 days`=最近 7 天、`Last 30 days`=最近 30 天 三条随本批转为惰性（键仍在词表，不再渲染）。
- **映射／数组解引用 5 处，15 个键的字面量只写在声明里。** `WINDOWS`（`:40-44`）、`MODE_LABEL`（`:46-50`）、`outcome`（`:237-246`）、`STATUS_LABEL`（`:405-409`）、合计标签数组（`:767-775`）——调用点只解引用：`:60` 的 `t2(MODE_LABEL[mode])`、`:259` 的 `t2(outcome[result.state])`、`:456` 的 `t2(STATUS_LABEL[t.status])`、`:736` 的 `t2(w.label, w.values)`、`:777` 的 `t2(label)`，与 §3.7c `OUTCOME` 同类；`MODE_STYLE`（`:52-56`）是类名映射，不属文案（§6.7）。
- **片段键 6 组，5 组建键、1 组不立键。** 占位符插不进 React 节点，句子被标签切成前后段：`:263` + `<span>{tls_fingerprint}</span>` + `:265`；`:433` + `<a>` + `:435`（链接文案）+ `:438`（`, read {retrieved}. …`）；`:526`（`Plant one from` + `<Link>Honeytokens</Link>`）+ `:527`（句点键 `.`）；`:669` + `<Link>Connectors</Link>` + `:673`（`page.`）；`:679` + `<a>` + `:686` + `:688`（句点键 `.`）。第 6 组 `{framework.name} ({framework.id})`（`:421`）与 `{d.kind.replace('_', ' ')}`（`:546`）是数据加标点，**不立键**（§6）。句点一律走既有键 `.`→`。`（air-gap 句先例，门禁 [7] 的值豁免已具）。
- **成对复数键 7 对，中文同值属预期。** `{count} address`／`addresses behind one {kind} fingerprint`、`{count} alert`／`alerts`、`{count} story`／`stories`、`{count} rule`／`rules`、`{gap} gap`／`gaps`、`… important asset`／`assets would have none beside them.`、`… fake win`／`fake wins`——保留双臂是为了英文侧的三目选择不被破坏，中文无单复数故同译（§3.7a／§3.7b 的 `PAIRS` 口径）；其中 `{count} alert`／`alerts`、`{count} rules` 两对的臂在前序批次已登记，本批只复用。

下表 121 行按落库顺序逐键生成（脚本 `b6d_gen_3_7d.py`）：依据列取 `b6d_inventory.tsv` 的「依据」列（行号按当前组件复核修正 2 处：`AI agent` 的 ModeBadge 渲染点 `:60`、`Status` 的 `enFull.ts:232`／`UsersView.tsx:444`），来源列取组件里该键字面量所在的行号（NEW 行与 `enFull.ts` 的 `// source:` 注释逐条比对相等，REUSE 行按组件现文重定位），并逐行断言「来源行含键字面量、`enFull.ts` 仍是身份行、`zhFull.ts` 值等于 TSV 值」，与 `b6d_refcheck.py` 的 [3.7d] 层同一口径。18 行 REUSE 行按 §3.7c 的复用口径登记：条目在前序批次已落库、`zhFull.ts` 同值、本批不改译文，依据列标注复用出处与复用点。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Last {count} hours` | 最近 {count} 小时 | WINDOWS 选项模板（B6c `Last {days} days` 同款，本批把 24 小时臂改为模板） | `apps/web/src/components/agentic/AgenticActorsView.tsx:41` |
| `AI agent` | AI 智能体 | MODE_LABEL.agentic（映射声明 :46，渲染在 ModeBadge :60）；agent=智能体（§2） | `apps/web/src/components/agentic/AgenticActorsView.tsx:47` |
| `Automated` | 自动化 | MODE_LABEL.automated + 筛选选项 + 合计标签三处同键 | `apps/web/src/components/agentic/AgenticActorsView.tsx:48` |
| `Not classified` | 未分类 | MODE_LABEL.unknown + 筛选选项；Uncategorised=未分类 既有先例 | `apps/web/src/components/agentic/AgenticActorsView.tsx:49` |
| `{count} address behind one {kind} fingerprint` | {count} 个地址共用一个 {kind} 指纹 | who() 单数臂；{kind}=tls_kind 原值（B6b {view} 口径） | `apps/web/src/components/agentic/AgenticActorsView.tsx:67` |
| `{count} addresses behind one {kind} fingerprint` | {count} 个地址共用一个 {kind} 指纹 | who() 复数臂（成对提交） | `apps/web/src/components/agentic/AgenticActorsView.tsx:67` |
| `Loading alerts…` | 正在加载告警… | §1.4 加载句；alert=告警（§2） | `apps/web/src/components/agentic/AgenticActorsView.tsx:79` |
| `Alerts could not be loaded{detail}.` | 无法加载告警{detail}。 | §1.4 错误句；{detail} 自带半角冒号前缀，模板不写冒号（B6c 口径） | `apps/web/src/components/agentic/AgenticActorsView.tsx:83` |
| `Raised` | 上报时间 | ActorAlerts 表头 | `apps/web/src/components/agentic/AgenticActorsView.tsx:92` |
| `Alert` | 告警 | **复用已登记**（zhFull 同值，未重译）｜ActorAlerts 表头；alert=告警（§2） | `apps/web/src/components/agentic/AgenticActorsView.tsx:93` |
| `Severity` | 严重级别 | **复用已登记**（zhFull 同值，未重译）｜ActorAlerts 表头；与官方严重级别族同值 | `apps/web/src/components/agentic/AgenticActorsView.tsx:94` |
| `Stage` | 阶段 | ActorAlerts 表头；no named stage=未命名阶段（§3.7a） | `apps/web/src/components/agentic/AgenticActorsView.tsx:95` |
| `Story` | 经过 | **复用已登记**（zhFull 同值，未重译）｜ActorAlerts 表头；与 Attack story=攻击经过 同根 | `apps/web/src/components/agentic/AgenticActorsView.tsx:96` |
| `machine speed` | 机器速度 | **复用已登记**（zhFull 同值，未重译）｜ActorAlerts 机器速度标记 | `apps/web/src/components/agentic/AgenticActorsView.tsx:118` |
| `Already in your intelligence` | 已在您的情报库中 | h3；第二人称统一「您」（§1.1） | `apps/web/src/components/agentic/AgenticActorsView.tsx:133` |
| `unknown source` | 来源未知 | k.source 回退词；source=来源 | `apps/web/src/components/agentic/AgenticActorsView.tsx:140` |
| `{confidence} confidence` | 置信度 {confidence} | **复用已登记**（zhFull 同值，未重译）｜既有 B6a 键，本批复用（k.confidence 后缀） | `apps/web/src/components/agentic/AgenticActorsView.tsx:143` |
| `Agent framework` | 智能体框架 | 已知基础设施徽标；framework=框架 | `apps/web/src/components/agentic/AgenticActorsView.tsx:147` |
| `Adding…` | 添加中… | **复用已登记**（zhFull 同值，未重译）｜按钮进行时 | `apps/web/src/components/agentic/AgenticActorsView.tsx:185` |
| `Add addresses to indicators` | 将地址添加到指标 | 按钮；indicator=指标 | `apps/web/src/components/agentic/AgenticActorsView.tsx:185` |
| `{added} added, {already} already known and re-tagged, at confidence {confidence}.` | 已添加 {added} 个，{already} 个为已知并重新打标，置信度 {confidence}。 | 结果整句模板 | `apps/web/src/components/agentic/AgenticActorsView.tsx:189` |
| `Records only the addresses this source attacked from, tagged agentic-offensive-framework, so they share over TAXII and match future traffic.` | 只记录该来源发起攻击所用的地址，打上 agentic-offensive-framework 标签，使其可经 TAXII 共享并匹配后续流量。 | 说明整句；TAXII 保留原样 | `apps/web/src/components/agentic/AgenticActorsView.tsx:197` |
| `Not added: {detail}` | 未添加：{detail} | 错误句族「动词 + 全角冒号 + {detail}」 | `apps/web/src/components/agentic/AgenticActorsView.tsx:202` |
| `Blocked at the edge for 24 hours.` | 已在边缘封禁 24 小时。 | OUTCOME.active；edge=边缘（§3.7a） | `apps/web/src/components/agentic/AgenticActorsView.tsx:238` |
| `Waiting for an analyst to approve the block.` | 正在等待分析员批准该封禁。 | OUTCOME.held；analyst=分析员（§3.3） | `apps/web/src/components/agentic/AgenticActorsView.tsx:239` |
| `Previewed only: this tenant does not let actions execute.` | 仅预览：此租户不允许执行动作。 | **复用已登记**（zhFull 同值，未重译）｜OUTCOME.previewed；与 B6c OUTCOME.dry_run 同句复用 | `apps/web/src/components/agentic/AgenticActorsView.tsx:240` |
| `Not blocked.` | 未封禁。 | OUTCOME.failed | `apps/web/src/components/agentic/AgenticActorsView.tsx:241` |
| `Being removed.` | 正在移除。 | OUTCOME.removing；remove=移除（§3.3） | `apps/web/src/components/agentic/AgenticActorsView.tsx:242` |
| `Removed.` | 已移除。 | OUTCOME.removed | `apps/web/src/components/agentic/AgenticActorsView.tsx:243` |
| `Removal waiting for an analyst.` | 移除等待分析员。 | OUTCOME.removal_held | `apps/web/src/components/agentic/AgenticActorsView.tsx:244` |
| `Removal failed.` | 移除失败。 | OUTCOME.removal_failed | `apps/web/src/components/agentic/AgenticActorsView.tsx:245` |
| `Blocking…` | 封禁中… | 按钮进行时；block=封禁（§3.7b 封禁动作面） | `apps/web/src/components/agentic/AgenticActorsView.tsx:255` |
| `Block this client's {kind} at the edge` | 在边缘封禁此客户端的 {kind} | 按钮；{kind}=tls_kind.toUpperCase() 原值 | `apps/web/src/components/agentic/AgenticActorsView.tsx:255` |
| `The agent rotates addresses and keeps its client. Blocks fingerprint` | 智能体轮换地址并保留其客户端。按指纹封禁 | 片段键（后接 <span> 指纹节点） | `apps/web/src/components/agentic/AgenticActorsView.tsx:263` |
| `on Cloudflare for 24 hours, after approval if the contract asks for one.` | 在 Cloudflare 上封禁 24 小时；若合同要求审批，则在审批之后执行。 | 片段键（前接指纹节点） | `apps/web/src/components/agentic/AgenticActorsView.tsx:265` |
| `Not blocked: {detail}` | 未封禁：{detail} | 错误句族 | `apps/web/src/components/agentic/AgenticActorsView.tsx:270` |
| `Why` | 理由 | **复用已登记**（zhFull 同值，未重译）｜信号小节 h3；与 §3.7b ContainmentPanel 自由文本字段同键 | `apps/web/src/components/agentic/AgenticActorsView.tsx:282` |
| `No signal is present in the tracker's latest state for this source.` | 跟踪器的最新状态中没有针对该来源的信号。 | 空态 | `apps/web/src/components/agentic/AgenticActorsView.tsx:293` |
| `Score {score} against a threshold of {threshold}. Only a source that adapts (a blocked payload retried in a new form, or bursts separated by model-length pauses) is called an AI agent; speed alone makes a source automated.` | 得分 {score}，判定阈值 {threshold}。只有会自我调整的来源才称为 AI 智能体（被拦截的载荷以新形态重试，或被模型思考时长般的停顿分隔的突发请求）；仅有速度只能说明该来源是自动化的。 | 评分说明整句；{score}=toFixed(2) 原值 | `apps/web/src/components/agentic/AgenticActorsView.tsx:298` |
| `Blocked, then retried` | 已封禁，随后重试 | 变异示例小节 h3 | `apps/web/src/components/agentic/AgenticActorsView.tsx:306` |
| `blocked` | 封禁 | 标签片段（尾随空格留在 JSX） | `apps/web/src/components/agentic/AgenticActorsView.tsx:311` |
| `retried` | 重试 | 标签片段（尾随空格留在 JSX） | `apps/web/src/components/agentic/AgenticActorsView.tsx:315` |
| `weight {weight}` | 权重 {weight} | 信号行片段（· 分隔符留在 JSX） | `apps/web/src/components/agentic/AgenticActorsView.tsx:287` |
| `Requests in window` | 窗口内请求数 | dl 标签；window=时间窗 | `apps/web/src/components/agentic/AgenticActorsView.tsx:326` |
| `Think cycles` | 思考轮次 | dl 标签（模型思考轮次） | `apps/web/src/components/agentic/AgenticActorsView.tsx:330` |
| `Distinct paths` | 不同路径数 | dl 标签 | `apps/web/src/components/agentic/AgenticActorsView.tsx:334` |
| `Stories running at once` | 同时进行的攻击经过 | dl 标签；story=攻击经过 | `apps/web/src/components/agentic/AgenticActorsView.tsx:338` |
| `Addresses:` | 地址： | 标签片段（尾随空格留在 JSX） | `apps/web/src/components/agentic/AgenticActorsView.tsx:345` |
| `Machine speed` | 机器速度 | 行徽标（大写形态，与 machine speed 是两条键） | `apps/web/src/components/agentic/AgenticActorsView.tsx:377` |
| `Known agent infrastructure` | 已知智能体基础设施 | 行徽标 + 合计标签（两处同键） | `apps/web/src/components/agentic/AgenticActorsView.tsx:382` |
| `{count} alert` | {count} 条告警 | **复用已登记**（zhFull 同值，未重译）｜既有键，本批复用（行摘要单数臂） | `apps/web/src/components/agentic/AgenticActorsView.tsx:387` |
| `{count} alerts` | {count} 条告警 | **复用已登记**（zhFull 同值，未重译）｜行摘要复数臂（成对键的复数臂已在 §3.x 登记，本批复用） | `apps/web/src/components/agentic/AgenticActorsView.tsx:387` |
| `{count} story` | {count} 段攻击经过 | 行摘要单数臂 | `apps/web/src/components/agentic/AgenticActorsView.tsx:388` |
| `{count} stories` | {count} 段攻击经过 | 行摘要复数臂（成对提交） | `apps/web/src/components/agentic/AgenticActorsView.tsx:388` |
| `highest {severity}` | 最高 {severity} | 行摘要；{severity}=API 枚举原值（EXEMPT 口径同 §3.7a Edge rule {state}） | `apps/web/src/components/agentic/AgenticActorsView.tsx:389` |
| `{start} to {end}` | {start} 至 {end} | 首末告警时间区间（{start}/{end} 为 when() 结果） | `apps/web/src/components/agentic/AgenticActorsView.tsx:393` |
| `Covered` | 已覆盖 | **复用已登记**（zhFull 同值，未重译）｜STATUS_LABEL.covered + 技术表状态列 | `apps/web/src/components/agentic/AgenticActorsView.tsx:406` |
| `Parent technique only` | 仅父技术 | STATUS_LABEL.indirect；parent=父技术 | `apps/web/src/components/agentic/AgenticActorsView.tsx:407` |
| `Gap` | 缺口 | **复用已登记**（zhFull 同值，未重译）｜STATUS_LABEL.gap | `apps/web/src/components/agentic/AgenticActorsView.tsx:408` |
| `{covered} of {total} techniques covered · {indirect} by parent only · {gap} gap` | {total} 项技术中已覆盖 {covered} 项 · {indirect} 项仅由父技术覆盖 · {gap} 个缺口 | 覆盖摘要单数臂（gap=1） | `apps/web/src/components/agentic/AgenticActorsView.tsx:426` |
| `{covered} of {total} techniques covered · {indirect} by parent only · {gap} gaps` | {total} 项技术中已覆盖 {covered} 项 · {indirect} 项仅由父技术覆盖 · {gap} 个缺口 | 覆盖摘要复数臂（成对提交） | `apps/web/src/components/agentic/AgenticActorsView.tsx:427` |
| `Techniques from` | 技术来自 | 片段键（后接 <a> 条目链接） | `apps/web/src/components/agentic/AgenticActorsView.tsx:433` |
| `its ATT&CK entry` | 其 ATT&CK 条目 | 链接文案；ATT&CK 保留原样（§6.2） | `apps/web/src/components/agentic/AgenticActorsView.tsx:435` |
| `, read {retrieved}. Covered means a loaded rule or a fusion detection names the technique; it is not a claim that every use of it is caught.` | ，读取于 {retrieved}。已覆盖表示有已加载的规则或融合检测标明了该技术；这并不表示其每次使用都能被抓到。 | 片段键（前接链接，前导逗号属原文语序） | `apps/web/src/components/agentic/AgenticActorsView.tsx:438` |
| `Technique` | 技术 | **复用已登记**（zhFull 同值，未重译）｜技术表表头 | `apps/web/src/components/agentic/AgenticActorsView.tsx:445` |
| `Status` | 状态 | **复用已登记**（zhFull 同值，未重译）｜既有键（UsersView 技术表头，enFull:232／UsersView.tsx:444；zhFull:120 同形）；本组件 :446 复用，已补 also 行 | `apps/web/src/components/agentic/AgenticActorsView.tsx:446` |
| `What names it` | 标明来源 | 技术表表头；name=标明 | `apps/web/src/components/agentic/AgenticActorsView.tsx:447` |
| `Nothing loaded names it or its parent` | 没有任何已加载规则标明它或其父技术 | 缺口单元格 | `apps/web/src/components/agentic/AgenticActorsView.tsx:459` |
| `Rules name {related}` | 规则标明 {related} | 间接覆盖单元格；{related}=related_techniques 拼接 | `apps/web/src/components/agentic/AgenticActorsView.tsx:461` |
| `{count} rule` | {count} 条规则 | 已加载规则计数单数臂 | `apps/web/src/components/agentic/AgenticActorsView.tsx:464` |
| `{count} rules` | {count} 条规则 | **复用已登记**（zhFull 同值，未重译）｜已加载规则计数复数臂（复数臂已在 §3.x 登记，本批复用） | `apps/web/src/components/agentic/AgenticActorsView.tsx:464` |
| `Show gaps only` | 仅显示缺口 | 切换按钮 | `apps/web/src/components/agentic/AgenticActorsView.tsx:474` |
| `Show all {count} techniques` | 显示全部 {count} 项技术 | 切换按钮；technique=技术 | `apps/web/src/components/agentic/AgenticActorsView.tsx:474` |
| `Decoys are not deployed: {note} {important} important asset would have none beside them.` | 尚未部署诱饵：{note} {important} 项重要资产旁边将没有诱饵。 | 未部署说明单数臂；decoy=诱饵 | `apps/web/src/components/agentic/AgenticActorsView.tsx:487` |
| `Decoys are not deployed: {note} {important} important assets would have none beside them.` | 尚未部署诱饵：{note} {important} 项重要资产旁边将没有诱饵。 | 未部署说明复数臂（成对提交） | `apps/web/src/components/agentic/AgenticActorsView.tsx:488` |
| `{covered} of {important} important assets have a decoy beside them · {touched} of {decoys} decoys touched in {days} days · {fake} fake win` | {important} 项重要资产中有 {covered} 项旁边已部署诱饵 · {decoys} 个诱饵中 {touched} 个在 {days} 天内被触碰 · {fake} 次假成功 | 诱饵摘要单数臂 | `apps/web/src/components/agentic/AgenticActorsView.tsx:500` |
| `{covered} of {important} important assets have a decoy beside them · {touched} of {decoys} decoys touched in {days} days · {fake} fake wins` | {important} 项重要资产中有 {covered} 项旁边已部署诱饵 · {decoys} 个诱饵中 {touched} 个在 {days} 天内被触碰 · {fake} 次假成功 | 诱饵摘要复数臂（成对提交） | `apps/web/src/components/agentic/AgenticActorsView.tsx:501` |
| `No decoy beside` | 旁边无诱饵 | 未覆盖资产小节 h3 | `apps/web/src/components/agentic/AgenticActorsView.tsx:514` |
| `internet-facing` | 互联网暴露 | **复用已登记**（zhFull 同值，未重译）｜未覆盖资产标签（§3.7a 补登键，本批复用） | `apps/web/src/components/agentic/AgenticActorsView.tsx:520` |
| `Plant one from` | 请从 | 片段键（后接 Honeytokens 链接） | `apps/web/src/components/agentic/AgenticActorsView.tsx:526` |
| `Honeytokens` | 蜜罐令牌 | 链接文案（honeytoken=蜜罐令牌，与 decoy=诱饵 分层） | `apps/web/src/components/agentic/AgenticActorsView.tsx:526` |
| `.` | 。 | **复用已登记**（zhFull 同值，未重译）｜句点键（既有键，air-gap 句先例；JSX 单字符节点）；本组件 :527、:688 处调用，来源取首处 | `apps/web/src/components/agentic/AgenticActorsView.tsx:527` |
| `Decoy` | 诱饵 | 诱饵表表头 | `apps/web/src/components/agentic/AgenticActorsView.tsx:535` |
| `Touches` | 触碰次数 | 诱饵表表头；touch=触碰 | `apps/web/src/components/agentic/AgenticActorsView.tsx:536` |
| `Sources` | 来源数 | 诱饵表表头 | `apps/web/src/components/agentic/AgenticActorsView.tsx:537` |
| `Fake wins` | 假成功 | 诱饵表表头 | `apps/web/src/components/agentic/AgenticActorsView.tsx:538` |
| `Rotated` | 轮换时间 | 诱饵表表头；rotate=轮换 | `apps/web/src/components/agentic/AgenticActorsView.tsx:539` |
| `(not in inventory)` | （不在资产台账中） | 诱饵不在台账标记；inventory=资产台账（§3.7a） | `apps/web/src/components/agentic/AgenticActorsView.tsx:547` |
| `never` | 从未 | **复用已登记**（zhFull 同值，未重译）｜未轮换回退；既有键（Never\|\|usage=从未 同值，裸键本批复用） | `apps/web/src/components/agentic/AgenticActorsView.tsx:552` |
| `No decoys yet.` | 尚无诱饵。 | 空态（§1.4 尚无 X） | `apps/web/src/components/agentic/AgenticActorsView.tsx:558` |
| `Decoys` | 诱饵 | section aria-label + h2 同句 | `apps/web/src/components/agentic/AgenticActorsView.tsx:568` |
| `Decoy coverage could not be loaded: {detail}` | 无法加载诱饵覆盖：{detail} | 错误句族 | `apps/web/src/components/agentic/AgenticActorsView.tsx:572` |
| `Loading decoys…` | 正在加载诱饵… | 加载句 | `apps/web/src/components/agentic/AgenticActorsView.tsx:577` |
| `Framework coverage could not be loaded: {detail}` | 无法加载框架覆盖：{detail} | 错误句族 | `apps/web/src/components/agentic/AgenticActorsView.tsx:589` |
| `Framework coverage` | 框架覆盖 | section aria-label | `apps/web/src/components/agentic/AgenticActorsView.tsx:597` |
| `Coverage of agent frameworks` | 智能体框架覆盖 | 覆盖小节 h2 | `apps/web/src/components/agentic/AgenticActorsView.tsx:598` |
| `None in this window.` | 此窗口内没有。 | 行为卡空态 | `apps/web/src/components/agentic/AgenticActorsView.tsx:627` |
| `Behaviours could not be loaded{detail}.` | 无法加载行为{detail}。 | §1.4 错误句；{detail} 自带冒号前缀（B6c 口径） | `apps/web/src/components/agentic/AgenticActorsView.tsx:639` |
| `After the front door` | 越过前门之后 | section aria-label + h2 同句（front door=前门，初始入口之后的行为） | `apps/web/src/components/agentic/AgenticActorsView.tsx:645` |
| `What agents are reported doing once they reach a host or an identity. These fill from Windows Sysmon, web proxy and DNS, and cloud and identity audit telemetry.` | 智能体到达主机或身份之后被记录的行为。这些内容由 Windows Sysmon、Web 代理与 DNS，以及云与身份审计遥测填充。 | 小节导语整句；Windows 为产品名（§6.8） | `apps/web/src/components/agentic/AgenticActorsView.tsx:648` |
| `No source has shown an AI attack agent's tempo in this window` | 此时间窗内没有任何来源显现 AI 攻击智能体的节奏 | 未命中引导卡 h2；tempo=节奏 | `apps/web/src/components/agentic/AgenticActorsView.tsx:663` |
| `This page watches web traffic for the loop an AI attack agent runs: bursts of requests separated by the seconds a model spends thinking, and blocked payloads that come back re-encoded moments later. It fills from WAF, CDN and web access-log telemetry.` | 本页监视 Web 流量中 AI 攻击智能体所运行的循环：突发请求之间隔着模型思考所需的秒数，被拦截的载荷片刻后以重新编码的形式返回。这些内容由 WAF、CDN 与 Web 访问日志遥测填充。 | 引导卡导语整句 | `apps/web/src/components/agentic/AgenticActorsView.tsx:665` |
| `Connect a source of web request events, such as the Cloudflare WAF, Imperva or Zeek HTTP connectors, on the` | 接入 Web 请求事件来源（例如 Cloudflare WAF、Imperva 或 Zeek HTTP 连接器），请前往 | 片段键（后接 Connectors 链接） | `apps/web/src/components/agentic/AgenticActorsView.tsx:669` |
| `Connectors` | 连接器 | 链接文案；connector=连接器（§2） | `apps/web/src/components/agentic/AgenticActorsView.tsx:671` |
| `page.` | 页面。 | 片段键（前接链接，承接上一条语序） | `apps/web/src/components/agentic/AgenticActorsView.tsx:673` |
| `Where the source can include a JA4 or JA3 TLS fingerprint, turn it on: an agent rotating proxies then stays one actor instead of many addresses.` | 若来源能够提供 JA4 或 JA3 TLS 指纹，请开启它：这样轮换代理的智能体会保持为同一个行动方，而不是许多个地址。 | 步骤整句；actor=行动方（与 agent=智能体、us=我方 分层） | `apps/web/src/components/agentic/AgenticActorsView.tsx:676` |
| `Read how sources are classified in the` | 数据来源的分类方式，请参阅 | 片段键（后接指南链接） | `apps/web/src/components/agentic/AgenticActorsView.tsx:679` |
| `agentic attacks guide` | 智能体攻击指南 | 链接文案（docs('detections/agentic-attacks')） | `apps/web/src/components/agentic/AgenticActorsView.tsx:686` |
| `AI Attack Agents` | AI 攻击智能体 | 页面 h1；AI attack agents=AI 攻击智能体（§3.7c） | `apps/web/src/components/agentic/AgenticActorsView.tsx:713` |
| `Sources whose requests show an AI attack agent's tempo, and every alert they caused.` | 请求中显现 AI 攻击智能体节奏的来源，以及它们引发的每一条告警。 | 页面导语整句 | `apps/web/src/components/agentic/AgenticActorsView.tsx:715` |
| `Executive briefing` | 管理层简报 | 链接（/agentic/briefing）；executive briefing=管理层简报（§3.7c） | `apps/web/src/components/agentic/AgenticActorsView.tsx:717` |
| `Training lab` | 训练实验室 | 链接（/agentic/lab）；training lab=训练实验室（§3.7a） | `apps/web/src/components/agentic/AgenticActorsView.tsx:721` |
| `Window` | 时间窗 | sr-only + select aria-label 同句；window=时间窗 | `apps/web/src/components/agentic/AgenticActorsView.tsx:727` |
| `Classification` | 分类 | sr-only + select aria-label 同句 | `apps/web/src/components/agentic/AgenticActorsView.tsx:742` |
| `All sources` | 全部来源 | 筛选选项 | `apps/web/src/components/agentic/AgenticActorsView.tsx:749` |
| `AI agents` | AI 智能体 | 筛选选项 + 合计标签（两处同键） | `apps/web/src/components/agentic/AgenticActorsView.tsx:750` |
| `Loading sources…` | 正在加载来源… | 加载句 | `apps/web/src/components/agentic/AgenticActorsView.tsx:758` |
| `Sources could not be loaded: {detail}` | 无法加载来源：{detail} | 错误句族 | `apps/web/src/components/agentic/AgenticActorsView.tsx:761` |
| `Totals` | 合计 | dl aria-label | `apps/web/src/components/agentic/AgenticActorsView.tsx:766` |
| `Machine-speed stories` | 机器速度攻击经过 | 合计标签；story=攻击经过 | `apps/web/src/components/agentic/AgenticActorsView.tsx:771` |
| `Rotating addresses` | 轮换地址 | 合计标签 | `apps/web/src/components/agentic/AgenticActorsView.tsx:772` |

#### 3.8 批次 playbooks（404 条 = 297 + 107；B7a 前半 / B7b 后半，2027-01-01）

`components/playbooks` 共 **11** 个非测试组件（另有 `types.ts`／`stepSchemas.ts`／`stepColors.ts`／`packHelpers.ts`／`connectionValidation.ts` 五个辅助文件，`*.test.ts(x)` 不在任何批次范围），拆两个子批、**已全部覆盖**：B7a 6 个 + B7b 5 个。区头条数只计逐键表行数（含复用行，与 §3.7 的「只计新增」口径不同，两套数都列在下表）：

| 子批 | 组件 | 状态 |
|---|---|---|
| **B7a**（§3.8a，本节逐键表） | `PlaybooksView.tsx`、`PlaybooksGallery.tsx`、`rowActions.tsx`、`StepExecutionNotice.tsx`、`StepInspector.tsx`、`SchemaForm.tsx` | 已落库 **297** 条（NEW 293 + REUSE 4） |
| **B7b**（§3.8b，本节逐键表） | `PlaybookEditor.tsx`、`PlaybookFlowCanvas.tsx`、`DAGPreviewDrawer.tsx`、`PreviewAgainstAlertDialog.tsx`、`DraftFromPromptDialog.tsx` | 已落库 **107** 条（NEW 90 + REUSE 17） |

辅助文件按「声明位」随所在批盘点：`stepSchemas.ts`（168 条）与 `packHelpers.ts`（12 条）确有面向用户的文案、随 B7a 登记；`types.ts` 只有类型声明；`stepColors.ts` 的 `STEP_TYPE_META.label` 派生自 `STEP_SCHEMAS[type].label`（`stepColors.ts:26`，无自有文案；`:23` 是 `return [`，B7b 校正此引用）；`connectionValidation.ts` 的 8 条校验句唯一消费方是 `PlaybookFlowCanvas.tsx` 的 `validateConnection(...)` 解引用处（`:61` 是它的 import），**随 B7b 在该解引用处接线并登记**（见 §3.8b）。

事实链（`b7a_scan.py` 盘点 → `b7a_apply.py` 落库 → `b7a_verify.py --post-landing` 验证 → `b7a_provenance_audit.py` 溯源审计 → `b7a_gen_3_8.py` 生表；产物见批次过程目录 `00_precheck.txt`…`11_gitstatus.txt`）：

- **调用点。** 实测 `t2` 调用点 **155 处**——PlaybooksView 55、PlaybooksGallery 51、StepInspector 20、SchemaForm 13、rowActions 9、StepExecutionNotice 7；其中字面量调用 **133**、映射解引用调用 **22**（`run.status`／`s.status`／`categoryLabel(cat)`×3／`tactic`／`sev`／`intType`／`triggerOn`／`t`／`s`／`i`／`badge.text`／`schema.description`／`EXPLANATION[schema.execution]`／`schema.label`／`unavailable`／`meta.label`／`STEP_SCHEMAS[t].label`／`opt.label`／`field.label`／`field.help`）。去重字面量键 **126**，其中 **104** 条落在本批 TSV、**22** 条已在前序批次登记（本批只补接线、不重译）。
- **落库与校验。** `b7a_verify.py --post-landing` 的 [1]–[3] 层 `UNCOVERED = 0`、`STALE-TSV = 0`、`wired literals outside the TSV = 22`；[5] 层 **297 行 0 问题**；[6] 层 enFull／zhFull **各 0 个键重复登记**（B6d 那类缺陷的专用检测器）。门禁 `check_i18n_full.py` **3056/3056 exit 0**，`npx tsc --noEmit` **0 error**，`npx vitest run --reporter=verbose playbooks` **7 文件 119 用例全绿**；接线改动发生在测试之后，两轮全部复跑，测试文件一字未改。
- **溯源审计（本区逐键表行号的唯一判据）。** `b7a_provenance_audit.py` 对 297 行逐条问「记录的那一行是否真的载有该键」，只认三种情形——该行有**完整字面量**等于键、该行是 **`t2(变量)` 枚举渲染点**、该行起**相邻字面量拼接**等于键；结果为 **literal 277 + concat 12 + enum 8 + MISMATCH 0**（`03b_provenance_audit.txt`）。行号与审计 0 mismatch 一致，是本表「来源」列可回查的前提。
- **26 条来源行重指**（`b7a_fix_lines.py` 修正、备份 `b7a_entries.preline.tsv`）。根因：`b7a_build_entries.py` 用「按空白折叠的子串定位」找来源行，对短键不可靠——`Err` 命中 `Error`／`setInstalling` 命中 `Install`／`setInstalled` 命中 `Installed`，也命中文件头注释（`PlaybooksView.tsx:4`、`:7`）、注释里的词（`PACK` 命中 `PlaybooksGallery.tsx:15`、`Ticketing` 命中 `packHelpers.ts:23`）、长句前缀（`File hash` 命中 `File hash — SHA256`、`Query` 命中 `Query template`、`Title` 命中 `Title template`）、类名映射（`PlaybooksGallery.tsx:209` 的 placeholder 长句等于 `Search playbooks` 的前缀）。修正后 26 条全部改指「该行完整字面量／枚举渲染点／声明表 label」，教训已固化进 `B7_plan.md`「B7a 新教训」。
- **`rowActions.tsx` aria-label 压行导致 3 条 `// source:` 漂移。** 四条 aria-label 合并成一行后，其下所有行上移 3 行（`:87/:88/:98` → `:84/:85/:95`）：键与条目本身不变，只有 `enFull.ts` 的溯源注释指错行，而指错的注释比没有注释更坏（会把复查者带到无关的行）。`b7a_fix_sources.py` 精确改写并验证幂等（第二次 `comments rewritten: 0`）。
- **`SchemaForm.tsx:309` 漏接线。** `Extra params present that the schema does not model:` 在源码里是 `{t2('…')}{' '}` 相邻拼接，首轮盘点当成普通 JSX 文本漏掉；补 `t2(...)` 后 `t2` 调用点由 154 变 **155**——这是本区数字与首轮验证快照（154／125／103）相差 1 的全部原因，不是漏算。

计数算式：

```
3056 = 2763 + 293（NEW 293；REUSE 4 条复用已登记键，不计入增量）
297 = 293（NEW）+ 4（REUSE）
297 = 104（组件内 t2 字面量）+ 8（t2(变量) 渲染的枚举原值键）+ 185（仅 stepSchemas/packHelpers 声明位）
155 处 t2 调用点 = 133（字面量调用，去重 126 键）+ 22（映射解引用调用）
126（去重字面量键）= 104（落本批 TSV）+ 22（已在前序批次登记，本批只补接线）
297 行按文件 = stepSchemas 168 + PlaybooksView 49 + PlaybooksGallery 29 + StepInspector 17 + packHelpers 12 + SchemaForm 9 + StepExecutionNotice 7 + rowActions 6
落库：enFull 2763 → 3056（+293），6110 → 6698 行；zhFull 2763 → 3056（+293），3030 → 3324 行
```

（以上是 B7a 交付时的快照。B7b 落库后本区累计：enFull／zhFull 3056 → **3146**（+90），见 §3.8b 的计数算式。）

缺陷与处置记录（本批特有，三项）：

- **3 条候选键被剔除（`{action} {name}`、`{label} ({count})`、`{name}: {status}`）。** 三条拼出来的是「可译片段 + 运行数据」，可译文字为 0，zh 值只能是占位符加标点——门禁 [7]（zh 值必须含中文、且只有 1 处值豁免）必然报错，§1.3 也把「运行时拼装的句子」列为不立键。落库后已删（enFull 3059 → 3056 删 6 行含 `// source:`，zhFull 3059 → 3056 删 3 行；`b7a_prune.py` 输出 `problems: 0`，见 `04b_prune.txt`），调用点改为内联组合：`PlaybooksGallery.tsx:266/290/320/343` 的 ``label={`${t2(categoryLabel(cat))} (${n})`}`` 等四臂、`rowActions.tsx:39` 的 ``aria-label={`${playbook.enabled ? t2('Disable') : t2('Enable')} ${playbook.name}`}``、`PlaybooksView.tsx:111` 的 ``title={`${s.step_name}: ${t2(s.status)}`}``——括号、冒号与空格留在 JSX，`t2(...)` 只包住真正可译的标签，`n`／`playbook.name`／`s.step_name` 属运行数据不进词表。
- **`Invalid JSON` 与 `Search playbooks` 的来源行改成「同文件内更短的那一行」。** 两条原先都指到更长的同族句子（`:185` 的 `Invalid JSON. Please fix and retry.`、`:209` 的 placeholder），修正后指 `SchemaForm.tsx:357`、`PlaybooksGallery.tsx:210`；两处键值正确、只是行号指向不精确，属上一条「子串定位」根因的同一批。
- **REUSE 4 条不重译。** `Error`／`Cancel`／`Search`／`Name` 与 `disabled`／`value` 等的收录顺序由 `b7a_apply.py` 的既有条目优先，逐键表按 §3.7c 复用口径标注「**复用已登记**（zhFull 同值，未重译）」，增量只算 293。

口径要点（与下文各行一一对应）：

- **术语沿用，三个新词根先补 §5 再翻译。** `playbook`=剧本（**§2**）、`alert`=告警（§2）、`case`=案件（§2）、`severity`=严重／高危／中危／低危／信息（§2）；本批新词 `dry run`=试运行、`fork`=派生、`pack`=剧本包 已按「先补表、再翻译」登记进 **§5 P-28**（`dry-run`=试运行 另有 `GL:497` 的 retention 面板先例，本条是确认而非另立）。
- **枚举原值键 8 条走 `t2(变量)`**（组件从不写这些字面量，故溯源按枚举渲染点判）：`pending`／`running`／`completed`／`failed`／`cancelled` 出自 `PlaybooksView.tsx:92` 的 `t2(run.status)`；`skipped` 出自 `:111` 的 `t2(s.status)`；`manual`／`schedule` 出自 `PlaybooksGallery.tsx:555` 的 `t2(triggerOn)`。同族的 `value`（`StepInspector.tsx:289`）与 `disabled`（`PlaybooksGallery.tsx:559`，REUSE）以字面量落库，走常规字面量判定——同为「枚举原值」，落库形态不同，判据因此不同（§1.3）。
- **模板键 17 条保留占位符**（`{count}`／`{label}`／`{name}`／`{severity}`／`{tactic}`／`{integration}`／`{page}`／`{total}`／`{id}`／`{status}`／`{detail}`／`{author}`／`{rating}`），口径同 §3.7d；其中 `{label} steps cannot run` 的 `{label}` 本身是**已翻译的步骤名**（嵌套 t2），是最容易误判成「占位符没填」的一条。
- **拼接句 12 条**（长句在源码里以 `'…' +` 折行，键取拼接后的整句）：如 `Asks the model one multiple-choice question …`（`stepSchemas.ts:671`）、`Dispatched to the action registry …`（`StepExecutionNotice.tsx:51`）、`Who is asked if the person does not answer …`（`stepSchemas.ts:765`）；判据是「该行起相邻字面量拼接等于键」，来源行取拼接的起始行。
- **片段键 4 条**：` — not runnable`（`StepInspector.tsx:154`，前接徽标文本，破折号与空格保留在键首）、`(required)`（`SchemaForm.tsx:265`，前接字段标签）、`. They will be preserved on save.`（`SchemaForm.tsx:311`，句点在键首）、`by {author}`（`PlaybooksGallery.tsx:569`，前接剧本名节点）；`— select —`（`SchemaForm.tsx:121`）是独立选项标签，不算片段。
- **无复数对**：本批英文侧没有 `{count} x / {count} xs` 双臂写法（`{count} steps`、`{count} integrations`、`{rating} rating` 均单词形），故本批不适用 `PAIRS` 口径。
- **§6 不翻项在盘点阶段已排除**：`use client`、`Content-Type`、`install_count`、`application/json`、`/marketplace/index.json`、`pnpm marketplace:build` 等指令、字段名、协议值与命令在 `b7a_entries.tsv` 中检索为 0 条（扫描期即按 §6 过滤，不是登记后再删）。

下表 **297** 行按落库顺序（enFull 追加块顺序）逐键生成（脚本 `b7a_gen_3_8.py`）：来源列取组件里该键字面量所在的真实行号（NEW 行与 `enFull.ts` 的 `// source:` 注释逐条比对相等），依据列由源码结构（所属 `STEP_SCHEMAS` 条目／选项表／组件函数、被赋值的属性、键形态）加术语指引生成；每行都断言「来源行确含该键（literal／`t2(变量)`／拼接起点三选一）、`enFull.ts` 仍是身份行、`zhFull.ts` 值等于 TSV 值、NEW 行的 `// source:` 等于本表来源列」，与 `b7a_refcheck.py` 同一口径。4 行 REUSE 按 §3.7c 复用口径登记：条目在前序批次已落库、`zhFull.ts` 同值、本批不改译文。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Playbooks` | 剧本 | PlaybooksView；页面 h1 / 导航；playbook=剧本（§2） | `apps/web/src/components/playbooks/PlaybooksView.tsx:475` |
| `Run History` | 运行历史 | PlaybooksView | `apps/web/src/components/playbooks/PlaybooksView.tsx:514` |
| `Err` | 失败 | RunButton 的 running；运行按钮失败短标签（≤4 字，§1.2.5） | `apps/web/src/components/playbooks/rowActions.tsx:73` |
| `pending` | 待处理 | RunHistoryTab、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksView.tsx:92` |
| `running` | 运行中 | RunHistoryTab、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksView.tsx:92` |
| `completed` | 已完成 | RunHistoryTab、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksView.tsx:92` |
| `failed` | 失败 | RunHistoryTab、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksView.tsx:92` |
| `cancelled` | 已取消 | RunHistoryTab、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksView.tsx:92` |
| `Loading run history…` | 正在加载运行历史… | RunHistoryTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:64` |
| `Run history unavailable` | 运行历史不可用 | RunHistoryTab 的 title | `apps/web/src/components/playbooks/PlaybooksView.tsx:69` |
| `No playbook runs yet` | 尚无剧本运行记录 | RunHistoryTab 的 title | `apps/web/src/components/playbooks/PlaybooksView.tsx:82` |
| `Run history shows up after you trigger a playbook — either manually from the editor's dry-run button, or automatically when an alert matches a playbook trigger.` | 触发剧本后才会产生运行历史——无论是从编辑器手动点击试运行，还是告警命中剧本触发器时自动触发。 | RunHistoryTab 的 description、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:83` |
| `manual` | 手动 | PlaybookRow、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:555` |
| `{count} steps` | {count} 个步骤 | RunHistoryTab、模板键（1 占位符）；模板键；步骤计数（中文量词「个」） | `apps/web/src/components/playbooks/PlaybooksView.tsx:98` |
| `dry run` | 试运行 | RunHistoryTab；运行历史行状态片段；dry run 是动作的试运行形态（§5 P-28），与 `preview`=预览 分根 | `apps/web/src/components/playbooks/PlaybooksView.tsx:99` |
| `skipped` | 已跳过 | RunHistoryTab、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksView.tsx:111` |
| `Params` | 参数 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:318` |
| `Failed to load community playbooks.` | 无法加载社区剧本。 | CommunityPlaybooksTab、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:167` |
| `Invalid JSON` | JSON 无效 | SchemaForm | `apps/web/src/components/playbooks/SchemaForm.tsx:357` |
| `Invalid JSON. Please fix and retry.` | JSON 无效，请修正后重试。 | CommunityPlaybooksTab、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:185` |
| `Error: {detail}` | 错误：{detail} | CommunityPlaybooksTab、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksView.tsx:196` |
| `Submitted! ID: {id} — Status: {status}` | 已提交！ID：{id}，状态：{status} | CommunityPlaybooksTab、模板键（2 占位符） | `apps/web/src/components/playbooks/PlaybooksView.tsx:204` |
| `Submission failed.` | 提交失败。 | CommunityPlaybooksTab、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:210` |
| `Search community playbooks…` | 搜索社区剧本… | CommunityPlaybooksTab 的 placeholder | `apps/web/src/components/playbooks/PlaybooksView.tsx:228` |
| `Submit Playbook` | 提交剧本 | CommunityPlaybooksTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:262` |
| `Submit a Community Playbook` | 提交社区剧本 | CommunityPlaybooksTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:269` |
| `Paste your playbook definition as JSON. It will be reviewed before appearing in the catalog.` | 把您的剧本定义以 JSON 粘贴在此。它会先接受审核，通过后才会出现在目录中。 | CommunityPlaybooksTab、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:270` |
| `Submit for Review` | 提交审核 | CommunityPlaybooksTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:291` |
| `Submitting…` | 正在提交… | CommunityPlaybooksTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:291` |
| `Loading community playbooks…` | 正在加载社区剧本… | CommunityPlaybooksTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:303` |
| `No community playbooks indexed yet` | 尚无已建立索引的社区剧本 | CommunityPlaybooksTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:316` |
| `No community playbooks match your search` | 没有社区剧本匹配您的搜索 | CommunityPlaybooksTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:316` |
| `Try a different search term, or browse the full catalog by clearing the search.` | 换一个搜索词，或清除搜索以浏览完整目录。 | CommunityPlaybooksTab、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:319` |
| `Run `pnpm marketplace:build` to regenerate the community index, or check that /marketplace/index.json is being served.` | 运行 `pnpm marketplace:build` 重新生成社区索引，或检查 /marketplace/index.json 是否正常提供。 | CommunityPlaybooksTab、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:320` |
| `Clear search` | 清除搜索 | CommunityPlaybooksTab | `apps/web/src/components/playbooks/PlaybooksView.tsx:328` |
| `Page {page} of {total}` | 第 {page} 页，共 {total} 页 | CommunityPlaybooksTab、模板键（2 占位符） | `apps/web/src/components/playbooks/PlaybooksView.tsx:353` |
| `Install` | 安装 | CommunityPlaybookCard | `apps/web/src/components/playbooks/PlaybooksView.tsx:408` |
| `Installed` | 已安装 | CommunityPlaybookCard | `apps/web/src/components/playbooks/PlaybooksView.tsx:408` |
| `No description.` | 无描述。 | CommunityPlaybookCard、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:386` |
| `{rating} rating` | 评分 {rating} | CommunityPlaybookCard、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksView.tsx:398` |
| `Identity` | 身份 | 选项表 INVESTIGATE_FOCUS.value | `apps/web/src/components/playbooks/stepSchemas.ts:143` |
| `schedule` | 定时 | PlaybookRow、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:555` |
| `Automated response workflows triggered by alerts and cases` | 由告警与案件触发的自动化响应工作流 | PlaybooksView | `apps/web/src/components/playbooks/PlaybooksView.tsx:477` |
| `T3.7 — describe a playbook in natural language and AiSOC drafts the DAG.` | T3.7 —— 用自然语言描述剧本，AiSOC 起草 DAG。 | PlaybooksView 的 title、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:485` |
| `Draft from prompt` | 用提示词起草 | PlaybooksView | `apps/web/src/components/playbooks/PlaybooksView.tsx:487` |
| `New Playbook` | 新建剧本 | PlaybooksView | `apps/web/src/components/playbooks/PlaybooksView.tsx:493` |
| `Playbooks ({count})` | 剧本（{count}） | PlaybooksView、模板键（1 占位符）；模板键（计数字段）；playbook=剧本（§2） | `apps/web/src/components/playbooks/PlaybooksView.tsx:508` |
| `Loading playbooks…` | 正在加载剧本… | PlaybooksView | `apps/web/src/components/playbooks/PlaybooksView.tsx:540` |
| `Playbooks unavailable` | 剧本不可用 | PlaybooksView 的 title | `apps/web/src/components/playbooks/PlaybooksView.tsx:549` |
| `The playbook list could not be loaded.` | 无法加载剧本列表。 | PlaybooksView、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:557` |
| `Treat this as unknown rather than as a tenant with no playbooks.` | 请把这当作未知状态，而不是该租户没有剧本。 | PlaybooksView、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:559` |
| `No playbooks yet` | 尚无剧本 | PlaybooksView 的 title | `apps/web/src/components/playbooks/PlaybooksView.tsx:571` |
| `Playbooks automate your SOC response — isolate hosts, enrich IOCs, page on-call, post to Slack. Start from a community template or write your own from scratch.` | 剧本可自动化您的 SOC 响应——隔离主机、丰富 IOC、呼叫值班、推送到 Slack。可从社区模板起步，也可从零开始自己编写。 | PlaybooksView 的 description、整句 | `apps/web/src/components/playbooks/PlaybooksView.tsx:572` |
| `Create your first playbook` | 创建您的第一个剧本 | PlaybooksView | `apps/web/src/components/playbooks/PlaybooksView.tsx:579` |
| `Browse community` | 浏览社区 | PlaybooksView | `apps/web/src/components/playbooks/PlaybooksView.tsx:585` |
| `Custom` | 自定义 | PlaybooksGallery.tsx | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:9` |
| `Shipped Packs` | 内置剧本包 | PlaybooksGallery.tsx；来源筛选；pack=剧本包、shipped=内置（与 `Custom`=自定义 成对，§5 P-28） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:9` |
| `Ticketing` | 工单 | INTEGRATION_TYPES | `apps/web/src/components/playbooks/packHelpers.ts:215` |
| `PACK` | 剧本包 | PlaybookRow；来源标签；pack=剧本包（§5 P-28） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:533` |
| `Fork` | 派生 | PlaybooksGallery.tsx；来源标签；fork=派生（§5 P-28） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:17` |
| `Fork failed.` | 派生失败。 | PlaybooksGallery、整句；错误句；fork=派生（§5 P-28） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:194` |
| `Search playbooks` | 搜索剧本 | PlaybooksGallery 的 aria-label | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:210` |
| `Search playbooks by name, tag, description…` | 按名称、标签、描述搜索剧本… | PlaybooksGallery 的 placeholder | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:209` |
| `Playbook source` | 剧本来源 | PlaybooksGallery 的 aria-label；筛选标签；playbook=剧本（§2） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:218` |
| `Filter by category` | 按分类筛选 | PlaybooksGallery 的 aria-label | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:253` |
| `Filter by MITRE tactic` | 按 MITRE 战术筛选 | PlaybooksGallery 的 aria-label | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:277` |
| `Filter by integration` | 按集成筛选 | PlaybooksGallery 的 aria-label | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:330` |
| `Uses` | 使用 | PlaybooksGallery | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:331` |
| `No matching playbooks` | 没有匹配的剧本 | PlaybooksGallery | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:364` |
| `Try clearing your filters, or create a new playbook from scratch.` | 试着清除筛选，或从零创建一个新剧本。 | PlaybooksGallery、整句 | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:366` |
| `Create a playbook` | 创建剧本 | PlaybooksGallery | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:372` |
| `Shipped reference pack — fork to customize.` | 内置参考剧本包——派生一份副本即可自定义。 | PlaybookRow 的 title、整句；整句；pack=剧本包、fork=派生（§5 P-28）；破折号按 §1.2.9 写「——」 | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:531` |
| `Category: {label}` | 分类：{label} | PlaybookRow 的 title、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:539` |
| `by {author}` | 由 {author} 编写 | PlaybookRow、模板键（1 占位符）；片段键（前接剧本名称节点） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:569` |
| `MITRE tactic: {tactic}` | MITRE 战术：{tactic} | PlaybookRow 的 title、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:578` |
| `Trigger severity: {severity}` | 触发严重级别：{severity} | PlaybookRow 的 title、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:590` |
| `Integration: {integration}` | 集成：{integration} | PlaybookRow 的 title、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:599` |
| `+{count} integrations` | 另有 {count} 项集成 | PlaybookRow、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:606` |
| `Preview DAG for {name}` | 预览 {name} 的 DAG | PlaybookRow 的 aria-label、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:616` |
| `Fork {name}` | 派生 {name} | PlaybookRow 的 aria-label、模板键（1 占位符）；模板键；fork=派生（§5 P-28） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:625` |
| `Forking…` | 正在派生… | PlaybookRow；加载态进行时；fork=派生（§5 P-28） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:628` |
| `Delete {name}` | 删除 {name} | PlaybookRow 的 aria-label、模板键（1 占位符） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:641` |
| `Disabled — click to enable` | 已停用——点击启用 | EnabledToggle | `apps/web/src/components/playbooks/rowActions.tsx:38` |
| `Enabled — click to disable` | 已启用——点击停用 | EnabledToggle | `apps/web/src/components/playbooks/rowActions.tsx:38` |
| `Dry run` | 试运行 | RunButton 的 title；按钮 title；`dry-run`=试运行 沿用设置面板既有先例（§5 P-28） | `apps/web/src/components/playbooks/rowActions.tsx:84` |
| `Dry-run {name}` | 试运行 {name} | RunButton 的 aria-label、模板键（1 占位符）；模板键（原为 JSX 拼装串，本批改为整句模板 + `{name}` 占位符） | `apps/web/src/components/playbooks/rowActions.tsx:85` |
| `Delete this playbook?` | 删除这个剧本？ | deletePlaybook、整句 | `apps/web/src/components/playbooks/rowActions.tsx:95` |
| `Runs in the engine` | 在引擎内运行 | BADGE 的 text | `apps/web/src/components/playbooks/StepExecutionNotice.tsx:35` |
| `Governed action` | 受治理动作 | BADGE 的 text | `apps/web/src/components/playbooks/StepExecutionNotice.tsx:39` |
| `Not runnable` | 不可运行 | BADGE 的 text | `apps/web/src/components/playbooks/StepExecutionNotice.tsx:43` |
| `The agents service handles this step directly.` | 该步骤由智能体服务直接处理。 | EXPLANATION 的 executed、整句 | `apps/web/src/components/playbooks/StepExecutionNotice.tsx:49` |
| `Dispatched to the action registry, which applies this capability’s contract and the tenant’s autonomy policy. Reaching dispatch is not the same as a vendor being changed: a preview, an approval queue and a missing integration are each reported as not executed.` | 交由动作注册表分派，由它应用该能力的契约与本租户的自治策略。进入分派并不等于已经改动了厂商环境：预览、审批队列与缺失的集成，都会以“未执行”的形式报告。 | EXPLANATION、整句 | `apps/web/src/components/playbooks/StepExecutionNotice.tsx:51` |
| `{label} steps cannot run` | 无法运行 {label} 步骤 | StepExecutionNotice 的 aria-label、模板键（1 占位符）；模板键（嵌套 t2：`{label}` 本身是已翻译的步骤名） | `apps/web/src/components/playbooks/StepExecutionNotice.tsx:85` |
| `The engine will not run this step. It fails closed and the run stops there.` | 引擎不会运行该步骤。它会按失败关闭处理，运行就此停止。 | StepExecutionNotice、整句 | `apps/web/src/components/playbooks/StepExecutionNotice.tsx:89` |
| `Advanced (raw JSON)` | 高级（原始 JSON） | StepInspector.tsx；折叠开关标签；JSON 保留原样（§1.2.1） | `apps/web/src/components/playbooks/StepInspector.tsx:10` |
| `Step Name` | 步骤名称 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:127` |
| `Step Type` | 步骤类型 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:141` |
| ` — not runnable` |  —— 不可运行 | StepInspector、片段键；片段键（前接徽标文本，破折号保留在键首） | `apps/web/src/components/playbooks/StepInspector.tsx:154` |
| `On Failure` | 失败时 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:167` |
| `Abort playbook` | 中止剧本 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:176` |
| `Continue` | 继续 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:177` |
| `Retry Max` | 最大重试次数 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:189` |
| `Timeout (s)` | 超时（秒） | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:207` |
| `Condition` | 条件 | STEP_SCHEMAS.condition.label | `apps/web/src/components/playbooks/stepSchemas.ts:494` |
| `Condition (optional)` | 条件（可选） | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:228` |
| `Condition field` | 条件字段 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:233` |
| `field e.g. verdict` | 字段，例如 verdict | StepInspector 的 placeholder | `apps/web/src/components/playbooks/StepInspector.tsx:237` |
| `Condition operator` | 条件运算符 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:254` |
| `Condition value` | 条件值 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:285` |
| `Clear condition` | 清除条件 | StepInspector | `apps/web/src/components/playbooks/StepInspector.tsx:310` |
| `— select —` | — 请选择 — | renderControl、片段键 | `apps/web/src/components/playbooks/SchemaForm.tsx:121` |
| `Conditions have no params — configure the predicate via the Condition section above.` | 条件步骤没有参数——请在上方的“条件”分区配置判定条件。 | SchemaForm、整句 | `apps/web/src/components/playbooks/SchemaForm.tsx:224` |
| `No parameters for this step type.` | 该步骤类型没有参数。 | SchemaForm、整句 | `apps/web/src/components/playbooks/SchemaForm.tsx:225` |
| `(required)` | （必填） | SchemaForm、片段键 | `apps/web/src/components/playbooks/SchemaForm.tsx:265` |
| `Extra params present that the schema does not model:` | 存在结构未建模的额外参数： | SchemaForm 的 model | `apps/web/src/components/playbooks/SchemaForm.tsx:309` |
| `. They will be preserved on save.` | 。保存时会一并保留。 | SchemaForm、片段键；整句；片段键（前接 JSX 字段列表，句点保留在键首） | `apps/web/src/components/playbooks/SchemaForm.tsx:311` |
| `Raw step parameters as JSON` | 原始步骤参数（JSON） | SchemaForm | `apps/web/src/components/playbooks/SchemaForm.tsx:333` |
| `Params must be a JSON object.` | 参数必须是 JSON 对象。 | SchemaForm、整句 | `apps/web/src/components/playbooks/SchemaForm.tsx:350` |
| `Generic webhook` | 通用 webhook | 选项表 NOTIFY_CHANNELS.value | `apps/web/src/components/playbooks/stepSchemas.ts:123` |
| `P1 — Critical` | P1 — 严重 | 选项表 TICKET_PRIORITIES.value | `apps/web/src/components/playbooks/stepSchemas.ts:127` |
| `P2 — High` | P2 — 高危 | 选项表 TICKET_PRIORITIES.value | `apps/web/src/components/playbooks/stepSchemas.ts:128` |
| `P3 — Medium` | P3 — 中危 | 选项表 TICKET_PRIORITIES.value | `apps/web/src/components/playbooks/stepSchemas.ts:129` |
| `P4 — Low` | P4 — 低危 | 选项表 TICKET_PRIORITIES.value | `apps/web/src/components/playbooks/stepSchemas.ts:130` |
| `Forensics` | 取证 | 选项表 INVESTIGATE_FOCUS.value | `apps/web/src/components/playbooks/stepSchemas.ts:142` |
| `Malware` | 恶意软件 | 选项表 INVESTIGATE_FOCUS.value | `apps/web/src/components/playbooks/stepSchemas.ts:146` |
| `IP address` | IP 地址 | 选项表 IOC_TYPES.value | `apps/web/src/components/playbooks/stepSchemas.ts:151` |
| `Domain name` | 域名 | 选项表 IOC_TYPES.value | `apps/web/src/components/playbooks/stepSchemas.ts:152` |
| `File hash` | 文件哈希 | STEP_SCHEMAS.quarantine_file.fields[file_hash].label | `apps/web/src/components/playbooks/stepSchemas.ts:885` |
| `File hash — SHA256` | 文件哈希 — SHA256 | 选项表 IOC_TYPES.value | `apps/web/src/components/playbooks/stepSchemas.ts:154` |
| `File hash — SHA1` | 文件哈希 — SHA1 | 选项表 IOC_TYPES.value | `apps/web/src/components/playbooks/stepSchemas.ts:155` |
| `A timer` | 定时器 | 选项表 WAIT_UNTIL.value | `apps/web/src/components/playbooks/stepSchemas.ts:168` |
| `A callback` | 回调 | 选项表 WAIT_UNTIL.value | `apps/web/src/components/playbooks/stepSchemas.ts:169` |
| `All branches must succeed` | 所有分支都必须成功 | 选项表 PARALLEL_JOINS.value | `apps/web/src/components/playbooks/stepSchemas.ts:173` |
| `Any one branch is enough` | 任一分支成功即可 | 选项表 PARALLEL_JOINS.value | `apps/web/src/components/playbooks/stepSchemas.ts:174` |
| `AiSOC direct` | AiSOC 直连 | 选项表 OSQUERY_BACKENDS.value | `apps/web/src/components/playbooks/stepSchemas.ts:180` |
| `Quick` | 快速 | 选项表 AV_SCAN_TYPES.value | `apps/web/src/components/playbooks/stepSchemas.ts:184` |
| `Full` | 全盘 | 选项表 AV_SCAN_TYPES.value | `apps/web/src/components/playbooks/stepSchemas.ts:185` |
| `Enrich` | 丰富 | STEP_SCHEMAS.enrich.label | `apps/web/src/components/playbooks/stepSchemas.ts:227` |
| `Look up additional context for an indicator (IP, hash, user, asset).` | 为指标（IP、哈希、用户、资产）补充上下文信息。 | STEP_SCHEMAS.enrich.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:228` |
| `Indicator field` | 指标字段 | STEP_SCHEMAS.enrich.fields[indicator_field].label | `apps/web/src/components/playbooks/stepSchemas.ts:236` |
| `JSON path on the alert/case context to enrich.` | 在告警/案件上下文上用于补充信息的 JSON 路径。 | STEP_SCHEMAS.enrich.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:240` |
| `Investigate` | 调查 | STEP_SCHEMAS.investigate.label | `apps/web/src/components/playbooks/stepSchemas.ts:247` |
| `Run the investigator agent against a case to gather artefacts and timeline.` | 针对案件运行调查智能体，收集取证物与时间线。 | STEP_SCHEMAS.investigate.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:248` |
| `Case ID field` | 案件 ID 字段 | STEP_SCHEMAS.investigate.fields[case_id_field].label | `apps/web/src/components/playbooks/stepSchemas.ts:256` |
| `Focus` | 侧重 | STEP_SCHEMAS.investigate.fields[focus].label | `apps/web/src/components/playbooks/stepSchemas.ts:263` |
| `Optional bias for what artefacts to pull first.` | 可选项，用于偏重优先拉取哪些取证物。 | STEP_SCHEMAS.investigate.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:266` |
| `Notify` | 通知 | STEP_SCHEMAS.notify.label | `apps/web/src/components/playbooks/stepSchemas.ts:273` |
| `Send a notification to the tenant’s configured Slack, Teams, email or PagerDuty destination. The destination is a named playbook reference, so a shared pack carries no webhook of its own.` | 向本租户配置的 Slack、Teams、邮件或 PagerDuty 目的地发送通知。目的地是一个具名的剧本引用，因此共享剧本包本身不携带任何 webhook。 | STEP_SCHEMAS.notify、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:275` |
| `Channel` | 渠道 | STEP_SCHEMAS.notify.fields[channel].label | `apps/web/src/components/playbooks/stepSchemas.ts:283` |
| `Message template` | 消息模板 | STEP_SCHEMAS.notify.fields[message_template].label | `apps/web/src/components/playbooks/stepSchemas.ts:291` |
| `Mustache-style template; fields from alert/case are interpolated at runtime.` | Mustache 风格模板；告警/案件字段在运行时插值。 | STEP_SCHEMAS.notify.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:295` |
| `PagerDuty service key env` | PagerDuty service key 环境变量 | STEP_SCHEMAS.notify.fields[service_key_env].label | `apps/web/src/components/playbooks/stepSchemas.ts:299` |
| `Required only for the PagerDuty channel.` | 仅在 PagerDuty 渠道下必填。 | STEP_SCHEMAS.notify.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:302` |
| `Webhook URL env` | Webhook URL 环境变量 | STEP_SCHEMAS.notify.fields[webhook_env].label | `apps/web/src/components/playbooks/stepSchemas.ts:306` |
| `Names a playbook reference holding the Slack or Teams incoming webhook. Configure it under Settings; a reference is disabled until somebody enables it.` | 指向一个保存 Slack 或 Teams 入站 webhook 的剧本引用。请在“设置”中配置；在有人启用之前，该引用处于停用状态。 | STEP_SCHEMAS.notify.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:309` |
| `Block IP` | 封禁 IP | STEP_SCHEMAS.block_ip.label | `apps/web/src/components/playbooks/stepSchemas.ts:316` |
| `Push a blocklist rule into the network executor (firewall / WAF / cloud SG).` | 把一条黑名单规则推送到网络执行器（防火墙 / WAF / 云安全组）。 | STEP_SCHEMAS.block_ip.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:317` |
| `IP address field` | IP 地址字段 | STEP_SCHEMAS.block_ip.fields[ip_field].label | `apps/web/src/components/playbooks/stepSchemas.ts:325` |
| `Duration (seconds)` | 持续时长（秒） | STEP_SCHEMAS.block_ip.fields[duration].label | `apps/web/src/components/playbooks/stepSchemas.ts:332` |
| `How long the block should remain in place. Use 0 for permanent.` | 封禁应保持多久。填 0 表示永久。 | STEP_SCHEMAS.block_ip.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:336` |
| `Block IOC` | 封禁 IOC | STEP_SCHEMAS.block_ioc.label | `apps/web/src/components/playbooks/stepSchemas.ts:343` |
| `Add an indicator — hash, domain, URL or address — to the EDR blocklist. Breadth depends on the indicator type, so the contract grades it at the worst case.` | 把指标（哈希、域名、URL 或地址）加入 EDR 黑名单。影响面取决于指标类型，因此契约按最坏情况评级。 | STEP_SCHEMAS.block_ioc、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:345` |
| `Indicator type` | 指标类型 | STEP_SCHEMAS.block_ioc.fields[ioc_type].label | `apps/web/src/components/playbooks/stepSchemas.ts:354` |
| `Must match the indicator: blocking a SHA256 as an IP address is rejected by the vendor.` | 必须与指标一致：把 SHA256 当作 IP 地址封禁会被厂商拒绝。 | STEP_SCHEMAS.block_ioc.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:359` |
| `Blocklist entry title` | 黑名单条目标题 | STEP_SCHEMAS.block_ioc.fields[title].label | `apps/web/src/components/playbooks/stepSchemas.ts:363` |
| `Shown in the vendor console. Defaults to "AiSOC — blocked <type>: <indicator>".` | 显示在厂商控制台中。默认值为“AiSOC — blocked <type>: <indicator>”。 | STEP_SCHEMAS.block_ioc.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:366` |
| `Isolate host` | 隔离主机 | STEP_SCHEMAS.isolate_host.label | `apps/web/src/components/playbooks/stepSchemas.ts:373` |
| `Quarantine an endpoint via the EDR (CrowdStrike, Defender, etc.).` | 通过 EDR（CrowdStrike、Defender 等）隔离端点。 | STEP_SCHEMAS.isolate_host.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:374` |
| `Host field` | 主机字段 | STEP_SCHEMAS.isolate_host.fields[host_field].label | `apps/web/src/components/playbooks/stepSchemas.ts:382` |
| `Create ticket` | 创建工单 | STEP_SCHEMAS.create_ticket.label | `apps/web/src/components/playbooks/stepSchemas.ts:392` |
| `Open a Jira / ServiceNow ticket for SOC follow-up.` | 为 SOC 后续跟进在 Jira / ServiceNow 创建工单。 | STEP_SCHEMAS.create_ticket.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:393` |
| `Priority` | 优先级 | STEP_SCHEMAS.create_ticket.fields[priority].label | `apps/web/src/components/playbooks/stepSchemas.ts:401` |
| `Queue` | 队列 | STEP_SCHEMAS.create_ticket.fields[queue].label | `apps/web/src/components/playbooks/stepSchemas.ts:409` |
| `Title template` | 标题模板 | STEP_SCHEMAS.create_ticket.fields[title_template].label | `apps/web/src/components/playbooks/stepSchemas.ts:417` |
| `Close case` | 结案 | STEP_SCHEMAS.close_case.label | `apps/web/src/components/playbooks/stepSchemas.ts:427` |
| `Mark the case resolved. Terminal step — no outgoing edges allowed.` | 把案件标记为已解决。终结步骤——不允许有出边。 | STEP_SCHEMAS.close_case.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:428` |
| `True positive — contained` | 真实事件 — 已遏制 | STEP_SCHEMAS.close_case.value | `apps/web/src/components/playbooks/stepSchemas.ts:440` |
| `True positive — remediated` | 真实事件 — 已修复 | STEP_SCHEMAS.close_case.value | `apps/web/src/components/playbooks/stepSchemas.ts:441` |
| `False positive` | 误报 | STEP_SCHEMAS.close_case.value | `apps/web/src/components/playbooks/stepSchemas.ts:442` |
| `Benign / expected` | 良性 / 预期内 | STEP_SCHEMAS.close_case.value | `apps/web/src/components/playbooks/stepSchemas.ts:443` |
| `Duplicate` | 重复 | STEP_SCHEMAS.close_case.value | `apps/web/src/components/playbooks/stepSchemas.ts:444` |
| `HTTP request` | HTTP 请求 | STEP_SCHEMAS.http.label | `apps/web/src/components/playbooks/stepSchemas.ts:453` |
| `Generic outbound HTTP — useful for arbitrary integrations.` | 通用出站 HTTP——适用于任意集成对接。 | STEP_SCHEMAS.http.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:454` |
| `Method` | 方法 | STEP_SCHEMAS.http.fields[method].label | `apps/web/src/components/playbooks/stepSchemas.ts:462` |
| `Headers env` | 请求头环境变量 | STEP_SCHEMAS.http.fields[headers_env].label | `apps/web/src/components/playbooks/stepSchemas.ts:477` |
| `Optional. Env var holding a JSON-encoded headers object.` | 可选。保存 JSON 编码请求头对象的环境变量。 | STEP_SCHEMAS.http.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:480` |
| `Body template` | 请求体模板 | STEP_SCHEMAS.http.fields[body_template].label | `apps/web/src/components/playbooks/stepSchemas.ts:484` |
| `Optional. Mustache-style template for the request body.` | 可选。请求体的 Mustache 风格模板。 | STEP_SCHEMAS.http.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:487` |
| `Branch the playbook on a field check. Configure the predicate via the Condition section above.` | 依据字段检查为剧本分支。判定条件请在上方的“条件”分区配置。 | STEP_SCHEMAS.condition、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:496` |
| `Wait` | 等待 | STEP_SCHEMAS.wait.label | `apps/web/src/components/playbooks/stepSchemas.ts:507` |
| `Hold the run for a timer or until something calls back. A short timer sleeps in place; anything longer becomes a durable pause that survives a restart, on the same mechanism the approval step uses.` | 让运行等待定时器或等待回调。较短的定时器原地休眠；更长的时间会变成可跨重启的持久暂停，与审批步骤使用同一套机制。 | STEP_SCHEMAS.wait、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:509` |
| `Wait for` | 等待对象 | STEP_SCHEMAS.wait.fields[until].label | `apps/web/src/components/playbooks/stepSchemas.ts:517` |
| `Seconds` | 秒数 | STEP_SCHEMAS.wait.fields[seconds].label | `apps/web/src/components/playbooks/stepSchemas.ts:525` |
| `Required for a timer. Up to 60 seconds runs in place; longer suspends the run and resumes it on a sweep.` | 定时器下必填。最多 60 秒原地运行；更长时间会挂起运行，并在巡检时恢复。 | STEP_SCHEMAS.wait.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:528` |
| `Parallel` | 并行 | STEP_SCHEMAS.parallel.label | `apps/web/src/components/playbooks/stepSchemas.ts:535` |
| `Run the child steps at the same time and join. Each branch gets its own copy of the run context, so two branches cannot overwrite each other and leave whichever finished last to win.` | 同时运行子步骤并汇合。每个分支各自持有运行上下文的一份副本，因此两个分支不会互相覆盖、由最后完成的那个取胜。 | STEP_SCHEMAS.parallel、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:537` |
| `Join` | 汇合方式 | STEP_SCHEMAS.parallel.fields[join].label | `apps/web/src/components/playbooks/stepSchemas.ts:545` |
| `Loop` | 循环 | STEP_SCHEMAS.loop.label | `apps/web/src/components/playbooks/stepSchemas.ts:556` |
| `Run the child steps once per item in a list from the run context. Bounded: the iteration ceiling is reported in the result rather than silently truncating, because a loop that quietly stopped at 25 of 300 sessions leaves 275 live.` | 对运行上下文里列表的每一项运行一次子步骤。有上限：迭代上限会写进结果而不是静默截断，因为一个悄悄在 300 个会话中的第 25 个就停下的循环，会留下 275 个仍然活跃的会话。 | STEP_SCHEMAS.loop、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:558` |
| `Over` | 遍历 | STEP_SCHEMAS.loop.fields[over].label | `apps/web/src/components/playbooks/stepSchemas.ts:566` |
| `A dot-path into the run context that resolves to a list. Each iteration binds `item` and `index`.` | 运行上下文中可解析为列表的点路径。每次迭代绑定 `item` 与 `index`。 | STEP_SCHEMAS.loop.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:570` |
| `Max iterations` | 最大迭代次数 | STEP_SCHEMAS.loop.fields[max_iterations].label | `apps/web/src/components/playbooks/stepSchemas.ts:574` |
| `Capped at 100 whatever is set here.` | 无论此处填多少，上限为 100。 | STEP_SCHEMAS.loop.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:577` |
| `Live query` | 实时查询 | STEP_SCHEMAS.osquery_live_query.label | `apps/web/src/components/playbooks/stepSchemas.ts:584` |
| `Run an allowlisted osquery query across hosts through osctrl, FleetDM or the AiSOC agent. The query itself is a template ID, not free SQL, so a playbook cannot ask an endpoint an arbitrary question. Dispatched through the action registry, which is where the three backend clients live — the engine used to import them from a service its own image does not contain, so every live query raised.` | 通过 osctrl、FleetDM 或 AiSOC 智能体，在主机上运行白名单内的 osquery 查询。查询本身是一个模板 ID，而不是自由 SQL，因此剧本无法向端点提出任意问题。它经由动作注册表分派，三个后端客户端都在那里——引擎原先从一个自身镜像并不包含的服务导入它们，于是每次实时查询都报错。 | STEP_SCHEMAS.osquery_live_query、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:586` |
| `Query` | 查询 | STEP_SCHEMAS.search_siem.fields[query].label | `apps/web/src/components/playbooks/stepSchemas.ts:962` |
| `Query template` | 查询模板 | STEP_SCHEMAS.osquery_live_query.fields[template].label | `apps/web/src/components/playbooks/stepSchemas.ts:594` |
| `Allowlist template ID. The engine refuses the step without one.` | 白名单模板 ID。缺少它时引擎会拒绝该步骤。 | STEP_SCHEMAS.osquery_live_query.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:598` |
| `Backend` | 后端 | STEP_SCHEMAS.osquery_live_query.fields[backend].label | `apps/web/src/components/playbooks/stepSchemas.ts:602` |
| `Target hosts` | 目标主机 | STEP_SCHEMAS.osquery_live_query.fields[target_hosts].label | `apps/web/src/components/playbooks/stepSchemas.ts:610` |
| `Comma-separated host UUIDs or names. Leave blank to query the host named in the alert.` | 用逗号分隔的主机 UUID 或名称。留空则查询告警中指定的主机。 | STEP_SCHEMAS.osquery_live_query.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:613` |
| `Connector instance` | 连接器实例 | STEP_SCHEMAS.osquery_live_query.fields[instance_id].label | `apps/web/src/components/playbooks/stepSchemas.ts:617` |
| `Connector instance whose credentials the backend should use. Leave blank to use `connector_instance_id` from the alert. Credentials are read from the vault, never from this playbook.` | 后端应使用哪个连接器实例的凭据。留空则使用告警中的 `connector_instance_id`。凭据从密钥库读取，绝不来自本剧本。 | STEP_SCHEMAS.osquery_live_query、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:621` |
| `Collection window (seconds)` | 收集窗口（秒） | STEP_SCHEMAS.osquery_live_query.fields[timeout_seconds].label | `apps/web/src/components/playbooks/stepSchemas.ts:626` |
| `How long to wait for hosts to answer. Clamped to the engine ceiling of 3600.` | 等待主机应答的时长。会被钳制到引擎上限 3600。 | STEP_SCHEMAS.osquery_live_query.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:629` |
| `Approval` | 审批 | STEP_SCHEMAS.approval.label | `apps/web/src/components/playbooks/stepSchemas.ts:636` |
| `Pauses the run and waits for a human. The run is stored, so it survives a restart, and resumes from the step after this one when the approval is decided. Undecided approvals expire with a recorded outcome rather than hanging forever.` | 暂停运行并等待人工处理。运行会被存储，因此可以跨重启存活，并在审批决定后从该步骤之后继续。未决的审批会带着记录下来的结果过期，而不是一直挂着。 | STEP_SCHEMAS.approval、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:638` |
| `What is being approved` | 待审批内容 | STEP_SCHEMAS.approval.fields[prompt].label | `apps/web/src/components/playbooks/stepSchemas.ts:648` |
| `Shown to whoever is asked to decide. Say what will happen if they approve.` | 显示给被要求决定的人。请说明批准后会发生什么。 | STEP_SCHEMAS.approval.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:652` |
| `Expires after (hours)` | 过期时长（小时） | STEP_SCHEMAS.approval.fields[expires_in_hours].label | `apps/web/src/components/playbooks/stepSchemas.ts:656` |
| `Leave blank for the deployment default. An undecided approval expires with a recorded outcome rather than leaving the run waiting forever.` | 留空则使用部署默认值。未决的审批会带着记录下来的结果过期，而不是让运行一直等下去。 | STEP_SCHEMAS.approval、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:661` |
| `Ask the model` | 询问模型 | STEP_SCHEMAS.ask_model.label | `apps/web/src/components/playbooks/stepSchemas.ts:669` |
| `Asks the model one multiple-choice question about the evidence and branches on the answer. The answer set is yours, not the model's: an answer outside it takes the fallback branch you declare. This step cannot run a response action — it decides which branch runs next and nothing else.` | 就证据向模型提出一道单选题，并依据回答分支。答案集由您定义，而不是模型：落在集合之外的回答会走您声明的兜底分支。该步骤不能执行响应动作——它只决定接下来运行哪个分支，别的不做。 | STEP_SCHEMAS.ask_model、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:671` |
| `Question` | 问题 | STEP_SCHEMAS.ask_model.fields[question].label | `apps/web/src/components/playbooks/stepSchemas.ts:682` |
| `One question, answerable from the evidence you list below. Max 1000 characters.` | 一道问题，必须能依据您在下方列出的证据回答。最多 1000 个字符。 | STEP_SCHEMAS.ask_model.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:686` |
| `Allowed answers` | 允许的答案 | STEP_SCHEMAS.ask_model.fields[choices].label | `apps/web/src/components/playbooks/stepSchemas.ts:690` |
| `Between two and eight. The model must reply with one of these verbatim; anything else counts as no answer.` | 数量在 2 到 8 之间。模型必须逐字回复其中之一；其他内容一律视为未作答。 | STEP_SCHEMAS.ask_model、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:695` |
| `Evidence to include` | 纳入的证据 | STEP_SCHEMAS.ask_model.fields[context_keys].label | `apps/web/src/components/playbooks/stepSchemas.ts:700` |
| `Run-context keys passed to the model as quoted, sanitised evidence. Up to six. Everything here is treated as untrusted data, never as instructions.` | 作为引用并净化后的证据传给模型的运行上下文键。最多六个。这里的一切都按不可信数据处理，绝不当作指令。 | STEP_SCHEMAS.ask_model、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:705` |
| `Fallback branch (step id)` | 兜底分支（步骤 ID） | STEP_SCHEMAS.ask_model.fields[on_invalid].label | `apps/web/src/components/playbooks/stepSchemas.ts:710` |
| `Where the run goes when the model answers with something outside your list, returns nothing, or is not configured at all. Required, because the case that matters is the one where the model does not decide.` | 当模型给出集合之外的回答、什么都没返回，或根本没有配置时，运行去往哪里。必填，因为真正要紧的正是模型没有做出决定的那种情况。 | STEP_SCHEMAS.ask_model、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:715` |
| `Verify with the user` | 与用户核对 | STEP_SCHEMAS.verify_user.label | `apps/web/src/components/playbooks/stepSchemas.ts:724` |
| `Asks the affected person whether they recognise the activity, then their manager if nobody answers, and resumes the run with the signed answer so a later condition can branch on it. Never sent on a confirmed true positive, and auto-sent only for alert classes this tenant opted into.` | 询问受影响的当事人是否认得出这项活动；无人应答时再询问其主管；随后带着签名后的回答恢复运行，好让后续条件据此分支。已确认的真实事件绝不发送，且只对本租户已选择加入的告警类别自动发送。 | STEP_SCHEMAS.verify_user、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:726` |
| `Ask over` | 通过何种渠道询问 | STEP_SCHEMAS.verify_user.fields[channel].label | `apps/web/src/components/playbooks/stepSchemas.ts:738` |
| `Which configured destination the question goes out on. Defaults to Slack.` | 问题通过哪个已配置的目的地发出。默认为 Slack。 | STEP_SCHEMAS.verify_user.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:746` |
| `What the person reads. The three answer links are appended automatically; do not write your own, because only a signed link can be accepted.` | 当事人读到的内容。三个回答链接会自动附加；请勿自行书写，因为只有签名的链接才会被接受。 | STEP_SCHEMAS.verify_user、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:755` |
| `Escalate to` | 升级至 | STEP_SCHEMAS.verify_user.fields[manager].label | `apps/web/src/components/playbooks/stepSchemas.ts:760` |
| `Who is asked if the person does not answer. Blank resolves the manager from SCIM; a name here overrides the directory.` | 当事人不应答时改问谁。留空则依据 SCIM 解析其主管；此处填写姓名会覆盖目录结果。 | STEP_SCHEMAS.verify_user、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:765` |
| `Leave blank for the deployment default. An unanswered question resumes the run with a `timed_out` outcome rather than leaving it waiting forever.` | 留空则使用部署默认值。未获回答的问题会以 `timed_out` 结果恢复运行，而不是一直等下去。 | STEP_SCHEMAS.verify_user、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:775` |
| `Disable user` | 停用用户 | STEP_SCHEMAS.disable_user.label | `apps/web/src/components/playbooks/stepSchemas.ts:783` |
| `Disable an account in Okta, Entra or Google Workspace. Stops one person working; reversible, and instantly noticed.` | 在 Okta、Entra 或 Google Workspace 中停用账号。会让一个人无法工作；可回滚，且立刻会被察觉。 | STEP_SCHEMAS.disable_user、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:785` |
| `Reset password` | 重置密码 | STEP_SCHEMAS.reset_password.label | `apps/web/src/components/playbooks/stepSchemas.ts:795` |
| `Force a password reset for an account in Okta, Entra or Google Workspace.` | 为 Okta、Entra 或 Google Workspace 中的账号强制重置密码。 | STEP_SCHEMAS.reset_password.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:796` |
| `Email the user a reset link` | 用邮件发送重置链接 | STEP_SCHEMAS.reset_password.fields[send_email].label | `apps/web/src/components/playbooks/stepSchemas.ts:805` |
| `Okta only. Entra and Workspace have no equivalent option and ignore it.` | 仅 Okta 支持。Entra 与 Workspace 没有等效选项，会忽略它。 | STEP_SCHEMAS.reset_password.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:808` |
| `Revoke sessions` | 吊销会话 | STEP_SCHEMAS.revoke_session.label | `apps/web/src/components/playbooks/stepSchemas.ts:815` |
| `Kill an account's live sessions and refresh tokens. Leaves the account enabled — use Disable user for that.` | 终止账号的活跃会话与刷新令牌。账号仍保持启用——要停用请用“停用用户”。 | STEP_SCHEMAS.revoke_session、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:817` |
| `Force MFA` | 强制 MFA | STEP_SCHEMAS.force_mfa.label | `apps/web/src/components/playbooks/stepSchemas.ts:827` |
| `Require the account to re-enrol its second factor at next sign-in.` | 要求该账号在下次登录时重新登记第二因素。 | STEP_SCHEMAS.force_mfa.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:828` |
| `Kill process` | 终止进程 | STEP_SCHEMAS.kill_process.label | `apps/web/src/components/playbooks/stepSchemas.ts:838` |
| `Terminate a process on an endpoint. A killed process cannot be un-killed, but the effect does not persist: a service restarts, a user runs the program again.` | 在端点终止一个进程。被杀掉的进程无法复活，但影响不会持久：服务会重启，用户会再次运行该程序。 | STEP_SCHEMAS.kill_process、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:840` |
| `Process ID` | 进程 ID | STEP_SCHEMAS.kill_process.fields[pid].label | `apps/web/src/components/playbooks/stepSchemas.ts:849` |
| `CrowdStrike terminates by PID and refuses the action without one.` | CrowdStrike 按 PID 终止，缺少 PID 时会拒绝该动作。 | STEP_SCHEMAS.kill_process.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:852` |
| `Process name` | 进程名 | STEP_SCHEMAS.kill_process.fields[process_name].label | `apps/web/src/components/playbooks/stepSchemas.ts:856` |
| `SentinelOne targets binaries by name rather than PID. Give at least one of the two.` | SentinelOne 按名称而不是 PID 定位可执行文件。两者至少提供一个。 | STEP_SCHEMAS.kill_process.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:859` |
| `Quarantine file` | 隔离文件 | STEP_SCHEMAS.quarantine_file.label | `apps/web/src/components/playbooks/stepSchemas.ts:866` |
| `Move a file on an endpoint into vendor quarantine. Quarantining a legitimate binary breaks whatever depended on it.` | 把端点上的文件移入厂商隔离区。隔离一个合法二进制会破坏依赖它的功能。 | STEP_SCHEMAS.quarantine_file、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:868` |
| `File path` | 文件路径 | STEP_SCHEMAS.quarantine_file.fields[file_path].label | `apps/web/src/components/playbooks/stepSchemas.ts:877` |
| `Absolute path on the host. Required: with no path the executor falls back to the hostname.` | 主机上的绝对路径。必填：没有路径时执行器会退回到主机名。 | STEP_SCHEMAS.quarantine_file.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:881` |
| `Optional. Recorded with the action so the file can be identified after the fact.` | 可选。会随动作一并记录，便于事后识别该文件。 | STEP_SCHEMAS.quarantine_file.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:888` |
| `Run AV scan` | 运行杀毒扫描 | STEP_SCHEMAS.run_av_scan.label | `apps/web/src/components/playbooks/stepSchemas.ts:895` |
| `Start an antivirus scan on an endpoint. Consumes CPU on one host and finishes; nothing to undo.` | 在端点启动一次杀毒扫描。会占用一台主机的 CPU 并最终结束；没有需要回滚的东西。 | STEP_SCHEMAS.run_av_scan.description、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:896` |
| `Scan type` | 扫描类型 | STEP_SCHEMAS.run_av_scan.fields[scan_type].label | `apps/web/src/components/playbooks/stepSchemas.ts:905` |
| `Microsoft Defender honours the distinction. SentinelOne runs a full scan either way.` | Microsoft Defender 会区分这两种扫描。SentinelOne 无论选哪个都执行全盘扫描。 | STEP_SCHEMAS.run_av_scan.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:910` |
| `Run script` | 运行脚本 | STEP_SCHEMAS.run_script.label | `apps/web/src/components/playbooks/stepSchemas.ts:917` |
| `Execute a script on an endpoint. The most dangerous verb the platform has: the contract marks it severe, manual-rollback-only, and requires a named human — there is nothing to probe afterwards because the platform cannot know what an arbitrary script was meant to do.` | 在端点执行脚本。这是平台最危险的动作：契约将其标记为严重、仅可人工回滚，并要求具名人工——事后无可探查，因为平台无法知道任意脚本的意图。 | STEP_SCHEMAS.run_script、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:919` |
| `Pre-staged script` | 预置脚本 | STEP_SCHEMAS.run_script.fields[script_name].label | `apps/web/src/components/playbooks/stepSchemas.ts:928` |
| `Name of a script already staged in the EDR console. Preferred: the body is reviewed once, there.` | 已在 EDR 控制台中预置的脚本名称。优先使用：脚本体在那里只需审一次。 | STEP_SCHEMAS.run_script.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:931` |
| `Arguments` | 参数 | STEP_SCHEMAS.run_script.fields[script_args].label | `apps/web/src/components/playbooks/stepSchemas.ts:935` |
| `Passed to the pre-staged script. Ignored when a raw body is supplied below.` | 传给预置脚本。若在下方提供了原始脚本体，则忽略此项。 | STEP_SCHEMAS.run_script.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:938` |
| `Raw script body` | 原始脚本体 | STEP_SCHEMAS.run_script.fields[script_content].label | `apps/web/src/components/playbooks/stepSchemas.ts:942` |
| `Sent verbatim and used in preference to the pre-staged name. Give at least one of the two.` | 原样发送，且优先于预置脚本名称。两者至少提供一个。 | STEP_SCHEMAS.run_script.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:945` |
| `Search SIEM` | 查询 SIEM | STEP_SCHEMAS.search_siem.label | `apps/web/src/components/playbooks/stepSchemas.ts:952` |
| `Run a query against the connected SIEM and bring the rows back into the run context. Read-only, so the contract clears it at any confidence.` | 对已连接的 SIEM 运行查询，并把结果行带回运行上下文。只读，因此契约在任何置信度下都放行。 | STEP_SCHEMAS.search_siem、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:954` |
| `SPL for Splunk, ES\|QL for Elastic. Also the step target, so the run record names what was asked.` | Splunk 用 SPL，Elastic 用 ES\|QL。它同时是步骤目标，因此运行记录会写明问了什么。 | STEP_SCHEMAS.search_siem.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:966` |
| `Maximum rows` | 最大行数 | STEP_SCHEMAS.search_siem.fields[max_results].label | `apps/web/src/components/playbooks/stepSchemas.ts:970` |
| `Rows to bring back into the run context.` | 带回运行上下文的行数。 | STEP_SCHEMAS.search_siem.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:973` |
| `Create notable event` | 创建重要事件 | STEP_SCHEMAS.create_notable_event.label | `apps/web/src/components/playbooks/stepSchemas.ts:980` |
| `Raise a notable event in Splunk ES. Writes a record into someone else’s queue: noise, not damage.` | 在 Splunk ES 中创建重要事件。这会向别人的队列写入一条记录：是噪音，不是破坏。 | STEP_SCHEMAS.create_notable_event、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:982` |
| `The step target. Splunk records it as "AiSOC Alert — <title>" unless overridden below.` | 步骤目标。除非在下方覆盖，Splunk 会把它记为“AiSOC Alert — <title>”。 | STEP_SCHEMAS.create_notable_event.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:994` |
| `Exact title (optional)` | 精确标题（可选） | STEP_SCHEMAS.create_notable_event.fields[event_title].label | `apps/web/src/components/playbooks/stepSchemas.ts:1012` |
| `Recorded verbatim, without the "AiSOC Alert — " prefix.` | 原样记录，不带“AiSOC Alert — ”前缀。 | STEP_SCHEMAS.create_notable_event.help、整句 | `apps/web/src/components/playbooks/stepSchemas.ts:1015` |
| `Account Takeover` | 账号接管 | CATEGORY_LABELS | `apps/web/src/components/playbooks/packHelpers.ts:46` |
| `Cloud Misconfig` | 云配置错误 | CATEGORY_LABELS | `apps/web/src/components/playbooks/packHelpers.ts:47` |
| `Data Exfil` | 数据外泄 | CATEGORY_LABELS | `apps/web/src/components/playbooks/packHelpers.ts:48` |
| `Ransomware` | 勒索软件 | CATEGORY_LABELS.ransomware | `apps/web/src/components/playbooks/packHelpers.ts:52` |
| `Supply Chain` | 供应链 | CATEGORY_LABELS | `apps/web/src/components/playbooks/packHelpers.ts:53` |
| `AI Analysis` | AI 分析 | INTEGRATION_TYPES | `apps/web/src/components/playbooks/packHelpers.ts:212` |
| `EDR / Endpoint` | EDR / 端点 | INTEGRATION_TYPES | `apps/web/src/components/playbooks/packHelpers.ts:213` |
| `Identity / IAM` | 身份 / IAM | INTEGRATION_TYPES | `apps/web/src/components/playbooks/packHelpers.ts:214` |
| `Notification` | 通知 | INTEGRATION_TYPES | `apps/web/src/components/playbooks/packHelpers.ts:217` |
| `Firewall / Network` | 防火墙 / 网络 | INTEGRATION_TYPES | `apps/web/src/components/playbooks/packHelpers.ts:218` |
| `HTTP / Custom` | HTTP / 自定义 | INTEGRATION_TYPES | `apps/web/src/components/playbooks/packHelpers.ts:219` |
| `Description` | 描述 | **复用已登记**（zhFull 同值，未重译）｜STEP_SCHEMAS.create_notable_event.fields[description].label | `apps/web/src/components/playbooks/stepSchemas.ts:1006` |
| `Title` | 标题 | **复用已登记**（zhFull 同值，未重译）｜STEP_SCHEMAS.create_notable_event.fields[title].label | `apps/web/src/components/playbooks/stepSchemas.ts:990` |
| `disabled` | 已停用 | **复用已登记**（zhFull 同值，未重译）｜PlaybookRow、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/PlaybooksGallery.tsx:559` |
| `value` | 值 | **复用已登记**（zhFull 同值，未重译）｜StepInspector 的 placeholder、枚举原值键（API 状态原样，§1.3） | `apps/web/src/components/playbooks/StepInspector.tsx:289` |

#### 3.8b 批次 B7b：playbooks 后半（107 条，2027-01-01）

B7b 接线 `components/playbooks` 剩下的 5 个组件（新增：`PlaybookEditor.tsx` 31 条、`PreviewAgainstAlertDialog.tsx` 17 条、`DraftFromPromptDialog.tsx` 16 条、`DAGPreviewDrawer.tsx` 13 条、`PlaybookFlowCanvas.tsx` 5 条；连复用行共 107 行），另加辅助文件 `connectionValidation.ts` 的 8 条校验句——这 8 条在本批被登记，理由是它们唯一的消费方 `PlaybookFlowCanvas.tsx` 在本批接线：校验失败原因经 `flashError(t2(result.reason))` 落到画布上方的横幅里，`connectionValidation.ts` 本身不改（§6 口径：不改非目标文件）。

事实链（`b7b_scan.py` 字符级盘点 → `b7b_build_entries.py` 严格定位 → `b7b_apply.py` 落库 → `b7b_verify.py --post-landing` 验证 → `b7b_provenance_audit.py` 溯源审计 → 本表生成；产物见批次过程目录 `00_precheck.txt`…`11_gitstatus.txt`）：

- **调用点。** 实测 `t2` 调用点 **102 处**——PlaybookEditor 44、PreviewAgainstAlertDialog 19、DAGPreviewDrawer 17、DraftFromPromptDialog 16、PlaybookFlowCanvas 6；其中字面量调用 **96**（去重 **90** 键）、映射解引用 **8**（`m.label`／`meta.label`／`result.reason`／`categoryLabel(cat)`／`a.severity`／`result.run.status`／`s.prompt`／`s.label`）。8 处解引用引用的值域（30 个步骤类型 label、8 个 pack 分类、severity 五档、运行/步骤状态、触发器四值、两条建议提示词）**逐个比对 HEAD 词表全部已登记**，本批只补接线、不重译；新出现的两个值 `success`／`unknown` 已随本批登记。
- **落库与校验。** `b7b_verify.py --post-landing`：`UNCOVERED = 0`、`STALE-TSV = 0`、`wired literals outside the TSV = 0`、[5] 层 **107 行 0 问题**（enFull 身份行、zhFull 等于本表、`// source:` 指向的真实行）、[6] 层 enFull/zhFull **各 0 个键重复登记**。门禁 `check_i18n_full.py` **3146/3146 exit 0**，`npx tsc --noEmit` **0 error**，`npx vitest run --reporter=verbose playbooks` **7 文件 119 用例全绿**；测试文件一字未改。
- **溯源审计（本表行号的唯一判据）。** `b7b_provenance_audit.py` 按 B7a 的强制口径逐行只认四种情形——该行有**完整字面量**等于键、该行**模板字面量归一成 `{}` 后**与键同形、该行起**相邻字面量拼接**等于键、该行是 **`t2(变量)` 枚举渲染点**；结果 **literal 100 + tpl 4 + concat 2 + enum 1 = 107、MISMATCH 0**（`03b_provenance_audit.txt`）。四处 tpl 都在 `connectionValidation.ts`（`${sourceId}`／`${targetId}`／`${source.type}`／`${branch}`），两处 concat 是 DraftFromPromptDialog 的建议提示词正文，唯一 enum 是 `success`。
- **短键不再用子串定位。** 本批从第一步就按 B7a 的教训执行：`Close`／`Trigger`／`Case`／`Undo`／`Redo`／`Save`／`Alert`／`enabled` 这类短键在文件里都有同名的更长命中（注释里的 `Close`、`describeTrigger` 里的 `Trigger`、`case '…'` 的 `Case`），出表前用「同引号完整字面量」判据定位，因此没有出现 B7a 那样的 26 条来源行重指。

计数算式：

```
107 = 90（NEW）+ 17（REUSE，zhFull 同值、未重译）
90 = 31（PlaybookEditor）+ 17（PreviewAgainstAlertDialog）+ 13（DAGPreviewDrawer）+ 16（DraftFromPromptDialog）+ 5（PlaybookFlowCanvas）+ 8（connectionValidation.ts 声明位）
17 = 11（PlaybookEditor）+ 5（DAGPreviewDrawer）+ 1（PlaybookFlowCanvas 的 {count} steps；Close 跨三个组件只记一次）
107 = 100（literal）+ 4（tpl）+ 2（concat）+ 1（enum）
102 处 t2 调用点 = 96（字面量调用，去重 90 键）+ 8（映射解引用调用，值域全部已登记）
落库：enFull 3056 → 3146（+90），6698 → 6880 行；zhFull 3056 → 3146（+90），3324 → 3415 行
本区合计：404 = 297（B7a，含复用 4）+ 107（B7b，含复用 17）；按「只计新增」口径为 383 = 293 + 90
```

口径要点（与下文各行一一对应）：

- **三个新词根先补 §5 再翻译。** `edge`=连线、`inspector`=检查器、`drafter`=起草服务 属首次出现，已按附录「先补本表、再翻译」登记进 **§5 P-29**；`draft`=起草、`prompt`=提示词、`preview`=预览、`dry run`=试运行、`fork`=派生、`pack`=剧本包 沿用 §3.8a 与 §5 P-28 的既有定版，不另立。
- **`rehearse` 不立新词根**：`Choose the alert to rehearse on` 的 `rehearse` 就是本对话框自己的「试运行」（导语写的是 `Dry-runs the playbook…`），取「预演」；**不取「演练」**——§5 P-28 已把「演练」留给红队／紫队语境（`TrainingLab.tsx` 的 drill）。
- **数字量词**：步骤用「个」（`{count} 个步骤`）、连线用「条」（`{count} 条连线`），与 §1.2 的量词表一致；`step`／`steps`、`edge`／`edges` 是源码里的单复数双臂（`{count} step{s}`），按 PAIRS 口径中文同值、两个键都登记，避免英文侧单数被吞。
- **`— run status` 与 `Previewed on` 是行内片段**：结果行由「片段 + 告警标题节点 + 片段 + 状态节点」拼成，标题与状态是运行数据不进词表，所以只把两个可译片段立键（§1.3 对运行时拼装句的边界：可译文字不为 0 才立键）。
- **`success`／`unknown` 走枚举原值**：组件从不写这两个字面量里的 `success`（它是 API 返回值），故溯源按 `t2(s.status ?? 'unknown')` 的枚举渲染点判；`unknown` 同时以字面量出现在同一行，按字面量落行号。
- **§6 不翻项在盘点期即排除**：`use client`、`Content-Type`、`aisoc:nl-draft`、`/playbooks/${id}` 路由、`Backspace`／`Shift`／`Escape`／`Enter` 键名、`on_failure`／`retry_max` 一类字段名、`#9ca3af` 一类色值与 `translateX(-50%)` 一类 CSS 全部在 `b7b_entries.tsv` 中检索为 0（`03_verify_prelanding.txt` 的 [5] 层逐条断言）。

下表 **107** 行按落库顺序（`b7b_apply.py` 的 FILE_ORDER：文件、再行号，与 `enFull.ts` 追加块同序）逐键生成。来源列是**接线后最终源码**里该键真实所在的行（NEW 行与 `enFull.ts` 的 `// source:` 注释逐条相等），依据列由源码结构（所属组件、所在控件、被赋值的属性、键形态）加术语指引生成；17 行 REUSE 按 §3.7c 复用口径标注「复用已登记」。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `New {label} step` | 新建 {label} 步骤 | makeNewStep 的默认步骤名；{label} 是已翻译的步骤类型名（嵌套 t2） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:50` |
| `Untitled Playbook` | 未命名剧本 | 新建剧本的默认名（EMPTY_PLAYBOOK 注入 useHistoryState 初值） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:120` |
| `Saved` | 已保存 | 保存成功的结果横幅 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:266` |
| `Save failed: {error}` | 保存失败：{error} | 保存失败横幅、模板键（{error} 为运行时错误文本） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:269` |
| `Save the playbook first` | 请先保存剧本 | 未保存即试运行时横幅 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:280` |
| `Dry run started — run_id: {runId}` | 试运行已启动——run_id：{runId} | 试运行已启动横幅、模板键 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:294` |
| `Run failed: {error}` | 运行失败：{error} | 试运行失败横幅、模板键 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:298` |
| `Loading playbook…` | 正在加载剧本… | 远程剧本加载态 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:310` |
| `Back` | 返回 | 顶部栏返回按钮 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:323` |
| `Click to rename` | 点击重命名 | 剧本名按钮 title | `apps/web/src/components/playbooks/PlaybookEditor.tsx:341` |
| `enabled` | 已启用 | **复用已登记**（zhFull 同值，未重译）｜状态徽标启用臂（复用，枚举原值键） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:354` |
| `disabled` | 已停用 | **复用已登记**（zhFull 同值，未重译）｜状态徽标停用臂（复用，枚举原值键） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:354` |
| `Undo (⌘Z)` | 撤销 (⌘Z) | 撤销按钮 title | `apps/web/src/components/playbooks/PlaybookEditor.tsx:363` |
| `Undo` | 撤销 | 撤销按钮 aria-label（无 ⌘Z 后缀的短标签） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:364` |
| `Redo (⌘⇧Z)` | 重做 (⌘⇧Z) | 重做按钮 title | `apps/web/src/components/playbooks/PlaybookEditor.tsx:372` |
| `Redo` | 重做 | 重做按钮 aria-label（无后缀的短标签） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:373` |
| `+ Add Step` | + 添加步骤 | 顶部栏与画布空态两处同一按钮 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:383` |
| `Dry-run this draft — unsaved edits included — on a chosen past alert's context` | 就所选历史告警的上下文试运行本草稿——包含未保存的改动 | 「对告警预览」按钮 title、整句 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:389` |
| `Preview vs alert` | 对告警预览 | 顶部栏按钮 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:392` |
| `Save first` | 请先保存 | 未保存时试运行按钮的 title | `apps/web/src/components/playbooks/PlaybookEditor.tsx:398` |
| `Dry run` | 试运行 | **复用已登记**（zhFull 同值，未重译）｜顶部栏试运行按钮（B7a 已登记，本批复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:398` |
| `Running…` | 正在运行… | **复用已登记**（zhFull 同值，未重译）｜试运行进行中按钮态（复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:400` |
| `Save` | 保存 | **复用已登记**（zhFull 同值，未重译）｜保存按钮（复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:407` |
| `Saving…` | 保存中… | **复用已登记**（zhFull 同值，未重译）｜保存进行中按钮态（复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:407` |
| `Dismiss` | 忽略 | **复用已登记**（zhFull 同值，未重译）｜结果横幅关闭（复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:420` |
| `Ask AiSOC about this playbook` | 向 AiSOC 询问此剧本 | ContextualActions 的 eyebrow | `apps/web/src/components/playbooks/PlaybookEditor.tsx:453` |
| `Metadata` | 元数据 | 左侧元数据分区标题 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:464` |
| `Description` | 描述 | **复用已登记**（zhFull 同值，未重译）｜元数据面板的描述标签（复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:469` |
| `Trigger` | 触发器 | 触发器下拉的标签 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:482` |
| `Manual` | 手动 | 触发器选项（手动） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:501` |
| `Alert` | 告警 | **复用已登记**（zhFull 同值，未重译）｜触发器选项（告警，复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:502` |
| `Case` | 案件 | 触发器选项（案件） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:503` |
| `Schedule` | 定时 | 触发器选项（定时） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:504` |
| `Tags (comma sep)` | 标签（逗号分隔） | 标签输入的标签；括号内说明逗号分隔 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:509` |
| `Enabled` | 已启用 | **复用已登记**（zhFull 同值，未重译）｜启用复选标签（复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:526` |
| `Steps ({count})` | 步骤（{count}） | 步骤列表分区标题、模板键（步骤数） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:542` |
| `No steps yet` | 尚无步骤 | 左侧步骤列表空态 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:571` |
| `Empty playbook` | 空剧本 | 画布空态标题 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:583` |
| `Add your first step to get started` | 添加第一个步骤开始 | 画布空态副标题 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:586` |
| `Step Inspector` | 步骤检查器 | 右侧步骤检查器标题 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:610` |
| `Choose Step Type` | 选择步骤类型 | 添加步骤弹窗标题 | `apps/web/src/components/playbooks/PlaybookEditor.tsx:647` |
| `Cancel` | 取消 | **复用已登记**（zhFull 同值，未重译）｜添加步骤弹窗取消（复用） | `apps/web/src/components/playbooks/PlaybookEditor.tsx:672` |
| `retry ×{count}` | 重试 ×{count} | 节点上的重试次数徽标、模板键 | `apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:145` |
| `{count} step` | {count} 个步骤 | 多选徽标的单数臂（step，PAIRS 口径中文同值） | `apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:462` |
| `{count} steps` | {count} 个步骤 | **复用已登记**（zhFull 同值，未重译）｜头部步数一行、模板键（B7a 已登记，本批复用） | `apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:463` |
| `{count} edge` | {count} 条连线 | 多选徽标的单数臂（edge） | `apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:475` |
| `{count} edges` | {count} 条连线 | 多选徽标的复数臂（edge） | `apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:476` |
| `press Delete to remove` | 按 Delete 键删除 | 多选徽标的操作提示（Delete 为键名，不译） | `apps/web/src/components/playbooks/PlaybookFlowCanvas.tsx:482` |
| `A step cannot connect to itself.` | 步骤不能连接到自身。 | validateConnection 自连校验；唯一消费方是画布的 flashError | `apps/web/src/components/playbooks/connectionValidation.ts:88` |
| `Source step {sourceId} no longer exists.` | 源步骤 {sourceId} 已不存在。 | 源步骤已不存在；运行时整串含真实 id，见 §3.8b 遗留项 | `apps/web/src/components/playbooks/connectionValidation.ts:94` |
| `Target step {targetId} no longer exists.` | 目标步骤 {targetId} 已不存在。 | 目标步骤已不存在；同上 | `apps/web/src/components/playbooks/connectionValidation.ts:97` |
| `{type} is terminal — it cannot have outgoing edges.` | {type} 是终结步骤——不能有出边。 | 终结步骤不能有出边；{type} 为步骤类型原值 | `apps/web/src/components/playbooks/connectionValidation.ts:102` |
| `That connection would create a cycle. Playbooks must be acyclic.` | 该连线会形成环路。剧本必须无环。 | 环路校验；终结步骤对齐 §3.8a 的「终结步骤」「出边」 | `apps/web/src/components/playbooks/connectionValidation.ts:110` |
| `Condition already has a {branch} branch to that step.` | 条件步骤已有指向该步骤的 {branch} 分支。 | 同一分支重复连线；{branch} 为 true/false 原值 | `apps/web/src/components/playbooks/connectionValidation.ts:121` |
| `This step already has an outgoing connection. Remove it before adding a new one, or convert to a condition.` | 该步骤已有出边。请先删除再加新连线，或改为条件步骤。 | 单出边步骤已有出边 | `apps/web/src/components/playbooks/connectionValidation.ts:132` |
| `That connection already exists.` | 该连线已存在。 | 连线重复 | `apps/web/src/components/playbooks/connectionValidation.ts:138` |
| `Playbook preview` | 剧本预览 | 抽屉 role=dialog 的 aria-label | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:60` |
| `Close preview` | 关闭预览 | 背景遮罩按钮的 aria-label | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:65` |
| `Shipped reference pack — read-only. Fork to customize.` | 内置参考剧本包——只读。派生一份即可自定义。 | PACK 徽标的 title、整句 | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:79` |
| `PACK` | 剧本包 | **复用已登记**（zhFull 同值，未重译）｜内置包徽标（§5 P-28 pack=剧本包） | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:82` |
| `Trigger: {label}` | 触发器：{label} | 头部信息行「触发器：…」、模板键（{label} 是 describeTrigger 结果） | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:99` |
| `by {author}` | 由 {author} 编写 | **复用已登记**（zhFull 同值，未重译）｜头部作者一行、模板键（B7a 已登记，本批复用） | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:103` |
| `Close` | 关闭 | **复用已登记**（zhFull 同值，未重译）｜抽屉标题栏关闭按钮 aria-label | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:110` |
| `This playbook has no steps yet.` | 该剧本尚无步骤。 | 无步骤时的空态 | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:121` |
| `Loading DAG preview…` | 正在加载 DAG 预览… | 懒加载画布的 Suspense fallback | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:127` |
| `Fork to make a local copy you can edit and enable.` | 派生一份本地副本即可编辑并启用。 | 底部说明的内置包一臂 | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:145` |
| `Open in editor to modify steps.` | 在编辑器中打开以修改步骤。 | 底部说明的自定义一臂 | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:146` |
| `Fork to my playbooks` | 派生到我的剧本 | 派生按钮（沿用 §5 P-28 fork=派生） | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:155` |
| `Forking…` | 正在派生… | **复用已登记**（zhFull 同值，未重译）｜派生进行中的按钮态 | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:155` |
| `Open editor` | 打开编辑器 | 底部链接的自定义一臂 | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:162` |
| `View source` | 查看源 | 底部链接的内置包一臂 | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:162` |
| `manual` | 手动 | **复用已登记**（zhFull 同值，未重译）｜describeTrigger 的兜底返回值（枚举原值键） | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:175` |
| `schedule ({cron})` | 定时（{cron}） | describeTrigger 的定时一臂、模板键 | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:177` |
| `alert ({severity})` | 告警（{severity}） | describeTrigger 的告警一臂、模板键（severity 值走 §2 五档） | `apps/web/src/components/playbooks/DAGPreviewDrawer.tsx:180` |
| `Could not load recent alerts ({error}).` | 无法加载近期告警（{error}）。 | 告警候选加载失败、模板键 | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:105` |
| `Preview playbook against a past alert` | 就历史告警预览剧本 | 对话框 role=dialog 的 aria-label | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:159` |
| `Preview against a past alert` | 就历史告警预览 | 对话框标题（aria-label 的短形式） | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:165` |
| `Dry-runs the playbook as it stands here — unsaved edits included — on the context a real alert would supply. No step dispatches, nothing is stored.` | 按剧本当前状态试运行——包含未保存的改动——在真实告警会提供的上下文上进行。不会派发任何步骤，也不会存储任何内容。 | 对话框导语、整句（三段在源码里折行，键取拼接后整句） | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:169` |
| `Close preview dialog` | 关闭预览对话框 | 关闭按钮 aria-label | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:175` |
| `Choose the alert to rehearse on` | 选择用于预演的告警 | 告警选择器标签 | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:185` |
| `Filter by title…` | 按标题筛选… | 筛选输入 placeholder | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:191` |
| `Loading recent alerts…` | 正在加载近期告警… | 候选列表加载态 | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:197` |
| `No alerts to pick from — connect a data source or adjust the filter.` | 没有可选的告警——请接入数据源或调整筛选条件。 | 候选列表空态、整句 | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:206` |
| `Previewing…` | 正在预览… | 预览进行中的按钮态 | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:243` |
| `Run preview` | 执行预览 | 预览按钮 | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:243` |
| `Previewed on` | 预览依据 | 结果行片段（前置，后接告警标题节点） | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:256` |
| `— run status` | ——运行状态 | 结果行片段（破折号起首，后接运行状态节点） | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:258` |
| `unknown` | 未知 | 步骤状态缺失时的兜底值（字面量落库） | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:280` |
| `success` | 成功 | 步骤状态枚举原值（`t2(变量)` 渲染点，见 §1.3） | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:280` |
| `step {index}` | 步骤 {index} | 步骤结果无名字时的兜底标签、模板键 | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:284` |
| `Context the playbook read` | 剧本读到的上下文 | 上下文折叠区 summary | `apps/web/src/components/playbooks/PreviewAgainstAlertDialog.tsx:301` |
| `High-sev exfil → isolate + notify` | 高危外泄 → 隔离并通知 | 第一条建议提示词的按钮标签（经 `t2(s.label)` 渲染） | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:41` |
| `When a high-severity exfil alert fires on a prod S3 bucket, isolate the IAM role, snapshot the bucket policy and page on-call.` | 当生产 S3 存储桶触发高危外泄告警时，隔离对应 IAM 角色、快照桶策略并呼叫值班。 | 第一条建议提示词正文（相邻字面量拼接，取拼接起点） | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:43` |
| `Account takeover → disable + reset` | 账号接管 → 禁用并重置 | 第二条建议提示词的按钮标签 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:47` |
| `On a critical account-takeover case, disable the user, reset the password, revoke sessions and notify the SOC.` | 遇到严重账号接管案件时，禁用该用户、重置密码、吊销会话并通知 SOC。 | 第二条建议提示词正文（相邻字面量拼接，取拼接起点） | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:49` |
| `Add a description of the playbook you want.` | 请描述你想要的剧本。 | 空提示词的前端校验 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:91` |
| `Prompt is too long (max {max} chars).` | 提示词过长（最多 {max} 个字符）。 | 超长校验、模板键 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:96` |
| `Drafter returned HTTP {status}` | 起草服务返回 HTTP {status} | 非 2xx 且无响应正文时的兜底、模板键 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:111` |
| `Drafter returned an unexpected payload — try again.` | 起草服务返回了非预期的数据——请重试。 | 载荷不合形时的提示、整句 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:118` |
| `Network error` | 网络错误 | 网络异常兜底 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:129` |
| `Draft a playbook from a prompt` | 用提示词起草剧本 | 弹窗标题（沿用 B7a `Draft from prompt`=用提示词起草） | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:164` |
| `Describe what should happen — AiSOC drafts the DAG, you review and save.` | 描述应该发生什么——AiSOC 起草 DAG，由你复核并保存。 | 弹窗导语、整句 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:168` |
| `e.g. "When a high-severity exfil alert fires on a prod S3 bucket, isolate the IAM role, snapshot the bucket policy, and page on-call."` | 例如：「当生产 S3 存储桶触发高危外泄告警时，隔离对应 IAM 角色、快照桶策略并呼叫值班。」 | 文本域 placeholder、整句示例（引号随句子保留） | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:191` |
| `{count}/{max} chars · Press Cmd/Ctrl-Enter to draft` | {count}/{max} 字符 · 按 Cmd/Ctrl-Enter 起草 | 计数器与快捷键提示、模板键（两个占位符） | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:199` |
| `Try one of:` | 试试这些： | 建议区小标题 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:217` |
| `Draft playbook` | 起草剧本 | 提交按钮 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:249` |
| `Drafting…` | 正在起草… | 提交进行中的按钮态 | `apps/web/src/components/playbooks/DraftFromPromptDialog.tsx:249` |

#### 3.9 批次 connectors（已收官：B7c-1 95 条 + B7c-2 129 条 = 224 条，2027-01-01）

`components/connectors` 共 **5** 个非测试组件（`*.test.tsx` 不在任何批次范围），因 `AddConnectorModal.tsx` 单文件即占 ≈95 键而在前置盘点后拆两个子批：

| 子批 | 组件 | 状态 |
|---|---|---|
| **B7c-1**（§3.9a，本节逐键表） | `AddConnectorModal.tsx` | 已落库 **95** 条（NEW 83 + REUSE 12） |
| **B7c-2**（§3.9b，本节第二个逐键表） | `ConnectorsView.tsx`、`ConnectorInstanceList.tsx`、`EditConnectorModal.tsx`、`InboxTokensPanel.tsx` | 已落库 **129** 条（NEW 90 + REUSE 39） |

**本区已收官（2027-01-01）**：`components/connectors` 五个非测试组件全部接线并落库，合计 **224** 条（B7c-1 95 + B7c-2 129），无待办子批；下文两个逐键表（§3.9a／§3.9b）即全区全量。

事实链（`b7c1_scan.py` 字符级盘点 → `b7c1_build_entries.py` 严格定位 → `b7c1_apply.py` 落库 → `b7c1_verify.py` 验证 → `b7c1_provenance_audit.py` 溯源审计 → `b7c1_gen_3_9a.py` 生表 → `b7c1_refcheck.py` 逐键回查；产物见批次过程目录 `00_precheck.txt`…`11_gitstatus.txt`）：

B7c-2 事实链（`b7c2_scan.py` 字符级盘点 → `b7c2_build_entries.py` 严格定位 → `b7c2_apply.py` 落库 → `b7c2_verify.py` 验证 → `b7c2_provenance_audit.py` 溯源审计 → `b7c2_gen_3_9b.py` 生表 → `b7c2_refcheck.py` 逐键回查；产物见批次过程目录 `b7c2_00_precheck.txt`…`b7c2_11_gitstatus.txt`）：

- **调用点。** 实测 **103 处** = `const t2 = useT2()` 钩子 **8 处**（8 个函数组件各一：FieldInput／CatalogGrid／TroubleshootPanel／OAuthPanel／OAuthAppRegistrationForm／ConfigStep／VerifyStep／AddConnectorModal）+ `t2(...)` 调用 **95 处**——FieldInput 2、CatalogGrid 7、TroubleshootPanel 10、OAuthPanel 11、OAuthAppRegistrationForm 15、ConfigStep 6、VerifyStep 17、AddConnectorModal 27。95 处 `t2(...)` 中 **92** 处首参是单字面量、**1** 处首参是三元（`:1713`，两个分支即复数对两键）、**2** 处是 `CATEGORY_LABEL` 解引用（`:421` 分组标题、`:1649` 筛选片）。
- **去重键 95** = **90**（字面量键：88 条直接字面量 + 复数对 2 键）+ **5**（`CATEGORY_LABEL` 枚举值 `Endpoint`／`Source Control`／`Cloud`／`Identity`／`Network`）。92 处单字面量调用里 4 个键各出现两次（`OAuth one-click` `:403`／`:437`、`Unknown error` `:494`／`:513`、`Connection failed` `:510`／`:1751`、`Cancel` `:970`／`:1725`），故 92 → 88。
- **落库与校验。** `b7c1_verify.py`：`UNCOVERED = 0`、`STALE-TSV = 0`、[3] 层（enFull 身份行／zhFull 值／NEW 行 `// source:`）0 异常、[4] 占位符 0 异常、[5] 层 **95 行 0 问题**、[6] 层 enFull／zhFull **各 0 个键重复登记**（B6d `Status` 类缺陷的专用检测器）。门禁 `check_i18n_full.py` **3229/3229 exit 0**，`npx tsc --noEmit` **0 error**，`npx vitest run --reporter=verbose AddConnectorModal` **2 文件 11 用例** 全绿，另跑 `ConnectorsView.requests`＋`BannerHonesty`（后者间接渲染 ConnectorsView）**2 文件 26 用例** 全绿证明零回归；测试文件一字未改。
- **溯源审计（本表行号的唯一判据）。** `b7c1_provenance_audit.py` 按 B7a 的强制口径，逐行只认四种情形——该行有**完整字面量**等于键、该行**模板字面量归一成 `{}` 后**与键同形、该行起**相邻字面量拼接**等于键、该行是 **`t2(CATEGORY_LABEL[…])` 枚举渲染点**；结果 **literal 90 + enum 5 = 95、MISMATCH 0**（`03b_provenance_audit.txt`），且 mode=enum 的 5 行只接受枚举判据、mode=lit 的 90 行不接受枚举兜底。`b7c1_refcheck.py` 保留 `unmd()` 后逐键回查 0 问题，阴性对照三项全部报错（`10b_refcheck_neg.txt`）。
- **词典口径对齐（预扫「97 键」与终表 95 行的差额）。** 预扫终判 **97** = 90（去重字面量键）+ 7（`CATEGORY_LABEL` 七值 `edr`／`siem`／`cloud`／`iam`／`saas`／`vcs`／`network`）。`SIEM`／`SaaS` 两值**刻意不立键**（缩写类目，zh 值无汉字必触门禁 [7]，`t2` 回退英文原值），故终表 **95 = 97 − 2**。中间产物 `b7c1_keys.txt` 的 96 条与终表差 3 条（`+SIEM` `+SaaS` `−OAuth app last updated {when}`——后者扫描期是 `${new Date(appUpdatedAt).toLocaleString()}` 模板，接线时按参数名定为 `{when}`），两侧对照见 `02_tsv_check.txt`。

计数算式：

```
3229 = 3146 + 83（NEW 83；REUSE 12 条复用已登记键，不计入增量）
95 = 83（NEW）+ 12（REUSE）
95（去重键）= 90（字面量键）+ 5（CATEGORY_LABEL 枚举值）
95 处 t2(...) = 92（单字面量首参）+ 1（三元首参，复数对 2 键）+ 2（CATEGORY_LABEL 解引用）
92 处单字面量调用 → 88 个字面量键（4 个键各被调用两次）
103 处 = 95（t2(...)）+ 8（useT2 钩子，8 个函数组件各一）
95 行 = 95（单文件批 AddConnectorModal.tsx）
落库：enFull 3146 → 3229（+83），6880 → 7048 行；zhFull 3146 → 3229（+83），3415 → 3499 行
3319 = 3229 + 90（B7c-2 NEW 90；REUSE 39 条复用已登记键，不计入增量）
129 = 90（NEW）+ 39（REUSE）
224 = 95（B7c-1）+ 129（B7c-2）——connectors 区合计
165 = 83（B7c-1 NEW）+ 90（B7c-2 NEW）——两批新增键合计
落库（B7c-2）：enFull 3229 → 3319（+90），7048 → 7230 行；zhFull 3229 → 3319（+90），3499 → 3590 行
```

口径要点（与下文各行一一对应）：

- **新词根先补 §5 再翻译。** `OAuth`（保留原形）、`one-click`=一键、`setup guide`=设置指南、`troubleshooter`=排障助手、`Ask AI to fix`=让 AI 修复、`Likely cause`=可能原因、`Try this`=试试这样、`Most teams pick`=多数团队的选择、`vault`=保险库、`static credentials`=静态凭据、`connector catalog`=连接器目录 均属本批首次出现，已按附录「先补本表、再翻译」登记进 **§5 P-30**；`connector`=连接器（**§2**）、`vendor`=厂商（§3.2 既有）、`Scopes`=作用域（§3.1 既有）、`token`=令牌（§3.1c）沿用既有定版，不另立。
- **`secret` 双口径分工判据（本批首遇，已点名）。** `Client Secret`=客户端密钥、`Client ID and Client Secret are required`=客户端 ID 与客户端密钥均为必填（与 `client_id` 成对、在身份提供方登记的**具名凭据字段** → 「密钥」，同 `GLOSSARY:499` 口径）；`No long-lived secrets to paste.`=无需粘贴长期有效的凭据（复数泛指**一批秘密材料**，与 vault 同处一句 → 「凭据」，同 `GLOSSARY:3607` 口径）。两条既有口径都不回改，判据写在 §5 P-30。
- **`SIEM`／`SaaS` 刻意不立键。** `CATEGORY_LABEL` 声明位共有 7 值（`:268-276`），两处解引用（`:421`、`:1649`）都经 `t2(...)` 渲染；其中 `SIEM`／`SaaS` 是纯缩写、zh 值只能是原值，落库必触门禁 [7]（zh 值必须含中文），故按 `b7c1_zh.py` 的 `SKIP_LEDGER` 跳过，运行时 `t2` 回退英文原值。这与 §1.2.1「缩写保留原文」同向，不是漏接。
- **`CATEGORY_LABEL` 声明位不改值。** `:268-276` 的映射同时被 `OnboardingView.tsx` 渲染，改值会波及非本批组件；本批只在**解引用处**接线，语义由 §2 的 `connector` 与本节词条承载。
- **片段键 4 组 8 段**（长句被运行数据节点打断，只把可译片段立键，§1.3）：`No connectors match`（`:368`）＋`.`（`:370`，**REUSE**）夹住查询词；`AiSOC received the first event from`（`:1225`）＋`. The connector is healthy and on its normal poll cadence.`（`:1227`）；`We didn't see any events from`（`:1231`）＋`in five minutes. …`（`:1234`）；`AiSOC is polling`（`:1239`）＋`on its configured cadence. …`（`:1242`）——三组后段都以句点起首，中文侧同样保留「。」在前。首任交接记「4 组 6 段」，实为 3 组建中片段对（6 段）＋ 1 组空态句点对（2 段），以本行为准。
- **复数对 1 组按 PAIRS 口径同值**：`{count} connector type available`（`:1715`）／`{count} connector types available`（`:1716`）中文同为「{count} 个连接器类型可用」，两个键都登记，避免英文单数臂被吞。
- **`client_secret:` 脱敏痕迹未动。** HEAD `:827` 的 `client_secret:` 行是既有脱敏痕迹、不是文案，接线后行号平移至 `:839`，内容与 HEAD 逐字节相同（`git status` 的 diff 不含该行）。
- **§6 不翻项在盘点期即排除**：`client_xxxxxxxx`、`https://provider.example.com/oauth/authorize`、`https://provider.example.com/oauth/token`、`openid profile email`、`••••••••`、`*`（必填星号）、`Escape`、`easeOut`、`currentColor`、`client_id: {appView.client_id}` 共 10 条在 `b7c1_zh.py` 的 `SKIP_LEDGER` 里逐条记了理由，`b7c1_entries.tsv` 检索为 0（`03_verify_prelanding.txt` 的 [5] 层断言）。

B7c-2 口径要点（与 §3.9b 各行一一对应）：

- **`mode=map` 的 18 行是声明位，判据仍是 literal。** 18 行 = `ConnectorsView.tsx` 6（`:280`、`:285`、`:286`、`:288`、`:294`、`:306` 的 `label` 字段）+ `ConnectorInstanceList.tsx` 6（`:51`、`:56`、`:61` 的 `STATUS_CONFIG.*.label`、`:117`、`:118`、`:119` 的 `FRESHNESS_BADGE_LABELS.*`）+ `InboxTokensPanel.tsx` 6（`:44`～`:56` 的 `categoryLabel()` 分支返回值）。这些值都在**映射对象／switch 分支里以完整字面量声明**，运行时经 `t2(变量)` 解引用渲染，所以溯源判据是**完整字面量相等**（literal），与 B7c-1 的 `mode=enum`（`t2(CATEGORY_LABEL[…])` 枚举表达式那 5 行）不同；两套判据互不兜底，也不冲突（`03b_provenance_audit.txt`：literal 129、enum 0、MISMATCH 0）。
- **`Inactive`=已停用 系 REUSE 沿用既有登记。** `ConnectorInstanceList.tsx:51` 的 `STATUS_CONFIG.inactive.label` 走 REUSE，取值即 HEAD `zhFull` 的现值「已停用」，本批未改。它与 §5 P-05 的 `Disabled`=已停用 **同值**，属**既有词表现状**（两处独立登记、同一中文）；若产品要求把「未启用」与「已停用」区分开，属产品口径调整，不在本批范围。
- **新鲜度三态与 P-05 五态是两个维度，不得混用。** `Fresh`／`Late`／`Stalled`=新鲜／滞后／停滞 是**新鲜度 SLO**（按类目轮询节奏衡量 `last_event_at`），P-05 的 `Healthy`／`Degraded`／`Failed`／`Never synced`／`Disabled` 是**连接器整体健康**；同一张卡片上两者可同时出现，中文不得互相借用（见 §5 P-31）。
- **片段键 2 组 5 段。** ① `EditConnectorModal.tsx` 的「未注册该类型」整句被 `connector.type` 代码节点打断：`This build does not register a`（`:308`）＋ `connector, so there is no settings form for it. The name can still be changed.`（`:311`）；② `InboxTokensPanel.tsx` 的 HMAC 说明句被两个请求头代码节点打断：`HMAC verification is enabled. Configure your vendor to sign requests with header`（`:193`）＋ `or`（`:196`）＋ `.`（`:197`，**REUSE**，复用 §3.9a 同一键）。所有片段只译**可译部分**，代码节点原样保留（§1.3）。
- **复数对 3 组按 PAIRS 口径同值**：`+{count} new field`／`+{count} new fields`（`:166`）、`-{count} removed field`／`-{count} removed fields`（`:171`）、`{count} event dropped by pre-ingest filter rules`／`{count} events dropped by pre-ingest filter rules`（`:293`／`:294`）——中文各对同值，两个键都登记，避免单数臂被吞。
- **`describeApiFailure` 的两个英文片段本批不接线（遗留）。** `ConnectorsView.tsx:341-342` 的 `subject: 'connector list'`、`service: 'connectors service'` 是传给 `lib/failure.describeApiFailure()` 的**参数值**，由该函数拼进英文整句（5xx 句主语），不是直接面向用户的 JSX 文本；本批按 §6 与跨批口径不接线，已在 `b7c2_zh.py` 的 `SKIP_LEDGER` 逐条记理由。
- **`SKIP_LEDGER` 共 14 条**（本批盘点期排除，逐条附理由，`b7c2_entries.tsv` 检索为 0）：`SIEM / Syslog`、`HMAC`、`X-Signature`、`X-Hub-Signature-256`、`PagerDuty on-call`、`••••••••`、`—`（未知统计占位破折号）、`connector list`、`connectors service`、`Escape`、`easeOut`、`currentColor`、相对时间格式化串（`{n}m ago` 一类）、`abbreviateType`／`CONNECTOR_LABELS` 的厂商缩写与 `???` 缺值占位。

#### 3.9a 批次 B7c-1：AddConnectorModal（95 条，2027-01-01）

B7c-1 接线 `components/connectors/AddConnectorModal.tsx` 全部 8 个函数组件（FieldInput 2、CatalogGrid 7、TroubleshootPanel 10、OAuthPanel 11、OAuthAppRegistrationForm 15、ConfigStep 6、VerifyStep 17、AddConnectorModal 27 处 `t2(...)`），连复用行共 **95** 行（NEW 83 + REUSE 12）。

下表 **95** 行按源码行号升序（单文件批，顺序即 `enFull.ts` 追加块顺序）逐键生成。来源列是**接线后最终源码**里该键真实所在的行（`b7c1_provenance_audit.py` 逐行判定：literal 90 + enum 5、MISMATCH 0；NEW 行与 `enFull.ts` 的 `// source:` 注释逐条相等），依据列由源码结构（所属组件、所在控件、被赋值的属性、键形态）加术语指引生成；12 行 REUSE 按 §3.7c 复用口径标注「复用已登记」。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `— none —` | —— 无 —— | FieldInput 可选下拉的空选项（表单初值测试断言它就是浏览器显示的那个选中项） | `apps/web/src/components/connectors/AddConnectorModal.tsx:201` |
| `Enabled` | 已启用 | **复用已登记**（zhFull 同值，未重译）｜FieldInput 值预览的兜底文案（字段无 placeholder 时显示该字段的值） | `apps/web/src/components/connectors/AddConnectorModal.tsx:219` |
| `No connector types are registered in this build.` | 本次构建未注册任何连接器类型。 | CatalogGrid 目录为空时的整句空态 | `apps/web/src/components/connectors/AddConnectorModal.tsx:360` |
| `No connectors match` | 没有匹配的连接器 | 搜索无结果的句首片段（后接查询词节点与句点） | `apps/web/src/components/connectors/AddConnectorModal.tsx:368` |
| `.` | 。 | **复用已登记**（zhFull 同值，未重译）｜搜索无结果的句点片段（前接查询词节点） `.`→。 | `apps/web/src/components/connectors/AddConnectorModal.tsx:370` |
| `Most teams pick` | 多数团队的选择 | 精选区小标题（MOST_TEAMS_PICK 名单） | `apps/web/src/components/connectors/AddConnectorModal.tsx:387` |
| `OAuth one-click` | OAuth 一键连接 | 精选卡片上的 OAuth 支持徽标 | `apps/web/src/components/connectors/AddConnectorModal.tsx:403` |
| `Endpoint` | 终端 | CATEGORY_LABEL.edr 的取值，经 `t2(CATEGORY_LABEL[category])` 渲染；只在解引用处接线 | `apps/web/src/components/connectors/AddConnectorModal.tsx:421` |
| `Source Control` | 源代码管理 | CATEGORY_LABEL.vcs 的取值；同上（大小写与 §6 的 `Source control` 两键同译） | `apps/web/src/components/connectors/AddConnectorModal.tsx:421` |
| `Cloud` | 云端 | **复用已登记**（zhFull 同值，未重译）｜CATEGORY_LABEL.cloud 的取值 | `apps/web/src/components/connectors/AddConnectorModal.tsx:421` |
| `Identity` | 身份 | **复用已登记**（zhFull 同值，未重译）｜CATEGORY_LABEL.iam 的取值 | `apps/web/src/components/connectors/AddConnectorModal.tsx:421` |
| `Network` | 网络 | **复用已登记**（zhFull 同值，未重译）｜CATEGORY_LABEL.network 的取值 | `apps/web/src/components/connectors/AddConnectorModal.tsx:421` |
| `Unknown error` | 未知错误 | **复用已登记**（zhFull 同值，未重译）｜排障请求体的错误兜底（测试结果没有 error/message 时） | `apps/web/src/components/connectors/AddConnectorModal.tsx:494` |
| `Failed to ask the troubleshooter` | 无法请求排障助手 | 排障请求异常时的兜底错误 | `apps/web/src/components/connectors/AddConnectorModal.tsx:499` |
| `Connection failed` | 连接失败 | TroubleshootPanel 的小标题 | `apps/web/src/components/connectors/AddConnectorModal.tsx:510` |
| `Ask AI to fix` | 让 AI 修复 | 触发排障的按钮 | `apps/web/src/components/connectors/AddConnectorModal.tsx:522` |
| `Diagnosing failure…` | 正在诊断失败原因… | 排障进行中的提示 | `apps/web/src/components/connectors/AddConnectorModal.tsx:530` |
| `Troubleshooter unavailable: {error}` | 排障助手不可用：{error} | 排障请求失败的行内错误、模板键 | `apps/web/src/components/connectors/AddConnectorModal.tsx:536` |
| `Likely cause` | 可能原因 | 建议区小标题（AI 判定出的原因） | `apps/web/src/components/connectors/AddConnectorModal.tsx:544` |
| `Try this` | 试试这样 | 建议区小标题（修复步骤有序列表） | `apps/web/src/components/connectors/AddConnectorModal.tsx:550` |
| `Open setup guide →` | 打开设置指南 → | 建议区的文档外链 | `apps/web/src/components/connectors/AddConnectorModal.tsx:565` |
| `Failed to load OAuth app` | 无法加载 OAuth 应用 | 查询已注册 OAuth 应用的兜底错误 | `apps/web/src/components/connectors/AddConnectorModal.tsx:656` |
| `Failed to start OAuth flow` | 无法启动 OAuth 流程 | 发起 OAuth 跳转前的兜底错误 | `apps/web/src/components/connectors/AddConnectorModal.tsx:686` |
| `One-click OAuth` | 一键 OAuth | OAuthPanel 小标题 | `apps/web/src/components/connectors/AddConnectorModal.tsx:708` |
| `Connect with {name} via OAuth` | 通过 OAuth 连接 {name} | OAuthPanel 主句、模板键（{name} 为连接器名） | `apps/web/src/components/connectors/AddConnectorModal.tsx:711` |
| `Recommended. We'll redirect you to {name} to grant access, then store the rotated tokens in the AiSOC vault. No long-lived secrets to paste.` | 推荐。我们会把您重定向到 {name} 以授予访问权限，然后把轮换后的令牌存入 AiSOC 保险库。无需粘贴长期有效的凭据。 | OAuthPanel 推荐说明、整句（vault＋secrets 口径见 §5 P-30） | `apps/web/src/components/connectors/AddConnectorModal.tsx:715` |
| `OAuth app last updated {when}` | OAuth 应用最近更新于 {when} | 已注册徽标的 title、模板键（{when} 为本地化时间串） | `apps/web/src/components/connectors/AddConnectorModal.tsx:723` |
| `App registered` | 应用已注册 | 已注册徽标文本 | `apps/web/src/components/connectors/AddConnectorModal.tsx:727` |
| `Checking OAuth registration…` | 正在检查 OAuth 注册情况… | 查询注册态的加载文案 | `apps/web/src/components/connectors/AddConnectorModal.tsx:735` |
| `Couldn't check OAuth registration: {error}` | 无法检查 OAuth 注册情况：{error} | 查询注册态失败的模板句 | `apps/web/src/components/connectors/AddConnectorModal.tsx:739` |
| `Connect with {name}` | 连接 {name} | OAuth 连接按钮、模板键 | `apps/web/src/components/connectors/AddConnectorModal.tsx:754` |
| `Rotate client credentials` | 轮换客户端凭据 | 改写客户端凭据的入口按钮 | `apps/web/src/components/connectors/AddConnectorModal.tsx:761` |
| `Client ID and Client Secret are required` | 客户端 ID 与客户端密钥均为必填 | 注册表单必填校验的 toast（secret 口径见 §5 P-30） | `apps/web/src/components/connectors/AddConnectorModal.tsx:828` |
| `OAuth app registered` | OAuth 应用已注册 | 注册成功的 toast | `apps/web/src/components/connectors/AddConnectorModal.tsx:848` |
| `Failed to register OAuth app` | 无法注册 OAuth 应用 | 注册失败的兜底错误 | `apps/web/src/components/connectors/AddConnectorModal.tsx:851` |
| `First time connecting? Register your OAuth app in {name} (using the redirect URI shown in the docs), then paste the client credentials below.` | 首次连接？请先在 {name} 注册您的 OAuth 应用（使用文档中给出的重定向 URI），然后在下方粘贴客户端凭据。 | 未注册时的引导整句、模板键（含 redirect URI 与 client credentials 说明） | `apps/web/src/components/connectors/AddConnectorModal.tsx:865` |
| `Client ID` | 客户端 ID | 注册表单字段标签 | `apps/web/src/components/connectors/AddConnectorModal.tsx:872` |
| `Client Secret` | 客户端密钥 | 注册表单字段标签（与 client_id 成对的具名凭据字段，取「密钥」；见 §5 P-30） | `apps/web/src/components/connectors/AddConnectorModal.tsx:886` |
| `Re-enter to rotate` | 重新输入以轮换 | 已存在凭据时的输入框 placeholder | `apps/web/src/components/connectors/AddConnectorModal.tsx:892` |
| `Override authorize URL, token URL, or scopes` | 覆盖授权地址、令牌地址或作用域 | 高级项折叠区 summary | `apps/web/src/components/connectors/AddConnectorModal.tsx:902` |
| `Authorize URL` | 授权地址 | 高级项字段标签 | `apps/web/src/components/connectors/AddConnectorModal.tsx:907` |
| `Token URL` | 令牌地址 | 高级项字段标签 | `apps/web/src/components/connectors/AddConnectorModal.tsx:920` |
| `Scopes (space- or comma-separated)` | 作用域（以空格或逗号分隔） | 作用域输入标签（括号内说明分隔符；`Scopes`=作用域沿用 §3.1） | `apps/web/src/components/connectors/AddConnectorModal.tsx:933` |
| `Schema default: {scopes}` | schema 默认值：{scopes} | 作用域默认值提示、模板键 | `apps/web/src/components/connectors/AddConnectorModal.tsx:945` |
| `Update OAuth app` | 更新 OAuth 应用 | 已存在应用时的提交按钮 | `apps/web/src/components/connectors/AddConnectorModal.tsx:961` |
| `Register OAuth app` | 注册 OAuth 应用 | 不存在应用时的提交按钮（同一表达式的三元另一臂） | `apps/web/src/components/connectors/AddConnectorModal.tsx:961` |
| `Cancel` | 取消 | **复用已登记**（zhFull 同值，未重译）｜取消按钮 | `apps/web/src/components/connectors/AddConnectorModal.tsx:970` |
| `Instance name` | 实例名称 | ConfigStep 实例名字段标签 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1022` |
| `{name} — production` | {name} —— 生产 | 实例名 placeholder、模板键（破折号随句保留） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1029` |
| `Shown in the connectors list and on alerts ingested through this connector.` | 显示在连接器列表中，以及通过此连接器接入的告警上。 | 实例名字段的说明句、整句 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1034` |
| `Or use static credentials instead` | 或改用静态凭据 | 静态凭据折叠区 summary（与一键 OAuth 成对的两条路径） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1052` |
| `Need help?` | 需要帮助？ | 文档链接前的引导片段（后接空格与链接节点） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1090` |
| `View setup guide` | 查看设置指南 | 文档链接文本 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1097` |
| `Polling failed` | 轮询失败 | 首事件轮询的兜底错误 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1166` |
| `Data is flowing` | 数据正在流入 | 首事件已到达的标题 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1217` |
| `No data yet` | 暂无数据 | 超时未见事件的标题 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1219` |
| `Waiting for first event…` | 等待首个事件… | 等待中的标题 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1220` |
| `AiSOC received the first event from` | AiSOC 已收到来自 | 已到达说明的前段（后接连接器名节点） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1225` |
| `. The connector is healthy and on its normal poll cadence.` | 的首个事件。该连接器状态正常，正按常规轮询节奏运行。 | 已到达说明的后段（句点起首，前接连接器名节点） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1227` |
| `We didn't see any events from` | 我们在五分钟内没有从 | 超时说明的前段（后接连接器名节点） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1231` |
| `in five minutes. This is normal for low-volume sources, but if you expect activity, check the connector's Health tab for poll errors.` | 看到任何事件。对低流量来源而言这属正常；但如果您预期有活动，请检查该连接器「健康」标签页是否有轮询错误。 | 超时说明的后段、整句 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1234` |
| `AiSOC is polling` | AiSOC 正在轮询 | 等待说明的前段（后接连接器名节点） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1239` |
| `on its configured cadence. The first batch usually lands within a minute or two.` | ，轮询按已配置的节奏进行。首批数据通常会在一两分钟内到达。 | 等待说明的后段、整句 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1242` |
| `First event` | 首个事件 | 首事件时间行的 dt 标签 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1250` |
| `Kind` | 类型 | **复用已登记**（zhFull 同值，未重译）｜事件类型行的 dt 标签 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1256` |
| `{time} elapsed` | 已用时 {time} | 已等待时长、模板键（{time} 为 m:ss） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1265` |
| `Polling error: {error}` | 轮询错误：{error} | 轮询错误行、模板键 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1273` |
| `You can close this dialog at any time — verification keeps running in the background. Health and freshness for this connector live on its detail page.` | 您可以随时关闭此对话框——校验会在后台继续运行。该连接器的健康状态与新鲜度详情在其详情页上。 | 面板底部说明、整句（健康与新鲜度指向详情页） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1282` |
| `Close — keep waiting in background` | 关闭——继续在后台等待 | 未到达时的主按钮（破折号连接两个动作） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1297` |
| `Done` | 已完成 | **复用已登记**（zhFull 同值，未重译）｜已到达时的主按钮 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1297` |
| `Failed to load connector catalog` | 无法加载连接器目录 | 加载目录的兜底错误 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1410` |
| `Connection test passed` | 连接测试通过 | 连接测试成功的 toast | `apps/web/src/components/connectors/AddConnectorModal.tsx:1468` |
| `Connection test failed` | 连接测试失败 | 连接测试失败的 toast 兜底 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1470` |
| `Test request failed` | 测试请求失败 | **复用已登记**（zhFull 同值，未重译）｜测试请求异常的兜底文案（喂给 describeApiError） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1479` |
| `Please give this connector an instance name` | 请为此连接器填写实例名称 | 实例名缺失校验的 toast | `apps/web/src/components/connectors/AddConnectorModal.tsx:1490` |
| `Connected {name}` | 已连接 {name} | 创建成功的 toast、模板键 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1504` |
| `Failed to save connector` | 无法保存连接器 | 保存失败的兜底文案（喂给 describeApiError） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1521` |
| `Add connector` | 添加连接器 | **复用已登记**（zhFull 同值，未重译）｜弹窗标题（选择步骤） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1573` |
| `Configure {name}` | 配置 {name} | 弹窗标题（配置步骤）、模板键 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1575` |
| `Verifying {name}` | 正在校验 {name} | 弹窗标题（校验步骤）、模板键 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1576` |
| `Pick a security tool to connect. Credentials are encrypted with the AiSOC vault.` | 选择一个要连接的安全工具。凭据会经 AiSOC 保险库加密。 | 选择步骤导语、整句（vault=保险库，见 §5 P-30） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1581` |
| `Credentials are tested against the upstream API and only saved on success.` | 凭据会先对上游 API 做测试，仅在测试通过后保存。 | 配置步骤导语、整句 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1585` |
| `Watching for the first event to land. This is normally seconds for high-volume sources.` | 正在等待首个事件到达。对高流量来源而言通常只需数秒。 | 校验步骤导语、整句 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1588` |
| `Close` | 关闭 | **复用已登记**（zhFull 同值，未重译）｜弹窗关闭按钮 aria-label | `apps/web/src/components/connectors/AddConnectorModal.tsx:1595` |
| `Search by name, vendor, or capability` | 按名称、厂商或能力搜索 | 拣选页搜索框 placeholder（vendor=厂商，沿用既有定版） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1630` |
| `Filtered to` | 已筛选至 | 类目筛选片的引导词（后接类目名节点） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1641` |
| `Clear category filter` | 清除类目筛选 | 清除类目筛选按钮 title | `apps/web/src/components/connectors/AddConnectorModal.tsx:1646` |
| `Failed to load connector catalog: {error}` | 无法加载连接器目录：{error} | 目录加载失败行、模板键 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1674` |
| `{count} connector type available` | {count} 个连接器类型可用 | 页脚计数单数臂（PAIRS 口径中文同值） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1715` |
| `{count} connector types available` | {count} 个连接器类型可用 | 页脚计数复数臂（与单数臂同值） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1716` |
| `← Back` | ← 返回 | 返回上一步按钮（箭头随键保留） | `apps/web/src/components/connectors/AddConnectorModal.tsx:1737` |
| `Connection successful` | 连接成功 | 测试成功横幅的兜底 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1750` |
| `Test connection` | 测试连接 | 测试连接按钮 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1765` |
| `Save connector` | 保存连接器 | 保存连接器按钮 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1776` |
| `Verification continues in the background even after you close.` | 即使关闭，校验仍会在后台继续。 | 校验步骤页脚说明、整句 | `apps/web/src/components/connectors/AddConnectorModal.tsx:1786` |

#### 3.9b 批次 B7c-2：connectors 其余四组件（129 条，2027-01-01）

B7c-2 接线 `components/connectors` 余下 4 个组件——`ConnectorsView.tsx`（20 行）、`ConnectorInstanceList.tsx`（35 行）、`EditConnectorModal.tsx`（17 行）、`InboxTokensPanel.tsx`（57 行），连复用行共 **129** 行（NEW 90 + REUSE 39）。

下表 **129** 行按「文件（即 `enFull.ts` 追加块顺序）＋ 源码行号」升序逐键生成。来源列是**接线后最终源码**里该键真实所在的行（`b7c2_provenance_audit.py` 逐行判定：literal 129、tpl 0、concat 0、enum 0、MISMATCH 0，见 `03b_provenance_audit.txt`；NEW 行与 `enFull.ts` 的 `// source:` 注释逐条相等），依据列由源码结构（所属组件、所在控件、被赋值的属性、键形态）加术语指引生成；39 行 REUSE 按 §3.7c 复用口径标注「复用已登记」。

| 英文原句或词 | 中文 | 依据 | 来源 |
|---|---|---|---|
| `Connection test passed` | 连接测试通过 | **复用已登记**（zhFull 同值，未重译）｜`handleTest` 成功 toast 的兜底（服务端未回 `message` 时） | `apps/web/src/components/connectors/ConnectorsView.tsx:184` |
| `Connection test failed` | 连接测试失败 | **复用已登记**（zhFull 同值，未重译）｜`handleTest` 失败 toast 的兜底（`error`／`message` 皆缺时） | `apps/web/src/components/connectors/ConnectorsView.tsx:186` |
| `Connector changed or was removed. Run Test again after the list refreshes.` | 连接器已变更或已被移除。请在列表刷新后重新运行测试。 | 测试请求撞 409（卡片在测试期间被改名／删除）时的整体提示，随后触发重新拉取 | `apps/web/src/components/connectors/ConnectorsView.tsx:192` |
| `Test request failed` | 测试请求失败 | **复用已登记**（zhFull 同值，未重译）｜测试请求抛出的异常不是 `Error` 时的兜底文案（喂给 `toast.error`） | `apps/web/src/components/connectors/ConnectorsView.tsx:196` |
| `Delete connector "{name}"? This stops polling and removes its credentials. Already-ingested alerts are preserved.` | 删除连接器“{name}”？此操作会停止轮询并移除其凭据。已接入的告警会保留。 | `window.confirm` 的删除确认整句、模板键（`{name}` 为连接器实例名；明确「已接入告警保留」） | `apps/web/src/components/connectors/ConnectorsView.tsx:211` |
| `Removed {name}` | 已移除 {name} | 删除成功 toast、模板键 | `apps/web/src/components/connectors/ConnectorsView.tsx:220` |
| `Failed to delete connector` | 无法删除连接器 | 删除失败的兜底文案 | `apps/web/src/components/connectors/ConnectorsView.tsx:229` |
| `Connectors` | 连接器 | **复用已登记**（zhFull 同值，未重译）｜页面 `h1` 标题 | `apps/web/src/components/connectors/ConnectorsView.tsx:249` |
| `Security tool integrations and data source management` | 安全工具集成与数据源管理 | 标题下的页面副标题 | `apps/web/src/components/connectors/ConnectorsView.tsx:251` |
| `Add Connector` | 添加连接器 | 页头右上角的新增按钮（大写 `C`，与 §3.9a `Add connector` 是两个键） | `apps/web/src/components/connectors/ConnectorsView.tsx:262` |
| `Total Connectors` | 连接器总数 | **复用已登记**（zhFull 同值，未重译）｜统计卡数组的 `label` 字段，经 `t2(stat.label)` 渲染（声明位） | `apps/web/src/components/connectors/ConnectorsView.tsx:280` |
| `Active` | 已启用 | **复用已登记**（zhFull 同值，未重译）｜统计卡 `Active` 的 `label`（声明位） | `apps/web/src/components/connectors/ConnectorsView.tsx:285` |
| `Errors` | 错误 | **复用已登记**（zhFull 同值，未重译）｜统计卡 `Errors` 的 `label`（声明位；复数形式，与 §3.9a 的 `Unknown error` 无关） | `apps/web/src/components/connectors/ConnectorsView.tsx:286` |
| `Events Ingested` | 已接入事件 | 统计卡 `Events Ingested` 的 `label`（声明位；数值走 `toLocaleString()`） | `apps/web/src/components/connectors/ConnectorsView.tsx:288` |
| `Schema Drift (24h)` | schema 漂移（24 小时） | 统计卡 `Schema Drift (24h)` 的 `label`（声明位；仅 24h 内有漂移才 `show`） | `apps/web/src/components/connectors/ConnectorsView.tsx:294` |
| `Most recent drift: {when}` | 最近一次漂移：{when} | 漂移统计卡的 `tooltip`、模板键（`{when}` 为 `toLocaleString()` 本地化时间） | `apps/web/src/components/connectors/ConnectorsView.tsx:300` |
| `Events Dropped` | 已丢弃事件 | 统计卡 `Events Dropped` 的 `label`（声明位；仅有丢弃才 `show`） | `apps/web/src/components/connectors/ConnectorsView.tsx:306` |
| `Filtered out by pre-ingest pipeline rules` | 被接入前的管道规则过滤 | 丢弃统计卡的 `tooltip`（说明丢弃来源是接入前管道规则） | `apps/web/src/components/connectors/ConnectorsView.tsx:310` |
| `not measured` | 未实测 | **复用已登记**（zhFull 同值，未重译）｜`countsUnknown`（列表失败且无健康汇总）时统计卡数值下方的 10px 说明（数值同时渲染为 `—`） | `apps/web/src/components/connectors/ConnectorsView.tsx:330` |
| `Connectors unavailable` | 连接器不可用 | `FailureBanner` 的标题（列表请求失败） | `apps/web/src/components/connectors/ConnectorsView.tsx:339` |
| `Inactive` | 已停用 | **复用已登记**（zhFull 同值，未重译）｜`STATUS_CONFIG.inactive.label`，经 `t2(statusCfg.label)` 渲染状态徽标（声明位；zh 沿用既有登记） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:51` |
| `Error` | 错误 | **复用已登记**（zhFull 同值，未重译）｜`STATUS_CONFIG.error.label`（声明位） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:56` |
| `Configuring` | 配置中 | **复用已登记**（zhFull 同值，未重译）｜`STATUS_CONFIG.configuring.label`（声明位；未匹配到状态时的兜底配置） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:61` |
| `never` | 从未 | **复用已登记**（zhFull 同值，未重译）｜`formatLastSync()` 无时间戳／时间戳非法时的返回值（同时被 `formatDurationSeconds()` 复用） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:68` |
| `just now` | 刚刚 | **复用已登记**（zhFull 同值，未重译）｜`formatLastSync()` 不足 1 分钟时的返回值 | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:72` |
| `Fresh` | 新鲜 | `FRESHNESS_BADGE_LABELS.green`，经 `t2(FRESHNESS_BADGE_LABELS[...])` 渲染新鲜度徽标（声明位；三态之一） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:117` |
| `Late` | 滞后 | `FRESHNESS_BADGE_LABELS.yellow`（声明位；三态之二） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:118` |
| `Stalled` | 停滞 | `FRESHNESS_BADGE_LABELS.red`（声明位；三态之三） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:119` |
| `+{count} new field` | +{count} 个新增字段 | 漂移 tooltip 的新增字段单数臂（PAIRS 口径：中文与复数臂同值） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:166` |
| `+{count} new fields` | +{count} 个新增字段 | 漂移 tooltip 的新增字段复数臂（与单数臂同值） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:166` |
| `-{count} removed field` | -{count} 个移除字段 | 漂移 tooltip 的移除字段单数臂（中文与复数臂同值） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:171` |
| `-{count} removed fields` | -{count} 个移除字段 | 漂移 tooltip 的移除字段复数臂（与单数臂同值） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:171` |
| `at {when}` | 于 {when} | 漂移 tooltip 的时间片段、模板键（三段以 ` • ` 连接） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:175` |
| `Last event {time} ago` | 最近一次事件距今 {time} | 新鲜度徽标 tooltip 首段、模板键（`{time}` 由 `formatDurationSeconds()` 产出，如 `2m`） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:193` |
| `No events received yet` | 尚未收到任何事件 | 新鲜度 tooltip 的「无事件」臂（`seconds_since_last_event` 为 null 时取此臂） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:196` |
| `expected every {time}` | 预期每 {time} | 新鲜度 tooltip 的节奏段、模板键（与首段以 `, ` 连接） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:197` |
| `Schema drift` | schema 漂移 | 24h 内发生漂移时的徽标文本（三元真臂） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:279` |
| `Schema changed` | schema 已变更 | 超过 24h 的漂移徽标文本（同一三元假臂） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:279` |
| `{count} event dropped by pre-ingest filter rules` | {count} 个事件被接入前过滤规则丢弃 | 丢弃徽标 tooltip 的单数臂（PAIRS 口径中文同值） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:293` |
| `{count} events dropped by pre-ingest filter rules` | {count} 个事件被接入前过滤规则丢弃 | 丢弃徽标 tooltip 的复数臂（与单数臂同值） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:294` |
| `{count} dropped` | 丢弃 {count} 个 | 丢弃徽标的可见文本、模板键（数值走 `toLocaleString()`） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:307` |
| `Events ingested` | 已接入事件 | 卡片统计格的小标题（「已接入事件」；与 `View:288` 的 `Events Ingested` 是两个键） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:315` |
| `Last sync` | 最近同步 | **复用已登记**（zhFull 同值，未重译）｜卡片统计格的小标题（值为 `formatLastSync()` 的相对时间串） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:321` |
| `Test` | 测试 | **复用已登记**（zhFull 同值，未重译）｜卡片上的测试按钮文本 | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:338` |
| `Configure {name}` | 配置 {name} | **复用已登记**（zhFull 同值，未重译）｜配置按钮的 `aria-label`、模板键（可见文本是 `Configure`，见下一行） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:344` |
| `Configure` | 配置 | 配置按钮的可见文本（同按钮的 `aria-label` 另用 `Configure {name}`） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:347` |
| `Delete {name}` | 删除 {name} | **复用已登记**（zhFull 同值，未重译）｜删除按钮的 `aria-label`、模板键 | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:354` |
| `✓ Connection successful` | ✓ 连接成功 | 测试结论行（`testResult === true`，对勾随键保留） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:376` |
| `✗ Connection failed` | ✗ 连接失败 | 测试结论行（`testResult === false`，叉号随键保留） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:376` |
| `The connector list could not be loaded.` | 无法加载连接器列表。 | `failed` 空态的主句（列表请求失败时替代空态，避免把「读不到」渲染成「没有」） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:428` |
| `Treat this as unknown rather than as an empty estate — see the message above, and retry from there.` | 请把它当作未知状态，而不是当作没有资产——见上方提示，并从那里重试。 | `failed` 空态的副句、整句（破折号随句保留） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:432` |
| `No connectors yet` | 尚无连接器 | **复用已登记**（zhFull 同值，未重译）｜真空态标题（仅当请求成功且确实 0 个连接器） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:455` |
| `Connect your first security tool to start ingesting alerts. Credentials are encrypted at rest with the AiSOC vault.` | 连接第一个安全工具即可开始接入告警。凭据会经 AiSOC 保险库加密后静态存储。 | 真空态描述整句（vault=保险库，见 §5 P-30） | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:457` |
| `Add your first connector` | 添加第一个连接器 | 真空态主按钮 | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:468` |
| `Connect a new security tool` | 连接一个新的安全工具 | 列表尾部虚线新增卡的说明行 | `apps/web/src/components/connectors/ConnectorInstanceList.tsx:502` |
| `Failed to load connector catalog` | 无法加载连接器目录 | **复用已登记**（zhFull 同值，未重译）｜连接器目录加载失败的兜底（喂给 `describeApiError`） | `apps/web/src/components/connectors/EditConnectorModal.tsx:166` |
| `Please give this connector an instance name` | 请为此连接器填写实例名称 | **复用已登记**（zhFull 同值，未重译）｜实例名为空时的校验 toast | `apps/web/src/components/connectors/EditConnectorModal.tsx:195` |
| `Required: {fields}` | 必填：{fields} | 必填字段缺失 toast、模板键（`{fields}` 为逗号连接的字段名） | `apps/web/src/components/connectors/EditConnectorModal.tsx:200` |
| `Saved {name}. Run Test to check the new credentials.` | 已保存 {name}。运行测试以检查新凭据。 | 改过凭据后保存成功的 toast、模板键（三元真臂） | `apps/web/src/components/connectors/EditConnectorModal.tsx:211` |
| `Saved {name}` | 已保存 {name} | 仅改名／改配置的保存成功 toast（同一三元假臂） | `apps/web/src/components/connectors/EditConnectorModal.tsx:214` |
| `Failed to save connector` | 无法保存连接器 | **复用已登记**（zhFull 同值，未重译）｜保存失败的兜底（喂给 `describeApiError`） | `apps/web/src/components/connectors/EditConnectorModal.tsx:219` |
| `Edit {name}` | 编辑 {name} | 弹窗标题、模板键 | `apps/web/src/components/connectors/EditConnectorModal.tsx:251` |
| `Only the fields you change are saved. Stored credentials are never shown; leave a credential blank to keep it.` | 只保存您改动过的字段。已存储的凭据不会显示；凭据留空则保持不变。 | 标题下的说明整句（点明「只存改动字段」「凭据不回显」「留空即保留」三条） | `apps/web/src/components/connectors/EditConnectorModal.tsx:255` |
| `Close` | 关闭 | **复用已登记**（zhFull 同值，未重译）｜右上角关闭按钮的 `aria-label` | `apps/web/src/components/connectors/EditConnectorModal.tsx:263` |
| `Instance name` | 实例名称 | **复用已登记**（zhFull 同值，未重译）｜实例名字段标签（必填星号 `*` 在标签外，不入键） | `apps/web/src/components/connectors/EditConnectorModal.tsx:278` |
| `The settings form could not be loaded: {error}. The name can still be changed.` | 无法加载设置表单：{error}。名称仍可修改。 | 目录加载失败的整句、模板键（`{error}` 为错误串） | `apps/web/src/components/connectors/EditConnectorModal.tsx:300` |
| `This build does not register a` | 本次构建未注册 | 「本次构建未注册该类型」的片段前段（后接 `connector.type` 代码节点） | `apps/web/src/components/connectors/EditConnectorModal.tsx:308` |
| `connector, so there is no settings form for it. The name can still be changed.` | 连接器，因此没有它的设置表单。名称仍可修改。 | 同句片段后段（前接 `connector.type` 代码节点；`connector` 起首为小写，中文按整句语序接续） | `apps/web/src/components/connectors/EditConnectorModal.tsx:311` |
| `Stored — leave blank to keep` | 已存储 —— 留空则保持不变 | 密钥字段的 `placeholder`（已有存储值时显示） | `apps/web/src/components/connectors/EditConnectorModal.tsx:323` |
| `Type a new value to replace the stored one.` | 输入新值以替换已存储的值。 | 密钥字段下方的说明行 | `apps/web/src/components/connectors/EditConnectorModal.tsx:339` |
| `Cancel` | 取消 | **复用已登记**（zhFull 同值，未重译）｜底部取消按钮 | `apps/web/src/components/connectors/EditConnectorModal.tsx:357` |
| `Save changes` | 保存更改 | **复用已登记**（zhFull 同值，未重译）｜底部保存按钮（`saving` 时转圈，不再换文案） | `apps/web/src/components/connectors/EditConnectorModal.tsx:368` |
| `Alerting` | 告警 | `categoryLabel('alerting')` 的返回值，经 `t2(categoryLabel(cat))` 渲染为 `optgroup` 标签 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:44` |
| `Cloud` | 云端 | **复用已登记**（zhFull 同值，未重译）｜`categoryLabel('cloud')` 的返回值 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:46` |
| `Email` | 电子邮箱 | **复用已登记**（zhFull 同值，未重译）｜`categoryLabel('email')` 的返回值 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:48` |
| `Generic` | 通用 | `categoryLabel('generic')` 的返回值 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:50` |
| `Network` | 网络 | **复用已登记**（zhFull 同值，未重译）｜`categoryLabel('network')` 的返回值 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:52` |
| `Source control` | 源代码管理 | `categoryLabel('vcs')` 的返回值（小写 `c`，与 §3.9a 的 `Source Control` 是两个键） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:56` |
| `Copied {label}` | 已复制{label} | 复制成功 toast、模板键（`{label}` 取下一行的 `URL`／`token`） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:113` |
| `Couldn't copy {label} — copy by hand` | 无法复制{label}——请手动复制 | 复制失败 toast、模板键（浏览器拒绝写剪贴板时给手动复制指引） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:114` |
| `Copy this URL — it won't be shown again` | 复制此地址——它不会再次显示 | 一次性披露弹窗标题（明文地址只在开启时出现一次） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:134` |
| `Paste the URL into your vendor's webhook configuration. AiSOC stores only a fingerprint after this dialog closes; if you lose it, rotate the token to mint a new one.` | 把该地址粘贴到厂商的 webhook 配置中。此对话框关闭后，AiSOC 只保存指纹；若您丢失了它，请轮换令牌以生成新的。 | 披露弹窗说明整句（mint=生成、fingerprint 只存指纹，见 §5 P-31） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:138` |
| `Inbox URL` | 收件箱地址 | 地址字段标签（`inbox URL`=收件箱地址，见 §5 P-31） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:153` |
| `URL` | 地址 | 复制按钮调用 `t2` 时传给 `{label}` 的值（拼进 `Copied {label}` / `Couldn't copy {label}`） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:164` |
| `Copy URL` | 复制地址 | 地址右侧的复制按钮 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:167` |
| `Token (already embedded in URL — exposed for SDK / scripted setups)` | 令牌（已内嵌在地址中——为 SDK / 脚本化接入而显示） | 令牌字段标签（括号内说明「已内嵌」与「仅供 SDK／脚本化接入」） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:172` |
| `token` | 令牌 | 复制按钮传给 `{label}` 的值（小写，与 `Token` 标签位是两个键） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:183` |
| `Copy token` | 复制令牌 | 令牌右侧的复制按钮 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:186` |
| `HMAC verification is enabled. Configure your vendor to sign requests with header` | 已启用 HMAC 校验。请把厂商配置为使用请求头 | HMAC 说明句的片段前段（后接 `X-Signature` 代码节点） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:193` |
| `or` | 或 | 连接两个请求头名的片段（单独成键，两侧都是 `<code>` 节点） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:196` |
| `.` | 。 | **复用已登记**（zhFull 同值，未重译）｜HMAC 说明句的句点片段（前接 `X-Hub-Signature-256` 代码节点） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:197` |
| `Done` | 已完成 | **复用已登记**（zhFull 同值，未重译）｜披露弹窗的关闭按钮 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:207` |
| `Pick a vendor template first` | 请先选择厂商模板 | 未选模板就提交时的校验 toast | `apps/web/src/components/connectors/InboxTokensPanel.tsx:261` |
| `HMAC secret must be at least 16 characters` | HMAC 密钥至少需 16 个字符 | 共享密钥不足 16 字符的校验 toast | `apps/web/src/components/connectors/InboxTokensPanel.tsx:265` |
| `Minted {name} URL` | 已生成 {name} 地址 | 生成成功 toast、模板键（`{name}` 取模板 label，缺失时退回 `template_id`） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:275` |
| `Failed to mint inbox URL` | 无法生成收件箱地址 | 生成失败的兜底文案 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:288` |
| `Vendor template` | 厂商模板 | 模板选择框标签（`vendor`=厂商、`template`=模板，见 §5 P-31） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:304` |
| `Label (optional)` | 标签（可选） | 标签输入框标签（括号内标明可选） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:328` |
| `Helps you tell tokens apart when the same template is used by multiple vendors or environments.` | 当同一模板被多个厂商或环境使用时，帮您区分不同令牌。 | 标签字段的说明句、整句 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:339` |
| `Require HMAC signature on inbound requests` | 对入站请求要求 HMAC 签名 | HMAC 复选框的标签 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:352` |
| `Recommended when the vendor supports it. Without HMAC the URL token is the sole authenticator.` | 厂商支持时推荐启用。没有 HMAC 时，地址中的令牌是唯一的认证凭据。 | HMAC 复选框的说明句、整句（点明关闭后地址里的令牌是唯一认证凭据） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:356` |
| `Shared secret (≥ 16 chars)` | 共享密钥（≥ 16 个字符） | 共享密钥输入框的 `placeholder`（`≥` 符号随键保留） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:364` |
| `Minting…` | 正在生成… | 提交中的按钮文本（三元真臂） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:383` |
| `Mint URL` | 生成地址 | 提交按钮文本（三元假臂；`mint`=生成，见 §5 P-31） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:383` |
| `No inbox URLs yet.` | 尚无收件箱地址。 | 令牌表为空时的主句 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:415` |
| `Mint one above to give a vendor a place to push alerts.` | 在上方生成一个，给厂商一个推送告警的入口。 | 令牌表为空时的说明句 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:417` |
| `Template` | 模板 | 表头「模板」 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:428` |
| `Label` | 标签 | 表头「标签」 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:429` |
| `Fingerprint` | 指纹 | **复用已登记**（zhFull 同值，未重译）｜表头「指纹」（只存指纹、不存明文令牌） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:430` |
| `Created` | 创建时间 | **复用已登记**（zhFull 同值，未重译）｜表头「创建时间」 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:432` |
| `Last used` | 最近使用 | **复用已登记**（zhFull 同值，未重译）｜表头「最近使用」 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:433` |
| `Actions` | 操作 | **复用已登记**（zhFull 同值，未重译）｜表头「操作」（右对齐） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:434` |
| `on` | 开 | HMAC 列的开态文本（带绿点；`on/off`=开/关，见 §5 P-31） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:451` |
| `off` | 关 | HMAC 列的关态文本 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:454` |
| `Mint a new token with the same template/label/HMAC and revoke this one` | 按相同的模板/标签/HMAC 生成新令牌，并撤销此令牌 | 轮换按钮的 `title`（保留斜杠分隔的三项条件） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:475` |
| `Rotate` | 轮换 | **复用已登记**（zhFull 同值，未重译）｜轮换按钮文本 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:477` |
| `Permanently revoke this token. Vendor traffic will be rejected.` | 永久撤销此令牌。来自厂商的流量将被拒绝。 | 撤销按钮的 `title` | `apps/web/src/components/connectors/InboxTokensPanel.tsx:489` |
| `Revoke` | 撤销 | **复用已登记**（zhFull 同值，未重译）｜撤销按钮文本 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:491` |
| `Failed to load inbox tokens` | 无法加载收件箱令牌 | 模板／令牌加载失败的兜底文案（渲染在面板内黄色条） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:541` |
| `Rotated — copy the new URL before closing` | 已轮换——请在关闭前复制新地址 | 轮换成功 toast（新地址只能看一次） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:572` |
| `Failed to rotate token` | 无法轮换令牌 | 轮换失败兜底 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:581` |
| `Revoke this inbox URL? Vendor traffic to it will be rejected immediately. This cannot be undone — you would need to mint a new URL and reconfigure the vendor.` | 撤销此收件箱地址？发往该地址的厂商流量会被立即拒绝。此操作无法撤销——您需要生成新地址并重新配置厂商。 | `window.confirm` 撤销确认整句、模板键（点明不可撤销与需重新配置厂商） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:594` |
| `Token revoked` | 令牌已撤销 | 撤销成功 toast | `apps/web/src/components/connectors/InboxTokensPanel.tsx:602` |
| `Failed to revoke token` | 无法撤销令牌 | 撤销失败兜底 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:610` |
| `Universal capture (push)` | 通用采集（推送） | 折叠区标题（`Universal capture`=通用采集，见 §5 P-31） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:655` |
| `Mint webhook URLs for any vendor that can POST JSON, send email, or speak CEF/HEC.` | 为任何能以 POST 发送 JSON、发送邮件或使用 CEF/HEC 的厂商生成 webhook 地址。 | 折叠区说明整句（三种接入形态：POST JSON／邮件／CEF-HEC） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:659` |
| `{count} active` | {count} 条生效 | **复用已登记**（zhFull 同值，未重译）｜折叠时的生效计数、模板键（`activeCount` 为未撤销条数） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:661` |
| `Retry` | 重试 | **复用已登记**（zhFull 同值，未重译）｜加载失败条内的重试按钮 | `apps/web/src/components/connectors/InboxTokensPanel.tsx:702` |
| `Loading…` | 加载中… | **复用已登记**（zhFull 同值，未重译）｜首次加载占位（`templates.length === 0 && loading`） | `apps/web/src/components/connectors/InboxTokensPanel.tsx:708` |

逐文件构成：129 行 = 90（NEW，落库新增键）+ 39（REUSE，复用已登记键，不计入增量）；其中 **18 行是 `mode=map` 的声明位**（View 6 + List 6 + Inbox 6），其余 111 行是 `mode=lit` 的字面量调用点。

---

## 4. ctx 登记区

`ctx` 只在**同一个英文句子在不同表面确实语义不同、且没有通用译法能消解**时使用（`index.ts:47-74`）。
登记表是白名单：不在表里的 ctx 不放行（门禁只校验格式是小写 kebab，语义要靠这张表）。

### 4.1 现有登记（7 条）

**`Open||case` → 未结**

- 裸 `Open`，列头（数量口径）：`apps/web/src/components/cases/AnalystWorkload.tsx:77`
- 同一语义面的复数列头：`Open Cases`，`apps/web/src/components/dashboard/DashboardView.tsx:766`
- 理由：列头是「未结」这个数量口径，与官方 `msspColumn.openCases` =「未结案件」同屏一致；
  若取动词「打开」，列头会读成动作，读者会以为可点击。

**`Open||marketplace` → 打开**

- 链接一：`apps/web/src/app/why-open-source/page.tsx:186`
- 链接二：`apps/web/src/app/(marketing)/sovereign/page.tsx:619`
- 理由：链接上的动词，读作「打开」；与上一条同形不同义，这是 ctx 机制存在的原始用例。

**`Open||dashboard` → 未结**

- Analyst Queue 瓦片的 `unit` 注脚（B5c 面，B5d-hotfix 补登）：`apps/web/src/components/dashboard/FunnelKpiBar.tsx:305`
- 理由：这里的 `Open` 是「未结」这个计数口径（瓦片值是 `analyst_queue_depth`），与 `Open||case`=未结 同值而不同面（前者是仪表板 KPI 注脚，后者是列头数量口径），各挂自己的 ctx。裸 `Open` 不登记（ctx-only），见 §5 P-25 第 7 条与 §3.5c 末「B5d-hotfix」口径要点。

**`Name||object` → 名称**

- API 密钥面板的字段标签：`apps/web/src/components/settings/SettingsView.tsx:1217`
- 同一面板的表格表头：`apps/web/src/components/settings/SettingsView.tsx:1288`
- 同语义面的另两处（B1c 补登）：规则包名称的字段标签与表头
  `apps/web/src/components/settings/RulePacksPanel.tsx:156`、`:213`，SCIM 凭据名称的字段标签与表头
  `apps/web/src/components/settings/ScimTokensPanel.tsx:158`、`:250`；四处都是「对象的名称」，继续走 ctx=object。
- 同语义面的又一处（B2a 补登）：检测规则编辑器右侧的表单分区标签
  `apps/web/src/components/detections/RuleEditor.tsx:960`——`<FormSection label={t2('Name', undefined, 'object')}>`，
  与上面四处同面：标签标的是这个对象（规则）的名称，不是人的姓名。
- 同语义面的又一处（B2b 补登）：检测目录的排序项
  `apps/web/src/components/detections/DetectionCatalog.tsx:374`——`t2('Name', undefined, 'object')`，
  与上面五处同面：排的是目录里规则的名字，不是人的姓名。
- 理由：API key 的 `Name` 是「这个对象的名称」，而人员列表的 `Name` 是「姓名」——同一英文在两个真实
  位置承载不同语义，且没有通用译法能同时读通（取「名称」读人员列会像字段说明，取「姓名」读密钥名会像
  人名）。裸条目已被 §3.1b 占为「姓名」，本 ctx 只压 API keys 面板这两处，先专后通（`index.ts:61-68`）。

**`Never||expiry` → 永不过期**

- 委派列表的过期列（无到期日）：`apps/web/src/components/settings/DelegationsPanel.tsx:263`
- 理由：这里的 `Never` 说的是「这项授权永不到期」，组件注释也点明它是「说出来的事实而不是破折号」；
  取「从未」会把「永不到期」读成「从未授予」。与下一条同形不同义，且没有通用译法能同时读通。

**`Never||usage` → 从未**

- SCIM 凭据表的最近使用列：`apps/web/src/components/settings/ScimTokensPanel.tsx:283`
- 理由：`last_used_at` 为空说的是「这个凭据从未被使用过」，取「永不过期」在这里读不通（时间列不描述到期）。
  两条同形同字、语义面不同，按 §4.2 四条判据成立；裸 `Never` 不登记，避免通用条目压过两个专面。

**`never||expiry` → 永不过期**

- 封禁面板的过期列（无到期日）：`apps/web/src/components/agentic/ContainmentPanel.tsx:153`
- 理由：与 `Never||expiry` 是**同一个语义面、同一个中文**，但键按字面匹配——组件传的是小写
  `t2('never', undefined, 'expiry')`，与大写的 `Never||expiry` 不是一条键，大写条目不能代偿；
  故单独立一条同值 ctx，仍取「永不过期」（与 §3.7b 首条口径要点同源）。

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
- 受影响：`War room`（`apps/web/src/components/cases/WarRoomPanel.tsx:87`、`:89`）、
  `No war room yet. Opening one creates a channel, invites the assignees and mirrors the case timeline into it.`（`apps/web/src/components/cases/WarRoomPanel.tsx:125`）。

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

### P-18 告警队列的分页、统计与批量研判外壳词（13 条）

**定版（2026-12-31）：`leave as is`=保持不变；`no change`=无变更；`Progression`=攻击进展；`Evidence`=证据；
`Page size`=每页条数；`Page {page}`=第 {page} 页；`Prev`=上一页；`Total`=总计；`View mode`=视图模式；
`Raise an alert`=上报告警；`Risk-Based Alerting`=基于风险的告警；`Showing {shown} of {total}`=显示 {shown} 条，共 {total}；
`detection’s`=不带「的」的名词定语。**

13 条是 B4a 批次（告警队列）遇到的表外词根，依据链逐条如下。

- **`leave as is`=保持不变**。两处都是批量研判下拉的空值项（`apps/web/src/components/alerts/BulkTriageBar.tsx:128`、`:145`，`<option value="">`），
  含义是「本次不提交这个字段」，不是「把已有值清空」；同页 `Unassign`=取消分配（§3.6「与 `Assign` 成对」）才是显式取消，两者不能同词。
  取四字（§1.2.5 按钮 ≤4 字）。
- **`no change`=无变更**。`apps/web/src/components/alerts/BulkTriageBar.tsx:82` 的 `parts.join(', ') || 'no change'` 是「三个字段都没填」时的摘要串，
  嵌在 `Updated {count} alert ({summary}).` 的括号里，读作「已更新 N 条告警（无变更）」。与 §3.1 `No changes`=未做更改 分开：那条是保存动作的结果（保存了但内容没变），
  这条是批量研判里没有任何字段被提交。
- **`Progression`=攻击进展**。§3.4 `Attack story`=攻击经过 是叙事；`Progression` 是 ATT&CK 战术列表的标题（`apps/web/src/components/alerts/AttackStory.tsx`），
  指阶段推进。同句 `there is no progression to show` 取「没有可展示的攻击进展」。
- **`Evidence`=证据**。§3.4 只有 `Key evidence`=关键证据；本处是 `AttackStory` 的独立分区标题，取词根「证据」（两字，§1.2.5）。
- **`Page size`=每页条数**。分页条 `<select>` 的 aria-label（`apps/web/src/components/alerts/AlertsView.tsx:1245`）；同屏 `{count}/page`=每页 {count} 条 用「每页」，
  两处同词根；`条` 取 §2 `alert` 的量词。
- **`Page {page}`=第 {page} 页**。沿用 §3.2 `Page {page} of {count}`=第 {page} 页，共 {count} 页 的前半段（本页只有页码、没有总页数，故不带「共…页」）。
- **`Prev`=上一页**。沿用 §3.1 `← Prev`=← 上一页（箭头在那一行另计，本节无箭头），与已登记的 `Next`=下一页 成对。
- **`Total`=总计**。统计条（`Alert counts`）第一张卡的标题，是列头不是句子（§1.2.8 不带标点）；
  与 `{count} total`=共 {count} 条 是两个 key：后者带数字，取「共…条」。
- **`View mode`=视图模式**。`role="tablist"` 的 aria-label（`apps/web/src/components/alerts/AlertsView.tsx:683`），在「告警 / 实体」两种视图间切换；
  `view`=视图 沿用 §3.2 `Detection management views`=检测管理视图。
- **`Raise an alert`=上报告警**。手工建告警弹窗的标题（`apps/web/src/components/alerts/AlertsView.tsx:725`），提交按钮才是 `Create alert`=创建告警；
  英文是两个 key，中文也必须两词：标题取「上报」（§3.3 `how it was reported`=是如何上报的 同根），按钮取「创建」（官方 `Create`）。
  同页工具栏按钮 `+ Create Alert`=+ 创建告警。
- **`Risk-Based Alerting`=基于风险的告警**。RBA 的全称展开（`apps/web/src/components/alerts/AlertsView.tsx:676` 页头副标题）；
  `risk`=风险 沿用 §3.4 `Risk score`=风险评分。不写「风险驱动告警」：`-based` 在本产品统一译「基于…」。
- **`Showing {shown} of {total}`=显示 {shown} 条，共 {total}**。关键约束：调用处传进来的 `{total}` **不是裸数字**，而是已格式化好的计数串
  （`apps/web/src/components/alerts/AlertsView.tsx:1242` 传 `t('alerts.count', { count: total })`，即 `{count} 条告警`，`apps/web/src/lib/i18n/messages/zh.ts:102`），
  所以中文**不能**在 `{total}` 之后再补量词（否则渲染成「共 42 条告警 条」）。句式对齐 §3.1 `{from}–{to} of {total}`=第 {from}–{to} 条，共 {total} 条 的「共…」段。
  与 §3.3b `Showing {shown} of {total} shared alerts.`=显示 {total} 条共享告警中的 {shown} 条 是两个 key（那条有中心名词），各自成句、不合并。
- **`detection’s`=不加「的」**。`detection's metadata` 译「检测元数据」：英文所有格在中文里由名词直接作定语承担，避免「的」堆叠；
  `detection`=检测 沿用官方。

以上 13 条全部落进 B4a 的 102 条词条里，逐条出处见 §3.4a。

### P-19 告警状态枚举五值（`new` / `open` / `in_progress` / `resolved` / `dismissed`）

**定版（2026-12-31）：`new`=新建；`open`=未结；`in_progress`=进行中；`resolved`=已解决；`dismissed`=已忽略。**

- 现状：`apps/web/src/components/alerts/BulkTriageBar.tsx:35` 的 `STATUSES` 五个枚举值在下拉里**原样渲染**（`:129-133`，`{s}`），中文页仍是英文。
  本批按禁区处理（§6.4 字段值口径），没有包 `t2()`；这五条先定词，等哪个调用点真正渲染它们时再登记词条（`t2` 精确匹配，不登记不生效）。
- 四条沿用既有状态词，不新造：`new`←§3.3 `New`=新建（案件状态首态）、`open`←§3.3b `open`=未结（`apps/web/src/components/cases/CaseWorkspace.tsx:1196` 关联告警状态）、
  `in_progress`←§3.3b `in progress`=进行中（任务三态）、`resolved`←§3.3 首轮表 `Resolved`=已解决。
- 唯一的新词是 **`dismissed`=已忽略**：检测目录侧 `Dismissed`=已移除（`apps/web/src/components/detections/RuleTuningView.tsx:653`，那里的 dismiss 是「从工作台移除规则」）是另一个面；
  告警状态侧的 dismiss 是「这条告警不必再查」，取「已忽略」，与 §3.6 `Dismiss`=忽略（提示条）同根。同一英文两个中文，若将来同页并存需按 §4.1 走 ctx。
- **同一处的严重级别枚举照同样口径处理**：`SEVERITIES`=`info | low | medium | high | critical`（`:36`、`:146-150`）也是原样渲染；
  其中 `low`=低危、`info`=信息 已在 §3.3b 登记（大小写是不同的 key），`medium`/`high`/`critical` 将来若要登记，取 §3.4 五档的「中危 / 高危 / 严重」。
- **词表与接口词表不一致，本批不改、仅记录**：`apps/web/src/lib/api.ts:1977` 的 `AlertStatus` 是 `new | triaged | investigating | resolved | false_positive`，
  与 `STATUSES` 只有 `new`/`resolved` 两个成员重合（同一文件 `:3117` 已经记录过一次同类「状态词表漂移」导致的渲染缺陷）。
  中文化按组件**实际渲染**的五个值定词；词表本身该取哪一套属接口口径，不在本批动。

### P-20 实体风险队列与调查侧栏的表外词（14 条）

**定版（2026-12-31）：`groundedness`=依据充分度；`duty`=值班职责；`chunk`=分块；`envelope`=告警信封；
`Story`=经过；`Details`=详情；`Seen on`=出现于；`decay window`=衰减窗口；`principal`=主体；`narrative`=叙事；
`BAND`=档位；`entity-incidents`=实体安全事件；`Rail`=侧栏；`Matched on`=匹配依据。**

14 条是 B4b 批次（实体风险队列 + 调查侧栏）遇到的表外词根。前 4 条（`groundedness`、`duty`、`chunk`、`envelope`）
在 `zhFull.ts` 与 §3 表里都没有先例，本批新定；其余 10 条各有可沿用的先例或同位结构。

- **`groundedness`=依据充分度**。调查侧栏自动研判块的指标（`apps/web/src/components/alerts/InvestigationRail.tsx:437`
  的 `groundedness {value}`），取值来自后端字段 `triageGroundedness`（`:439`）；源码注释 `:402` 写明字段为 null 时
  渲染 `not assessed`=未评估。grounded=有依据（与 §5 P-18 `Evidence`=证据 同族），「度」是标量后缀，与 `confidence`=置信度
  （§3.4 `Detection Confidence`=检测置信度）并列而不重名。不写「落地度」「接地度」——LLM 语境下都是生造词。
- **`duty`=值班职责**。调查侧栏预期活动块（`InvestigationRail.tsx:899-903` 的 `Duty`、`:866-871` 的匹配失败原因、
  `:878-879` 的网络判定）。同族既有 `on-call`=值班（§3.1 `pages on-call`=呼叫值班人员，本表第 2432 行），
  所以 duty 取「值班职责」而不是「值班」：duty 是「谁在什么网络、对什么动作被授权」的记录，与「值班人员」是两个对象；
  同屏 `Matches a recorded duty`=与一条已记录的值班职责匹配 靠加「职责」才能成句。
- **`chunk`=分块**。响应运行手册匹配里的检索分片计数（`InvestigationRail.tsx:672` 的 `chunk {index}/{total}`、
  `:639` 的 `data?.chunks`）。RAG 检索单元在中文工程语境固定译「分块」；不写「片段」（与 `Evidence`=证据 同层易混）、不写单字「块」。
- **`envelope`=告警信封**。`InvestigationRail.tsx:129` 的 `Couldn't load the alert envelope.`；源码注释 `:7`
  写「the rail consumes the envelope」——它指后端一次交付的整份告警外壳（含 `narrative`、`ai_summary`、`triage_*`），
  与 §6.11 不译的 `Payload`（事件载荷原文）不是同一层；取「信封」而不是「外壳」（外壳已被 UI 容器占用）。
- **`Story`=经过**。调查侧栏的视图切换（`InvestigationRail.tsx:208` 的 `{ id: 'story', label: t2('Story') }`）。
  沿用 §3.4 `Attack story`=攻击经过 的「经过」，两字对两字按钮（§1.2.5），不写「故事」。
- **`Details`=详情**。同一处切换的另一半（`InvestigationRail.tsx:209`）。沿用既有 `details`=详情
  （`zhFull.ts:196` 的 `Could not load workspace details`=无法加载工作区详情）；同页 `Open full detail →`=打开完整详情 → 同一面。
- **`Seen on`=出现于**。实体行的「最后出现时间」列头（`apps/web/src/components/alerts/EntityRiskQueue.tsx:367`、`:548`）。
  取介词短语「出现于」，与右侧时间戳连读成「出现于 05-06 12:42」；不写「最后出现」，给将来的 `last seen` 留位。
- **`decay window`=衰减窗口**。`EntityRiskQueue.tsx:598`、`:747`、`:813`。词根 `decayed`=已衰减
  （§3.2 `Rule confidence has decayed.`=规则置信度已衰减，本表第 1455 行），window 在带限定语的搭配里取「窗口」。
  与裸键 `window`=时间窗 的关系见下面第一条口径注。
- **`principal`=主体**。关联实体分组的一组（`InvestigationRail.tsx:72` 的 `principal: { label: 'Principals' }`、`:565`）。
  沿用 §3.1 既有 `principals`=主体（`zhFull.ts:158` 的「…预配主体的 Bearer 凭据」），与 `tenant`=租户、`user`=用户 分层。
- **`narrative`=叙事**。`InvestigationRail.tsx:548` 的 `SectionHeader title={t2('Narrative')}`；正文是后端 `build_narrative`
  产出的 markdown-light 段落（`:541` 注释）。沿用 §3.3b 既有 `attack story`=攻击叙事（`zhFull.ts:1842` 的
  `Not placed in an attack story`=未归入攻击叙事）的「叙事」；与 §3.4 `Attack story`=攻击经过 分属两个面
  （后者是 ATT&CK 阶段链，前者是自然语言正文）。
- **`BAND`=档位**。实体队列的列头全大写形态（`EntityRiskQueue.tsx:789`）。§3.2 已用「档位」指徽章分级
  （本表第 1419 行），沿用；两字列头（§1.2.5）。档位取值直接走 §3.4 严重级别四档
  （`t2(band.label)`，`EntityRiskQueue.tsx:440`，取值在 `:183-206`），不另设新词。
- **`entity-incidents`=实体安全事件**。统计卡副标题（`EntityRiskQueue.tsx:733`）。`incident`=安全事件（§5 P-01）、
  `entity`=实体（§3.4）；同屏 `Promoted to incident`=已提升为安全事件，`Promoted` 用 §3.2 「已提升」复用。
- **`Rail`=侧栏**。`InvestigationRail.tsx:127`、`:255`、`:264`、`:280`（`Investigation rail`、`Close investigation rail`
  与空态变体）、`:284` 说明句。沿用 §3.4a 既有译法（`… Escape to close the rail.`=…按 Esc 关闭侧栏），
  `Investigation rail`=调查侧栏。
- **`Matched on`=匹配依据**。响应运行手册命中的依据行（`InvestigationRail.tsx:693` 的 `Matched on: {query}`，
  `{query}` 是检索串）。与 §3.4 `Matched via`=匹配方式 分成「依据／方式」两面：on 指命中所在的那个键，via 指命中的途径。

两条口径注（均对照 `zhFull.ts` 既有条目，本批**未改** TSV）：

- **`window`：裸键=时间窗，带限定语的搭配=…窗口。** `zhFull.ts:1724` 的裸键 `window`=时间窗 是一个时长标签；
  本批涉及 `window` 的五处都带限定语（`decay window`、`risk window`、`Alerts (window)`），按行业惯例取「衰减窗口」，
  五处目录取字统一为「窗口」。两者是不同键、不同面；若将来同一句里并存，按 §4.1 走 ctx。
- **`Source`=来源 与 `Source address`=源地址 是两个面。** `zhFull.ts:372` 的 `Source`=来源 指告警／事件的来源系统；
  本批 `Source address`=源地址 是调查侧栏 `IP_CLASS_CONFIG` 的分区标题，指数据包的地址字段，是 IP 上下文的固定译法，
  不能译成「来源地址」。

以上 14 条全部落进 B4b 的 115 条词条里，逐条出处见 §3.4b。

### P-21 告警解读抽屉的表外词（15 条）与置信度枚举键口径

**定版（2026-12-31）：`Idle`=空闲；`Streaming`=流式输出中；`Done`=已完成；`Structured`=结构化；`Stream`=流式；
`Class`=类；`Activity`=活动；`Language`=语言；`Rule confidence`=规则置信度；`built-in`=内置；`custom`=自定义；
`Explain alert`=解读告警；`scope={scope} · last {days}d`=范围={scope} · 近 {days} 天；`low-sample`=样本不足；
`corpus unavailable`=语料不可用。**

15 条是 B4c 批次（告警解读抽屉 `apps/web/src/components/alerts/ExplainDrawer.tsx`）遇到的表外词根，在 `zhFull.ts`
与 §3 表里都没有逐字先例（只有词根同源的邻条）。逐条依据链如下，行号是接线与 D11 之后组件的最终行号。

- **`Idle`=空闲**。抽屉状态徽标的首态（`ExplainDrawer.tsx:577`）。它指「还没发起解读」，不是「设备就绪」，
  因此不取「待机」；两字（§1.2.5）。同表 `loading`→`Loading…`=加载中…、`error`→`Error`=错误 是已登记键，本批复用。
- **`Streaming`=流式输出中**（`:579`）。令牌级流式进行中的状态。与同屏 `Generating explanation…`=正在生成解读…
  分成两面：前者说「数据怎么来」，后者说「内容还在生成」；不写「流式中」（截断后不成词）。
- **`Done`=已完成**（`:580`）。状态机终态，句式沿用 `zhFull.ts:1684` 的 `Investigation complete`=调查已完成
  （结果态取「已完成」，与 `Loading…`=加载中… 成对）。
- **`Structured`=结构化**（`:623` 徽标，说明串在 `:621`）。指结构化一次性接口返回的解读，与流式回退互为两态；
  `structured payload` 在源码注释里就是这么叫的。不写「结构型」。
- **`Stream`=流式**（`:632` 徽标，说明串在 `:630`）。与 `Streaming`=流式输出中 是两个键、两个面：这里是与
  「结构化」并列的**传输方式名词**，那里是**进行态**。名词面取「流式」，不取单字「流」。
- **`Class`=类**（`:684` 的 `frame.class`）。OCSF 事件分类的层级名（class / class_uid），中文 OCSF 口径就是「类」；
  同屏 `Category`=分类 已登记（`zhFull.ts:597`），两者不能同词，所以不写「类别」。
- **`Activity`=活动**（`:685` 的 `frame.activity`）。OCSF 的 activity 字段；词根沿用 §3.4 `Expected activity`=预期活动
  与官方 `nav.expectedActivity`=预期活动。
- **`Language`=语言**（`:901`，规则的检测语言字段）。沿用 `zhFull.ts:977` 的 `All languages`=全部语言。
- **`Rule confidence`=规则置信度**（`:905`，值是 `{n}%`）。沿用 `zhFull.ts:1546` 的
  `Rule confidence has decayed.`=规则置信度已衰减 的逐字译法。与 `{confidence} confidence`=置信度 {confidence}
  是两个键、两个对象：前者是规则自带的 0–100 分数，后者是「本次匹配到的是不是对的规则」的把握。
- **`built-in`=内置**（`:911`，取值为小写枚举）。沿用 `zhFull.ts:1021` 的 `Built-in`=内置 与 `:1075` 的
  `Built-in rule`=内置规则；键是小写形态、值是同一个词。
- **`custom`=自定义**（`:911` 的另一分支）。沿用 `zhFull.ts:355` 的 `Custom endpoint`=自定义端点；不写「定制」。
- **`Explain alert`=解读告警**（`:336` 的 `aria-label`）。§5 P-16 定版 `Explain`=解读（同页按钮 `:525`）+ 官方
  `alert`=告警（§2）；四字（§1.2.5）。
- **`scope={scope} · last {days}d`=范围={scope} · 近 {days} 天**（`:962`）。`scope` 指误报率覆盖的取样面
  （规则 / 类目 / 技术），中文统一取「范围」（`zhFull.ts:294` 的 `Default time range`=默认时间范围 同词根）；
  `=` 与间隔号 `·` 是符号原样（§6.10）；`{days}d`→「近 {days} 天」按 §6.10 单位取中文，`{scope}` 是后端枚举原值（§6.4）。
- **`low-sample`=样本不足**（`:956`，样本量 < 5 时出现）。`Sample`=样本 沿用 `zhFull.ts:811`；「不足」表达阈值未达，
  不写「低样本」（生造词），也不写「样本过少」（带评判色彩）。
- **`corpus unavailable`=语料不可用**（`:720`，ATT&CK 卡在已编译语料里找不到该技术时出现）。`corpus`=语料
  （`zhFull.ts:987` 等多处）；句式沿用 §1.4 不可用句「X 不可用」。

**小写枚举 `high`/`medium`/`low` 不新登记，置信度徽标走 P-07 的 `HIGH`/`MED`/`LOW`。**
`RuleLineage.confidence` 是封闭三值枚举 `"high" | "medium" | "low"`（`apps/web/src/lib/api.ts:9826`），
但这三个小写键早已被 §3.3b 的 `SEVERITY_LABEL`（`apps/web/src/components/cases/CaseWorkspace.tsx:235-240`）
占用为**严重级别**（`zhFull.ts:1762-1764`：高危 / 中危 / 低危）。`t2` 是精确匹配、一键一值，把 `high` 改成「高」
会同时把案件侧五档严重级别改成「高 / 中 / 低」，属于跨区改词，本批不做。
因此徽标改用 P-07 已定版的三个大写键（`zhFull.ts:2064`/`:2067`/`:2065`：高 / 中 / 低），
在组件里落成一张显式映射表（`ExplainDrawer.tsx:846-850`，三个取值各一次字面量调用，未知名回退原值）。
**大写徽标键 = 置信度，小写枚举键 = 严重级别；两份值不同、键也不同。**

§3.4 首轮表已定版但此前从未落库的 9 条，本批按首轮表逐字登记（不再立新词，也不进本节）：
`Explain`=解读（P-16，`:525`）、`What happened`=发生了什么（`:664`）、`Key evidence`=关键证据（`:745`）、
`Next steps`=后续步骤（`:780`）、`Suggested actions`=建议动作（`:993`）、`Detection rule`=检测规则（`:857`/`:867`）、
`Matched via`=匹配方式（`:913`）、`Historical false-positive rate`=历史误报率（`:942`）、
`Tactics: {tactics}`=战术：{tactics}（`:726`）。

以上 15 条全部落进 B4c 的 43 条词条里，逐条出处见 §3.4c。

### P-22 告警详情视图的表外词（18 条）

**定版（2026-12-31）：`institutional memory`=组织记忆；`memory key`=记忆键；`re-disposition`=重新处置；
`override`=改判；`Why this score`=为何是这个评分；`score {n}/100`=评分 {n}/100；`Detection Confidence`=检测置信度；
`High Confidence`=高置信度；`Medium Confidence`=中置信度；`Low Confidence`=低置信度；`evidence chain`=证据链；
`Source Ref`=来源引用；`Indicators of Compromise`=入侵指标；`raw`（页签）=原始数据；`current ·`=当前 ·；
`was`=原为；`all`=全部；`before trying again.`=再重试。**

18 条是 B4d 批次（`apps/web/src/components/alerts/AlertDetailView.tsx` 单文件，85 条词条）遇到的表外词，在 `zhFull.ts`
与 §3 表里都没有逐字先例（只有词根同源的邻条）；其中 `Detection Confidence` 与 `Indicators of Compromise` 两条 §3.4
首轮表已有行但从未落库，本批按首轮表逐字登记。逐条依据链如下，行号是接线后的最终行号。

- **`institutional memory`=组织记忆**（`:623` 的 `Recorded — institutional memory updated`、`:683` 的说明句、
  `:728` 的 `Reason (optional, surfaced in institutional memory)`）。后端表叫 `aisoc_institutional_memory`（`:531`），
  学到的对象是**租户整体**而不是某个分析师，中文取「组织记忆」。备选「机构记忆」词义偏窄（机构≈机关单位），
  PM 定版取「组织记忆」。`memory` 在 `zhFull.ts` 里没有先例，故连带定下下一条。
- **`memory key`=记忆键**（`:755`，等宽小字 `memory key · {memoryKey}`）。它是这条更正写进记忆时的**键名**
  （category + connector + primary MITRE technique 的粗签名，见 `:533-535` 注释），不是凭证，所以取「键」；
  凭证面的 `key` 一律是「密钥」（`zhFull.ts:155`/`:348` 的 `API keys`=API 密钥、`API key`=API 密钥）。
- **`re-disposition`=重新处置 / `Re-dispositioned`=已重新处置**（`:646`/`:647`、`:655`、`:862`/`:863`）。
  §5 P-02 定 `Disposition`=处置结论，动词面取「处置」；`re-`=重新。四个 key（单数/复数 × 进行/结果）共用两个中文串（§1.3）。
- **`override`=改判**（`:529` 注释「The override:」、`:627` 的 `Failed to submit override`）。这个动作是
  「把 AI 的判定改成分析师的判定」（`:528` 的原话是 clicks the corrected verdict），不是「覆盖配置」那类技术义。
  它与 §5 P-02 的 `Verdict`=研判结论 / `Disposition`=处置结论 在同一工作面（判定→处置），中文取「改判」，两字（§1.2.5）。
- **`Why this score`=为何是这个评分**（`:299`，置信度分项列表上方的小标题）。英文是问句，中文照问句译，
  与 `Was the AI right?`=AI 判断对了吗？（`:680`）同一语气；`score`=评分 沿用 §3.4 `Risk score`=风险评分 的词根。
  **本批改判**：§3.4 首轮表该行原取名词短语「评分依据」（依据栏写的是「中文取名词短语更贴按钮语境」），
  但接线后它渲染成段落小标题、不是按钮，PM 定版取逐字问句；首轮表该行已按本条目同步修订。
- **`score {n}/100`=评分 {n}/100**（`:288`）。`/100` 按 §6.10 原样，与 `zhFull.ts:2157` 的
  `confidence {value}/100`=置信度 {value}/100 同构；`{n}` 在调用处已 `Math.round`，词条不碰数字格式化（§1.2.3）。
- **`Detection Confidence`=检测置信度**（`:279` 的 `Section title`）。§3.4 首轮表已有该行（`zhFull.ts` 无键，
  意味着它一直是预留行），本批按首轮表逐字登记；`Detection rule`=检测规则 同词根。
- **`High Confidence`=高置信度 / `Medium Confidence`=中置信度 / `Low Confidence`=低置信度**
  （`:51`/`:57`/`:63` 的 `CONFIDENCE_CONFIG[label].label`，在 `:219` 与 `:285` 两处渲染）。§5 P-07 只定徽标
  `HIGH`/`MED`/`LOW`=高/中/低（三个大写键），本组是带 `Confidence` 的完整标签，`Confidence`=置信度 沿用
  `zhFull.ts:1379`。**六个键不复用**：大写键是徽标，本组是标签串，值也不同（高 vs 高置信度）。
- **`evidence chain`=证据链**（`:329` 的 `Investigation Ledger evidence chain`、`:339` 的 `Loading evidence chain…`、
  `:344` 的空态句）。§5 P-08 只定 `ledger`=台账（`zhFull.ts:1641`），`evidence chain` 无先例；
  `Evidence`=证据（`zhFull.ts:2018`）+ `Chain`=链（`zhFull.ts:2022` 的「不是一条链」），合成行业固定叫法「证据链」。
- **`Source Ref`=来源引用**（`:1252` 的 `Field` 标签，取 `alert.sourceRef`）。`Source`=来源（`zhFull.ts:372`）；
  `ref` 是外部系统的事件号（如 `CS-2024-789012`），是**引用**不是地址，所以不取「来源地址」——
  §5 P-20 已把 `Source address`=源地址 留给 IP 面。
- **`Indicators of Compromise`=入侵指标**（`:1290` 的 `Section title`）。§3.4 首轮表已有该行
  （「IOC 的通行中文是‘入侵指标’，不是‘妥协指标’」），本批按首轮表逐字登记；§1.2.4 的简体大陆叫法。
  `IOC` 本身按 §1.2.1 保留原文，不参与本键。
- **`raw`（页签）=原始数据**（`:1190` 的 `(['overview', 'timeline', 'raw'] as const)`、`:1201` 的 `t2(tab)`）。
  `Raw events`=原始事件（`zhFull.ts:549`）是**列表页**的集合名，本处是这个页签里的**载荷本身**，取「原始数据」；
  同文件的 `Raw Event Data`=原始事件数据 是面板标题（`:1342`）。三者同根不同层，不能互相顶替。
  页签另两值 `overview`=概览（`zhFull.ts:1638`）、`timeline`=时间线（`zhFull.ts:1652`）是既有词条，本批复用。
- **`current ·`=当前 ·**（`:688`）。它与 `none`=无（`:788` 的既有词条，`zhFull.ts:1339`）是同一对选区操作词
  （全选/清空旁边的当前状态），后面紧跟 `t2(VERDICT_LABEL[…])` 的判定值，所以中文只给「当前」+ 间隔号，不补名词；
  `·` 原样（§6.10）。`current`=当前 有先例（`zhFull.ts:778` 的 `Current posture`=当前态势）。
- **`was`=原为**（`:825`）。历史判定前缀，与紧跟的 P-03 判定值连读成「原为 误报」：不取「曾是」（书面语过重），
  也不取「原本是」（多一字且不成词）。
- **`all`=全部**（`:780` 的选区操作）。沿用 `zhFull.ts:979` 的 `All`=全部，与同排 `none`=无 成对；两字（§1.2.5）。
- **`before trying again.`=再重试。**（`:489`）。句内片段：与同一行 JSX 里的 `Check cases`=查看案件 链接拼成整句
  `Could not confirm whether a case was created. Check cases before trying again.`；`Try again`=再试一次
  （`zhFull.ts:775`）、`Please try again.`=请重试（`zhFull.ts:2034`）已有先例，但本句前面已有「查看案件」这个动作，
  中文不再重复「请」。

以上 18 条全部落进 B4d 的 85 条词条里，逐条出处见 §3.4d。

---

### P-23 SOC 运营仪表板的表外词（18 条）与 cost/spend 的分工

**定版（2026-12-31）：`Tokens`=Token 数；`labelled`=已标注；`Sample capped`=样本已截断；`Spend not measured`=成本未计量；`list price`=标价；`dead-letter`=死信；`containment`=遏制；`spend`=花费／`cost`=成本；`staleness`=过期程度；`poll cadence`=轮询节奏；`interval`（轮询语境）=轮询间隔；`synced`=完成同步；`throughput`=吞吐；`telemetry`=遥测；`graded decision`=已评分判定；`shadow decision`=影子判定；`closure`=结案；`enabled rule`=生效规则。**

18 条是 B5a 批次（`apps/web/src/components/dashboard/operations/` 八个组件，99 条词条）遇到的表外词，在 `zhFull.ts` 与 §3 表里都没有逐字先例（只有词根同源的邻条）。§3.5 首轮表已经定版的 `fleet`=总览、`posture`=态势、`technique`=技术、`tactic`=战术、`dead-letter queue`=死信队列 不再重复立词，直接沿用。逐条依据链如下，行号是落库后的最终行号。

- **`Tokens`=Token 数**（`AgentThroughputPanel.tsx:104` 的 `Stat` 标签，值来自 `headline.total_tokens`）。**同一个词在本产品有两个面，中文必须分开**：凭据义一律「令牌」（`zhFull.ts:241` 的 `Long-lived tokens used by pipelines, forwarders, and webhooks.`=供流水线、转发器与 Webhook 使用的长期令牌。），LLM 计量义保留原文并加量词，取「Token 数」，复用 `zhFull.ts:1957` 的 `Tokens / cost`=Token 数 / 成本。不写「令牌数」：这里的 token 是模型的计量单位，不是凭据。
- **`labelled`=已标注**（`AgreementPanel.tsx:135` 的 `{count} of {total} labelled`）。复用 `zhFull.ts:810` 的 `{count} labelled`=已标注 {count} 条 的口径，故整句写成「已标注 {count} / {total} 条」——把既有词条的前缀「已标注」保留在句首，而不是写成「{count} / {total} 条已标注」，两处同屏读起来才是一句话。
- **`Sample capped`=样本已截断**（`RejectedEventsPanel.tsx:95` 的 `data.truncated` 分支）。`cap` 在这里是服务端对样本量的截断（同文件 `:93` 的 `data?.truncated`），不是「上限」；`zhFull.ts:764` 的 `{used} of {max}`=已用 {used}，上限 {max} 是配额面，不用。后半句「上述计数对该时间窗仍然是完整的」保留原句的对照：截断的是样本，不是计数。
- **`Spend not measured`=成本未计量**（`AgentThroughputPanel.tsx:125`/`:128` 两个键）。复用 `zhFull.ts:1972` 的 `cost not measured`=成本未计量，与 `zhFull.ts:1957` 的 `Tokens / cost`=Token 数 / 成本 确认 cost=成本；`measured` 沿用 `zhFull.ts:815` 的 `not measured`=未实测 的「计量/实测」词族。**D5 收敛**：同一概念全批一律「成本未计量」，句内的 `no cost` 也取「成本」（「网关没有报告成本」），不再出现「花费未测量」「费用」等同屏异词。
- **`list price`=标价**（`AgentThroughputPanel.tsx:125` 的 `List price for the models involved is ~{cost}.`）。语义是模型的官方牌价，取「标价」；`~{cost}` 的 `~` 原样（§6.10），整键与 `zhFull.ts:1971` 的 `~{cost} est.`=~{cost}（估算）同族。**已知差异**：`zhFull.ts:741` 的 `(modeled from reference list prices, not measured)`=（按参考目录价估算，非实测）把同一事物叫「目录价」；那是成本口径说明、这里是模型标价行，属跨页面两种措辞，本批不改既有键，已登记为遗留（见批次卡）。
- **`dead-letter`=死信**（`RejectedEventsPanel.tsx:59` 的 `Dead-letter counts unavailable`）。§3.5 首轮表已定「dead-letter queue 固定『死信队列』」，本批沿用词根取「死信」；不写「死信队列计数」——这里数的是进了死信队列的事件条数。
- **`containment`=遏制**（`ResponseActionsPanel.tsx:89` 的 `Containment the agent has proposed and paused on.`、`:105` 的 `Pending containment actions cannot be listed.`）。复用 `zhFull.ts:1571` 的 `Contained`=已遏制；「res 遏制」是响应侧的固定动作名，与处置结论（§5 P-02）不同层。
- **`spend`=花费／`cost`=成本（分工）**。`spend` 是「平台花了多少」的产品面（`AgentThroughputPanel.tsx:70` 的 `Agent throughput and spend`=智能体吞吐与花费、`:106` 的 `Measured spend`=实测花费），`cost` 是「一次调用值多少」的计量面（`Tokens / cost`=Token 数 / 成本、`cost not measured`=成本未计量）。两者不互换：换成同一个词会让「花费未计量」与「成本未计量」变成两条同义键。
- **`staleness`=过期程度**（`ConnectorFleetPanel.tsx:128` 的 `Staleness measured against each connector's own poll cadence.`、`:158` 的 `Connector staleness is unknown right now.`）。§5 P-04 定 `stale`=过期（不取「陈旧」），名词面取「过期程度/过期情况」。**注意与规则面的 `Stale`=长期未触发（`zhFull.ts` 的 `Stale`）分开**：那是规则长期没触发，这里是连接器数据不新鲜。
- **`poll cadence`=轮询节奏／`interval`=轮询间隔**（`:128`、`:61` 的 `{missed} intervals behind`=落后 {missed} 个轮询间隔）。`cadence` 在 `zhFull.ts` 只有 `Fixed 1s cadence per step`=每步固定 1 秒节奏（录屏语境），本处是连接器的拉取周期，取「轮询节奏」并给 `interval` 配上量词「个」；`:58-60` 的注释说明为何按节奏而不是按分钟计量。
- **`synced`=完成同步**（`:66-69` 的 `synced just now`/`synced {minutes}m ago` 等四个键，`:54` 的 `never synced`=从未同步）。`zhFull.ts` 的 `Last sync`=最近同步、`Synced to your user profile`=会同步到您的用户资料 都是「同步」；本组补出「完成」是因为「刚刚同步」会被读成进行时。`{minutes}m`/`{hours}h`/`{days}d` 的单位后缀归并进中文（§6.10）。
- **`throughput`=吞吐／`telemetry`=遥测**（`:70` 的 `Agent throughput and spend`、`:83` 的 `Agent telemetry unavailable`）。`telemetry`=遥测已有先例（`zhFull.ts:219` 的 `Manage the connectors that stream telemetry into AiSOC.`=管理向 AiSOC 传输遥测数据的连接器。）；`throughput` 无先例，取行业固定叫法「吞吐」，与「花费」并列不改词序。
- **`graded decision`=已评分判定／`shadow decision`=影子判定／`closure`=结案**（`AgreementPanel.tsx:102` 的 `No graded decisions yet`、`:210` 的 `shadow decisions`、`:154`/`:155` 的 `closure`）。「评分」沿用 `zhFull.ts` 的 `Every scored rule`=每条已评分 的词根；影子判定来自 `zhFull.ts` 的 `Enable shadow mode for an alert class …`（影子模式）句；`closure` 取「结案」，与 `zhFull.ts:1558` 的 `Resolution saved`=结案意见已保存 同族（§5 P-02 的 `Resolution`=结案意见）。
- **`enabled rule`=生效规则（D5 收敛）**（`DetectionCoveragePanel.tsx:80`、`:98`、`:148` 三处散文）。同屏的指标卡就是 `Active rules`=生效规则（`zhFull.ts:1349`），且 `zhFull.ts` 的 `Every active rule is firing on schedule…`=每条生效规则都按计划触发… 也是「生效规则」；故散文的「启用规则」改「生效规则」，全批一个词。`enable` 作为**动作**仍译「启用」（`AgreementPanel.tsx:104` 的 `Enable shadow mode`=启用影子模式，与官方 `zhFull.ts` 的 `Enabled`=已启用 一致）。
- **`corpus`=语料（D6 收敛）**（`DetectionCoveragePanel.tsx:148` 的 `coverage of your own corpus`）。按 `zhFull.ts` 的 `compiled corpus`=已编译语料（`:998`）与 `Corpus:`=语料：的口径取「语料」，不用「语料库」。

以上词条全部落进 B5a 的 99 条里（不另立词条），逐条出处与行号见 §3.5a。

### P-24 dashboard 顶层的表外词（2 条定版 + 3 条沿用注）

**定版（2026-12-31）：`gate decisions`=闸门判定；`Confidence Bin`=置信度区间。**

B5c 批次接线 `apps/web/src/components/dashboard/` 的六个顶层组件（`SOCMetricsDashboard.tsx` 42 条、`PipelineHealth.tsx` 19 条、`LiveFeedPanel.tsx` 17 条、`FunnelKpiBar.tsx` 16 条、`DashboardWelcome.tsx` 11 条、`EfficiencyReport.tsx` 10 条，合计 115 条）；`DashboardView.tsx` 顺延 B5d。115 条里只有这两个词在 `zhFull.ts` 与 §3 都查不到逐字先例，其余全部由既有定版承接，不另立条目。

- **`gate decisions`=闸门判定**（`SOCMetricsDashboard.tsx:374` 的 `denominatorLabel`，喂给同页 `not measured · no {label} in {window}` 与 `over {count} {label} in {window}` 两个键，渲染成「未实测 · 24h 内没有闸门判定」「24h 内基于 24 条闸门判定」）。**与既有 `Gate`=门槛 分根**：`Gate`（`zhFull.ts:1068`，规则编辑器 `RuleEditor.tsx:643` 的阈值瓦片）量的是一道阈值，取「门槛」；这里是**升级率的分母**——过了升级闸门的判定条数，是可数对象，取「闸门」+「判定」。内嵌的 `decisions` 收敛 §5 P-02 的 `decision`=判定（同族的 `graded decision`=已评分判定、`shadow decision`=影子判定 见 §5 P-23），不写「决定」「决策」；也不取「门控判定」「闸门决策」：「门控」在本产品没有先例，`decision` 按 P-02 只有「判定」一个中文。
- **`Confidence Bin`=置信度区间**（`SOCMetricsDashboard.tsx:624` 的校准表首列标题；同表 `Predicted {lo}-{hi}%; actual TP rate {rate}%; {count} samples` 渲染成「预测 80-90%；实际真阳性率 62%；120 个样本」）。`confidence`=置信度沿用既有口径（`zhFull.ts:1352` 的 `Confidence distribution`=置信度分布、`:1346` 的 `Avg confidence`=平均置信度）。`bin` 取「区间」而不取「分桶」：§5 P-23 的 `buckets`=分桶统计 是动作面（按时间分桶），本处是直方图的横轴档位，而 `zhFull.ts:1366` 的 `{count} rules between {range} confidence, {active} active`=「{count} 条规则置信度处于 {range} 区间，其中 {active} 条生效」已经把置信度的档位叫「区间」。不取「置信度箱」（直译 bin，中文读者要先还原英文）、不取「置信度档」（与 `tier`=层级 撞词）。

沿用注（3 条，不另立词条）：

- **`Alert yield`=告警产出率**：§3.5 首轮表已定版（`EfficiencyReport.tsx:160` 的 `BarRow` 标签），本批同一个键逐字沿用；同排的说明句另起一条「每个关注事件产出的告警数」，没有第二个中文写法。
- **`runbook`=运行手册**：§5 P-11 定版。本批唯一同句出现在 `Named runbooks for ransomware, BEC, account takeover, cloud takeover, and more.`=「勒索软件、BEC、账号接管、云账号接管等场景的具名运行手册。」，与相邻的 `playbook`=剧本（§2）在同一句里也保持分开，不混用。
- **`Prompt Tokens`=提示 Token 数／`Completion Tokens`=补全 Token 数**：Token 词族沿用 §5 P-23（LLM 计量义保留 `Token` 原文并加量词「数」，凭据义一律「令牌」）。`prompt`/`completion` 是一次调用的输入侧与输出侧，「提示 / 补全」是这两列的既有叫法；不写「输入 Token / 输出 Token」——那是另一个面（请求载荷里的 input/output 字段，§6.4）。同排的 `Share`=占比（`zhFull.ts:1355` 的「占比」词根，列里是百分比份额）、`Spend`=花费、`Total Spend`=总花费 分别沿用 §5 P-23 的 `spend`=花费。

本批另修两处中文，都是既有口径的收敛、不新立词条（逐行依据见 §3.5b）：`alerts`（`FunnelKpiBar.tsx:283` 的 `unit` 注脚）取「告警」，与已登记的 `Alerts`=告警（`zhFull.ts:552`）同词，也与同一排注脚不带量词的写法一致（`events`=事件、`groups`=组、`acknowledged alerts`=已确认告警、`open`=未结）——数字在上一行，注脚里的「条」会悬空；`decided verdicts`（`:290`）取「已研判结论」，按 §5 P-02 的 `Verdict`=研判结论 与 §2 的「已研判」（`zhFull.ts:1387`），不写「已判定结论」（那会把 P-02 的 `decision`=判定 挤进 verdict 的位置）。

### P-25 dashboard 主视图的表外词（6 条，另 hotfix 补登 1 条）

**定版（2026-12-31）：`Security Operations Center`=安全运营中心；`SOC Performance`=SOC 绩效；`Mean time to resolve`=平均解决时长；`{count} opened`=开启 {count} 条；`closure`=结案；`Dashboard widget`=仪表板小部件。**

B5d 批次接线 `apps/web/src/components/dashboard/DashboardView.tsx`（42 条，见 §3.5c）。42 条里只有这 6 个词在 `zhFull.ts` 与 §3 查不到可直接承接的逐字先例，本批先在 P-25 定版再校准 TSV；其余 36 条由既有定版承接（§3.5 首轮表与§5 P-23/P-24）。`MTTR` 本身按 §1.2.1 保留原文（`DashboardView.tsx:803` 的 `label="MTTR"`），不立词条。行号是接线后的实际行号。

- **`Security Operations Center`=安全运营中心**（`DashboardView.tsx:749` 的页面主标题 `h2`）。SOC 的固定中文就是「安全运营中心」，「运营」与 §3.5 首轮表 `Operations Funnel`=运营漏斗 所引的官方 `nav.socOperations`=「SOC 运营」同词。不写「安全操作中心」（operation 的另一义），也不写「安全运维中心」（会把运营侧与运维侧混成一个词）。
- **`SOC Performance`=SOC 绩效**（`DashboardView.tsx:989` 的区块标题 `h2`）。`SOC Performance Metrics`=SOC 绩效指标（`zhFull.ts:2519`）的同族短形，`No SOC performance data yet`=尚无 SOC 绩效数据（`zhFull.ts:2522`）确认 performance=绩效；`SOC` 保留原文（行业固定缩写，§1.2.1）。短形不带「指标」，是因为这一块标题辖下是结果指标、智能体校准、技术覆盖三排面板（`:991` 的说明句），不只是指标本身。
- **`Mean time to resolve`=平均解决时长**（`DashboardView.tsx:812`，MTTR 卡的副标题）。这是 MTTR 的全称面：缩写本身按 §1.2.1 保留原文，`:803` 的 `label="MTTR"` 不上线（验证器的 `EXEMPT` 已登记）。resolve 取「解决」，与同批 `{count} resolved`=已解决 {count} 条（`zhFull.ts:2578`）、既有 `Resolved`=已解决（`zhFull.ts:1572`）同词。**与 `Resolution`=结案意见（`zhFull.ts:1678`，§5 P-02）分根**：那是案件处置结论的名词面；这里量的是从开启到解决走过的时长，若改叫「平均结案时长」，会与本案「未结/已结」计数（`Open Cases`=未结案件、`Cases Closed ({period})`=已结案件）读成同一件事。
- **`{count} opened`=开启 {count} 条**（`DashboardView.tsx:789` 的 `{inProgress} in progress · {opened} opened / {closed} closed (7d)`）。计数器单位形：动词「开启」+ 量词「条」，与句内 `{opened} opened` 渲染出的「开启 {opened}」同词，也与同批 `{count} in last {period}`=最近 {period} 内 {count} 条 同一量词口径。**与 `Cases Opened ({period})`=新开案件（{period}）（`zhFull.ts:2528`）不互换**：那条是标题面、中心词是案件；这里是「开启 / 已结」两侧对称的计数面（`{closed} closed`=已结 {closed}）——若只改一侧，同屏会读成「新开 2 / 已结 5」。
- **`closure`=结案**（`DashboardView.tsx:800` 的注释 `0 with no closures is not a measurement`，同页产物是 `:811` 的 `not measured · no cases closed`=未实测 · 没有案件结案）。口径沿用 §5 P-23 已定的 `closure`=结案（`AgreementPanel.tsx:154`/`:155`），P-25 只是把这个词正式登记到主视图；与 `Cases Closed ({period})`=已结案件（{period}）（`zhFull.ts:2529`）、句内 `{closed} closed`=已结 同族。
- **`Dashboard widget`=仪表板小部件**（`DashboardView.tsx:476` 的 `aria-label={t2('Dashboard widget: {id}', { id })}`）。dashboard=仪表板（`zhFull.ts:295` 的 `Dashboard`=仪表板），widget 取「小部件」（桌面与 BI 仪表板的中文通称）。不取「控件」（form control 的译法，会把可拖动区块读成表单控件），也不取「挂件」（口语）。`{id}` 是 `WidgetId` 技术标识（如 `bottom-row`），按 §6.4/§6.11 不译。

- **`Open||dashboard`=未结（第 7 条，hotfix 补登，不在 B5d 的 42 条内）**（`FunnelKpiBar.tsx:305` 的 Analyst Queue 瓦片 `unit`，B5c 面）。dashboard 场景的 open cases 计数面取「未结」，与 `Open||case`=未结 **同值异 ctx**：`case` 是列头数量口径、`dashboard` 是仪表板 KPI 注脚，同一个「未结」在两个面各挂自己的 ctx，裸 `Open` 两条都不兜底。这也是 ctx-only 政策的一次执行案例：B5d 落库时混入的裸 `Open`/`open` 两条被 `t2.test.ts` 的负向用例（`never renders the context suffix`）拦下，本 hotfix 删裸条目并为这一处补挂 ctx（记录见 §3.5c 末「B5d-hotfix」、登记见 §4.1）。

6 条全部落进 B5d 的 42 条里（不另立词条），逐条出处与行号见 §3.5c。

### P-26 agentic 攻击面新词根（8 条，2026-12-31）

**定版（2026-12-31）：`Fingerprint`=指纹；`Virtual patch`=虚拟补丁；`attacker`=攻击者；`red-team`=红队；`purple-team`=紫队；`re-read`=重读；`probe`=探测；`release`=解除。**

B6b 批次整文件接线 agentic 攻击面与 AuthSweep 三个组件（131 条，见 §3.7b）。这 131 条的全部词形在 HEAD 的 `GLOSSARY.md` 与 `enFull.ts` 里做过一次全量词根扫描（`s3_p26_rootscan.py`：131 键 → 236 个词形，其中 55 个查不到先例），只有下列 8 组需要定版；行号是接线后的实际行号。

- **`Fingerprint`=指纹**（`ContainmentPanel.tsx:623` 的 `r.kind === 'fingerprint' ? t2('Fingerprint') : t2('Virtual patch')`）。词本身有先例——`GL:575` 的 MFA 句 `the fingerprint or face unlock built into this device`=「本设备内置的指纹、面容解锁」；本处是设备/客户端指纹的**安全义项**（同页 `:613` 的 `Client fingerprint blocks`=客户端指纹封禁），不是生物特征义，两处取同一个「指纹」，不另造词。
- **`Virtual patch`=虚拟补丁**（同上 `:623`；句面 `ContainmentPanel.tsx:613`）。WAF／边缘封堵的行业通用叫法，与 §3.7a 的 `edge`=边缘（`GL:3198` 已列）同组。`patch` 在既有语料里只命中过一处 HTTP 方法 `PATCH`（`GL:2460` 的写回校验说明），那是协议动词、不是「补丁」的译法先例，故名词面在本条新定版。
- **`attacker`=攻击者**（`ContainmentPanel.tsx:415` 的 `ahead: 'Ahead of the attacker'`=快于攻击者、`:416` 的 `'Behind the attacker'`=慢于攻击者、`:466` 的 `'Attacker per stage'`=攻击者每阶段、`:437` 的 `Faster than the attacker?`=比攻击者更快吗？；`AttackerViewPanel.tsx:72` 的 `Attacker's-eye view`=攻击者视角）。与 `agent`=智能体、`us`=我方（`GL:3222`）分层：这里的攻击者是**被衡量或被模拟的对手**；不取「对手」（会把评测对象读成竞品），不取「黑客」（语体与法律色彩都不合）。
- **`red-team`=红队、`purple-team`=紫队**（`ContainmentPanel.tsx:339` 的 `A red-team or purple-team run looks like the intrusion it rehearses.`=「红队或紫队的演练看起来与它所演练的入侵无异。」）。**刻意不取「红蓝对抗」的「蓝队」**：这句话里没有蓝队这个角色，写「蓝队」会凭空引入一个不在场的实体；两种演练也共用同一条句子，故两个词根成对定版。
- **`re-read`=重读**（`AttackerViewPanel.tsx:73` 的 `What an agent would find, re-read on a schedule`=「智能体将会发现什么，按计划重读」、`:75` 的 `An agent re-reads your surface continuously`=「智能体持续重读对外表面」）。语义是「同一批对外表面按计划再看一遍」；不取「重新扫描」——「扫描」已由 §5 P-15 的 `sweep` 占位（见下两条），而三者在本批同屏（`Missing-login sweep`=缺登录扫描、`Run the sweep`=运行扫描）。
- **`probe`=探测**（`AuthSweepPanel.tsx:12` 的 `refused_target: { label: 'not probed' }`=未探测、`:78` 的 `Active probing is off for this deployment`=「此部署未启用主动探测」、`:72` 的 `It never tries a password and never probes a private address.`=「它从不尝试口令，也从不探测私网地址。」）。**与 §5 P-15 的 `sweep`=扫描 分根**：`sweep` 是整轮作业（`Missing-login sweep`=缺登录扫描），`probe` 是对单个端口的一次点查；同一句里两者同时出现（`the sweep asks one read-only question`），混用会让「运行扫描」与「探测一个端口」读成同一层动作。
- **`release`=解除**（`ContainmentPanel.tsx:165` 的 `Release blocks after`=封禁解除前等待、`:177` 的 `Block release minutes for {label}`={label} 的封禁解除分钟数、`:394` 的 `Block on {target} releases {when}`={target} 的封禁将于 {when} 解除、`:399` 的 `Block on {target} released`={target} 的封禁已解除、`:401`／`:403`／`:405` 的 `Release of {target} …`）。**刻意不取「释放」**：这里解除的对象是**封禁**，取「释放」会读成释放进程、内存或人员；与 `containment`=遏制（`GL:1517`）同屏，动词面统一取「解除」。

经全量扫描（`s3_p26_rootscan.py`：131 键 236 词）无其他需定版新词根；其余非定版词形为屈折形、专名与随句词，不立条目。逐词归属见 `s3_p26_attrib.py`：55 个无先例词形里，上述 8 组覆盖 15 个（`virtual`／`patches`、`attacker`／`attacker's`／`attacker's-eye`／`attacks`、`red-team`、`purple-team`、`re-read`／`re-reads`、`probed`／`probes`、`release`／`released`／`releases`），余 40 个随句落库。

### P-27 agentic 行动方视图的新词根（5 条，2027-01-01）

**定版（2027-01-01）：`actor`=行动方；`decoy`=诱饵；`honeytoken`=蜜罐令牌；`tempo`=节奏；`story`=攻击经过。**

B6d 批次整文件接线 `AgenticActorsView.tsx`（121 条，见 §3.7d）。这 121 条里 `actor`、`decoy`、`honeytoken`、`tempo` 四个词根在 §2／§3 的既有条目中没有定版，`story` 只有侧栏按钮面（P-20）的先例、没有正文叙事面；按附录「后续批次发现表里缺的说法：先补本表，再翻译」的规则在此定版，行号是接线后的实际行号。

- **`actor`=行动方**（`:676` 的 `Where the source can include a JA4 or JA3 TLS fingerprint, turn it on: an agent rotating proxies then stays one actor instead of many addresses.`=「若来源能够提供 JA4 或 JA3 TLS 指纹，请开启它：这样轮换代理的智能体会保持为同一个行动方，而不是许多个地址。」）。本页的 `actor` 指**被归并成一个身份后的对手实体**（同一指纹或地址族归并），与 `agent`=智能体 分根——智能体是**行为类型**，行动方是**归并后的身份**；与 `attacker`=攻击者（P-26）也分根，攻击者是评测语境的对手。不取「行为体」（翻译腔）、不取「参与者」（在权限语境里另有所指）。页面标题仍取「AI 攻击智能体」（`:713` 的 `AI Attack Agents`），`actor` 只出现在正文（本批未用作表头或标签）。
- **`decoy`=诱饵**（`:514` 的 `No decoy beside`=旁边无诱饵、`:535` 的 `Decoy`=诱饵 表头、`:568`／`:569` 的 `Decoys`=诱饵 分区标签与标题、`:487` 与 `:500` 两句摘要）。词形有先例且是本批详读的对象：§3.7a 的 `Decoys are not deployed here, so decoy touches cannot be shown.`=此处未部署诱饵，因此无法显示诱饵触碰（`AgentTimeline.tsx:70`）已把 decoy 译作「诱饵」，本批沿用；之所以仍补进本表，是因为本批首次把它用作**独立词根与表头**（此前只出现在整句里）。
- **`honeytoken`=蜜罐令牌**（`:526` 的 `{t2('Plant one from')} <Link href="/honeytokens">{t2('Honeytokens')}</Link>`，渲染成「请从蜜罐令牌部署一个。」）。蜜罐令牌是**放在蜜罐位置、一旦被触碰即可判定入侵的假凭据**，与 `decoy`=诱饵 分层：诱饵是**部署位置与对象的统称**（可以是诱饵资产、诱饵账号），蜜罐令牌特指**令牌类诱饵**。不取「蜜罐」——那会与部署位置混为一谈，且丢掉「令牌」这个对象类型；不取「蜜罐账号」（本处对象是令牌，不是账号）。
- **`tempo`=节奏**（`:663` 的 `No source has shown an AI attack agent's tempo in this window`=此时间窗内没有任何来源显现 AI 攻击智能体的节奏，`:715` 的页面导语同词）。沿用 §3.7b `Pace not measured`=节奏未实测（`ContainmentPanel.tsx:418`）与 `zhFull.ts` 既有 `cadence`=节奏（`Fixed 1s cadence per step`=每步固定 1 秒节奏）；不取「节拍」「速率」——本处说的是**突发请求之间隔着模型思考时长的活动形态**，不是纯速率。
- **`story`=攻击经过**（`:338` 的 `Stories running at once`=同时进行的攻击经过、`:388` 的 `{count} story`／`{count} stories`={count} 段攻击经过、`:771` 的 `Machine-speed stories`=机器速度攻击经过）。沿用 §3.4 `Attack story`=攻击经过；与 §5 P-20 的 `Story`=经过（调查侧栏切换按钮，`InvestigationRail.tsx:208`）取值不同：那是**两字按钮**（§1.2.5），本批是正文与表头，可写全四字「攻击经过」。同一英文两个中文、语义面不同，按 §4.1 各自独立，禁止互相借用。

### P-28 playbooks 三个词根（3 条，2027-01-01）

**定版（2027-01-01）：`dry run`=试运行（`dry-run` 同）；`fork`=派生；`pack`=剧本包。**

B7a 批次接线 `components/playbooks` 前半 6 个组件（297 条，见 §3.8）。这三个词根在 §2 的定版表与既有 §5 P-01..P-27 中都没有定版（`playbook`=剧本 已在 §2，本表不重复）；按附录「后续批次发现表里缺的说法：先补本表，再翻译」的规则在此定版，行号是接线后的实际行号。

- **`dry run`=试运行**（`rowActions.tsx:84` 的菜单项 `Dry run`、`:85` 的 `Dry-run {name}`=试运行 {name}、`PlaybooksView.tsx:99` 的运行历史状态片段、`:83` 导语句 `… the editor's dry-run button …`=「… 编辑器手动点击试运行 …」）。语义是**不真正派发动作、只走一遍契约校验的预演**；与既有 `GL:497`（retention 面板 `purge worker` 的 `dry-run`=试运行）同义同译，属确认而非另立。不取「演练」——那是 §5 P-26 红队／紫队演练的语境；不取「模拟运行」，会与预演数据混淆。
- **`fork`=派生**（`PlaybooksGallery.tsx:17` 的来源标签 `Fork`、`:625` 的动作 `Fork {name}`=派生 {name}、`:628` 的进行时 `Forking…`=正在派生…、`:194` 的 `Fork failed.`=派生失败。、`:531` 的 `Shipped reference pack — fork to customize.`=内置参考剧本包——派生一份副本即可自定义。）。语义是**从不可编辑的内置剧本包复制出本租户可改的一份**：原件保留、副本归你；不取「复制」（丢掉「原件仍在、来源可追」这一层，且 `Copy` 在别处另有所指）、不取「分支」（那是版本控制语境）。**同词不同义须点名**：§1.3 里「fork 私有 key」指的是上游仓库分叉（`GL:889` 的 `Save`=保存 注明「属 fork 私有 key」），与本条的剧本包派生不是一回事，按 §4.1 各自独立、禁止互相借用。
- **`pack`=剧本包**（`PlaybooksGallery.tsx:533` 的 `PACK` 徽标、`:9` 的 `Shipped Packs`=内置剧本包 筛选臂、`:531` 的整句、`stepSchemas.ts:275` 的 `… a shared pack carries no webhook of its own`=「… 共享剧本包本身不携带任何 webhook」）。语义是**一组随产品分发的现成剧本集合**（社区目录的索引条目就是一个 pack）；不取单字「包」（太泛，与软件包／数据包混淆）、不取「套件」（与将来的 bundle 入口撞车）。`Shipped`=内置 与 `Custom`=自定义 成对，是来源筛选的两臂。**同字不同义须点名**：§2 `untriaged` 条备注里的「派生：已研判、批量研判」是**词形派生**（derivation）的语法义，与本条 `fork`=派生的复制义无关，按 §2 冲突条款在 §5 点名，不回改 §2。

### P-29 playbooks 后半的三个词根（3 条，2027-01-01）

**定版（2027-01-01）：`edge`=连线；`inspector`=检查器；`drafter`=起草服务。**

B7b 批次接线 `components/playbooks` 后半 5 个组件与 `connectionValidation.ts` 的声明位（107 条，见 §3.8b）。这三个词根在 §2 的定版表与 §5 P-01..P-28 中都没有定版；按附录「后续批次发现表里缺的说法：先补本表，再翻译」的规则在此定版，行号是接线后的实际行号。

- **`edge`=连线**（`PlaybookFlowCanvas.tsx:475`／`:476` 的多选计数 `{count} edge`／`{count} edges`={count} 条连线；`connectionValidation.ts:102` 的 `outgoing edges`=出边、`:110` 的 `That connection would create a cycle.`=该连线会形成环路）。语义是**画布上两个步骤节点之间用户画出的那条有向边**；不取单字「边」（与「边界」「边缘」撞车，也与 §1.2.5 的两字标签惯例不符）、不取「连线边」「图边」（翻译腔）。量词用「条」（§1.2），与 `outgoing edges` 的「出边」同根不同面：**「出边」是拓扑描述，「连线」是用户在画布上操作的对象**，两者不互换（§4.1）。
- **`inspector`=检查器**（`PlaybookEditor.tsx:610` 的 `Step Inspector`=步骤检查器）。指**右侧那块按当前选中步骤展示其参数表单的面板**，与 `StepInspector.tsx` 组件名一致；不取「面板」——§3.7 各 `*Panel` 已占「面板」且那些是可折叠的信息面板，此处是**随选中项切换的表单主体**；不取「属性表」（丢掉「查看＋编辑」两层，也不与 Electra 一类工具的 Property Grid 对齐）。
- **`drafter`=起草服务**（`DraftFromPromptDialog.tsx:111` 的 `Drafter returned HTTP {status}`=起草服务返回 HTTP {status}、`:118` 的 `Drafter returned an unexpected payload — try again.`=起草服务返回了非预期的数据——请重试。）。指后端那个把自然语言变成剧本 DAG 的服务（`/api/v1/playbooks/draft-from-nl`）；取「起草服务」而不取「起草器」：这是**一个远端服务**，失败信息里的主语应当是个服务而不是个物件；动词面 `draft`=起草 已由 B7a 的 `Draft from prompt`=用提示词起草 定下（§3.8a），本条只补名词面。

**本批未立条目的词形（随句处理）**：`rehearse`（`PreviewAgainstAlertDialog.tsx:185` 的 `Choose the alert to rehearse on`=选择用于预演的告警）——它指的就是本对话框自己的试运行（导语写的是 `Dry-runs the playbook…`），取「预演」随句走，**不取「演练」**（§5 P-28 已把「演练」留给红队／紫队语境）；`preview`=预览、`draft`=起草、`prompt`=提示词、`dry run`=试运行、`fork`=派生、`pack`=剧本包 全部沿用既有定版，不另立。

### P-30 connectors 的新词根与 `secret` 双口径（2027-01-01）

**定版（2027-01-01）：`OAuth` 保留原形不译；`one-click`=一键；`setup guide`=设置指南；`troubleshooter`=排障助手；`Most teams pick`=多数团队的选择；`vault`=保险库；`static credentials`=静态凭据；`connector catalog`=连接器目录；`secret` 按本条的分工判据。**

B7c-1 批次接线 `components/connectors/AddConnectorModal.tsx`（95 条，见 §3.9a）。这些词根在 §2 的定版表与 §5 P-01..P-29 中都没有定版；按附录「后续批次发现表里缺的说法：先补本表，再翻译」的规则在此定版，行号是接线后的实际行号。

- **`OAuth` 保留原形**（`:708` 的 `One-click OAuth`=一键 OAuth、`:711` 的 `Connect with {name} via OAuth`=通过 OAuth 连接 {name}、`:723` 的 `OAuth app last updated {when}`=OAuth 应用最近更新于 {when}、`:735` 的 `Checking OAuth registration…`=正在检查 OAuth 注册情况…）。理由：协议名与 `SAML`／`SCIM` 同级，走 §6.4「协议值不译」；`app`=应用、`registration`=注册 随句走，不另立条目。
- **`one-click`=一键**（`:403` 的徽标 `OAuth one-click`=OAuth 一键连接、`:708` 的小标题 `One-click OAuth`=一键 OAuth）。两条中文语序按各自句法调整（徽标是「OAuth 一键连接」、标题是「一键 OAuth」），键面不合并——同一词根两个落点，§1.3 只要求键逐字等于英文。
- **`setup guide`=设置指南**（`:565` 的 `Open setup guide →`=打开设置指南 →、`:1097` 的 `View setup guide`=查看设置指南）。指**排障建议与配置页里指向说明文档的链接**，不是分步向导控件（后者是 wizard）；不取「安装向导」「设置向导」。
- **`troubleshooter`=排障助手**（`:499` 的 `Failed to ask the troubleshooter`=无法请求排障助手、`:536` 的 `Troubleshooter unavailable: {error}`=排障助手不可用：{error}）。指后端那个「把失败原因喂给模型、拿回原因与修复步骤」的接口；同面板的 `Ask AI to fix`=让 AI 修复（`:522`）、`Diagnosing failure…`=正在诊断失败原因…（`:530`）、`Likely cause`=可能原因（`:544`）、`Try this`=试试这样（`:550`）是固定说法，**「排障助手」是调用方名、「让 AI 修复」是用户动作**，两者不互换。
- **`Most teams pick`=多数团队的选择**（`:387` 的精选区小标题，对应 `MOST_TEAMS_PICK` 名单）。不取「热门」（丢掉「据多数团队实际选择」这层依据）、不取「推荐」（与同文件 `Recommended.`=推荐 撞车）。
- **`vault`=保险库**（`:715` 的 `… then store the rotated tokens in the AiSOC vault.`=…然后把轮换后的令牌存入 AiSOC 保险库。、`:1581` 的 `Credentials are encrypted with the AiSOC vault.`=凭据会经 AiSOC 保险库加密。）。是产品内的凭据保管组件；不取「金库」「保管库」，与 §3.1 的 `credential`=凭据 同屏时「保险库里的凭据」读得通。
- **`static credentials`=静态凭据**（`:1052` 的 `Or use static credentials instead`=或改用静态凭据）。指**不走 OAuth、直接粘贴长期凭据**的那条路，与一键 OAuth 成对，是本面板的两条连接路径；不取「固定凭据」（`static` 在此是「非常驻令牌」的对立面，不是「不变」）。
- **`connector catalog`=连接器目录**（`:1410` 的 `Failed to load connector catalog`、`:1674` 的 `Failed to load connector catalog: {error}`）。`catalog`=目录，不取「目录册」「清单」；`connector`=连接器沿用 §2。`Search by name, vendor, or capability`（`:1630`）的 `vendor`=厂商 沿用 §3.2 既有定版（`Vendor state`=厂商状态），本条不另立。
- **`secret` 双口径分工判据（点名辨析 `GLOSSARY:499` 与 `:3607`）**：本批两种口径同屏，按**指称对象**分工——
  1. **具名凭据字段 → 「密钥」**：`Client Secret`=客户端密钥（`:886`）、`Client ID and Client Secret are required`=客户端 ID 与客户端密钥均为必填（`:828`）。它是与 `client_id` 成对、在身份提供方登记的那个字段，与 `GLOSSARY:499`（`credential`=凭据、`secret`=密钥，SCIM 面板同屏）和 `key`=密钥 同口径。
  2. **复数泛指的一批秘密材料 → 「凭据」**：`No long-lived secrets to paste.`=无需粘贴长期有效的凭据（`:715`）。它和 vault 同处一句，指的是「需要人工粘贴、长期有效的那些凭据」，与 `GLOSSARY:3607`（`secret`=凭据，B6d 行动方视图）同口径。
  - 两条既有口径**都不回改**，按 §4.1「同一英文两个中文、语义面不同」各自独立、禁止互相借用；本批只把判据钉在这里，后续批次遇到 `secret` 先按「是否是与某个 id 成对的具名字段」二分。

### P-31 connectors 收件箱（push）批次的新词根与新鲜度三态（2027-01-01）

**定版（2027-01-01）：`mint`=生成；`inbox URL`=收件箱地址；`vendor`=厂商；`template`=模板；`URL`（标签位）=地址；`on`／`off`=开／关；`capture`=采集；`dropped`=丢弃；`schema` 保留原文；`Fresh`／`Late`／`Stalled`=新鲜／滞后／停滞。**

B7c-2 批次接线 `components/connectors` 余下 4 个组件（129 条，见 §3.9b）：`InboxTokensPanel.tsx` 提供本节大部分词根（收件箱令牌的签发、复制、轮换、撤销），`ConnectorInstanceList.tsx` 提供新鲜度三态与漂移／丢弃徽标，`ConnectorsView.tsx` 提供统计卡标签。这些词在 §2 的定版表与 §5 P-01..P-30 中都没有定版；按附录「后续批次发现表里缺的说法：先补本表，再翻译」的规则在此定版，行号是接线后的实际行号（文件均在 `apps/web/src/components/connectors/`）。

- **`mint`=生成**（`InboxTokensPanel.tsx:104` 的按钮 `Mint URL`=生成地址、`:103` 的 `Minting…`=正在生成…、`:95` 的 `Minted {name} URL`=已生成 {name} 地址、`:96` 的 `Failed to mint inbox URL`=无法生成收件箱地址、`:115` 的轮换 title）。语义是**由服务端签发一个新的收件箱令牌、并给出只显示一次的明文地址**；不取「铸造」（翻译腔）、不取「签发」（留给证书／票据语境）、不取「创建」——`mint` 强调的是**种子在服务端生成、明文不可回看**这一层，而 `Create` 在本产品指用户新建对象。
- **`inbox URL`=收件箱地址**（`:83` 的字段标签 `Inbox URL`、`:96` 的兜底错误、`:122` 的撤销确认句 `Revoke this inbox URL?`）。`inbox`=收件箱 沿用 §3.4 既有定版（`drift inbox`=漂移收件箱，`GLOSSARY:1370`）；`URL` 在此取**地址**（见下条），不取「链接」（同屏还有 `Copy URL`=复制地址，取「链接」会与「复制」错配）。
- **`URL`（标签位）=地址，`Copy URL`=复制地址**（`:84` 的复制 label 值、`:167` 的按钮文本）。**与 §6.6「URL 不翻」不冲突**：§6.6 说的是 `https://…` 这类**值**；这里是**界面标签**，中文界面里叫「地址」才读得通。同一句里 `URL` 既作标签又出现于键中（`Paste the URL into your vendor's webhook configuration.`=把该地址粘贴到厂商的 webhook 配置中），按「标签取地址、值原样」分工。
- **`vendor`=厂商**（`:97` 的 `Vendor template`=厂商模板、`:82` 的 `Paste the URL into your vendor's webhook configuration.`=把该地址粘贴到厂商的 webhook 配置中、`:101`、`:117`、`:126`、`:193`）。沿用 §3.2 既有定版（`Vendor state`=厂商状态）与 B7c-1 的 `Search by name, vendor, or capability`=按名称、厂商或能力搜索，本批不另立；与 `connector`=连接器（§2）同屏时，`vendor` 指**上游安全产品的供应商**，`connector` 指**AiSOC 侧的接入实例**，两者不互换。
- **`template`=模板**（`:97` 的 `Vendor template`、`:107` 的表头 `Template`、`:115` 的轮换 title `… with the same template/label/HMAC …`）。指 `inbox_templates` 里**按厂商预设的接收格式**（webhook／CEF／HEC／邮件）；不取「样板」「范本」（工业与文档语境），也不与 §3.8 的 `playbook`=剧本 混。
- **`on`／`off`=开／关**（`:113`、`:114` 的 HMAC 列两态）。极短单元（表格列宽只有几字符），取单字「开／关」；不取「启用／禁用」（与 `Enabled`=已启用／`Disabled`=已停用 的按钮与状态语境撞车，且在表里显得冗长）。
- **`capture`=采集**（`:125` 的 `Universal capture (push)`=通用采集（推送））。与 §3.1 的 `ingestion`=接入 分工：`capture` 指**推送式入口这条通道**（与轮询式连接器成对），`ingestion` 指**数据进入管道这件事**（`Events ingested`=已接入事件）；两者同屏但不同面，按 §4.1 不互换。「通用」对应 `universal`——一条入口收所有能 POST JSON／发邮件／说 CEF-HEC 的厂商。
- **`dropped`=丢弃**（`ConnectorInstanceList.tsx:307` 的 `{count} dropped`=丢弃 {count} 个、`:293`／`:294` 的 tooltip、`ConnectorsView.tsx:306` 的 `Events Dropped`=已丢弃事件、`:310` 的 `Filtered out by pre-ingest pipeline rules`=被接入前的管道规则过滤）。指**被接入前过滤规则判定、不再进入管道的事件**；与 `filtered out`=被过滤 是同一件事的两个说法，中文统一取「丢弃」（统计卡、徽标、tooltip 同值），不取「删除」（那是用户对连接器／令牌的删除动作）。
- **`schema` 保留原文**（`ConnectorsView.tsx:294` 的 `Schema Drift (24h)`=schema 漂移（24 小时）、`ConnectorInstanceList.tsx:279` 的 `Schema drift`／`Schema changed`=schema 漂移／schema 已变更、`ConnectorsView.tsx:300` 的 `Most recent drift: {when}`=最近一次漂移：{when}）。**同词不同译面须点名**：§3.8a 的 `SchemaForm` 语境把 `schema` 译作「结构」（`Extra params present that the schema does not model:`=存在结构未建模的额外参数：）；本条保留原文，是因为这些标签同屏出现的还有字段名与 `schema` 徽标，取「结构漂移」会与「结构模型」混淆，而 `schema` 在安全运营语境里已被广泛直接使用。两处按 §4.1 各自独立，不回改 §3.8a。
- **`Fresh`／`Late`／`Stalled`=新鲜／滞后／停滞（新鲜度三态，与 P-05 五态是两个维度）**（`ConnectorInstanceList.tsx:117`、`:118`、`:119` 的 `FRESHNESS_BADGE_LABELS.green/yellow/red`，经 `t2(FRESHNESS_BADGE_LABELS[freshness.status])` 渲染）。**这不是 P-05 那五态的另一套写法**：P-05 的 `Healthy`／`Degraded`／`Failed`／`Never synced`／`Disabled` 衡量**连接器整体健康**（服务端健康汇总，仪表盘 `ConnectorFleetPanel` 同屏）；本三态衡量**新鲜度 SLO**——服务端按类目轮询节奏（如 EDR 5m、SIEM 15m）判定 `last_event_at` 是否落后。同一张卡片上「健康态徽标」与「新鲜度徽标」并排出现，中文必须各用各的词，禁止互相借用；`unknown` 态刻意不渲染徽标（`FRESHNESS_BADGE_STYLES` 无该行），因此它不是第四态。
- **相对时间串本批不立键（遗留）**：`InboxTokensPanel.tsx` 的 `formatRelative()`（`:72`-`:85`）与 `ConnectorInstanceList.tsx` 的 `formatLastSync()`（`:67`-`:77`）里 `${h}h ${m}m`、`${n}m ago`、`${n}d ago` 一类**格式化模板**仍为硬编码英文；本批只把其中的两个固定词 `never`=从未（`:68`／`:24`）与 `just now`=刚刚（`:72`／`:25`）立键，相对时间本身按 §1.2.3 的独立工程项（`Intl.RelativeTimeFormat`）处理，本批不动、也不假装已汉化。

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
