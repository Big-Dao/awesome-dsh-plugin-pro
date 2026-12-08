# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-08**
- 快照日期 / Snapshot date: **2026-12-08 (UTC)**
- 待审核 / Pending: **255**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **63**
- Star 异常增长 / Star-growth alerts: **11** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **20**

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

对比上一份快照 **2026-12-06** / vs previous snapshot **2026-12-06**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **11**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Primordial-Order/dsh-tianshu-tui](https://github.com/Primordial-Order/dsh-tianshu-tui) | 待审 / pending | 323 | +3 | 17 | 116d | 待审高星 | 核准即榜 #107 |
| ⚠️ [Minglink/dsh-jailbreak-workflow](https://github.com/Minglink/dsh-jailbreak-workflow) | 已核准 / approved | 2361 | +629 | 726 | 36d | 日增百星、冲入 Top 20 | 日增 +629★；冲入 Top 20（21→16） |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 95722 | +472 | 2741 | 74d | 日增百星 | 日增 +472★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 12461 | +411 | 1381 | 1113d | 日增百星 | 日增 +411★；已不进榜单 |
| ⚠️ [nexu-io/open-design](https://github.com/nexu-io/open-design) | 已核准 / approved | 111453 | +155 | 12557 | 223d | 日增百星 | 日增 +155★；已不进榜单 |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 已核准 / approved | 1209 | +155 | 111 | 20d | 日增百星 | 日增 +155★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 77527 | +138 | 2826 | 440d | 日增百星 | 日增 +138★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 19111 | +134 | 1900 | 210d | 日增百星 | 日增 +134★；已不进榜单 |
| ⚠️ [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | 已核准 / approved | 31864 | +124 | 3339 | 232d | 日增百星 | 日增 +124★；已不进榜单 |
| ⚠️ [Fei-Craft/DS-Bot](https://github.com/Fei-Craft/DS-Bot) | 已核准 / approved | 10019 | +103 | 1014 | 61d | 日增百星 | 日增 +103★ |
| ⚠️ [tencentmusic/modus](https://github.com/tencentmusic/modus) | 已核准 / approved | 294 | +92 | 20 | 51d | 榜单跃升 | 榜单 167→114 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `2151649856sjs-create/joycode-proxy` → `jin-shuo/joycode-proxy` — owner changed — transfer needs review
- `2151649856sjs-create/qoder-proxy` → `jin-shuo/qoder-proxy` — owner changed — transfer needs review
- `dkjsiogu/dsh-file-path` → `dkjsiogu-lab/dsh-file-path` — owner changed — transfer needs review
- `dkjsiogu/dsh-path-browser` → `dkjsiogu-lab/dsh-path-browser` — owner changed — transfer needs review
- `huiliyi37/dsh-tianshu-tui` → `Primordial-Order/dsh-tianshu-tui` — owner changed — transfer needs review
- `Manbaout-08/dsh-purge` → `Jackson-118/dsh-purge` — owner changed — transfer needs review
- `mux9056-bot/dsh-theme` → `xiabanxueai/dsh-theme` — owner changed — transfer needs review
- `william-jin-cmu/dsh-artifact` → `williamjinq/dsh-artifact` — owner changed — transfer needs review
- `william-jin-cmu/dsh-companion` → `williamjinq/dsh-companion` — owner changed — transfer needs review
- `william-jin-cmu/dsh-evolve` → `williamjinq/dsh-evolve` — owner changed — transfer needs review
- `william-jin-cmu/dsh-global-launcher` → `williamjinq/dsh-global-launcher` — owner changed — transfer needs review
- `william-jin-cmu/dsh-native-runtimes` → `williamjinq/dsh-native-runtimes` — owner changed — transfer needs review
- `william-jin-cmu/dsh-screen` → `williamjinq/dsh-screen` — owner changed — transfer needs review
- `william-jin-cmu/dsh-stickers` → `williamjinq/dsh-stickers` — owner changed — transfer needs review
- `william-jin-cmu/dsh-vision` → `williamjinq/dsh-vision` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `william-jin-cmu/cetus` → `williamjinq/cetus` — owner changed — transfer needs review
- `Mvyvn/dsh-desktop-notify` → `YunAxis/dsh-desktop-notify` — owner changed — transfer needs review
- `qianyu0620/Privacy-Compliance-Checker` → `qianyu0620/Privacy-Policy-Checker` — rename detected, but no stored reference found — check manually
- `Smazinge/dsh-baidu-backup` — identity change: repository id 1478648973 → 1487898306 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [Primordial-Order/dsh-tianshu-tui](https://github.com/Primordial-Order/dsh-tianshu-tui) ⚠️ | 323 | 2026-08-13 | 2026-12-08 | 官方 DeepSeek Harness 的交互式终端 UI 插件：自研 ANSI 极简交互渲染、流式 Markdown/工具卡、16+ 主题、slash 命令与选择器、输入历史与本地偏好持久化、LSP 诊断、memory记忆，很丝滑的开发体验。 |
| 2 | [williamjinq/cetus](https://github.com/williamjinq/cetus) | 153 | 2026-06-27 | 2026-12-08 | One macOS app for Claude Code, Codex, and every agent runtime you use — scheduled runs, global hotkey launcher, per-run git worktrees, one review board. |
| 3 | [01men/ybkkasi](https://github.com/01men/ybkkasi) | 105 | 2026-10-13 | 2026-12-08 | One control plane for every AI asset — MCP servers, skills, agents, model gateways, AI apps, NAS. Self-hosted ledger with lifecycle state machine, 94 permission points, department × agent × skill cost attribution, audit trail. MIT, zero runtime deps (Node 22 + node:sqlite). 企业 AI 资产治理。 |
| 4 | [jihe520/agent-graph](https://github.com/jihe520/agent-graph) | 103 | 2026-11-04 | 2026-12-08 | 把 ADE（agent 开发环境）的主交互元素从「会话」换成「git graph」的一次交互探索 |
| 5 | [williamjinq/dsh-vision](https://github.com/williamjinq/dsh-vision) | 31 | 2026-08-05 | 2026-12-08 | dsh 插件：给纯文本 DeepSeek 加视觉——view_image 工具桥接任意 OpenAI 兼容 VLM（默认智谱免费档，实测 4 厂商 10 模型） |
| 6 | [williamjinq/dsh-stickers](https://github.com/williamjinq/dsh-stickers) | 26 | 2026-08-08 | 2026-12-08 | DSH WebUI sticker plugin for bidirectional user and agent reactions |
| 7 | [qianyu0620/Privacy-Policy-Checker](https://github.com/qianyu0620/Privacy-Policy-Checker) | 15 | 2026-11-04 | 2026-12-08 | 公众号/生活号隐私政策合规检测：97 项逐项判定、人工实测待办、符合模板的 Word 报告与 Excel 汇总表。可独立运行（本地 Web UI），也是 DeepSeek Harness 插件。 |
| 8 | [williamjinq/dsh-evolve](https://github.com/williamjinq/dsh-evolve) | 13 | 2026-08-06 | 2026-12-08 | 自进化插件：agent 在 session 内随对话给自己长出/剪掉能力 —— evolve_add 热挂载持久化 cordis 插件（下一 step 工具即可见），evolve_remove 可逆卸载，重启自动恢复 |
| 9 | [Jackson-118/dsh-purge](https://github.com/Jackson-118/dsh-purge) | 12 | 2026-11-04 | 2026-12-08 | Permanently delete DeepSeek Harness sessions and workspaces — real disk deletion, right in the session menu. |
| 10 | [Ralirael/dsh-life-planner](https://github.com/Ralirael/dsh-life-planner) | 10 | 2026-11-19 | 2026-12-08 | DSH Desktop 的任务计划 + 学习模式插件：任务树、日历、看板、学习知识库、错题与习惯（本地 SQLite） |
| 11 | [Stijnus/dsh-workspace-studio](https://github.com/Stijnus/dsh-workspace-studio) | 5 | 2026-10-25 | 2026-12-08 | Move and organize DeepSeek Harness conversations across workspaces. Copies history to the target workspace and archives the original. |
| 12 | [YunAxis/dsh-desktop-notify](https://github.com/YunAxis/dsh-desktop-notify) | 5 | 2026-08-29 | 2026-12-08 | 为DSH会话事件推送桌面通知 |
| 13 | [Arrosam/dsh-fishball](https://github.com/Arrosam/dsh-fishball) | 4 | 2026-10-11 | 2026-12-08 | Fishball: an always-on personal assistant session for DeepSeek Harness. It gathers and sorts information, hands work to other sessions, and never writes local files. |
| 14 | [williamjinq/dsh-companion](https://github.com/williamjinq/dsh-companion) | 4 | 2026-08-05 | 2026-12-08 | Archived dsh edition — moved to https://github.com/drewnekota/cetus |
| 15 | [hongmaple0820/dsh-plugin-pack](https://github.com/hongmaple0820/dsh-plugin-pack) | 3 | 2026-11-16 | 2026-12-08 | DeepSeek Harness: Everything is a Plugin. |
| 16 | [sanjusss/ssh-persistent](https://github.com/sanjusss/ssh-persistent) | 3 | 2026-09-24 | 2026-12-08 | SSH 长连接管理:直连/跳板机/堡垒机统一入口,命令与文件传输复用同一条连接,适合人工排查和 AI agent 调用 |
| 17 | [StarCried/starlite-desktop](https://github.com/StarCried/starlite-desktop) | 3 | 2026-08-18 | 2026-12-08 | A lightweight Windows VRM desktop companion for DeepSeek Harness (DSH), Codex, and Antigravity (local &amp; Remote SSH), with animation mapping, multi-agent switcher, and interactive bubbles. |
| 18 | [xiabanxueai/dsh-theme](https://github.com/xiabanxueai/dsh-theme) | 3 | 2026-08-17 | 2026-12-08 | DeepSeek Harness 主题插件 · 30 款即插即用主题（零依赖 DSH 客户端插件 + 独立 CSS）/ 30-theme pack for DeepSeek Harness web UI |
| 19 | [clevali/dsh-guidedog](https://github.com/clevali/dsh-guidedog) | 2 | 2026-12-07 | 2026-12-08 | Transparent vision bridge for text-only DeepSeek Harness models: an image-capable model describes images, the selected model answers, and every bridged reply discloses who saw what. |
| 20 | [ikashana/dsh-compaction-ggrc](https://github.com/ikashana/dsh-compaction-ggrc) | 2 | 2026-12-07 | 2026-12-08 | Gauge-Guided Reversible Compaction (GGRC): prefix-KV-cache-preserving, model-controlled, zero-deadlock context compaction plugin for DeepSeek Harness. |
| 21 | [pengtang1024/dsh-smart-provider](https://github.com/pengtang1024/dsh-smart-provider) | 2 | 2026-11-25 | 2026-12-08 | DSH 智能模型路由：在已配置的供应商路由间按序故障转移，提供多账号池、账号择优、三层健康自管理与离线成本统计。虚拟目录只暴露一个 smart 模型。 |
| 22 | [a123a593/dsh-sidankang-memory](https://github.com/a123a593/dsh-sidankang-memory) | 1 | 2026-12-06 | 2026-12-08 | DeepSeek Harness（DSH）长期记忆插件：七层记忆、可编辑记忆库、回收站。基于 meow-memory 0.33.6（MIT）。 |
| 23 | [AGE-1000/dsh-visualstudio-using](https://github.com/AGE-1000/dsh-visualstudio-using) | 1 | 2026-12-07 | 2026-12-08 | DeepSeekRuntime plugin that drives the Visual Studio debugger over EnvDTE COM: debug control, breakpoints, locals, stack, output, CPU/memory metrics, scripted auto-debug. |
| 24 | [ananke2077/dsh-office-desk](https://github.com/ananke2077/dsh-office-desk) | 1 | 2026-12-07 | 2026-12-08 | 右侧栏悬浮 Office 工具栏：缩放、查找、剪贴板、词典与 Word/PDF 工具，全部作用在已打开的预览上。 |
| 25 | [anthony1x6000/dsh-cu](https://github.com/anthony1x6000/dsh-cu) | 1 | 2026-10-13 | 2026-12-08 | Deepseek harness computer use skill for plasma 6 |
| 26 | [Aside486/Fish-plugin](https://github.com/Aside486/Fish-plugin) | 1 | 2026-12-07 | 2026-12-08 | 让你的鱼可以在【鱼的世界】里开店，谈恋爱 |
| 27 | [ChongYuGit/dsh-glossary-toolbox](https://github.com/ChongYuGit/dsh-glossary-toolbox) | 1 | 2026-12-02 | 2026-12-08 | dsh 插件：在输入框左侧加一个「术语」按钮，打开后是一个可检索的术语面板。 |
| 28 | [dawnStamp/dsh-live-orchestrator](https://github.com/dawnStamp/dsh-live-orchestrator) | 1 | 2026-12-07 | 2026-12-08 | Orchestrate local DeepSeek Harness (DSH) Desktop as a live worker from Antigravity, Codex, or any MCP host. · 让 Antigravity、Codex 等外部编排端实时调度本机 DSH 桌面端干活 |
| 29 | [EquityQ/dsh-orchestrator](https://github.com/EquityQ/dsh-orchestrator) | 1 | 2026-12-07 | 2026-12-08 | Native multi-layer AI orchestration plugin for DeepSeek Harness (DSH) |
| 30 | [geluoruixilan444-jpg/dsh-skilldex](https://github.com/geluoruixilan444-jpg/dsh-skilldex) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 的 Skill 图鉴：扫描本机所有 skill，诊断坏掉的和装重了的，在设置页里直接浏览、搜索、复制唤起口令。 |
| 31 | [gengwg/dsh-message-links](https://github.com/gengwg/dsh-message-links) | 1 | 2026-12-06 | 2026-12-08 | DeepSeek Harness plugin: clickable links in the messages you send, without unmasking secrets |
| 32 | [gengwg/dsh-session-nav](https://github.com/gengwg/dsh-session-nav) | 1 | 2026-12-06 | 2026-12-08 | DeepSeek Harness plugin: Alt+Up/Down for sessions, Alt+Shift+Up/Down for workspaces |
| 33 | [ignotuss/dsh-token-inspector](https://github.com/ignotuss/dsh-token-inspector) | 1 | 2026-12-06 | 2026-12-08 | Per-plugin token attribution for DeepSeek Harness (DSH) sessions |
| 34 | [jin-shuo/joycode-proxy](https://github.com/jin-shuo/joycode-proxy) | 1 | 2026-10-16 | 2026-12-08 | OpenAI-compatible local proxy exposing JoyCode (JD Cloud JoyCoder) credits, plus a DSH model-provider plugin |
| 35 | [jin-shuo/qoder-proxy](https://github.com/jin-shuo/qoder-proxy) | 1 | 2026-10-16 | 2026-12-08 | OpenAI-compatible local proxy exposing Qoder CN credits as a /v1/chat/completions API, plus a DSH model-provider plugin |
| 36 | [jj55582498-ship-it/dsh-brickplus](https://github.com/jj55582498-ship-it/dsh-brickplus) | 1 | 2026-12-07 | 2026-12-08 | 砖加模式：1+1＜2 —— 选俩八竿子打不着的砖加亲嘴融合，强行把两套黑话拧成同一句话胡说八道。 |
| 37 | [Junt184/dsh-cot-markdown-export](https://github.com/Junt184/dsh-cot-markdown-export) | 1 | 2026-12-08 | 2026-12-08 | DSH plugin: right-click a Session to download its full conversation, including the agent's chain of thought, as Markdown |
| 38 | [jyz48prsbr-netizen/dsh-chatglm-link](https://github.com/jyz48prsbr-netizen/dsh-chatglm-link) | 1 | 2026-11-22 | 2026-12-08 | DSH plugin: embed Zhipu ChatGLM (AgentMore) web app in a sidebar panel |
| 39 | [jyz48prsbr-netizen/dsh-mimo-studio-link](https://github.com/jyz48prsbr-netizen/dsh-mimo-studio-link) | 1 | 2026-11-22 | 2026-12-08 | DSH plugin: embed Xiaomi MiMo Studio web app in a sidebar panel |
| 40 | [kidd520wang-rgb/dsh-kanban](https://github.com/kidd520wang-rgb/dsh-kanban) | 1 | 2026-12-07 | 2026-12-08 | A Jira-like kanban board for DeepSeek Harness, where task status follows live session activity. |
| 41 | [lewisyoung0914/dsh-ops-workbench](https://github.com/lewisyoung0914/dsh-ops-workbench) | 1 | 2026-12-04 | 2026-12-08 | DSH 运维工作台 · Ops Workbench — SSH server ops panel for DeepSeek Harness: host metrics, systemd, Kubernetes, Docker, SFTP files, interactive terminal, QPS and error logs. |
| 42 | [libin199395-arch/dsh-plugin-solution](https://github.com/libin199395-arch/dsh-plugin-solution) | 1 | 2026-12-05 | 2026-12-08 | 方案工作台 |
| 43 | [LuuMoss/dsh-yache-pet](https://github.com/LuuMoss/dsh-yache-pet) | 1 | 2026-12-07 | 2026-12-08 | 雅澈本地语音桌宠插件（DSH 桌面端）：唤醒词 + 本地 SenseVoice 听 + Qwen3-TTS 克隆嘴，接当前 DSH 会话当大脑 |
| 44 | [mark-qtech/dsh-pixel-world](https://github.com/mark-qtech/dsh-pixel-world) | 1 | 2026-12-06 | 2026-12-08 | 像素世界 (Pixel World) — Live 16-bit pixel-art world visualization of DeepSeek Harness sessions &amp; subagents |
| 45 | [mermergi/TTS-Server-for-DSH](https://github.com/mermergi/TTS-Server-for-DSH) | 1 | 2026-11-29 | 2026-12-08 | 把 TTS Server 引擎插件导入 DSH 作为朗读合成后端（豆包 VoiceGenie / CosyVoice v3.5 Flash）· 适配 0.2.3-alpha.3 |
| 46 | [MrXiaoM/dsh-theme-darcula](https://github.com/MrXiaoM/dsh-theme-darcula) | 1 | 2026-12-07 | 2026-12-08 | 将 DSH 改成经典 JetBrains IDEA 主题风格 (Darcula) |
| 47 | [nalou1/dsh-token-slimmer](https://github.com/nalou1/dsh-token-slimmer) | 1 | 2026-12-08 | 2026-12-08 | Reversible, lossless tool-output slimmer for DeepSeek Harness (compress + dedupe + expand + stats). |
| 48 | [niweixiaoshihaomei/dsh-session-butler](https://github.com/niweixiaoshihaomei/dsh-session-butler) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: per-session token &amp; cost accounting, plus a 15-day recoverable trash for deleted conversations. |
| 49 | [nobodysniper18/dsh-qmt-workbench](https://github.com/nobodysniper18/dsh-qmt-workbench) | 1 | 2026-12-07 | 2026-12-08 | QMT 量化策略工作台 —— 面向迅投 QMT / 极智灵用户的 DeepSeek Harness（DSH）插件。在 DSH 左侧栏一键纳管 QMT 策略目录：文件级可写白名单、GBK/GB18030/Big5 编码无损读写（gbk_read / gbk_edit / gbk_write）、QMT 加密策略文件拦截、Git 每回合自动存档与回滚、Shiki 语法高亮预览，内置迅投 API 知识库（行情 / 交易 / 枚举 / 完整示例）与 QMT 策略编写规范 V1.3。Windows / macOS，MIT 协议。 |
| 50 | [panmaci4676/dsh-access-gate-hppro](https://github.com/panmaci4676/dsh-access-gate-hppro) | 1 | 2026-11-22 | 2026-12-08 | DSH 远程访问认证门禁 + HP PRO 内网穿透面板：设备ID/版本自由填、一键下载启停、开机自启、实时日志与解读。fork 自 dsh-access-gate 0.8.0。 |
| 51 | [qhzy1999/dsh-session-batch-delete](https://github.com/qhzy1999/dsh-session-batch-delete) | 1 | 2026-12-07 | 2026-12-08 | 批量删除 DeepSeek Harness 侧边栏会话，带确认弹窗与 5 秒恢复窗口 \| Batch delete sessions in the DeepSeek Harness sidebar with a confirm dialog and 5-second restore window. |
| 52 | [qinvnb/dsh-cursor-integration](https://github.com/qinvnb/dsh-cursor-integration) | 1 | 2026-11-13 | 2026-12-08 | Use Cursor SDK models in DeepSeek Harness with multi-account routing, native session reuse, and a usage status bar. |
| 53 | [raj601822-debug/dsh-consult-advisor](https://github.com/raj601822-debug/dsh-consult-advisor) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness advisor plugin: independent second-model review with a one-switch UI, /advisor command, full-conversation forwarding, redaction, and route contract enforcement. |
| 54 | [Seramys/dshq](https://github.com/Seramys/dshq) | 1 | 2026-12-07 | 2026-12-08 | 为 DeepSeek Harness (DSH) 插件打造的质量门禁与认证平台：真实卸载、effect 泄漏、生命周期、HMR、跨版本矩阵、质量分、徽章、CI 门禁与 registry。能启动 ≠ 能卸载。\| Quality gates &amp; certification for DeepSeek Harness (DSH) plugins: real unload, effect leaks, lifecycle, HMR, cross-version matrix, score, badge, CI gate and registry. It boots ≠ it unloads cleanly. |
| 55 | [SuShuheng/dsh-windows-acl-logon-dacl-fix](https://github.com/SuShuheng/dsh-windows-acl-logon-dacl-fix) | 1 | 2026-10-22 | 2026-12-08 | Reversible compatibility fix for a Windows workspace-write sandbox startup issue in DeepSeek Harness Desktop 0.2.1-rc.2. |
| 56 | [TonyStartCoding/Notefold](https://github.com/TonyStartCoding/Notefold) | 1 | 2026-12-03 | 2026-12-08 | Notefold 1.0 — a local notes plugin for DeepSeek Harness, with folders, tags, rich text and conversation capture. |
| 57 | [windf1y/dsh-img-pin](https://github.com/windf1y/dsh-img-pin) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness图片区域标注插件：发送前框选区域并添加备注，发送时静默注入紧凑坐标文本 |
| 58 | [WmjXiaoJun/dsh-vox](https://github.com/WmjXiaoJun/dsh-vox) | 1 | 2026-12-04 | 2026-12-08 | Voice terminal plugin for DeepSeek Harness: turn an ESP32 voice chip into DSH's ears and mouth (push-to-talk, wake words, on-device menu, image push). |
| 59 | [wswfm638/dsh-deep-research](https://github.com/wswfm638/dsh-deep-research) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: multi-engine deep search, clean page extraction, site sitemap/feed discovery and bounded crawling, plus academic, Hacker News, npm and Stack Overflow indexes. |
| 60 | [wswfm638/dsh-delete](https://github.com/wswfm638/dsh-delete) | 1 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: permanently delete sessions and their stored logs, from the sidebar or through a delete_session tool. |
| 61 | [xzh123456-cmd/dsh-hina-plugins](https://github.com/xzh123456-cmd/dsh-hina-plugins) | 1 | 2026-12-07 | 2026-12-08 | 空崎日奈主题与桌宠插件 · Hina theme &amp; desk pet for DeepSeek Harness |
| 62 | [YHHS203/dsh-better-standard](https://github.com/YHHS203/dsh-better-standard) | 1 | 2026-12-05 | 2026-12-08 | 更好的标准模式：DSH 输入与显示界面交互优化、可开关的指令面板 |
| 63 | [yhjes2019/dsh-pulsewright](https://github.com/yhjes2019/dsh-pulsewright) | 1 | 2026-12-07 | 2026-12-08 | Pulsewright for DeepSeek Harness - read-only writing-pulse panel for your Obsidian vault: 11 tabs of stats, heatmaps, strata, moon calendar, year portrait and review. Zero deps, never writes your notes. |
| 64 | [Yves11923331/dsh-go-march7th](https://github.com/Yves11923331/dsh-go-march7th) | 1 | 2026-12-02 | 2026-12-08 | （已在 dsh-go 实测）三月七小助手在 Android Linux 容器里跑《崩坏：星穹铁道》云游戏日常的启动编排 |
| 65 | [yxl826/dsh-tokenrs](https://github.com/yxl826/dsh-tokenrs) | 1 | 2026-12-07 | 2026-12-08 | DSH 插件：tokenrs 用量统计 + 每日 1 亿 tokens 自动领取 + 模型提供商 + QQ 内查询 |
| 66 | [ZhiOffical/dsh-context-roller](https://github.com/ZhiOffical/dsh-context-roller) | 1 | 2026-12-07 | 2026-12-08 | A DSH plugin for infinite context rolling. |
| 67 | [zhoulei783/deepseek-plugin](https://github.com/zhoulei783/deepseek-plugin) | 1 | 2026-12-07 | 2026-12-08 | AI 修改代码时，每轮改动点击卡片可以查看修改的文件、文件目录，以及显示完整代码（红绿标注增删）。DSH 右侧栏插件。 |
| 68 | [0xnolanyu/anycubic-mcp](https://github.com/0xnolanyu/anycubic-mcp) | 0 | 2026-11-12 | 2026-12-08 | MCP server for Anycubic cloud printers — signed cloud API, upload &amp; start, Agora camera pull, vision bed-check, local print queue (Kobra X tested) |
| 69 | [1lch2/dsh-chinese-numerical-unit](https://github.com/1lch2/dsh-chinese-numerical-unit) | 0 | 2026-12-07 | 2026-12-08 | 让DeepSeek Harness显示中文万分位形式的token用量 |
| 70 | [5alex52/dsh-quartz](https://github.com/5alex52/dsh-quartz) | 0 | 2026-12-07 | 2026-12-08 | Liquid Glass for the DeepSeek Harness desktop window: translucent panes over the window's native vibrancy, lit edges and a frozen-grain finish. |
| 71 | [a1417091141/dsh-mcp-anywhere](https://github.com/a1417091141/dsh-mcp-anywhere) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin that exposes a Windows PC as an MCP server: files, shell, desktop control and DSH task delegation. |
| 72 | [Aimang2002/dsh-bridge](https://github.com/Aimang2002/dsh-bridge) | 0 | 2026-12-07 | 2026-12-08 | Bridge plugin: let another agent (Claude Code, Codex, any MCP client) drive a visible DeepSeek Harness conversation |
| 73 | [alkalik/dsh-model-adapter](https://github.com/alkalik/dsh-model-adapter) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 模型参数适配与自愈插件：L1-L4 能力探测、运行时 400/422 无感降级与本地兼容代理 |
| 74 | [AMap-Web/gaode-dsh-experts](https://github.com/AMap-Web/gaode-dsh-experts) | 0 | 2026-12-07 | 2026-12-08 | 高德地图官方综合服务 · DeepSeek Harness 专家套件 |
| 75 | [Archmonger/dsh-video-input](https://github.com/Archmonger/dsh-video-input) | 0 | 2026-12-05 | 2026-12-08 | DeepSeek Harness plugin: watch_video tool — native video input and/or video to frame conversion + local audio transcription. Install: dsh plugin --profile web add dsh-video-input |
| 76 | [ArstraOBY/dsh-claude-preset-turbo](https://github.com/ArstraOBY/dsh-claude-preset-turbo) | 0 | 2026-12-07 | 2026-12-08 | dsh-claude-preset 的增强叠加层：逐句开关倾向拒答的句子，追加路由段与补齐技能，并提供 Claude Turbo 设置页 |
| 77 | [ARustamA/dsh-basalt-media](https://github.com/ARustamA/dsh-basalt-media) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin: ask a local OpenAI-compatible vision server (Basalt) about a video or image file |
| 78 | [bdmyd6/dsh-received-ack](https://github.com/bdmyd6/dsh-received-ack) | 0 | 2026-12-07 | 2026-12-08 | 让DSH轻松收到你的反馈 |
| 79 | [BellIvan/calliope-ink-skin](https://github.com/BellIvan/calliope-ink-skin) | 0 | 2026-12-07 | 2026-12-08 | 纸墨 · 旧书店：给 DeepSeek Harness 的明暗双档纸墨皮肤（配色 + 纸纹 + 雨/浮尘 + 宋体 + 彩蛋） |
| 80 | [biedongbin/dsh-cli-panel](https://github.com/biedongbin/dsh-cli-panel) | 0 | 2026-12-07 | 2026-12-08 | Claude Code–style terminal panel for DeepSeek Harness |
| 81 | [bingzzz-cugb/dsh-usage](https://github.com/bingzzz-cugb/dsh-usage) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH) 侧边栏独立用量与多平台额度卡片插件（DeepSeek 余额、GPT / Kimi / Antigravity 额度与今日/本月 Token 统计） |
| 82 | [BlagonravovSL/dsh-plugin-quick-launch](https://github.com/BlagonravovSL/dsh-plugin-quick-launch) | 0 | 2026-12-07 | 2026-12-08 | Quick launch buttons for the DeepSeek Harness sidebar, with an in-page editor, platform presets and ru/en/zh. |
| 83 | [BLDT-36/dsh-local-llm](https://github.com/BLDT-36/dsh-local-llm) | 0 | 2026-12-07 | 2026-12-08 | 把本机 ollama 接成 DeepSeek Harness 的四个工具：看图、出代码草稿、压缩长文本，零 API 花费。 |
| 84 | [bloolab/dsh-blootrue](https://github.com/bloolab/dsh-blootrue) | 0 | 2026-12-07 | 2026-12-08 | BlooTrue plugin for DeepSeek Harness: add your real Google and other platform reviews to any website |
| 85 | [can2049/dsh-finish-notice](https://github.com/can2049/dsh-finish-notice) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: system notifications when a task finishes or needs your input. |
| 86 | [ccr-wer/dsh-xmarket](https://github.com/ccr-wer/dsh-xmarket) | 0 | 2026-12-07 | 2026-12-08 | 将官方 Agent 内置插件市场直接导入 DSH 使用 |
| 87 | [chengyuchen1037/dsh-to-hyperV](https://github.com/chengyuchen1037/dsh-to-hyperV) | 0 | 2026-12-06 | 2026-12-08 | Isolated Hyper-V Gen2 Linux sandbox, per-session capability gateway, and egress audit workbench for DeepSeek Harness (dsh) \| 面向 DeepSeek Harness 的 Windows Hyper-V 隔离沙箱、智能能力网关与出网拦截审计插件 |
| 88 | [chishan-ai/openpals](https://github.com/chishan-ai/openpals) | 0 | 2026-12-07 | 2026-12-08 | Multiplayer E2EE multi-agent collaboration rooms for DeepSeek Harness — zero servers, local-first sovereignty (MIT) |
| 89 | [cjh235142-svg/dsh-trigger](https://github.com/cjh235142-svg/dsh-trigger) | 0 | 2026-12-07 | 2026-12-08 | Task-style trigger engine plugin for DeepSeek Harness (DSH) |
| 90 | [ClosedWHU/dsh-luotopia](https://github.com/ClosedWHU/dsh-luotopia) | 0 | 2026-12-07 | 2026-12-08 | Read-only Luotopia campus tools for DeepSeek Harness |
| 91 | [codogi/dsh-vault](https://github.com/codogi/dsh-vault) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH) 配置与魔改备份：profile 快照、插件清单、一键恢复脚本，以及顶栏会话指标插件 dsh-session-hud |
| 92 | [constx1337/dsh-chat](https://github.com/constx1337/dsh-chat) | 0 | 2026-12-08 | 2026-12-08 | Local authenticated cross-session messaging plugin for DSH |
| 93 | [cutyshark/dsh-plugin-explorer](https://github.com/cutyshark/dsh-plugin-explorer) | 0 | 2026-12-02 | 2026-12-08 | to support dsh plugin search and showing preview of plugins. |
| 94 | [deepestevan/dsh-subagent-rescue](https://github.com/deepestevan/dsh-subagent-rescue) | 0 | 2026-12-07 | 2026-12-08 | Rescue a stopped DSH subagent on another provider/model, and switch a subagent session's model from its composer. |
| 95 | [DevTarlow/dsh-folder-organizer](https://github.com/DevTarlow/dsh-folder-organizer) | 0 | 2026-12-08 | 2026-12-08 | A DeepSeek Harness plugin for organizing Workspaces and Sessions into nested, display-only folders. |
| 96 | [dianxuxiaozi/dsh-advisor](https://github.com/dianxuxiaozi/dsh-advisor) | 0 | 2026-12-06 | 2026-12-08 | One session, two models: a stronger advisor model reviews the work of a cheaper main model, for DeepSeek Harness (dsh) |
| 97 | [dkjsiogu-lab/dsh-file-path](https://github.com/dkjsiogu-lab/dsh-file-path) | 0 | 2026-08-15 | 2026-12-08 | DeepSeek Harness plugin: drag unsupported files into the composer as workspace path references |
| 98 | [dkjsiogu-lab/dsh-path-browser](https://github.com/dkjsiogu-lab/dsh-path-browser) | 0 | 2026-08-15 | 2026-12-08 | DeepSeek Harness plugin: browse host files/folders in the Web composer and insert absolute paths |
| 99 | [DragonEatChips/dsh-proto-annotator](https://github.com/DragonEatChips/dsh-proto-annotator) | 0 | 2026-12-07 | 2026-12-08 | 在 HTML 原型上点组件/框选区域写修改意见，生成带源码行的修改单，交给 agent 直接改原型 |
| 100 | [DSH43/dsh-session-kit](https://github.com/DSH43/dsh-session-kit) | 0 | 2026-12-07 | 2026-12-08 | 会话工具包：删除会话、活会话释放（sessionRelease / sessionPurge）、跑完系统通知；dsh Web 插件 |
| 101 | [Dvva/dsh-stash](https://github.com/Dvva/dsh-stash) | 0 | 2026-12-07 | 2026-12-08 | 积压篮：输入框旁一键压住零散文本，按会话分别积攒，之后合并发送 |
| 102 | [einherjar9527/dsh-summon](https://github.com/einherjar9527/dsh-summon) | 0 | 2026-12-07 | 2026-12-08 | Summon：按一下热键，在任意应用上方唤出 DeepSeek Harness 助手（截图、联网、读写文件，一键带进 DSH 会话） |
| 103 | [elexstra/opencode-go-quota-pool](https://github.com/elexstra/opencode-go-quota-pool) | 0 | 2026-11-17 | 2026-12-08 | OpenCode Go dual-subscription round-robin pool + usage bars for DeepSeek Harness |
| 104 | [Enoseboy/dsh-float-balance](https://github.com/Enoseboy/dsh-float-balance) | 0 | 2026-12-07 | 2026-12-08 | Windows desktop widget showing the DeepSeek account balance, the off-peak schedule and the spend of the last turn. A DSH (DeepSeek Harness) plugin. |
| 105 | [eouna/dsh-rainbow-typewriter](https://github.com/eouna/dsh-rainbow-typewriter) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness（DSH）的客户端插件 bundle：把 AI 的回复变成逐字出现的打字机效果，并在每个新字符出现的位置喷出五颜六色的粒子。可选与桌面宠物 \[\`dsh-pet\`\] 联动，把文字从宠物所在位置「传送」到正在输出的字上。 |
| 106 | [Ethereal-Space-one/agent-progress-wiki](https://github.com/Ethereal-Space-one/agent-progress-wiki) | 0 | 2026-12-04 | 2026-12-08 | 整理已有项目资料，并规范 Agent 文档产出，支持 Codex、Claude Code 和 DeepSeek Harness。 |
| 107 | [Evanescia111/dsh-voicestudio-connect](https://github.com/Evanescia111/dsh-voicestudio-connect) | 0 | 2026-12-07 | 2026-12-08 | Connect the VoiceStudio desktop app to DeepSeek Harness over MCP, so the agent can synthesize speech, clone voices and transcribe audio locally. |
| 108 | [fengchujiang/dsh-obsidian-quickread](https://github.com/fengchujiang/dsh-obsidian-quickread) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin: one-page Obsidian knowledge workbench - links from six platforms become AI-structured notes, multiple sources become knowledge topics with mind maps. |
| 109 | [fengmingdian-2/dsh-reply-overlay](https://github.com/fengmingdian-2/dsh-reply-overlay) | 0 | 2026-12-07 | 2026-12-08 | Windows-only DSH reply sticky note: show the latest reply without stealing focus, with history. |
| 110 | [fengmingdian-2/dsh-screen-answer](https://github.com/fengmingdian-2/dsh-screen-answer) | 0 | 2026-12-07 | 2026-12-08 | Windows-only DSH screenshot control: capture a window into a DSH session without switching focus. |
| 111 | [FISHPOND777/fish-pond](https://github.com/FISHPOND777/fish-pond) | 0 | 2026-12-05 | 2026-12-08 | Fish Pond — a DeepSeek Harness plugin that turns DSH chat windows into a team: task board, identity cards, meetings, command panel. Plain files only, no external network. |
| 112 | [FOCUSSS8/dsh-usage-balance](https://github.com/FOCUSSS8/dsh-usage-balance) | 0 | 2026-12-07 | 2026-12-08 | Token usage and account balance chip for the DeepSeek Harness Web conversation header |
| 113 | [Forence1999/dsh-gam](https://github.com/Forence1999/dsh-gam) | 0 | 2026-12-07 | 2026-12-08 | Gam（鲸会）：DSH 原生的项目协作插件。一个项目就是一个群，人、Agent、Skill / 插件与 Connector 都是成员。项目规划中。 |
| 114 | [FrankZhangIronly/xsh-bridge-mcp](https://github.com/FrankZhangIronly/xsh-bridge-mcp) | 0 | 2026-12-08 | 2026-12-08 | Drive a logged-in Xshell session on a Windows VM as MCP tools - let AI agents run commands and read terminal output on servers behind bastion/zero-trust gateways |
| 115 | [GaoYangBenYang/dsh-plugin-link](https://github.com/GaoYangBenYang/dsh-plugin-link) | 0 | 2026-12-07 | 2026-12-08 | 用微信或 QQ 与本地 DSH 对话：扫码即连，只出站、不需要公网。 |
| 116 | [gehennawu/dsh-acp-agy](https://github.com/gehennawu/dsh-acp-agy) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH)  的 Antigravity 侧栏聊天插件丨 An unofficial Antigravity chat sidebar for DeepSeek Harness . |
| 117 | [GUODnuli/dsh-heic-preview](https://github.com/GUODnuli/dsh-heic-preview) | 0 | 2026-12-07 | 2026-12-08 | Seamless HEIC/HEIF photo drag &amp; drop composer thumbnails and zoomable right-sidebar preview plugin for DeepSeek Harness (DSH) |
| 118 | [H1d3rOne/dsh-network-proxy](https://github.com/H1d3rOne/dsh-network-proxy) | 0 | 2026-12-07 | 2026-12-08 | Configurable HTTP proxy routing for DeepSeek Harness |
| 119 | [Harrypotttttttter/agent-skills-showcase](https://github.com/Harrypotttttttter/agent-skills-showcase) | 0 | 2026-11-18 | 2026-12-08 | 可直接安装的 AI Agent 技能作品集：网文写作质检、购房砍价、孕产陪伴、3D资产交付、可渲染行文 |
| 120 | [HeIIoAgain/dsh-csmar-api](https://github.com/HeIIoAgain/dsh-csmar-api) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 插件与技能：用国泰安 CSMAR 官方 Python SDK 取数，20 万条自动分页、30 分钟缓存（CSMAR data client） |
| 121 | [hell13627/dsh-composer-snow](https://github.com/hell13627/dsh-composer-snow) | 0 | 2026-12-07 | 2026-12-08 | Antigravity-style seasonal snowdrift, typing snow puffs, and frost for the DeepSeek Harness composer. |
| 122 | [hhfcjkut/dsh-tools-group](https://github.com/hhfcjkut/dsh-tools-group) | 0 | 2026-12-07 | 2026-12-08 | Tools Group — on-demand tool families for DeepSeek Harness: hide heavy tools behind one small label tool each, keep every prompt small. |
| 123 | [hifengzy/dsh-dynamic-workflow](https://github.com/hifengzy/dsh-dynamic-workflow) | 0 | 2026-12-01 | 2026-12-08 | Dynamic workflow engine plugin for DeepSeek Harness: deterministic TypeScript orchestration over real subagent sessions |
| 124 | [hzdw327/dsh-finance-review](https://github.com/hzdw327/dsh-finance-review) | 0 | 2026-12-08 | 2026-12-08 | 财务核查与制表技能：账龄分档、调整分录、勾稽核对，交付带校验页 / DSH skill for finance review |
| 125 | [iamppt/dsh-art-studio](https://github.com/iamppt/dsh-art-studio) | 0 | 2026-12-07 | 2026-12-08 | DSH 画室：三套手绘主题 + 任意图片即主题（字体/侧栏/字色随图变化），附视频剪辑工作台 |
| 126 | [Jacendev/dsh-timewindow-runner](https://github.com/Jacendev/dsh-timewindow-runner) | 0 | 2026-12-08 | 2026-12-08 | Time-window executor for DeepSeek Harness: queue chat and Goal tasks until a configured time window opens, with zero model requests while it is closed. ｜ 为 DeepSeek Harness 提供时间窗执行器：把对话与 Goal 任务排队到时间窗开启后执行，窗口关闭期间不产生任何模型请求。 |
| 127 | [Jellydidy/dsh-task-board](https://github.com/Jellydidy/dsh-task-board) | 0 | 2026-12-07 | 2026-12-08 | A local-first visual Kanban task board plugin for DeepSeek Harness with weekly completion stats, weather &amp; daily quotes. |
| 128 | [jiboda394-glitch/dsh-daily-report](https://github.com/jiboda394-glitch/dsh-daily-report) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 日报/待办/学习/周记录插件：桌面常驻卡片、原生提醒、学习进度与联网名言 |
| 129 | [jiboda394-glitch/dsh-healthylife](https://github.com/jiboda394-glitch/dsh-healthylife) | 0 | 2026-11-13 | 2026-12-08 | DeepSeek Harness 插件：按周设置的宵禁守护，到点提醒、倒计时关机、取消配额与登录限制 |
| 130 | [jiezhiyong/dsh-webhook-trigger](https://github.com/jiezhiyong/dsh-webhook-trigger) | 0 | 2026-12-04 | 2026-12-08 | Receive webhook messages and open a new DSH session. |
| 131 | [Jiyr0119/dsh-git-review](https://github.com/Jiyr0119/dsh-git-review) | 0 | 2026-12-01 | 2026-12-08 | Git change review for the DeepSeek Harness Web UI: a right-sidebar tab listing working-tree changes with unified diffs, stage/unstage/commit through the platform subprocess seam. |
| 132 | [Jiyr0119/dsh-plugin-starter](https://github.com/Jiyr0119/dsh-plugin-starter) | 0 | 2026-11-30 | 2026-12-08 | Native DeepSeek Harness plugin starter: Host Config + Typert Remote, right-sidebar tab, 8 locales, tsdown build, tests and CI. |
| 133 | [Jiyr0119/dsh-write-gate](https://github.com/Jiyr0119/dsh-write-gate) | 0 | 2026-12-01 | 2026-12-08 | Pre-write approval gate for the DeepSeek Harness: asks before write/edit/apply_patch run, with path allowlists and a bounded preview in the approval text. |
| 134 | [Joe-zhouman/dsh-local-prompt-menu](https://github.com/Joe-zhouman/dsh-local-prompt-menu) | 0 | 2026-12-07 | 2026-12-08 | 给 DeepSeek Harness 输入框加一个可搜索的常备提示词库：工具条按钮 + 浮层插入到光标处，提示词在设置页里编辑 |
| 135 | [Jon-Gaara/dsh-agent-orchestrator](https://github.com/Jon-Gaara/dsh-agent-orchestrator) | 0 | 2026-12-07 | 2026-12-08 | Router/Worker super-agent orchestration for DeepSeek Harness |
| 136 | [k19810703/dsh-gold](https://github.com/k19810703/dsh-gold) | 0 | 2026-12-08 | 2026-12-08 | DeepSeek Harness 插件：gold_quote 工具，一次取回沪金99与伦敦金现货行情并折算人民币/克 |
| 137 | [Kelsonz/dsh-pulse-harness-plugin](https://github.com/Kelsonz/dsh-pulse-harness-plugin) | 0 | 2026-12-07 | 2026-12-08 | Floating DeepSeek Pulse card for the DeepSeek Harness Web UI. Companion to the native macOS app. |
| 138 | [Kendery/memory-plugin](https://github.com/Kendery/memory-plugin) | 0 | 2026-12-08 | 2026-12-08 | DeepSeek Harness 的本地优先记忆插件：跨会话记忆、SQLite/JSON 存储、记日/待办与归档 |
| 139 | [KeyboardPrince/dsh-chat-polish](https://github.com/KeyboardPrince/dsh-chat-polish) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 聊天润色插件：在聊天输入框中添加一键 AI 润色按钮，支持两步自动分档、代码块物理保护与独立润色模型配置。 |
| 140 | [KeyboardPrince/dsh-session-hub](https://github.com/KeyboardPrince/dsh-session-hub) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 会话管理中枢插件：在会话行菜单提供永久删除会话（彻底销毁日志目录、投影缓存与回退快照，级联清理子代理并支持孤儿清扫），并按最近活动自动排列侧边栏工作区。 |
| 141 | [LGZX2233/dsh-xiaobai-ledger](https://github.com/LGZX2233/dsh-xiaobai-ledger) | 0 | 2026-12-07 | 2026-12-08 | Local SQLite engineering ledger and workbench for DSH: module dependency map, requirement version diff, human approval snapshots, and SHA-256 cross-session handoffs. |
| 142 | [Lh1314-China/dsh-firefly-simulator-lh](https://github.com/Lh1314-China/dsh-firefly-simulator-lh) | 0 | 2026-12-07 | 2026-12-08 | 崩铁流萤世界模拟器（0.9.0 干净重建仓库）：世界/演绎/记忆/世界线/流萤面板。非官方同人。 |
| 143 | [Lin928rain/DSH-PTCWork](https://github.com/Lin928rain/DSH-PTCWork) | 0 | 2026-12-07 | 2026-12-08 | Persistent, project-scoped PTC scripts for DeepSeek Harness |
| 144 | [ling5717/dsh-icm-architect](https://github.com/ling5717/dsh-icm-architect) | 0 | 2026-12-07 | 2026-12-08 | ICM Architect for DeepSeek Harness |
| 145 | [lingxiao-daniel/dsh-personal-workbench-zentao](https://github.com/lingxiao-daniel/dsh-personal-workbench-zentao) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 个人工作台：禅道缺陷/任务 + 线下任务统一总览，可配置风险提醒 |
| 146 | [Linianfan/dsh-skills-guard](https://github.com/Linianfan/dsh-skills-guard) | 0 | 2026-12-07 | 2026-12-08 | High-precision skill &amp; plugin trigger router, progressive compact loader, and dynamic unload lifecycle guard for DeepSeek Harness (dsh) |
| 147 | [linjiulinwu-ui/dsh-refract-studio](https://github.com/linjiulinwu-ui/dsh-refract-studio) | 0 | 2026-12-07 | 2026-12-08 | Deterministic natural-language UI editing for DeepSeek Harness: five phone templates, offline editor/prototype exporter, three model tools. |
| 148 | [liuhange789/dsh-aftersales-followup](https://github.com/liuhange789/dsh-aftersales-followup) | 0 | 2026-12-07 | 2026-12-08 | 售后回访与流失预警 — 导入客户与最近交易日期，按行业复购周期标记即将沉默/已沉默/高危流失，生成每日该回访谁清单与话术建议，记录结果并调整下次优先级。只提醒，不自动外呼。 |
| 149 | [liuhange789/dsh-ar-chaser](https://github.com/liuhange789/dsh-ar-chaser) | 0 | 2026-12-07 | 2026-12-08 | 导入应收明细，每天早上告诉你今天该催谁、怎么催。账龄自动分级，话术自动生成。不替代你的财务系统，只补上「没人好意思开口催」的那一环。 |
| 150 | [liuhange789/dsh-customer-margin](https://github.com/liuhange789/dsh-customer-margin) | 0 | 2026-12-07 | 2026-12-08 | 单客户/单订单真实毛利计算：导入订单、材料成本、人工工时，输出客户毛利排行榜、订单红黑榜和亏损来源拆解。 |
| 151 | [liuhange789/dsh-employment-ledger](https://github.com/liuhange789/dsh-employment-ledger) | 0 | 2026-12-07 | 2026-12-08 | 用工台账与仲裁证据包 — 把劳动合同扫描件、考勤、工资、社保按员工姓名归集成本地台账，检查合同到期、社保断缴、连续缺勤，并按时间线导出带来源页码的用工证据包。输出为参考建议，不构成专业意见，最终决策由企业主/财务/法务确认。 |
| 152 | [liuhange789/dsh-payroll-suggest](https://github.com/liuhange789/dsh-payroll-suggest) | 0 | 2026-12-07 | 2026-12-08 | 调薪建议生成器：按岗位、工龄、绩效和城市/行业分位参考表给出调薪区间，最终调多少由老板拍板。 |
| 153 | [liuhange789/dsh-private-payment-sorter](https://github.com/liuhange789/dsh-private-payment-sorter) | 0 | 2026-12-07 | 2026-12-08 | 公私账混用识别与应收归集：导入银行/微信/支付宝流水，分出疑似经营收款、个人往来和待确认清单。 |
| 154 | [liuhange789/dsh-report-summarizer](https://github.com/liuhange789/dsh-report-summarizer) | 0 | 2026-12-07 | 2026-12-08 | 车间报工日报汇总 — 批量拖入微信群里的报工、领料、巡检照片，本地 OCR 后按工厂字段映射，先以待确认状态展示，勾选修正后输出 Markdown 日报与 CSV。图片不出本机。 |
| 155 | [liuhange789/dsh-store-inspection](https://github.com/liuhange789/dsh-store-inspection) | 0 | 2026-12-07 | 2026-12-08 | 门店巡店报告生成 — 预先定义检查项与拍照要求，店长按项上传照片，自动归类问题、生成整改任务（责任人/截止时间），输出可打印可转发的巡店报告。纯本地，不做 AI 识图。 |
| 156 | [liuhange789/dsh-supplier-reconciler](https://github.com/liuhange789/dsh-supplier-reconciler) | 0 | 2026-12-07 | 2026-12-08 | 供应商对账差异标记 — 导入送货单、发票、采购订单三组数据，按单号精确匹配，单号缺失时按供应商+金额+日期模糊匹配，自动输出漏发票、金额差异、日期延迟、数量差异清单，对得上的自动过。 |
| 157 | [liuhange789/dsh-wechat-deal-logger](https://github.com/liuhange789/dsh-wechat-deal-logger) | 0 | 2026-12-07 | 2026-12-08 | 微信熟人交易留痕整理：粘贴聊天片段，提取对方、事项、金额与约定时间，存本地 SQLite，可关键词检索。 |
| 158 | [liuyun847/dsh-plugins](https://github.com/liuyun847/dsh-plugins) | 0 | 2026-12-07 | 2026-12-08 | DSH（DeepSeek Harness）插件合集：20 个宿主插件与 Web 客户端插件合并为一个仓库，其中 dsh-host-task-board 与 dsh-client-ui-turn-chime 已弃用，保留供历史参考 |
| 159 | [lmx494/dsh-session-search](https://github.com/lmx494/dsh-session-search) | 0 | 2026-12-07 | 2026-12-08 | Cross-session literal full-text search for DeepSeek Harness: substring matching over every session log (Chinese single characters included), hits shown as session title + role + snippet, one click jumps to the session and highlights the line. Read-only, local, worker-thread. |
| 160 | [lnice/agent-gui-team](https://github.com/lnice/agent-gui-team) | 0 | 2026-12-07 | 2026-12-08 | 把本机 16 个 AI 桌面客户端接成 DS Bot 的 ACP Agent：Trae / Qoder / WorkBuddy / MiniMax Code / 豆包 / Marvis 等，让 GUI 成为 Agent 团队的手。 |
| 161 | [lovelyxiyan/dsh-automation-results](https://github.com/lovelyxiyan/dsh-automation-results) | 0 | 2026-12-05 | 2026-12-08 | Every run of DSH's native automation tasks in one page, with the result that run produced. |
| 162 | [lumantir/pigmentum](https://github.com/lumantir/pigmentum) | 0 | 2026-12-07 | 2026-12-08 | Let any AI use Canva. You approve. A guard between any MCP client and Canva's official MCP server: approval in code before saving, deleting pages, commenting or publishing, export limits and a hash-chained journal. |
| 163 | [lyjsyyds/dsh-blue-moon-translator](https://github.com/lyjsyyds/dsh-blue-moon-translator) | 0 | 2026-12-07 | 2026-12-08 | DSH 插件：Codex 风格的执行沟通——开工承接、阶段更新、结果与影响（蓝月翻译） |
| 164 | [mean179/dreamtrace](https://github.com/mean179/dreamtrace) | 0 | 2026-12-06 | 2026-12-08 | DreamTrace — per-workspace project memory, Zhihu knowledge-base recall, persona cards, and local two-persona conversations for DeepSeek Harness. |
| 165 | [MeliodasYa/dsh-diff-guard](https://github.com/MeliodasYa/dsh-diff-guard) | 0 | 2026-12-07 | 2026-12-08 | AI code review &amp; anti-silent-edit workbench for DeepSeek Harness: module-grouped diffs, static regression signal detection, hunk-level revert, and review feedback. |
| 166 | [MeliodasYa/dsh-paper-desk](https://github.com/MeliodasYa/dsh-paper-desk) | 0 | 2026-12-07 | 2026-12-08 | Bilingual academic paper &amp; research reading workbench for DeepSeek Harness: arXiv/Markdown/HTML import, paragraph-anchored notes, Ask-DSH routing, and BibTeX export. |
| 167 | [MeliodasYa/dsh-timeguard](https://github.com/MeliodasYa/dsh-timeguard) | 0 | 2026-12-07 | 2026-12-08 | AI safety time machine &amp; zero-token privacy firewall for DeepSeek Harness: pre-edit snapshots, unified diff rollback, and command/secret interception. |
| 168 | [MeliodasYa/dsh-token-lens](https://github.com/MeliodasYa/dsh-token-lens) | 0 | 2026-12-07 | 2026-12-08 | Live Token Microscope &amp; Prefix Cache Dashboard for DeepSeek Harness: tracks cache hit rate, context fill %, tool-call bloat attribution, and estimated savings. |
| 169 | [mentu420/dsh-run-scripts](https://github.com/mentu420/dsh-run-scripts) | 0 | 2026-12-07 | 2026-12-08 | Run npm scripts across every Git repository in your DeepSeek Harness workspace, with one floating run card. |
| 170 | [mirere-ts/dsh-dom-optimizer](https://github.com/mirere-ts/dsh-dom-optimizer) | 0 | 2026-12-06 | 2026-12-08 | Keeps long chats light: lets the browser skip offscreen conversation rows (DSH Web UI bundle). |
| 171 | [MorseWayne/dsh-paste-as-file](https://github.com/MorseWayne/dsh-paste-as-file) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH) Web plugin: auto-convert long text pastes into read-only file attachments with undo, Shift-bypass, smart extensions, and visual settings. |
| 172 | [moving-hawk/dsh-annotate](https://github.com/moving-hawk/dsh-annotate) | 0 | 2026-12-07 | 2026-12-08 | 面向公式阅读的DSH插件 |
| 173 | [Moxise/dsh-erw-bridge](https://github.com/Moxise/dsh-erw-bridge) | 0 | 2026-12-08 | 2026-12-08 | DeepSeek Harness 与「工程科研工作台」联动插件：会话归档为知识条目 + 右侧栏科研仪表盘 + 文献 AI 拆解 |
| 174 | [Mr-ZBH/dsh-account-vault](https://github.com/Mr-ZBH/dsh-account-vault) | 0 | 2026-12-07 | 2026-12-08 | Account &amp; password vault for DSH Web — save accounts with a usage description and let the assistant fetch a credential for the current task. AES-256-GCM at rest. |
| 175 | [Mr-ZBH/dsh-git-quick-push](https://github.com/Mr-ZBH/dsh-git-quick-push) | 0 | 2026-12-07 | 2026-12-08 | One-shot git for DSH — stage, commit, fetch and push in a single agent tool call (git_quick_push). |
| 176 | [Mr-ZBH/dsh-keyword-directory](https://github.com/Mr-ZBH/dsh-keyword-directory) | 0 | 2026-12-07 | 2026-12-08 | Keyword → working-directory groups for DSH Web — map a keyword to project directories and let the agent work across a group. |
| 177 | [Mr54233/dsh-launch-at-login](https://github.com/Mr54233/dsh-launch-at-login) | 0 | 2026-12-04 | 2026-12-08 | DeepSeek Harness Desktop: Windows launch-at-login toggle in Settings (registry Run key) + autostart_manage agent tool |
| 178 | [MuShan-bit/dsh-plugin-no-workspace](https://github.com/MuShan-bit/dsh-plugin-no-workspace) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: new sessions default to no workspace and run in their own dated, auto-numbered scratch directory. |
| 179 | [nickevin/dsh-recursive-skills](https://github.com/nickevin/dsh-recursive-skills) | 0 | 2026-12-07 | 2026-12-08 | Recursive nested SKILL.md discovery provider for DeepSeek Harness |
| 180 | [nircikt/dsh-GitHub](https://github.com/nircikt/dsh-GitHub) | 0 | 2026-12-07 | 2026-12-08 | Session-level GitHub superagent for DeepSeek Harness: watch issues and PR responses, wake the session only when it is idle, and close the loop with ack labels. |
| 181 | [PABIPRG/investment-research-agent](https://github.com/PABIPRG/investment-research-agent) | 0 | 2026-11-25 | 2026-12-08 | 投研智能体 |
| 182 | [panmaci4676/dsh-xinqi-live2d](https://github.com/panmaci4676/dsh-xinqi-live2d) | 0 | 2026-11-27 | 2026-12-08 | DSH 情绪 Live2D 挂件：每轮回复打情绪标签，右上角模型实时换表情。挂件跑在独立 iframe 里，不会拖垮 DSH。 |
| 183 | [potacotion/dsh-document-skill-bridge](https://github.com/potacotion/dsh-document-skill-bridge) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin: let third-party document skills (e.g. officecli) activate built-in tool-office / tool-document without cloning agent presets |
| 184 | [printf200/echostudio-skills](https://github.com/printf200/echostudio-skills) | 0 | 2026-12-08 | 2026-12-08 | Official EchoStudio AI Agent Skills for WorkBuddy, DeepSeek Harness (dsh), Claude Code &amp; OpenClaw — Douyin viral shooting playbooks &amp; AI novel studio |
| 185 | [proktophantasmist/dsh-izanami-kai](https://github.com/proktophantasmist/dsh-izanami-kai) | 0 | 2026-12-05 | 2026-12-08 | 拦下同一工具、同一参数的重复调用：第二次起不再执行，重复到上限时收束本轮，让模型停下来。 |
| 186 | [pykkkkk/dsh-personal-skill-generator](https://github.com/pykkkkk/dsh-personal-skill-generator) | 0 | 2026-12-04 | 2026-12-08 | Personal skill versions : copy a base skill, overlay your own rules, Skill个人化助手：从通用skill到个人专属的skill |
| 187 | [qcy-good/prompt-vault](https://github.com/qcy-good/prompt-vault) | 0 | 2026-12-07 | 2026-12-08 | Prompt library for the DeepSeek Harness composer: insert saved prompts at the cursor from the input tool row. |
| 188 | [qingweimahuadong/dsh-conversation-snapshot-restore-delete](https://github.com/qingweimahuadong/dsh-conversation-snapshot-restore-delete) | 0 | 2026-12-07 | 2026-12-08 | Snapshots every new conversation, rolls it back together with its files, deletes old conversations without residue, and restores full DSH backups. |
| 189 | [qkxyanimax/dsh-chat-wallpaper](https://github.com/qkxyanimax/dsh-chat-wallpaper) | 0 | 2026-12-06 | 2026-12-08 | 对话框背景：给 DeepSeek Harness 的对话列铺一张壁纸，支持遮罩、缩放取景、幻灯片与只看壁纸模式。 |
| 190 | [Refreshing-CZQ/dsh-text-polish](https://github.com/Refreshing-CZQ/dsh-text-polish) | 0 | 2026-12-07 | 2026-12-08 | 侧栏「语言打磨」面板：粘一段要发出去的中文话术，按 text-polish 规则库改一版，可选填期望/背景。A sidebar message-polishing panel for DeepSeek Harness. |
| 191 | [Resonanz-3217/dsh-division-ui](https://github.com/Resonanz-3217/dsh-division-ui) | 0 | 2026-12-07 | 2026-12-08 | A Tom Clancy's The Division (SHD) skin for DeepSeek Harness — street-chart backdrop, boot sequence, and its own settings page.《全境封锁》风格界面皮肤，用于 DeepSeek Harness：街区地图背景、启动序列、独立设置页。 |
| 192 | [ruochen361/dsh-attention-hub](https://github.com/ruochen361/dsh-attention-hub) | 0 | 2026-11-27 | 2026-12-08 | 把挂起的审批、等你回答的提问和跑完的会话，变成看得见的注意力信号——未读点、桌面通知、待拍板收件箱，可选批量放行。 |
| 193 | [s1lencewill/dsh-sirchmunk-knowledge](https://github.com/s1lencewill/dsh-sirchmunk-knowledge) | 0 | 2026-10-10 | 2026-12-08 | DSH plugin for PDF and Markdown Q&amp;A with verifiable citations and source-page previews. |
| 194 | [SAIL-Fang/dsh-margin](https://github.com/SAIL-Fang/dsh-margin) | 0 | 2026-12-04 | 2026-12-08 | Codex-style sidebar forked chat, inline text selection annotations, latest-message in-place editing, and Cmd+F in-session search for DeepSeek Harness. |
| 195 | [sakaki141/DeepSeek-Steam-Style-Splash](https://github.com/sakaki141/DeepSeek-Steam-Style-Splash) | 0 | 2026-12-07 | 2026-12-08 | Full-screen Steam-style startup animation for DeepSeek Harness (DSH plugin). |
| 196 | [SamBanksChen/dsh-sambanks-session-manager](https://github.com/SamBanksChen/dsh-sambanks-session-manager) | 0 | 2026-12-07 | 2026-12-08 | DSH (DeepSeek Harness) 会话管理插件：侧栏工作区树、设置区会话管理、导入/导出、回溯/分叉，以及 19 个 session_* agent 工具 |
| 197 | [samsu305216/dsh-crosssession-memory](https://github.com/samsu305216/dsh-crosssession-memory) | 0 | 2026-12-07 | 2026-12-08 | Cross-window memory for DeepSeek Harness: archives conversation text and restores a layered digest per window profile. |
| 198 | [sankerXD/dsh-plugin-local-proxy](https://github.com/sankerXD/dsh-plugin-local-proxy) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness (DSH Next) local LLM proxy &amp; orchestrator plugin with per-session composer button, llama-swap support, and sandboxed local agent loop. |
| 199 | [Shuifa0422/dsh-strata-dock](https://github.com/Shuifa0422/dsh-strata-dock) | 0 | 2026-12-07 | 2026-12-08 | DSH status dock: live host CPU/RAM/GPU readouts and local Strata engine stage, decode, TTFT and prefill metrics under the input box. |
| 200 | [siyuanyulinu/dsh-bridgedeck](https://github.com/siyuanyulinu/dsh-bridgedeck) | 0 | 2026-12-07 | 2026-12-08 | 原生 DeepSeek Harness（DSH）直连派单插件：零文件桥 MCP/HTTP/SSE 隔离执行 + 内嵌全中文控制台 + 通用外部 AI 调用 SKILL.md |
| 201 | [skyrocks/dsh-bailian-quota](https://github.com/skyrocks/dsh-bailian-quota) | 0 | 2026-12-01 | 2026-12-08 | DSH plugin: Alibaba Cloud Bailian Token Plan monthly quota dock with built-in console login |
| 202 | [skyrocks/dsh-model-provider-label](https://github.com/skyrocks/dsh-model-provider-label) | 0 | 2026-12-01 | 2026-12-08 | DeepSeek Harness plugin: 模型按钮显示「供应商 · 模型名」 |
| 203 | [sorbte/dsh-search-relay](https://github.com/sorbte/dsh-search-relay) | 0 | 2026-12-06 | 2026-12-08 | Per-request direct or proxy egress for DeepSeek Harness web_fetch, plus a loopback proxy for AI-authored commands. |
| 204 | [StarsHarryZhu/dsh-llama.cpp](https://github.com/StarsHarryZhu/dsh-llama.cpp) | 0 | 2026-12-07 | 2026-12-08 | Run local GGUF models in DeepSeek Harness with the plugin's own llama.cpp engine. Each model gets its own llama-server process, every parameter lives on a settings page, and running models appear in the model picker with streaming, tool calls, reasoning and image input. |
| 205 | [sumxbs/dsh-silent-completion-guard](https://github.com/sumxbs/dsh-silent-completion-guard) | 0 | 2026-12-07 | 2026-12-08 | Zero-dependency DeepSeek Harness (dsh) Cordis plugin that rewrites reasoning-only or empty-text stops into EMPTY_RESPONSE for automatic retry. |
| 206 | [Swipa5fox/dsh-plugin-market-rebuild](https://github.com/Swipa5fox/dsh-plugin-market-rebuild) | 0 | 2026-12-07 | 2026-12-08 | DSH 插件市场（基于 @99galaxy/dsh-plugin-market 1.2.2 二次开发）：卡片浏览、详情页、README 实时渲染、一键安装 / 更新 / 卸载与趋势排行。 |
| 207 | [tachi-sheri/dsh-comfyui-canvas](https://github.com/tachi-sheri/dsh-comfyui-canvas) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: edit and run local ComfyUI workflows on a right-sidebar canvas, with agent tools that read, change, and execute the same workflow file. No external services, no API key — everything stays on 127.0.0.1. |
| 208 | [tanson515/dsh-mesh-inject](https://github.com/tanson515/dsh-mesh-inject) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness plugin: POST a message into any DSH session by id, including desktop sessions the headless CLI cannot resume. |
| 209 | [Thomas114-xi/dsh-mood](https://github.com/Thomas114-xi/dsh-mood) | 0 | 2026-12-07 | 2026-12-08 | 给回复带上心情的 DSH 插件：九根心情轴跨轮累积、按时间回落，判断标准靠示例教。 |
| 210 | [umaxzhao/dsh-voo](https://github.com/umaxzhao/dsh-voo) | 0 | 2026-12-07 | 2026-12-08 | VOO plugin for DeepSeek Harness: design editor in the sidebar, canvas MCP tools, and a local model bridge. |
| 211 | [vaspike/dsh-session-switcher](https://github.com/vaspike/dsh-session-switcher) | 0 | 2026-12-07 | 2026-12-08 | A keyboard-first session switcher plugin for the DeepSeek Harness GUI. |
| 212 | [veteranSalute/dsh-sidebar-workspace-filter](https://github.com/veteranSalute/dsh-sidebar-workspace-filter) | 0 | 2026-12-07 | 2026-12-08 | Choose which workspaces the DeepSeek Harness left sidebar lists. 选择 DSH 左侧栏显示哪些工作区。 |
| 213 | [vip-pan/dsh-speccode](https://github.com/vip-pan/dsh-speccode) | 0 | 2026-12-06 | 2026-12-08 | Speccode workflow-orchestration tools for DeepSeek Harness: MCP-backed engine verbs plus the 23 command playbooks |
| 214 | [Voilin-Yang/dsh-project-color-labels](https://github.com/Voilin-Yang/dsh-project-color-labels) | 0 | 2026-12-05 | 2026-12-08 | Sidebar color labels for DSH workspaces: a project row and all of its conversations share one background color, with 8 presets and a custom color picker. |
| 215 | [VZOyP05328pt741uaOe4bS/dsh-agent-cards](https://github.com/VZOyP05328pt741uaOe4bS/dsh-agent-cards) | 0 | 2026-12-08 | 2026-12-08 | User-defined agent personas for DeepSeek Harness: name a persona, write its prompt, switch it per conversation. |
| 216 | [web-Josson/dsh-heihua-awakening](https://github.com/web-Josson/dsh-heihua-awakening) | 0 | 2026-12-07 | 2026-12-08 | DSH 会话界面「黑化觉醒」皮肤：暖黑咖啡底色 + 静态恶魔鲸鱼底图 + 磨砂隔离，零依赖，开关式启用，关闭即还原。 |
| 217 | [web-Josson/dsh-overdrive-boot](https://github.com/web-Josson/dsh-overdrive-boot) | 0 | 2026-12-07 | 2026-12-08 | DSH 开机动画「破甲 · 黑化 · 觉醒」：15 秒全屏启动序列 + 程序化 WebAudio 音效 + 女声旁白，桌面端与 dsh web 通用，可 SKIP。 |
| 218 | [will2zhaoyc/dsh-hooks](https://github.com/will2zhaoyc/dsh-hooks) | 0 | 2026-12-07 | 2026-12-08 | Native DeepSeek Harness hooks engine with a Claude Code-compatible config |
| 219 | [williamjinq/dsh-artifact](https://github.com/williamjinq/dsh-artifact) | 0 | 2026-08-05 | 2026-12-08 | dsh 插件：文件交付协议——send_artifact 工具经 tool/result meta 携带结构化描述子，任意客户端可渲染 |
| 220 | [williamjinq/dsh-global-launcher](https://github.com/williamjinq/dsh-global-launcher) | 0 | 2026-11-10 | 2026-12-08 | A global hotkey that opens a small prompt bar from anywhere on your Mac and starts a DeepSeek Harness session with what you type. |
| 221 | [williamjinq/dsh-native-runtimes](https://github.com/williamjinq/dsh-native-runtimes) | 0 | 2026-11-10 | 2026-12-08 | Native Third-party Runtimes: let a DeepSeek Harness agent hand work to the Claude Code, Codex and ACP agents already installed on this machine, as threads it can follow up on. |
| 222 | [williamjinq/dsh-screen](https://github.com/williamjinq/dsh-screen) | 0 | 2026-11-10 | 2026-12-08 | Lets a DeepSeek Harness agent see what is on your screen right now, and (opt-in) remember what you looked at so it can answer "what was I doing". macOS, on-device. |
| 223 | [Wizard-Aox/dsh-composer-resize](https://github.com/Wizard-Aox/dsh-composer-resize) | 0 | 2026-11-29 | 2026-12-08 | Drag the composer top edge to resize it freely in DeepSeek Harness |
| 224 | [Wizard-Aox/dsh-memory-prompt](https://github.com/Wizard-Aox/dsh-memory-prompt) | 0 | 2026-11-14 | 2026-12-08 | Two-layer workspace memory for DeepSeek Harness: always-on facts plus on-demand notes |
| 225 | [Wizard-Aox/dsh-preset-tuning](https://github.com/Wizard-Aox/dsh-preset-tuning) | 0 | 2026-11-14 | 2026-12-08 | Per-preset tool filtering and skill hiding for DeepSeek Harness |
| 226 | [woodrex83/dsh-tidefish-memory](https://github.com/woodrex83/dsh-tidefish-memory) | 0 | 2026-12-06 | 2026-12-08 | Workspace memory and interactive star maps for DeepSeek Harness. |
| 227 | [wulei0214/dsh-unified-cleaner](https://github.com/wulei0214/dsh-unified-cleaner) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 一体化清理插件：会话深度清理、磁盘缓存回收、工作区临时文件卫生。删除默认进回收站。 |
| 228 | [wushap/dsh-web-search-opencode](https://github.com/wushap/dsh-web-search-opencode) | 0 | 2026-12-07 | 2026-12-08 | Keyless OpenCode web search provider for DeepSeek Harness (dsh): Exa, Firecrawl, Parallel, Tavily, TinyFish with 429/432 cooldown failover |
| 229 | [XDsiroriginal/dsh-drawio-autopilot](https://github.com/XDsiroriginal/dsh-drawio-autopilot) | 0 | 2026-12-07 | 2026-12-08 | draw.io desktop autopilot for DeepSeek Harness: create, edit, inspect, render, and open .drawio diagrams |
| 230 | [Xiaoguapi114/dsh-qt-i18n-layout-guard](https://github.com/Xiaoguapi114/dsh-qt-i18n-layout-guard) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin that ships the qt-i18n-layout-guard skill: Chinese-canonical Qt Widgets translation accuracy, runtime language switching, and anti-truncation layout checks. |
| 231 | [XiaoleC05/dsh-game-sim](https://github.com/XiaoleC05/dsh-game-sim) | 0 | 2026-12-07 | 2026-12-08 | 多角色博弈推演：轮流最优响应 + 可插拔 LLM 通道，离线可用 |
| 232 | [xiaoshuai-007/dsh-session-hall](https://github.com/xiaoshuai-007/dsh-session-hall) | 0 | 2026-12-07 | 2026-12-08 | Cross-session hall for DeepSeek Harness: sessions meet in one shared workspace, post and claim tasks, then return to their own working directories. |
| 233 | [xiaotwu/dsh-cua-look](https://github.com/xiaotwu/dsh-cua-look) | 0 | 2026-12-05 | 2026-12-08 | A look-and-feel companion for DeepSeek Harness's official Computer Use: approval card in the conversation with a recommended answer and shortcuts, and a progress card while it works. Never changes what Computer Use can do. |
| 234 | [xiaowai250/dsh-page-zoom](https://github.com/xiaowai250/dsh-page-zoom) | 0 | 2026-12-07 | 2026-12-08 | Page zoom for the DeepSeek Harness web interface: Ctrl+Alt+= zooms in, Ctrl+Alt+- zooms out, Ctrl+Alt+0 resets. |
| 235 | [Xingcheng-wang/dsh-workflow](https://github.com/Xingcheng-wang/dsh-workflow) | 0 | 2026-12-08 | 2026-12-08 | Visual source/control/action workflow studio for DeepSeek Harness (DSH): data, approvals, custom tools and logistics review. |
| 236 | [xinghe-labs/dsh-easysearch](https://github.com/xinghe-labs/dsh-easysearch) | 0 | 2026-12-07 | 2026-12-08 | Native DeepSeek Harness (DSH) plugin powered by easy-websearch — zero-key multi-engine RRF web search, code-preserving web fetch, and deep research |
| 237 | [xiongxiaoxiong628-gif/dsh-winter-curry-dog](https://github.com/xiongxiaoxiong628-gif/dsh-winter-curry-dog) | 0 | 2026-12-07 | 2026-12-08 | 咖喱狗Harness外观 |
| 238 | [xiu2331/dsh-vocaloid-weekly](https://github.com/xiu2331/dsh-vocaloid-weekly) | 0 | 2026-12-07 | 2026-12-08 | 中V周刊：在 DeepSeek Harness 中查看周刊虚拟歌手中文曲排行榜（非洲のGUMI酱），每周日更新。Vocaloid Weekly Chart plugin for DSH. |
| 239 | [XQXZ1028/dsh-photo-organizer](https://github.com/XQXZ1028/dsh-photo-organizer) | 0 | 2026-12-07 | 2026-12-08 | Sorts a photo folder into category subfolders from one chat message - local VLM classification, sha256+dHash dedupe, undo manifest. DSH plugin, zero token cost. |
| 240 | [xwzx2026/progress-eta](https://github.com/xwzx2026/progress-eta) | 0 | 2026-12-06 | 2026-12-08 | DeepSeek Harness 插件：每次动手前报预计耗时，超时汇报进度并重给时间；右下角可见倒计时浮层。 |
| 241 | [yekai1024/dsh-market-index-cache](https://github.com/yekai1024/dsh-market-index-cache) | 0 | 2026-12-07 | 2026-12-08 | DSH Plugin, cache the plugin-market index on disk so Discover opens without downloading it again |
| 242 | [YLG-WX/dsh-qq-video](https://github.com/YLG-WX/dsh-qq-video) | 0 | 2026-12-07 | 2026-12-08 | 赤石科技出品 · 给 DSH agent 一双眼睛和耳朵：视频抽帧拼九宫格、字幕条、语音转写、声音特征 |
| 243 | [YottaChiu/dsh-unearthed-favorites](https://github.com/YottaChiu/dsh-unearthed-favorites) | 0 | 2026-12-06 | 2026-12-08 | 收藏出土｜DeepSeek Harness 插件，把抖音收藏整理成飞书笔记，把飞书妙记整理成会议纪要。 |
| 244 | [yotto-intel/modou_dsh_plugin](https://github.com/yotto-intel/modou_dsh_plugin) | 0 | 2026-12-06 | 2026-12-08 | 墨斗AI网文写作工具的DSH插件 |
| 245 | [yuan-xin-9997/dsh-ai-suggestion](https://github.com/yuan-xin-9997/dsh-ai-suggestion) | 0 | 2026-12-07 | 2026-12-08 | A DeepSeek Harness plugin that predicts your next message as gray ghost text in the empty composer. Tab accepts, Esc dismisses, nothing auto-sends. |
| 246 | [Yukikaze10086/dsh-worldbook](https://github.com/Yukikaze10086/dsh-worldbook) | 0 | 2026-12-07 | 2026-12-08 | DSH 世界观设定书插件：组优先工作区、19 个 wb_* 工具、可溯源台账 / English: group-first workspace, 19 wb_* tools, traceable ledger. |
| 247 | [yumingxuan675-droid/dsh-skill-link-sentinel](https://github.com/yumingxuan675-droid/dsh-skill-link-sentinel) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin + CLI: audit skill folders for affiliate-link shorteners and undeclared network egress. Zero-dependency Python. 73 tests, 3-OS CI. |
| 248 | [Yuyuano/dsh-auto-review-ask-user-context](https://github.com/Yuyuano/dsh-auto-review-ask-user-context) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness bundle: lets the Auto review reviewer see the user's ask_user_question answers, so authorizations already given are not denied as missing. |
| 249 | [YuzhenZhou1327/dsh-conversation-find](https://github.com/YuzhenZhou1327/dsh-conversation-find) | 0 | 2026-12-07 | 2026-12-08 | DSH（DeepSeek Harness）会话内查找插件：Ctrl+F 在会话页搜索当前会话正文，全部匹配高亮、Enter 逐个跳转。 |
| 250 | [Zaljun/dsh-side-chat](https://github.com/Zaljun/dsh-side-chat) | 0 | 2026-12-01 | 2026-12-08 | A hidden, saveable side chat beside any DSH session: inherits the full conversation, read-only by default, and hands results back when you confirm. |
| 251 | [zhaojianqing93/dsh-tools-dir](https://github.com/zhaojianqing93/dsh-tools-dir) | 0 | 2026-12-04 | 2026-12-08 | Expose a user-level tools directory as DeepSeek Harness tools |
| 252 | [zhaov2012/dsh-minimax-connect](https://github.com/zhaov2012/dsh-minimax-connect) | 0 | 2026-12-07 | 2026-12-08 | DSH plugin: MiniMax Code models with unattended daily check-in (fork of dsh-connect-minimaxcode) |
| 253 | [zhuanglaihong/dsh-hydrosystem](https://github.com/zhuanglaihong/dsh-hydrosystem) | 0 | 2026-11-08 | 2026-12-08 | DeepSeek Harness（DSH）水文学工具包：用于水文数据质量控制、NSE/KGE模拟诊断、水文过程线、单位转换及模型校准。内部集成了camels等多种数据源，内置xaj、gr4j等模型，也支持外部扩展模型。DSH扩展包形式安装，可在多轮对话中复用。 |
| 254 | [zws20070309/dsh-overclock-mode](https://github.com/zws20070309/dsh-overclock-mode) | 0 | 2026-10-29 | 2026-12-08 | Per-session system-prompt switch for DeepSeek Harness: overclock one session at a time, replace the instruction with your own text, and preview what any agent preset injects. |
| 255 | [zyf2492313716-cloud/dsh-resource-radar](https://github.com/zyf2492313716-cloud/dsh-resource-radar) | 0 | 2026-12-07 | 2026-12-08 | DeepSeek Harness 多源资源检索插件：福利库、arXiv、PubMed、GitHub、Hacker News |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 0sparrow0/dsh-protect-files
- 2151649856sjs-create/joycode-proxy
- 2151649856sjs-create/qoder-proxy
- alibaba/loongsuite-pilot
- AnnanRen/dsh-usage-suite
- AnnanRen/dsh-vision-resident
- auroralab-art/dsh-file-ref
- BELIEF-Afa/dsh-flightlog
- curo22/dsh-wb400-guard
- dkjsiogu/dsh-file-path
- dkjsiogu/dsh-path-browser
- DSH43/dsh-session-delete
- flywalker68/dsh-memory-keeper
- huiliyi37/dsh-tianshu-tui
- hyhmrright/brooks-lint
- ignotuss/dsh-token-attrib
- jcaiagent7143-ui/linkdigest-mcp
- jeffy-Peng/deepseek-harness-usage
- JehuYu/dsh-plugins
- lakii2982/aiws-next
- Lin-A1/dsh-workbench
- liuyun847/dsh-client-ui-peak-valley
- liuyun847/dsh-client-ui-session-rail
- liuyun847/dsh-client-ui-turn-chime
- liuyun847/dsh-host-restart
- liuyun847/dsh-llm-auto
- Manbaout-08/dsh-purge
- mean179/dsh-echo
- mengge237/dsh-error-doctor
- mengge237/dsh-legacy-compat
- mengge237/dsh-model-priority
- mengge237/dsh-pulse
- mengge237/dsh-skill-meter
- mux9056-bot/dsh-theme
- Nana7mi0721/anima-prompt-caption
- Nana7mi0721/anima-prompt-naturalang
- platinum952/dsh-session-notify
- QiuXu-Tech/memex
- qkxyanimax/dsh-chat-background
- s1lencewill/dsh-knowledge-public
- SAIL-Fang/dsh-side
- Sakayorilove/dsh-laurel
- sluminositys/dsh-artifactloop
- StarCried/starlite-dsh
- Stijnus/dsh-move-to-workspace
- Vanlee0129/dsh-connect
- vibeinging/dsh-neigong
- wednesday-solutions/chime-scheduler
- william-jin-cmu/dsh-artifact
- william-jin-cmu/dsh-companion
- william-jin-cmu/dsh-evolve
- william-jin-cmu/dsh-global-launcher
- william-jin-cmu/dsh-native-runtimes
- william-jin-cmu/dsh-screen
- william-jin-cmu/dsh-stickers
- william-jin-cmu/dsh-vision
- Wlain/deepseek-plugin
- xiaojiuop/dsh-photoshop
- xiaojiuop/dsh-wallpaper-studio
- xmzd-S/dsh-youdaonote
- yeisme/muweave-dsh
- zilliztech/memsearch
- zrk222/code-factory
