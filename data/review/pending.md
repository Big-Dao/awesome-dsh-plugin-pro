# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-05**
- 快照日期 / Snapshot date: **2026-12-05 (UTC)**
- 待审核 / Pending: **233**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **25**
- Star 异常增长 / Star-growth alerts: **4** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **10**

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

对比上一份快照 **2026-12-04** / vs previous snapshot **2026-12-04**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **4**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 94780 | +588 | 2701 | 71d | 日增百星 | 日增 +588★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 11836 | +182 | 1311 | 1110d | 日增百星 | 日增 +182★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 18874 | +135 | 1878 | 207d | 日增百星 | 日增 +135★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 77270 | +106 | 2809 | 437d | 日增百星 | 日增 +106★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `b8yg7vjstj-ctrl/dsh-llamacpp-bridge` → `EastNexus-Dev/dsh-llamacpp-bridge` — owner changed — transfer needs review
- `ftshare-lab/dsh-plugin-acn` → `nonconvex-tech/dsh-plugin-acn` — owner changed — transfer needs review
- `mufanlee/dsh-pikachu-pet` → `lipengdev/dsh-pikachu-pet` — owner changed — transfer needs review
- `tiayahng/dsh-plugins` → `TaiYiang/dsh-plugins` — owner changed — transfer needs review
- `tingaidehua/dsh-deploy-nginx` → `mosenlab/dsh-deploy-nginx` — owner changed — transfer needs review
- `tingaidehua/dsh-deploy-web` → `mosenlab/dsh-deploy-web` — owner changed — transfer needs review
- `tingaidehua/dsh-manage-server` → `mosenlab/dsh-manage-server` — owner changed — transfer needs review
- `hitm-l/dsh-embedded-browser-next` → `LXYCWDMGS/dsh-embedded-browser-next` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `tingaidehua/dsh-frp` → `mosenlab/dsh-frp` — owner changed — transfer needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [Laurent928/dsh-thinking-guard](https://github.com/Laurent928/dsh-thinking-guard) | 5 | 2026-11-23 | 2026-12-05 | Reasoning-loop guard for DeepSeek Harness: detect and cut the placeholder loop that models fall into inside the thinking channel. |
| 2 | [EastNexus-Dev/dsh-llamacpp-bridge](https://github.com/EastNexus-Dev/dsh-llamacpp-bridge) | 4 | 2026-09-27 | 2026-12-05 | DeepSeek Harness plugin: local llama.cpp (llama-server) as a first-class model provider — process/router management, catalog sync with mmproj vision pairing, auto-start, stop-then-load switching, and a sidebar terminal monitor panel. |
| 3 | [akslcw/dsh-negative-ledger](https://github.com/akslcw/dsh-negative-ledger) | 3 | 2026-08-14 | 2026-12-05 | A negative-knowledge ledger for coding agents: records disproven paths with their evidence, warns or denies retries until the evidence changes. Plugin for DeepSeek Harness (DSH). |
| 4 | [HDSDDD/dsh-finance-media-desk](https://github.com/HDSDDD/dsh-finance-media-desk) | 3 | 2026-12-05 | 2026-12-05 | 财经中长视频博主适配的DSH工作台。 |
| 5 | [souvc/dsh-privacy](https://github.com/souvc/dsh-privacy) | 3 | 2026-12-05 | 2026-12-05 | 「项目名遮挡」插件：截图前把侧栏里的工作区项目名、路径显示成 *。 只改屏幕上的显示，不动任何真实数据；关掉开关立刻逐字恢复。 |
| 6 | [Fatfish6657/dsh-plugin-auto-trade](https://github.com/Fatfish6657/dsh-plugin-auto-trade) | 2 | 2026-12-05 | 2026-12-05 | DeepSeek (DSH) 零第三方依赖 A 股专业盯盘与模拟盘插件 · 全市场分页 / 月K放大镜 / 个股基本面 / 情绪轮动与龙虎榜 / 五大RPG职业A/B回测 / MCP护栏 |
| 7 | [hgrh6268-lgtm/dsh-native-video](https://github.com/hgrh6268-lgtm/dsh-native-video) | 2 | 2026-12-04 | 2026-12-05 | Native video input for DeepSeek Harness: real video_url parts for OpenAI-compatible multimodal endpoints (llama.cpp + mmproj, Qwen-VL). 给 DSH 加原生视频视觉。 |
| 8 | [jclikegoodtea/dsh-agent-preset-codex](https://github.com/jclikegoodtea/dsh-agent-preset-codex) | 2 | 2026-12-04 | 2026-12-05 | 给 DeepSeek Harness 增加一个 「Codex 行为版」Agent 预设，选择它以使用codex中的模式进行工作，提示词使用了精简描述，去除了部分codex的专属段落，并非完全相同。Added a "Codex Behavior Edition" Agent preset to DeepSeek Harness, selecting it to work with patterns within codex. The prompts use streamlined descriptions, removing some codex-specific paragraphs. |
| 9 | [shalockcurry-sketch/dsh-study-workbench](https://github.com/shalockcurry-sketch/dsh-study-workbench) | 2 | 2026-12-04 | 2026-12-05 | 把学习流程做成 DSH 插件：五个右侧栏面板、15 个功能开关、7 个学习技能与可移植工作台模板。 |
| 10 | [tianmengsky/dsh-desktop-watchdog](https://github.com/tianmengsky/dsh-desktop-watchdog) | 2 | 2026-12-05 | 2026-12-05 | 专为 Windows 版 DeepSeek Harness Desktop 打造的双进程互守与崩溃自愈插件，解决使用DSH工作时，真人离开后DSH崩溃导致的工作中断、浪费时间的尴尬场景：自动清理崩溃弹窗、秒级重启桌面端、精准续跑中断对话与 Goal，内置零构建可视化设置面板 \| Zero-dependency dual-process crash watchdog for DSH Desktop. |
| 11 | [Toushou-114514/dsh-duckai-free](https://github.com/Toushou-114514/dsh-duckai-free) | 2 | 2026-12-05 | 2026-12-05 | 在DSH里加入Duckai免费提供商：Live Duck.ai模型目录、Live Thinking Tiers和通过本地Duckai2API中继生成的GPT Image 2。 |
| 12 | [199084/dsh-overclock-preset](https://github.com/199084/dsh-overclock-preset) | 1 | 2026-12-03 | 2026-12-05 | 给 DeepSeek Harness 加一个「超频模式」：标准模式的全部工具经由 PTC 模式的 run_code 执行器提供，实测绑定 357 个工具，并把「Token 预算无上限」写进人格提示词。 |
| 13 | [9host-bot/dsh-qianfan](https://github.com/9host-bot/dsh-qianfan) | 1 | 2026-12-05 | 2026-12-05 | Baidu Qianfan LLM provider plugin for DeepSeek Harness (DSH) with multi-account and thinking/vision metadata support |
| 14 | [d3m3nk0/dsh-pet-ru](https://github.com/d3m3nk0/dsh-pet-ru) | 1 | 2026-12-05 | 2026-12-05 | Русская локализация плагина dsh-pet для DeepSeek Harness: каталог перевода + патчер, MIT |
| 15 | [debug-zhang/dsh-ethos](https://github.com/debug-zhang/dsh-ethos) | 1 | 2026-12-05 | 2026-12-05 | Multi-agent orchestration for DeepSeek Harness: roles, gates, evidence. |
| 16 | [Fanqi89/dsh-safe-anything](https://github.com/Fanqi89/dsh-safe-anything) | 1 | 2026-12-05 | 2026-12-05 | safe-anything for DeepSeek Harness: scan code, secrets, mobile/cloud config, vulnerable dependencies and unsafe AI agent setups through MCP tools (mcp__safe-anything__scan), with a bilingual panel, verified one-click install, tool on/off switches and plugin self-update. |
| 17 | [Herdeny/dsh-quickfind](https://github.com/Herdeny/dsh-quickfind) | 1 | 2026-12-05 | 2026-12-05 | DeepSeek Harness 本地聊天搜索：会话内查找、全局标题/正文、拼音全拼/首字母、错字容错、离线 BGE 语义。 \| Local chat search for DeepSeek Harness: in-chat Find, global title/message search, pinyin &amp; initials, fuzzy matching, and offline BGE semantic search. |
| 18 | [HyperCubies/azimuthd](https://github.com/HyperCubies/azimuthd) | 1 | 2026-12-05 | 2026-12-05 | Azimuthd: self-hosted multi-IM (Slack, QQ/OneBot v11) &amp; multi-harness (DeepSeek Harness, Codex) durable control plane for coding agents with SQLite delivery receipts |
| 19 | [hzaeonai/dsh-prompt-polish](https://github.com/hzaeonai/dsh-prompt-polish) | 1 | 2026-12-05 | 2026-12-05 | A sparkle button beside the DSH model selector that rewrites your composer draft into a clearer prompt |
| 20 | [iTanzhao/dsh-d365-agent](https://github.com/iTanzhao/dsh-d365-agent) | 1 | 2026-12-04 | 2026-12-05 | A Dynamics 365 helper that lives inside your assistant: it only acts with your approval, shows its plan before every change, and keeps a record you can check later. |
| 21 | [JackRBlack/dsh-xiaomi-air-purifier](https://github.com/JackRBlack/dsh-xiaomi-air-purifier) | 1 | 2026-12-05 | 2026-12-05 | Control and monitor a Xiaomi air purifier over the local miIO protocol, with a right-sidebar panel, history, and a read-only model probe. |
| 22 | [LanBR-DG/dsh-peak-price](https://github.com/LanBR-DG/dsh-peak-price) | 1 | 2026-12-05 | 2026-12-05 | DSH 插件：会话标题栏右上角显示 DeepSeek 高峰价 / 低谷价与切换倒计时 |
| 23 | [lmx494/dsh-memory-domains](https://github.com/lmx494/dsh-memory-domains) | 1 | 2026-11-26 | 2026-12-05 | DSH plugin · human-curated agent memory as domain-scoped knowledge cards — the AI drafts memory cards from session trajectories, a person approves each one, and every card keeps its source, reviewer and status. |
| 24 | [LXYCWDMGS/dsh-embedded-browser-next](https://github.com/LXYCWDMGS/dsh-embedded-browser-next) | 1 | 2026-12-02 | 2026-12-05 | A browser living inside DeepSeek Harness (DSH): one tab per session, 26 AI tools, plus Sidebar / Float / Real Window human takeover — AI-maintained fork of imroc/dsh-embedded-browser. |
| 25 | [MoYu-YYDS666/dsh-session-token-total](https://github.com/MoYu-YYDS666/dsh-session-token-total) | 1 | 2026-12-05 | 2026-12-05 | 在 DeepSeek Harness 输入框下方显示当前对话的历史累计 token 用量；每会话独立，全局生效，零依赖。Shows cumulative per-session token usage below the DSH composer. |
| 26 | [Octopustank/dsh-scratch-space](https://github.com/Octopustank/dsh-scratch-space) | 1 | 2026-12-05 | 2026-12-05 | 为 DeepSeek Harness 的每个会话提供专属临时工作目录，Agent 的中间文件不再散落各处，并由插件按空闲时间自动清理。Gives every DeepSeek Harness session a dedicated scratch directory so intermediate files stay in one place and are auto-cleaned when idle, instead of being scattered across the system. |
| 27 | [Quan-Robin/dsh-fish-core](https://github.com/Quan-Robin/dsh-fish-core) | 1 | 2026-12-05 | 2026-12-05 | 🐋 面向 DeepSeek Harness (DSH) 的零依赖伴侣人格与三层记忆核心插件｜Zero-dep, local-first SQLite, 1★–5★ memory &amp; 4-graph recall, KV-cache lossless, DeepSeek peak/off-peak billing, Persona Studio &amp; QQ OneBot v11 anti-pollution shield (Win/Linux/macOS/Android). |
| 28 | [raydoomed/dsh-telepathy](https://github.com/raydoomed/dsh-telepathy) | 1 | 2026-12-05 | 2026-12-05 | 心有灵犀：DSH 输入框内联预测，猜你下一句想说什么 |
| 29 | [sheny5954-wq/dsh-theme-bikini-bottom](https://github.com/sheny5954-wq/dsh-theme-bikini-bottom) | 1 | 2026-12-05 | 2026-12-05 | Bikini Bottom theme for the DeepSeek Harness Web GUI: palette, bubbles, fish, and a SpongeBob companion. |
| 30 | [skillful2002/dsh-session-delete](https://github.com/skillful2002/dsh-session-delete) | 1 | 2026-12-05 | 2026-12-05 | 通过侧边栏垃圾桶图标、delete_session 工具和 /delete-session 命令永久删除会话及其存储的事件日志；删除前弹出不可恢复确认框。 |
| 31 | [Stijnus/dsh-composer-snippets](https://github.com/Stijnus/dsh-composer-snippets) | 1 | 2026-12-05 | 2026-12-05 | Reusable prompt, command, and example snippets for the DeepSeek Harness composer: insert Markdown snippets from the / menu or a short trigger. |
| 32 | [Sumtudou/dsh-touchbar](https://github.com/Sumtudou/dsh-touchbar) | 1 | 2026-11-30 | 2026-12-05 | Put DeepSeek Harness session status, tokens, live spend and balance on the MacBook Pro Touch Bar. Universal macOS app + DSH plugin. |
| 33 | [weilifox/dsh-Rill-industrial-skin](https://github.com/weilifox/dsh-Rill-industrial-skin) | 1 | 2026-11-16 | 2026-12-05 | 工业电子风 DeepSeek Harness 皮肤：全直角、深蓝工作区、白字、鲸鱼字标、五套低饱和配色、可调壁纸与毛玻璃 · Industrial-electronics skin for DSH |
| 34 | [wwt715/dsh-ui-kit-select](https://github.com/wwt715/dsh-ui-kit-select) | 1 | 2026-12-05 | 2026-12-05 | 对话栏 UI 组件库选择器：选一次，把该组件库的写法约束作为常驻规则注入系统提示词 |
| 35 | [Xujiayao/dsh-openai-responses-search](https://github.com/Xujiayao/dsh-openai-responses-search) | 1 | 2026-12-05 | 2026-12-05 | 为 DeepSeek Harness (DSH) 添加 OpenAI Responses 原生联网搜索 / Adds native OpenAI Responses web search to DeepSeek Harness (DSH) |
| 36 | [XunBai/dsh-skill-manager](https://github.com/XunBai/dsh-skill-manager) | 1 | 2026-12-05 | 2026-12-05 | Every DSH skill lives in one store and is enabled by junction links — no copies, no moves. 技能真身集中 + 链接启用的 DSH 技能管理器（面板 + Agent 工具）。 |
| 37 | [yuanmu8/dsh-yuanmu-douyin-workbench](https://github.com/yuanmu8/dsh-yuanmu-douyin-workbench) | 1 | 2026-12-05 | 2026-12-05 | 抖音运营工作台 · DeepSeek Harness 插件：侧边栏面板，扫码登录抖音开放 CLI，作品/收藏数据、文稿查看，一键把拆解/热点/对标/复盘任务交给 huashu-douyin-kit 会话 |
| 38 | [ZjzMisaka/dsh-meeting](https://github.com/ZjzMisaka/dsh-meeting) | 1 | 2026-12-05 | 2026-12-05 | 线下会议插件：麦克风录音、屏幕浮窗实时多语字幕、带说话人标签的转写，以及可点回原文的会议纪要。 |
| 39 | [16bh/dsh-plugin-release-console](https://github.com/16bh/dsh-plugin-release-console) | 0 | 2026-12-05 | 2026-12-05 | 在 DSH 侧边栏巡检、提交并发布本地 DSH 插件的发布台 |
| 40 | [1shenhan/dsh-mmd-pet](https://github.com/1shenhan/dsh-mmd-pet) | 0 | 2026-12-03 | 2026-12-05 | Dock an MMD (PMX) character in the DeepSeek Harness right sidebar - spring-bone hair and skirt, expressions resolved per model, .vmd dances, plus an approval-gated MMD production agent preset. |
| 41 | [439436269-ctrl/dsh-baton](https://github.com/439436269-ctrl/dsh-baton) | 0 | 2026-12-05 | 2026-12-05 | Three next-step candidates above the composer for DeepSeek Harness: Tab to take one, and Baton learns your voice. |
| 42 | [911638091/dsh-easyconnect-manager](https://github.com/911638091/dsh-easyconnect-manager) | 0 | 2026-12-05 | 2026-12-05 | 一个用于管理本机深信服 EasyConnect VPN 的 DeepSeek Harness 插件。 |
| 43 | [965555/dsh-token-saver](https://github.com/965555/dsh-token-saver) | 0 | 2026-11-29 | 2026-12-05 | 一款 DeepSeek Harness (dsh) 插件，在超长的工具结果送达模型前进行裁剪，以节省 token。 |
| 44 | [Aaronlan2/dsh-image-merge](https://github.com/Aaronlan2/dsh-image-merge) | 0 | 2026-12-05 | 2026-12-05 | Collage control for the DeepSeek Harness composer: arrange, caption, and merge images, then download, copy, or insert the result. |
| 45 | [adorable520665/dsh-session-branch](https://github.com/adorable520665/dsh-session-branch) | 0 | 2026-12-04 | 2026-12-05 | Fork a DeepSeek Harness session into parallel child conversations, shown as a collapsible tree. |
| 46 | [aestheticses/k-boost-cmyk](https://github.com/aestheticses/k-boost-cmyk) | 0 | 2026-12-04 | 2026-12-05 | 增强黑版（GCR）的 RGB/CMYK → Japan Color 2001 Coated 印刷 CMYK 工具：单色黑为主+少量 CMY，ΔE&lt;1.5，降 TAC，含 DSH 技能（skill）与 Windows exe |
| 47 | [Ahjol-XDN/dsh-tts-baidu](https://github.com/Ahjol-XDN/dsh-tts-baidu) | 0 | 2026-12-05 | 2026-12-05 | 用百度语音合成朗读 DeepSeek Harness 助手回复的 DSH 插件（免 AppID / API Key） |
| 48 | [Ajiu-yo/dsh-trae-bridge](https://github.com/Ajiu-yo/dsh-trae-bridge) | 0 | 2026-12-05 | 2026-12-05 | 如果你想用dsh生成完美提示词然后粘贴给trae来生成相应代码，我觉得你能用到它。免于手动复制粘贴，让dsh直接操作trae。 |
| 49 | [alvenstar/dsh-voice](https://github.com/alvenstar/dsh-voice) | 0 | 2026-12-05 | 2026-12-05 | Voice conversation plugin for DeepSeek Harness: hands-free turns, barge-in, pause/resume, local Windows TTS |
| 50 | [Ambulr/dsh-soda-download-radar](https://github.com/Ambulr/dsh-soda-download-radar) | 0 | 2026-12-05 | 2026-12-05 | DSH 下载雷达：跟着 DSH 里的下载任务报进度（百分比 / MB-MB / 速度），慢速报警并按域名建议换镜像；顶部进度条与会话提醒双模式，设置页可改阈值且立即生效。 |
| 51 | [Ambulr/dsh-soda-github-upload](https://github.com/Ambulr/dsh-soda-github-upload) | 0 | 2026-12-05 | 2026-12-05 | 给 DeepSeek Harness 用的 GitHub 上传 skill：PAT 认证、API 建仓、推前查密钥 / 隐私 / 大文件，附中文经 API 变问号、中文文件名被 ls-files 转义静默漏扫这些坑。 |
| 52 | [Ambulr/dsh-soda-price-radar](https://github.com/Ambulr/dsh-soda-price-radar) | 0 | 2026-12-05 | 2026-12-05 | Multi-platform shopping price radar skill for DeepSeek Harness (JD / Taobao / Manmanbuy) |
| 53 | [Ambulr/dsh-soda-restore](https://github.com/Ambulr/dsh-soda-restore) | 0 | 2026-12-05 | 2026-12-05 | 给 DSH 用的记忆与工作区自检工具箱：记忆体检、会话归档与总结命名、硬编码路径检查、版本对账、社区市场 PR 跟进 —— 一条 selfcheck 跑全套。 |
| 54 | [API4ward/dsh-gold](https://github.com/API4ward/dsh-gold) | 0 | 2026-12-05 | 2026-12-05 | Gold quotes plugin for DeepSeek Harness: live quotes and a chart from your own MetaTrader 5 mt5-serve service. |
| 55 | [API4ward/dsh-weather](https://github.com/API4ward/dsh-weather) | 0 | 2026-12-05 | 2026-12-05 | Weather forecast plugin for DeepSeek Harness: current weather and a 7-day forecast by city from Open-Meteo. |
| 56 | [ardesp0630/dsh-continue-button](https://github.com/ardesp0630/dsh-continue-button) | 0 | 2026-12-05 | 2026-12-05 | DSH 输入框「继续」按钮插件：一键续跑，不用每次手打「继续」 |
| 57 | [ArstraOBY/dsh-cyberpunk-style](https://github.com/ArstraOBY/dsh-cyberpunk-style) | 0 | 2026-12-05 | 2026-12-05 | Cyberpunk 2077 / Night City theme for the DeepSeek Harness Web UI, with a 35-switch settings console and per-panel zoom. |
| 58 | [artbnjk/dsh-github-console](https://github.com/artbnjk/dsh-github-console) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin |
| 59 | [ASD-2233996/dsh-auto-context](https://github.com/ASD-2233996/dsh-auto-context) | 0 | 2026-12-05 | 2026-12-05 | context-manager：装上就忘的上下文管理。零界面、零操作、零打扰——自动精简、自动归档、自动提炼信息库，让上下文占用一直保持在低位。面向 AI 时代的设计：不写死规则，把精简决策交给模型；越强的模型，效果越好。DeepSeek Harness 插件，在 DSH 0.2.1-rc.2 上测试。 |
| 60 | [atorber/dsh-ctxirang-token-hub](https://github.com/atorber/dsh-ctxirang-token-hub) | 0 | 2026-11-27 | 2026-12-05 | 星辰TokenHub — 将天翼云 Token Plan 个人版/企业版接入为 DSH 可选模型的插件 |
| 61 | [atorber/dsh-model-smart-switch](https://github.com/atorber/dsh-model-smart-switch) | 0 | 2026-12-05 | 2026-12-05 | DSH 插件：当前模型请求失败时按顺序自动切换到备选模型（支持多个、推理强度选择、按对话开关） |
| 62 | [baixiaoyin666/dsh-skill-manager](https://github.com/baixiaoyin666/dsh-skill-manager) | 0 | 2026-12-05 | 2026-12-05 | DSH 技能管理大全：按来源分级浏览、启停、创建、导入、编辑、删除技能 |
| 63 | [bigfatdsh/dsh-task-progress](https://github.com/bigfatdsh/dsh-task-progress) | 0 | 2026-12-05 | 2026-12-05 | 在 DeepSeek Harness 网页端显示单次请求的完成度估计（输入框上方的进度条） |
| 64 | [BioAIEvolu/dsh-pane-find](https://github.com/BioAIEvolu/dsh-pane-find) | 0 | 2026-11-20 | 2026-12-05 | Find-in-page search for DeepSeek Harness: Ctrl+F across conversation, sidebar and right panel, with highlight navigation, draggable memory panel, composer history recall and message tools. |
| 65 | [Camus2001/dsh-pet-blivechat](https://github.com/Camus2001/dsh-pet-blivechat) | 0 | 2026-12-05 | 2026-12-05 | B站直播间弹幕 → dsh-pet 点评插件：只读弹幕、四层回避、仅本机。 |
| 66 | [Casperpor/caldav-calendar](https://github.com/Casperpor/caldav-calendar) | 0 | 2026-12-05 | 2026-12-05 | Android CalDAV calendar client (Kotlin + Jetpack Compose) |
| 67 | [chen731215-dev/dsh-tavern-v3](https://github.com/chen731215-dev/dsh-tavern-v3) | 0 | 2026-12-02 | 2026-12-05 | DeepSeek Harness Tavern 三合一插件 v3：角色卡 / 世界书 / 写作预设 / 人设 / MUV-ERA 变量表 / 记忆总结（整合原 dsh-muv-engine 与 dsh-muv-table） |
| 68 | [chinaantonyfeng/dsh-pi-tower](https://github.com/chinaantonyfeng/dsh-pi-tower) | 0 | 2026-12-05 | 2026-12-05 | PI TOWER（派塔台）：在一个界面里调用 Claude Code / Codex / Hermes / Pi / OpenClaw / OpenCode / MiniMax Code，交付产物可直接预览。DeepSeek Harness（DSH）第三方插件，MIT 开源。 |
| 69 | [CilaWaller/dsh-workspace-archive-age](https://github.com/CilaWaller/dsh-workspace-archive-age) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness plugin: one-click archive/restore for workspace conversations, with an idle-age threshold set per workspace. |
| 70 | [cndoin/dsh-douyin-cli](https://github.com/cndoin/dsh-douyin-cli) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness (DSH) plugin for Douyin official douyin-open-cli with 7 Agent tools, one-click QR login UI, and live run monitor |
| 71 | [COCOP1l0t/dsh-resource-monitor](https://github.com/COCOP1l0t/dsh-resource-monitor) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin: a header box and detail panel showing this host CPU, memory, disk, network, storage and top processes, plus the last minute of model request RPM and health. |
| 72 | [cogito0823/dsh-video-reel](https://github.com/cogito0823/dsh-video-reel) | 0 | 2026-12-05 | 2026-12-05 | Reel — a seekable video preview player for the DeepSeek Harness right sidebar (Range streaming over an authenticated local route). |
| 73 | [Cohen2514/dsh-plugin-gardener](https://github.com/Cohen2514/dsh-plugin-gardener) | 0 | 2026-12-05 | 2026-12-05 | Plugin relationship memory for DSH: biweekly discovery + monthly hygiene, local and read-only. |
| 74 | [CuteMangogo/dsh-archive-cleanup](https://github.com/CuteMangogo/dsh-archive-cleanup) | 0 | 2026-12-05 | 2026-12-05 | Safety-first AI-assisted session archive cleanup plugin (Windows Recycle Bin only) for DeepSeek Harness |
| 75 | [CuteMangogo/dsh-lit-search](https://github.com/CuteMangogo/dsh-lit-search) | 0 | 2026-12-05 | 2026-12-05 | Academic literature search, controlled browser watcher, and deduplicated reading-list plugin for DeepSeek Harness |
| 76 | [CuteMangogo/dsh-workspace-chat](https://github.com/CuteMangogo/dsh-workspace-chat) | 0 | 2026-12-05 | 2026-12-05 | Same-workspace multi-agent group chat and session coordination plugin for DeepSeek Harness |
| 77 | [cylee-design/dsh-moyu-ticker](https://github.com/cylee-design/dsh-moyu-ticker) | 0 | 2026-12-05 | 2026-12-05 | DSH 摸鱼看盘插件：查看链上合约价格，方便上班看盘。侧边栏一行小字，0 token、60 秒刷新。 |
| 78 | [D2336074275/dsh-screen-pet](https://github.com/D2336074275/dsh-screen-pet) | 0 | 2026-12-05 | 2026-12-05 | DSH desktop plugin: screen peek, playful touch, pet roam |
| 79 | [dalishuishou1528/dsh-plugin-yinshu](https://github.com/dalishuishou1528/dsh-plugin-yinshu) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin: mask audit files for external AI, then restore real values from a local encrypted vault (Yinshu). |
| 80 | [DeepMiner-cold/dsh-live-clock](https://github.com/DeepMiner-cold/dsh-live-clock) | 0 | 2026-12-05 | 2026-12-05 | Inject the live current time into DeepSeek Harness context on every turn. |
| 81 | [devwangxiaogang/dsh-song-landscape](https://github.com/devwangxiaogang/dsh-song-landscape) | 0 | 2026-11-29 | 2026-12-05 | 宋画清供 · DeepSeek Harness 桌面版宋画山水皮肤 |
| 82 | [dieWehmut/dsh-market-automation](https://github.com/dieWehmut/dsh-market-automation) | 0 | 2026-12-05 | 2026-12-05 | Immediate dshmarket operations and scheduled compatible updates for DeepSeek Harness |
| 83 | [dieWehmut/dsh-summary-relay](https://github.com/dieWehmut/dsh-summary-relay) | 0 | 2026-12-05 | 2026-12-05 | Explicit, immutable summary sharing between DeepSeek Harness hosts over LAN |
| 84 | [dieWehmut/dsh-wechat-curator](https://github.com/dieWehmut/dsh-wechat-curator) | 0 | 2026-12-05 | 2026-12-05 | Read-only WeChat public-account article curation with optional OneBot delivery for DeepSeek Harness |
| 85 | [dieWehmut/dsh-xhs-curator](https://github.com/dieWehmut/dsh-xhs-curator) | 0 | 2026-12-05 | 2026-12-05 | Xiaohongshu note selection and opt-in OneBot delivery for DeepSeek Harness |
| 86 | [DrMaks22/dsh-tinyasr](https://github.com/DrMaks22/dsh-tinyasr) | 0 | 2026-12-05 | 2026-12-05 | Offline Russian and English dictation for DeepSeek Harness through the local tinyasr recognizer |
| 87 | [Eason-22/dsh-tool-visibility](https://github.com/Eason-22/dsh-tool-visibility) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin that narrows the tool list your model sees down to the tools you tick in the settings page, cutting per-turn token cost while every hidden tool stays callable. |
| 88 | [EasyJoy-Technologies/omnifire-dsh-plugin](https://github.com/EasyJoy-Technologies/omnifire-dsh-plugin) | 0 | 2026-12-05 | 2026-12-05 | OmniFire plugin for DeepSeek Harness (dsh): draft, schedule and publish social media posts, reply to comments and reviews, and track results. |
| 89 | [edanko/dsh-crew](https://github.com/edanko/dsh-crew) | 0 | 2026-12-05 | 2026-12-05 | Crew: a Lead conversation that hires named specialists, runs their work in real DeepSeek Harness sessions, and keeps a calm board of what needs you. |
| 90 | [edanko/dsh-kartta](https://github.com/edanko/dsh-kartta) | 0 | 2026-12-04 | 2026-12-05 | kartta code-graph navigation for DeepSeek Harness: symbol, call, reference, implementation, importer and impact questions go through the kartta MCP server, and everything else stays on grep, glob and read. |
| 91 | [ElonGu/dsh-timebox](https://github.com/ElonGu/dsh-timebox) | 0 | 2026-12-05 | 2026-12-05 | Minimal timebox for the DSH workspace: task queue, focus/break countdown with auto-switch, per-task stats, quick-capture ideas. |
| 92 | [ETC-yekong/dsh-shared-sessions](https://github.com/ETC-yekong/dsh-shared-sessions) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness (DSH) 双系统共享工作区插件：Windows + Linux 共享同一份会话数据，自动翻译两种系统的工作目录路径写法。Dual-boot shared-data plugin for DeepSeek Harness (DSH): one set of sessions across Windows and Linux shared volumes, with automatic path translation between the two OSes. |
| 93 | [euclase2333/dsh-cost](https://github.com/euclase2333/dsh-cost) | 0 | 2026-12-05 | 2026-12-05 | Per-turn token cost popover for DeepSeek Harness |
| 94 | [feely0208/dsh-legal-committee](https://github.com/feely0208/dsh-legal-committee) | 0 | 2026-12-05 | 2026-12-05 | 深鲸法律专委工作台：23 个全国律协专业委员会 × 5 类任务，确定性生成任务清单、分工建议、季度排期与交付物清单，导出 Markdown + CSV |
| 95 | [FiaMMeta/dsh-conversation-admin](https://github.com/FiaMMeta/dsh-conversation-admin) | 0 | 2026-12-05 | 2026-12-05 | DSH 插件：在 DeepSeek Harness 中移动对话到其他工作区、永久删除对话，并保存可复用存档以便重新导入。Move conversations between workspaces, delete them permanently, and keep reusable archives. |
| 96 | [flairamos/dsh-session-del](https://github.com/flairamos/dsh-session-del) | 0 | 2026-11-07 | 2026-12-05 | DeepSeek Harness plugin: delete archived Sessions and stale scratch files through a restorable trash. |
| 97 | [flyer103/dsh-cost-view](https://github.com/flyer103/dsh-cost-view) | 0 | 2026-12-05 | 2026-12-05 | Cost view for the DeepSeek Harness Web GUI: prices the session's four token buckets with a model price table and compares routes on the same usage. |
| 98 | [flyer103/dsh-kian](https://github.com/flyer103/dsh-kian) | 0 | 2026-12-05 | 2026-12-05 | Kian conversation panel for the DSH Web GUI |
| 99 | [foxfish-bfk/dsh-global-rules](https://github.com/foxfish-bfk/dsh-global-rules) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin: keep standing rules in a sidebar panel and inject the enabled ones into the system prompt of every session and sub-agent. |
| 100 | [frederico-kluser/dsh-plugin-btw](https://github.com/frederico-kluser/dsh-plugin-btw) | 0 | 2026-12-04 | 2026-12-05 | Ask a side question with /btw: it sees the whole conversation, uses no tools, writes nothing to the session and never interrupts the agent. |
| 101 | [FuLuTang/dsh-task-discovery](https://github.com/FuLuTang/dsh-task-discovery) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness plugin: proactive next-step suggestions above the chat input, discovered from your channels (mail, GitHub, CLIs, unfinished conversations). |
| 102 | [fuqiang-lab/dsh-atom-memory](https://github.com/fuqiang-lab/dsh-atom-memory) | 0 | 2026-12-05 | 2026-12-05 | Long-term memory plugin for DeepSeek Harness, backed by the Agent Memory System (AMS): recall, rule-based capture, memory tools and a Memory settings page. |
| 103 | [geluoruixilan444-jpg/dsh-liftoff](https://github.com/geluoruixilan444-jpg/dsh-liftoff) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness 启动动画覆盖层：零素材、零依赖、零构建，三种预设，点击即跳过。A zero-asset boot animation overlay for DeepSeek Harness. |
| 104 | [gif156359098/dsh-plugins](https://github.com/gif156359098/dsh-plugins) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin monorepo: input history, model seat, quick phrases, session navigation, subagent info, subagent models, turn status |
| 105 | [greatColin/dsh-prompt-manager](https://github.com/greatColin/dsh-prompt-manager) | 0 | 2026-12-01 | 2026-12-05 | Browse and edit the AGENTS.md chain and skills that reach the model context, per workspace — a Settings page for DeepSeek Harness |
| 106 | [greatColin/dsh-quota-panel](https://github.com/greatColin/dsh-quota-panel) | 0 | 2026-11-17 | 2026-12-05 | Floating quota card for DeepSeek Harness: OpenCode Go, MiniMax Token Plan, and any GET-based plan by template. |
| 107 | [greatColin/dsh-screenshot-tool](https://github.com/greatColin/dsh-screenshot-tool) | 0 | 2026-11-10 | 2026-12-05 | Region screenshot for the DeepSeek Harness composer: pick on the real screen, annotate, then pin, copy or send. |
| 108 | [greatColin/dsh-token-usage](https://github.com/greatColin/dsh-token-usage) | 0 | 2026-11-25 | 2026-12-05 | Hourly token usage per session and workspace for DeepSeek Harness, read from local session logs. |
| 109 | [hahaandxixi/dsh-skill-autoevolve](https://github.com/hahaandxixi/dsh-skill-autoevolve) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin: track real skill usage and apply controlled model-generated improvements with eval, backup, and rollback. |
| 110 | [haryai-com/dsh-plugin-haryai](https://github.com/haryai-com/dsh-plugin-haryai) | 0 | 2026-12-05 | 2026-12-05 | Seedance video and image generation for DeepSeek Harness, through HaryAI |
| 111 | [HelloTianxu/dsh-session-handoff](https://github.com/HelloTianxu/dsh-session-handoff) | 0 | 2026-11-17 | 2026-12-05 | Lightweight Session continuation plugin for DeepSeek Harness — zero full-history prefill, zero event-log bloat, lossless local archive pointers |
| 112 | [huangharen/dsh-turn-chime](https://github.com/huangharen/dsh-turn-chime) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness bundle: plays a short chime when a task finishes, with its own picker under Settings (22 synthesised voices). |
| 113 | [HydronPlus/dsh-usage-bar](https://github.com/HydronPlus/dsh-usage-bar) | 0 | 2026-12-05 | 2026-12-05 | Show cumulative billed input tokens in the DSH session header. 在 DSH 会话顶部显示累计计费输入 token。 |
| 114 | [Hyna-hla/dsh-doc-atlas](https://github.com/Hyna-hla/dsh-doc-atlas) | 0 | 2026-12-05 | 2026-12-05 | Verified cross-file architecture, spec-vs-code conflict &amp; living-document diagram workbench (.dshatlas) with zero-token drift healing for DSH. |
| 115 | [hyper-open/dsh-notify](https://github.com/hyper-open/dsh-notify) | 0 | 2026-12-05 | 2026-12-05 | DSH host plugin: push an IM (Feishu) notification when a session awaits you (tool approval / ask_user_question) or a task-board task reaches review/blocked. Configurable in DSH Settings → 通知; watches DSH's native session + domain/changed events. |
| 116 | [jiuye335/dsh-bot-group-chat](https://github.com/jiuye335/dsh-bot-group-chat) | 0 | 2026-12-05 | 2026-12-05 | 把已有的 dsh-bot 机器人拉进一个聊天群：@ 谁，谁就真实执行一次任务，运行报告回流到群里。 |
| 117 | [Joe-zhouman/dsh-memory](https://github.com/Joe-zhouman/dsh-memory) | 0 | 2026-12-05 | 2026-12-05 | 给 DeepSeek Harness 的工作区级长期记忆插件：.agents/memory 索引注入 + 行/字节/token 上限护栏 |
| 118 | [Junan-X/dsh-kunkun](https://github.com/Junan-X/dsh-kunkun) | 0 | 2026-11-16 | 2026-12-05 | DSH 皮肤插件 |
| 119 | [kbaihzj/dsh-jiandu-usage](https://github.com/kbaihzj/dsh-jiandu-usage) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness sidebar plugin that shows Jiandu API balance, usage and request volume |
| 120 | [KK-SUPERstar/dsh-email-Bot](https://github.com/KK-SUPERstar/dsh-email-Bot) | 0 | 2026-12-05 | 2026-12-05 | Email bridge for existing DeepSeek Harness workspace sessions using IMAP and SMTP. |
| 121 | [kuailj1117-eng/dsh-taskbar-reveal](https://github.com/kuailj1117-eng/dsh-taskbar-reveal) | 0 | 2026-12-05 | 2026-12-05 | 全屏 dsh 下也能用鼠标唤出 Windows 任务栏的插件：你在dsh是不是鼠标无法触发电脑状态栏，导致每次都需要按win来显示，装了这个即使在dsh也可触发隐藏任务栏 |
| 122 | [Kun-Fox/dsh-foxy-game](https://github.com/Kun-Fox/dsh-foxy-game) | 0 | 2026-11-11 | 2026-12-05 | Foxy 游戏陪玩插件（未完全测试，自用测试版） |
| 123 | [Kun-Fox/dsh-foxy-oopz](https://github.com/Kun-Fox/dsh-foxy-oopz) | 0 | 2026-11-09 | 2026-12-05 | Foxy OOPZ 插件（未完全测试，自用测试版） |
| 124 | [Kun-Fox/dsh-foxy-weibo](https://github.com/Kun-Fox/dsh-foxy-weibo) | 0 | 2026-11-07 | 2026-12-05 | Foxy 微博插件（只读安全；评论/回复类操作有账号风控风险） |
| 125 | [Laniakea5C/dsh-comfyui-canvas-control](https://github.com/Laniakea5C/dsh-comfyui-canvas-control) | 0 | 2026-12-05 | 2026-12-05 | Give an agent your real ComfyUI canvas — the graph on screen, not the /prompt API. It wires, renames, tidies, batch-runs and hands the results back while you keep working in the same graph. 41 DSH tools · 36-tool MCP server · bundled agent skill. |
| 126 | [Lantean270/dsh-mindmap](https://github.com/Lantean270/dsh-mindmap) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin: a live, draggable node map of every step the agent takes in a session — with jump-back-to-that-turn. |
| 127 | [liangyouyiji-dev/dsh-jnbox](https://github.com/liangyouyiji-dev/dsh-jnbox) | 0 | 2026-12-05 | 2026-12-05 | 让 DeepSeek Harness 智能体通过锦囊匣查找业务连接器、运行已授权的流程，并在工作台核对结果。 |
| 128 | [lightporta/dsh-auto-model](https://github.com/lightporta/dsh-auto-model) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness plugin: an Auto model router in the model picker — per-request model selection by task complexity, task type and speed/cost bias. |
| 129 | [LilisTech/dsh-sidebar-quote](https://github.com/LilisTech/dsh-sidebar-quote) | 0 | 2026-12-05 | 2026-12-05 | Quote and comment on the document open in the DSH right Sidebar, and drop the citation into the composer as a clickable pill. |
| 130 | [lingda-ai/dsh-plugin-skyport-kit](https://github.com/lingda-ai/dsh-plugin-skyport-kit) | 0 | 2026-12-05 | 2026-12-05 | 空港套件元包：一条命令装齐空港/黑匣子/航油/机库/账本五个面板（DSH bundle） |
| 131 | [lininghuangdi/dsh-ppt-de-ai](https://github.com/lininghuangdi/dsh-ppt-de-ai) | 0 | 2026-12-05 | 2026-12-05 | ppt-去ai味 — DeepSeek Harness 技能插件：禁用卡片/阴影/渐变/胶囊标签，改用留白、细线、非对称网格做提案级排版 |
| 132 | [lipeng12135-lang/dsh-wake-word](https://github.com/lipeng12135-lang/dsh-wake-word) | 0 | 2026-12-05 | 2026-12-05 | 唤醒词语音输入插件：喊一句「小木」接着说，转写后自动写进输入框并发送。Wake-word voice input for DeepSeek Harness. |
| 133 | [lipengdev/dsh-pikachu-pet](https://github.com/lipengdev/dsh-pikachu-pet) | 0 | 2026-11-08 | 2026-12-05 | Unofficial fan-made Pikachu desktop pet plugin for the DeepSeek Harness Web GUI. |
| 134 | [LISHUANGXI1412/dsh-advisor-mode](https://github.com/LISHUANGXI1412/dsh-advisor-mode) | 0 | 2026-12-05 | 2026-12-05 | Advisor mode for DeepSeek Harness: a stronger model reviews the running agent and injects actionable guidance, with event-driven triggers, failure backoff and a MiniMax-first provider registry. |
| 135 | [liu203569820-cpu/dsh-hotspot-collector](https://github.com/liu203569820-cpu/dsh-hotspot-collector) | 0 | 2026-12-05 | 2026-12-05 | 在 DeepSeek Harness（DSH）桌面端采集多平台热点、读原帖和评论，用本地 SQLite 整理需求线索。 |
| 136 | [liu203569820-cpu/solo-cockpit](https://github.com/liu203569820-cpu/solo-cockpit) | 0 | 2026-12-05 | 2026-12-05 | 让 Codex、Antigravity 等桌面原会话在同一工作台讨论、分工和独立验收。 |
| 137 | [lmx494/dsh-ai-review](https://github.com/lmx494/dsh-ai-review) | 0 | 2026-12-02 | 2026-12-05 | DSH plugin · independent code review by a different model family — the ai_review tool hands your code, docs or plan to a judge model from another family, with a rubric, line-numbered evidence, deterministic quote verification and a structured verdict. |
| 138 | [lzymellk/dsh-term](https://github.com/lzymellk/dsh-term) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness 插件 —— 多标签 SSH 终端（WindTerm 风格），支持多连接、分组、私钥/密码、编码切换 |
| 139 | [M1ser1es/dsh-recycle-center](https://github.com/M1ser1es/dsh-recycle-center) | 0 | 2026-12-05 | 2026-12-05 | DSH 插件：把会话删进 Windows 回收站，7 天内可一键恢复 |
| 140 | [mahmadali91/dsh-google-workspace](https://github.com/mahmadali91/dsh-google-workspace) | 0 | 2026-12-05 | 2026-12-05 | Google Docs, Sheets, Gmail, Calendar, Tasks, Contacts and Drive tools for DeepSeek Harness (dsh plugin, own OAuth flow). |
| 141 | [makhukovdima-creator/dsh-brave-browser](https://github.com/makhukovdima-creator/dsh-brave-browser) | 0 | 2026-12-05 | 2026-12-05 | Brave on tap for DeepSeek Harness: one-shot screenshots of any URL and a live CDP session the agent can drive, all in a throwaway profile that never touches yours. |
| 142 | [makhukovdima-creator/dsh-window-shot](https://github.com/makhukovdima-creator/dsh-window-shot) | 0 | 2026-12-05 | 2026-12-05 | Screenshot tool for DeepSeek Harness: capture the app window or the whole screen into a PNG, show it to the agent, and keep the last shots one click away. |
| 143 | [maqianyuezzz/dsh-painted-realm](https://github.com/maqianyuezzz/dsh-painted-realm) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness (DSH) 桌面端社区外观美化插件：5 套主题 × 昼夜双模式、4 套全窗沉浸画风、6 种对话背景、侧边栏磨砂定制与像素吉祥物。零侵入注入、不修改官方程序文件、一键熔断即时还原。代码 MIT 开源；吉祥物素材 CC BY-NC-SA 4.0（禁止商用）。 |
| 144 | [MaxDisplayName/dsh-my-projects](https://github.com/MaxDisplayName/dsh-my-projects) | 0 | 2026-12-05 | 2026-12-05 | 一个放在DeepSeek Harness左侧栏的个人项目助手，用来集中管理你选定的项目根目录下的所有项目，并把它们和 Obsidian 知识库里的项目笔记对上号。 |
| 145 | [MaxFantastic/dsh-plugins](https://github.com/MaxFantastic/dsh-plugins) | 0 | 2026-12-04 | 2026-12-05 | DeepSeek Harness (DSH) 社区与自研插件 Monorepo：支持 Release .tgz 直装、零构建 ESM 与余额峰谷圆环组件。 |
| 146 | [MaximeMET/dsh-ui-font-scale](https://github.com/MaximeMET/dsh-ui-font-scale) | 0 | 2026-12-05 | 2026-12-05 | 让 DSH 的界面文字、行高和小控件整体放大一档，支持 100%–120%，不改变会话正文。 |
| 147 | [mctheend/dsh-project-folders](https://github.com/mctheend/dsh-project-folders) | 0 | 2026-12-05 | 2026-12-05 | Give every project its own folder in the workspace.Prevent the Agent from scattering files all over the workspace. 给每一个项目一个文件夹，防止Agent将文件在工作区拉得到处都是。 |
| 148 | [MEALSEA/dsh-prompt-enhance](https://github.com/MEALSEA/dsh-prompt-enhance) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness plugin: one-click prompt improvement with preview-and-apply, model selection, theme and language aware. |
| 149 | [mikuuuuuue/dsh-minimaxcode](https://github.com/mikuuuuuue/dsh-minimaxcode) | 0 | 2026-12-05 | 2026-12-05 | 仿 MiniMax Code 右侧信息条样式的 DeepSeek Harness 插件 |
| 150 | [mjyoke1111/dsh-workbuddy-pro](https://github.com/mjyoke1111/dsh-workbuddy-pro) | 0 | 2026-12-05 | 2026-12-05 | Smart multi-account WorkBuddy and CodeBuddy provider for DeepSeek Harness (Desktop, Web, CLI, DSH-Go): credit-expiry routing, scoped cooldowns, telemetry, and mobile console. |
| 151 | [moldkey/dsh-ops-workbench](https://github.com/moldkey/dsh-ops-workbench) | 0 | 2026-11-13 | 2026-12-05 | DSH Ops Workbench (AI Baota) — site health/SEO/GEO/security checks, real traffic, snapshot -&gt; deploy -&gt; rollback with auto-recovery. 21 tools, 1 skill. |
| 152 | [mosenlab/dsh-deploy-nginx](https://github.com/mosenlab/dsh-deploy-nginx) | 0 | 2026-10-12 | 2026-12-05 | DSH plugin: nginx site base, TLS status, safe reload for ops portal |
| 153 | [mosenlab/dsh-deploy-web](https://github.com/mosenlab/dsh-deploy-web) | 0 | 2026-10-12 | 2026-12-05 | DSH plugin: publish /app/&lt;slug&gt;/ and /demo/&lt;slug&gt;/ static or proxy sites |
| 154 | [mosenlab/dsh-frp](https://github.com/mosenlab/dsh-frp) | 0 | 2026-10-12 | 2026-12-05 | DEPRECATED: moved to https://github.com/tingaidehua/plugin-frp |
| 155 | [mosenlab/dsh-manage-server](https://github.com/mosenlab/dsh-manage-server) | 0 | 2026-10-12 | 2026-12-05 | DSH plugin: server summary, alerts, read-only security baseline |
| 156 | [muhib-karim/dsh-auto-resume](https://github.com/muhib-karim/dsh-auto-resume) | 0 | 2026-12-05 | 2026-12-05 | Automatically resume interrupted DSH conversations and re-arm active /goal runs after engine restarts across Desktop, Web, CLI, and DSH-Go (8 languages). |
| 157 | [MUzyx/dsh-work-gate](https://github.com/MUzyx/dsh-work-gate) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin: veto construction when the agent is doing a whole task itself instead of delegating. |
| 158 | [Namiyau/dsh-execution-mode](https://github.com/Namiyau/dsh-execution-mode) | 0 | 2026-12-03 | 2026-12-05 | 继续，继续，继续~我不懂，你看着弄！Three independent switches for DeepSeek Harness: where the agent works (5), how much it asks (4), how much it talks (2). |
| 159 | [newreport/dsh-next-session-kit](https://github.com/newreport/dsh-next-session-kit) | 0 | 2026-12-05 | 2026-12-05 | Permanently delete archived sessions from the DeepSeek Harness web GUI (purges local session log and projection cache). |
| 160 | [Ni-ShuWu/dsh-brutal](https://github.com/Ni-ShuWu/dsh-brutal) | 0 | 2026-11-28 | 2026-12-05 | DeepSeek Harness Web&amp;App 的粗野主义风格的机能主题 |
| 161 | [Noah-Liu-Xue/dsh-plugin-local-console](https://github.com/Noah-Liu-Xue/dsh-plugin-local-console) | 0 | 2026-12-05 | 2026-12-05 | Read-only DSH console plugin skeleton for a local service: bounded snapshot tool, same-origin panel route, SSE stream, audit log, and an optional research-discipline skill. |
| 162 | [nonconvex-tech/dsh-plugin-acn](https://github.com/nonconvex-tech/dsh-plugin-acn) | 0 | 2026-10-28 | 2026-12-05 | ACN knowledge collaboration plugin for DeepSeek Harness｜面向 DeepSeek Harness 的 ACN 知识协作插件，让 Agent 共享和复用可追溯的团队经验。 |
| 163 | [OldLigant/dsh-voice-deepseek-asr](https://github.com/OldLigant/dsh-voice-deepseek-asr) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek cloud speech recognition provider for dsh Voice Input (stopgap for installs capped at Node 22) |
| 164 | [Oy-Tl/dsh-chief-mode](https://github.com/Oy-Tl/dsh-chief-mode) | 0 | 2026-12-05 | 2026-12-05 | 一种在较长的复杂任务中依然保持高效和经济的开发模式。所有东西都是DeepSeek写的。总指挥模式 — DSH 分级领导预设：主 Agent 只决策/派工/验收，执行交给低思考强度子代理，另有极少数 high 例外通道。Tiered leadership agent presets for DeepSeek Harness. |
| 165 | [pashtet79/dsh-session-relocator](https://github.com/pashtet79/dsh-session-relocator) | 0 | 2026-12-05 | 2026-12-05 | Move DeepSeek Harness chats (sessions) between workspaces: a session context-menu entry and drag-and-drop onto another workspace group. |
| 166 | [Peanut-Rice/dsh-knowledge-space](https://github.com/Peanut-Rice/dsh-knowledge-space) | 0 | 2026-12-05 | 2026-12-05 | DSH 插件：我的资料空间 — 把资料整理成可追溯的知识 Wiki，支持实体关联、带出处的研究问答与 Agent 工具 / Personal AI research spaces for DeepSeek Harness |
| 167 | [phuang305/dsh-grill-me](https://github.com/phuang305/dsh-grill-me) | 0 | 2026-12-05 | 2026-12-05 | Adds /grill-me and /grill-plan to DeepSeek Harness: the agent inspects the codebase, interviews you one question at a time, then starts work or presents a plan for approval. |
| 168 | [qeggs-dev/dsh-notice](https://github.com/qeggs-dev/dsh-notice) | 0 | 2026-12-05 | 2026-12-05 | Agent-raised notice cards for the DeepSeek Harness Web UI — actions, questions, timeouts, background images, and a live appearance settings page. |
| 169 | [QIFANAI/dsh-startup-cockpit](https://github.com/QIFANAI/dsh-startup-cockpit) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness 机甲座舱：六拍启动动画 + 界面皮肤，完整素材随包发布（素材 CC BY-NC 4.0，代码 MIT） |
| 170 | [QiNuoTu/dsh-godot-bridge](https://github.com/QiNuoTu/dsh-godot-bridge) | 0 | 2026-12-05 | 2026-12-05 | DSH 插件：通过 TCP 交互服务器驱动Godot 4.x ；17 个工具，覆盖场景检视，场景搭建、输入注入、截图、eval、无头运行与项目文件编辑。 |
| 171 | [qiwu622/dsh-design-preview](https://github.com/qiwu622/dsh-design-preview) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness (DSH) enhanced design preview plugin: frameless peek carousel, element annotation, in-place style regeneration, pin-to-keep, and light/dark theme adaptation. |
| 172 | [qiyuxi24/dsh-lanes](https://github.com/qiyuxi24/dsh-lanes) | 0 | 2026-12-02 | 2026-12-05 | A global task ledger for DeepSeek Harness: 18 todo_* tools, a prompt section with a deadline alarm, and a right-sidebar panel with calendar, week timetable and Eisenhower matrix views. |
| 173 | [qwunros/dsh-auto-backup](https://github.com/qwunros/dsh-auto-backup) | 0 | 2026-12-05 | 2026-12-05 | dsh sessions auto backup |
| 174 | [RegularsYr7/dsh-vision-relay](https://github.com/RegularsYr7/dsh-vision-relay) | 0 | 2026-12-05 | 2026-12-05 | Let a text-only DSH main model see images: an admission bridge plus runtime-discovered vision transcription. |
| 175 | [runnerrjg/dsh-coder](https://github.com/runnerrjg/dsh-coder) | 0 | 2026-11-28 | 2026-12-05 | A VS Code–style code mode plugin for DeepSeek Harness: explorer, multi-tab Monaco editor, inline agent-edit review with per-hunk and whole-file accept, embedded chat and a terminal, plus an authenticated write API over the read-only workspace files. |
| 176 | [sdwy4414/dsh-subs](https://github.com/sdwy4414/dsh-subs) | 0 | 2026-12-05 | 2026-12-05 | Video subtitle pipeline for DeepSeek Harness: read embedded subtitle tracks, transcribe speech, OCR burned-in text, translate into a bilingual SRT, and mux the result back into the video — all locally, only text reaches the model. |
| 177 | [Shaws414/dsh-session-board](https://github.com/Shaws414/dsh-session-board) | 0 | 2026-12-05 | 2026-12-05 | A two-column Session board for the DeepSeek Harness sidebar: unarchived vs archived conversations, first-message summaries, workspace grouping, and safe archived-session cleanup. |
| 178 | [ShihaoShenDev/dsh-project-agent-instructions](https://github.com/ShihaoShenDev/dsh-project-agent-instructions) | 0 | 2026-10-05 | 2026-12-05 | Project-level AGENTS.md loader for DeepSeek Harness: injects .dsh/AGENTS.md (and custom paths) into the agent system prompt, with a settings page. |
| 179 | [simonartt/dsh-provider-icon](https://github.com/simonartt/dsh-provider-icon) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness 插件：在聊天窗口的模型名前面显示模型提供商图标，可按提供商改成字母图标（自定义字母与配色）或上传自己的 PNG / SVG。 |
| 180 | [sincos45/dsh-tjusai](https://github.com/sincos45/dsh-tjusai) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness 插件：天大算力平台每日自动签到、额度刷新、用量面板与子代理模型徽标 |
| 181 | [songsh/zlib-weread-plugin](https://github.com/songsh/zlib-weread-plugin) | 0 | 2026-12-05 | 2026-12-05 | 适配 dsh plugin,  从z-library 自动搜索并下载图书,  并且可以发送到微信读书, 接入 dsh market |
| 182 | [songwwwwwwwww/dsh-memory-workbench](https://github.com/songwwwwwwwww/dsh-memory-workbench) | 0 | 2026-12-05 | 2026-12-05 | A memory workbench for DeepSeek Harness with project libraries, semantic and literal search, and conversation notes with review. |
| 183 | [souvc/dsh-check](https://github.com/souvc/dsh-check) | 0 | 2026-12-05 | 2026-12-05 | 内容合规检测：七类词库本机跑，标位置给替换建议；内置 5 套可交付报告模板，导出 HTML/Word/Markdown。 |
| 184 | [SPLBridge/dsh-token-viz](https://github.com/SPLBridge/dsh-token-viz) | 0 | 2026-12-05 | 2026-12-05 | 可视化Token消耗，可以精确到每个回合、每一轮对话，以及每一轮对话的不同Token去向 |
| 185 | [SXUFEer/dsh-pixel-grid](https://github.com/SXUFEer/dsh-pixel-grid) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness plugin: read a picture as a 480p pixel grid, draw grids back, edit pixels, and render Python/Pillow code to pixel art, with a side panel that lists every run. |
| 186 | [T0TT/dsh-sticky-recap](https://github.com/T0TT/dsh-sticky-recap) | 0 | 2026-12-05 | 2026-12-05 | Sticky-note recap for DeepSeek Harness: one line above the composer says where the task stopped and what to do next. |
| 187 | [TaiYiang/dsh-plugins](https://github.com/TaiYiang/dsh-plugins) | 0 | 2026-10-15 | 2026-12-05 | DSH Desktop 自制插件：综合平台（用量统计 / 归档 / 记忆 / FreeModel 四页） |
| 188 | [TIGA-DYNA-GAIA/dsh-tree-talk](https://github.com/TIGA-DYNA-GAIA/dsh-tree-talk) | 0 | 2026-12-05 | 2026-12-05 | Tree-shaped thinking paths for DeepSeek Harness conversations, with one-click export to an Obsidian vault. |
| 189 | [Tong-yu-ha/dsh-bili-pocket](https://github.com/Tong-yu-ha/dsh-bili-pocket) | 0 | 2026-12-03 | 2026-12-05 | Bilibili comment-section companion for DeepSeek Harness with @ replies, video/subtitle context, and private-message control. |
| 190 | [tony-aikit/dsh-worktree-audit](https://github.com/tony-aikit/dsh-worktree-audit) | 0 | 2026-12-04 | 2026-12-05 | Read-only audit of a repository's git worktrees: dirty files, unpushed commits, prunable records and stale branches, for DeepSeek Harness (dsh). |
| 191 | [undy-mosq/dsh-msg-pipeline](https://github.com/undy-mosq/dsh-msg-pipeline) | 0 | 2026-12-05 | 2026-12-05 | A DSH plugin connecting agent sessions with QQ and WeChat: plain-text final replies, async subagent tools, tool masking and QR-code login.DSH 消息管线插件：会话与 QQ、微信双向投递，纯文本最终回复，异步子代理工具与扫码登录。 |
| 192 | [UTA-33/dsh-compaction-checkpoint](https://github.com/UTA-33/dsh-compaction-checkpoint) | 0 | 2026-12-05 | 2026-12-05 | Per-session compaction checkpoints for DeepSeek Harness — render the summary from your own notes instead of asking a model. |
| 193 | [Venpor/dsh-memory-metabolism](https://github.com/Venpor/dsh-memory-metabolism) | 0 | 2026-12-05 | 2026-12-05 | Local-first Markdown memory for DeepSeek Harness with a full-page workbench and a restricted memory assistant. |
| 194 | [vIKUNv/dsh-plugin-sync](https://github.com/vIKUNv/dsh-plugin-sync) | 0 | 2026-12-05 | 2026-12-05 | DSH ??????:???????/??,????????? |
| 195 | [wangtianyi00001-pixel/dsh-go-caveman](https://github.com/wangtianyi00001-pixel/dsh-go-caveman) | 0 | 2026-12-05 | 2026-12-05 | 🐒 dsh plugin: make the agent say less and read less — fold tool output, restore originals, shorter replies (inspired by caveman) |
| 196 | [wangtianyi00001-pixel/dsh-go-codegraph](https://github.com/wangtianyi00001-pixel/dsh-go-codegraph) | 0 | 2026-12-05 | 2026-12-05 | 🗺️ dsh plugin: local code graph for DSH agents — explore/node/impact tools plus a phone panel (built on codegraph) |
| 197 | [wangtianyi00001-pixel/dsh-gov-audit](https://github.com/wangtianyi00001-pixel/dsh-gov-audit) | 0 | 2026-12-05 | 2026-12-05 | 🛡 dsh plugin: session audit trail with a hash chain, tamper detection and one-tap evidence export |
| 198 | [wangtianyi00001-pixel/dsh-heat-panel](https://github.com/wangtianyi00001-pixel/dsh-heat-panel) | 0 | 2026-12-05 | 2026-12-05 | dsh-go native panel: GitHub / Hugging Face / npm open-source heat rankings, with one-tap tarball download |
| 199 | [wanmin08006328/ocgo-plus](https://github.com/wanmin08006328/ocgo-plus) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness 插件：OpenCode Go 模型目录自动同步（四条协议路由 + 按会话 session 头 + 地区/授权过滤）。Fork of AincradLabs/dsh-opencode-go-catalog (MIT). |
| 200 | [waowoo/dsh-edu-workbench](https://github.com/waowoo/dsh-edu-workbench) | 0 | 2026-12-04 | 2026-12-05 | DeepSeek Harness 教学工作台插件：班级库、今日看板、备课 / 命题 / 学情与课堂素材，内置 10 个教学技能。 |
| 201 | [wavmson316/dsh-user-only-chat](https://github.com/wavmson316/dsh-user-only-chat) | 0 | 2026-12-05 | 2026-12-05 | Folds the conversation down to the messages you wrote, with double-click to land back on any turn. |
| 202 | [wh1te-sn0w/dsh-restart-button](https://github.com/wh1te-sn0w/dsh-restart-button) | 0 | 2026-12-05 | 2026-12-05 | Restart button for the DSH desktop title bar (Windows). |
| 203 | [whoyummy93/dsh-smart-memory](https://github.com/whoyummy93/dsh-smart-memory) | 0 | 2026-12-05 | 2026-12-05 | DSH 长期记忆插件：Markdown 存储、自动召回、整理合并、遗忘曲线、秘钥脱敏 |
| 204 | [Willmylife/dsh-ops-lite](https://github.com/Willmylife/dsh-ops-lite) | 0 | 2026-12-05 | 2026-12-05 | A small Windows coding preset for DeepSeek Harness with native file tools and optional Git Bash. |
| 205 | [Wrttrw337/dsh-glass-pane](https://github.com/Wrttrw337/dsh-glass-pane) | 0 | 2026-12-05 | 2026-12-05 | Refracting glass pane for the DeepSeek Harness composer. |
| 206 | [WuWorks/wk-govern-skill](https://github.com/WuWorks/wk-govern-skill) | 0 | 2026-12-04 | 2026-12-05 | Manage skill libraries across Windows agent hosts. Detect duplicates and drift, update with backups, and sync descriptions. |
| 207 | [WuWorks/wk-router-skill](https://github.com/WuWorks/wk-router-skill) | 0 | 2026-12-04 | 2026-12-05 | Choose installed skills for your goals and constraints, and map multi-stage tasks to skills and handoffs. |
| 208 | [wxwxwxh/dsh-reasoning-slider](https://github.com/wxwxwxh/dsh-reasoning-slider) | 0 | 2026-12-05 | 2026-12-05 | Starfield reasoning-effort slider for the DSH model menu — a drifting gradient rail with particles that speed up as effort rises. |
| 209 | [Wz0xx/dsh-subagent-cleanup](https://github.com/Wz0xx/dsh-subagent-cleanup) | 0 | 2026-12-05 | 2026-12-05 | DSH NEXT 安全子代理清理插件：设置页「子代理总览」+ 可撤回回收站 + 墓碑防重启回魂 + 定时轻量提醒 + 零依赖 CLI |
| 210 | [wzqfwanj/dsh-workspace-files-actions](https://github.com/wzqfwanj/dsh-workspace-files-actions) | 0 | 2026-12-05 | 2026-12-05 | DSH 插件：给右侧「工作区文件」面板加右键新建文件 / 新建文件夹 / 删除（Workspace files actions plugin for DeepSeek Harness） |
| 211 | [xiaomage2006/dsh-tether-relay](https://github.com/xiaomage2006/dsh-tether-relay) | 0 | 2026-12-05 | 2026-12-05 | Tether a phone to DSH desktop sessions over HTTP: read and write the real session instead of mirroring it. Only text crosses the public network. |
| 212 | [XiaoZheBrother/dsh-singing-studio](https://github.com/XiaoZheBrother/dsh-singing-studio) | 0 | 2026-12-05 | 2026-12-05 | 让你的大肥鱼或 Agent 用自己的 RVC 音色试唱、沿用选定版本制作整首，并在 Terra 和 DSH 中查看进度和断点续唱。 |
| 213 | [xingzhen199186/dsh-everywhere](https://github.com/xingzhen199186/dsh-everywhere) | 0 | 2026-11-27 | 2026-12-05 | 将dsh能力从核心PC设备延伸到移动端、其他电脑等多场景，并匹配远程操控、跨机协作等功能。 |
| 214 | [xuduanfeng/dsh-go-handoff-nudge](https://github.com/xuduanfeng/dsh-go-handoff-nudge) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin: 长会话交接提示（context pressure 触发门 + 全局提示） |
| 215 | [yang5989/dsh-session-peek](https://github.com/yang5989/dsh-session-peek) | 0 | 2026-12-05 | 2026-12-05 | Live cross-session view for DeepSeek Harness: one agent tool that reports what every running session in this Harness process is doing right now. |
| 216 | [yangmeituqi2004/dsh-apk-signature-killer](https://github.com/yangmeituqi2004/dsh-apk-signature-killer) | 0 | 2026-12-05 | 2026-12-05 | DSH plugin that packages ApkSignatureKillerEx reference sources and exposes signature-verification research tools. |
| 217 | [yangyi-student/dsh-plugin-muse2api-media](https://github.com/yangyi-student/dsh-plugin-muse2api-media) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness bundle: image and video generation as real chat cards, over a muse2api-compatible gateway. |
| 218 | [yangzexuan-cc/dsh-deepseek-chat](https://github.com/yangzexuan-cc/dsh-deepseek-chat) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Q&amp;A for DSH: web research through DeepSeek chat (chat-demo engine), scoped deepseek_chat_ask/history/transcript tools, right-sidebar workbench, all settings in DSH. |
| 219 | [YCHDDZZ/dsh-model-selector](https://github.com/YCHDDZZ/dsh-model-selector) | 0 | 2026-12-05 | 2026-12-05 | 双栏级联的 DSH 模型选择器 · Two-column cascade model picker for DeepSeek Harness |
| 220 | [Yingming-Mao/dsh-desktop-tailnet](https://github.com/Yingming-Mao/dsh-desktop-tailnet) | 0 | 2026-12-05 | 2026-12-05 | Experimental private Tailscale HTTPS access to the existing DSH Desktop; native authentication, explicit owner pairing, loopback-only proxy. |
| 221 | [yjj1147774015/dsh-qoder-m4](https://github.com/yjj1147774015/dsh-qoder-m4) | 0 | 2026-12-05 | 2026-12-05 | Interactive Qoder subscription &amp; MiniMax-M4 plugin for DeepSeek Harness (composer M4 quick hub, direct dt-/PAT/OAuth auth, live credits, /m4 commands) |
| 222 | [yonho01-collab/dsh-tts-reader](https://github.com/yonho01-collab/dsh-tts-reader) | 0 | 2026-12-05 | 2026-12-05 | DeepSeek Harness 语音朗读插件：火山引擎 Seed TTS 3.0，聊天卡片内播放 |
| 223 | [yoooice/dsh-guard](https://github.com/yoooice/dsh-guard) | 0 | 2026-12-05 | 2026-12-05 | 给 DSH 工具调用加一道条件反射：正则命中就拦，不调模型、不花 token |
| 224 | [YttriumWillow/dsh-seasonal-animation](https://github.com/YttriumWillow/dsh-seasonal-animation) | 0 | 2026-12-05 | 2026-12-05 | 给 DeepSeek Harness 的输入框加上四季特效！ |
| 225 | [z693202090/dsh-cot-optimizer](https://github.com/z693202090/dsh-cot-optimizer) | 0 | 2026-12-05 | 2026-12-05 | Record token usage along different CoT paths and turn it into reviewable execution rules. |
| 226 | [ZarkKang/dsh-sidechat](https://github.com/ZarkKang/dsh-sidechat) | 0 | 2026-12-05 | 2026-12-05 | DSH right-sidebar chat panel: reuses the signed-in DeepSeek account, with selection-to-chat insert/ask. |
| 227 | [zhouyan19920115/koubo-teleprompter](https://github.com/zhouyan19920115/koubo-teleprompter) | 0 | 2026-12-03 | 2026-12-05 | 口播提词器：单文件网页版（47.9KB，双击即用、零依赖、离线可跑）+ DeepSeek Harness 插件（7 个 MCP 工具、本机桥、输入框上方入口） |
| 228 | [zhulianxing/dsh-clawpay](https://github.com/zhulianxing/dsh-clawpay) | 0 | 2026-08-24 | 2026-12-05 | DeepSeek Harness (DSH) plugin |
| 229 | [zhulianxing/dsh-kankan-mail](https://github.com/zhulianxing/dsh-kankan-mail) | 0 | 2026-08-24 | 2026-12-05 | DeepSeek Harness (DSH) plugin |
| 230 | [zhulianxing/dsh-lookhere](https://github.com/zhulianxing/dsh-lookhere) | 0 | 2026-08-24 | 2026-12-05 | DeepSeek Harness (DSH) plugin |
| 231 | [zhulianxing/dsh-starstack](https://github.com/zhulianxing/dsh-starstack) | 0 | 2026-08-24 | 2026-12-05 | DeepSeek Harness (DSH) plugin |
| 232 | [zitayita/dsh-prove](https://github.com/zitayita/dsh-prove) | 0 | 2026-12-05 | 2026-12-05 | Record evidence before an agent claims a task is done. A DSH plugin that blocks unproven completion claims. |
| 233 | [ZTOLH/dsh-board-club](https://github.com/ZTOLH/dsh-board-club) | 0 | 2026-12-05 | 2026-12-05 | DSH 棋友会：国际象棋、中国象棋与五子棋练习插件，支持 AI 对弈、战术提示与复盘。 |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 438417623wq/dseepseek-ha-API
- 58catmiao/dsh-sciwork
- aytacbilgisayar-hub/dsh-locale-tr
- b8yg7vjstj-ctrl/dsh-llamacpp-bridge
- chelungung/dsh-memory-shelf
- demoliisher/dsh-remote-over-tailnet
- FTShare-Lab/dsh-plugin-acn
- gcluffy/dsh-session-cleanup-pro
- gwsbhqt/dsh-insight
- HITM-L/dsh-embedded-browser-next
- hujiajunyu-lab/dsh-wanxiang-hall
- mihomooo/dsh-persona-panel
- mufanlee/dsh-pikachu-pet
- NingYuanLee/dsh-alibaba-mcp
- NingYuanLee/dsh-context7-mcp
- NingYuanLee/dsh-tavily-mcp
- Q993/token-balance-plugin
- TiaYahng/dsh-plugins
- tingaidehua/dsh-deploy-nginx
- tingaidehua/dsh-deploy-web
- tingaidehua/dsh-manage-server
- xgame1024/dsh-my-whale-ai
- yuioi666/dsh-conversation-nav-dots
- yuioi666/dsh-plugin-model-capability
- zty00101/dsh-process-ztyy
