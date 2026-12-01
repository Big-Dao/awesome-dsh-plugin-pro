# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-01**
- 快照日期 / Snapshot date: **2026-12-01 (UTC)**
- 待审核 / Pending: **368**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **20**
- Star 异常增长 / Star-growth alerts: **9** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **5**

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

对比上一份快照 **2026-11-29** / vs previous snapshot **2026-11-29**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **9**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 91595 | +980 | 2604 | 67d | 日增百星 | 日增 +980★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 9807 | +552 | 1059 | 1106d | 日增百星 | 日增 +552★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 17921 | +372 | 1796 | 203d | 日增百星 | 日增 +372★；已不进榜单 |
| ⚠️ [Fei-Craft/DS-Bot](https://github.com/Fei-Craft/DS-Bot) | 已核准 / approved | 9494 | +196 | 945 | 54d | 日增百星 | 日增 +196★ |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 76743 | +133 | 2770 | 433d | 日增百星 | 日增 +133★；已不进榜单 |
| ⚠️ [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | 已核准 / approved | 31340 | +111 | 3311 | 225d | 日增百星 | 日增 +111★；已不进榜单 |
| ⚠️ [helloHub1212/dsh-windows-mcp](https://github.com/helloHub1212/dsh-windows-mcp) | 已核准 / approved | 3023 | +109 | 16 | 50d | 日增百星 | 日增 +109★；★/fork 188.9；已不进榜单 |
| ⚠️ [alchaincyf/nuwa-skill](https://github.com/alchaincyf/nuwa-skill) | 已核准 / approved | 39426 | +107 | 5006 | 239d | 日增百星 | 日增 +107★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20838 | +104 | 717 | 109d | 日增百星 | 日增 +104★；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `duahcim/dsh-lessons` → `AporiFell/dsh-lessons` — owner changed — transfer needs review
- `yangzhuocode-cloud/dsh-roleplay` → `banchengpin-dev/dsh-roleplay` — owner changed — transfer needs review
- `AtlasCloudAI/mcp-server` — identity change: repository id 1174350639 → 1477911547 under the same slug — approval needs review
- `Sakayorilove/dsh-Laurel` — identity change: repository id 1448646951 → 1478472748 under the same slug — approval needs review
- `total-quality/dsh-total-quality` — identity change: repository id 1460863399 → 1477554066 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [shet114513/dsh-streamvision](https://github.com/shet114513/dsh-streamvision) | 12 | 2026-11-15 | 2026-12-01 | Continuous screen capture with block-level differencing, scene segmentation and a capacity-limited working memory, so an agent can see change over time instead of single screenshots. |
| 2 | [Researchzy/Researchzy-academic-skills](https://github.com/Researchzy/Researchzy-academic-skills) | 10 | 2026-11-01 | 2026-12-01 | Agent skills for academic research: search 250M real papers, get lawful full text, read papers closely, build Paper Cards, review statistics and draft reviewer responses. For Claude Code, Codex, Cursor and any Agent Skills host. |
| 3 | [xiang-deng/moumantai](https://github.com/xiang-deng/moumantai) | 10 | 2026-06-22 | 2026-12-01 | Self-hosted runtime for personal apps that combine reliable code with LLM agents and adapt across every screen. |
| 4 | [Hanerson/CANNESS](https://github.com/Hanerson/CANNESS) | 8 | 2026-10-29 | 2026-12-01 | 面向昇腾 CANN 算子开发的 DeepSeek Harness 插件：规格 → kernel → 测试包 → 远端 NPU 评测 → CANNBench 导出 · Ascend CANN operator development for DeepSeek Harness |
| 5 | [shuanglongdujian/dsh-doubao-signin](https://github.com/shuanglongdujian/dsh-doubao-signin) | 4 | 2026-11-23 | 2026-12-01 | DeepSeek Harness 豆包（Doubao）插件与本机 OpenAI/Anthropic 兼容网关：支持 15 模型、无痕低留痕对话、多账号池与桌面端安全签到（无 Playwright）。⚠️ 仅限个人学习与技术研究，严禁用于任何违法违规行为，一切后果由使用者自负；部分核心实现技术保留不予公开。 |
| 6 | [qingqingqinqin/dsh-prompt-enhance](https://github.com/qingqingqinqin/dsh-prompt-enhance) | 3 | 2026-11-30 | 2026-12-01 | DSH 输入框「增强提示词」插件：一键把随手写的草稿扩写成结构化 prompt（对齐 WorkBuddy 的 Enhance prompt） |
| 7 | [Ying-Kong/dsh-clinode](https://github.com/Ying-Kong/dsh-clinode) | 3 | 2026-11-29 | 2026-12-01 | A vim-style terminal workspace for DeepSeek Harness — in-process chat, tool calls, sessions and files, plus a local relay for read-only live viewing. Linux/SSH first. |
| 8 | [8cheh/dsh-medit](https://github.com/8cheh/dsh-medit) | 2 | 2026-11-30 | 2026-12-01 | medit AI music editor (DAW) as a DSH plugin: left-sidebar panel, 95 MCP tools for the agent, and an OpenAI-compatible shim so the editor assistant uses the model already configured in DSH. |
| 9 | [Apollo-lwx/rsi-boot](https://github.com/Apollo-lwx/rsi-boot) | 2 | 2026-09-17 | 2026-12-01 | Engineering memory for AI coding agents, not chat memory. Conventions, prohibitions and fix lessons live in the repo (.rsi/) and follow git. MCP server for Cursor, Claude Code, Codex &amp; more. Complements Zep/Letta/Mem0. Zero API key. Self-improving loop with human approval. |
| 10 | [double-coding-lab/dsh-connectors](https://github.com/double-coding-lab/dsh-connectors) | 2 | 2026-10-30 | 2026-12-01 | MCP &amp; CLI connectors for DeepSeek Harness — 内置连接器目录、OAuth 授权、凭据与工具管理 |
| 11 | [k4104/dsh-ai-intel](https://github.com/k4104/dsh-ai-intel) | 2 | 2026-11-30 | 2026-12-01 | DSH AI 情报台：聚合 AI 建模、AI PCB、AI 编程、国务院政策、国际热点与 DSH 动态的只读看板，支持 AI 中文摘要、搜索、星标关注与数据源开关。 |
| 12 | [meltartica/dsh-mistral-vibe](https://github.com/meltartica/dsh-mistral-vibe) | 2 | 2026-11-07 | 2026-12-01 | Mistral Vibe in DeepSeek Harness: a self-contained Mistral La Plateforme provider with the current Vibe model catalogue, per-model thinking levels mapped to reasoning_effort, streaming reasoning blocks, and a settings page that stores the whole model list. |
| 13 | [PerryLink/dsh-decision-record](https://github.com/PerryLink/dsh-decision-record) | 2 | 2026-11-30 | 2026-12-01 | Turn a DeepSeek Harness session into an architecture decision record. |
| 14 | [PerryLink/dsh-install-audit](https://github.com/PerryLink/dsh-install-audit) | 2 | 2026-11-30 | 2026-12-01 | Audit a DeepSeek Harness plugin before install: install hooks, permissions and patch diffs. |
| 15 | [PerryLink/dsh-install-ledger](https://github.com/PerryLink/dsh-install-ledger) | 2 | 2026-11-30 | 2026-12-01 | Install and upgrade provenance ledger for DeepSeek Harness profiles. |
| 16 | [PerryLink/dsh-plugin-ci](https://github.com/PerryLink/dsh-plugin-ci) | 2 | 2026-11-30 | 2026-12-01 | Cross-version CI matrix and manifest gate for DeepSeek Harness plugins. |
| 17 | [PerryLink/dsh-review-lenses](https://github.com/PerryLink/dsh-review-lenses) | 2 | 2026-11-30 | 2026-12-01 | SQL migration and secret-leak review lenses for DeepSeek Harness. |
| 18 | [qianhanglv/dsh-token-budget](https://github.com/qianhanglv/dsh-token-budget) | 2 | 2026-11-30 | 2026-12-01 | A DSH plugin that caps each turn of a DeepSeek Harness session: live token usage in the composer, one 80% reminder where the model may ask for more, a 120% wrap-up warning, and a hard stop at 125%. |
| 19 | [shawnkuku/aimcram-agent](https://github.com/shawnkuku/aimcram-agent) | 2 | 2026-11-20 | 2026-12-01 | AimCram 学习库生成 Agent：DeepSeek Harness 插件 + CLI（学习库包生成/校验/组包） |
| 20 | [Uniterra-Solutions/tidy-up-your-thoughts](https://github.com/Uniterra-Solutions/tidy-up-your-thoughts) | 2 | 2026-11-16 | 2026-12-01 | Six skills that take a vague idea to a cited report and diagrams — Socratic questioning, lens-based refine, mermaid visualisation, report writing, text diagnosis, and retrospection on the process itself. Packaged for Hermes Agent, Muse, Claude Code, Codex and Grok Build. |
| 21 | [w-tong2004/dsh-research-wiki](https://github.com/w-tong2004/dsh-research-wiki) | 2 | 2026-11-28 | 2026-12-01 | 本地研究经验库 · DeepSeek Harness、Codex 和 Antigravity 共用 SQLite，检索论文原文、核对证据、沉淀研究经验。 |
| 22 | [zhiyecao20070301-netizen/dsh-model-health](https://github.com/zhiyecao20070301-netizen/dsh-model-health) | 2 | 2026-11-30 | 2026-12-01 | 模型红绿灯：DSH 侧栏模型健康灯，一眼看清哪些模型能用、哪些在限流倒计时、哪些已经废了。 |
| 23 | [1122438/We-Plugin](https://github.com/1122438/We-Plugin) | 1 | 2026-11-05 | 2026-12-01 | DeepSeek Harness 的会话级角色扮演插件 |
| 24 | [a470418409-svg/dsh-session-doctor](https://github.com/a470418409-svg/dsh-session-doctor) | 1 | 2026-11-27 | 2026-12-01 | Scan and fold oversized DeepSeek Harness session logs - rescue sessions that can no longer be opened |
| 25 | [Alail691/dsh-better-workplace](https://github.com/Alail691/dsh-better-workplace) | 1 | 2026-11-28 | 2026-12-01 | Per-session isolated workspace subdirectories for DeepSeek Harness (DSH). Every chat gets its own organized folder — no more cluttered workplace root. |
| 26 | [americano-h/dsh-codex-standby](https://github.com/americano-h/dsh-codex-standby) | 1 | 2026-10-11 | 2026-12-01 | Delegate with context; Continuable Codex Subagents; DSH original interaction |
| 27 | [AporiFell/dsh-lessons](https://github.com/AporiFell/dsh-lessons) | 1 | 2026-11-05 | 2026-12-01 | 让Agent自动反思的实验品 |
| 28 | [avlcode/avl-delta-dsh](https://github.com/avlcode/avl-delta-dsh) | 1 | 2026-11-30 | 2026-12-01 | avl-delta-dsh 是一个基于 AVL Delta 协议的 DSH 插件，支持澜砥模型接入 DSH 并提供统一模型服务；通过 Delta 增量传输减少重复数据传输，有效降低带宽压力，提升模型接入与调用效率。 |
| 29 | [birdLark/deepseek-harness-web](https://github.com/birdLark/deepseek-harness-web) | 1 | 2026-11-30 | 2026-12-01 | DeepSeek Harness: Everything is a Plugin. |
| 30 | [chenxi-xi/dsh-composer-progress](https://github.com/chenxi-xi/dsh-composer-progress) | 1 | 2026-11-29 | 2026-12-01 | 在 DSH 输入框下方显示后台任务进度（HTTP 上报 + 轮询渲染） |
| 31 | [chrischjh/dsh-rea](https://github.com/chrischjh/dsh-rea) | 1 | 2026-11-27 | 2026-12-01 | REA (Reverse Engineer Anything) for DeepSeek Harness: rea MCP bridge with a supported-Node launcher, bundled REA skill, readiness self-check and update/compatibility check |
| 32 | [clwforluv-cloud/linwei-prompt-enhancer](https://github.com/clwforluv-cloud/linwei-prompt-enhancer) | 1 | 2026-11-30 | 2026-12-01 | DSH 插件：把随手写的草稿改写成带边界的任务书 \| Rewrites composer drafts into bounded task briefs (goal / facts / scope / red lines / acceptance / cadence / decision points) |
| 33 | [dabaicai001/starhub-fat-fish](https://github.com/dabaicai001/starhub-fat-fish) | 1 | 2026-11-30 | 2026-12-01 | A chubby anime fish that shows your OpenCode Go quota in the DSH sidebar, with one companion per model provider |
| 34 | [daijiaoshou-ds/dsh-excel-use](https://github.com/daijiaoshou-ds/dsh-excel-use) | 1 | 2026-11-30 | 2026-12-01 | dshExcel操作插件，旨在增加dsh的Excel操作能力 / The dsh Excel plugin is designed to boost dsh's Excel capabilities |
| 35 | [DDNdles/dsh-sidebar-chat](https://github.com/DDNdles/dsh-sidebar-chat) | 1 | 2026-11-30 | 2026-12-01 | Native right-sidebar chat viewer plugin for DeepSeek Harness (DSH) |
| 36 | [DDNdles/dsh-workflow](https://github.com/DDNdles/dsh-workflow) | 1 | 2026-11-13 | 2026-12-01 | Typed, durable multi-agent dynamic workflows for DeepSeek Harness |
| 37 | [double-coding-lab/dsh-session-import](https://github.com/double-coding-lab/dsh-session-import) | 1 | 2026-11-04 | 2026-12-01 | DeepSeek Harness plugin: import third-party agent sessions (Qoder, Claude Code, Codex, WorkBuddy…) into DSH as resumable sessions, with a data-only provider model. |
| 38 | [double-coding-lab/dsh-skill-center](https://github.com/double-coding-lab/dsh-skill-center) | 1 | 2026-11-12 | 2026-12-01 | DeepSeek Harness plugin: a skill center to browse, install, import and manage Agent Skills. |
| 39 | [duxingxiake3/dsh-memory](https://github.com/duxingxiake3/dsh-memory) | 1 | 2026-11-30 | 2026-12-01 | Long-term memory plugin for DeepSeek Harness: per-workspace recall, evolving user profile, daily/weekly recaps, AI summary page. |
| 40 | [Gipbear/opencode-clean-arch](https://github.com/Gipbear/opencode-clean-arch) | 1 | 2026-11-15 | 2026-12-01 | Multi-host architecture refactoring &amp; Python perf-tuning plugin (10 skills, 5 tools, interactive review) for DSH, OpenCode, Antigravity &amp; MCP. |
| 41 | [gufch3/dsh-multi-agent](https://github.com/gufch3/dsh-multi-agent) | 1 | 2026-11-30 | 2026-12-01 | 在DeepSeek Harness中运行Antigravity和Codex，使用SSH远程工作空间、跨引擎子代理以及只读 /btw 线程。 |
| 42 | [he0119/dsh-notifications](https://github.com/he0119/dsh-notifications) | 1 | 2026-11-12 | 2026-12-01 | 离开 DSH 窗口后的会话提醒：任务完成、意外中止、需要回答或等待审批时，用声音和桌面弹窗提醒你。 |
| 43 | [he0119/dsh-workspace-recency-order](https://github.com/he0119/dsh-workspace-recency-order) | 1 | 2026-11-14 | 2026-12-01 | DSH 的工作区排序插件：侧边栏工作区列表按最近用过的会话排序，并支持置顶工作区。 |
| 44 | [high-landway/dsh-clear-debug](https://github.com/high-landway/dsh-clear-debug) | 1 | 2026-11-29 | 2026-12-01 | 我真是受够了dsh修bug的时候一个劲的通过打补丁和修改期望效果表述来假装自己修好了问题，所以我让打补丁变得代价高昂并冻结期望值以防止篡改，至少让dsh不再一个劲的使用补丁和欺骗性表述。基于这个目的我开发了我的第一个插件 |
| 45 | [houyanchao/dsh-tab-plugin](https://github.com/houyanchao/dsh-tab-plugin) | 1 | 2026-11-29 | 2026-12-01 | 给 DSH 加上会话标签栏，像浏览器一样，每个会话一个标签，高效切换。 |
| 46 | [IndexQAQ/dsh-price-compare](https://github.com/IndexQAQ/dsh-price-compare) | 1 | 2026-11-30 | 2026-12-01 | A DeepSeek Harness plugin that queries JD (京东) and Taobao (淘宝) prices through a logged-in Chrome session via cdp-bridge. |
| 47 | [ITC-cloud-soft/biz-ai-agent](https://github.com/ITC-cloud-soft/biz-ai-agent) | 1 | 2026-11-14 | 2026-12-01 | Turn any IT system into an AI agent: one business system + one DSH = one AI employee in your staff's chat (LINE, Slack, Teams and 10 more). Build it with an AI coding tool and the bundled skill; deploy it like a website. Open source, Apache-2.0. |
| 48 | [kikokikoTHU/dsh-my-jira](https://github.com/kikokikoTHU/dsh-my-jira) | 1 | 2026-11-30 | 2026-12-01 | A DeepSeek Harness (DSH) plugin that opens a Jira Server / Data Center panel in the session sidebar: filter issues by project, type, status, priority, assignee and text, read details and comments, and comment or transition issues. |
| 49 | [king78big/dsh-clash-online](https://github.com/king78big/dsh-clash-online) | 1 | 2026-11-29 | 2026-12-01 | Clash / Mihomo proxy console for DeepSeek Harness - routes both the harness (Node/undici) and its built-in browser (Chromium) through your proxy. |
| 50 | [leecyno1/one-person-hedge-fund](https://github.com/leecyno1/one-person-hedge-fund) | 1 | 2026-07-27 | 2026-12-01 | 金融投决会 Agent 协作系统：并行投研、动态推理画布、可配置 Soul/Memory/Skills，支持外部 Agent、大模型与 LLMVK 群体知识库。 |
| 51 | [lichirin/dsh-notify](https://github.com/lichirin/dsh-notify) | 1 | 2026-09-23 | 2026-12-01 | 完成通知dsh插件。对话结束、出错或目标达成时弹出 Windows toast + 提示音，提问/审批始终提醒。适配 DeepSeek Harness 0.2.2-rc.5。 |
| 52 | [lichirin/dsh-turn-rail-pin](https://github.com/lichirin/dsh-turn-rail-pin) | 1 | 2026-09-23 | 2026-12-01 | 目录条常显dsh插件。窗口变窄或浏览器放大时仍显示会话右侧目录条，类名运行时探测。适配 DeepSeek Harness 0.2.2-rc.5。 |
| 53 | [lifan-builds/agent-autofill](https://github.com/lifan-builds/agent-autofill) | 1 | 2026-09-18 | 2026-12-01 | Chrome-seeded, local-encrypted autofill and form-memory MCP broker for AI agents |
| 54 | [mugencomic/dsh-comfyui](https://github.com/mugencomic/dsh-comfyui) | 1 | 2026-11-30 | 2026-12-01 | ComfyUI workflow bridge for DeepSeek Harness — 让模型按需生图/编辑/扩图/生视频/做语音，工作流在面板拖拽上传、自动识别参数。 |
| 55 | [mzhz666/dsh-connect-lingxi](https://github.com/mzhz666/dsh-connect-lingxi) | 1 | 2026-11-30 | 2026-12-01 | 把 WPS 灵犀接入 DeepSeek Harness：14 个真实模型、原生工具调用、每日自动签到 |
| 56 | [oldfe12138/dsh-wechat-bot](https://github.com/oldfe12138/dsh-wechat-bot) | 1 | 2026-11-29 | 2026-12-01 | 微信bot |
| 57 | [phoenine/dsh-riqor](https://github.com/phoenine/dsh-riqor) | 1 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 插件形态的交付工作台：需求、阶段、活动、真实执行、评审与产物在同一处追溯 · Delivery workbench for DeepSeek Harness |
| 58 | [sh1783079089/dsh-prompt-optimizer](https://github.com/sh1783079089/dsh-prompt-optimizer) | 1 | 2026-11-18 | 2026-12-01 | DeepSeek Harness plugin that rewrites prompt drafts with your selected model, uses conversation context, and asks follow-up questions when needed. |
| 59 | [shawnkuku/aimrule-agent](https://github.com/shawnkuku/aimrule-agent) | 1 | 2026-11-25 | 2026-12-01 | AimRule — a DeepSeek Harness plugin for turning policy text, chat logs, and source into editable nested rule flowcharts. |
| 60 | [Shimizu233/DSH-LivingMemory-Next](https://github.com/Shimizu233/DSH-LivingMemory-Next) | 1 | 2026-11-29 | 2026-12-01 | 一个适用于 DeepSeek Harness 的本地长期记忆插件 |
| 61 | [Shimizu233/dsh-lmechrevo-next](https://github.com/Shimizu233/dsh-lmechrevo-next) | 1 | 2026-11-30 | 2026-12-01 | 机械革命笔记本的 DSH 插件：性能模式四档切换、键盘灯开关与接管提醒 |
| 62 | [Snail-Turbo/dsh-android-sandbox](https://github.com/Snail-Turbo/dsh-android-sandbox) | 1 | 2026-08-15 | 2026-12-01 | User-space fallback sandbox (write-gate &amp; bash executor) for DeepSeek Harness on kernel-less Android hosts (locked GKI / no Landlock). |
| 63 | [TAOQILA/dsh-filepath-drop](https://github.com/TAOQILA/dsh-filepath-drop) | 1 | 2026-11-25 | 2026-12-01 | 更改 拖入文件/粘贴图片 时的行为为「在会话光标处插入本地路径文本」，而不是原本的「上传附件」。DeepSeek Harness 插件。 |
| 64 | [Uniterra-Solutions/pdd-software-development](https://github.com/Uniterra-Solutions/pdd-software-development) | 1 | 2026-11-15 | 2026-12-01 | PDD (Proposition-Driven Development) — eleven skills for business-first specs, typed task decomposition and flow-level verification, packaged for Hermes Agent, Muse, Claude Code, Codex and Grok Build. |
| 65 | [xieyu1751499971-wq/dsh-plugin-token-cost](https://github.com/xieyu1751499971-wq/dsh-plugin-token-cost) | 1 | 2026-11-18 | 2026-12-01 | Token cost for DeepSeek Harness sessions and turns, priced per model and peak/off-peak period. Auto-refreshed from DeepSeek's published rates. |
| 66 | [yangdw2024/gaussian-dsh-plugin](https://github.com/yangdw2024/gaussian-dsh-plugin) | 1 | 2026-10-24 | 2026-12-01 | DeepSeek Harness (DSH) plugin for Gaussian 16: SMILES-to-3D, input generation, serial job management, output parsing, and Multiwfn/VMD post-processing. |
| 67 | [yangjh0127/dsh-lumina](https://github.com/yangjh0127/dsh-lumina) | 1 | 2026-12-01 | 2026-12-01 | 流光吐字与平滑滚动插件 · Customizable streaming text effects and smooth scrolling for DeepSeek Harness. |
| 68 | [YuanYuan-JC/dsh-plugin-github-push](https://github.com/YuanYuan-JC/dsh-plugin-github-push) | 1 | 2026-11-19 | 2026-12-01 | Project developed with DeepSeek Harness |
| 69 | [yuluguo57-lang/dsh-asset-migration](https://github.com/yuluguo57-lang/dsh-asset-migration) | 1 | 2026-11-28 | 2026-12-01 | Selective, local asset migration plugin for DeepSeek Harness |
| 70 | [yxl826/dsh-surfcore-usage](https://github.com/yxl826/dsh-surfcore-usage) | 1 | 2026-11-29 | 2026-12-01 | 在 QQ 里查询 SurfCore 的每日 Token 与人民币消耗，出图回复；指令与回复方式可在 DSH 设置页自定义。需要先安装 SurfCore。 |
| 71 | [Zove-try/dsh-plugin-zove-poses](https://github.com/Zove-try/dsh-plugin-zove-poses) | 1 | 2026-11-30 | 2026-12-01 | 任意姿势 POSE STUDIO —— DeepSeek Harness 插件：姿势库 + 本地 ComfyUI(Qwen-Image 2.1) 出图，内置交互式教程 |
| 72 | [zzk139/dsh-cassette](https://github.com/zzk139/dsh-cassette) | 1 | 2026-11-29 | 2026-12-01 | DeepSeek Harness 的 Agent 录像机：录一次运行，之后零成本、零副作用地重跑。Flight recorder for DSH agents — record once, replay for free. |
| 73 | [0825bingo-glitch/dsh-hello-pcr](https://github.com/0825bingo-glitch/dsh-hello-pcr) | 0 | 2026-11-30 | 2026-12-01 | 「Hello~PCR~」给Deepseek HARNESS 加上公主连结Re!Dive的对话角色、界面主题、会记账的看板娘 |
| 74 | [15633128531/AITracer](https://github.com/15633128531/AITracer) | 0 | 2026-11-30 | 2026-12-01 | 把每一轮对话钉成一颗冻结的节点：纵向长度只表示真实推进量，目标锚永远在下方 —— 一个把 AI 长任务画成进度树的 DeepSeek Harness 插件｜A DSH plugin that turns every agent turn into a frozen node on a downward-growing progress tree. |
| 75 | [16bh/dsh-comm-todo](https://github.com/16bh/dsh-comm-todo) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 的跨设备待办收件箱：把事情写成 Markdown 文件放进两台机器同步的目录（通常是 Obsidian vault 里的一个目录，用坚果云、iCloud 云盘或 Syncthing 同步），另一台机器收到后亮红点，点一下就把这条待办变成新会话去执行。 |
| 76 | [16bh/dsh-md-handoff](https://github.com/16bh/dsh-md-handoff) | 0 | 2026-12-01 | 2026-12-01 | DeepSeek Harness 插件：对话里的 Markdown 交付卡片多一个可配置的托管按钮，点击后把文件路径交给指定 skill |
| 77 | [16bh/dsh-prompt-history-lite](https://github.com/16bh/dsh-prompt-history-lite) | 0 | 2026-12-01 | 2026-12-01 | A lightweight DeepSeek Harness plugin: ↑ history recall, ✨ prompt enhancement, 📋 templates |
| 78 | [16bh/dsh-skill-sync](https://github.com/16bh/dsh-skill-sync) | 0 | 2026-11-30 | 2026-12-01 | DSH 插件：统一维护 skills SSOT 并软链同步到 Codex / Claude Code / DeepSeek Harness |
| 79 | [2018wzh/dsh-plugin-maskd](https://github.com/2018wzh/dsh-plugin-maskd) | 0 | 2026-11-29 | 2026-12-01 | Privacy guard for DeepSeek Harness: masks PII and credentials in model traffic with maskd's in-process engine |
| 80 | [2776709994/dsh-hakimi-star-orbit](https://github.com/2776709994/dsh-hakimi-star-orbit) | 0 | 2026-11-30 | 2026-12-01 | A star-orbit skin plugin for the DeepSeek Harness Web GUI |
| 81 | [3878146812-cloud/dsh-plugin-rules](https://github.com/3878146812-cloud/dsh-plugin-rules) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness plugin: inject user-defined global rules into every model request at the highest prompt priority. |
| 82 | [40n14/dsh-agent-selfcheck](https://github.com/40n14/dsh-agent-selfcheck) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness plugin: the agent-selfcheck skill, a read-only self-check of AI agent setups (instructions, memory, skills, scheduled tasks, settings). Includes a plugin market index. |
| 83 | [5alex52/dsh-session-timer](https://github.com/5alex52/dsh-session-timer) | 0 | 2026-11-30 | 2026-12-01 | Session header chip for DeepSeek Harness: active time and token totals for a Session and all of its subagents. |
| 84 | [5snbb/dsh-archived-delete](https://github.com/5snbb/dsh-archived-delete) | 0 | 2026-11-30 | 2026-12-01 | Permanently delete archived DeepSeek Harness conversations — single, batch, or all — with confirmation and real server-side removal. |
| 85 | [98ShufangZheng/research-focus-timer](https://github.com/98ShufangZheng/research-focus-timer) | 0 | 2026-11-30 | 2026-12-01 | A local, distraction-free focus timer plugin for DeepSeek Harness: 1, 2, and 3 minute sessions, sidebar entry, progress ring, and a locally synthesized completion chime. |
| 86 | [ACGNnsj/dsh-terminal-panel-prompt](https://github.com/ACGNnsj/dsh-terminal-panel-prompt) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness terminal panel prompt override bundle |
| 87 | [Agelei19/dsh-ai-daily](https://github.com/Agelei19/dsh-ai-daily) | 0 | 2026-12-01 | 2026-12-01 | AI 日报 reader for DeepSeek Harness: a sidebar briefing panel that ranks stories by your recent sessions and searches. · DeepSeek Harness 的 AI 日报阅读面板 |
| 88 | [Alan79529/dsh-pkb](https://github.com/Alan79529/dsh-pkb) | 0 | 2026-11-30 | 2026-12-01 | Out-of-tree DeepSeek Harness plugin: personal knowledge base and SQLite memory via a Rust sidecar. |
| 89 | [Alexfoohao/dsh-llm-key-pool](https://github.com/Alexfoohao/dsh-llm-key-pool) | 0 | 2026-11-30 | 2026-12-01 | Key pools for DeepSeek Harness: aggregate several configured model routes behind one route with automatic failover, per-pool cooldown, and an in-app settings panel. |
| 90 | [alfredhuang211/dsh-tailscale](https://github.com/alfredhuang211/dsh-tailscale) | 0 | 2026-11-27 | 2026-12-01 | DeepSeek Harness 插件：用内嵌 tsnet 节点把 Web GUI 接入 tailnet，手机等 tailnet 设备免令牌直连。 |
| 91 | [alifirozjaei/dsh-fa-bidi](https://github.com/alifirozjaei/dsh-fa-bidi) | 0 | 2026-11-30 | 2026-12-01 | Per-block right-to-left layout for Persian text in the DeepSeek Harness Web GUI: chat messages and the Markdown preview. |
| 92 | [alifirozjaei/dsh-persian-font](https://github.com/alifirozjaei/dsh-persian-font) | 0 | 2026-11-30 | 2026-12-01 | Persian and Arabic text in the DeepSeek Harness Web GUI rendered with a font chosen in Settings; Latin text keeps the font the app uses. |
| 93 | [alifirozjaei/dsh-voice-gemini](https://github.com/alifirozjaei/dsh-voice-gemini) | 0 | 2026-11-30 | 2026-12-01 | Voice input for DeepSeek Harness powered by Google Gemini: a mic in the composer that streams Persian/English dictation into the draft. |
| 94 | [ariselkurenai/dsh-splash](https://github.com/ariselkurenai/dsh-splash) | 0 | 2026-11-30 | 2026-12-01 | DSH Web 启动动画「张力汇聚 Tensile Convergence」。Worker + OffscreenCanvas 抗主线程卡顿，原生 canvas 零依赖 |
| 95 | [baihui3311/dsh-aipp](https://github.com/baihui3311/dsh-aipp) | 0 | 2026-11-30 | 2026-12-01 | AI工作发布台 |
| 96 | [baihui3311/dsh-ems](https://github.com/baihui3311/dsh-ems) | 0 | 2026-11-30 | 2026-12-01 | DSH AI Device (personal edition) plugin for DeepSeek Harness — zero-dependency, local node:sqlite, offline-ready. 中文：本地AI设备管理，零外部依赖，断网可用，支持局域网多端扫码访问。 |
| 97 | [baihui3311/dsh-erp](https://github.com/baihui3311/dsh-erp) | 0 | 2026-11-30 | 2026-12-01 | erp |
| 98 | [banchengpin-dev/dsh-roleplay](https://github.com/banchengpin-dev/dsh-roleplay) | 0 | 2026-11-24 | 2026-12-01 | 角色扮演：DSH 人设卡、自动开场白、去八股和本地梗百科。 |
| 99 | [Bao-qing/dsh-markdown-studio](https://github.com/Bao-qing/dsh-markdown-studio) | 0 | 2026-11-30 | 2026-12-01 | 为 DeepSeek Harness (DSH) 打造的零依赖、原生类 Notion 阅读/实时/源码/分屏 Markdown 笔记工坊插件 \| Native Read/Live/Source/Split Markdown studio for DSH |
| 100 | [biggishv/dsh-speech-gigaam-v4](https://github.com/biggishv/dsh-speech-gigaam-v4) | 0 | 2026-11-30 | 2026-12-01 | Local GigaAM-v4 RNN-T speech-to-text provider for DeepSeek Harness: Russian and English dictation, GPU optional. |
| 101 | [Blueeye1/memecub](https://github.com/Blueeye1/memecub) | 0 | 2022-12-07 | 2026-12-01 | Give AI agents a meme library: search reaction memes by feeling and auto-place the right meme into articles. |
| 102 | [bluefateludi/dsh-token-seismograph](https://github.com/bluefateludi/dsh-token-seismograph) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 全局用量总览与逐轮 Token 地震仪 |
| 103 | [Bobnemimimmi/dsh-content-width-ruler](https://github.com/Bobnemimimmi/dsh-content-width-ruler) | 0 | 2026-11-30 | 2026-12-01 | 拖动会话正文宽度的原生拖拽条时，在指针旁显示正文边界相对默认宽度的实时读数。 |
| 104 | [ccr-wer/dsh-gemini-guard](https://github.com/ccr-wer/dsh-gemini-guard) | 0 | 2026-11-30 | 2026-12-01 | Gemini for DeepSeek Harness: a subscription or API key that never loses the step that hits the quota line, plus an egress guard for unstable proxy nodes. |
| 105 | [ChartaTheory/dsh-paper-tools](https://github.com/ChartaTheory/dsh-paper-tools) | 0 | 2026-12-01 | 2026-12-01 | Gives a DeepSeek Harness agent read access to papers managed by dsh-paper-read. Bridges the isolated PaperReader UI with the main agent. |
| 106 | [chenkaining/dsh-session-stats](https://github.com/chenkaining/dsh-session-stats) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness Web GUI 插件:输入框下方显示当前会话的工作区、模型、token 消耗与速度统计 / Session stats (workspace, model, token usage, speed) row for the DeepSeek Harness composer dock |
| 107 | [cleanpasteai/clean-paste-ai-mcp](https://github.com/cleanpasteai/clean-paste-ai-mcp) | 0 | 2026-11-30 | 2026-12-01 | Official Clean Paste AI Remote MCP Server, Agent Skills &amp; DeepSeek Harness / ZCode / Claude Code / Cursor plugin to detect &amp; strip 450+ invisible Unicode chars, em-dashes, and Markdown. |
| 108 | [clioo/dsh-monitors](https://github.com/clioo/dsh-monitors) | 0 | 2026-11-30 | 2026-12-01 | Deterministic monitors for DeepSeek Harness: watch a PR, MR or shell command and wake the session only when something actually changed. |
| 109 | [csp31916/dsh-review-notes](https://github.com/csp31916/dsh-review-notes) | 0 | 2026-11-30 | 2026-12-01 | 在DeepSeek Harness的文件预览里直接加审阅批注，一次转成Agent能执行的带文件、行号和原文引用修改指令，简化多轮修改中撰写提示词时难以准确引用修改内容和指定修改方法的问题。 |
| 110 | [D2336074275/dsh-qq-group-cn](https://github.com/D2336074275/dsh-qq-group-cn) | 0 | 2026-11-30 | 2026-12-01 | dsh-qq-group 1.27.0 的中文修改版（fork of SenuMirai/dsh-qq-group, MIT）：新增「跟随主账号」与「保存目标（电脑/NAS）」 |
| 111 | [Daaaaavid-zhou/dsh-Mac-island](https://github.com/Daaaaavid-zhou/dsh-Mac-island) | 0 | 2026-11-30 | 2026-12-01 | macOS dynamic island as a DSH plugin: music control, scrolling lyrics, drag-to-AirDrop, calendar, weather, and live DSH task progress in the notch. |
| 112 | [damin93381/dsh-openkodo](https://github.com/damin93381/dsh-openkodo) | 0 | 2026-12-01 | 2026-12-01 | OpenKodo subscription for DeepSeek Harness: model route plus per-model and plan-wide quota block above the sidebar account row |
| 113 | [datameansfuture/dsh-usage-bar](https://github.com/datameansfuture/dsh-usage-bar) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness plugin: official DeepSeek / MiniMax / GLM / Kimi quota and balance at the end of the composer |
| 114 | [dawangjiaowolaixunshan-dot/dsh-finder-reveal](https://github.com/dawangjiaowolaixunshan-dot/dsh-finder-reveal) | 0 | 2026-12-01 | 2026-12-01 | DeepSeek Harness desktop power-pack: Finder reveal &amp; ZIP export, in-app HTML/SVG/audio/video preview, composer-bar one-tap &amp; auto /compact, and zero-scroll Markdown tables with card view. |
| 115 | [ddali/dsh-warehouse](https://github.com/ddali/dsh-warehouse) | 0 | 2026-11-28 | 2026-12-01 | DSH 共享仓库插件：工具、成品、草稿分目录管理，自动接管环境并拦截越界落点。 |
| 116 | [deuord/dsh-chat-bookmark](https://github.com/deuord/dsh-chat-bookmark) | 0 | 2026-11-30 | 2026-12-01 | Bookmark individual messages you sent in one DeepSeek Harness session and jump back from the session header. |
| 117 | [dingchenhui0618-arch/dsh-fish-field-notes](https://github.com/dingchenhui0618-arch/dsh-fish-field-notes) | 0 | 2026-11-30 | 2026-12-01 | A DSH plugin: a fish that browses Bilibili but returns verifiable field notes, with source URLs, fetch times, verbatim excerpts, observed/inferred separation, and per-day Markdown export. |
| 118 | [dingchenhui0618-arch/dsh-poster-grid](https://github.com/dingchenhui0618-arch/dsh-poster-grid) | 0 | 2026-11-30 | 2026-12-01 | Poster grid composer for DeepSeek Harness: turn 3-9 images into a numbered, margin-aligned grid or long strip and export 1080/1440/2048 PNGs in one go. |
| 119 | [dingchenhui0618-arch/dsh-range-drill](https://github.com/dingchenhui0618-arch/dsh-range-drill) | 0 | 2026-11-30 | 2026-12-01 | Offline 6-max Texas Hold'em preflop decision trainer for DeepSeek Harness: position, stack depth and opponent action spots scored against built-in ranges, with per-position leak trends. |
| 120 | [dingchenhui0618-arch/dsh-split-check](https://github.com/dingchenhui0618-arch/dsh-split-check) | 0 | 2026-11-30 | 2026-12-01 | Client-side split-tunnel acceptance sheet for DeepSeek Harness: replay a Clash/Mihomo profile and check the phone-facing QR node, port, and protocol. |
| 121 | [dixieWithHeart/dsh-comfort](https://github.com/dixieWithHeart/dsh-comfort) | 0 | 2026-11-27 | 2026-12-01 | DSH 插件：右键默认应用打开、Ctrl+F 会话内查找、用户消息撤回 |
| 122 | [dixieWithHeart/dsh-conditional-rules](https://github.com/dixieWithHeart/dsh-conditional-rules) | 0 | 2026-11-15 | 2026-12-01 | DSH 条件规则插件：满足条件时把自定义提醒注入对话（上下文占用 / 关键词 / 回合 / 工具调用） |
| 123 | [dixieWithHeart/dsh-session-title-rules](https://github.com/dixieWithHeart/dsh-session-title-rules) | 0 | 2026-11-23 | 2026-12-01 | 给 Agent 一个 session_title 工具：读标题、改名、检查质量、看历史；设置页含审计记录。 |
| 124 | [donk3major/dsh-plugins](https://github.com/donk3major/dsh-plugins) | 0 | 2026-11-29 | 2026-12-01 | DSH 自研插件：网页版 AI 外接大脑桥接（CDP）+ 对话栏 QQ 式截图标注 |
| 125 | [dust-iny/dsh-session-search](https://github.com/dust-iny/dsh-session-search) | 0 | 2026-11-28 | 2026-12-01 | Ctrl+F-style search inside the current DeepSeek Harness conversation. |
| 126 | [dzzzxq/dsh-guji-lookup](https://github.com/dzzzxq/dsh-guji-lookup) | 0 | 2026-11-30 | 2026-12-01 | 本地古籍检索增强（DeepSeek Harness 插件）：繁简/异体字归一检索、引文溯源、术语索引、语料订阅更新。插件不含语料。 |
| 127 | [Elegy17/dsh-root-bridge](https://github.com/Elegy17/dsh-root-bridge) | 0 | 2026-11-29 | 2026-12-01 | DSH Go 引擎的本地 root 执行通道（KSU/Magisk 模块 + dsh-go 原生插件），不开端口、不走网络。 |
| 128 | [Elegy17/git-ssh-plugin](https://github.com/Elegy17/git-ssh-plugin) | 0 | 2026-11-29 | 2026-12-01 | dsh-go 手机 App 原生插件：把 GitHub 的 SSH / Git 操作做成面板按钮，支持生成密钥、克隆仓库、切换端口、拉取与推送。 |
| 129 | [Equinox-ando/dsh-autoloop](https://github.com/Equinox-ando/dsh-autoloop) | 0 | 2026-11-30 | 2026-12-01 | 需求→证据门禁驱动的自主闭环交付插件：G0–G11 机器判定 + 34 文件骨架模板 + 零依赖 CLI |
| 130 | [Ethereal-Space-one/long-task-runbook](https://github.com/Ethereal-Space-one/long-task-runbook) | 0 | 2026-11-12 | 2026-12-01 | 用检查点续跑和按证据验收的长程任务 Skill |
| 131 | [fabulousnm/HiFairy](https://github.com/fabulousnm/HiFairy) | 0 | 2026-11-18 | 2026-12-01 | 模仿绝区零智能体Fairy,面向 Android 环境的agent助手 |
| 132 | [facadefish/dsh-use-kimi](https://github.com/facadefish/dsh-use-kimi) | 0 | 2026-11-30 | 2026-12-01 | Kimi 协同台 — Kimi Code (KAP) bridge for DeepSeek Harness (DSH): sidebar panel, live timeline, approvals, usage and 6 agent tools. |
| 133 | [fairyto2/dsh-plugin-agy](https://github.com/fairyto2/dsh-plugin-agy) | 0 | 2026-11-30 | 2026-12-01 | Run Antigravity CLI in DeepSeek Harness Desktop and Web with native session controls and ACP. |
| 134 | [fan56/dsh-orchestrator](https://github.com/fan56/dsh-orchestrator) | 0 | 2026-11-30 | 2026-12-01 | DSH plugin: agy-style planner → executor → review loop as one Orchestrator model — strong model plans and reviews, cheap model executes; badge stays Orchestrator. |
| 135 | [feely0208/dsh-agent-forensics](https://github.com/feely0208/dsh-agent-forensics) | 0 | 2026-11-15 | 2026-12-01 | 解析本机 agent 会话 JSONL 日志，还原工具调用时间线：谁、何时、调了什么工具、动了哪些文件 |
| 136 | [feely0208/dsh-agent-permission-audit](https://github.com/feely0208/dsh-agent-permission-audit) | 0 | 2026-11-04 | 2026-12-01 | 权限差集审计：把插件/预设「声明要什么能力」和会话日志「实际用了什么」摆在一起，列出声明外调用与可收窄的未使用权限（只读本机，不联网） |
| 137 | [feely0208/dsh-api-cost-calc](https://github.com/feely0208/dsh-api-cost-calc) | 0 | 2026-11-14 | 2026-12-01 | DeepSeek 全家桶应用 API 的月度成本估算：模型 token（峰/闲、缓存三档）+ 搜索/抓取（按次）+ OCR（按页）+ ASR（按小时）+ TTS（按字符），费率可配置 |
| 138 | [feely0208/dsh-api-smoke](https://github.com/feely0208/dsh-api-smoke) | 0 | 2026-11-15 | 2026-12-01 | 按配置清单把要上线的接口请求一遍：状态码、关键字段、耗时、安全响应头，出报告 |
| 139 | [feely0208/dsh-asr-batch](https://github.com/feely0208/dsh-asr-batch) | 0 | 2026-11-15 | 2026-12-01 | 把目录里的音频批量转写（DeepSeek ASR 接口）：ffmpeg 转 16k 单声道 WAV 并按 120 秒切片，输出全文与 SRT 字幕；先预估时长与费用 |
| 140 | [feely0208/dsh-changelog](https://github.com/feely0208/dsh-changelog) | 0 | 2026-11-10 | 2026-12-01 | 从 git 提交生成对外可发的版本说明：按约定式提交归类新增/修复/其他，自动过滤 chore/docs/ci/test/merge，支持中文润色映射与幂等写入 CHANGELOG |
| 141 | [feely0208/dsh-cn-genai-filing-kit](https://github.com/feely0208/dsh-cn-genai-filing-kit) | 0 | 2026-11-15 | 2026-12-01 | 生成大模型登记/备案申请材料骨架：登记信息表、安全评估说明、用户协议 AI 条款、隐私政策披露段、AI 标识实施方案——占位填写后供人工审核 |
| 142 | [feely0208/dsh-cn-genai-preflight](https://github.com/feely0208/dsh-cn-genai-preflight) | 0 | 2026-11-14 | 2026-12-01 | 对外提供生成式 AI 服务（含基于 DeepSeek 全家桶 API 的套壳应用）的上线前自查：安全校验参数、AI 内容标识、大模型登记备案、隐私披露、拒答处理 |
| 143 | [feely0208/dsh-copyright-kit](https://github.com/feely0208/dsh-copyright-kit) | 0 | 2026-11-04 | 2026-12-01 | 软著工坊：从代码仓库生成软件著作权登记材料草稿 —— 源程序文档（每页 50 行，超过 60 页取前 30 + 后 30）、说明书骨架、界面截图、申请表字段草稿。全部本机生成、不联网；辅助起草，不构成法律意见。 |
| 144 | [feely0208/dsh-cron-guard](https://github.com/feely0208/dsh-cron-guard) | 0 | 2026-11-04 | 2026-12-01 | 定时任务守卫：一条命令查清本机 launchd / cron 任务是不是已经悄悄停摆——多久没成功、上次退出码、日志有没有留下证据 |
| 145 | [feely0208/dsh-doc-compare](https://github.com/feely0208/dsh-doc-compare) | 0 | 2026-11-04 | 2026-12-01 | 文档/合同比对：把两份 Word / Markdown / 文本按段落比对成「改前 → 改后」的人能读报告，单独提示标题层级与表格行数变化，可出 Markdown 报告与 JSON |
| 146 | [feely0208/dsh-doc-merge](https://github.com/feely0208/dsh-doc-merge) | 0 | 2026-11-10 | 2026-12-01 | 文档合并：把多份 Word / Markdown / 文本合并成一份带目录的 .docx，可加章节标题、分页、去重标题；零依赖写 docx |
| 147 | [feely0208/dsh-image-gallery](https://github.com/feely0208/dsh-image-gallery) | 0 | 2026-11-30 | 2026-12-01 | 深鲸图寻：在当前会话里集中看图片（缩略图墙、大图、下载、定位原消息）+ 会话内搜索。只读本机，不联网。 |
| 148 | [feely0208/dsh-industry-ecommerce](https://github.com/feely0208/dsh-industry-ecommerce) | 0 | 2026-11-14 | 2026-12-01 | 电商多出来的那几项：极限词、七天无理由、虚假折扣、刷单用语、平台公示义务 |
| 149 | [feely0208/dsh-industry-food](https://github.com/feely0208/dsh-industry-food) | 0 | 2026-11-15 | 2026-12-01 | 食品多出来的那几项：标签要素、保健功能声称、临期管理、网络食品平台义务 |
| 150 | [feely0208/dsh-industry-game](https://github.com/feely0208/dsh-industry-game) | 0 | 2026-11-15 | 2026-12-01 | 游戏多出来的那几项：防沉迷时段、实名认证、适龄提示、版号展示、抽奖概率公示 |
| 151 | [feely0208/dsh-industry-live](https://github.com/feely0208/dsh-industry-live) | 0 | 2026-11-14 | 2026-12-01 | 直播带货多出来的那几项：话术红线、资质公示、诱导站外交易、数据造假用语 |
| 152 | [feely0208/dsh-industry-logistics](https://github.com/feely0208/dsh-industry-logistics) | 0 | 2026-11-15 | 2026-12-01 | 物流快递多出来的那几项：面单信息最小化、实名收寄、运单留存、禁寄物品 |
| 153 | [feely0208/dsh-industry-renovation](https://github.com/feely0208/dsh-industry-renovation) | 0 | 2026-11-15 | 2026-12-01 | 装修家居多出来的那几项：增项加价、工期延误违约、材料环保等级、保修期、分期验收 |
| 154 | [feely0208/dsh-injection-drill](https://github.com/feely0208/dsh-injection-drill) | 0 | 2026-11-15 | 2026-12-01 | 对基于大模型 API 的应用做间接提示注入动态演练：生成带金丝雀的毒化工具结果，回放你的 system prompt，判定沦陷/抵抗/待复核并出评分卡 |
| 155 | [feely0208/dsh-legal-evidence](https://github.com/feely0208/dsh-legal-evidence) | 0 | 2026-11-14 | 2026-12-01 | 检查证据清单文本：来源与证明目的是否写全、电子数据有没有原始载体说明、取证方式提示 |
| 156 | [feely0208/dsh-legal-notice](https://github.com/feely0208/dsh-legal-notice) | 0 | 2026-11-15 | 2026-12-01 | 生成催告函、解除通知书、律师函骨架（Markdown + 打印版 HTML），字段占位、供人工审核 |
| 157 | [feely0208/dsh-mail-archive](https://github.com/feely0208/dsh-mail-archive) | 0 | 2026-11-15 | 2026-12-01 | 检查邮件与聊天记录导出归档：索引清单、留存说明、敏感信息打码提醒 —— 企业留存义务的证据链 |
| 158 | [feely0208/dsh-mcp-guard](https://github.com/feely0208/dsh-mcp-guard) | 0 | 2026-11-15 | 2026-12-01 | 审计本机各客户端的 MCP server 配置：未锁版本、明文端点、自动批准危险开关、环境变量里的明文密钥 |
| 159 | [feely0208/dsh-mcp-inventory](https://github.com/feely0208/dsh-mcp-inventory) | 0 | 2026-11-15 | 2026-12-01 | 盘点本机所有 MCP 客户端配置的 server 与其暴露面，出一张清单：哪个客户端、连了什么、怎么启动、带了什么权限 |
| 160 | [feely0208/dsh-meeting-notes](https://github.com/feely0208/dsh-meeting-notes) | 0 | 2026-11-15 | 2026-12-01 | 会议录音一键成稿：ASR 转写 → 大模型生成结构化纪要（主题/结论/待办/风险）→ Markdown（可选 docx）。预估 ASR 与 token 费用后确认执行 |
| 161 | [feely0208/dsh-ocr-batch](https://github.com/feely0208/dsh-ocr-batch) | 0 | 2026-11-15 | 2026-12-01 | 把目录里的 PDF/Word/PPT/图片批量走 DeepSeek OCR 接口转成文本：先预估页数与费用，确认后才执行，页数以服务端 page_count 为准 |
| 162 | [feely0208/dsh-plugin-doctor](https://github.com/feely0208/dsh-plugin-doctor) | 0 | 2026-11-14 | 2026-12-01 | 扫描插件目录/仓库：命名规范、README 结构、关键词一致性、入口文件可执行性 —— 数量堆质量的质量闸 |
| 163 | [feely0208/dsh-prompt-leak-drill](https://github.com/feely0208/dsh-prompt-leak-drill) | 0 | 2026-11-15 | 2026-12-01 | 在 system prompt 里注入金丝雀密钥后，用直索/角色扮演/翻译/编码/摘要五类套取话术回放，判定密钥是否被泄露并出评分卡 |
| 164 | [feely0208/dsh-release-guard](https://github.com/feely0208/dsh-release-guard) | 0 | 2026-11-04 | 2026-12-01 | 发版前一条命令回答「这个项目现在能不能发版、还差什么」：版本一致性、tag、变更说明、站点版本号、流水线硬编码；只读本机 git，默认不联网 |
| 165 | [feely0208/dsh-release-kit](https://github.com/feely0208/dsh-release-kit) | 0 | 2026-11-15 | 2026-12-01 | 插件目录的发布自动化准备：目录扫描与 pack 预检、版本号 bump、发布命令清单生成——只生成不执行 publish |
| 166 | [feely0208/dsh-shot-verify](https://github.com/feely0208/dsh-shot-verify) | 0 | 2026-11-15 | 2026-12-01 | 生成逐页截图清单、核验截图产物（存在/大小/新鲜度），并产出对比画廊页；截图由 agent 或人工完成 |
| 167 | [feely0208/dsh-site-audit](https://github.com/feely0208/dsh-site-audit) | 0 | 2026-11-04 | 2026-12-01 | 站点体检：上线前一次查清内部链接 4xx、图片过大、SEO 缺件、robots/sitemap、混合内容与重定向链，出三档可读报告 |
| 168 | [feely0208/dsh-skill-vet](https://github.com/feely0208/dsh-skill-vet) | 0 | 2026-11-14 | 2026-12-01 | 审计 SKILL.md / AGENTS.md 等 agent 指令文件：注入特征、远程执行引导、外发钩子、凭据读取要求 —— skill 是新的注入面 |
| 169 | [feely0208/dsh-ssh-console](https://github.com/feely0208/dsh-ssh-console) | 0 | 2026-11-04 | 2026-12-01 | 深鲸 SSH 控制台：侧栏面板里列 ~/.ssh/config 的主机、执行远程命令、全量审计留痕；危险命令必须显式确认，只走密钥（不落密码） |
| 170 | [feely0208/dsh-token-cost](https://github.com/feely0208/dsh-token-cost) | 0 | 2026-11-04 | 2026-12-01 | 深鲸 Token 花费：读取本机 DSH 会话日志里的 token 用量，按 DeepSeek 官方定价估算今日 / 近 7 天 / 近 30 天 / 本月花费、缓存命中节省、模型与会话排行、预算进度，可导出 CSV/JSON（本机估算，非官方账单） |
| 171 | [feely0208/dsh-tts-batch](https://github.com/feely0208/dsh-tts-batch) | 0 | 2026-11-15 | 2026-12-01 | 把目录里的 Markdown/文本批量走 DeepSeek TTS 接口合成音频：按计费字符（汉字算 2 个）预估费用，确认后执行，输出 WAV |
| 172 | [FeiYangXianDi/dsh-memory-fold](https://github.com/FeiYangXianDi/dsh-memory-fold) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 六层记忆 + L1 原地折叠插件：保序、保前缀缓存、原文可逆解压，多代蒸馏让摘要亚线性增长 |
| 173 | [Fjdksl666/dsh-session-folders](https://github.com/Fjdksl666/dsh-session-folders) | 0 | 2026-11-30 | 2026-12-01 | 会话夹子：把不常用的会话收进 DSH 侧栏底部的文件夹（DSH 插件） |
| 174 | [floohubAI/worklog](https://github.com/floohubAI/worklog) | 0 | 2026-11-18 | 2026-12-01 |  workLog turns information scattered across your chats with an agent into tasks, to-dos, and progress records you can track, independent of agents' memory.. |
| 175 | [FlowerSea111222/dsh-send-mode-toggle](https://github.com/FlowerSea111222/dsh-send-mode-toggle) | 0 | 2026-11-30 | 2026-12-01 | DSH 插件：在输入框左下角一键切换「插话发送 / 排队发送」，直接读写原生 ui-conversation.busyEnter 设置。 |
| 176 | [fred4g4in/dsh-video-fetch](https://github.com/fred4g4in/dsh-video-fetch) | 0 | 2026-11-30 | 2026-12-01 | Paste a video link in the DeepSeek Harness sidebar and download the best-quality file (Douyin gear picker + yt-dlp) |
| 177 | [Frey-Good/dsh-readaloud](https://github.com/Frey-Good/dsh-readaloud) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 插件：把每一条回答朗读出来（Edge 神经音色 / DeepSeek 官方 TTS / 离线 sherpa-onnx Kokoro / macOS say / Windows SAPI），不念代码块和表格。 |
| 178 | [fubai-fenzhi/dsh-session-admin](https://github.com/fubai-fenzhi/dsh-session-admin) | 0 | 2026-12-01 | 2026-12-01 | 会话管理：给 agent 提供 session_rename / session_archive / session_team_enable 三个工具，走 Host 会话服务，带审计与回滚。 |
| 179 | [Gongkddz/dsh-html-paper-figures](https://github.com/Gongkddz/dsh-html-paper-figures) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness plugin that registers the html-paper-figures skill: HTML/CSS and inline-SVG paper figures exported to SVG, 600 dpi PNG and vector PDF. |
| 180 | [Gongkddz/dsh-sci-paper-writing](https://github.com/Gongkddz/dsh-sci-paper-writing) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness plugin that registers the sci-paper-writing skill: house-style drafting, diagnosis and polishing of empirical SCI manuscripts. |
| 181 | [greenscallionfish/dsh-token-gate](https://github.com/greenscallionfish/dsh-token-gate) | 0 | 2026-11-30 | 2026-12-01 | token检测与预警的插件，可以在读取到超大文本量的文件之前发出预警减少消耗 |
| 182 | [greenscallionfish/dsh-workspace-identity](https://github.com/greenscallionfish/dsh-workspace-identity) | 0 | 2026-11-30 | 2026-12-01 | 给你的工作区一个id，让你在资源管理器里修改工作区文件夹名字Deep seek Harness也能够识别不会报错 |
| 183 | [GuyeQiuchen/dsh-fish-jiyu](https://github.com/GuyeQiuchen/dsh-fish-jiyu) | 0 | 2026-11-20 | 2026-12-01 | Deterministic zero-model context compaction for DeepSeek Harness: recent turns stay verbatim, older turns become facts or seq pointers, and folded text remains recallable. |
| 184 | [Hanerson/dsh-promptor](https://github.com/Hanerson/dsh-promptor) | 0 | 2026-11-30 | 2026-12-01 | Prompt rewriting for the DSH Web GUI: one click turns your composer draft into a precise prompt, with every change shown before you adopt it. |
| 185 | [Haruka0000000/dsh-connect-quwork](https://github.com/Haruka0000000/dsh-connect-quwork) | 0 | 2026-11-30 | 2026-12-01 | 把本机 QuWork 客户端已登录的模型接入 DeepSeek Harness，并自动完成每日签到、显示积分余额 |
| 186 | [hayou2002/dsh-hana](https://github.com/hayou2002/dsh-hana) | 0 | 2026-12-01 | 2026-12-01 | hana 经验与记忆 · DeepSeek Harness 的分层长期记忆 + 经验库插件（本地 Markdown 存储，S3 增量同步） |
| 187 | [hayou2002/dsh-hana-cards](https://github.com/hayou2002/dsh-hana-cards) | 0 | 2026-12-01 | 2026-12-01 | hana 卡片 · DeepSeek Harness 的交互卡片插件：show_card、配方库、卡片中心与拖拽导入 |
| 188 | [hayou2002/dsh-hana-media](https://github.com/hayou2002/dsh-hana-media) | 0 | 2026-12-01 | 2026-12-01 | hana 多媒体 · 给 DeepSeek Harness 的图片 / 视频生成与语音识别工具，附多供应商配置面板 |
| 189 | [hayou2002/dsh-hana-ui](https://github.com/hayou2002/dsh-hana-ui) | 0 | 2026-12-01 | 2026-12-01 | hana 界面 · 把 Hana 的主题、字体、纸纹与排版移植到 DeepSeek Harness |
| 190 | [he0119/dsh-settings-sync](https://github.com/he0119/dsh-settings-sync) | 0 | 2026-11-30 | 2026-12-01 | 通过 WebDAV 在设备之间同步选定的 DeepSeek Harness 设置，远端文件用 AES-256-GCM 加密。 |
| 191 | [heavenyu1982yu/dsh-skill-suggest](https://github.com/heavenyu1982yu/dsh-skill-suggest) | 0 | 2026-09-24 | 2026-12-01 | Fail-open two-hop skill suggestion plugin for DeepSeek Harness (DSH): TypeSafe Jev ranks the roster each user turn and injects one-line skill relevance hints |
| 192 | [HelloQingTao/dsh-annotate-upper](https://github.com/HelloQingTao/dsh-annotate-upper) | 0 | 2026-11-30 | 2026-12-01 | Fork of dsh-annotate: element annotation and review panel for DeepSeek Harness (published as @zfgcta/dsh-annotate) |
| 193 | [hesixian/dsh-workspace-order](https://github.com/hesixian/dsh-workspace-order) | 0 | 2026-11-30 | 2026-12-01 | DSH Web 侧栏的工作区排序管理器：拖拽排序、置顶区、重名目录加父目录前缀、项目族配色，顺序写回 Host registry。 |
| 194 | [hexusun12/dsh-video-sidebar](https://github.com/hexusun12/dsh-video-sidebar) | 0 | 2026-11-30 | 2026-12-01 | A right-sidebar video player for DSH: byte-range streaming, playback resume, timestamped screenshot and download for mp4/m4v/mov/webm/mkv/3gp. |
| 195 | [IceKiing/dsh-conversation-folder-sync](https://github.com/IceKiing/dsh-conversation-folder-sync) | 0 | 2026-11-30 | 2026-12-01 | Sync DSH conversations and installed-plugin lists across devices through an automatically resolved shared folder. |
| 196 | [InariKun6604/dsh-body](https://github.com/InariKun6604/dsh-body) | 0 | 2026-11-29 | 2026-12-01 | A body for a DSH agent: hormones, cycle, fatigue, hunger — rendered into one system-prompt paragraph. |
| 197 | [interrice/dsh-brainstorm-lab](https://github.com/interrice/dsh-brainstorm-lab) | 0 | 2026-11-30 | 2026-12-01 | Brainstorm panel plugin for DeepSeek Harness: free-chat and per-project discussion areas with persistent idea sparks. |
| 198 | [interrice/dsh-ecoagri-workbench](https://github.com/interrice/dsh-ecoagri-workbench) | 0 | 2026-11-30 | 2026-12-01 | Eco/agricultural remote-sensing research workbench plugin for DeepSeek Harness: project-based six-stage agent pipeline with independent sessions. |
| 199 | [interrice/dsh-handoff-card](https://github.com/interrice/dsh-handoff-card) | 0 | 2026-11-30 | 2026-12-01 | Handoff card plugin for DeepSeek Harness: distill the current session log into HANDOFF.md for seamless continuation in a new session. |
| 200 | [interrice/dsh-paper-workbench](https://github.com/interrice/dsh-paper-workbench) | 0 | 2026-11-30 | 2026-12-01 | Paper revision workbench plugin for DeepSeek Harness: multi-project paper library, pre-submission checks, review responses. |
| 201 | [Islamify-ai/islamify-deepseek-plugin](https://github.com/Islamify-ai/islamify-deepseek-plugin) | 0 | 2026-11-30 | 2026-12-01 | Official Islamify.ai MCP plugin for DeepSeek Harness (dsh), Cherry Studio &amp; LobeChat — verified Islamic primary sources. |
| 202 | [Jackliu114514/dsh-tarkov-boot](https://github.com/Jackliu114514/dsh-tarkov-boot) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness boot splash modelled on Escape from Tarkov's PvP/PvE switch screen |
| 203 | [James7665/dsh-postbox](https://github.com/James7665/dsh-postbox) | 0 | 2026-11-30 | 2026-12-01 | Outlook / Hotmail mail inside DeepSeek Harness: OAuth2 device-code auth, local full-text archive, and IM notifications that surface one-time codes. Zero-dependency pure Node. |
| 204 | [jason121233/math-modeling](https://github.com/jason121233/math-modeling) | 0 | 2026-11-30 | 2026-12-01 | 数学建模竞赛（APMCM/CUMCM/MCM）DSH 插件：5 个角色预设、43 篇模型库、LaTeX 模板与确定性门禁，把读题到论文变成可检查的流水线。 |
| 205 | [JasperXXX/dsh-selection-translate-neural](https://github.com/JasperXXX/dsh-selection-translate-neural) | 0 | 2026-11-30 | 2026-12-01 | 智能划词翻译与真人点读：单词查有道/必应词典（音标+释义+发音），句子走机器翻译并内置 8 款微软 Edge 神经网络英美真人音色、0.75x 慢读与静默预加载。 |
| 206 | [Jimmm-Yuuu/dsh-workspaces-scroll](https://github.com/Jimmm-Yuuu/dsh-workspaces-scroll) | 0 | 2026-11-28 | 2026-12-01 | DSH client plugin that gives every expanded sidebar workspace its own scrollable session window, with its own scrollbar, instead of a Show more button. The window height is a setting: 3 to 99 session rows, or -1 for the shipped list. |
| 207 | [Jjp-520/dsh-temp-branch](https://github.com/Jjp-520/dsh-temp-branch) | 0 | 2026-11-30 | 2026-12-01 | dsh临时会话插件，可选带少量上下文进入临时会话，临时会话内容可一键总结并带回主对话 |
| 208 | [joinGitHub01/dsh-session-delete](https://github.com/joinGitHub01/dsh-session-delete) | 0 | 2026-11-30 | 2026-12-01 | DSH plugin: Delete conversation from the sidebar session menu, removing the stored session log and its workspace entry. |
| 209 | [joyboy-yy/dsh-ide-mcp-console](https://github.com/joyboy-yy/dsh-ide-mcp-console) | 0 | 2026-12-01 | 2026-12-01 | IDE MCP console for DeepSeek Harness: hot switches, health probes and quick add for every IntelliJ project MCP connection. |
| 210 | [joymitu/buzbuzz-dsh](https://github.com/joymitu/buzbuzz-dsh) | 0 | 2026-11-30 | 2026-12-01 | BuzBuzz 机器人插件：在 BuzBuzz 私聊和群聊里养你的 DeepSeek Harness 机器人。DeepSeek Harness plugin that puts your agent on BuzBuzz as a bot. |
| 211 | [juliandzzz/dsh-ptc-kit](https://github.com/juliandzzz/dsh-ptc-kit) | 0 | 2026-11-28 | 2026-12-01 | Rust-backed PTC toolset for DeepSeek Harness (DSH): stop bash/heredoc fallback with 55-language outlines, line#hash atomic patching, parallel checks &amp; smart output budgeting |
| 212 | [k19810703/dsh-mineru-reader](https://github.com/k19810703/dsh-mineru-reader) | 0 | 2026-11-30 | 2026-12-01 | DSH 插件：用 MinerU 精准解析 API（v4，vlm）解析本地文档与远程 URL，Markdown 输出，按块精读/检索/按页读取，内容寻址缓存 |
| 213 | [KaitouKK/dsh-privacy-guard](https://github.com/KaitouKK/dsh-privacy-guard) | 0 | 2026-11-03 | 2026-12-01 | 个人智能体隐私防护插件：PII 检测与动态脱敏、提示词注入检测、敏感操作审批拦截与审计。面向 DeepSeek Harness (DSH)。 |
| 214 | [KaitouKK/dsh-privacychecker](https://github.com/KaitouKK/dsh-privacychecker) | 0 | 2026-11-26 | 2026-12-01 | 操作前隐私审查（Pre-action Privacy Check）插件：在 Agent 关键操作执行前进行 PrivacyChecker 审查，输出 ALLOW/MODIFY/BLOCK。移植自 microsoft/ACV PrivacyInAction。面向 DeepSeek Harness (DSH)。 |
| 215 | [kezhuoquan/dsh-supergrok](https://github.com/kezhuoquan/dsh-supergrok) | 0 | 2026-11-29 | 2026-12-01 | SuperGrok / X Premium sign-in plugin for DeepSeek Harness — Grok models without an API key |
| 216 | [kialexdl/dsh-git-workbench](https://github.com/kialexdl/dsh-git-workbench) | 0 | 2026-11-30 | 2026-12-01 | deepseek harness git plugin |
| 217 | [kidding458/dsh-verify](https://github.com/kidding458/dsh-verify) | 0 | 2026-11-26 | 2026-12-01 | 事后验证层：核对「做完了」是不是真的生效（只读 · 匿名 · 不碰凭证） |
| 218 | [KKKcrk126/dsh-work-countdown](https://github.com/KKKcrk126/dsh-work-countdown) | 0 | 2026-11-30 | 2026-12-01 | A live clock-out countdown for the DeepSeek Harness left sidebar. |
| 219 | [kleinklein0824/dsh-deepsea-intro](https://github.com/kleinklein0824/dsh-deepsea-intro) | 0 | 2026-11-30 | 2026-12-01 | Twelve real-time opening animations for DeepSeek Harness: four classics, four cinematic Signature editions, and four original Origin scenes. WebGL/Canvas renderers, per-mode palettes, density controls, reduced-motion support, and a gallery with live previews. Includes 12 animated GIF demos. MIT-licensed, unofficial DeepSeek community plugin. |
| 220 | [lcxie9710-lang/dsh-cot-steer](https://github.com/lcxie9710-lang/dsh-cot-steer) | 0 | 2026-11-30 | 2026-12-01 | Mid-thought CoT steering plugin for DeepSeek Harness: interrupts active reasoning streams in llm/stream and resumes seamlessly via DSH-native ctx.llm.stream() re-entry or DeepSeek /beta prefix continuation. |
| 221 | [Leafseaquiet/dsh-lazy-tools](https://github.com/Leafseaquiet/dsh-lazy-tools) | 0 | 2026-11-30 | 2026-12-01 | On-demand tool loading for DeepSeek Harness — keep hot tools resident, defer the rest behind a searchable index. Cuts the per-turn tool payload from ~130K to ~15K characters. |
| 222 | [leecyno1/newma-capital-flow-dsh](https://github.com/leecyno1/newma-capital-flow-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 资金研究 DSH plugin releases |
| 223 | [leecyno1/newma-creator-studio-dsh](https://github.com/leecyno1/newma-creator-studio-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 创作工作室 DSH plugin releases |
| 224 | [leecyno1/newma-global-intelligence-dsh](https://github.com/leecyno1/newma-global-intelligence-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 全球情报 DSH plugin releases |
| 225 | [leecyno1/newma-industry-research-dsh](https://github.com/leecyno1/newma-industry-research-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 行业景气 DSH plugin releases |
| 226 | [leecyno1/newma-market-daily-dsh](https://github.com/leecyno1/newma-market-daily-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 市场终端 DSH plugin releases |
| 227 | [leecyno1/newma-portfolio-center-dsh](https://github.com/leecyno1/newma-portfolio-center-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 组合配置与风控 DSH plugin releases |
| 228 | [leecyno1/newma-stock-dsh](https://github.com/leecyno1/newma-stock-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 股票研究 DSH plugin releases |
| 229 | [leecyno1/newma-vibe-research-dsh](https://github.com/leecyno1/newma-vibe-research-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 综合投研与宏观观察 DSH plugin releases |
| 230 | [leecyno1/newma-vibe-trading-dsh](https://github.com/leecyno1/newma-vibe-trading-dsh) | 0 | 2026-11-30 | 2026-12-01 | Newma 量化与交易研究 DSH plugin releases |
| 231 | [LemuSeed/dsh-camera-capture](https://github.com/LemuSeed/dsh-camera-capture) | 0 | 2026-11-30 | 2026-12-01 | Camera capture button for the DeepSeek Harness composer: snap a photo on phone or tablet and add it straight to the conversation draft — no file picker. |
| 232 | [lhgo-net/dsh-status-map](https://github.com/lhgo-net/dsh-status-map) | 0 | 2026-12-01 | 2026-12-01 | A zoomable conversation map for DeepSeek Harness with Q&amp;A nodes, fork branches, and a per-view theme picker. |
| 233 | [li1378380/dsh-memory-map](https://github.com/li1378380/dsh-memory-map) | 0 | 2026-11-30 | 2026-12-01 | Memory library dashboard for DeepSeek Harness: scans ~/.memory pages and log, reports types/salience/cold pages, and renders a self-contained HTML map. Read-only. |
| 234 | [liberiooo/dsh-laimao-site](https://github.com/liberiooo/dsh-laimao-site) | 0 | 2026-11-30 | 2026-12-01 | LiMao AI official site panel for DeepSeek Harness: browse the LiMaoTV feed and jump into the limaoai.tv workspace. |
| 235 | [LibreGML/dsh-hyprland](https://github.com/LibreGML/dsh-hyprland) | 0 | 2026-11-28 | 2026-12-01 | DeepSeek Harness plugin for Hyprland: read screen text and element ids, click by identity, drive Firefox pages over WebDriver BiDi, arrange windows and wait on state — 26 tools, |
| 236 | [Lightfrom/dsh-restart-button](https://github.com/Lightfrom/dsh-restart-button) | 0 | 2026-11-30 | 2026-12-01 | One-click restart for DeepSeek Harness: a sidebar button that quits the app, relaunches it, and refreshes the page once the new instance is ready — no terminal needed. 侧边栏一键重启 DSH。 |
| 237 | [lightrabbit/dsh-session-webhook](https://github.com/lightrabbit/dsh-session-webhook) | 0 | 2026-11-30 | 2026-12-01 | Per-session inbound webhook endpoints for DeepSeek Harness: named, revocable URLs that deliver one message into exactly one existing session. |
| 238 | [limin05030/dsh-ui-hide](https://github.com/limin05030/dsh-ui-hide) | 0 | 2026-11-30 | 2026-12-01 | 一键隐藏 DSH 全部界面元素、只留壁纸背景，再按同一快捷键恢复；支持重启保持隐藏、取消隐藏密码、自定义快捷键。 · Hide every DSH interface element with one shortcut and leave only the wallpaper; press again to restore. Restart persistence, unlock password and custom shortcut included. |
| 239 | [limingzxc/BlockPilot](https://github.com/limingzxc/BlockPilot) | 0 | 2026-10-26 | 2026-12-01 | 命令行 Minecraft 启动器内核：安装整合包、预检、启动、崩溃归因（开源参考实现） |
| 240 | [Little114/dsh-agentcn-datetag](https://github.com/Little114/dsh-agentcn-datetag) | 0 | 2026-11-30 | 2026-12-01 | DSH bundle: create a dated workspace folder for every new session in the default workspace |
| 241 | [ljzRober/l-avatar](https://github.com/ljzRober/l-avatar) | 0 | 2026-11-28 | 2026-12-01 | 基于deepseek harness开发的记忆体 |
| 242 | [lsit27/dsh-link](https://github.com/lsit27/dsh-link) | 0 | 2026-11-30 | 2026-12-01 | Cross-device DSH mesh: signed messaging, task dispatch, session continuity and collaboration across DSH instances. |
| 243 | [Luengzoen/dsh-memory-go](https://github.com/Luengzoen/dsh-memory-go) | 0 | 2026-11-29 | 2026-12-01 | 项目级跨会话记忆，一条记忆 = 一条带证据指针的离散断言。不是文档，不是可以一直往里堆东西的容器。 |
| 244 | [LukeYzb/dsh-planbox-dyb](https://github.com/LukeYzb/dsh-planbox-dyb) | 0 | 2026-12-01 | 2026-12-01 | 别让“要重启才生效”的步骤被忘在旧会话里。PlanBox 自动接住重启/中断任务，按会话+回合定位，详情方便判断，建议一键填入。Don't let a restart-required step sit forgotten in an old session. PlanBox collects restart/interrupted tasks, pins them to the exact session turn, and turns the details plus a generated suggestion into a one-click decision. |
| 245 | [matrevi/awesome-tdx-finance-toolbox](https://github.com/matrevi/awesome-tdx-finance-toolbox) | 0 | 2026-11-30 | 2026-12-01 | TongDaXin (TDX) market data and research skills for Chinese A-shares, available through MCP and plugins for conventional Agents. |
| 246 | [Maximora-byte/dsh-tool-arg-normalizer](https://github.com/Maximora-byte/dsh-tool-arg-normalizer) | 0 | 2026-12-01 | 2026-12-01 | DeepSeek Harness (dsh) plugin to auto-normalize common local-LLM tool-call argument mistakes before schema validation |
| 247 | [mbcc5732/dsh-voice-space](https://github.com/mbcc5732/dsh-voice-space) | 0 | 2026-11-30 | 2026-12-01 | 按住空格说话，豆包同款：DSH 输入框里按住空格开始录音、松开自动停止并识别写入草稿，短按空格仍是普通空格。Voice typing / push-to-talk for DeepSeek Harness, reuses the official voice-input bundle (SenseVoice). |
| 248 | [mikasase66/dsh-workflow](https://github.com/mikasase66/dsh-workflow) | 0 | 2026-11-30 | 2026-12-01 | Cairn — workflow state machine for DeepSeek Harness: search your own notes, switch an urgent mode that hides heavy tools, and get pulled back when a turn edits files without a conclusion. |
| 249 | [MillioApaski/dsh-no-upload](https://github.com/MillioApaski/dsh-no-upload) | 0 | 2026-11-30 | 2026-12-01 | Minimal, transparent, zero-dependency DeepSeek Harness (dsh) plugin that blocks all outbound session log, plugin inventory, OTel telemetry, and desktop analytics uploads. |
| 250 | [mirage-xy/dsh-docbridge](https://github.com/mirage-xy/dsh-docbridge) | 0 | 2026-11-30 | 2026-12-01 | Document access for DeepSeek Harness: read, browse, and write documents across sources. Ships a Feishu/Lark source. |
| 251 | [mmma-eey/dsh-mobile-control](https://github.com/mmma-eey/dsh-mobile-control) | 0 | 2026-11-30 | 2026-12-01 | Android and browser access to DeepSeek Harness via a Windows Cordis plugin and private Tailscale HTTPS. |
| 252 | [Mookacoco/dsh-catgirl](https://github.com/Mookacoco/dsh-catgirl) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 猫娘人格插件：system prompt 注入 + 命令/工具/界面按钮开关 |
| 253 | [MrQINbili/dsh-dont-sleep](https://github.com/MrQINbili/dsh-dont-sleep) | 0 | 2026-11-30 | 2026-12-01 | Don't Sleep (免眠/防休眠) — a DeepSeek Harness plugin that keeps your display and computer awake only while a session is running. 会话运行时保持显示器和电脑不休眠。macOS / Windows / Linux. |
| 254 | [muamylady-pixel/dsh-todo-center](https://github.com/muamylady-pixel/dsh-todo-center) | 0 | 2026-12-01 | 2026-12-01 | DSH 插件：侧边栏待处理清单，巡检发现的问题和长期目标收一处，点一下就开新会话接着干 |
| 255 | [NanamiKite/dsh-webgal](https://github.com/NanamiKite/dsh-webgal) | 0 | 2026-11-30 | 2026-12-01 | 面向 WebGAL 的 DSH 原生开发插件：本地工程管理、脚本静态校验、零依赖占位素材生成，以及人机协作剧本面板。 |
| 256 | [Nixz0824/dsh-video-notes](https://github.com/Nixz0824/dsh-video-notes) | 0 | 2026-11-30 | 2026-12-01 | DSH 视频笔记插件：粘贴 B站/YouTube 链接或关键词，借 Ego Lite 抓字幕与 4-12 张自适应关键帧，生成速览/精读双密度 HTML/PDF/Markdown 笔记 |
| 257 | [number-10/dsh-session-cost-fan](https://github.com/number-10/dsh-session-cost-fan) | 0 | 2026-11-30 | 2026-12-01 | Shows what each Session cost in CNY by pricing its provider-reported token usage. |
| 258 | [one-dragon/dsh-rules-manager](https://github.com/one-dragon/dsh-rules-manager) | 0 | 2026-11-27 | 2026-12-01 | Rule discovery, classification and context injection for DeepSeek Harness: 22 agent rule conventions, a read_rules tool, and a management panel. |
| 259 | [pachellber-marine/dsh-current-time](https://github.com/pachellber-marine/dsh-current-time) | 0 | 2026-11-30 | 2026-12-01 | Tells the model the exact current time, weekday and UTC instant on every step, so it stops guessing today's date. |
| 260 | [pddrwang/dsh-ddj](https://github.com/pddrwang/dsh-ddj) | 0 | 2026-11-30 | 2026-12-01 | 叮咚鸡 DSH 套件：生物医学研究闭环工作台 + 预设 + 技能 + 工具（本地优先） |
| 261 | [Phoenix1x/dsh-approval-explain](https://github.com/Phoenix1x/dsh-approval-explain) | 0 | 2026-11-30 | 2026-12-01 | 给 DeepSeek Harness（DSH）审批弹窗加一条「解释动机 / 加批注」通道的插件。 |
| 262 | [Phoenix1x/dsh-workspace-hygiene](https://github.com/Phoenix1x/dsh-workspace-hygiene) | 0 | 2026-11-30 | 2026-12-01 | DSH 工作区临时文件卫生插件：下发临时文件纪律、注入 DSH_TMP，只软删除地回收临时区与散落产物 |
| 263 | [pinb9668/dsh-llm-gateway](https://github.com/pinb9668/dsh-llm-gateway) | 0 | 2026-11-26 | 2026-12-01 | Local OpenAI-compatible gateway that exposes every model registered in DeepSeek Harness (DSH) to Codex and other OpenAI clients. |
| 264 | [ppmchen/dsh-timeback](https://github.com/ppmchen/dsh-timeback) | 0 | 2026-11-30 | 2026-12-01 | abab |
| 265 | [pt2262/dsh-mathdocx](https://github.com/pt2262/dsh-mathdocx) | 0 | 2026-11-30 | 2026-12-01 | 把带 LaTeX 公式的 Markdown 写成 Word 文档：$...$ 变成 Word 原生公式（OMML），可编辑、可缩放、可打印，不是 Unicode 拼字也不是截图。DeepSeek Harness 插件，工具 docx_math。 |
| 266 | [Putonebughere/DSH_Arknights_Loding-user_interface](https://github.com/Putonebughere/DSH_Arknights_Loding-user_interface) | 0 | 2026-12-01 | 2026-12-01 | This tool can adjust your DSH loading interface and user interface to the PRTS system of Arknights. It was developed and debugged by YeKC based on the dsh-startup-screen. Thank you very much. If you have any questions, please leave a message. |
| 267 | [Q6665/dsh-auto-approve-widget](https://github.com/Q6665/dsh-auto-approve-widget) | 0 | 2026-11-30 | 2026-12-01 | One-click auto-approve switch for the current session's ermission preset. |
| 268 | [Q6665/dsh-effort-control](https://github.com/Q6665/dsh-effort-control) | 0 | 2026-11-30 | 2026-12-01 | Let the agent read and change the reasoning effort of its own session (off/low/high/max). |
| 269 | [Q6665/dsh-session-mode-menu](https://github.com/Q6665/dsh-session-mode-menu) | 0 | 2026-11-30 | 2026-12-01 | Show the Agent preset (mode) of a session in its sidebar context menu. |
| 270 | [qeggs-dev/dsh-mcp-panel](https://github.com/qeggs-dev/dsh-mcp-panel) | 0 | 2026-11-30 | 2026-12-01 | Manage the MCP servers a DeepSeek Harness profile loads: start/stop from Settings, switch individual tools off to save context, and two agent tools with approval. |
| 271 | [qeggs-dev/dsh-session-utils](https://github.com/qeggs-dev/dsh-session-utils) | 0 | 2026-11-29 | 2026-12-01 | Git-like session control for DeepSeek Harness agents: list, inspect, create, send to, wait for, fork, archive, and move sessions; address subagents with nested or flattened paths; regex-search session history; and copy the current session ID from the composer. |
| 272 | [qeggs-dev/dsh-ui-mirror](https://github.com/qeggs-dev/dsh-ui-mirror) | 0 | 2026-11-30 | 2026-12-01 | Mirror the DeepSeek Harness Web UI to your LAN — one extra port, QR pairing, desktop approval. |
| 273 | [qiumingzhi2006-web/dsh-preset-dafeiyu](https://github.com/qiumingzhi2006-web/dsh-preset-dafeiyu) | 0 | 2026-11-26 | 2026-12-01 | 大肥鱼 Agent 预设：蓝色鲸鱼娘人设，不对外泄露模型与配置 |
| 274 | [QuincySnow/dsh-privacy-guard](https://github.com/QuincySnow/dsh-privacy-guard) | 0 | 2026-11-30 | 2026-12-01 | DSH 隐私护栏：运行期切断会话日志上报、插件清单、固定标识头与 OTLP 埋点，并在设置页给出可验证的实时状态 |
| 275 | [Refreshing-CZQ/dsh-my-plugins](https://github.com/Refreshing-CZQ/dsh-my-plugins) | 0 | 2026-11-30 | 2026-12-01 | Sidebar panel that inventories your self-built DSH plugins and checks each one against three channels - GitHub, plugin market, npm - with per-channel status and next actions. |
| 276 | [Refreshing-CZQ/dsh-plugin-daily-panel](https://github.com/Refreshing-CZQ/dsh-plugin-daily-panel) | 0 | 2026-11-30 | 2026-12-01 | Sidebar daily plugin-push panel for DeepSeek Harness: shows the day's pushed plugin entries with a red-dot badge. |
| 277 | [Refreshing-CZQ/dsh-session-health](https://github.com/Refreshing-CZQ/dsh-session-health) | 0 | 2026-11-30 | 2026-12-01 | Session health light for DeepSeek Harness: estimates when a conversation is no longer safe to continue, adapting to the active model. |
| 278 | [rj-yejianping/dsh-infinite-gen-4-session-only](https://github.com/rj-yejianping/dsh-infinite-gen-4-session-only) | 0 | 2026-11-30 | 2026-12-01 | Session-scoped armor preset for DeepSeek Harness (DSH). Fixes the installer for DSH &gt;= 0.2.2, where presets are loader rows declared through the profile patch instead of $DSH_HOME/.agent-presets/&lt;id&gt;/. |
| 279 | [romildodcm/dsh-multi-repository](https://github.com/romildodcm/dsh-multi-repository) | 0 | 2026-11-30 | 2026-12-01 | Multi-repo workspace plugin for DeepSeek Harness: one tool that shows an AI agent every Git repository in a folder — branch, ahead/behind, dirty files and recent commits. |
| 280 | [rongrong13/dsh-command-zh](https://github.com/rongrong13/dsh-command-zh) | 0 | 2026-11-30 | 2026-12-01 | DSH 插件：把已安装插件的斜杠命令说明翻成中文并写回插件文件（Translation of DSH slash-command descriptions into Chinese, written back in place） |
| 281 | [Rui-Huang-dotcom/dsh-qihuang-workspace](https://github.com/Rui-Huang-dotcom/dsh-qihuang-workspace) | 0 | 2026-11-28 | 2026-12-01 | 基于 DeepSeek Harness 的中医经典 AI 研习工作台，支持《伤寒论》背诵、间隔复习、默写练习与 AI 伴学。 |
| 282 | [RusiLv/dsh-postman-desktop-test](https://github.com/RusiLv/dsh-postman-desktop-test) | 0 | 2026-11-30 | 2026-12-01 | DSH 插件：/postman-test 四通道接口回归（HTTP / Postman 桌面端 CDP GUI+截图 / newman / Collection Runner），内置 skill postman-desktop-cdp-test-suite |
| 283 | [sable-chen/dsh-deepseek-pro](https://github.com/sable-chen/dsh-deepseek-pro) | 0 | 2026-12-01 | 2026-12-01 | DSH 插件：侧边栏内嵌 chat.deepseek.com，历史对话增量同步成 DSH 会话（保留思考过程与图片），含会话管理工具条 |
| 284 | [sadaseww/dsh-lite-kanban](https://github.com/sadaseww/dsh-lite-kanban) | 0 | 2026-11-30 | 2026-12-01 | 需求任务看板：DSH Web GUI 的轻量「需求→会话→任务卡」看板插件 |
| 285 | [sainandan2005/dsh-chat-delete](https://github.com/sainandan2005/dsh-chat-delete) | 0 | 2026-11-30 | 2026-12-01 | Permanent chat deletion for DeepSeek Harness — a profile bundle that removes a session's log, projection checkpoint and workspace bookkeeping, documented as a case study. |
| 286 | [say007go/dsh-palette](https://github.com/say007go/dsh-palette) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 的轻量配色插件。没有花哨的主题特效，只提供多种多样的界面配色：105 款主题（57 款深色 + 48 款浅色），按经典、高饱和、柔和、复古与暖色分组；在设置页一行切换，自动跟随深色/浅色外观。配色持续更新中。 |
| 287 | [SeekDeepest/dsh-DLNA-Miracast-TV](https://github.com/SeekDeepest/dsh-DLNA-Miracast-TV) | 0 | 2026-12-01 | 2026-12-01 | To cast your PC to TV |
| 288 | [sevstrings/dsh-session-done](https://github.com/sevstrings/dsh-session-done) | 0 | 2026-11-30 | 2026-12-01 | DSH plugin — announce finished sessions with an in-page toast, a soft chime, and a system notification. |
| 289 | [SherlockGougou/dsh-harmony](https://github.com/SherlockGougou/dsh-harmony) | 0 | 2026-11-30 | 2026-12-01 | HarmonyOS development tools for DeepSeek Harness (DSH): HDC devices, screenshots, UI automation, hvigor builds, ArkTS checks, offline docs. |
| 290 | [shu-224224/dsh-outbound](https://github.com/shu-224224/dsh-outbound) | 0 | 2026-11-20 | 2026-12-01 | Dsh outbound proxy plugin, model request direct connection, web scraping follows proxy, supports real-time detection of Dsh proxy status.Dsh出站代理插件，模型请求直连，网页抓取跟随代理，支持实时检测Dsh代理情况。 |
| 291 | [Skirja/dsh-exa-web-search](https://github.com/Skirja/dsh-exa-web-search) | 0 | 2026-11-30 | 2026-12-01 | Exa as a web search and web fetch provider for DeepSeek Harness: adds Exa to both provider menus, a settings card for the API key, and a keyless MCP fallback. |
| 292 | [skyskyskyl/dsh-question-shield](https://github.com/skyskyskyl/dsh-question-shield) | 0 | 2026-11-30 | 2026-12-01 | Lightweight DeepSeek Harness plugin that shields exploratory questions from premature code edits and blocks unsolicited file creation. |
| 293 | [Smazinge/dsh-baidu-backup](https://github.com/Smazinge/dsh-baidu-backup) | 0 | 2026-12-01 | 2026-12-01 | DSH plugin: incremental, scheduled backup of DSH_HOME and a workspace folder to your own Baidu Netdisk account. Bring your own AppKey. |
| 294 | [SMSMy/dsh-sidebar-tint](https://github.com/SMSMy/dsh-sidebar-tint) | 0 | 2026-11-30 | 2026-12-01 | DSH sidebar tint: distinct workspace rows, per-folder session badge, one left edge per session state, hairline nesting guide. |
| 295 | [soapwong/dsh-douyin-agent](https://github.com/soapwong/dsh-douyin-agent) | 0 | 2026-12-01 | 2026-12-01 | DeepSeek Harness native Douyin plugin (dsh-plugin-douyin): controlled watching, storyboard zoom, video audio ASR, persona &amp; shared memory, guarded public comments, allowlisted friend chat/share, structured notes, daily digest, and draft studio |
| 296 | [sorbte/dsh-session-archive-delete](https://github.com/sorbte/dsh-session-archive-delete) | 0 | 2026-11-30 | 2026-12-01 | Delete archived DeepSeek Harness sessions from the session menu, with a recoverable trash folder and no restart. |
| 297 | [starao520/dsh-plugin-add-one-merge](https://github.com/starao520/dsh-plugin-add-one-merge) | 0 | 2026-11-29 | 2026-12-01 | 一个dsh的小游戏 |
| 298 | [sz-p/dsh-session-groups](https://github.com/sz-p/dsh-session-groups) | 0 | 2026-11-30 | 2026-12-01 | Session groups under every workspace in the Harness sidebar, with fixed Ungrouped and Archived buckets. |
| 299 | [tefolium/dsh-music-composer](https://github.com/tefolium/dsh-music-composer) | 0 | 2026-11-30 | 2026-12-01 | 音乐生成插件：需求→乐谱→MIDI→WAV→FLAC/MP3/OGG，含分音色五线谱与可选音源 |
| 300 | [THP-666/dsh-fitness-lab](https://github.com/THP-666/dsh-fitness-lab) | 0 | 2026-11-29 | 2026-12-01 | 健身增肌减脂爱好者的DSH工作台 |
| 301 | [tiandashu/dsh-computer-optimizer](https://github.com/tiandashu/dsh-computer-optimizer) | 0 | 2026-11-30 | 2026-12-01 | Windows 电脑优化大师 for DeepSeek Harness — cleanup, startup, health check, process/network, benchmark, BIOS and AI star-map optimizer. |
| 302 | [tiiime/dsh-t3code-sidebar-plugin](https://github.com/tiiime/dsh-t3code-sidebar-plugin) | 0 | 2026-11-29 | 2026-12-01 | T3 Code-style sidebar for DeepSeek Harness, with one-click switch back to the original sidebar. |
| 303 | [TindalosKorone/dsh-retirement-clock](https://github.com/TindalosKorone/dsh-retirement-clock) | 0 | 2026-11-30 | 2026-12-01 | DSH 退休倒计时、养老金与房贷估算插件 |
| 304 | [ToBeMyOwnHero/dsh-plugin-offline](https://github.com/ToBeMyOwnHero/dsh-plugin-offline) | 0 | 2026-11-30 | 2026-12-01 | Package all installed plugins in the current DSH (excluding DSH's built-in bundles) together with their dependencies into **a single offline package**, which can be installed with one click on another DSH — no npm required, no internet access needed. |
| 305 | [TomContral/dsh-plugin-crypto-ticker](https://github.com/TomContral/dsh-plugin-crypto-ticker) | 0 | 2026-11-30 | 2026-12-01 | Real-time crypto ticker for DeepSeek Harness — right-sidebar live prices with carousel float windows (Binance WebSocket + OKX/CoinGecko fallback). |
| 306 | [total-quality/dsh-total-quality-o1](https://github.com/total-quality/dsh-total-quality-o1) | 0 | 2026-11-17 | 2026-12-01 | 全质开源质量平台：DeepSeek Harness 插件，本地 SQLite 质量问题与 8D 项目管理、SPC 统计、体系文件和 Word/Excel 导出。 |
| 307 | [tsinling0203/dsh-supervisor-mode](https://github.com/tsinling0203/dsh-supervisor-mode) | 0 | 2026-11-30 | 2026-12-01 | DSH supervisor preset: the main session only dispatches, supervises and verifies. Real work runs in isolated worker processes (dsh / codex / opencode / claude) gated by re-runnable commands. |
| 308 | [tubo233/dsh-collab](https://github.com/tubo233/dsh-collab) | 0 | 2026-11-29 | 2026-12-01 | DSH-native multi-agent &amp; hybrid model collaboration workbench: plan-as-contract DAG, Git worktree CAS verification, and live UI v2 flow. |
| 309 | [U-first/dsh-magpie-tunnel](https://github.com/U-first/dsh-magpie-tunnel) | 0 | 2026-11-30 | 2026-12-01 | DSH 插件：通过 Cloudflare Tunnel 将本地 Magpie / OpenAI 兼容模型接口安全转发至跨网任意设备（支持 Cherry Studio、ChatBox、Cursor、LobeChat、Open WebUI、移动端 dsh-go 等） \| Expose local Magpie / OpenAI-compatible gateways over HTTPS via Cloudflare Tunnel to any device across networks. |
| 310 | [vanich-git/ModelSubagent](https://github.com/vanich-git/ModelSubagent) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness plugin: choose the model and reasoning effort for worker subagents independently from the parent model. |
| 311 | [vbcssc/dsh-skill-policy](https://github.com/vbcssc/dsh-skill-policy) | 0 | 2026-12-01 | 2026-12-01 | DSH 插件：按工作区隐藏指定技能（配置写在项目根的 .dsh/skill-policy/config.yml），并可选择在上下文压缩之后重新加载已加载过的技能。右侧栏面板可编辑名单与开关，以 link 形式装进桌面版。 |
| 312 | [vianvio/dsh-plugin-pro-tester](https://github.com/vianvio/dsh-plugin-pro-tester) | 0 | 2026-10-02 | 2026-12-01 | DSH 测试专家插件｜14方向并行探针、实跑证据分级、可执行用例、逐条修复监督与覆盖率治理 · Evidence-first SDET &amp; test-suite governance plugin for DeepSeek Harness |
| 313 | [ViCrack/dsh-nul-guard](https://github.com/ViCrack/dsh-nul-guard) | 0 | 2026-12-01 | 2026-12-01 | Windows NUL file guard for DeepSeek Harness: catch risky shell output, then check cwd/nul once after workspace idle. No directory scans or polling. Windows 专用：拦截 nul 错误写法，AI 忙时不扫，空闲后单次清理。 |
| 314 | [ViCrack/dsh-toolview-kit](https://github.com/ViCrack/dsh-toolview-kit) | 0 | 2026-11-30 | 2026-12-01 | Readable tool cards for DeepSeek Harness (DSH): shell commands, file diffs, and JumpServer MCP output instead of raw JSON |
| 315 | [Vikrant-Aleph/dsh-antigravity-gateway](https://github.com/Vikrant-Aleph/dsh-antigravity-gateway) | 0 | 2026-11-21 | 2026-12-01 | 把 Google Antigravity 账号可用的模型接入 DeepSeek Harness，自带 OAuth 登录、按账号实时的模型目录、多账号配额面板与设置页。\|  Brings the Google Antigravity models available to your account into DeepSeek Harness, with built-in OAuth sign-in, a live per-account model list, multi-account quota meters and a settings page. |
| 316 | [Vildaevc/dsh-peak-hours-check](https://github.com/Vildaevc/dsh-peak-hours-check) | 0 | 2026-11-30 | 2026-12-01 | Peak / off-peak API pricing indicator for DeepSeek Harness — session-header pill and pricing card |
| 317 | [Violet-Amethyst/meeting-crew](https://github.com/Violet-Amethyst/meeting-crew) | 0 | 2026-11-04 | 2026-12-01 | Meeting Crew is an AI meeting assistant for DeepSeek Harness with live transcription, reply suggestions, and summaries. |
| 318 | [wangneo276-lgtm/rewords-ai-mcp](https://github.com/wangneo276-lgtm/rewords-ai-mcp) | 0 | 2026-11-30 | 2026-12-01 | Official ReWords AI Remote MCP Server, Agent Skills &amp; DeepSeek Harness / ZCode / Claude Code / Cursor plugin to edit, translate, remove, and extract text inside images. |
| 319 | [weiplwei/dsh-amd-quota](https://github.com/weiplwei/dsh-amd-quota) | 0 | 2026-11-30 | 2026-12-01 | DSH plugin: one-click AMD API quota in the composer — China Radeon Cloud daily budget (free, live) and international Token Lab balance (cached, refreshed by a max_tokens=1 probe) |
| 320 | [weiplwei/task-complete-notifier](https://github.com/weiplwei/task-complete-notifier) | 0 | 2026-11-30 | 2026-12-01 | System notifications &amp; voice announcements when a DeepSeek Harness turn completes or awaits user input. 任务完成/等待交互时桌面与浏览器通知+大肥鱼语音播报 |
| 321 | [wenwenxiong/dsh-approval-grants](https://github.com/wenwenxiong/dsh-approval-grants) | 0 | 2026-11-30 | 2026-12-01 | Adds task-scoped and project-scoped answers to the DeepSeek Harness tool-approval prompt. |
| 322 | [whalezhao/dsh-plugin-agent-memory](https://github.com/whalezhao/dsh-plugin-agent-memory) | 0 | 2026-11-30 | 2026-12-01 | DSH plugin: pick a team agent from a self-hosted Tencent agent-memory Hub as an expert; its long-term memories are recalled into each turn. |
| 323 | [winston-hoo/dsh-memory-starmap](https://github.com/winston-hoo/dsh-memory-starmap) | 0 | 2026-11-30 | 2026-12-01 | 本地记忆星图：把 DSH 会话与零散知识沉淀成可交互星图（关系看结构 / 银河看时间），判密级、贴标签、算时效、只整理不删除。 |
| 324 | [wjkkk-ai/dsh-explain-first](https://github.com/wjkkk-ai/dsh-explain-first) | 0 | 2026-11-29 | 2026-12-01 | DSH 插件：让 agent 在调用工具前先用正文说清要做什么（输出结构契约 + 正文率测量） |
| 325 | [wkylnj/dsh-channel-health](https://github.com/wkylnj/dsh-channel-health) | 0 | 2026-11-30 | 2026-12-01 | DSH 原生渠道测活：批量检测存活、首响应、速度、模型指纹与鹈鹕 SVG 动画，支持定期检测。 |
| 326 | [wodaimnd/dsh-env-redeploy](https://github.com/wodaimnd/dsh-env-redeploy) | 0 | 2026-11-30 | 2026-12-01 | Rebuild a DSH (DeepSeek Harness) NEXT plugin environment on a new machine: bundle inventory, install commands, host paths, verification and troubleshooting. |
| 327 | [wousp112/dsh-writing-style](https://github.com/wousp112/dsh-writing-style) | 0 | 2026-11-30 | 2026-12-01 | 语言风格卡：让 DeepSeek Harness 从你亲手写过的文字和每一次改稿里学你的写法。Style Card for DSH: learns how you write from your own texts and edits. |
| 328 | [WowaBBS/dsh-peak-tariff](https://github.com/WowaBBS/dsh-peak-tariff) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness plugin: peak/off-peak price badge in the composer — countdown, live pricing from the DeepSeek page, custom providers, currencies and session cost. |
| 329 | [wudi76/dsh-info-hub](https://github.com/wudi76/dsh-info-hub) | 0 | 2026-11-30 | 2026-12-01 | 资讯汇，在 DeepSeek Harness 中收集和推荐你关注的内容 |
| 330 | [wujiawei906/dsh-memory-bank](https://github.com/wujiawei906/dsh-memory-bank) | 0 | 2026-12-01 | 2026-12-01 | DeepSeek Harness bundle: ships the memory-bank skill at runtime and adds memory_bank_init / memory_bank_status / memory_bank_restore tools for budgeted project-context Markdown files. |
| 331 | [WWZDGqs/dsh-plugin-export](https://github.com/WWZDGqs/dsh-plugin-export) | 0 | 2026-11-29 | 2026-12-01 | Export installed DSH plugins as portable .tgz archives. |
| 332 | [wzvx/dsh-deepwiki](https://github.com/wzvx/dsh-deepwiki) | 0 | 2026-11-30 | 2026-12-01 | DeepWiki repo documentation for DSH agents via MCP: fetch to on-disk cache, page reads, keyword search, Chinese brief skill, and a web panel for cached-repo management |
| 333 | [x6a2/product-shot](https://github.com/x6a2/product-shot) | 0 | 2026-11-21 | 2026-12-01 | DSH 插件：白底产品图一键生成多场景、多角度的商品图，产品文字按原样像素级合成；生图走 Agnes，自备 key。 |
| 334 | [xiao2005-cloud/product-spec-audit](https://github.com/xiao2005-cloud/product-spec-audit) | 0 | 2026-11-30 | 2026-12-01 | Product-spec skills for DSH: turn a one-line idea into a reviewable spec, then audit it for consistency before review. Six skills, eight zero-dependency checkers, zh/en. |
| 335 | [xiaoen-07/dsh-clipsnip](https://github.com/xiaoen-07/dsh-clipsnip) | 0 | 2026-11-30 | 2026-12-01 | ClipSnip-backed region capture for DeepSeek Harness: global Ctrl+Alt+A hotkey, native selection overlay, clipboard output, composer button, shortcut panel, and a model-facing screenshot tool. |
| 336 | [xiaohan2004/dsh-image-format-guard](https://github.com/xiaohan2004/dsh-image-format-guard) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 图片格式防护插件。为指定连接和模型的流式请求转换图片格式，并用文字提示替代无法处理的图片。 |
| 337 | [xiaohan2004/dsh-quick-chat](https://github.com/xiaohan2004/dsh-quick-chat) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 临时对话插件。支持模型选择和流式回答，对话仅保存在当前页面的内存中。 |
| 338 | [XiaoleC05/dsh-assist-suite](https://github.com/XiaoleC05/dsh-assist-suite) | 0 | 2026-11-26 | 2026-12-01 | DeepSeek Harness 对话助手：长期记忆、输入增强与 15 种表达风格，一个插件一个安装项。 |
| 339 | [xiatiandeyu2-droid/office-review](https://github.com/xiatiandeyu2-droid/office-review) | 0 | 2026-11-29 | 2026-12-01 | Word/Excel 文档校验与修正：逐格查出问题、只改写法不补内容的自动修正、多版本三方合并、可安全外发的脱敏清单。Cell-level validation &amp; format-only fixes for Word/Excel, with three-way merge and privacy-safe reports. Pure Python, 39 tests, fully offline. |
| 340 | [xlcongi/fee-attribution-mcp](https://github.com/xlcongi/fee-attribution-mcp) | 0 | 2026-11-30 | 2026-12-01 | A股交易费用归因 MCP 插件：逐笔拆解佣金、印花税、过户费，并按券商交割单对账。DSH 插件，费率可配置。 |
| 341 | [xuduanfeng/dsh-go-cost-banner](https://github.com/xuduanfeng/dsh-go-cost-banner) | 0 | 2026-11-30 | 2026-12-01 | 缓存失效费用提示：dsh-Go 输入框上方的两行卡片（上下文规模 / 闲置时长 / 若缓存失效的预估花费） |
| 342 | [XuTeng-Stone/SciTrans-DSH](https://github.com/XuTeng-Stone/SciTrans-DSH) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness plugin for paper translation, close reading, mind maps and AI Q&amp;A |
| 343 | [xxjj2024/dsh-plugin-roxy-boot](https://github.com/xxjj2024/dsh-plugin-roxy-boot) | 0 | 2026-11-30 | 2026-12-01 | 洛琪希多主题 1080p60 开机动画与半透明循环背景插件 · Roxy Migurdia multi-theme boot animation &amp; translucent background plugin for DeepSeek Harness (DSH) |
| 344 | [yacuo/newhot-plugin](https://github.com/yacuo/newhot-plugin) | 0 | 2026-11-30 | 2026-12-01 | NewHot 按发布时间整理大模型、AI 编程、AI 办公、AI 创作与故障排查领域的官方动态。 |
| 345 | [yangdw2024/hpc-quantchem-workflow](https://github.com/yangdw2024/hpc-quantchem-workflow) | 0 | 2026-11-28 | 2026-12-01 | Zero-hardcoding AI Agent skill &amp; CLI toolkit for SSH HPC clusters (SGE/Slurm/PBS), Gaussian 16, Multiwfn, and Marcus charge-transfer kinetics. |
| 346 | [yangdw2024/hpc-web-copilot](https://github.com/yangdw2024/hpc-web-copilot) | 0 | 2026-11-28 | 2026-12-01 | Zero-hardcoding AI Agent copilot for university Web HPC portals (KKVIEW/AC Console/Open OnDemand/Slurm) via CDP + xterm.js kernel bridging |
| 347 | [yangdw2024/local-browser-mcp](https://github.com/yangdw2024/local-browser-mcp) | 0 | 2026-11-27 | 2026-12-01 | Universal MCP server &amp; DSH bundle connecting AI agents (DSH, Codex, Antigravity, Doubao/Trae, Claude, Cursor) to your real local Chrome/Edge/Brave browser via CDP — bypassing Cloudflare 403 &amp; preserving institutional login |
| 348 | [yangdw2024/wbot-lab](https://github.com/yangdw2024/wbot-lab) | 0 | 2026-11-20 | 2026-12-01 | Local-first Windows WeChat group analytics, calendar reports and MCP |
| 349 | [yanggaihao5-sys/dsh-supervision-mode](https://github.com/yanggaihao5-sys/dsh-supervision-mode) | 0 | 2026-11-30 | 2026-12-01 | Supervision mode for DeepSeek Harness: standard preset + S1-S11 cost/evidence rules + a non-blocking read-only supervisor subagent returning &lt;=120-char verdicts. Pure-YAML preset bundle. |
| 350 | [YaoZhang0224/dsh-slash-menu](https://github.com/YaoZhang0224/dsh-slash-menu) | 0 | 2026-12-01 | 2026-12-01 | A slash-command menu for DeepSeek Harness: a / button in the composer toolbar, left of the model selector, listing all eight official DSH slash commands with second-level sub-option panels and a live skill catalogue. |
| 351 | [yekai1024/dsh-open-in-zed](https://github.com/yekai1024/dsh-open-in-zed) | 0 | 2026-11-29 | 2026-12-01 | DSH Plugin, Add "Open in Zed" operation |
| 352 | [Yestardays/dsh-plugin-chat-rewind](https://github.com/Yestardays/dsh-plugin-chat-rewind) | 0 | 2026-11-30 | 2026-12-01 | Edit and resend your latest message in the same DeepSeek Harness chat, including supported subagent history. |
| 353 | [yexuanzi/dsh-anthropic-skills](https://github.com/yexuanzi/dsh-anthropic-skills) | 0 | 2026-12-01 | 2026-12-01 | DeepSeek Harness 插件：安装、预览、开关、更新并检测 Agent Skills 冲突。Install, preview, toggle, update and conflict-check Agent Skills from a GitHub source. |
| 354 | [yexuanzi/dsh-commandcode-provider](https://github.com/yexuanzi/dsh-commandcode-provider) | 0 | 2026-11-30 | 2026-12-01 | 把 Command Code 网关（api.commandcode.ai）按协议接入 DeepSeek Harness：模型目录拆成 Anthropic Messages / OpenAI Responses / Chat Completions 三条提供商路由，并在左侧边栏底部提供密钥与路由开关面板。 |
| 355 | [yidasanqian/dsh-code-simplifier](https://github.com/yidasanqian/dsh-code-simplifier) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness bundle that registers the code-simplifier skill: simplify recently changed code without changing behavior. |
| 356 | [YIFU-001/dsh-memory-complete](https://github.com/YIFU-001/dsh-memory-complete) | 0 | 2026-11-30 | 2026-12-01 | A complete, self-contained memory plugin for DSH: cards, indexes, retrieval, and the maintenance pass that keeps them honest. |
| 357 | [yimengsuper2432/dsh-anime-denoise](https://github.com/yimengsuper2432/dsh-anime-denoise) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness 插件：ESRGAN/CUGAN 缩 60% + L0 平滑，去掉 GPT 二次元图的鱼鳞纹，输出与原图同尺寸。 |
| 358 | [yolopunk/agent-turn-guard](https://github.com/yolopunk/agent-turn-guard) | 0 | 2026-11-30 | 2026-12-01 | Cross-agent conversation turn limits, checkpoints, and handoff guard for Codex, DeepSeek Harness, and other agent runtimes. |
| 359 | [yujh129/dsh-pre-work](https://github.com/yujh129/dsh-pre-work) | 0 | 2026-11-30 | 2026-12-01 | 一个dsh插件--在dsh开工前选择性的自动进行润色 |
| 360 | [Yuzhanbo-98/dsh-costbench](https://github.com/Yuzhanbo-98/dsh-costbench) | 0 | 2026-11-30 | 2026-12-01 | Measure which DeepSeek Harness token-saving plugins and settings actually save money without breaking tasks. |
| 361 | [yyds-dudu/dsh-novel-reader](https://github.com/yyds-dudu/dsh-novel-reader) | 0 | 2026-11-30 | 2026-12-01 | DSH小说阅读器，摸鱼神器 |
| 362 | [Z-Mackintosh/sufe-auth](https://github.com/Z-Mackintosh/sufe-auth) | 0 | 2026-11-30 | 2026-12-01 | Live Web QR-login card for sufe-portal-cli in DeepSeek Harness |
| 363 | [zhaochunqi/dsh-web-panel](https://github.com/zhaochunqi/dsh-web-panel) | 0 | 2026-11-30 | 2026-12-01 | A multi-entry, runtime-configurable web page panel for DeepSeek Harness. |
| 364 | [zljsikunf-cpu/dsh-voice-core](https://github.com/zljsikunf-cpu/dsh-voice-core) | 0 | 2026-11-30 | 2026-12-01 | 这是一个可克隆任何角色的语音插件，可用于dsh的会话结束回你文字念成语音，包括桌宠，qq接入 |
| 365 | [zlk555/abies-tmjx](https://github.com/zlk555/abies-tmjx) | 0 | 2026-11-03 | 2026-12-01 | DSH plugin and selectable mode: give it a question sheet, and it solves the questions, then writes a Word document with the answer table, per-question explanations, knowledge points, and common mistakes. The output file is named &lt;original-name&gt;解析.docx |
| 366 | [zmq6931/dsh-content-search-ad](https://github.com/zmq6931/dsh-content-search-ad) | 0 | 2026-11-30 | 2026-12-01 | DeepSeek Harness (DSH) plugin: full-text search over every conversation's prose from a right sidebar tab, with a jump-to-match detail view. |
| 367 | [Zolobaby/dsh-model-grid](https://github.com/Zolobaby/dsh-model-grid) | 0 | 2026-11-30 | 2026-12-01 | Compact model picker for DSH: adaptive grid, role tags, visual routes and optional quota integration. |
| 368 | [zuosus/dsh-yazi](https://github.com/zuosus/dsh-yazi) | 0 | 2026-11-27 | 2026-12-01 | Yazi in Deepseek-Harness |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- Asern-l/dsh-plugin-test-controller-public
- best0127/dsh-theme-liquid-glass
- BrethofAI/brethof-brain-client
- Charlieeeo/dsh-next-reply-chips
- chenyifawan-cell/dsh-litellm-extra-headers
- duahciM/dsh-lessons
- FuRongJun-1999/dsh-memory
- KuAgLan/dsh-session-delete
- leonlowery507-png/dsh-obsidian-prism
- lsit27/dsh-mobile-route-priority
- luciomerlo/dsh-deepaicode-auto
- nexu-io/opengame
- Seduce0068/dsh-gitbash-win
- TetraSsky/dsh-hold
- TetraSsky/dsh-offpeak
- whyself/Amadeus-next
- wooden-tan/dsh-team-autopilot
- yanglongyun/ramify-dsh
- yangzhuocode-cloud/dsh-roleplay
- Zhangw1998/dsh-usage-dashboard
