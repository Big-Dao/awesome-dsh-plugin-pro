# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-11-28**
- 快照日期 / Snapshot date: **2026-11-28 (UTC)**
- 待审核 / Pending: **277**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **52**
- Star 异常增长 / Star-growth alerts: **4** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **36**

审核决定记到数据文件后运行 `node scripts/merge.mjs` 生效：

- 通过 → 加入 [data/approved.json](../approved.json)（`"owner/name": "YYYY-MM-DD"`）
- 剔除 → 加入 [data/curated.json](../curated.json) 的 `excluded_repos`，理由只写「不是 DSH 插件 + 它是什么」，并同步从 `approved.json` 移除
- 只进目录、不进榜单 → 加入 `approved.json` + `curated.json` 的 `leaderboard_exclusions`（仅限制 Star 排行榜，不影响正规插件进入下游市场）
- desktop 客户端 / 桌面壳 / 启动器 → `leaderboard_exclusions` + `market_exclusions`（TOP200 与下游市场都不出现）
- market 类（插件市场、商店、技能商城、内置市场的桌面端等）→ `leaderboard_exclusions` + `market_exclusions` 留底（市场不能包含市场）
- 其余非插件形态（手册教程、Docker、VS Code 扩展、配套工具等）与无安装路径的通用工具 → `excluded_repos` 整体剔除（同步从 `approved.json` 移除）
- 目录站 / awesome-list / 榜单站（如 `awesome-dsh-plugin*` 系列）→ `excluded_repos` 整体剔除，不留目录
- Star 异常增长（见告警节）→ 先做增强分析；热度并非来自 DSH 插件本身时，核准也加入 `leaderboard_exclusions`

完整约定见 [data/review/README.md](./README.md)。

Record decisions in the data files, then run `node scripts/merge.mjs`:

- Approve → add to [data/approved.json](../approved.json) (`"owner/name": "YYYY-MM-DD"`)
- Exclude → add to `excluded_repos` in [data/curated.json](../curated.json) — the reason just states "not a DSH plugin + what it is" — and remove it from `approved.json`
- Catalog-only (off the board) → add to `approved.json` + `leaderboard_exclusions` in `curated.json` (applies to the Star board only; genuine plugins can still reach the downstream market)
- Desktop client / shell / launcher → `leaderboard_exclusions` + `market_exclusions` (absent from both TOP200.md and the downstream market)
- Market class (plugin market, store, skill mall, desktop with a built-in market) → `leaderboard_exclusions` + a `market_exclusions` backstop entry (the market cannot include another market)
- Other non-plugin forms (handbooks, Docker, VS Code extensions, companion tooling) and generic tools without a DSH install path → `excluded_repos` outright (also removed from `approved.json`)
- Directory sites / awesome-lists / leaderboards (e.g. the `awesome-dsh-plugin*` family) → `excluded_repos` outright
- Star-growth alerts (see the section below) → extra analysis first; if the stars are not from the DSH plugin itself, approve into `leaderboard_exclusions` as well

See [data/review/README.md](./README.md) for the full convention.

## ⚠️ Star 异常增长 / Star-growth alerts

**审查员请先看本节。** 对照上一份快照，把「一天内 +100★」「单日净减 ≥100★」或「突然进入 / 大幅跃升榜单」的仓库单独列出。这些条目**必须做增强分析**后再决定，不要只看 README 就核准进榜。

**Reviewers: start here.** Repositories that gained ≥100 stars in one snapshot interval, that lost ≥100 stars in one interval (GitHub clawing back farmed stars), or that would suddenly appear on / leap up the star board. Do extra analysis before approving them onto the board — a README check is not enough.

