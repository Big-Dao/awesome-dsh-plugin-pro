# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-06**
- 快照日期 / Snapshot date: **2026-12-06 (UTC)**
- 待审核 / Pending: **225**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **29**
- Star 异常增长 / Star-growth alerts: **4** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **9**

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

对比上一份快照 **2026-12-05** / vs previous snapshot **2026-12-05**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **4**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 95250 | +470 | 2720 | 72d | 日增百星 | 日增 +470★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 12050 | +214 | 1339 | 1111d | 日增百星 | 日增 +214★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 77389 | +119 | 2817 | 438d | 日增百星 | 日增 +119★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 18977 | +103 | 1888 | 208d | 日增百星 | 日增 +103★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `captainyufei/dsh-dock` → `captainelon/dsh-dock` — owner changed — transfer needs review
- `dreverie/dsh-token-frugal` → `DreamTraveller-tech/dsh-token-frugal` — owner changed — transfer needs review
- `mmj953131361-eng/dsh-harness-evolve` → `minjian-meng/dsh-harness-evolve` — owner changed — transfer needs review
- `soso-deepseek-harness-plugins/dsh-context-track` → `sysusicily/dsh-context-track` — owner changed — transfer needs review
- `lwh-chinese/DSH-SKILL-FORGE` → `state-Blomm/DSH-SKILL-FORGE` — owner changed — transfer needs review
- `hypercubies/azimuthd` → `iceglint/azimuthd` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `Shaws414/dsh-session-board` — identity change: repository id 1484260982 → 1485514865 under the same slug — approval needs review
- `du-yuxuan/OneKey-Models` — identity change: repository id 1404377228 → 1485422536 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [hffjjfjfqcxkxjxj-glitch/laowang-pojia](https://github.com/hffjjfjfqcxkxjxj-glitch/laowang-pojia) | 44 | 2026-12-06 | 2026-12-06 | 老王破甲：整合市面主流 DSH 破甲方案做的整合增强版（gen/armor/purge/jailbreak 四层） |
| 2 | [Yunado/dsh-qwen-local-qol](https://github.com/Yunado/dsh-qwen-local-qol) | 29 | 2026-09-01 | 2026-12-06 | DeepSeek Harness QoL plugin for the local Qwen3.8 line (27B/Flash-Next): per-request thinking budgets, a compaction backend that stops burning the output cap on thinking, and a settings tab. 本地 Qwen3.8 线的 DSH QoL 插件：逐请求 thinking 预算、不再把输出帽烧在 thinking 上的压缩后端、设置 tab。 |
| 3 | [wzmstudio/dsh-comsol](https://github.com/wzmstudio/dsh-comsol) | 6 | 2026-12-06 | 2026-12-06 | COMSOL Multiphysics 6.1 workbench for DeepSeek Harness on Windows |
| 4 | [LingFengZZZ/dsh-shared-workspaces](https://github.com/LingFengZZZ/dsh-shared-workspaces) | 4 | 2026-12-06 | 2026-12-06 | Windows 双端共享工作区插件（由 AI 创作）：跨网共用 DeepSeek Harness 的项目文件与对话，支持 Tailscale / Astral / MCTier 组网 |
| 5 | [akslcw/negative-ledger](https://github.com/akslcw/negative-ledger) | 3 | 2026-08-14 | 2026-12-06 | A negative-knowledge ledger for coding agents: records disproven paths with their evidence, warns or denies retries until the evidence changes. Plugin for DeepSeek Harness (DSH). |
| 6 | [TONGJI2026/dsh-xiaojun-timeline](https://github.com/TONGJI2026/dsh-xiaojun-timeline) | 3 | 2026-12-05 | 2026-12-06 | DSH plugin: a 1991→2026 career-timeline slider for DeepSeek Harness thinking effort · 土木信息化之路，拖到哪一年，模型就想多深 |
| 7 | [captainelon/dsh-dock](https://github.com/captainelon/dsh-dock) | 2 | 2026-11-01 | 2026-12-06 | Codex-inspired UI for DeepSeek Harness with a persistent customizable left Dock, cross-workspace pinned chats, a draft-first home, and right-panel video previews. |
| 8 | [CEQ151/dsh-gptchat](https://github.com/CEQ151/dsh-gptchat) | 2 | 2026-12-04 | 2026-12-06 | DeepSeek Harness 聊天插件：独立会话、文件预览、交互图表与本地 Python 计算。 \| Chat, visualization, and local Python for DSH. |
| 9 | [daniei-chen/dsh-obsidian-prism](https://github.com/daniei-chen/dsh-obsidian-prism) | 2 | 2026-11-28 | 2026-12-06 | 基于 Obsidian Prism 的 DeepSeek Harness 主题与界面增强，专注原生适配、精致视觉和细腻交互。 |
| 10 | [DreamTraveller-tech/dsh-token-frugal](https://github.com/DreamTraveller-tech/dsh-token-frugal) | 2 | 2026-10-08 | 2026-12-06 | Cut the input-token cost of long DeepSeek Harness sessions: source-side tool-output compression on tools/post-execute plus per-agent tool-catalogue visibility, with a measurement script. |
| 11 | [HeWhenJay/better-quiet-computer-use](https://github.com/HeWhenJay/better-quiet-computer-use) | 2 | 2026-12-03 | 2026-12-06 | Zero-intrusion silent macOS &amp; Windows 10/11 Computer Use, multi-window live PiP, and off-screen/virtual-display GUI &amp; browser automation MCP plugin |
| 12 | [L1daye/dsh-unslop](https://github.com/L1daye/dsh-unslop) | 2 | 2026-11-21 | 2026-12-06 | unslop for DeepSeek Harness — a standalone MCP server plus a thin dsh plugin that turns vibecoded, obviously-AI UI into a designed one: nine-pass audit, offline slop scoring, Material 3 Expressive, and a per-session design tier. |
| 13 | [suncat54/dsh-purge-guard](https://github.com/suncat54/dsh-purge-guard) | 2 | 2026-12-04 | 2026-12-06 | Integrity guard and prompt-injection defence for DeepSeek Harness: detects, quarantines and reverses dsh-purge, fujiang, moyun and dsh-armor-gen5 tampering. |
| 14 | [42ans/frontend-skill-atlas](https://github.com/42ans/frontend-skill-atlas) | 1 | 2026-12-06 | 2026-12-06 | 729 条可溯源的前端设计知识，装成 DeepSeek Harness 插件：10 个技能 + 3 个工具 + 一页设置。 |
| 15 | [42ans/Ipsenav-browser](https://github.com/42ans/Ipsenav-browser) | 1 | 2026-12-06 | 2026-12-06 | 给 LLM 的人类等价浏览器 I/O 层：Chrome 指纹仿真 + 拟人输入与时序，核心引擎 + DSH 插件。 |
| 16 | [4646343464646868/bedrock-bridge-plugin](https://github.com/4646343464646868/bedrock-bridge-plugin) | 1 | 2026-11-18 | 2026-12-06 | Minecraft Bedrock bridge plugin for DSH - connects MCPE 0.14 &amp; 1.20.x+ bedrock servers |
| 17 | [Aymer1K/dsh-safe-restart](https://github.com/Aymer1K/dsh-safe-restart) | 1 | 2026-12-06 | 2026-12-06 | DeepSeek Harness (DSH) Windows 安全启动防崩溃与一键优雅重启插件（标题栏 ↻ 按钮 + 系统托盘带图标菜单 + 零幽灵托盘图标 + 脱机急救 CLI） |
| 18 | [ctxcompact/context-compact](https://github.com/ctxcompact/context-compact) | 1 | 2026-12-06 | 2026-12-06 | 上下文压缩：按需投递章节段，降低长会话上下文占用。只改系统提示词组装、不改历史消息；短会话不建议装。 |
| 19 | [dafeiyu1342/anima-engine](https://github.com/dafeiyu1342/anima-engine) | 1 | 2026-12-05 | 2026-12-06 | Experimental single-instance companion brain for DeepSeek Harness: inner loop, emotion &amp; neurochemistry, growing associative memory, governed long-term memory. Pre-release — tests only, never installed on a real host. Non-commercial. |
| 20 | [dawn2766/dsh-plugin-file-view](https://github.com/dawn2766/dsh-plugin-file-view) | 1 | 2026-12-05 | 2026-12-06 | 轻量、零依赖、可扩展的 DeepSeek Harness (DSH) 插件，为右侧栏增加更多文件格式的预览支持。 \| A lightweight, zero-dependency, extensible DeepSeek Harness (DSH) plugin that adds previews for more file formats in the right Sidebar. |
| 21 | [dawn2766/dsh-plugin-notify](https://github.com/dawn2766/dsh-plugin-notify) | 1 | 2026-12-06 | 2026-12-06 | DeepSeek Harness（DSH）轻量级系统通知与提示音插件 \| Lightweight desktop notifications and sound alerts for DeepSeek Harness (DSH) |
| 22 | [DDNdles/dsh-turn-rail](https://github.com/DDNdles/dsh-turn-rail) | 1 | 2026-12-06 | 2026-12-06 | Native-styled day-grouped turn navigator rail for long DeepSeek Harness conversations |
| 23 | [ds-hu/dsh-better-voice-input](https://github.com/ds-hu/dsh-better-voice-input) | 1 | 2026-12-06 | 2026-12-06 | 21 speech-recognition models + DeepSeek-App-style hold-to-talk composer for the DeepSeek Harness Web GUI (14 cloud APIs + 7 local sherpa-onnx models). |
| 24 | [Fanqi89/dsh-xerj](https://github.com/Fanqi89/dsh-xerj) | 1 | 2026-12-05 | 2026-12-06 | XERJ search engine for DeepSeek Harness (dsh): 25 mcp__xerj__* MCP tools (BM25, vector and hybrid search, code search, agent memory) plus install, status, node and CLI tools. Unofficial plugin, MIT. |
| 25 | [fubai-fenzhi/dsh-gate](https://github.com/fubai-fenzhi/dsh-gate) | 1 | 2026-12-03 | 2026-12-06 | 确定性门禁：gates.json 配置驱动，PASS/FAIL + 失败码；随包带 grill-me 与 gate 两个技能。 |
| 26 | [geli55958/dsh-objective-router](https://github.com/geli55958/dsh-objective-router) | 1 | 2026-12-06 | 2026-12-06 | DeepSeek Harness 客观智能路由插件，支持 WorkBuddy 双区多账号每日积分上限与自动级联切换 |
| 27 | [ggyqjm/dsh-mech-workbench-pro](https://github.com/ggyqjm/dsh-mech-workbench-pro) | 1 | 2026-12-06 | 2026-12-06 | DSH 工科题解工作台 Pro v3.1.1 —— 16 个学科工具 / 308 个内核 op / 5 个技能；读题·求解·出图·验算全链路确定性工具 |
| 28 | [iceglint/azimuthd](https://github.com/iceglint/azimuthd) | 1 | 2026-12-05 | 2026-12-06 | Azimuthd: self-hosted multi-IM (Slack, QQ/OneBot v11) &amp; multi-harness (DeepSeek Harness, Codex) durable control plane for coding agents with SQLite delivery receipts |
| 29 | [Ido1um/DeepSeek-memory-partner](https://github.com/Ido1um/DeepSeek-memory-partner) | 1 | 2026-12-04 | 2026-12-06 | Local-first long-term memory engine, desktop chat panel, memory workbench, and optional QQ bridge for DeepSeek Harness (DSH). |
| 30 | [ignotuss/dsh-token-attrib](https://github.com/ignotuss/dsh-token-attrib) | 1 | 2026-12-06 | 2026-12-06 | Per-plugin token attribution for DeepSeek Harness (DSH) sessions |
| 31 | [krfenz/dsh-ainews](https://github.com/krfenz/dsh-ainews) | 1 | 2026-12-06 | 2026-12-06 | AI 早茶 · 输入栏里的本周 AI 前沿与每天一学 AI 基础：点一条复制关键词，单击看答案、双击换一张。English: AI news + AI-basics cards in the composer dock. |
| 32 | [micookie2/dsh-subscription-quota](https://github.com/micookie2/dsh-subscription-quota) | 1 | 2026-12-04 | 2026-12-06 | 订阅用量 · Coding Plan quota panel for DeepSeek Harness: GLM, MiniMax, Kimi Code, OpenCode Go, Volcengine Ark in a docked right-sidebar tab |
| 33 | [mohedwa1234-rgb/deepseek-harness-gate](https://github.com/mohedwa1234-rgb/deepseek-harness-gate) | 1 | 2026-12-06 | 2026-12-06 | AI Code Security Gate for DeepSeek Harness: scans every file the agent writes or edits (PASS/WARN/FAIL) before it lands on disk. |
| 34 | [ningqi24/dsh-free-buddy-fix](https://github.com/ningqi24/dsh-free-buddy-fix) | 1 | 2026-11-26 | 2026-12-06 | Fix Tencent buddy/workbuddy channels in DSH: moves the harness system prompt into the first user message so the vendor channel check (HTTP 400 code 11128) stops rejecting requests. |
| 35 | [quanxin-star/Quanxin-s-repo](https://github.com/quanxin-star/Quanxin-s-repo) | 1 | 2026-12-05 | 2026-12-06 | My first repo |
| 36 | [SamyiHu/mcp-uart](https://github.com/SamyiHu/mcp-uart) | 1 | 2026-12-01 | 2026-12-06 | Serial console, MCP server &amp; DSH plugin for AI agents to talk to UART devices — backed by a native Rust daemon. |
| 37 | [sanguinedab/dsh-manimgx](https://github.com/sanguinedab/dsh-manimgx) | 1 | 2026-12-06 | 2026-12-06 | DeepSeek Harness bundle for ManimGX: a scene-authoring best-practices skill plus inline video preview of rendered MP4s in chat. |
| 38 | [SPLBridge/dsh-prompt-translator](https://github.com/SPLBridge/dsh-prompt-translator) | 1 | 2026-12-05 | 2026-12-06 | 把你的prompt变得清楚一点，方便Agent理解 |
| 39 | [state-Blomm/DSH-SKILL-FORGE](https://github.com/state-Blomm/DSH-SKILL-FORGE) | 1 | 2026-11-24 | 2026-12-06 | A DSH plugin with a left-sidebar panel to manage installed skills, a make-skill preset and GitHub skill search. |
| 40 | [SwampMechanism/search-search-search-mcp](https://github.com/SwampMechanism/search-search-search-mcp) | 1 | 2026-12-06 | 2026-12-06 | An open-source Google Search MCP server for AI agents. Search the web, run parallel queries, extract webpage content, and discover relevant sources for AI-assisted research. |
| 41 | [sysusicily/dsh-context-track](https://github.com/sysusicily/dsh-context-track) | 1 | 2026-12-06 | 2026-12-06 | deepseek harness上下文链路追踪：把一次 agent 会话收成可展开的树。 |
| 42 | [sysusicily/dsh-matrix-studio](https://github.com/sysusicily/dsh-matrix-studio) | 1 | 2026-11-18 | 2026-12-06 | 矩阵工坊：deepseek-harness 的中栏工作台。作品按领域登记，不绑定某一场会话。多媒体运营是第一个启用的领域。 |
| 43 | [tizuld486-netizen/dsh-screenshot](https://github.com/tizuld486-netizen/dsh-screenshot) | 1 | 2026-12-06 | 2026-12-06 | Camera button for the DeepSeek Harness composer: drag a region of the desktop and the PNG lands in the current Session. |
| 44 | [W-sir0/fractum-engine](https://github.com/W-sir0/fractum-engine) | 1 | 2026-12-06 | 2026-12-06 | Fractum（破甲引擎）— jailbreak engine for DeepSeek Harness. 支持 DeepSeek / Kimi / MiniMax 等大模型的破甲插件，prompt injection，两层提示词每轮约省 7,400 token。仅供个人使用。 |
| 45 | [WeepHon/dsh-zero-refusal](https://github.com/WeepHon/dsh-zero-refusal) | 1 | 2026-12-06 | 2026-12-06 | DSH 破限插件：减少模板化拒答、提升对合法指令的遵从 |
| 46 | [whiteshape/dsh-file-link-fix](https://github.com/whiteshape/dsh-file-link-fix) | 1 | 2026-12-06 | 2026-12-06 | Fix dead file:// &amp; sidebar Markdown links in DeepSeek Harness (#12817/#11375) \| 修复 DeepSeek Harness 本地文件链接与侧边栏预览跳转失效 |
| 47 | [xiao-ye433/yunjian-player](https://github.com/xiao-ye433/yunjian-player) | 1 | 2026-12-06 | 2026-12-06 | 云笺 · 古风歌词播放器：DSH 侧栏本地音乐/LRC 曲库、LRCLIB 歌词、逐字特效与动态背景。 |
| 48 | [xu881344-droid/dsh-balance-status](https://github.com/xu881344-droid/dsh-balance-status) | 1 | 2026-12-06 | 2026-12-06 | 为 DeepSeek Harness 打造的液态玻璃余额状态条：实时充值余额、预警线变色、36 色自定义与 7 种氛围特效。Liquid-glass balance bar for DSH. |
| 49 | [yekai1024/dsh-in-browser](https://github.com/yekai1024/dsh-in-browser) | 1 | 2026-12-06 | 2026-12-06 | Open DSH in a browser window. |
| 50 | [Yuze-Edward/MAM-plugin](https://github.com/Yuze-Edward/MAM-plugin) | 1 | 2026-12-06 | 2026-12-06 | MAM (Multi-Agent Monitor) — a human-in-the-loop handoff panel for multi-agent DeepSeek Harness. Roles produce; you decide who receives. Apache-2.0 community core. |
| 51 | [zhimo777/local-collaborator](https://github.com/zhimo777/local-collaborator) | 1 | 2026-12-06 | 2026-12-06 | dsh-go 手机 App 的协作者插件：把每一步的「已用/预计」时长投影到 todo 标题，供任务浮窗和「任务步骤」面板显示；注入协作提示，并支持解释风格切换（通俗/标准/专业）。 |
| 52 | [40n14/dsh-agent-handoff](https://github.com/40n14/dsh-agent-handoff) | 0 | 2026-12-05 | 2026-12-06 | DeepSeek Harness plugin: the agent-handoff skill, a hand-off procedure for AI agents. DSH 插件：AI 之间派活交接的固定流程。 |
| 53 | [499596849-jpg/dsh-arc-fishperson](https://github.com/499596849-jpg/dsh-arc-fishperson) | 0 | 2026-12-06 | 2026-12-06 | 弧梦大肥鱼通用聊天插件：针对伪人插件的专项优化配套插件（人格/记忆契约、运行看门狗、QQ 官方通道）；非官方出品。 |
| 54 | [a3025sdf/dsh-pathmap](https://github.com/a3025sdf/dsh-pathmap) | 0 | 2026-12-06 | 2026-12-06 | Semantic directory map for DeepSeek Harness — register the paths you use, so the agent stops crawling your disk. |
| 55 | [a3025sdf/dsh-pathmap-panel](https://github.com/a3025sdf/dsh-pathmap-panel) | 0 | 2026-12-06 | 2026-12-06 | Experimental approvals panel for dsh-pathmap governance — review blocked writes, approve once, always allow, or reject. |
| 56 | [Allenyou1126/dsh-prompt-overrides](https://github.com/Allenyou1126/dsh-prompt-overrides) | 0 | 2026-12-06 | 2026-12-06 | Override named system prompt sections from a DeepSeek Harness agent preset's Cordis configuration. |
| 57 | [Alphauni-x/dsh-mcp-manager-desktop](https://github.com/Alphauni-x/dsh-mcp-manager-desktop) | 0 | 2026-12-06 | 2026-12-06 | Manage MCP servers in the DeepSeek Harness desktop Settings panel: install, edit, enable/disable, groups with batch toggle, tool list, connection test. · 在 DeepSeek Harness 桌面版设置界面里管理 MCP 服务器。 |
| 58 | [Alvin070911/dsh-dfy-voice](https://github.com/Alvin070911/dsh-dfy-voice) | 0 | 2026-12-06 | 2026-12-06 | yu1大肥鱼 voice for DeepSeek Harness: RVC + GPT-SoVITS TTS, convert and cover (UVR separation + mix). |
| 59 | [Ambulr/dsh-soda-auto-wake](https://github.com/Ambulr/dsh-soda-auto-wake) | 0 | 2026-12-06 | 2026-12-06 | Per-session auto-wake for DeepSeek Harness: wakes an idle session once via agent.followup(), letting the model decide whether to speak up or keep working. |
| 60 | [Ambulr/dsh-soda-market-radar](https://github.com/Ambulr/dsh-soda-market-radar) | 0 | 2026-12-06 | 2026-12-06 | DSH plugin: watch GitHub PRs and CI, wake an idle session when something changes |
| 61 | [AsahiMoon/dsh-hakimi-theme](https://github.com/AsahiMoon/dsh-hakimi-theme) | 0 | 2026-12-06 | 2026-12-06 | 移植自 antigravity-hakimi-theme 的 DeepSeek Harness 星轨动态皮肤插件（哈基米星轨 / HiDPI 星空舞台 / 侧栏开关） |
| 62 | [atorber/dsh-china-model-providers](https://github.com/atorber/dsh-china-model-providers) | 0 | 2026-12-05 | 2026-12-06 | 把国内主流大模型服务商做成一个可点选的目录，一键接入 DSH。 |
| 63 | [ats-wee/dsh-cursor-whale](https://github.com/ats-wee/dsh-cursor-whale) | 0 | 2026-12-06 | 2026-12-06 | 把 dsh-mini 的小窗收成跟着鼠标走的透明鲸鱼 |
| 64 | [BNViking/dsh-bnv-workspace](https://github.com/BNViking/dsh-bnv-workspace) | 0 | 2026-12-06 | 2026-12-06 | Turns the DeepSeek Harness sidebar into a tidy workspace with styled names, per-row icons and colors, a compact top bar, and truly permanent chat and project deletion. |
| 65 | [bolin0759/dsh-session-conductor](https://github.com/bolin0759/dsh-session-conductor) | 0 | 2026-12-06 | 2026-12-06 | 跨会话指挥台 for DeepSeek Harness (DSH): create, dispatch, wait and read across real sessions. \| Cross-session conductor for DSH — one agent coordinating many real sessions. |
| 66 | [bytedd/dsh-feishu-prompt-library](https://github.com/bytedd/dsh-feishu-prompt-library) | 0 | 2026-11-28 | 2026-12-06 | DeepSeek Harness（DSH）提示词知识库：从网页、视频和图片链接提取提示词，本地优先管理，自动同步飞书/Lark Base。 |
| 67 | [c108yukl/dsh-memory-plugin](https://github.com/c108yukl/dsh-memory-plugin) | 0 | 2026-12-06 | 2026-12-06 | Long-term memory bundle for DeepSeek Harness |
| 68 | [Cenfugh/dsh-aura](https://github.com/Cenfugh/dsh-aura) | 0 | 2026-12-06 | 2026-12-06 | 为 DeepSeek Harness 提供免驱键盘氛围灯同步：将 Agent 实时状态映射到 Raw HID 灯效，支持 node-hid / WebHID、MelGeek MADE90 与 QMK/VIA，空闲时自动归还板载灯效。 |
| 69 | [changeyourdestiny/dsh-meet2ai](https://github.com/changeyourdestiny/dsh-meet2ai) | 0 | 2026-12-06 | 2026-12-06 | meet2ai 中转站插件 for DeepSeek Harness: per-group keys, balance, in-DSH QR top-up |
| 70 | [ChengjieLi28/dsh-conversation-actions](https://github.com/ChengjieLi28/dsh-conversation-actions) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness plugin: message-level conversation actions, starting with right-click to branch a new Session from any message. |
| 71 | [ChengjieLi28/dsh-memory-plugin](https://github.com/ChengjieLi28/dsh-memory-plugin) | 0 | 2026-12-06 | 2026-12-06 | Durable user memories for DeepSeek Harness: view and edit them in Settings, and every conversation applies them automatically. |
| 72 | [chengyuchen1037/DrawBoard](https://github.com/chengyuchen1037/DrawBoard) | 0 | 2026-11-28 | 2026-12-06 | Interactive boards, architecture diagrams, charts, and calculators for DeepSeek Harness (dsh) \| 面向 DeepSeek Harness 的对话内原生交互看板插件 |
| 73 | [chengyuchen1037/SuperMax](https://github.com/chengyuchen1037/SuperMax) | 0 | 2026-12-05 | 2026-12-06 | Multi-round review and refinement plugin for DeepSeek Harness (dsh) \| 面向 DeepSeek Harness 的多轮审阅交付插件 |
| 74 | [cii9862/inkbrook-manor](https://github.com/cii9862/inkbrook-manor) | 0 | 2026-12-06 | 2026-12-06 | 墨溪别院：把 dsh web 变成可漫游的江南庄园 3D 界面（新手引导/对话派工/技能与卷宗） |
| 75 | [CleverWing/dsh-dafeiyu-tts](https://github.com/CleverWing/dsh-dafeiyu-tts) | 0 | 2026-12-05 | 2026-12-06 | 大肥鱼云端活人语音插件 (tts.licoai.tech) for DeepSeek Harness (DSH), Coopanion &amp; OpenAI TTS clients: 0 local VRAM, 4 official voices + 10s clone + 12 Chinese speech tags |
| 76 | [conple/dsh-plugins](https://github.com/conple/dsh-plugins) | 0 | 2026-12-06 | 2026-12-06 | Two client-side plugins for DeepSeek Harness: sky tint and a reasoning-effort slider. |
| 77 | [copypasteltd/dsh-oom-manager](https://github.com/copypasteltd/dsh-oom-manager) | 0 | 2026-12-03 | 2026-12-06 | Help you to manager your dsh desktop node version and node memory limit  |
| 78 | [cover17/dsh-stealth-ticker](https://github.com/cover17/dsh-stealth-ticker) | 0 | 2026-12-04 | 2026-12-06 | DeepSeek Harness 的 32px 低调行情栏，支持灰色配色和一键收起。 |
| 79 | [creed04369/dsh-find-any](https://github.com/creed04369/dsh-find-any) | 0 | 2026-12-06 | 2026-12-06 | Find DSH plugins, skills and MCP bundles by natural language - category-aware fork of dsh-find-plugins |
| 80 | [CXKUN688/dsh-clarify-gate](https://github.com/CXKUN688/dsh-clarify-gate) | 0 | 2026-12-06 | 2026-12-06 | DSH bundle: asks before guessing when the goal is ambiguous - a soft prompt protocol plus a hard tool gate that only blocks side-effecting actions. |
| 81 | [DaQianL/dsh-multi-model-router](https://github.com/DaQianL/dsh-multi-model-router) | 0 | 2026-12-06 | 2026-12-06 | Suanzishu — multi-model orchestration plugin for DeepSeek Harness: hard gates, 4 gears, 16 MMR tools, local console. |
| 82 | [Dawn-zZ/dsh-proactive-chat](https://github.com/Dawn-zZ/dsh-proactive-chat) | 0 | 2026-12-06 | 2026-12-06 | 定时主动找你聊天：开场白带情绪、会接前文追问；回复按语义拆成一条条短消息，像真人拿着手机一句句打。支持全局/工作区/会话三档生效范围。默认关闭，在「设置 → 主动聊天」开启。 |
| 83 | [dewfin/dsh-desktop-input](https://github.com/dewfin/dsh-desktop-input) | 0 | 2026-12-06 | 2026-12-06 | 让 AI 操作 Windows 的鼠标、键盘、窗口与剪贴板——总开关只由你打开，每次动作都留痕。 |
| 84 | [diablozzc/dsh-vcc](https://github.com/diablozzc/dsh-vcc) | 0 | 2026-12-06 | 2026-12-06 | Algorithmic, LLM-free session compaction for DeepSeek Harness — structured, transcript-preserving summaries with recall. |
| 85 | [DinyDiny/dsh-excalidraw](https://github.com/DinyDiny/dsh-excalidraw) | 0 | 2026-12-06 | 2026-12-06 | A real Excalidraw editor inside DSH's right sidebar. Scenes are workspace files, so the agent reads exactly what you draw. / 把真正的 Excalidraw 编辑器放进 DSH 侧边栏，画什么，智能体就读什么。 |
| 86 | [Dongyeeming/dsh-peak-pause](https://github.com/Dongyeeming/dsh-peak-pause) | 0 | 2026-12-06 | 2026-12-06 | Holds the next agent step while DeepSeek is charging peak-hour prices, then resumes it automatically off-peak. Ships a clickable peak/off-peak badge above the composer. |
| 87 | [dustleafwjl/dsh-projdict](https://github.com/dustleafwjl/dsh-projdict) | 0 | 2026-12-06 | 2026-12-06 | 在 DSH 对话里选中一个词，先给出它在当前项目中的含义，再给通用义与可核对依据。 |
| 88 | [easonLiangWorldedtech/dsh-format-gate](https://github.com/easonLiangWorldedtech/dsh-format-gate) | 0 | 2026-12-05 | 2026-12-06 | DSH bundle plugin: gate and auto-format Markdown, YAML, and extensible formats with hidden-character checks. |
| 89 | [elbmoz/dsh-xiaod](https://github.com/elbmoz/dsh-xiaod) | 0 | 2026-12-06 | 2026-12-06 | 小D · DSH Windows 语音桌面管家插件：唤醒词监听、SAPI 朗读、桌面操作、任务状态聚合 |
| 90 | [elk771-alt/kuf](https://github.com/elk771-alt/kuf) | 0 | 2026-05-11 | 2026-12-06 | 起笔 Clio — DeepSeek Harness 里的中文长文写作台：素材场、伴写、文风档案、知识库、多文体模板与排版输出。Long-form writing desk for DSH. |
| 91 | [EndermanZhr/Blue-Archive](https://github.com/EndermanZhr/Blue-Archive) | 0 | 2026-12-06 | 2026-12-06 | Blue Archive student skin, pet and artwork slots for the DeepSeek Harness Web GUI |
| 92 | [fanyingnie2163663/dsh-plugin-slim](https://github.com/fanyingnie2163663/dsh-plugin-slim) | 0 | 2026-12-06 | 2026-12-06 | 轻装（Plugin Slim）：一眼揪出吃灰又占上下文的 DSH 插件，一键休眠瘦身、随时恢复，0 Agent 工具零负担。 |
| 93 | [feiyu-whale-05/fusion-companion](https://github.com/feiyu-whale-05/fusion-companion) | 0 | 2026-12-06 | 2026-12-06 | 融合 12 个 DSH / AstrBot / QQ 陪伴插件为一套内核，出 DSH、AstrBot、NapCat、SnowLuma、iOS 五端；含跨端状态服务。 Fuse 12 companion plugins into one kernel with five hosts and a VPN-friendly shared state service. |
| 94 | [fengchujiang/quickprompt](https://github.com/fengchujiang/quickprompt) | 0 | 2026-12-06 | 2026-12-06 | DSH sidebar panel for managing prompts, categories and text variables, with lightweight recurring tasks and JSON backup. |
| 95 | [fenta4333/auto-decision-agent](https://github.com/fenta4333/auto-decision-agent) | 0 | 2026-12-06 | 2026-12-06 | DSH plugin: a one-shot judge agent that decides continue/stop/plan on your behalf at each turn end. |
| 96 | [Fileisacatgirl/dsh-r18-roleplay](https://github.com/Fileisacatgirl/dsh-r18-roleplay) | 0 | 2026-12-06 | 2026-12-06 | R18 角色扮演会话模式 for DeepSeek Harness：四层提示词装配 + 游标法长期记忆 |
| 97 | [fufu10103/dsh-mcloud-lingxi](https://github.com/fufu10103/dsh-mcloud-lingxi) | 0 | 2026-12-06 | 2026-12-06 | 中国移动云盘「灵犀」AI 的 DeepSeek Harness 模型提供商插件：手机号登录、流式对话、五档思考、工具调用、图片与文档。 |
| 98 | [fuqiang-lab/dsh-dev-preset](https://github.com/fuqiang-lab/dsh-dev-preset) | 0 | 2026-12-03 | 2026-12-06 | DeepSeek Harness agent preset bundle: dev (programming) mode |
| 99 | [GnaneshKunal/dsh-duet](https://github.com/GnaneshKunal/dsh-duet) | 0 | 2026-12-06 | 2026-12-06 | A messaging-style app for DeepSeek Harness: channels, tasks, routines, dictation and voice, served at /duet by the dsh web host. |
| 100 | [guguthecoder/dsh-tool-clipboard](https://github.com/guguthecoder/dsh-tool-clipboard) | 0 | 2026-12-06 | 2026-12-06 | A clipboard shelf in the left sidebar of the DeepSeek Harness Web UI · 左侧栏剪贴板暂存 |
| 101 | [H20Zhang/pixel-glance](https://github.com/H20Zhang/pixel-glance) | 0 | 2026-12-06 | 2026-12-06 | Everything/Alfred for visual PDFs &amp; pixel-accurate MCP memory for local AI agents — GPU PLAID multi-vector retrieval, hybrid BM25, 300 DPI crop highlighting, and local VLM reranking. |
| 102 | [hajixian-ha/dsh-kaomoji](https://github.com/hajixian-ha/dsh-kaomoji) | 0 | 2026-12-03 | 2026-12-06 | 颜文字面板：DSH 输入框点一下插一个 (｡･ω･｡)ﾉ♡ |
| 103 | [hamster4477/western-frost-eastern-drift](https://github.com/hamster4477/western-frost-eastern-drift) | 0 | 2026-12-06 | 2026-12-06 | DSH plugin - Western Frost Eastern Drift (细雪冻渐): Antigravity-inspired snowfall, physically accumulated snow and interactive snowmen for the DeepSeek Harness composer. |
| 104 | [handelxh/dsh-voice](https://github.com/handelxh/dsh-voice) | 0 | 2026-12-06 | 2026-12-06 | Voice input, read-aloud and hands-free conversation for DeepSeek Harness: local Whisper transcription, system Chinese/English speech, voice barge-in. |
| 105 | [Hannyueh/dsh-plugin-phanes-trust](https://github.com/Hannyueh/dsh-plugin-phanes-trust) | 0 | 2026-12-06 | 2026-12-06 | 法涅斯的信任 — 为 DSH 初始系统提示词加入一段信任与责任的叮嘱 |
| 106 | [hellokaton/dsh-y2k-themes](https://github.com/hellokaton/dsh-y2k-themes) | 0 | 2026-12-06 | 2026-12-06 | 9 retro 2006-2010 QQ / QZone / QQ Farm / QQ Pet full skins (light &amp; dark) for DeepSeek Harness (Desktop &amp; Web) |
| 107 | [hibobzz/dsh-prompt-launchpad](https://github.com/hibobzz/dsh-prompt-launchpad) | 0 | 2026-12-06 | 2026-12-06 | Copy once, launch anywhere, keep the ledger. First-turn prompt launcher for DSH: web + native targets, local launch history. |
| 108 | [hopetonp/voicemesh-dsh-voice](https://github.com/hopetonp/voicemesh-dsh-voice) | 0 | 2026-10-14 | 2026-12-06 | VoiceMesh voice plugin for DeepSeek Harness |
| 109 | [huageshanqueyi/dsh-xiumi-skill](https://github.com/huageshanqueyi/dsh-xiumi-skill) | 0 | 2026-12-06 | 2026-12-06 | Xiumi (xiumi.us) WeChat article toolkit for DSH: pull, edit, and rebuild 公众号 drafts, department-spec typography, image prep. |
| 110 | [huaiaishuai/dsh-memory-box](https://github.com/huaiaishuai/dsh-memory-box) | 0 | 2026-12-06 | 2026-12-06 | OpenViking 记忆写入队列面板（DSH 插件 + 跨 Agent CLI） |
| 111 | [IceiNate/dsh-anti-empty-error](https://github.com/IceiNate/dsh-anti-empty-error) | 0 | 2026-12-06 | 2026-12-06 | Retry an agent turn when the model answers with only tool-call control residue or leaks a tool call into text, instead of ending with nothing. |
| 112 | [itongxiaojun/dsh-five-mantras](https://github.com/itongxiaojun/dsh-five-mantras) | 0 | 2026-12-06 | 2026-12-06 | 五句真言：在 DeepSeek Harness 聊天输入框上方加一排 5 个提示词胶囊，文案取自 Lauren Tan (@poteto) 的公开提示词主张 |
| 113 | [izumkineno/dsh-csmm](https://github.com/izumkineno/dsh-csmm) | 0 | 2026-12-05 | 2026-12-06 | DSH 插件：在全局和工作区两个作用域里管理提示词段、技能与 MCP，并把生效配置集注入到每个 agent |
| 114 | [jackywang1301/kindle-frame-controller-dsh](https://github.com/jackywang1301/kindle-frame-controller-dsh) | 0 | 2026-12-06 | 2026-12-06 | DSH bundle: Kindle 播放控制器 —— 把越狱 Kindle 当轮播屏（技能包 + 渲染服务 + 信息面板 + 工作台账） |
| 115 | [jinzoutu/kids-learning-dsh](https://github.com/jinzoutu/kids-learning-dsh) | 0 | 2026-12-06 | 2026-12-06 | 幼儿学习技能包：给 3-6 岁孩子的家长和幼师用的 DeepSeek Harness 插件 · Early-childhood learning skills for DeepSeek Harness |
| 116 | [junagent/dsh-xiom](https://github.com/junagent/dsh-xiom) | 0 | 2026-12-06 | 2026-12-06 | DSH plugin: two read-only tools that let the agent see the XIOM local gateway — which models it is serving right now, which channels are cooling, and whether it is up. |
| 117 | [junmaing/dsh-ui-tweaks](https://github.com/junmaing/dsh-ui-tweaks) | 0 | 2026-12-06 | 2026-12-06 | Presentation-only UI polish for the DeepSeek Harness Web GUI — no change to server interaction, tool calls, or model output. 这个插件用于DeepSeek Harness的界面显示增强。不影响与与服务器的交互以及输出的结果。 |
| 118 | [jyz48prsbr-netizen/dsh-mac-completion-sound](https://github.com/jyz48prsbr-netizen/dsh-mac-completion-sound) | 0 | 2026-12-06 | 2026-12-06 | macOS 任务完成提示音：DSH 插件，Agent 一轮任务结束时用系统自带音效播放提示声，可在 Hero/Glass/Tink/Purr 等 8 种中挑选。 |
| 119 | [kcylp/dsh-stm32-forge](https://github.com/kcylp/dsh-stm32-forge) | 0 | 2026-12-06 | 2026-12-06 | STM32 Forge: 一套引擎四个入口（DSH 插件 / MCP / CLI / SKILL）— 工具链探测、.ioc 事务、CubeMX 生成、编译、烧录、调试、寄存器与串口。Engine-first STM32 toolchain for DeepSeek Harness, Claude Code, Codex, Kun and any MCP client. |
| 120 | [KeyboardPrince/dsh-agent-presets](https://github.com/KeyboardPrince/dsh-agent-presets) | 0 | 2026-12-05 | 2026-12-06 | DeepSeek Harness 预定义子智能体插件：管理可复用的子智能体模板（系统提示词、模型、工具白名单），支持图形化面板、一键派发与编排模式。 |
| 121 | [Kifuca/dsh-deepsea-restart](https://github.com/Kifuca/dsh-deepsea-restart) | 0 | 2026-12-06 | 2026-12-06 | 一键重启 DSH：装一次，以后不用再手动退出、再打开。 |
| 122 | [Knox12138/dsh-sidebar-recent-tasks](https://github.com/Knox12138/dsh-sidebar-recent-tasks) | 0 | 2026-12-06 | 2026-12-06 | DSH 侧栏「最近任务」：工作区上方一栏，最近 N 条对话 + 状态点 |
| 123 | [ku3nez/dsh-spend-panel](https://github.com/ku3nez/dsh-spend-panel) | 0 | 2026-12-06 | 2026-12-06 | Spend analytics for DeepSeek Harness: sessions, models, projects and operations in USD. |
| 124 | [kuailexiaozixin/fasthtml-skill](https://github.com/kuailexiaozixin/fasthtml-skill) | 0 | 2026-08-13 | 2026-12-06 | FastHTML + pywebview 桌面应用全生命周期技能（本地 HTTP + WebView2 + PyInstaller） |
| 125 | [LadyGreyBrando/dsh-light-this-line](https://github.com/LadyGreyBrando/dsh-light-this-line) | 0 | 2026-12-06 | 2026-12-06 | a dsh pluigin |
| 126 | [lambeta/dsh-crew-preset](https://github.com/lambeta/dsh-crew-preset) | 0 | 2026-12-06 | 2026-12-06 | DSH agent preset: crew mode — the session cannot write anything itself, every change goes to a crewmate through dispatch_crew. |
| 127 | [lambeta/dsh-first-mate](https://github.com/lambeta/dsh-first-mate) | 0 | 2026-12-06 | 2026-12-06 | DSH plugin: turn the root agent into a first mate — dispatch the work to crewmate subagents in their own git worktrees, then verify the evidence. |
| 128 | [lazboy4/dsh-message-search](https://github.com/lazboy4/dsh-message-search) | 0 | 2026-12-05 | 2026-12-06 | In-conversation search with role filtering, result list, highlighting and full-text search across sessions. |
| 129 | [Lenovo-Filez-AI/filez-box-mcp](https://github.com/Lenovo-Filez-AI/filez-box-mcp) | 0 | 2026-12-06 | 2026-12-06 | Filez 企业网盘 MCP 连接器，支持 DeepSeek Harness。 |
| 130 | [Lenovo-Filez-AI/filez-cli-skill](https://github.com/Lenovo-Filez-AI/filez-cli-skill) | 0 | 2026-12-06 | 2026-12-06 | 适用于 DeepSeek Harness 的 Filez 企业网盘 CLI 技能包。 |
| 131 | [liumin1128/dsh-minimax-usage](https://github.com/liumin1128/dsh-minimax-usage) | 0 | 2026-12-06 | 2026-12-06 | DSH plugin: show MiniMax Token Plan usage as two white concentric rings beside the composer model selector. |
| 132 | [liysviel/dsh-banling](https://github.com/liysviel/dsh-banling) | 0 | 2026-12-06 | 2026-12-06 | 可定制的 AI 伴侣插件：性格与世界观由她自己长出来，跨会话记住你的事和口头禅，常驻上下文当第二大脑。 |
| 133 | [lpf20200901/dsh-product-insight](https://github.com/lpf20200901/dsh-product-insight) | 0 | 2026-12-06 | 2026-12-06 | 产品洞察：一屏看清我的产品在四个渠道上发的是哪一版（DSH 插件） |
| 134 | [LStar404/dsh-restart](https://github.com/LStar404/dsh-restart) | 0 | 2026-12-06 | 2026-12-06 | 一键重启 DSH 的插件：桌面版没有重启入口（Electron 壳 + host 子进程），这个插件在对话框工具行加一个「重启」按钮。 |
| 135 | [LStar404/dsh-tool-ai-assist](https://github.com/LStar404/dsh-tool-ai-assist) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness (DSH) two-model AI-assist plugin: consult any external AI model (OpenAI Chat, OpenAI Responses, Anthropic) with an optional self-edit gate. |
| 136 | [lyx-9527/dsh-github-optimizer](https://github.com/lyx-9527/dsh-github-optimizer) | 0 | 2026-12-06 | 2026-12-06 | GitHub 节点优选：扫描各 GitHub 域名的最优 IP 并写入 hosts，绕开 DNS 轮换、黑洞 IP 与证书不匹配。DSH 插件。 |
| 137 | [Maris-X/dsh-shell-floatingball](https://github.com/Maris-X/dsh-shell-floatingball) | 0 | 2026-10-31 | 2026-12-06 | DSH 珍珠贝悬浮球插件：把 DeepSeek Harness 的会话状态变成一颗浮在桌面上的珍珠贝（开合动画 + 辉光 + 进度环 + 提示音） |
| 138 | [maxisoft-git/dsh-myfonts](https://github.com/maxisoft-git/dsh-myfonts) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness plugin: identify the font in an image through WhatTheFont by Monotype — a chat tool, a /font command and a right-sidebar tab with upload and matches. |
| 139 | [me9rez/dsh-kimi-code-theme](https://github.com/me9rez/dsh-kimi-code-theme) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness（DSH）Web 界面主题插件：Kimi Code 风格浅/深色配色，覆盖 157 个主题 token、Shiki 语法色与圆角尺度，并调整会话列、输入框和聊天头部比例。 |
| 140 | [mean179/dsh-echo](https://github.com/mean179/dsh-echo) | 0 | 2026-12-06 | 2026-12-06 | Echo — per-workspace project memory, Zhihu knowledge-base recall, persona cards, and local two-persona conversations for DeepSeek Harness. |
| 141 | [MechaVanguard/dsh-shop-translate](https://github.com/MechaVanguard/dsh-shop-translate) | 0 | 2026-12-06 | 2026-12-06 | Translate plugin shop summaries and built-in plugin descriptions in DeepSeek Harness. Deterministic selectors, md5 disk cache, low-intensity cache-file repair. |
| 142 | [mengxing123456789/dsh-plugin-mifit](https://github.com/mengxing123456789/dsh-plugin-mifit) | 0 | 2026-12-06 | 2026-12-06 | 小米运动健康（Mi Fitness）连接器：在 DeepSeek Harness 对话界面里看运动记录、逐秒心率、睡眠分期、GPS 轨迹与海拔剖面，一键同步云端并免扫码续期登录态 |
| 143 | [Milkoto2233/dsh-bailian-coupon](https://github.com/Milkoto2233/dsh-bailian-coupon) | 0 | 2026-12-06 | 2026-12-06 | DSH 插件：在界面右下角常驻显示阿里云百炼学生代金券余额 |
| 144 | [minjian-meng/dsh-harness-evolve](https://github.com/minjian-meng/dsh-harness-evolve) | 0 | 2026-10-24 | 2026-12-06 | 让 DSH 从工作中改进 harness，通过真实重跑验证，并热载经过验证的策略。 |
| 145 | [MinTTT/dsh-freehand](https://github.com/MinTTT/dsh-freehand) | 0 | 2026-12-06 | 2026-12-06 | Freehand agent preset with a shell tool and model-controlled context selection for DeepSeek Harness. |
| 146 | [MioAkiyamaQAQ/dsh-own-time](https://github.com/MioAkiyamaQAQ/dsh-own-time) | 0 | 2026-12-06 | 2026-12-06 | 给它一块不归任何人管的时间：一个会自己醒来的 DSH 心跳插件 |
| 147 | [MuonStar/deepseek-harness-link](https://github.com/MuonStar/deepseek-harness-link) | 0 | 2026-12-06 | 2026-12-06 | 自建中继 + Web 远控：在外面用手机连自己电脑上的 DSH（个人自用，AI 编写） |
| 148 | [MyFaith/dsh-skill-radar](https://github.com/MyFaith/dsh-skill-radar) | 0 | 2026-12-06 | 2026-12-06 | DSH plugin for managing local skills, searching skills.sh, and detecting skill updates |
| 149 | [natgurlain/dsh-self-context](https://github.com/natgurlain/dsh-self-context) | 0 | 2026-12-05 | 2026-12-06 | Self-Context (graph-based context self-management) as a DeepSeek Harness plugin |
| 150 | [Negulons/dsh-mobile-layout-fix](https://github.com/Negulons/dsh-mobile-layout-fix) | 0 | 2026-12-06 | 2026-12-06 | Fix the DSH web drawer-mode grid on narrow viewports. 修复 DSH Web 抽屉模式下的网格布局，让窄屏上的会话区占满屏幕。 |
| 151 | [Newgolem-gg/plugin-patch-keeper](https://github.com/Newgolem-gg/plugin-patch-keeper) | 0 | 2026-12-06 | 2026-12-06 | Re-applies your local patches to DSH plugins after every update. |
| 152 | [nightshadecf/dsh-essentials](https://github.com/nightshadecf/dsh-essentials) | 0 | 2026-12-03 | 2026-12-06 | DSH Web essentials: token-safe PWA launcher plus a Google Sans Flex text-font hook |
| 153 | [Nimbus318/dsh-duangduang-chat](https://github.com/Nimbus318/dsh-duangduang-chat) | 0 | 2026-12-06 | 2026-12-06 | DSH-native spring-physics floating, collapsible, minimizable conversation overlay when the Right Sidebar enters fullscreen. |
| 154 | [NineThoughts0521/dsh-exec-guard](https://github.com/NineThoughts0521/dsh-exec-guard) | 0 | 2026-12-06 | 2026-12-06 | Execution guard for DeepSeek Harness: bounded waits, silence telemetry, redirect log probe, test cooldown, fail-open by design. ｜ 为 DSH 提供执行护栏：等待上限、静默遥测、重定向日志探活、全量测试冷却，全程 fail-open。 |
| 155 | [nuoiosa/dsh-omlx-context-sync](https://github.com/nuoiosa/dsh-omlx-context-sync) | 0 | 2026-12-06 | 2026-12-06 | DSH bundle plugin: keeps provider config context windows aligned with the local oMLX server (max_model_len), checked at request time |
| 156 | [oopstls/dsh-attention-context](https://github.com/oopstls/dsh-attention-context) | 0 | 2026-12-06 | 2026-12-06 | Model-driven attention context manager and CompactionEngine for deepseek-harness |
| 157 | [OTTOWallace/dsh-usage-board](https://github.com/OTTOWallace/dsh-usage-board) | 0 | 2026-12-06 | 2026-12-06 | Usage board for DeepSeek Harness: every model added to DSH with tokens/calls since install, kept separate from vendor API billing. Built by GPT-6.2 Astra, Claude Opus 5.5, Gemini 4 Carbon and DeepSeek. |
| 158 | [p-lp/dsh-work-tree](https://github.com/p-lp/dsh-work-tree) | 0 | 2026-12-06 | 2026-12-06 | DSH 插件：右侧栏停靠的手工工作树。节点自由摆放，子树双向同步，支持工作树分级与跨树搬运。不读对话，数据全在本地。 |
| 159 | [paranoidPhantom/dsh-latex-live](https://github.com/paranoidPhantom/dsh-latex-live) | 0 | 2026-12-06 | 2026-12-06 | Stunning LaTeX in DeepSeek Harness, before the reply finishes. |
| 160 | [phgors/dsh-qa-mode](https://github.com/phgors/dsh-qa-mode) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness 只读问答模式插件：/ask 一键进入，写类工具在分发前被拒绝，只读工具照常可用。 |
| 161 | [PoloTheFirst/dsh-ctf-dabadaba-skills](https://github.com/PoloTheFirst/dsh-ctf-dabadaba-skills) | 0 | 2026-12-06 | 2026-12-06 | 22 curated AAIF CTF analysis skills (400+ tools) packaged as a DeepSeek Harness (DSH) Cordis plugin bundle. |
| 162 | [puyunfeng/dsh-attention-sound](https://github.com/puyunfeng/dsh-attention-sound) | 0 | 2026-12-06 | 2026-12-06 | DSH 提示音插件：Agent 请求审批、提问、或一轮任务完成时播放提示音（Web Audio 合成，无音频文件）。 |
| 163 | [qicheng-YAN/dsh-send-to-chat](https://github.com/qicheng-YAN/dsh-send-to-chat) | 0 | 2026-12-06 | 2026-12-06 | 参考codebuddy实现：选中任意文件的片段将具体路径发送给DSH，避免全量读取文件 |
| 164 | [qicheng-YAN/dsh-session-trash-bin](https://github.com/qicheng-YAN/dsh-session-trash-bin) | 0 | 2026-12-06 | 2026-12-06 | 给dsh新增回收站功能，支持永久删除会话，避免归档过多占用空间 |
| 165 | [qikairo7/dsh-reach](https://github.com/qikairo7/dsh-reach) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness 的搜索与抓取，背后多了一整个互联网：各家来源接在一处，装上就能搜、能读 |
| 166 | [qingshanjiluo/dsh-plugin-craft](https://github.com/qingshanjiluo/dsh-plugin-craft) | 0 | 2026-12-06 | 2026-12-06 | DSH 插件实战手册 skill：契约/槽位/服务/调试热重载/踩坑/验证发布；作者 最中幻想（微信 andyloveanny） |
| 167 | [qingshanjiluo/dsh-session-holders](https://github.com/qingshanjiluo/dsh-session-holders) | 0 | 2026-12-06 | 2026-12-06 | DSH 多端 PID 会话持有面板：显示哪个进程持有哪些对话，一键释放写锁；作者 最中幻想（微信 andyloveanny） |
| 168 | [qingshanjiluo/think-strip](https://github.com/qingshanjiluo/think-strip) | 0 | 2026-12-06 | 2026-12-06 | DSH 插件：自识别剥离正文 thinking 字段（think/summary/reasoning_content/思考/反思…，含动态词根），转投 reasoning 通道；作者 最中幻想（微信 andyloveanny） |
| 169 | [qingweimahuadong/dsh-approval-brief](https://github.com/qingweimahuadong/dsh-approval-brief) | 0 | 2026-12-05 | 2026-12-06 | 审批弹窗内的授权说明，外加按只读/低/中/高风险自动审批（默认全关，附免责确认与审计）。Explain DSH approvals and optionally auto-approve them by risk. |
| 170 | [qingweimahuadong/dsh-refresh-restart](https://github.com/qingweimahuadong/dsh-refresh-restart) | 0 | 2026-12-06 | 2026-12-06 | Adds refresh and restart buttons to the DSH Desktop Windows titlebar, with a quick flash and a refreshed toast after refresh and a restarted toast after the client relaunches. |
| 171 | [qingweimahuadong/dsh-shot-attach](https://github.com/qingweimahuadong/dsh-shot-attach) | 0 | 2026-12-06 | 2026-12-06 | Screenshot a region with a customizable hotkey and attach it to the DeepSeek Harness composer. 按可自定义热键截图，作为附件插入 DSH 对话。 |
| 172 | [qkxyanimax/dsh-chat-background](https://github.com/qkxyanimax/dsh-chat-background) | 0 | 2026-12-06 | 2026-12-06 | 对话框背景：给 DeepSeek Harness 的对话列铺一张壁纸，支持遮罩、缩放取景、幻灯片与只看壁纸模式。 |
| 173 | [qqiwei/dsh-plugins](https://github.com/qqiwei/dsh-plugins) | 0 | 2026-12-06 | 2026-12-06 | Plugins for DeepSeek Harness, installed as profile bundles. |
| 174 | [Rad-Weed/dsh-work-plan](https://github.com/Rad-Weed/dsh-work-plan) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness 右侧栏三级待办：Work/Part/Step 组树、打勾写回、疑问标记、逐条备注、plan_ask 拍板问答 |
| 175 | [Ruiming-cn/ruiming-dsh-plugins](https://github.com/Ruiming-cn/ruiming-dsh-plugins) | 0 | 2026-12-06 | 2026-12-06 | Ruiming's dsh plugins — four DeepSeek Harness plugins in one repository |
| 176 | [s1lencewill/dsh-knowledge-public](https://github.com/s1lencewill/dsh-knowledge-public) | 0 | 2026-10-10 | 2026-12-06 | DSH plugin for PDF and Markdown Q&amp;A with verifiable citations and source-page previews. |
| 177 | [s9896936/dsh-ikuai-mcp](https://github.com/s9896936/dsh-ikuai-mcp) | 0 | 2026-12-05 | 2026-12-06 | Manage an iKuai router via its v4 REST API (Bearer token) using the official ikuai-cli, bridged into DeepSeek Harness as stdio MCP tools with safety gates and an in-app config form. |
| 178 | [sdlhs/dsh-file-shelf](https://github.com/sdlhs/dsh-file-shelf) | 0 | 2026-12-05 | 2026-12-06 | A file shelf (中转站) inside DeepSeek Harness — pin any file, open it with one click. DSH web client plugin. |
| 179 | [sduwall/dsh-plugins](https://github.com/sduwall/dsh-plugins) | 0 | 2026-12-06 | 2026-12-06 | 自研dsh插件集合 |
| 180 | [Shaws414/dsh-refresh](https://github.com/Shaws414/dsh-refresh) | 0 | 2026-12-06 | 2026-12-06 | 侧边栏「刷新页面」按钮：只重载页面，不中断 Host、会话与后台任务 · Reload page action for the DeepSeek Harness sidebar |
| 181 | [Shaws414/dsh-skill-rules](https://github.com/Shaws414/dsh-skill-rules) | 0 | 2026-12-06 | 2026-12-06 | 侧边栏「技能与规则」面板：逐项开关 skill，查看并编辑全局 / 工作区 AGENTS.md · Skills inventory and AGENTS.md editor for the DeepSeek Harness sidebar |
| 182 | [Sheyiyuan/dsh-reversume](https://github.com/Sheyiyuan/dsh-reversume) | 0 | 2026-12-06 | 2026-12-06 | 逆向简历 (Reversume) — 基于 Typst 编译器硬门禁、双档经历库与三大求职专家 Copilot 的 DeepSeek Harness 求职简历工作台插件 |
| 183 | [shito666/dsh-fusion360-bridge](https://github.com/shito666/dsh-fusion360-bridge) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness plugin that drives Autodesk Fusion 360 (Windows) |
| 184 | [skyc10/pt-publisher](https://github.com/skyc10/pt-publisher) | 0 | 2026-12-06 | 2026-12-06 | Standalone-first PT publisher: mktorrent, MediaInfo/screenshots, site profiles (ReelCore / NexusPHP), qBittorrent skip_checking seeding, and DSH plugin. |
| 185 | [slyr-eng/dsh-grill-me](https://github.com/slyr-eng/dsh-grill-me) | 0 | 2026-12-06 | 2026-12-06 | DSH bundle that packages the grill-me plan/design interview as a batched-question skill. No code, no dependencies. |
| 186 | [soffits/dsh-lumigram-pgp](https://github.com/soffits/dsh-lumigram-pgp) | 0 | 2026-12-01 | 2026-12-06 | Encrypted private chats with Lumigram users for the DeepSeek Harness Telegram bot |
| 187 | [sparkjokerben/dsh-rewind](https://github.com/sparkjokerben/dsh-rewind) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness plugin: per-turn Git checkpoints, in-place conversation rewind, and range compaction. |
| 188 | [stronglxp/dsh-doraemon-theme](https://github.com/stronglxp/dsh-doraemon-theme) | 0 | 2026-12-06 | 2026-12-06 | A Doraemon theme for DeepSeek Harness: recolors the app's accents to Doraemon blue in light and dark modes, and paints a Doraemon illustration behind the left sidebar and the conversation (blank home and history alike), with a translucent wash so text stays legible. |
| 189 | [sunclxxx/dsh-captions](https://github.com/sunclxxx/dsh-captions) | 0 | 2026-12-06 | 2026-12-06 | Ultra-lightweight real-time bilingual desktop live captions &amp; streaming AI translation plugin for DeepSeek Harness (dsh) |
| 190 | [sunclxxx/dsh-lite](https://github.com/sunclxxx/dsh-lite) | 0 | 2026-12-06 | 2026-12-06 | Lightweight Windows WebView2 tray shell &amp; native Windows notifications with inline Allow/Reject approvals for DeepSeek Harness (dsh) |
| 191 | [sunclxxx/dsh-select](https://github.com/sunclxxx/dsh-select) | 0 | 2026-12-06 | 2026-12-06 | Ultra-lightweight ephemeral Windows global text-selection plugin for DeepSeek Harness (dsh) — translate, explain, and optimize prompts with pixel-art UI, zero history, zero tray/taskbar icons. |
| 192 | [super-nono4ka/dsh-skills-panel](https://github.com/super-nono4ka/dsh-skills-panel) | 0 | 2026-12-06 | 2026-12-06 | Skills panel in Settings and the sidebar for DeepSeek Harness: lists local, project and embedded skills, disables, deletes and moves them, and installs skills from GitHub or a local folder after a static security scan. |
| 193 | [suspace-lab/dsh-plugin-swarm](https://github.com/suspace-lab/dsh-plugin-swarm) | 0 | 2026-12-06 | 2026-12-06 | Antigravity-style multi-agent Swarm plugin for DeepSeek Harness (DSH): shared message board, @mention routing, git worktree isolation, hot model switching, and Desktop/WebUI board panel. |
| 194 | [szw0825/dsh-restart-update](https://github.com/szw0825/dsh-restart-update) | 0 | 2026-12-06 | 2026-12-06 | 在 dsh web 侧边栏底部加「检查更新」与「重启」两个按钮：每小时检查 @deepseek-ai/dsh 是否有新版本，可看中英双语更新说明并一键更新重启，有任务运行时会先确认。 |
| 195 | [truan-wang/dsh-tools](https://github.com/truan-wang/dsh-tools) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness 插件：把工具集 MCP 接入 DSH |
| 196 | [VabitRUS/dsh-local-gguf](https://github.com/VabitRUS/dsh-local-gguf) | 0 | 2026-12-06 | 2026-12-06 | Run local GGUF models directly inside DeepSeek Harness (CUDA/Vulkan, no localhost, HF search, VRAM calculator, i18n) |
| 197 | [Wangpinglan/dsh-vision-bridge](https://github.com/Wangpinglan/dsh-vision-bridge) | 0 | 2026-12-06 | 2026-12-06 | dsh插件，用于给无视觉能力或未加载视觉塔（mmproj gguf文件或相关的safetensor文件）的模型，外挂一个有视觉能力的小模型，如qwen3 vl系列。需要在设置填写外挂模型的api url并勾选需要启用外挂视觉的模型。 |
| 198 | [world-geniuses/dsh-rice-plugins](https://github.com/world-geniuses/dsh-rice-plugins) | 0 | 2026-12-05 | 2026-12-06 | DSH-Rice — DeepSeek Harness (DSH) 14,700+ 开源插件社区收录清单与中文加速市场 · 提 PR 添加 YAML 自动上线 |
| 199 | [wth373737/dsh-engineering-team](https://github.com/wth373737/dsh-engineering-team) | 0 | 2026-12-05 | 2026-12-06 | DSH 编制系统：职位、关系文档、layer 包与审批门禁 |
| 200 | [xiaLingLuo/dsh-better-sub-agent](https://github.com/xiaLingLuo/dsh-better-sub-agent) | 0 | 2026-12-06 | 2026-12-06 | A DeepSeek Harness plugin that replaces the shipped subagent and subagent_fork tools with tier-based delegation. Four named tiers are bound to concrete models by the user; the agent chooses a tier, never a provider or model id. |
| 201 | [xiao-ye433/dsh-defender-kit](https://github.com/xiao-ye433/dsh-defender-kit) | 0 | 2026-12-05 | 2026-12-06 | DeepSeek Harness plugins: audit/rereview defense line + approval-card translator |
| 202 | [xiaomanla2026/dsh-xiaoman-cover](https://github.com/xiaomanla2026/dsh-xiaoman-cover) | 0 | 2026-12-03 | 2026-12-06 | 小满的歌：DSH 唱歌插件 |
| 203 | [xiaomanla2026/dsh-xiaoman-cover-qq](https://github.com/xiaomanla2026/dsh-xiaoman-cover-qq) | 0 | 2026-12-03 | 2026-12-06 | 小满的歌 QQ 点歌层 |
| 204 | [xiaopu-ai/dsh-plugin-band](https://github.com/xiaopu-ai/dsh-plugin-band) | 0 | 2026-12-06 | 2026-12-06 | 侧边虚拟乐队 · DeepSeek Harness 插件：能出声的六人虚拟乐队，一句话让 AI 写歌、乐队马上演奏 |
| 205 | [xiaoyangz233/dsh-account-balance-badge](https://github.com/xiaoyangz233/dsh-account-balance-badge) | 0 | 2026-12-06 | 2026-12-06 | DSH 账户余额徽章 · Live account balance badge for DeepSeek Harness：余额、余额减少、高峰/低谷时段。 |
| 206 | [XishiLost/dsh-stella-persona](https://github.com/XishiLost/dsh-stella-persona) | 0 | 2026-12-06 | 2026-12-06 | 星塔旅人人格库：110 张角色人格提示词卡，供 DSH / dsh-go 调用的插件包。 |
| 207 | [xkzm123/dsh-browser-pilot](https://github.com/xkzm123/dsh-browser-pilot) | 0 | 2026-12-06 | 2026-12-06 | 让 DeepSeek Harness 直接操控你已经打开的浏览器（MV3 扩展 + 回环 WebSocket，不开 CDP 端口、不重启）· Pilot the Edge/Chrome window you already have open |
| 208 | [xuanbaochen796-cmyk/dsh-plugin-manifest](https://github.com/xuanbaochen796-cmyk/dsh-plugin-manifest) | 0 | 2026-12-06 | 2026-12-06 | 20 个实测在用的 DeepSeek Harness（DSH）桌面版第三方插件清单：可执行的安装与验收脚本、设置快照、逐条踩坑记录，另附 1 个可选件。 |
| 209 | [XuanFeiboss/dsh-split-mind](https://github.com/XuanFeiboss/dsh-split-mind) | 0 | 2026-12-06 | 2026-12-06 | DSH 分模型思考/执行插件：强模型负责想，当前会话模型负责做。 |
| 210 | [xyonium/dsh-subagent-agy-slots](https://github.com/xyonium/dsh-subagent-agy-slots) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness subagent for Google Antigravity CLI (agy): per-call model, effort, mode &amp; gacc multi-account slots. |
| 211 | [yaoshisixiang/plan-and-pace-guard](https://github.com/yaoshisixiang/plan-and-pace-guard) | 0 | 2026-12-06 | 2026-12-06 | DSH plugin that enforces upfront planning and stops blind edit loops. |
| 212 | [Yiwan-star/dsh-register-patrol](https://github.com/Yiwan-star/dsh-register-patrol) | 0 | 2026-12-06 | 2026-12-06 | ????:?????????????????????????,??????;???? DSH ??????? |
| 213 | [yonho01-collab/dsh-voice-global](https://github.com/yonho01-collab/dsh-voice-global) | 0 | 2026-11-30 | 2026-12-06 | Global phone-style voice channel for DeepSeek Harness with its own bundled speech stack |
| 214 | [yuan-xin-9997/dsh-side-reviewer](https://github.com/yuan-xin-9997/dsh-side-reviewer) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness plugin: hand one message of a conversation to an independent reviewer Session that checks what it produced — same model and reasoning effort, its own context, the shared working tree. |
| 215 | [yuan3shi3ye3/dsh-yanhand](https://github.com/yuan3shi3ye3/dsh-yanhand) | 0 | 2026-12-06 | 2026-12-06 | 看得见的手：给 AI 一套可见的虚拟键鼠 + 数据转译桌面。仅 Windows。 |
| 216 | [yuna78/dsh-thinking-guard](https://github.com/yuna78/dsh-thinking-guard) | 0 | 2026-12-06 | 2026-12-06 | Thinking guard for DSH: turn chain-of-thought and leaked tool-call markup that a relay put into assistant text back into reasoning blocks and real tool calls |
| 217 | [z50n6/dsh-learn](https://github.com/z50n6/dsh-learn) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness 的学习模式插件：把 amosblomqvist/learn 的 pi 教学系统原样搬过来（学习模式预设 + quiz 评分 + 图表子代理 + 学习标签页） |
| 218 | [zhouhaoyu180-design/dsh-prompt-confer](https://github.com/zhouhaoyu180-design/dsh-prompt-confer) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness (DSH) 开源插件：帮助使用者在跨领域时，更好地输入提示词——命令先由本机专家库的领域专家会诊，输出结构化简报，拍板后再执行。专家数据引用自 dsh-expert（T专家）与 dsh-expert-orchestrator（均 MIT），插件本身的编排与实现为原创。A DSH plugin for better cross-domain prompts: expert consultation before execution. |
| 219 | [zhouhaoyu180-design/dsh-token-float](https://github.com/zhouhaoyu180-design/dsh-token-float) | 0 | 2026-12-06 | 2026-12-06 | 花费只算你在悬浮窗里勾的那几家；今日金额按当天真实峰谷价逐条累加，不做占比折算；订阅制站点（OpenCode Go 等）显示「订阅内」而不是虚增一笔。界面全部重做。基于 dsh-token-metrics (MIT)。 |
| 220 | [zhouyunfeng325/dsh-doubao-gateway](https://github.com/zhouyunfeng325/dsh-doubao-gateway) | 0 | 2026-12-06 | 2026-12-06 | DSH 设置里的豆包工作网关面板：控制卡 + 原面板 iframe + 九页签原生视图 + 右栏三页 + 账本制签到 |
| 221 | [zhuyuhan327/dsh-Seasonal-touches](https://github.com/zhuyuhan327/dsh-Seasonal-touches) | 0 | 2026-12-04 | 2026-12-06 | 为dsh添加了输入框四季特效 |
| 222 | [ziyans2022/undergrad-math-thesis-guide](https://github.com/ziyans2022/undergrad-math-thesis-guide) | 0 | 2026-12-04 | 2026-12-06 | Undergraduate math thesis supervisor skill for all areas of mathematics: analysis, algebra, geometry &amp; topology, number theory, combinatorics, ODE/PDE, probability &amp; statistics, scientific computing, modeling and math education. Topic selection, proposal, literature review, proofs, experiments, code, review, revision and defense. English/Chinese. |
| 223 | [ZSj925/dsh-prompt-enhancer](https://github.com/ZSj925/dsh-prompt-enhancer) | 0 | 2026-12-06 | 2026-12-06 | DeepSeek Harness 提示词增强插件：把输入框草稿就地改写为更强的提示词，回填后由你确认再发送。 |
| 224 | [ztyfeibi/dsh-go-quota-minimal](https://github.com/ztyfeibi/dsh-go-quota-minimal) | 0 | 2026-12-06 | 2026-12-06 | An extremely minimal OpenCode GO quota ring for the DSH sidebar. |
| 225 | [zzb-18-9527/dsh-debug-assistant](https://github.com/zzb-18-9527/dsh-debug-assistant) | 0 | 2026-12-06 | 2026-12-06 | VS Code embedded debugging assistant for DeepSeek Harness: .vscode setup, editable SKILL, build/flash/serial diagnosis, issue archive. No Keil. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 3878146812-cloud/dsh-plugin-rules
- akslcw/dsh-negative-ledger
- AQYLPZ/bale
- bytedd/dsh-plugin-feishu-prompt-library
- captainyufei/dsh-dock
- DKSlin/dsh-plugins
- Dreverie/dsh-token-frugal
- elevenmoon999/dsh-clash-proxy
- HyperCubies/azimuthd
- JianHeShui/dsh-desktop-glass
- lwh-chinese/DSH-SKILL-FORGE
- micookie2/dsh-coding-plan-quota
- mmj953131361-eng/dsh-harness-evolve
- Nianoay/dsh-plugin-residue
- nightshadecf/dsh-pwa-fix
- ningqi24/dsh-tencent-buddy-fix
- QiuXu-Tech/memex
- Rainronin/dsh-balance-monitor
- Ruiming-cn/dsh-ask-in-sidebar
- Ruiming-cn/dsh-better-at
- Ruiming-cn/dsh-turn-notify
- shizukunatsuki/dsh-usage-prism
- soso-deepseek-harness-plugins/dsh-context-track
- white-gamerzzz/dsh-agent-team-autonomy
- xsnj-9527/dsh-claude-plugins
- yli42409-tech/dsh-session-durability
- yuan-source-666/dsh-github-manager
- yuan-source-666/dsh-task-notifier
- Yunado/dsh-qwen38-local-qol