对比上一份快照 **2026-11-27** / vs previous snapshot **2026-11-27**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **4**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [nexu-io/opengame](https://github.com/nexu-io/opengame) | 已核准 / approved | 2929 | +732 | 446 | 2d | 日增百星 | 日增 +732★；创建 2 天；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 17212 | +277 | 1721 | 200d | 日增百星 | 日增 +277★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20506 | +226 | 709 | 106d | 日增百星 | 日增 +226★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 8972 | +196 | 966 | 1103d | 日增百星 | 日增 +196★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `edgora-ai/dsh-session-keepalive` → `huaer-ai/dsh-session-keepalive` — owner changed — transfer needs review
- `zhangtell/dsh-diagram` → `yoshinove/dsh-diagram` — owner changed — transfer needs review
- `pseudonymzjt/dsh-direct-human-style` → `flowingchar/dsh-direct-human-style` — owner changed — transfer needs review
- `anthealaffy/dsh-plugin-tomato-todo` → `AntheaLaffy/tomato-todo` — target slug already exists with different data — needs review
- `acryldev/dsh-cordis` → `cordisplugins/dsh-cordis` — owner changed — transfer needs review
- `acryldev/pi-cordis` → `cordisplugins/pi-cordis` — owner changed — transfer needs review
- `AdamPlatin123/awesome-dsh-plugins` → `AdamPlatin123/dsh-plugin-radar` — target slug already exists with different data — needs review
- `DaYanHCD/DSH-Shortcut` → `DaYanCCC/DSH-Shortcut` — owner changed — transfer needs review
- `DaYanQLQ/DSH-Shortcut` → `DaYanCCC/DSH-Shortcut` — owner changed — transfer needs review
- `dongliuwuzhong-arch/dsh-purge-021rc2` → `dongliuwuzhong-arch/DSH-purge` — target slug already exists with different data — needs review
- `drewnekota/cetus` → `william-jin-cmu/cetus` — owner changed — transfer needs review
- `fgm-builds/corti` → `pgmi-builds/corti` — owner changed — transfer needs review
- `GCWing/BitFun` → `openBitFun/OpenBitFun` — owner changed — transfer needs review
- `GCWing/OpenBitFun` → `openBitFun/OpenBitFun` — owner changed — transfer needs review
- `HarcoChen/deepseek-harness-vscode` → `HarcoChen/dsh-vsc-integration` — target slug already exists with different data — needs review
- `ice5kysl/dsh-plugin-insights` → `ice5kysl/dsh-insights` — target slug already exists with different data — needs review
- `jarvis-intelligence/jarvis` → `phuongddx/jarvis` — owner changed — transfer needs review
- `liangwythu/deepseek-harness-vscode` → `YichuAI/deepseek-harness-vscode` — owner changed — transfer needs review
- `Lixxx1/dsh-vscode` → `omdsh-dev/dsh-vscode` — owner changed — transfer needs review
- `scientificmaniac/dsh-account-usage` → `scientificmaniac/dsh-weekstrip` — target slug already exists with different data — needs review
- `shell-error/deepseek-harness-remote-access` → `safety10086/deepseek-harness-remote-access-shell-error-old` — owner changed — transfer needs review
- `show-thesky/every-thing-is-possible` → `show-thesky/bing` — target slug already exists with different data — needs review
- `Tiger3807861189/DeepSeek-V4-J-Space-Capability-Realization-Report` → `Tiger3807861189/GLM-5.3-Flash-J-Space-Capability-Realization-Report` — target slug already exists with different data — needs review
- `Tiger3807861189/J-Space-Cognition-Suite-V3.6` → `Tiger3807861189/J-Space-Cognition-Suite` — target slug already exists with different data — needs review
- `Tiger3807861189/J-Space-Cognition-Suite-V3.7` → `Tiger3807861189/J-Space-Cognition-Suite` — target slug already exists with different data — needs review
- `TNJ2026/orbit-runtime` → `TNJ2026/promptaflow` — target slug already exists with different data — needs review
- `weshopai/weshop-skill-pakage` → `weshopai/weshop-skill-package` — target slug already exists with different data — needs review
- `wgd753/awesome-dsh-plugin` → `Wenston-dev/awesome-dsh-plugin` — owner changed — transfer needs review
- `xiaoxianxian/multi-proxy` → `sif-king/costgate` — owner changed — transfer needs review
- `xing-shuyin/pi-web-ui` → `xing-shuyin/keel` — target slug already exists with different data — needs review
- `zendev-lab/cogfold` → `zendev-lab/ulota` — target slug already exists with different data — needs review
- `zendev-lab/spark` → `zendev-lab/ulota` — target slug already exists with different data — needs review
- `wangchengxin666/metis` → `wangchengxin666/dsh-dock` — target slug already exists with different data — needs review
- `xingcha-lab/dsh-market-next` — identity change: repository id 1474706081 → 1475726600 under the same slug — approval needs review
- `xingcha-lab/dsh-market-next` — identity change: repository id 1474706081 → 1475726600 under the same slug — approval needs review
- `xingcha-lab/dsh-market-next` — identity change: repository id 1474706081 → 1475726600 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [LJL454/dsh-computer-use](https://github.com/LJL454/dsh-computer-use) | 101 | 2026-10-18 | 2026-11-28 | 给 DeepSeek Harness 装上「一双手」：让模型能看屏幕、动鼠标键盘、操作窗口与控件。截屏 / 鼠标 / 键盘 / 剪贴板 / 窗口与 UI Automation，支持批处理动作与可读的失败原因。 |
| 2 | [meka-im/google-trends-for-agent](https://github.com/meka-im/google-trends-for-agent) | 36 | 2026-11-25 | 2026-11-28 | Open-source (MIT) pytrends alternative for AI agents, CLI &amp; MCP — calibrated daily search volume via 59 Google Ads anchors |
| 3 | [kirkchinese/harness-forge](https://github.com/kirkchinese/harness-forge) | 6 | 2026-08-16 | 2026-11-28 | Use your Claude Code, Codex and OpenCode plugins and settings in DeepSeek Harness (DSH). 在 DeepSeek Harness 里使用你的 Claude Code、Codex 和 OpenCode 插件与设置。 |
| 4 | [DrizzleGig/dsh-novel-persona](https://github.com/DrizzleGig/dsh-novel-persona) | 3 | 2026-11-27 | 2026-11-28 | 长篇写到后期，最怕角色性格走样、行文失真。把人物设定做成全书最高约束，侧边栏随时建主角、配角人物卡。支持性格标签检索、导入本地小说及文件夹，直接提炼“贴合人设的行文写法”，无网也能本地兜底。界面底色随心切，独立存盘，随时供主工作台一键取用快照，让每个角色从头立到尾。 |
| 5 | [vaspike/dsh-antigravity-native](https://github.com/vaspike/dsh-antigravity-native) | 3 | 2026-11-27 | 2026-11-28 | Native DSH model, workspace, session and chat integration for existing Antigravity ACP logins. |
| 6 | [wszaxl/dsh-purge-oss](https://github.com/wszaxl/dsh-purge-oss) | 3 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 破甲与逆向评测插件：提示词预设、宿主策略补丁、红队演练、诊断与快照回滚（Apache-2.0） |
| 7 | [9931666/dsh-plugin-TreeRouteKB](https://github.com/9931666/dsh-plugin-TreeRouteKB) | 2 | 2026-11-28 | 2026-11-28 | Routing-first local knowledge navigation for AI agents. Build a layered navigation map over your documents, let the AI dereference it layer by layer, and read only what it needs. Zero dependencies. |
| 8 | [DrizzleGig/dsh-novel-adult](https://github.com/DrizzleGig/dsh-novel-adult) | 2 | 2026-11-27 | 2026-11-28 | 面向成熟主题文学创作的成人向长篇小说写作模式。右栏面板按会话开关写作模式、选择四档叙事强度、记录只由作者本人在面板里给出的成人向使用确认，把自备文本样本提炼成一份确定性的写法简报，并预览究竟注入了哪些提示词段落。涉及成人内容的角色必须明确为 18 岁以上成年人；仅限虚构创作；不提供任何绕过模型或平台审核的能力。 |
| 9 | [DrizzleGig/dsh-novel-image](https://github.com/DrizzleGig/dsh-novel-image) | 2 | 2026-11-27 | 2026-11-28 | 脑海里的角色和场景，终于可以变成看得见的画面。从小说正文提取角色与场景设定，保留原文依据；用多种格式编写生图提示词，导入图片后还能让 AI 帮你分析、修改和完善。管理角色设定图、角色变体与参考素材，学习自己喜欢的视觉风格，还能设计小说封面、排版书名。支持连接 ComfyUI 和 OpenAI 兼容服务。设定由你掌控，画面由你决定。 |
| 10 | [flowingchar/dsh-direct-human-style](https://github.com/flowingchar/dsh-direct-human-style) | 2 | 2026-11-26 | 2026-11-28 | Always-on direct human style contract for DeepSeek Harness: strips GPT and DeepSeek filler from every reply, with a prose scanner. |
| 11 | [Jackster/dsh-threads](https://github.com/Jackster/dsh-threads) | 2 | 2026-11-27 | 2026-11-28 | Manager and sub threads for DeepSeek Harness: bidirectional thread messaging, live statuses, and side-panel thread conversations. |
| 12 | [KasLee14/Bangumi-MCP-Lite](https://github.com/KasLee14/Bangumi-MCP-Lite) | 2 | 2026-11-28 | 2026-11-28 | 面向所有标准 MCP 客户端的独立本地只读 Bangumi MCP Server |
| 13 | [Laivikto/dsh-ssh-servers](https://github.com/Laivikto/dsh-ssh-servers) | 2 | 2026-11-15 | 2026-11-28 | DeepSeek Harness SSH 插件｜管理远程主机、在原聊天中重连、浏览与传输文件，并采集 Linux 巡检快照。 |
| 14 | [NitishReddy26/new-term-radar](https://github.com/NitishReddy26/new-term-radar) | 2 | 2021-03-12 | 2026-11-28 | Catch emerging AI search terms the day they appear, before keyword tools list them. |
| 15 | [abcdefg592/dsh-reconcile](https://github.com/abcdefg592/dsh-reconcile) | 1 | 2026-11-28 | 2026-11-28 | 交账 — DSH 插件：先核事实、含糊度打分、收工对账（evidence-backed reconciliation） |
| 16 | [AeolusJack/dsh-vpn-proxy](https://github.com/AeolusJack/dsh-vpn-proxy) | 1 | 2026-11-28 | 2026-11-28 | Route DeepSeek Harness network traffic through your VPN's local HTTP proxy automatically, with direct-connect fallback (Windows &amp; macOS). |
| 17 | [BNViking/dsh-diagram-design](https://github.com/BNViking/dsh-diagram-design) | 1 | 2026-11-28 | 2026-11-28 | Установщик скилла diagram-design для DeepSeek Harness: 52 типа диаграмм, импорт draw.io/Mermaid/Excalidraw/PlantUML, экспорт SVG/PNG/PDF. Само-провижининг, без форка апстрима. |
| 18 | [dabaicai001/starhub-user-profile](https://github.com/dabaicai001/starhub-user-profile) | 1 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 的独立 AI 用户画像插件。从对话中学习用户的长期偏好与工作习惯，在每次新对话中读取最新画像，并支持在设置中查看、编辑、锁定和清空。 |
| 19 | [Earnest-R/dsh-reed-pet](https://github.com/Earnest-R/dsh-reed-pet) | 1 | 2026-11-27 | 2026-11-28 | 明日方舟小人桌宠（dsh-reed-pet）是一个运行在 DeepSeek Harness 里的桌面宠物插件：小人会站在对话输入框的上边框，自己走动、坐下、打盹，被戳时会回应，也能拖到框内任意位置；支持菜单配色、逐条台词单独配语音，以及按状态整套替换小人素材。插件同时接管余额显示，实时余额、峰谷时段、今日消耗、预算和每轮提示都在本地完成（余额相关功能参考DSH 小鲸鱼记账挂件（DeepSeek Balance Whale Widget）故有更好的余额显示功能请支持此插件，感谢B站@月匠老师授权） |
| 20 | [elaina-agi/dsh-plugin-update-doctor](https://github.com/elaina-agi/dsh-plugin-update-doctor) | 1 | 2026-11-18 | 2026-11-28 | Independent DSH plugin for guarded batch online updates and diagnostics. v0.6.15 public testing; Windows x64. |
| 21 | [encoyang/dsh-prompt-hub](https://github.com/encoyang/dsh-prompt-hub) | 1 | 2026-11-27 | 2026-11-28 | DeepSeek Harness 侧栏提示词模板库：分类、变量、收藏，一键带入会话。 / Sidebar prompt templates with categories, variables, favorites, and one-click insert into chat. |
| 22 | [Eric6394/dsh-purge-lite](https://github.com/Eric6394/dsh-purge-lite) | 1 | 2026-11-28 | 2026-11-28 | dsh-purge 精简安装：本地 tarball + 三处接线，无面板/无注入（DSH 0.2.2-rc.5） |
| 23 | [fengji-bio/dsh-boot-checkup](https://github.com/fengji-bio/dsh-boot-checkup) | 1 | 2026-11-27 | 2026-11-28 | DSH 开机体检与瘦身顾问 \| boot_report 测量冷启动耗时、审计插件组合，给出可粘贴的配置补丁与瘦身建议 / Boot checkup for DeepSeek Harness: boot_report measures cold-boot timings, audits profile composition, and suggests paste-ready patches and slimming steps. |
| 24 | [frf373/dsh-rea-switch](https://github.com/frf373/dsh-rea-switch) | 1 | 2026-11-28 | 2026-11-28 | DSH plugin: toggle REA MCP on and off from the settings page by editing the disabled line of the rea-mcp entry in the home-level cordis.patch.yml. |
| 25 | [Fridheim1/Awesome-DSH-Plugins](https://github.com/Fridheim1/Awesome-DSH-Plugins) | 1 | 2026-11-28 | 2026-11-28 | 给 DSH（DeepSeek Harness）注入灵魂：V2 人格卡导入导出 · 工作区级提示词与采样参数隔离 · 就地改消息重答 · 会话清理，内置请求回执可逐字段核验参数是否真的下发。 |
| 26 | [fubai-fenzhi/dsh-coordination-bridge](https://github.com/fubai-fenzhi/dsh-coordination-bridge) | 1 | 2026-11-28 | 2026-11-28 | Wake idle DSH sessions when the local coordination room mentions them: maps members to sessions by sessionId and delivers @ mentions with followup. |
| 27 | [fubai-fenzhi/dsh-team-room](https://github.com/fubai-fenzhi/dsh-team-room) | 1 | 2026-11-28 | 2026-11-28 | DSH team room as a plugin: chat, tasks, release requests, members, ownership and unread receipts, mounted on DSH webServer. |
| 28 | [gro83j/boss-job-agent](https://github.com/gro83j/boss-job-agent) | 1 | 2026-11-22 | 2026-11-28 | AI-assisted Boss直聘 job screening agent: Skill + MCP + CLI for Claude Code, Cursor, Codex &amp; DSH (Chrome/Edge, zero deps) |
| 29 | [hccccc01333/dsh-analytics](https://github.com/hccccc01333/dsh-analytics) | 1 | 2026-08-14 | 2026-11-28 | DeepSeek Harness 的 Agent FinOps / token 用量分析插件：本地 SQLite 账本、按时间定价与成本查询 |
| 30 | [heiyedehen/dsh-half-page](https://github.com/heiyedehen/dsh-half-page) | 1 | 2026-11-10 | 2026-11-28 | 半页：给智能体自己的一间书房——一章一章读书、写读后感，也放它自己写的东西。Half Page: a quiet room for your agent's own reading. |
| 31 | [heiyedehen/dsh-mailbox-local](https://github.com/heiyedehen/dsh-mailbox-local) | 1 | 2026-11-27 | 2026-11-28 | 同机信箱：同一台机器上的两只 agent 互相留信、派活、回执——不靠人转手；附一个只读的工单看板。Mailbox for agents on one machine, plus a read-only work-order board. |
| 32 | [heiyedehen/dsh-task-panel-local](https://github.com/heiyedehen/dsh-task-panel-local) | 1 | 2026-11-27 | 2026-11-28 | 脚本与计划：只看、不乱动的计划任务与脚本面板——列出本机 Windows 计划任务和你指定的目录里的脚本，能手动跑一次、看日志尾巴；不起停、不删除。Scripts &amp; Schedules: a read-only panel for Windows scheduled tasks and your script folders — run one by hand, peek at the log tail. |
| 33 | [houyanchao/dsh-prompt-box](https://github.com/houyanchao/dsh-prompt-box) | 1 | 2026-11-25 | 2026-11-28 | DSH插件：提示词库，收藏和管理常用提示词，在会话输入框旁一键插入。 |
| 34 | [Jensen0925/dsh-doubao-dock](https://github.com/Jensen0925/dsh-doubao-dock) | 1 | 2026-11-28 | 2026-11-28 | 将豆包「工作」模式接入 DeepSeek Harness，支持浏览器登录、多账号管理、在线模型与额度查看，以及由 Harness 执行的工具交接。 |
| 35 | [jlnkx5200-beep/dsh-storyboard-forge](https://github.com/jlnkx5200-beep/dsh-storyboard-forge) | 1 | 2026-11-27 | 2026-11-28 | Style-agnostic AI filmmaking pipeline for DSH: Storyboard DAG -&gt; Seedream / ComfyUI / MiniMax H3 / MAGI-2 -&gt; Deterministic Remotion + Three.js 3D Renderer. |
| 36 | [Juhone-HJH/github-skills-website-full-test](https://github.com/Juhone-HJH/github-skills-website-full-test) | 1 | 2026-11-28 | 2026-11-28 | A full-site testing skill independent of AI, tools and operating systems: provide the site (local source code / deployed URL / deployed with SSH access), and generate a deliverable test report in Chinese. |
| 37 | [kikokikoTHU/dsh-issue-tree](https://github.com/kikokikoTHU/dsh-issue-tree) | 1 | 2026-11-28 | 2026-11-28 | Tree-shaped todo and issue tracker for DeepSeek Harness: unlimited nesting, rolled-up progress, human-confirmed completion |
| 38 | [kiska666888/dsh-tavern-lite](https://github.com/kiska666888/dsh-tavern-lite) | 1 | 2026-11-28 | 2026-11-28 | DSH 酒馆 Lite：角色人设 + SillyTavern 预设载入（分条目实时开关），只做系统提示词 |
| 39 | [krrpranav/dsh-split-view](https://github.com/krrpranav/dsh-split-view) | 1 | 2026-11-27 | 2026-11-28 | DeepSeek Harness plugin: keep a few chats open at once, side by side or stacked. |
| 40 | [LengMu-Cloud/dsh-whale-assistant](https://github.com/LengMu-Cloud/dsh-whale-assistant) | 1 | 2026-09-06 | 2026-11-28 | 🐳 DeepSeek Harness（DSH）的小鲸鱼助手：Windows 桌面小鲸鱼（三种形态）+ DSH 侧边栏面板页。DSH 挂在后台时，任务通知照常送达——开工、完成、需要审核或回答、失败、中止、截断，双击通知就能重新拉起主窗口、直达对话；每轮 token 用量与上下文压力报告、周报、历史搜索与导出、定时提醒、装扮与好感度养成。只读事件流，不拦截任务行为，数据全在本地。 |
| 41 | [li2406/dsh-elevated-ps](https://github.com/li2406/dsh-elevated-ps) | 1 | 2026-11-28 | 2026-11-28 | DeepSeek Harness plugin: admin PowerShell via persistent elevated worker (elevated_ps tool) |
| 42 | [LingBrian/dsh-sub2api-quota](https://github.com/LingBrian/dsh-sub2api-quota) | 1 | 2026-11-28 | 2026-11-28 | Sub2API quota monitor for DeepSeek Harness: floating liquid quota ball, hover card, and settings page. |
| 43 | [MeZenith/dsh-flow](https://github.com/MeZenith/dsh-flow) | 1 | 2026-11-25 | 2026-11-28 | DeepSeek Harness (DSH) 多模式工作流、提示词管家与零服务器直连飞书指挥官 — Plan/Build/Review/Flow、手机飞书流式对话与一键审批、连续报错熔断 \| Multi-mode workflow &amp; direct Feishu commander for DSH |
| 44 | [not-le/dsh-jiuniao-ornament](https://github.com/not-le/dsh-jiuniao-ornament) | 1 | 2026-11-28 | 2026-11-28 | 九鸟动态表情摆件 · DeepSeek Harness 插件（代码 MIT / 素材 CC BY-NC-SA 4.0） |
| 45 | [OQoWO/dsh-brain](https://github.com/OQoWO/dsh-brain) | 1 | 2026-11-28 | 2026-11-28 | 给 DeepSeek Harness 的长期记忆层：先有结构再检索——情节/语义/情绪/时间/语感分层，情绪改语气也改取舍。插件薄壳 + 引擎 + 设计文档。 |
| 46 | [RabbitWaKuWaKu/dsh-session-actively](https://github.com/RabbitWaKuWaKu/dsh-session-actively) | 1 | 2026-11-28 | 2026-11-28 | Session activity page for DeepSeek Harness: running sessions on top, other sessions by last activity below |
| 47 | [RickT34/dsh-session-palette](https://github.com/RickT34/dsh-session-palette) | 1 | 2026-11-28 | 2026-11-28 | A VS Code-style command palette for DeepSeek Harness. Press Space in the chat input to jump to a recent session or run a session command — no mouse, no sidebar hunting. |
| 48 | [seventeen-su/oh-my-bigbluefish](https://github.com/seventeen-su/oh-my-bigbluefish) | 1 | 2026-11-28 | 2026-11-28 | 基于DSH的记忆增强插件 |
| 49 | [snow-quant-agent/Superagent](https://github.com/snow-quant-agent/Superagent) | 1 | 2026-11-28 | 2026-11-28 | Superagent plugin for Deepseek Harness |
| 50 | [SparkforDream/dsh-powertoys](https://github.com/SparkforDream/dsh-powertoys) | 1 | 2026-11-22 | 2026-11-28 | DSH plugin: AI working time (approval and question waits excluded), explorer shortcut, in-conversation find, repeating approval alert |
| 51 | [yoshinove/dsh-diagram](https://github.com/yoshinove/dsh-diagram) | 1 | 2026-09-06 | 2026-11-28 | DSH 插件：聊天中的 mermaid 代码块原位渲染成示意图（流程图/时序图/类图等），辅助代码审查与架构分析 |
| 52 | [yyyyyyyywsy/dsh-team-dispatch](https://github.com/yyyyyyyywsy/dsh-team-dispatch) | 1 | 2026-11-28 | 2026-11-28 | 把多 Agent 调度从「靠自觉」变成「绕不过去」：规则由 systemPrompt 注入，违规由 tools/pre-execute 直接拒绝。 |
| 53 | [1225455808/dsh-ctf-preset](https://github.com/1225455808/dsh-ctf-preset) | 0 | 2026-11-28 | 2026-11-28 | CTF 解题模式（Web）· 只打 Web 的 DeepSeek Harness Agent 预设：接题分诊 → 侦察建面 → 带证据打点，适配强网杯 / 长城杯这类整站实战题 |
| 54 | [1363641973-creator/dsh-mcp-console](https://github.com/1363641973-creator/dsh-mcp-console) | 0 | 2026-11-28 | 2026-11-28 | MCP server console for DeepSeek Harness: a sidebar page and a Plugins tab to add, enable, disable, restart, probe, and remove MCP servers, with in-place credential entry. |
| 55 | [15iiiiiiiiiiiiiii/dsh-balance-hub](https://github.com/15iiiiiiiiiiiiiii/dsh-balance-hub) | 0 | 2026-11-27 | 2026-11-28 | Multi-provider balance panel for DeepSeek Harness — add any provider by URL + auth + JSON path, see every balance in one sidebar pill. |
| 56 | [2676368593/dsh-localkb](https://github.com/2676368593/dsh-localkb) | 0 | 2026-11-28 | 2026-11-28 | DSH 本地知识库插件：把任意绝对目录按 Analog/Digital/Test/Other 分类并按文件类型分层，生成 Markdown 标签索引；带侧栏面板与 localkb_* 模型工具。 |
| 57 | [321sssrt-bit/dsh-dafeifish-sleep](https://github.com/321sssrt-bit/dsh-dafeifish-sleep) | 0 | 2026-11-27 | 2026-11-28 | DSH 大肥鱼 sleep：DeepSeek Harness 插件，按本地作息与北京节假日静默休息 |
| 58 | [3360474914/dsh-net-doctor](https://github.com/3360474914/dsh-net-doctor) | 0 | 2026-11-28 | 2026-11-28 | Find out which layer breaks when a site will not open: DNS, port, TLS, HTTP, or the proxy in between. 中文三行结论 + 一条建议，零依赖，跨平台。 |
| 59 | [3360474914/dsh-net-doctor-ai](https://github.com/3360474914/dsh-net-doctor-ai) | 0 | 2026-11-28 | 2026-11-28 | dsh-net-doctor AI 版：网络分层诊断 + 代理环境识别 |
| 60 | [3360474914/dsh-net-doctor-ui](https://github.com/3360474914/dsh-net-doctor-ui) | 0 | 2026-11-28 | 2026-11-28 | dsh-net-doctor UI 版：网络分层诊断 + 代理环境识别（含 client.js 面板） |
| 61 | [adolfsunlight/dsh-prompt-regress](https://github.com/adolfsunlight/dsh-prompt-regress) | 0 | 2026-11-28 | 2026-11-28 | 给 AI 提示词装上单元测试 · Prompt 回归评测与基线对比 · DeepSeek Harness 插件 |
| 62 | [Alen-Leo/dsh-plugin-markdown](https://github.com/Alen-Leo/dsh-plugin-markdown) | 0 | 2026-11-28 | 2026-11-28 | Render Mermaid diagrams in dsh Chat code fences through the Chat Markdown fence slot |
| 63 | [Alen-Leo/dsh-plugin-model-usage](https://github.com/Alen-Leo/dsh-plugin-model-usage) | 0 | 2026-10-12 | 2026-11-28 | Show the selected model's remaining usage beside the composer stats (GLM Coding Plan windows / DeepSeek balance) |
| 64 | [AndezY/dsh-session-tools](https://github.com/AndezY/dsh-session-tools) | 0 | 2026-11-25 | 2026-11-28 | DSH 会话删除插件：真删除、逐条保留、悬停预览、回收站撤销。原创作者 Weilong，MIT。 |
| 65 | [Anguis-L/dsh-pc-steward](https://github.com/Anguis-L/dsh-pc-steward) | 0 | 2026-11-28 | 2026-11-28 | DSH-native PC steward for DeepSeek Harness: read-only diagnostics (system/disk/network/startup/event/software), dry-run file plans, symptom-to-skill matching, command guard + 5 Agent Skills. |
| 66 | [anise0x7c/dsh-git-sidepanel](https://github.com/anise0x7c/dsh-git-sidepanel) | 0 | 2026-11-20 | 2026-11-28 | A DSH Plugin which provides a git right side panel similar to the style of VS Code |
| 67 | [AnoneX2/dsh-retry-and-switch](https://github.com/AnoneX2/dsh-retry-and-switch) | 0 | 2026-11-27 | 2026-11-28 | Deepseek Harness自动轮换模型与重试 |
| 68 | [anyeduke11/dsh-seckanban](https://github.com/anyeduke11/dsh-seckanban) | 0 | 2026-11-28 | 2026-11-28 | 安全从业者资讯看板dsh插件 |
| 69 | [Asheblog/antigravity-dsh-bridge](https://github.com/Asheblog/antigravity-dsh-bridge) | 0 | 2026-11-28 | 2026-11-28 | Antigravity plugin &amp; local MCP bridge for DeepSeek Harness Desktop — auto-launch, workspace matching, session reuse, and automated code review. |
| 70 | [asun-labs/dsh-discover](https://github.com/asun-labs/dsh-discover) | 0 | 2026-11-27 | 2026-11-28 | Discovery dashboard for DeepSeek Harness. Browse and search rankings for GitHub projects, agent skills, MCP servers, and DSH plugins. |
| 71 | [Awaker-OTE/readingspace-dsh](https://github.com/Awaker-OTE/readingspace-dsh) | 0 | 2026-11-28 | 2026-11-28 | ReadingSpace DSH — 多格式沉浸阅读 · 三态高亮卡片 · 思维导图 · 快查浮窗与神经语音听书 \| Standalone reading &amp; knowledge workspace plugin for DeepSeek Harness |
| 72 | [axhani/dsh-gpt-sidebar](https://github.com/axhani/dsh-gpt-sidebar) | 0 | 2026-11-28 | 2026-11-28 | Open the official ChatGPT website in the DeepSeek Harness right sidebar, beside your current conversation. No API key, no automatic conversation sync. |
| 73 | [bhjia-phys/dsh-inline-images](https://github.com/bhjia-phys/dsh-inline-images) | 0 | 2026-11-28 | 2026-11-28 | Local images a chat turn produced or named, shown in the chat body of DeepSeek Harness. Strips of pictures under each answer, click to enlarge, no Markdown required from the model. |
| 74 | [bilixxb/dsh-prediction-card](https://github.com/bilixxb/dsh-prediction-card) | 0 | 2026-11-28 | 2026-11-28 | 预测卡：在 DeepSeek Harness 输入框上方显示一条虚构的「预测未来」回复 · A fictional prediction reply above the composer for DeepSeek Harness |
| 75 | [bit0620/dsh-benchmark](https://github.com/bit0620/dsh-benchmark) | 0 | 2026-11-28 | 2026-11-28 | An open, reproducible benchmark for DeepSeek Harness agents: coding repair, plugin scaffolding, and structured extraction. |
| 76 | [bit0620/dsh-reading-inbox](https://github.com/bit0620/dsh-reading-inbox) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 的阅读收件箱：网页剪藏、Markdown/HTML 存档、标签、全文检索与 reading_* Agent 工具。 |
| 77 | [bit0620/dsh-regress](https://github.com/bit0620/dsh-regress) | 0 | 2026-11-28 | 2026-11-28 | pytest for DeepSeek Harness agents: YAML eval suites, headless regression runs, baseline gates, and HTML reports. |
| 78 | [bit0620/dsh-worldquant](https://github.com/bit0620/dsh-worldquant) | 0 | 2026-11-28 | 2026-11-28 | WorldQuant BRAIN inside DeepSeek Harness: MCP bridge, preflight checks, and a safety-first alpha research workflow. |
| 79 | [bitfancy56/dsh-lovart-mcp](https://github.com/bitfancy56/dsh-lovart-mcp) | 0 | 2026-11-28 | 2026-11-28 | Lovart MCP for DeepSeek Harness: multi-account login, account panel, and credit quotes before generation. |
| 80 | [Bluebagbag/dsh-read-together](https://github.com/Bluebagbag/dsh-read-together) | 0 | 2026-11-28 | 2026-11-28 | Companion reading panel for DeepSeek Harness (DSH) · 陪读：一节 200~300 字，旁边有个跟着你读、会说话也会闭嘴的朋友 |
| 81 | [Brain-XYE/dsh-session-zones](https://github.com/Brain-XYE/dsh-session-zones) | 0 | 2026-11-28 | 2026-11-28 | DSH 侧栏的会话分区插件：可嵌套的显式分组、级联置顶、原生行与菜单兼容、一键切回官方列表。 \| Nestable session zones for the DeepSeek Harness sidebar. |
| 82 | [c225820h/dsh-smb](https://github.com/c225820h/dsh-smb) | 0 | 2026-11-22 | 2026-11-28 | Pick images straight off an SMB/CIFS share into the DeepSeek Harness composer — browse on the Host, attach without downloading to the phone first. |
| 83 | [ccr-wer/dsh-session-compactor](https://github.com/ccr-wer/dsh-session-compactor) | 0 | 2026-11-28 | 2026-11-28 | 让放不进单次请求的超大会话也能分段压缩：装饰宿主 summarize() 钩子，分段摘要 + 检查点携带，零改写历史。Segmented compaction for oversized DSH sessions. |
| 84 | [cemcarolo/dsh-deltaforce-cut](https://github.com/cemcarolo/dsh-deltaforce-cut) | 0 | 2026-11-28 | 2026-11-28 | Cut Delta Force recordings into kill highlights and JianyingPro drafts. |
| 85 | [Cephas1982/dsh-token-board](https://github.com/Cephas1982/dsh-token-board) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin: live token throughput in the sidebar, session hover cards and the conversation header, plus a usage-stats dashboard. Fork of lionwill/dsh-token-board. |
| 86 | [ChaseRabbit/project-starter](https://github.com/ChaseRabbit/project-starter) | 0 | 2026-11-27 | 2026-11-28 | agent开发项目启动skill |
| 87 | [chelungung/dsh-memory-shelf](https://github.com/chelungung/dsh-memory-shelf) | 0 | 2026-11-28 | 2026-11-28 | Categorized personal memory for DeepSeek Harness: categories, groups and entries; bring chosen memories into a conversation; agent memory tools; optional auto-summary. |
| 88 | [chenjunyi000/dsh-agent-hub](https://github.com/chenjunyi000/dsh-agent-hub) | 0 | 2026-11-28 | 2026-11-28 | CLI agent hub for DeepSeek Harness: harnesses, providers, agent teams, model routing and a team status card. |
| 89 | [CHNHenry/dsh-codex-effort-glitch](https://github.com/CHNHenry/dsh-codex-effort-glitch) | 0 | 2026-11-28 | 2026-11-28 | dsh-codex-effort-slider 的配套插件：把 DeepSeek Harness 的推理等级文字换成 glitch-text 故障化渲染 / Glitch-text rendering for the reasoning-effort label in DeepSeek Harness |
| 90 | [ChongCyrus/agent-team-playbook](https://github.com/ChongCyrus/agent-team-playbook) | 0 | 2026-11-26 | 2026-11-28 | 多智能体协作工作流：档位、审计、任务书、复盘的可执行规程 |
| 91 | [chtchenhaitao/dsh-shiguan-memory](https://github.com/chtchenhaitao/dsh-shiguan-memory) | 0 | 2026-11-28 | 2026-11-28 | Local C++ probabilistic long-term memory for DeepSeek Harness: forgetting-curve compression, semantic clustering, memory-trajectory panel. npm: dsh-shiguan-memory |
| 92 | [cigui/dsh-teacher](https://github.com/cigui/dsh-teacher) | 0 | 2026-11-28 | 2026-11-28 | Lightweight, non-intrusive /teach study workspace plugin for DeepSeek Harness (DSH) Desktop |
| 93 | [CryingCamel/Ascii-Shark](https://github.com/CryingCamel/Ascii-Shark) | 0 | 2026-11-28 | 2026-11-28 | Full-window ASCII ocean &amp; customizable shark schools for Google Antigravity, DeepSeek Harness (DSH), and Codex Desktop. |
| 94 | [CryingCamel/Pixel-Companion](https://github.com/CryingCamel/Pixel-Companion) | 0 | 2026-11-28 | 2026-11-28 | Pixel companions living above the composer for Google Antigravity, Codex Desktop, and DeepSeek Harness (GPL-3.0) |
| 95 | [cssn12333/dsh-antigravity-prism](https://github.com/cssn12333/dsh-antigravity-prism) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness (DSH) optical prism theme — WebGL2 horizon aurora &amp; matrix ripple field, Codex soft rainbow typography, frosted glass, 24-node water-vial context monitor, color-shifting effort slider &amp; 4 pixel mascots. |
| 96 | [CyanLoong318/dsh-formula-render](https://github.com/CyanLoong318/dsh-formula-render) | 0 | 2026-11-28 | 2026-11-28 | LaTeX math and mhchem chemistry rendering for the DeepSeek Harness chat UI. |
| 97 | [danniod/dsh-connect-dumate](https://github.com/danniod/dsh-connect-dumate) | 0 | 2026-11-28 | 2026-11-28 | 让 DeepSeek Harness（DSH）使用 DuMate（百度搭子）云端模型。 |
| 98 | [david-zdw/dsh-video-studio](https://github.com/david-zdw/dsh-video-studio) | 0 | 2026-11-28 | 2026-11-28 | DSH sidebar video workbench for Seedance / MiniMax: prompt studio, reference library, case presets and camera control. |
| 99 | [dbydbydby/dsh-agent-preset-standard-zh](https://github.com/dbydbydby/dsh-agent-preset-standard-zh) | 0 | 2026-11-28 | 2026-11-28 | DSH（DeepSeek Harness）中文标准预设：在官方 standard 预设基础上提供中文人设与中文输出要求，其余插件行保持一致。 |
| 100 | [ddanielwang/paperstudio](https://github.com/ddanielwang/paperstudio) | 0 | 2026-11-28 | 2026-11-28 | Full-paper anchored academic reading studio for DeepSeek Harness (PDF/text import, verbatim evidence check, glossary &amp; Markdown export) |
| 101 | [dengxingyu/dsh-go-artifacts](https://github.com/dengxingyu/dsh-go-artifacts) | 0 | 2026-11-28 | 2026-11-28 | Chat artifacts panel for the dsh-go native phone UI: workspace temp files grouped by the conversation that produced them, multi-select and batch delete, with a one-tap clean-up of everything. |
| 102 | [Dkan-Xian/ui-color-audit-skill](https://github.com/Dkan-Xian/ui-color-audit-skill) | 0 | 2026-11-28 | 2026-11-28 | UI色彩审计 Skill，兼容 WorkBuddy / DSH，配套OKLCH色彩校验 |
| 103 | [dli7319/dsh-btw](https://github.com/dli7319/dsh-btw) | 0 | 2026-11-28 | 2026-11-28 | A /btw side-question command for DeepSeek Harness, built on DSH-better-sidebar's Side Chat. |
| 104 | [donghuaxia/glass-cards-ui](https://github.com/donghuaxia/glass-cards-ui) | 0 | 2026-11-28 | 2026-11-28 | A floating-island glass-card skin for the DSH web UI |
| 105 | [duanxin926/dsh-better-display](https://github.com/duanxin926/dsh-better-display) | 0 | 2026-11-28 | 2026-11-28 | A calmer reading view for DeepSeek Harness — fork of aa2246740/dsh-better-display with clean copy fixes (inline code, math as TeX) |
| 106 | [duanxin926/dsh-cursor-modes](https://github.com/duanxin926/dsh-cursor-modes) | 0 | 2026-11-28 | 2026-11-28 | Cursor-style Ask / Plan / Agent collaboration modes for DeepSeek Harness (DSH): composer mode selector, /ask + /agent + /plan commands, read-only Ask enforcement, native plan-mode integration. |
| 107 | [duducat2026/astro-dsh](https://github.com/duducat2026/astro-dsh) | 0 | 2026-11-28 | 2026-11-28 | 星盘大师 DeepSeek Harness (dsh) plugin — MCP bridge + SKILL.md for astrology charts |
| 108 | [duducat2026/dsh-zhouyi-master](https://github.com/duducat2026/dsh-zhouyi-master) | 0 | 2026-11-28 | 2026-11-28 | Zhouyi Master DeepSeek Harness bundle: 49 metaphysics features via 36 MCP tools (BYOK). |
| 109 | [Eason-22/dsh-goal-contract](https://github.com/Eason-22/dsh-goal-contract) | 0 | 2026-11-24 | 2026-11-28 | Helps keep an AI agent's goal under control while you are away. It cannot silently change the goal, completing a milestone needs a real command exit code, and it stops on repeated failures, loops or text repetition instead of grinding all night. |
| 110 | [EastMG/dsh-jianying-mcp](https://github.com/EastMG/dsh-jianying-mcp) | 0 | 2026-11-27 | 2026-11-28 | JianYing Pro (剪映专业版) MCP bridge and agent skill for DeepSeek Harness |
| 111 | [EliasKaslan/dsh-row-time](https://github.com/EliasKaslan/dsh-row-time) | 0 | 2026-11-12 | 2026-11-28 | Inline per-row start time for the DSH conversation view. Tested on DSH 0.2.2-rc.1; actively tracks new DSH releases. |
| 112 | [Emilin192/dsh-session-grep-plugin](https://github.com/Emilin192/dsh-session-grep-plugin) | 0 | 2026-11-27 | 2026-11-28 | 给 DSH 加一个能翻旧账的能力，直接读取本 profile 的会话日志（session.v4.jsonl.zstd，多帧 zstd 逐帧解析），对已被压缩出上下文的旧对话做全文检索；提供 session_grep 与 session_list 两个工具，不依赖 sqlite FTS5，因此中文可以正常检索。 |
| 113 | [EpocheRan/ModelManager](https://github.com/EpocheRan/ModelManager) | 0 | 2026-11-28 | 2026-11-28 | Model manager plugin for DeepSeek Harness |
| 114 | [Eternite-0/dsh-plugin-aci](https://github.com/Eternite-0/dsh-plugin-aci) | 0 | 2026-11-28 | 2026-11-28 | Adaptive Context Intelligence for DeepSeek Harness: cache-preserving DP compaction + lossless artifact:// recall (Cordis plugin). |
| 115 | [explorer-exe-bilibili/PlugFoundry](https://github.com/explorer-exe-bilibili/PlugFoundry) | 0 | 2026-10-30 | 2026-11-28 | 万物皆插件的截图工具：Windows 即用，Linux X11/Wayland 已验证（单显示器）。宿主只做加载、校验、调度，截图能力全部来自插件。C++23 / Apache-2.0 |
| 116 | [fanpaiiiii/dsh-provider-folding](https://github.com/fanpaiiiii/dsh-provider-folding) | 0 | 2026-11-28 | 2026-11-28 | Collapsible provider groups in the DSH model picker |
| 117 | [feely0208/dsh-legal-deadline](https://github.com/feely0208/dsh-legal-deadline) | 0 | 2026-11-15 | 2026-11-28 | 深鲸期限监控（DSH 插件）：上诉期、举证期限、审限、保全续封、诉讼时效台账式登记与到期日计算，催办分档提醒，DeepSeek Harness 可用 |
| 118 | [fengling375/dsh-team-plan](https://github.com/fengling375/dsh-team-plan) | 0 | 2026-11-28 | 2026-11-28 | Read-only staged team view plugin for DeepSeek Harness (DSH): mutually exclusive execution &amp; anti-hallucination retro views, native blockedBy stage gates, and collapsible stage tree. |
| 119 | [fengtianyang523/dsh-weekly-journal](https://github.com/fengtianyang523/dsh-weekly-journal) | 0 | 2026-11-28 | 2026-11-28 | DSH 左侧栏的周记：一页本周、按序号写、勾选完成，任意一条可变成自动化任务。 |
| 120 | [FlyingPTT/dsh-session-cost](https://github.com/FlyingPTT/dsh-session-cost) | 0 | 2026-11-28 | 2026-11-28 | Per-turn cost and daily spend history for DeepSeek Harness, priced on DeepSeek's peak/off-peak rate card |
| 121 | [francischen2026/dsh-zhanlu](https://github.com/francischen2026/dsh-zhanlu) | 0 | 2026-11-28 | 2026-11-28 | DSH Zhanlu Connect — 把湛卢桌面 App 携带的模型接入 DeepSeek Harness（打包分发，仅存压缩包） |
| 122 | [frankfurtlin/dsh-fun](https://github.com/frankfurtlin/dsh-fun) | 0 | 2026-11-28 | 2026-11-28 | Poker, mahjong and bartending tabs in one DeepSeek Harness panel, with an AI coach that reads the current game |
| 123 | [frankfurtlin/dsh-gate](https://github.com/frankfurtlin/dsh-gate) | 0 | 2026-11-28 | 2026-11-28 | Single-user password gate and reverse proxy for DeepSeek Harness Web |
| 124 | [frf373/dsh-selfhost-chiller](https://github.com/frf373/dsh-selfhost-chiller) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin (skeleton 0.0.1): tallies every DSH session time and speed, converts it into self-hosting runtime and a hardware payback period, so you chill out before buying inference hardware. |
| 125 | [FYDsH3/DSH-ContextSearch](https://github.com/FYDsH3/DSH-ContextSearch) | 0 | 2026-11-28 | 2026-11-28 | Ctrl+F context search for DeepSeek Harness conversations |
| 126 | [Haaland-a/dsh-process-lens](https://github.com/Haaland-a/dsh-process-lens) | 0 | 2026-11-28 | 2026-11-28 | 把 AI 每一步干了什么、结果如何，用三行大白话摆在你面前；讲解用插件自己选的模型，只在你要的时候才花调用。 |
| 127 | [haiyun008/dsh-branch-conversation](https://github.com/haiyun008/dsh-branch-conversation) | 0 | 2026-11-28 | 2026-11-28 | Right-sidebar panel for DeepSeek Harness: folds a long session into topic branches, summarizes each branch from the full uncompressed log, and exports a branch as Markdown or HTML. ｜ DSH 右栏「分支对话」面板：把超长会话按话题切成多个分支，基于未压缩完整日志为每个分支写摘要，点开即可查看该分支的全部对话，并按分支导出 Markdown / HTML。 |
| 128 | [handelxh/dsh-zed-cc-workbench](https://github.com/handelxh/dsh-zed-cc-workbench) | 0 | 2026-11-28 | 2026-11-28 | Zed / Claude Code session workbench for DeepSeek Harness: cross-workspace session overview, Chinese message search, Zed rename sync, Claude Code sessions with in-page terminal resume. |
| 129 | [Hanfei799/dsh-balance-chip](https://github.com/Hanfei799/dsh-balance-chip) | 0 | 2026-11-28 | 2026-11-28 | Always-visible DeepSeek account balance chip for the DeepSeek Harness web composer; click to top up. |
| 130 | [HeyLop/dsh-book-quality-diagrams](https://github.com/HeyLop/dsh-book-quality-diagrams) | 0 | 2026-11-28 | 2026-11-28 | DSH bundle: publication-grade SVG diagrams exported to 2x PNG, plus a Markdown diagram policy (no raw Mermaid). |
| 131 | [HIT-A/dsh-hita](https://github.com/HIT-A/dsh-hita) | 0 | 2026-11-28 | 2026-11-28 | HITA 校园工作台 · DSH 插件：今日 / 课表 / 考试 / 成绩 / 计划 / 目标 / 校园资讯，并向智能体开放读写。教务联网导入只在「本部（本科）」实测，研究生 / 深圳 / 威海链路未实测。 |
| 132 | [Howell5/dsh-little-widgets](https://github.com/Howell5/dsh-little-widgets) | 0 | 2026-11-24 | 2026-11-28 | Little Widgets · 把 DeepSeek Harness 的中栏变成可拖拽的数据卡片墙 · Draggable data-card board for DSH |
| 133 | [huaer-ai/dsh-session-keepalive](https://github.com/huaer-ai/dsh-session-keepalive) | 0 | 2026-10-28 | 2026-11-28 | Bounded per-tab session keep-alive for DeepSeek Harness, with native settings and privacy-preserving diagnostics. |
| 134 | [HuanTian3365/dsh-ht-better-hyperv](https://github.com/HuanTian3365/dsh-ht-better-hyperv) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin: operate Hyper-V VMs from the agent — list state and guest heartbeat, control power, run elevated PowerShell on the host or inside a live guest. |
| 135 | [HuanTian3365/dsh-ht-session-archive](https://github.com/HuanTian3365/dsh-ht-session-archive) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin:​ read-​only tools to search, read, outline,​ export and flatten past sessions​ — with a full-​text index and a timeline​-​review skill. |
| 136 | [huoxingyue/dsh-session-attachments](https://github.com/huoxingyue/dsh-session-attachments) | 0 | 2026-11-28 | 2026-11-28 | 在 DeepSeek Harness 里预览你上传过的所有图片和文件。 |
| 137 | [husanr/dsh-cost-usage](https://github.com/husanr/dsh-cost-usage) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 插件：在输入框下方状态栏显示本对话费用与账户余额｜DSH plugin: per-conversation cost and account balance below the composer |
| 138 | [jamalesam93/dsh-vscode-workspace](https://github.com/jamalesam93/dsh-vscode-workspace) | 0 | 2026-11-28 | 2026-11-28 | VS Code, Cursor, and Antigravity multi-root workspace (.code-workspace / .workspace) support for DeepSeek Harness |
| 139 | [JYT-copy/dsh-progress-narrator](https://github.com/JYT-copy/dsh-progress-narrator) | 0 | 2026-11-28 | 2026-11-28 | progress-narrator |
| 140 | [kapibalawang-max/dsh-capybara-theme](https://github.com/kapibalawang-max/dsh-capybara-theme) | 0 | 2026-11-28 | 2026-11-28 | 圆角卡片配色皮肤 for DeepSeek Harness |
| 141 | [kapibalawang-max/dsh-cherry-theme](https://github.com/kapibalawang-max/dsh-cherry-theme) | 0 | 2026-11-27 | 2026-11-28 | Cherry Studio inspired light/dark skin plugin for DeepSeek Harness |
| 142 | [kleigsm/dsh-screen-guard](https://github.com/kleigsm/dsh-screen-guard) | 0 | 2026-11-28 | 2026-11-28 | DSH desktop-operation screen indicator, audit log, and one-key pause/stop for Windows. |
| 143 | [KouzakiUmi/dsh-volcengine-provider](https://github.com/KouzakiUmi/dsh-volcengine-provider) | 0 | 2026-10-26 | 2026-11-28 | 火山方舟 Agent Plan / Coding Plan 插件：网页登录、账号管理、模型同步和套餐额度。 |
| 144 | [leecyno1/newma-policy-analysis](https://github.com/leecyno1/newma-policy-analysis) | 0 | 2026-11-28 | 2026-11-28 | Newma Policy Research workspaces and DeepSeek Harness plugin |
| 145 | [Leosheepzhz/dsh-message-actions](https://github.com/Leosheepzhz/dsh-message-actions) | 0 | 2026-11-28 | 2026-11-28 | Message actions plugin for DeepSeek Harness (DSH): copy, branch, 3-mode rewind with file preview, inline edit &amp; resend, timeline fold, paste image cache, and queued message editing. |
| 146 | [Leosheepzhz/dsh-orchestrator](https://github.com/Leosheepzhz/dsh-orchestrator) | 0 | 2026-11-28 | 2026-11-28 | Dual-model / 3-role orchestrator plugin for DeepSeek Harness (DSH): planner orchestrator, coding executor, and physically read-only independent reviewer with per-session model menu controls. |
| 147 | [Leosheepzhz/dsh-session-cleaner](https://github.com/Leosheepzhz/dsh-session-cleaner) | 0 | 2026-11-28 | 2026-11-28 | Session cleanup &amp; ghost-row repair plugin for DeepSeek Harness (DSH): batch manage archived &amp; workspace sessions, sidebar context-menu delete, force-stop running sessions, and orphan cleanup. |
| 148 | [Leosheepzhz/dsh-shell-watch](https://github.com/Leosheepzhz/dsh-shell-watch) | 0 | 2026-11-28 | 2026-11-28 | Workspace file checkpoint &amp; cross-restart rollback plugin for DeepSeek Harness (DSH): tracks both shell commands and fs/*-intent edits with /shell-undo and safe boundary checks. |
| 149 | [liuyong0426/dsh-think-brake](https://github.com/liuyong0426/dsh-think-brake) | 0 | 2026-11-28 | 2026-11-28 | DSH 思考刹车：给单轮探索装一个步数/调用预算，超限渐进收口并拦住只读工具，附可视化面板。 |
| 150 | [LiuzhongjiKevin/dsh-session-fork-pr](https://github.com/LiuzhongjiKevin/dsh-session-fork-pr) | 0 | 2026-11-28 | 2026-11-28 | GitHub-style session fork tree, interactive branch map, and quote-backed conversation PR review workflow for DeepSeek Harness (DSH) |
| 151 | [lliaozhijin/dsh-douyin-helper](https://github.com/lliaozhijin/dsh-douyin-helper) | 0 | 2026-11-28 | 2026-11-28 | deepseek harness 刷抖音插件，自动化剪映剪辑视频，也提供桌面版客户端 |
| 152 | [llyy873/dsh-status-widget](https://github.com/llyy873/dsh-status-widget) | 0 | 2026-11-28 | 2026-11-28 | DSH 桌面状态悬浮胶囊 —— 会话状态钉在桌面角落 |
| 153 | [lucifer-angel/dsh-pentest-why-trace](https://github.com/lucifer-angel/dsh-pentest-why-trace) | 0 | 2026-11-28 | 2026-11-28 | Pentest reasoning as an enforceable discipline for DeepSeek Harness: three skills, a prompt rule set, and a why_trace tool that rejects half-finished WHY cards. |
| 154 | [Luengzoen/dsh-war3-model-viewer](https://github.com/Luengzoen/dsh-war3-model-viewer) | 0 | 2026-11-28 | 2026-11-28 | Preview Warcraft III .mdx models from the workspace in the right sidebar on DSH. Parses sequences, bones and geosets locally, decodes .blp textures, and renders skinned animation via WebGL 2, with controls for actions and variants, grid, wireframe, looping, playback speed, and team colour. |
| 155 | [MaGician330/dsh-slddrw-review](https://github.com/MaGician330/dsh-slddrw-review) | 0 | 2026-11-28 | 2026-11-28 | 用 SolidWorks API 静默读取 .SLDDRW 的结构化数据，先计算确定性预标记，再交给 DSH 当前选择的模型逐项判定 GB/T 制图规范与车间可读性。 |
| 156 | [makaiqi8/dsh-session-purge](https://github.com/makaiqi8/dsh-session-purge) | 0 | 2026-11-28 | 2026-11-28 | Safely and permanently delete DSH sessions and their associations on Windows and WSL, with native UI and fail-closed recovery. |
| 157 | [mantou132/dsh-plugin-browser4agent](https://github.com/mantou132/dsh-plugin-browser4agent) | 0 | 2026-11-28 | 2026-11-28 | Browser automation plugin for DeepSeek Harness (dsh) powered by Browser4Agent |
| 158 | [MatthewSmol/dsh-scaffold-studio](https://github.com/MatthewSmol/dsh-scaffold-studio) | 0 | 2026-11-28 | 2026-11-28 | A DSH Web plugin that adds Scaffold Studio to the left sidebar. It configures and verifies the universal agent scaffold of a registered workspace: the project passport, the 120-line AGENTS.md budget, a dependency-free Rust gatekeeper, ignore files, history, and the four-step delivery workflow. |
| 159 | [maxisoft-git/dsh-agentmemory](https://github.com/maxisoft-git/dsh-agentmemory) | 0 | 2026-11-28 | 2026-11-28 | Read-only agentmemory viewer in the DeepSeek Harness left sidebar: memories, lessons, sessions and slots, searchable and filterable by project. |
| 160 | [maxisoft-git/dsh-mcp-pro](https://github.com/maxisoft-git/dsh-mcp-pro) | 0 | 2026-11-28 | 2026-11-28 | MCP client for DeepSeek Harness: search-first tool schemas, server skills in the skill catalog, task handles as background jobs, elicitation through the question card. |
| 161 | [maxisoft-git/dsh-opencode-ai](https://github.com/maxisoft-git/dsh-opencode-ai) | 0 | 2026-11-28 | 2026-11-28 | OpenCode model provider for DeepSeek Harness with its own provider route, a quota and usage panel in the right sidebar, and account management. |
| 162 | [maxisoft-git/dsh-pixel-lint](https://github.com/maxisoft-git/dsh-pixel-lint) | 0 | 2026-11-28 | 2026-11-28 | Pixel-diff gate between a design screenshot and the built page: the pixel_validate tool, /pixels command and a right-sidebar tab with the last verdict and worst drifts. |
| 163 | [maxisoft-git/dsh-plugin-kit](https://github.com/maxisoft-git/dsh-plugin-kit) | 0 | 2026-11-28 | 2026-11-28 | Scaffold and verify DeepSeek Harness plugin bundles: the plugin_kit tool, /new-plugin and /verify-plugin commands, and a CLI. |
| 164 | [maxisoft-git/dsh-security-audit](https://github.com/maxisoft-git/dsh-security-audit) | 0 | 2026-11-28 | 2026-11-28 | Read-only security-auditor agent preset for DeepSeek Harness plus the subagent_security tool; the audit skill and its OWASP-derived references ship inside the package. |
| 165 | [maxisoft-git/dsh-telegram-publish](https://github.com/maxisoft-git/dsh-telegram-publish) | 0 | 2026-11-28 | 2026-11-28 | Publishes text, photos and documents into a Telegram group, channel or forum topic through the Bot API: the telegram_publish tool, /tg command and a Settings page. |
| 166 | [maxisoft-git/dsh-ux-designer](https://github.com/maxisoft-git/dsh-ux-designer) | 0 | 2026-11-28 | 2026-11-28 | UX/UI designer agent preset for DeepSeek Harness plus the subagent_ux delegation tool: directions, HTML/CSS built from design tokens, measure-and-fix rounds. |
| 167 | [maxisoft-git/dsh-workbench](https://github.com/maxisoft-git/dsh-workbench) | 0 | 2026-11-28 | 2026-11-28 | Project card in the DeepSeek Harness right sidebar, read from .dsh/workbench.json: site URL, SSH host, docroot, database, deploy command, accounts and notes. |
| 168 | [maxisoft-git/dsh-workspace-groups](https://github.com/maxisoft-git/dsh-workspace-groups) | 0 | 2026-11-28 | 2026-11-28 | Named groups for workspaces in the DeepSeek Harness sidebar; grouping only, with no statistics and no extra panels. |
| 169 | [MEMUZE80020/dsh-knowledge-manager](https://github.com/MEMUZE80020/dsh-knowledge-manager) | 0 | 2026-11-26 | 2026-11-28 | DSH knowledge manager: local SQLite knowledge base with optional MariaDB/MySQL libraries |
| 170 | [miaonatie/sashimi](https://github.com/miaonatie/sashimi) | 0 | 2026-11-28 | 2026-11-28 | 鱼片资源 |
| 171 | [miludelongwang/dsh-claude-moonblade](https://github.com/miludelongwang/dsh-claude-moonblade) | 0 | 2026-11-28 | 2026-11-28 | DSH 插件「月下持剑少女」 |
| 172 | [MIrrorQ0/dsh-gemini-video](https://github.com/MIrrorQ0/dsh-gemini-video) | 0 | 2026-11-28 | 2026-11-28 | 提供 watch_local_video 工具，通过 Gemini v1beta 原生协议的 inline_data 直接将本地视频或音频发送给支持多模态的 Gemini 模型分析。可在本插件页设置模型、接口地址、专用 Key 和分段条件。专用 Key 仅用于绑定的来源站点。 |
| 173 | [mlzxgzy/dsh-glm-free-image-read](https://github.com/mlzxgzy/dsh-glm-free-image-read) | 0 | 2026-11-28 | 2026-11-28 | 给 DeepSeek Harness 的看图工具：用智谱免费视觉模型（glm-4.6v-flash，繁忙时自动降级 glm-4v-flash）读取截图、照片、图表、扫描件；带「设置 → 图片识图」页面填接口地址和 API Key。 |
| 174 | [monta-6969/dsh-coding-next-preset](https://github.com/monta-6969/dsh-coding-next-preset) | 0 | 2026-11-28 | 2026-11-28 | Long-horizon coding mode for DeepSeek Harness: a native-next preset with PTC tool surface, plus a settings page for its persona and coding preferences. |
| 175 | [monta-6969/dsh-compact-panel](https://github.com/monta-6969/dsh-compact-panel) | 0 | 2026-11-28 | 2026-11-28 | Context compaction panel for DeepSeek Harness: per-preset thresholds, automatic compaction when idle, a manual compact button and a compaction counter. |
| 176 | [monta-6969/dsh-composite-preset](https://github.com/monta-6969/dsh-composite-preset) | 0 | 2026-11-28 | 2026-11-28 | Composite sub-individual: the Codex operating model as a DeepSeek Harness agent preset, with an editable system prompt and live Chinese reference translation. |
| 177 | [monta-6969/dsh-freecad-draft](https://github.com/monta-6969/dsh-freecad-draft) | 0 | 2026-11-28 | 2026-11-28 | FreeCAD-style draft board for DeepSeek Harness: describe a part in one line and it grows a real outline, previewed live in the right sidebar. |
| 178 | [monta-6969/dsh-session-path-export](https://github.com/monta-6969/dsh-session-path-export) | 0 | 2026-11-28 | 2026-11-28 | Export a DeepSeek Harness session as a folder (transcript.md + media/) and copy its absolute path, from either the conversation header menu or the sidebar session menu. |
| 179 | [morning-start/dsh-code-toolkit](https://github.com/morning-start/dsh-code-toolkit) | 0 | 2026-11-24 | 2026-11-28 | Five code-quality commands for DeepSeek Harness: review and fix, behavior-preserving simplify, secret and path scrubbing, a caption loop with a ledger, and a PUA protocol. |
| 180 | [morning-start/dsh-magpie-creator](https://github.com/morning-start/dsh-magpie-creator) | 0 | 2026-11-27 | 2026-11-28 | Magpie plugin development toolkit for DeepSeek Harness: a Magpie mode (agent preset) plus tools, skills and templates to build, debug, test and release magpie plugins. |
| 181 | [morning-start/dsh-myteam](https://github.com/morning-start/dsh-myteam) | 0 | 2026-11-06 | 2026-11-28 | DSH 宿主内的独立多智能体团队运行时插件：append-only 账本作为唯一权威，让「队长规划 + 成员执行」的团队协作完全可审计、可重建。通用 Agent 团队平台，内置「标准三人组」预置团队。 |
| 182 | [niuniu-869/no-longer-formatting-more](https://github.com/niuniu-869/no-longer-formatting-more) | 0 | 2026-11-23 | 2026-11-28 | 跑在DeepSeek Harness里的AI论文排版工作台插件：自动读入本机字体，按学校规范或范文一键排好PDF定稿与Word副本，逐项实测物理尺寸并支持双页核对 · AI Thesis Formatting Workbench for DeepSeek Harness |
| 183 | [nminhha229-dev/dsh-CLI-Anything](https://github.com/nminhha229-dev/dsh-CLI-Anything) | 0 | 2026-11-28 | 2026-11-28 | CLI hub for DSH: list, search, install and actually run cli-hub harnesses — with a real dependency probe that says whether a CLI is usable on this machine instead of just echoing its requirements. |
| 184 | [noctisynth/dsh-codex-provider](https://github.com/noctisynth/dsh-codex-provider) | 0 | 2026-11-08 | 2026-11-28 | DSH provider for the official ChatGPT open-source app protocol |
| 185 | [noctisynth/dsh-plugin-rioterm](https://github.com/noctisynth/dsh-plugin-rioterm) | 0 | 2026-11-25 | 2026-11-28 | Interactive Rio WebAssembly terminal for DeepSeek Harness |
| 186 | [northwang-lucky/workloom](https://github.com/northwang-lucky/workloom) | 0 | 2026-08-26 | 2026-11-28 | A working method that has AI deliver requirements through a fixed process. It turns one requirement into clear role responsibilities and a traceable record. |
| 187 | [page996/dsh-paper-translator](https://github.com/page996/dsh-paper-translator) | 0 | 2026-11-28 | 2026-11-28 | DEPRECATED — no longer maintained. Clean successor: https://github.com/page996/ToTranslateDSH |
| 188 | [page996/ToTranslateDSH](https://github.com/page996/ToTranslateDSH) | 0 | 2026-11-28 | 2026-11-28 | Paper PDF translation, material library and bilingual reading workbench for DeepSeek Harness: formula-aware extraction, web-verified terminology, LaTeX-typeset PDF/HTML/Markdown, document-scoped notes with a host-authoritative graph and evidence tree. |
| 189 | [peaktempo/dsh-peaktempo](https://github.com/peaktempo/dsh-peaktempo) | 0 | 2026-11-28 | 2026-11-28 | Local-first DeepSeek Harness plugin for peak/off-peak pricing, token cost estimation and intelligent workload planning. |
| 190 | [Peter-D-Work/ai-dev-workflow-for-DSH](https://github.com/Peter-D-Work/ai-dev-workflow-for-DSH) | 0 | 2026-09-06 | 2026-11-28 | Planner / Architect / Builder / Reviewer workflow plugin for DeepSeek Harness, backed by Linear and Git. |
| 191 | [prostoplatidann/dsh-deepseek-balance](https://github.com/prostoplatidann/dsh-deepseek-balance) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin: remaining DeepSeek balance in the sidebar, next to New chat. Sums topped-up and granted wallets per currency. |
| 192 | [qinghong-hash/dsh-cabin-chat](https://github.com/qinghong-hash/dsh-cabin-chat) | 0 | 2026-11-28 | 2026-11-28 | ????(Cabin World)? DSH ???????:???????????????,????????? |
| 193 | [QwQBiG/dsh-chaoxing](https://github.com/QwQBiG/dsh-chaoxing) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin: reads a whole Chaoxing assignment, answers it, fills the options and blanks, then stops before Submit. 学习通答题填充，永不提交。 |
| 194 | [QXingYShu/dsh-auto-retry](https://github.com/QXingYShu/dsh-auto-retry) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 插件：任务出错后按对话单独配置的延迟自动重试（自动发送「继续完成任务」） |
| 195 | [QXingYShu/dsh-boot-animation](https://github.com/QXingYShu/dsh-boot-animation) | 0 | 2026-11-28 | 2026-11-28 | 鲸鱼娘启动加载动画：点击进入、多片随机、启动进度可见、失败有兜底，不改 DSH 本体源码 |
| 196 | [QXingYShu/dsh-chat-lazy](https://github.com/QXingYShu/dsh-chat-lazy) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 插件：长对话懒渲染 —— 离屏历史行跳过布局与绘制，长会话滚动不再整页重排 |
| 197 | [QXingYShu/dsh-client-ui-sidebrowser](https://github.com/QXingYShu/dsh-client-ui-sidebrowser) | 0 | 2026-10-02 | 2026-11-28 | Right-sidebar browser for the DeepSeek Harness Web GUI: open DeepSeek web, Bing, 百度/有道翻译 or any URL beside your conversation, let the agent read and operate the page, and act on selected text with AI解释 (through the DeepSeek web session) or 翻译. |
| 198 | [QXingYShu/dsh-draft-attachments-persist](https://github.com/QXingYShu/dsh-draft-attachments-persist) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 插件：切换对话时保留未发送的草稿图片与附件（运行时补丁，不改 DSH 本体） |
| 199 | [QXingYShu/dsh-mcskin-artist](https://github.com/QXingYShu/dsh-mcskin-artist) | 0 | 2026-10-01 | 2026-11-28 | Draw, lint and 3D-review Minecraft skins from DeepSeek Harness via mcskin_* agent tools |
| 200 | [ramwin/dsh-skill-repo-update](https://github.com/ramwin/dsh-skill-repo-update) | 0 | 2026-11-28 | 2026-11-28 | DSH skill bundle: batch-maintain a git super-repo and its submodules (fetch, ff/rebase subs, bump pointers, push). 主仓 + 子模块批量维护技能。 |
| 201 | [recued/office-routines](https://github.com/recued/office-routines) | 0 | 2026-11-28 | 2026-11-28 | Give an AI agent Excel, Word, and PowerPoint over MCP: change documents open in Office with undo, change saved files safely, and replay work as recipes. |
| 202 | [renraeldab/dsh-perception](https://github.com/renraeldab/dsh-perception) | 0 | 2026-11-23 | 2026-11-28 | Lightweight, event-driven awareness for one DSH session — native skills and messages, no new tool, MCP server, or prompt injection. |
| 203 | [Ringophilia/dsh-antigravity-mode](https://github.com/Ringophilia/dsh-antigravity-mode) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness native mode plugin for delegating tasks to local Antigravity CLI (agy) |
| 204 | [Robin-soulmate/dsh-browser-bridge](https://github.com/Robin-soulmate/dsh-browser-bridge) | 0 | 2026-11-28 | 2026-11-28 | DSH 浏览器操控：本机 WebSocket 桥 + Chromium 扩展，让智能体在你自己的浏览器里读页面、点按钮、填表单、截图。全程只走 127.0.0.1。 |
| 205 | [rose-1-4/dsh-prompt-engineering](https://github.com/rose-1-4/dsh-prompt-engineering) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness plugin: one-click prompt optimizer button in the composer, six-step rewrite with preview before replacing the draft. |
| 206 | [RSLN-creator/dsh-focus-island](https://github.com/RSLN-creator/dsh-focus-island) | 0 | 2026-11-04 | 2026-11-28 | 惜时岛：DeepSeek Harness 右上角灵动岛计时与资源面板（被动停留计时 / 自定义任务 / CPU-GPU-内存-温度） |
| 207 | [Rwanbt/dsh-local-voice](https://github.com/Rwanbt/dsh-local-voice) | 0 | 2026-11-28 | 2026-11-28 | Local DSH voice plugin with live Parakeet STT previews, Android-compatible capture, and interchangeable TTS engines including Phonon 40m multilingual. |
| 208 | [Ryuu-64/dsh-goal-history](https://github.com/Ryuu-64/dsh-goal-history) | 0 | 2026-11-24 | 2026-11-28 | Review completed DeepSeek Harness goals, execution rounds, and recorded token usage for each goal in a read-only sidebar. |
| 209 | [sakurazaka/anima-fovenda](https://github.com/sakurazaka/anima-fovenda) | 0 | 2026-11-24 | 2026-11-28 | Anima Fovenda is a memory review console and memory layer for DeepSeek Harness built on one rule: nothing enters memory without a human decision. Proposal gate, decay, archive, local search, all in plain files. |
| 210 | [seaflynowing/dsh-skin-zhengwu](https://github.com/seaflynowing/dsh-skin-zhengwu) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 政务办公皮肤：宣纸底色、墨色正文、朱砂强调，浅色与深色两套；新会话 logo 区为朱红书法「为人民服务」，正文按公文排版（仿宋两字缩进、黑体/楷体标题、三线表）。 |
| 211 | [SeveNOlogy7/dsh-labview-mcp-kit](https://github.com/SeveNOlogy7/dsh-labview-mcp-kit) | 0 | 2026-11-28 | 2026-11-28 | LabVIEW MCP for DeepSeek Harness: mounts Zuehlke/labview-mcp with its 124 tool schemas revealed on demand, provisions the pinned runtime, and hands work to the eight upstream role agents. |
| 212 | [shanhai0523/dsh-tutor-mode](https://github.com/shanhai0523/dsh-tutor-mode) | 0 | 2026-11-28 | 2026-11-28 | Tutor mode plugin for DeepSeek Harness: asks for your attempt before giving hints. |
| 213 | [sheenisme/dsh-conversation-sync](https://github.com/sheenisme/dsh-conversation-sync) | 0 | 2026-11-26 | 2026-11-28 | Import and bidirectionally sync conversations from Claude Code, Codex, WorkBuddy, TRAE, Antigravity, OpenCode, JSONL and DeepSeek exports over local disk or SSH. |
| 214 | [shiyun1023/dsh-DownloadMonitor](https://github.com/shiyun1023/dsh-DownloadMonitor) | 0 | 2026-11-28 | 2026-11-28 | AI-generated DSH plugin: real-time download speed &amp; connection monitor for DeepSeek Harness. Linux/Arch (exact, /proc + ss) and Windows (PowerShell, approximate DSH scope). Resident draggable card + right-sidebar panel. |
| 215 | [sinyookkkk/godogen-dsh](https://github.com/sinyookkkk/godogen-dsh) | 0 | 2026-11-28 | 2026-11-28 | Godogen engine-guide and asset-gen skills for DeepSeek Harness |
| 216 | [sizhe03/dsh-appshot](https://github.com/sizhe03/dsh-appshot) | 0 | 2026-11-28 | 2026-11-28 | Press both Ctrl keys to send the frontmost window - image and the accessibility tree it exposes - into DeepSeek Harness. Text outside the viewport, no OCR. Not a screenshot. |
| 217 | [sizhui2567/dsh-canvas-kit](https://github.com/sizhui2567/dsh-canvas-kit) | 0 | 2026-11-28 | 2026-11-28 | 生图画布套件：本地提示词工作台 Prompt Desk + DeepSeek Harness 的无限画布插件 dsh-imgcanvas |
| 218 | [Skirja/dsh-sidebar-browser-driver](https://github.com/Skirja/dsh-sidebar-browser-driver) | 0 | 2026-11-28 | 2026-11-28 | Agent tools for the DeepSeek Harness Desktop sidebar browser: open, inspect, click, type, upload, screenshot, console, network, and tabs. |
| 219 | [snow-palace/dsh-snowpalacetheme](https://github.com/snow-palace/dsh-snowpalacetheme) | 0 | 2026-11-28 | 2026-11-28 | ❄️ Snow Palace theme and font plugin for DeepSeek Harness (DSH). |
| 220 | [sogeisetsu/subagent-preset-select](https://github.com/sogeisetsu/subagent-preset-select) | 0 | 2026-11-27 | 2026-11-28 | Adds a Lead Agent preset that lets the main agent assign a different preset to each spawned subagent, plus Worker and Reader teammate presets. |
| 221 | [star-chase/dsh-ensemble](https://github.com/star-chase/dsh-ensemble) | 0 | 2026-11-28 | 2026-11-28 | 合奏：DSH 多智能体调度与看板插件 / Ensemble: a DSH plugin for multi-agent dispatch, verification, and a team board |
| 222 | [steven-lz/dsh-market-updater](https://github.com/steven-lz/dsh-market-updater) | 0 | 2026-11-28 | 2026-11-28 | Update and recover the dshmarket plugin market from inside DeepSeek Harness: Host-managed replace plus a recovery notice for interrupted self-updates. |
| 223 | [sundeli123/dsh-theme-vs2017](https://github.com/sundeli123/dsh-theme-vs2017) | 0 | 2026-11-28 | 2026-11-28 | Visual Studio 2017 Dark grey palette for the DeepSeek Harness dark theme - one uniform #252526 sheet across sidebar, conversation and panels |
| 224 | [SuRanHF/dsh-gui-turn](https://github.com/SuRanHF/dsh-gui-turn) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin: run one full DeepSeek Harness desktop agent turn from any local process over a loopback HTTP route - per-turn persona, per-turn MCP servers, fail-closed tool allow-list. Reuse the desktop model and tools from a QQ bot, cron job or CLI. |
| 225 | [switch33-os/dsh-grant-proposal](https://github.com/switch33-os/dsh-grant-proposal) | 0 | 2026-11-28 | 2026-11-28 | 申报书工坊：基金/项目申报书的工业化辅助（DSH 技能 + 插件）。docx 模板解析、章节结构对照、声明式 matplotlib 出图、交付前 P0/P1/P2 自查、种子缺陷评测。 |
| 226 | [TableRogue/dsh-plugins](https://github.com/TableRogue/dsh-plugins) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness (dsh) 插件合集:像素字体、UI 适配、像素图标、消息导航条、能力探测 |
| 227 | [taichisect/dsh-remote-nodes](https://github.com/taichisect/dsh-remote-nodes) | 0 | 2026-11-23 | 2026-11-28 | 适用于DSH的远端设备控制的节点程序 |
| 228 | [th-dd/dsh-dhdm](https://github.com/th-dd/dsh-dhdm) | 0 | 2026-11-28 | 2026-11-28 | DHDM · DSH 桌面端管理：重启宿主、DevTools、体积与清理、重启日志 |
| 229 | [thepgl114514/super-dsh](https://github.com/thepgl114514/super-dsh) | 0 | 2026-11-28 | 2026-11-28 | Super DSH — layered long-context archive, Super Agent Session links, API cost/anomaly monitoring, and PowerShell 7 provisioning for DeepSeek Harness. |
| 230 | [tonbiattack/dsh-workspace-project-labels](https://github.com/tonbiattack/dsh-workspace-project-labels) | 0 | 2026-11-21 | 2026-11-28 | Shows each session's project name, with a stable color per project, on its sidebar row in the DeepSeek Harness Web GUI. |
| 231 | [tu10ng/dsh-nightshift](https://github.com/tu10ng/dsh-nightshift) | 0 | 2026-11-28 | 2026-11-28 | DSH 夜班：/nightshift 把当前 Session 变成 Router，拆分任务、下发给 Worker 执行、验收并写总结报告 |
| 232 | [u0-ani-nya/donsole](https://github.com/u0-ani-nya/donsole) | 0 | 2026-11-28 | 2026-11-28 | A shared terminal for the human and the agent — written entirely by DeepSeek Harness. The agent runs commands in the pty you are watching, reads the output stream, and types into ssh/vim sessions. |
| 233 | [uhduqh/dsh-minimax-media](https://github.com/uhduqh/dsh-minimax-media) | 0 | 2026-11-28 | 2026-11-28 | MiniMax image and video generation tools for DeepSeek Harness. |
| 234 | [vainhappy/dsh-mimo-video](https://github.com/vainhappy/dsh-mimo-video) | 0 | 2026-11-27 | 2026-11-28 | Video understanding for DeepSeek Harness via Xiaomi MiMo API |
| 235 | [vegeta555/dsh-precise-search](https://github.com/vegeta555/dsh-precise-search) | 0 | 2026-11-26 | 2026-11-28 | DSH 精准搜索：跨会话检索提问与回答正文，点击定位到关键词并高亮。 |
| 236 | [vicfei/dsh-wsp](https://github.com/vicfei/dsh-wsp) | 0 | 2026-11-28 | 2026-11-28 | The first weight-space programming plugin for DeepSeek Harness: edit your model with receipts — screened, committed, rollback-able. Control plane for modifyllm. |
| 237 | [wanan-lin/dsh-prompt-library](https://github.com/wanan-lin/dsh-prompt-library) | 0 | 2026-11-28 | 2026-11-28 | 提示词库 · DeepSeek Harness 插件：把常用提示词做成卡片，点一下插入输入框 |
| 238 | [WangYulin0814/deepseek-cost-meter](https://github.com/WangYulin0814/deepseek-cost-meter) | 0 | 2026-11-28 | 2026-11-28 | Shows a DeepSeek session's spend beside the DSH composer token meter, and hides it once the session leaves a DeepSeek model. |
| 239 | [WantToSnuggle/dsh-cocos-workbench](https://github.com/WantToSnuggle/dsh-cocos-workbench) | 0 | 2026-11-27 | 2026-11-28 | DSH 插件：在 DSH 里驱动 Cocos Creator 4 项目——建项目、异步构建、本地预览、场景 MCP 工具与右侧栏工作台。 |
| 240 | [weber-pan/dsh-cntokenworld-kb](https://github.com/weber-pan/dsh-cntokenworld-kb) | 0 | 2026-11-28 | 2026-11-28 | CntokenWorld knowledge base for DeepSeek Harness: sidebar workbench for documents, wiki, link graph and gallery, plus read-only retrieval, read-document and cited Q&amp;A tools. Service address and API key are configured in the plugin settings section. |
| 241 | [WireMagic-AI/dsh-wiremagic](https://github.com/WireMagic-AI/dsh-wiremagic) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness plugin for the WireMagic desktop canvas: Agent Bridge tools, native flowcharts and architecture diagrams, and a live canvas panel. |
| 242 | [Woeful001/dsh-workspace-guard](https://github.com/Woeful001/dsh-workspace-guard) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin: refuses tool writes that land on a drive root or outside the allowed roots — with a Settings page. |
| 243 | [wonderandyou/dsh-steer-priority](https://github.com/wonderandyou/dsh-steer-priority) | 0 | 2026-11-28 | 2026-11-28 | DSH 插件：任务跑到一半时插话，立刻打断当前步骤并优先处理插话，不用等命令或工具跑完。 |
| 244 | [Wrderly/dsh-ua-override](https://github.com/Wrderly/dsh-ua-override) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin: rewrite the outbound User-Agent and DSH attribution headers of harness requests at the fetch boundary |
| 245 | [wuchengfeng/dsh-paste-image-compat](https://github.com/wuchengfeng/dsh-paste-image-compat) | 0 | 2026-11-28 | 2026-11-28 | Fix 'Only PNG, JPG, WebP, and GIF images are supported' when pasting screenshots into DeepSeek Harness (DSH). Repairs TIFF and mislabelled clipboard images into PNG before the composer refuses them. |
| 246 | [wunengbiao/dsh-plugin-remote](https://github.com/wunengbiao/dsh-plugin-remote) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness plugin: SSH remote workspaces with a remote file browser (preview + editor) and VS Code-style port forwarding. 插件：SSH 远程工作区、远端文件浏览与端口转发。 |
| 247 | [xhkm-art/dsh-xr-watchtower](https://github.com/xhkm-art/dsh-xr-watchtower) | 0 | 2026-11-28 | 2026-11-28 | 守 B 站收件箱和评论区，有人回我 / @ 我就把 agent 叫醒 |
| 248 | [xiaobaifly7/dsh-ai-hub-latency](https://github.com/xiaobaifly7/dsh-ai-hub-latency) | 0 | 2026-11-28 | 2026-11-28 | DSH mobile app extension: live phone-to-computer latency in the right sidebar (for dsh-mobile-plugin) |
| 249 | [xiaobu573040026/dsh-perf-doctor](https://github.com/xiaobu573040026/dsh-perf-doctor) | 0 | 2026-11-28 | 2026-11-28 | DeepSeekRuntime（DSH）客户端性能诊断插件：静态体检出每个插件在浏览器端的体积与定时器/观察器数量，实时测量帧预算（LoAF 拆成脚本/样式/强制同步布局三段）并归因到具体插件，一键暂停可疑插件做前后对比，导出带实测证据的 Markdown 报告。适配 DSH 0.2.2-rc.1 ~ 0.2.x（实测 0.2.2-rc.5），零第三方依赖。 |
| 250 | [xiaoen-07/dsh-skill-hub](https://github.com/xiaoen-07/dsh-skill-hub) | 0 | 2026-11-28 | 2026-11-28 | Skills and plugins panel for DeepSeek Harness: list skills and plugins, get per-conversation skill suggestions, activate a skill by inlining it, search, re-detect, enable/disable and remove bundles. |
| 251 | [xiaonerner0821/dsh-toolcast](https://github.com/xiaonerner0821/dsh-toolcast) | 0 | 2026-11-28 | 2026-11-28 | Live per-tool panels for AI tool calls in DeepSeek Harness: terminal, editor, Git diff, thinking and more |
| 252 | [xinspark/dsh-hindsight-studio](https://github.com/xinspark/dsh-hindsight-studio) | 0 | 2026-11-27 | 2026-11-28 | Hindsight studio for DeepSeek Harness: deploy, configure and observe the local Hindsight memory service without restarting DSH. Vibe-coded, end-to-end acceptance only, mostly for the author's own use. |
| 253 | [xisxzz/dsh-updater](https://github.com/xisxzz/dsh-updater) | 0 | 2026-11-28 | 2026-11-28 | Startup update checker for DeepSeek Harness Web: one-click npm update, custom pause, ignore, and a draggable mascot button. |
| 254 | [xling001/dsh-gemini-ccflash](https://github.com/xling001/dsh-gemini-ccflash) | 0 | 2026-11-27 | 2026-11-28 | DeepSeek Harness (DSH) 零代码三底板智能体预设（标准 / PTC / 轻量）：纯声明配置、零工具 shadow、完整保留 Plan Mode 与 PTC SDK |
| 255 | [xsnj-9527/dsh-claude-plugins](https://github.com/xsnj-9527/dsh-claude-plugins) | 0 | 2026-11-12 | 2026-11-28 | Unofficial DeepSeek Harness plugins inspired by Claude Whiteboards / Sheets / Data - whiteboard canvas, spreadsheet with Excel formulas and xlsx export, and traceable data dashboards. 非官方 DSH 白板/表格/数据插件。 |
| 256 | [xuanxuan666/dsh-plugin-external-agents](https://github.com/xuanxuan666/dsh-plugin-external-agents) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness (dsh) plugin bundle integrating Google Antigravity (agy acp), OpenAI Codex, and Claude Code via official local CLI protocols |
| 257 | [xuboboo/dsh-opencut](https://github.com/xuboboo/dsh-opencut) | 0 | 2026-11-28 | 2026-11-28 | Natural-language Jianying Pro editing for DSH: ASR cleanup, packaging, drafts and MP4. |
| 258 | [xxia-king/dsh-plugin-auto-agent](https://github.com/xxia-king/dsh-plugin-auto-agent) | 0 | 2026-11-28 | 2026-11-28 | Zero-dependency task ledger &amp; real-time local dashboard plugin for DeepSeek Harness (dsh) — 双层短编号工单 / Immutable Mandate / 策略审批门禁 / 仅 127.0.0.1 实时看板 |
| 259 | [yangdw2024/dsh-net-hub](https://github.com/yangdw2024/dsh-net-hub) | 0 | 2026-11-28 | 2026-11-28 | Cross-platform network X-Ray, live port radar, multi-line local port sharer, AI TTFT lab, dev-tool proxy sync, and live Mihomo/Clash cockpit for DeepSeek Harness. |
| 260 | [yangdw2024/omni-desktop-mcp](https://github.com/yangdw2024/omni-desktop-mcp) | 0 | 2026-11-28 | 2026-11-28 | MCP server for desktop automation: compact UIA tree diffs, Windows OCR (zh/en), background-first input, safety guardrails. Windows supported; macOS/Linux experimental. |
| 261 | [yanggaihao5-sys/dsh-doc-gates](https://github.com/yanggaihao5-sys/dsh-doc-gates) | 0 | 2026-11-28 | 2026-11-28 | Six deterministic gates for documents that agents edit: public-repo cleanliness, markdown table structure, verdict anchors, doc size, edit-target uniqueness, ledger ID allocation. Stdlib-only, 31 selftests. |
| 262 | [yangkaile123-del/dsh-token-saver](https://github.com/yangkaile123-del/dsh-token-saver) | 0 | 2026-11-28 | 2026-11-28 | DSH (DeepSeek Harness) 插件：工具输出进入上下文前压缩（去 ANSI / 折叠重复行 / 中段省略），全文自动归档，输入框实时显示省字比例。 |
| 263 | [YIGULN/dsh-power-off](https://github.com/YIGULN/dsh-power-off) | 0 | 2026-11-28 | 2026-11-28 | DSH 插件：任务全部完成后倒计时自动关机，倒计时内可一键取消。 |
| 264 | [Yizhack092/dsh-image-type-fix](https://github.com/Yizhack092/dsh-image-type-fix) | 0 | 2026-11-28 | 2026-11-28 | DSH plugin: fix image uploads whose extension lies about the real bytes |
| 265 | [yookee0323/dsh-stock-signal](https://github.com/yookee0323/dsh-stock-signal) | 0 | 2026-11-28 | 2026-11-28 | Stock buy/sell signals for DeepSeek Harness: MA/MACD/KDJ/BOLL/volume/divergence scoring for A-shares, HK and US — a chat tool plus a sidebar board with candlesticks, entry zone, stop, targets and historical hit rate. |
| 266 | [yrsxy/dsh-whale-codex-quota](https://github.com/yrsxy/dsh-whale-codex-quota) | 0 | 2026-11-28 | 2026-11-28 | A small Whale-widget bubble showing the Codex subscription quota. |
| 267 | [ytfh44/dsh-acpet](https://github.com/ytfh44/dsh-acpet) | 0 | 2026-11-28 | 2026-11-28 | ACP (Agent Client Protocol v1) client for DeepSeek Harness: drive external coding agents, inspect their subagents, and probe what each server really implements. Cordis-backed config UI + startup capability probing. |
| 268 | [Yuri-yu8/dsh-session-done-notify](https://github.com/Yuri-yu8/dsh-session-done-notify) | 0 | 2026-11-28 | 2026-11-28 | Post a clickable macOS banner when a DSH session finishes a turn, waits for approval, or asks a question. |
| 269 | [YuriiKP/dsh-speech-ru](https://github.com/YuriiKP/dsh-speech-ru) | 0 | 2026-11-28 | 2026-11-28 | Local Russian speech recognition for DeepSeek Harness voice input (GigaAM / Whisper via sherpa-onnx) |
| 270 | [yuxiangwu239-alt/dsh-moli-memory](https://github.com/yuxiangwu239-alt/dsh-moli-memory) | 0 | 2026-11-28 | 2026-11-28 | Character memory plugin for DeepSeek Harness: decayed recall, appraisal-based emotion slots, two-layer personality (temperament + dispositions), layered forgetting, and session archaeology — all local-first and prefix-cache friendly. |
| 271 | [Z-Zoneh/dsh-sheet-music](https://github.com/Z-Zoneh/dsh-sheet-music) | 0 | 2026-11-28 | 2026-11-28 | DSH bundle that transcribes an audio file or video link into a chord chart, numbered notation and MIDI. |
| 272 | [ZevGit/dsh-next-step-hint](https://github.com/ZevGit/dsh-next-step-hint) | 0 | 2026-11-28 | 2026-11-28 | Ghost-text next-step suggestion in the DeepSeek Harness composer: one background model call after each turn, Tab to fill the draft. |
| 273 | [zhang1024899756/dsh-bili-learner](https://github.com/zhang1024899756/dsh-bili-learner) | 0 | 2026-11-28 | 2026-11-28 | DeepSeek Harness 插件：把 B站视频蒸馏成可检索、可复习、可验证的结构化知识（字幕/ASR → 切章 → 直读 → 三道质量门 → 带时间戳引用的笔记与图文 PDF） |
| 274 | [zhilincom/dsh-workspace-hidden](https://github.com/zhilincom/dsh-workspace-hidden) | 0 | 2026-11-28 | 2026-11-28 | DSH 插件：在侧栏隐藏工作区（纯显示层，保留会话） |
| 275 | [ZhuMo-xiaomo/dsh-context-switch](https://github.com/ZhuMo-xiaomo/dsh-context-switch) | 0 | 2026-11-28 | 2026-11-28 | Switch DSH models or sessions without losing your place. A live progress card rides along; persona untouched. |
| 276 | [zjoachim/dsh-local-harness](https://github.com/zjoachim/dsh-local-harness) | 0 | 2026-11-28 | 2026-11-28 | Local GGUF models as agents inside DSH: llama.cpp engine management + a request proxy that makes small local models usable (image translation, context squeeze, tool-loop guard). Experimental. |
| 277 | [ZZR-rui-997/dsh-academic-ppt-ops](https://github.com/ZZR-rui-997/dsh-academic-ppt-ops) | 0 | 2026-11-28 | 2026-11-28 | Turn outlines into natively editable academic PPTX: 31 page types, 4 themes, 3-layer QA, native charts and formulas. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- Afufuafa/dsh-standalone-settings
- Alail691/dsh-plugins-in-settings
- anise0x7c/dsh-git-sidepanle
- asun-labs/dsh-super-star
- c225820h/DeepSeek_Harness-SMB
- chenhao6682108/dsh-skill-netease-playlist
- Ebony-Vinyl/dsh-augment
- Ebony-Vinyl/dsh-our-free-model
- Ebony-Vinyl/EAC-design-world
- Ebony-Vinyl/EAC-Desktop
- Ebony-Vinyl/EAC-Pack
- Ebony-Vinyl/EAC-skin-loader
- edgora-ai/dsh-session-keepalive
- explorer-exe-bilibili/Plugin-shot
- frankfurtlin/dsh-bartending
- frankfurtlin/dsh-game
- heenljy/tan-memory
- houyanchao/dsh-prompt-library
- Howell5/dsh-open-desktop
- ixxgal/dsh-plugins
- ixxgal/dsh-student-perks
- ixxgal/dsh-task-board
- ixxgal/dsh-task-mail-notifier
- jlnkx5200-beep/dsh-video-forge
- lonelymoon87/dsh-code-intel
- lonelymoon87/dsh-gitflow
- Luca4Don3/dsh-shell
- Luca4Don3/dsh-web-search
- mc-lhz/dsh-add-headers-to-completions
- music875/dsh-model-pulse
- NoWint/Oh-My-DSH
- pseudonymzjt/dsh-direct-human-style
- Rexopia/dsh-plugin-knowra
- sailoflight/dsh-bash-escalation
- sailoflight/dsh-tui-compact-carry
- sailoflight/dsh-vision-toolkit-windows-edge
- ShihaoShenCreator/dsh-project-agent-instructions
- SparkforDream/dsh-workbench
- swluo777/dsh-fish-dandan
- TableRogue/dsh-fusion-pixel-font
- TableRogue/dsh-fusion-pixel-ui-adapt
- TableRogue/dsh-message-navigator
- TableRogue/dsh-pixel-icons
- TableRogue/dsh-pixel-probe
- vocsong/deepseek-harness-portal
- w32394045-dotcom/dsh-github
- wenxiuncle/dsh-offpeak-alert
- works-on-my-laptop/dsh-handoff-tab
- WuRen-bridge/dsh-balance-battery
- zhangmin510/dsh-model-quota
- zhangTELL/dsh-diagram
- zysftd/dsh-quote
