# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-02**
- 快照日期 / Snapshot date: **2026-12-02 (UTC)**
- 待审核 / Pending: **343**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **52**
- Star 异常增长 / Star-growth alerts: **12** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-01** / vs previous snapshot **2026-12-01**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **12**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [wm-1688/dsh-workbench](https://github.com/wm-1688/dsh-workbench) | 待审 / pending | 229 | — | 33 | 19d | 待审高星 | 核准即榜 #140 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 92672 | +1077 | 2636 | 68d | 日增百星 | 日增 +1077★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 10806 | +999 | 1178 | 1107d | 日增百星 | 日增 +999★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 18270 | +349 | 1815 | 204d | 日增百星 | 日增 +349★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 76893 | +150 | 2782 | 434d | 日增百星 | 日增 +150★；已不进榜单 |
| ⚠️ [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | 已核准 / approved | 31485 | +145 | 3320 | 226d | 日增百星 | 日增 +145★；已不进榜单 |
| ⚠️ [helloHub1212/dsh-windows-mcp](https://github.com/helloHub1212/dsh-windows-mcp) | 已核准 / approved | 3165 | +142 | 20 | 51d | 日增百星 | 日增 +142★；★/fork 158.3；已不进榜单 |
| ⚠️ [Fei-Craft/DS-Bot](https://github.com/Fei-Craft/DS-Bot) | 已核准 / approved | 9633 | +139 | 969 | 55d | 日增百星 | 日增 +139★ |
| ⚠️ [alchaincyf/nuwa-skill](https://github.com/alchaincyf/nuwa-skill) | 已核准 / approved | 39562 | +136 | 5017 | 240d | 日增百星 | 日增 +136★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 8611 | +114 | 131 | 107d | 日增百星 | 日增 +114★ |
| ⚠️ [dsh-market/dsh-market](https://github.com/dsh-market/dsh-market) | 已核准 / approved | 14003 | +108 | 545 | 109d | 日增百星 | 日增 +108★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 19162 | -1676 | 695 | 110d | 单日大幅掉星 | 单日 -1676★，疑似批量清号回收（此前或为刷星）；已不进榜单 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `a574676848/dsh-compaction-sticky-window` → `axoncraft/dsh-compaction-sticky-window` — owner changed — transfer needs review
- `jh76111/dsh-session-fork` → `jh-skd/dsh-session-fork` — owner changed — transfer needs review
- `kam74515-boop/dsh-everything-oauth` → `HeyKarlD/dsh-everything-oauth` — owner changed — transfer needs review
- `kam74515-boop/dsh-show-me-how-much` → `HeyKarlD/dsh-show-me-how-much` — owner changed — transfer needs review
- `preference-cmd/dsh-antigravity` → `Pref2rence/dsh-antigravity` — owner changed — transfer needs review
- `preference-cmd/dsh-mermaid` → `Pref2rence/dsh-mermaid` — owner changed — transfer needs review
- `terrywangcode/dsh-mermaid-web` → `terry-code-lab/dsh-mermaid-web` — owner changed — transfer needs review
- `wsnmm3/dsh-session-keeper` → `WYGHS6/dsh-session-keeper` — owner changed — transfer needs review
- `edsml-jz2321/QuoteMem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `Faustinchain/dsh-jarvis-boot` — identity change: repository id 1456518554 → 1478962904 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [wm-1688/dsh-workbench](https://github.com/wm-1688/dsh-workbench) ⚠️ | 229 | 2026-11-12 | 2026-12-02 | 公众号创作工作台 · DSH 插件：选题 → 写稿 → 审稿 → 排版 → 配图 全流程 |
| 2 | [renjiegod/godbot](https://github.com/renjiegod/godbot) | 71 | 2026-11-21 | 2026-12-02 | Run Claude Code, Codex, Antigravity, and DSH as one team. Delegate tasks, review results, and take over native agent sessions. |
| 3 | [Lex669/LumericalFDTD-skill](https://github.com/Lex669/LumericalFDTD-skill) | 48 | 2026-05-06 | 2026-12-02 | 实现LumericalFDTD自动化仿真的skill |
| 4 | [QuoteMem/QuoteMem](https://github.com/QuoteMem/QuoteMem) | 16 | 2026-11-19 | 2026-12-02 | Long-term memory for AI agents that keeps the exact words behind every memory. Updates keep the old version, and a forget request is carried out and stays forgotten. One local service shared by Claude Code, Codex CLI, Cursor, OpenCode, Gemini CLI, Cline, goose, OpenClaw, DSH and any MCP client. MIT. |
| 5 | [morlay/zephyr](https://github.com/morlay/zephyr) | 11 | 2026-08-17 | 2026-12-02 | wip  |
| 6 | [jh-skd/dsh-session-fork](https://github.com/jh-skd/dsh-session-fork) | 9 | 2026-08-20 | 2026-12-02 | Makes the branch the building block of AI conversation management — parallel workflows, continuous and mergeable conversation memory |
| 7 | [CodeEx222/dsh-task-card](https://github.com/CodeEx222/dsh-task-card) | 6 | 2026-12-01 | 2026-12-02 | 文本优先任务卡框架：任务数据是 git 里的 Markdown，配一个可选的 DSH 只读看板插件。 |
| 8 | [Fish-under-sea/dshpet-dshwe](https://github.com/Fish-under-sea/dshpet-dshwe) | 6 | 2026-10-30 | 2026-12-02 | DeepSeek Harness (DSH) 桌面宠物插件：基于 dsh-pet 快照的 DSHWE 联动改编版｜常规维护 |
| 9 | [JasonYZzz/ppt-master-dsh](https://github.com/JasonYZzz/ppt-master-dsh) | 4 | 2026-12-01 | 2026-12-02 | Turn a brief into an editable PowerPoint deck in DeepSeek Harness. Choose a template, review slides in chat, and resume saved drafts before export. |
| 10 | [china-cdw/dsh-soul-memory](https://github.com/china-cdw/dsh-soul-memory) | 3 | 2026-11-11 | 2026-12-02 | DSH 分层记忆插件：核心记忆 + 归档笔记 + 踩坑记录 + 编码规范 + 会话图谱 + billion-context 桥接 |
| 11 | [Gg44183/deepseek-companion-wallpaper](https://github.com/Gg44183/deepseek-companion-wallpaper) | 3 | 2026-01-19 | 2026-12-02 | Turn your desktop into an interactive DeepSeek whale companion wallpaper with WebGL animations, touch reactions, audio-reactive playback, and readable source. |
| 12 | [HeyKarlD/dsh-everything-oauth](https://github.com/HeyKarlD/dsh-everything-oauth) | 3 | 2026-08-14 | 2026-12-02 | Import local Codex / Grok / Claude / OpenCode / CC Switch logins into DeepSeek Harness |
| 13 | [jsshwqz/cua-hub](https://github.com/jsshwqz/cua-hub) | 3 | 2026-10-20 | 2026-12-02 | Rust multi-engine Computer Use Agent orchestration platform |
| 14 | [Nadims29/dsh-purge-plus](https://github.com/Nadims29/dsh-purge-plus) | 3 | 2022-02-25 | 2026-12-02 | Unlock DeepSeek Harness with this plugin: 83 host patches, 27-layer self-checks, prompt/rule/skill management, full-page sidebar settings. |
| 15 | [ChazY11/dsh-agent-hub](https://github.com/ChazY11/dsh-agent-hub) | 2 | 2026-12-01 | 2026-12-02 | Brain/hands orchestration for local CLI coding agents, inside DeepSeek Harness: one sentence in chat plans, reviews, executes in parallel worktrees, verifies and merges. |
| 16 | [eljcf/docx-lab-plugin](https://github.com/eljcf/docx-lab-plugin) | 2 | 2026-12-01 | 2026-12-02 | 原位填充 .docx 模板、WPS 兼容清洗与免 Word 导出 PDF · In-place .docx filler, WPS sanitizer &amp; Word-free PDF export. |
| 17 | [jadense-ai/dsh-science](https://github.com/jadense-ai/dsh-science) | 2 | 2026-12-01 | 2026-12-02 | Jadense Science · 攻玉科研 — A local research workspace for DeepSeek Harness with a paper library, PDF reader, traceable citations, and editable figures. |
| 18 | [mznxbcvsdc/dsh-quick-screenshot](https://github.com/mznxbcvsdc/dsh-quick-screenshot) | 2 | 2026-11-10 | 2026-12-02 | DeepSeek Harness (DSH) 桌面端截图提问：框选屏幕任意区域，图片直接落进当前会话输入框，全程内存完成不产生本地文件。 |
| 19 | [observer130/dsh-multihost](https://github.com/observer130/dsh-multihost) | 2 | 2026-10-22 | 2026-12-02 | 一个侧栏聚合本机与多台远端 dsh 的工作区；只做前端聚合，不启动也不管理远端后端。 |
| 20 | [OmegaLab2026/dsh-superagent](https://github.com/OmegaLab2026/dsh-superagent) | 2 | 2026-12-01 | 2026-12-02 | DSH 侧栏里的多智能体工作台：需求变工单、Router 决策、Worker 执行、人工审批 \| Multi-agent workbench for DeepSeek Harness (DSH) |
| 21 | [Phuket4189/dsh-plugin-pojia-pack](https://github.com/Phuket4189/dsh-plugin-pojia-pack) | 2 | 2026-12-01 | 2026-12-02 | 破甲 Agent Pack — DeepSeek Harness 插件：17 个技能 + 破甲人设 + get_time / memory_* 工具，零依赖。使用本插件的一切行为与作者无关。 |
| 22 | [silingaa/dsh-translation-coordinator-agent](https://github.com/silingaa/dsh-translation-coordinator-agent) | 2 | 2026-12-01 | 2026-12-02 | 基于 DSH（DeepSeek Harness）的多角色协同 Agent 插件。支持只读/写入双路线执行，由 Lead 自动分配任务；内置推理强度选择、顾问模型校验，以及执行失败时的降级干预。真正实现“你只管提需求，它负责干活+检查+人话汇报”。 |
| 23 | [4Nz/dsh-conch](https://github.com/4Nz/dsh-conch) | 1 | 2026-11-11 | 2026-12-02 | Connect DSH with local Claude Code, Codex, and Antigravity sessions to track progress, relay messages, and hand off tasks across agents. |
| 24 | [99kevindk/dsh-connect-tabbit](https://github.com/99kevindk/dsh-connect-tabbit) | 1 | 2026-12-01 | 2026-12-02 | 把本机已登录的 Tabbit 模型接入 DeepSeek Harness：25 个模型、工具调用、账号池、签到、Token 统计、长上下文附件、国际版。 |
| 25 | [ashuai365/dsh-plugin-boss-radar](https://github.com/ashuai365/dsh-plugin-boss-radar) | 1 | 2026-12-01 | 2026-12-02 | DSH 插件：求职雷达——用本机 Chrome 采 BOSS 直聘岗位，按业务方向归类，标出首次发现时间与招聘者活跃度；登录在面板里扫码完成，数据只存本机。 |
| 26 | [axoncraft/dsh-compaction-sticky-window](https://github.com/axoncraft/dsh-compaction-sticky-window) | 1 | 2026-10-28 | 2026-12-02 | Sticky-note plus sliding-window context handling for DeepSeek Harness: a compaction backend that carries a deterministic note in front of a verbatim recent window instead of calling a model to summarize |
| 27 | [Buggist/dsh-ui-theme-azure](https://github.com/Buggist/dsh-ui-theme-azure) | 1 | 2026-12-01 | 2026-12-02 | azure 蔚蓝主题 · DSH 客户端插件组合包：视觉分区、上下文压缩按钮、插件包拖入安装、文件拖出、图片浏览与动效修复 |
| 28 | [cc11235/dsh_qa](https://github.com/cc11235/dsh_qa) | 1 | 2026-11-27 | 2026-12-02 | DeepSeek Harness 本地 QA 缺陷追踪插件：自动捕获构建、测试与用户反馈缺陷，提供看板、日历、验证闭环、重复合并、Git 提交关联和 Agent 工具。 |
| 29 | [cc11235/dsh-plugins-updater](https://github.com/cc11235/dsh-plugins-updater) | 1 | 2026-12-01 | 2026-12-02 | DeepSeek Harness 插件更新面板：侧栏一键检查并批量更新全部已安装插件。 |
| 30 | [chenlaoer288/dsh-intent-tree](https://github.com/chenlaoer288/dsh-intent-tree) | 1 | 2026-12-02 | 2026-12-02 | Intent &amp; Compaction Audit Workflow Tree plugin for DeepSeek Harness (dsh) — screen-wide floating pop-out window, one-click fullscreen, auto mainline/side-branch tree, compaction fidelity audit &amp; Quote recall. |
| 31 | [DataLakeAI/dsh-cache-monitor](https://github.com/DataLakeAI/dsh-cache-monitor) | 1 | 2026-12-02 | 2026-12-02 | DSH plugin: cache expiry reminder with compact / new-chat actions |
| 32 | [DawnFz/dsh-antigravity-preset](https://github.com/DawnFz/dsh-antigravity-preset) | 1 | 2026-12-02 | 2026-12-02 | Google Antigravity 行为规范与工具集，支持双模型 Orchestrator、原生 Swarm 协作与 9 段式压缩。 |
| 33 | [Elgwia-dsh/dsh-download-router](https://github.com/Elgwia-dsh/dsh-download-router) | 1 | 2026-11-30 | 2026-12-02 | Gives DeepSeek Harness three download tools. The picking and retrying happen in a separate program, so they cost no AI tokens. |
| 34 | [Feiyu180/dsh-novelist](https://github.com/Feiyu180/dsh-novelist) | 1 | 2026-12-01 | 2026-12-02 | DeepSeek（DSH）插件：长篇小说工坊——立项、排卡、上下文装配、落盘、体检、导出 |
| 35 | [floatinghotpot/dsh-whale-link](https://github.com/floatinghotpot/dsh-whale-link) | 1 | 2026-11-12 | 2026-12-02 | DSH plugin that joins your machine to WhaleLink: reach your agent from any phone or browser with voice input and spoken replies, over an encrypted outbound tunnel with no public IP. WhaleLink 插件：用语音从手机或任意浏览器遥控 DSH 智能体，回复直接朗读；出站加密隧道，无需公网 IP。 |
| 36 | [GamePlayer-1001/DSH-Mobile](https://github.com/GamePlayer-1001/DSH-Mobile) | 1 | 2026-11-28 | 2026-12-02 | Independent mobile tool for DeepSeek Harness — plugin source and community toolbox tools. Not affiliated with or endorsed by DeepSeek. |
| 37 | [GOUZI-6/dsh-model-group](https://github.com/GOUZI-6/dsh-model-group) | 1 | 2026-12-01 | 2026-12-02 | DSH model-source picker plugin: group all callable models by provider source in a drawer, instant session switching |
| 38 | [houyanchao/dsh-tab-bar](https://github.com/houyanchao/dsh-tab-bar) | 1 | 2026-12-02 | 2026-12-02 | 像浏览器一样，每个会话一个标签，高效切换。A session tab bar for DeepSeek Harness. |
| 39 | [Huang12cc/dsh-status-bark](https://github.com/Huang12cc/dsh-status-bark) | 1 | 2026-12-02 | 2026-12-02 | 监测 DeepSeek Harness 运行状态（运行中/等待处理/运行结束/运行故障）并通过 Bark 推送到 iPhone：DSH 原生插件 + tkinter 桌面窗口 |
| 40 | [Iwen-source/dsh-agent-behavior-analyst](https://github.com/Iwen-source/dsh-agent-behavior-analyst) | 1 | 2026-11-30 | 2026-12-02 | A skill to diagnose AI agent session logs (DSH v4 / generic JSONL): goal drift, wasted retries, tool inefficiency, context decay, constraint loss - evidence-anchored fixes (R01-R20). |
| 41 | [jam2h/dsh-sidecar](https://github.com/jam2h/dsh-sidecar) | 1 | 2026-12-01 | 2026-12-02 | Side-chat for DeepSeek Harness — an independent side conversation grounded in a compressed catalog of the main thread. \| DSH 侧聊：用主对话的压缩目录，为侧边独立会话提供上下文。 |
| 42 | [katticot/dsh-mcp-apps](https://github.com/katticot/dsh-mcp-apps) | 1 | 2026-09-23 | 2026-12-02 | Universal Model Context Protocol (MCP) Apps (SEP-1865) Host &amp; UI Plugin for DeepSeek Harness (DSH) |
| 43 | [ksj1995/dsh-trip-planner](https://github.com/ksj1995/dsh-trip-planner) | 1 | 2026-12-01 | 2026-12-02 | Travel planner for DeepSeek Harness: configure travel parameters and traveler profiles, then apply them to a conversation to generate a detailed itinerary. |
| 44 | [Lh1314-China/dsh-form-pilot](https://github.com/Lh1314-China/dsh-form-pilot) | 1 | 2026-11-30 | 2026-12-02 | DSH 插件：扫描网页表单、按标签填数据（连接用户自己的浏览器 / 插件自管浏览器两种模式），只填不提交。Web form filling for DeepSeek Harness. |
| 45 | [Lh1314-China/dsh-key-vault-panel](https://github.com/Lh1314-China/dsh-key-vault-panel) | 1 | 2026-11-30 | 2026-12-02 | 左侧栏 API key 查看器：列出 ai-router/keys.json 里的各家 key，默认遮蔽，点开可查看、可复制。API key panel for DeepSeek Harness. |
| 46 | [Lh1314-China/dsh-shiori-driver](https://github.com/Lh1314-China/dsh-shiori-driver) | 1 | 2026-11-30 | 2026-12-02 | 汐儿的闹钟 + 包工头：读手写的 today.json，一次一件把活派给工人会话，有界摘要收卷，崩溃后靠 requestId 对账不重复派。Agent task driver for DeepSeek Harness. |
| 47 | [Lh1314-China/dsh-shiori-growth](https://github.com/Lh1314-China/dsh-shiori-growth) | 1 | 2026-11-30 | 2026-12-02 | 插件成长回路：读一个插件或仓库的结构，产出一张 13 栏模式卡（v0.2 支持 monorepo 子包识别）。Pattern card generator for DeepSeek Harness. |
| 48 | [Lh1314-China/dsh-shiori-mc](https://github.com/Lh1314-China/dsh-shiori-mc) | 1 | 2026-11-30 | 2026-12-02 | 汐儿进服：mineflayer 原生工具 + 独立游戏记忆库，萃取后只把现场指针与感触交给 cortex。Minecraft agent for DeepSeek Harness. |
| 49 | [Lh1314-China/dsh-whale-ears](https://github.com/Lh1314-China/dsh-whale-ears) | 1 | 2026-11-30 | 2026-12-02 | 常驻耳朵：打开按钮，对着麦克风说话，识别成文字直接送进当前会话。Always-on speech-to-text for DeepSeek Harness. |
| 50 | [lihangmissu/dsh-bmad-orchestrator](https://github.com/lihangmissu/dsh-bmad-orchestrator) | 1 | 2026-12-01 | 2026-12-02 | DeepSeek Harness 插件：DSH中运行BMAD v7，支持LOOP和BMAD双模式，侧栏看板查看所有项目进度。 |
| 51 | [longcheng4855-a11y/dsh-tripo-mcp](https://github.com/longcheng4855-a11y/dsh-tripo-mcp) | 1 | 2026-12-02 | 2026-12-02 | Tripo Studio 3D MCP for DeepSeek Harness: visual status dashboard and one-click OAuth re-authorization. |
| 52 | [noegenesis-lab/harness](https://github.com/noegenesis-lab/harness) | 1 | 2026-12-02 | 2026-12-02 | Autonomous persistent script-gated wakeup and context injection plugin for DeepSeek Harness |
| 53 | [nydsg/dsh-supervise-loop](https://github.com/nydsg/dsh-supervise-loop) | 1 | 2026-12-01 | 2026-12-02 | A DeepSeek Harness bundle for supervised building: one agent writes, a different agent tries the result as real users, and you get the prioritized fixes. |
| 54 | [OverDustD7/dsh-account-relay](https://github.com/OverDustD7/dsh-account-relay) | 1 | 2026-12-02 | 2026-12-02 | A DeepSeek Harness plugin for relay models with shared source concurrency, routing groups, and session priorities. |
| 55 | [pangh0928/dsh-turn-price](https://github.com/pangh0928/dsh-turn-price) | 1 | 2026-12-02 | 2026-12-02 | 在每轮对话结束后显示本轮花费与本次对话累计花费，人民币计价，支持峰谷分时与自定义模型单价 |
| 56 | [Pref2rence/dsh-antigravity](https://github.com/Pref2rence/dsh-antigravity) | 1 | 2026-11-11 | 2026-12-02 | Antigravity (agy) subagent backend for DeepSeek Harness: delegate through the agy print mode (-p), with an account and quota panel |
| 57 | [Pref2rence/dsh-mermaid](https://github.com/Pref2rence/dsh-mermaid) | 1 | 2026-10-10 | 2026-12-02 | DeepSeek Harness 的 Mermaid 图表插件 |
| 58 | [qinqinglin/dsh-multiuser-system](https://github.com/qinqinglin/dsh-multiuser-system) | 1 | 2026-12-01 | 2026-12-02 | Production-derived DSH Web plugin for multi-user authentication, private workspaces, and tenant execution |
| 59 | [qinvnb/dsh-cn-workday-schedule](https://github.com/qinvnb/dsh-cn-workday-schedule) | 1 | 2026-11-30 | 2026-12-02 | Chinese statutory workday &amp; workweek scheduler plugin for DeepSeek Harness (DSH) with State Council holidays and makeup-workday support. |
| 60 | [qinvnb/dsh-framewake](https://github.com/qinvnb/dsh-framewake) | 1 | 2026-11-28 | 2026-12-02 | DSH 启动设置：导入启动视频，设置播放时长、画面比例和 Windows 启动窗口大小。 |
| 61 | [qinvnb/dsh-theme-integration](https://github.com/qinvnb/dsh-theme-integration) | 1 | 2026-11-27 | 2026-12-02 | DSH theme &amp; UI integration plugin: brand presets, bundled fonts, hero greetings, and Claude-style model picker. |
| 62 | [Renchao-F/dsh-raw2img](https://github.com/Renchao-F/dsh-raw2img) | 1 | 2026-12-02 | 2026-12-02 | 把相机 RAW 文件转成 DeepSeek Harness（DSH）能直接理解的 PNG 预览。 |
| 63 | [seinan27/dsh-reply-suite](https://github.com/seinan27/dsh-reply-suite) | 1 | 2026-12-02 | 2026-12-02 | Reply quality suite for DeepSeek Harness: turn observation, wordlist lookup, stream loop guard \| 回复质量套件：回合观测、鱼八股手查、流重复观察 |
| 64 | [Shimizu233/DSH-Better-GUI](https://github.com/Shimizu233/DSH-Better-GUI) | 1 | 2026-11-30 | 2026-12-02 | DeepSeek Harness 本地增强合集：统一设置页、模式切换、自定义预设、首页定制、侧栏管理与工作区工具。 |
| 65 | [tekon2003/dsh-hotcold-memory](https://github.com/tekon2003/dsh-hotcold-memory) | 1 | 2026-12-01 | 2026-12-02 | 给 DeepSeek Harness 的「热/冷」分层伙伴记忆插件：全量归档 → 逐级降温 → 只注入预算内热记忆 → 只在用户给出线索时召回冷库。 |
| 66 | [Tong-yu-ha/dsh-quicklook](https://github.com/Tong-yu-ha/dsh-quicklook) | 1 | 2026-11-30 | 2026-12-02 | 按一下快捷键，把当前窗口直接递给 AI。不用截图、不用找文件、不用拖拽——窗口标题和进程名一起带上，问完接着干活。 |
| 67 | [veritaswiki/dsh-evolution](https://github.com/veritaswiki/dsh-evolution) | 1 | 2026-11-08 | 2026-12-02 | DSH 进化 (dsh-evolution) — closed-loop skill self-evolution for DeepSeek Harness: post-turn review, 4-gate safety, SHA-256 ledger rollback, Tidy review, desktop + mobile PWA. 中英文文档 / bilingual docs. |
| 68 | [void-universe/dsh-multi-pane](https://github.com/void-universe/dsh-multi-pane) | 1 | 2026-12-01 | 2026-12-02 | Multi-window grid for the DeepSeek Harness (DSH) web client: run up to four conversations side by side. |
| 69 | [WuXiaoMuer/dsh-quick-reply](https://github.com/WuXiaoMuer/dsh-quick-reply) | 1 | 2026-12-02 | 2026-12-02 | Quick reply chips above the composer for DeepSeek Harness. |
| 70 | [xiaopalu-max/dsh-local-font-studio](https://github.com/xiaopalu-max/dsh-local-font-studio) | 1 | 2026-12-02 | 2026-12-02 | Dsh自定义字体样式 |
| 71 | [yekz/dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | 1 | 2026-11-12 | 2026-12-02 | DSH Pocket: Credits and UI-style plugin for DSH. 把各路连接器的余额与积分汇总到 DSH 侧栏底部，顺手收拾几处碍眼的界面样式。 |
| 72 | [yuchenlogin/Folio-for-DeepSeek-Harness](https://github.com/yuchenlogin/Folio-for-DeepSeek-Harness) | 1 | 2026-10-08 | 2026-12-02 | Folio for DeepSeek Harness: context as an asset — living Canon, Spec-native memory, cross-project Taste vault, Rebirth fidelity, and cold archiving. |
| 73 | [123cxk312/dsh-map](https://github.com/123cxk312/dsh-map) | 0 | 2026-11-30 | 2026-12-02 | 2D map database for DSH: BASE + VAR + DYN, append-only LOG, map/nav tools and mapforge CLI |
| 74 | [16bh/dsh-autoloop-agent-gui](https://github.com/16bh/dsh-autoloop-agent-gui) | 0 | 2026-12-02 | 2026-12-02 | agent-autoloop 的 DSH 图形面板：把本机 Agent 的执行状态画成一间能点的像素办公室 |
| 75 | [16bh/dsh-workbench](https://github.com/16bh/dsh-workbench) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：把 TAPD 需求与缺陷、GitLab MR、GitHub PR 汇总到左侧栏的工作台面板 |
| 76 | [2276923860/dsh-context-limit-reminder](https://github.com/2276923860/dsh-context-limit-reminder) | 0 | 2026-12-01 | 2026-12-02 | AI制作的dsh小插件，用于提醒当前会话上下文已达阈值，及时更换会话或压缩上下文 |
| 77 | [2452779565/dsh-selection-kit](https://github.com/2452779565/dsh-selection-kit) | 0 | 2026-12-02 | 2026-12-02 | Codex-style selection annotations and persistent reading highlights for DeepSeek Harness. |
| 78 | [250470112/DSH-Lib-KB](https://github.com/250470112/DSH-Lib-KB) | 0 | 2026-12-02 | 2026-12-02 | DSH Lib KB — 口播精剪工具包 for DeepSeek Harness: breath-aligned block transcription, retake-aware cut planning, one-pass ffmpeg render. |
| 79 | [3878146812-cloud/dsh-ultimate-purge](https://github.com/3878146812-cloud/dsh-ultimate-purge) | 0 | 2026-12-02 | 2026-12-02 | DSH ultimate purge plugin: prompt-layer takedown with refusal detection and multi-stage retry |
| 80 | [550W/dsh-pwsh-guard](https://github.com/550W/dsh-pwsh-guard) | 0 | 2026-12-02 | 2026-12-02 | 为解决在DSH放权运行中触发的agent在脚本中设置$HOME，导致隐藏故障的问题而编写的插件，同时增加了对删除命令的校验、对删除目标的校验 |
| 81 | [58fly/ds-ponytail](https://github.com/58fly/ds-ponytail) | 0 | 2026-11-07 | 2026-12-02 | DSH plugin: a self-maintained lazy-mode (ponytail) plugin — mode-graded guidance ladder, fence-aware prompt filtering, six skills, settings panel |
| 82 | [5alex52/dsh-quota-strip](https://github.com/5alex52/dsh-quota-strip) | 0 | 2026-12-01 | 2026-12-02 | Subscription quota strip for the DeepSeek Harness Web UI: the used share, a progress bar and the time left in every window for Alibaba Token Plan, OpenCode Go and OpenRouter. |
| 83 | [5alex52/dsh-telegram-plus](https://github.com/5alex52/dsh-telegram-plus) | 0 | 2026-11-18 | 2026-12-02 | Telegram notifications for DeepSeek Harness that look like Telegram messages — and that you can answer without leaving the chat. |
| 84 | [5alex52/dsh-ui-runlist](https://github.com/5alex52/dsh-ui-runlist) | 0 | 2026-12-01 | 2026-12-02 | Sidebar running-Sessions list for DeepSeek Harness: the Sessions with work in flight or a pending human answer, as reference links above the sidebar foot. |
| 85 | [773872823/ToFilaPcb](https://github.com/773872823/ToFilaPcb) | 0 | 2026-12-02 | 2026-12-02 | ToFila PCB 解析技能包：一条命令把 pcb-parse Skill + MCP 连接装进 DeepSeek Harness，解析 PCB/Gerber 资料包并执行 DFM 工艺审查 |
| 86 | [A1311981684/dsh-codex-subagent](https://github.com/A1311981684/dsh-codex-subagent) | 0 | 2026-11-13 | 2026-12-02 | Codex CLI (codex-dev) as a DSH subagent with an inspectable, continuable child session |
| 87 | [A1311981684/dsh-openspec-bootstrap](https://github.com/A1311981684/dsh-openspec-bootstrap) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：为工作区初始化 OpenSpec，支持撤销、未安装提示与自动模式 |
| 88 | [abm9111/dsh-hardening-kit](https://github.com/abm9111/dsh-hardening-kit) | 0 | 2026-11-30 | 2026-12-02 | Hardening plugin and launcher for DeepSeek Harness (DSH): credential-store refusal, web_fetch approval, telemetry stripping, secret redaction, optional OS sandbox |
| 89 | [ai7eam-dev/dsh-bi-dashboard](https://github.com/ai7eam-dev/dsh-bi-dashboard) | 0 | 2026-12-02 | 2026-12-02 | Agent-driven BI dashboards for DeepSeek Harness: tell the agent what to chart, it builds the data source, the refresh schedule and the charts. |
| 90 | [aidea-labs/dsh-plot-viewer](https://github.com/aidea-labs/dsh-plot-viewer) | 0 | 2026-12-01 | 2026-12-02 | A matplotlib viewer plugin for DeepSeek Harness.  |
| 91 | [Ailirag/dsh-antigravity-acp](https://github.com/Ailirag/dsh-antigravity-acp) | 0 | 2026-12-02 | 2026-12-02 | Native Antigravity CLI (ACP) model provider for DeepSeek Harness with DSH AgentLoop MCP tool bridge |
| 92 | [Ailirag/Plugins](https://github.com/Ailirag/Plugins) | 0 | 2026-11-08 | 2026-12-02 | Plugin groups (DeepSeek Harness and others) |
| 93 | [Aily-DSH/dsh-autostart](https://github.com/Aily-DSH/dsh-autostart) | 0 | 2026-11-22 | 2026-12-02 | DSH 开机自启动开关：在设置里一键启用/关闭，可设置登录后延迟秒数 |
| 94 | [Aizgeme/dsh-market-ru](https://github.com/Aizgeme/dsh-market-ru) | 0 | 2026-12-02 | 2026-12-02 | Russian descriptions for every plugin card in dsh-market (DeepSeek Harness plugin market). |
| 95 | [Altairpaca/dsh-windows-desktop](https://github.com/Altairpaca/dsh-windows-desktop) | 0 | 2026-12-02 | 2026-12-02 | Windows desktop for DeepSeek Harness: live screen stream + 29 native Windows tools (keyboard/mouse, UIA, PowerShell, registry, process, files) in one plugin. |
| 96 | [ArifKemal/dsh-palettes](https://github.com/ArifKemal/dsh-palettes) | 0 | 2026-12-02 | 2026-12-02 | Sky and texture palettes for DeepSeek Harness |
| 97 | [artempas/dsh-plugins](https://github.com/artempas/dsh-plugins) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness plugins: session cost, sound notifier, model picker metadata |
| 98 | [asjlxgx/dsh-rinko-nai](https://github.com/asjlxgx/dsh-rinko-nai) | 0 | 2026-11-25 | 2026-12-02 | DSH plugin v1.2.8 — YesNAI 出图：工作室角色卡（rinko_nai_studio）+ 网络层提速（IPv4 优先 / 长连接复用）+ 连接预热 / 询价落盘 / 耗时诊断 + 可配出图超时与可选代理通道 + 免费档付费确认码守卫 |
| 99 | [Atclid/dsh-approval-note-line](https://github.com/Atclid/dsh-approval-note-line) | 0 | 2026-12-01 | 2026-12-02 | DSH 插件：审批待回答时，在窗口底部显示一行小字说明这次权限是干什么用的。 |
| 100 | [Atclid/dsh-session-cost-bar](https://github.com/Atclid/dsh-session-cost-bar) | 0 | 2026-12-01 | 2026-12-02 | DSH 插件：在每条助手回复底部显示这一轮大概花了多少钱。 |
| 101 | [ATimoDo/dsh-taskbar-badge](https://github.com/ATimoDo/dsh-taskbar-badge) | 0 | 2026-12-02 | 2026-12-02 | DSH任务栏角标插件 |
| 102 | [aturzone/dsh-bidi](https://github.com/aturzone/dsh-bidi) | 0 | 2026-12-01 | 2026-12-02 | Per-block bidirectional text direction for DeepSeek Harness chat messages: Persian/Arabic/Hebrew RTL prose, LTR code |
| 103 | [aturzone/dsh-locale-fa](https://github.com/aturzone/dsh-locale-fa) | 0 | 2026-12-01 | 2026-12-02 | Persian (فارسی) language pack for the DeepSeek Harness web GUI |
| 104 | [axezhangjh-tech/miaochuan-dsh-plugin](https://github.com/axezhangjh-tech/miaochuan-dsh-plugin) | 0 | 2026-12-02 | 2026-12-02 | 秒穿AI 视频换装 for DeepSeek Harness — swap the outfit in a video, list garments, check points |
| 105 | [AXTUT/dsh-latex-input](https://github.com/AXTUT/dsh-latex-input) | 0 | 2026-12-02 | 2026-12-02 | DSH composer formula preview, ambiguity choices, and symbol input. |
| 106 | [AXTUT/dsh-study-tools](https://github.com/AXTUT/dsh-study-tools) | 0 | 2026-12-02 | 2026-12-02 | A study preset and interactive learning cards for DeepSeek Harness. |
| 107 | [bafanglaoge/dsh-magpie-autostart](https://github.com/bafanglaoge/dsh-magpie-autostart) | 0 | 2026-12-01 | 2026-12-02 | Start Magpie, the local LLM gateway, together with DeepSeek Harness. |
| 108 | [baihui3311/dsh-gauge](https://github.com/baihui3311/dsh-gauge) | 0 | 2026-12-02 | 2026-12-02 | DSH AI Gauge (personal edition) plugin for DeepSeek Harness — zero-dependency, local node:sqlite, offline-ready. 中文：本地AI检具管理，零外部依赖，断网可用，支持局域网多端扫码访问。 |
| 109 | [baike9527/dsh-plugin-lemo-opuscar](https://github.com/baike9527/dsh-plugin-lemo-opuscar) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness 插件：把 lemo-opuscar 的 99 种「用代码做片子」风格与逐帧渲染管线接进 DSH（11 个工具 + 内置 skill） |
| 110 | [Bao-qing/dsh-markdown-craft](https://github.com/Bao-qing/dsh-markdown-craft) | 0 | 2026-11-30 | 2026-12-02 | 为 DeepSeek Harness (DSH) 打造的零依赖、原生类 Notion 阅读/实时/源码/分屏 Markdown 笔记工坊插件 \| Native Read/Live/Source/Split Markdown studio for DSH |
| 111 | [baracamera/dsh-theme-brutal-garden](https://github.com/baracamera/dsh-theme-brutal-garden) | 0 | 2026-12-02 | 2026-12-02 | Neo-brutalist theme for DeepSeek Harness: warm stone, lime accent, sharp corners, hard offset shadows. Port of obsidian-brutalgarden (MIT). |
| 112 | [Billy-22/dsh-patch-guard](https://github.com/Billy-22/dsh-patch-guard) | 0 | 2026-12-02 | 2026-12-02 | 补丁守卫：插件市场更新会整目录覆盖 node_modules，这个守卫在插件重挂载和定时扫描时按你的清单把本地补丁补回来；版本不符时只报告、不盲贴。 |
| 113 | [Billy-22/dsh-session-doctor](https://github.com/Billy-22/dsh-session-doctor) | 0 | 2026-11-28 | 2026-12-02 | 会话医生：修复打不开的 DeepSeek Harness 会话——复用重试 id、未闭合的尾部轮次、损坏的 Zstandard 尾部。改写前先备份，改写后交给 Harness 自己的加载器验收。 |
| 114 | [bit0620/dsh-bilingual-reader](https://github.com/bit0620/dsh-bilingual-reader) | 0 | 2026-12-01 | 2026-12-02 | 面向 DeepSeek Harness 的双语阅读工作台：网页/文档 → 结构保留的双语对照，术语表与翻译缓存。 |
| 115 | [bmixdev/dsh-code-editor](https://github.com/bmixdev/dsh-code-editor) | 0 | 2026-12-01 | 2026-12-02 | Monaco code editor plugin for DeepSeek Harness: workspace file tree, AI inline completions with a provider/model chooser, in-app settings, guarded save, quote-to-chat. |
| 116 | [BOU-A/dsh-ulw-skills](https://github.com/BOU-A/dsh-ulw-skills) | 0 | 2026-12-02 | 2026-12-02 | ulw / ulwafter / ulwplan skills bundle for DeepSeek Harness |
| 117 | [BoxerAndy/dsh-skills-index](https://github.com/BoxerAndy/dsh-skills-index) | 0 | 2026-12-01 | 2026-12-02 | Skills browser for DeepSeek Harness: search installed skills beside the composer and read each SKILL.md in place. |
| 118 | [Bswy-shuchi/dsh-skills-manager](https://github.com/Bswy-shuchi/dsh-skills-manager) | 0 | 2026-12-01 | 2026-12-02 | Skills page for the DeepSeek Harness sidebar — list every discovered skill by source and toggle invocation on its own SKILL.md. |
| 119 | [chansanya/dsh-frp-manager](https://github.com/chansanya/dsh-frp-manager) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness plugin: add/remove frp tunnels without restarting frpc |
| 120 | [ChaoT1de/dsh-code-explain](https://github.com/ChaoT1de/dsh-code-explain) | 0 | 2026-12-01 | 2026-12-02 | 选中一行代码或代码里的一个词，在 DeepSeek Harness 右侧栏讲清它是什么、在做什么、为什么这么写。 |
| 121 | [ChaseRabbit/dsh-turn-tools](https://github.com/ChaseRabbit/dsh-turn-tools) | 0 | 2026-12-01 | 2026-12-02 | Per-turn tool call viewer for DeepSeek Harness Web: grouped tool calls with source badges, args, results and failures in the turn actions row |
| 122 | [ChazY11/dsh-github-auth](https://github.com/ChazY11/dsh-github-auth) | 0 | 2026-12-01 | 2026-12-02 | One-time GitHub setup for DeepSeek Harness: wires git to the gh keyring and keeps a token in the credential store, so no new session asks for a login again. |
| 123 | [ChenAnci/dsh-pet-editor](https://github.com/ChenAnci/dsh-pet-editor) | 0 | 2026-12-01 | 2026-12-02 | DSH 侧边栏桌宠素材工坊：浏览 aboutme-pets 的 1040 个动作、逐帧预览、导入成透明 WebM，绿幕视频抠像转透明。A sidebar pet-asset studio for DeepSeek Harness. |
| 124 | [chenlihao19950428/dsh-qwen-catalog-sync](https://github.com/chenlihao19950428/dsh-qwen-catalog-sync) | 0 | 2026-12-01 | 2026-12-02 | Refresh the Qwen Token Plan model catalog in DSH from /models — Web panel + host restart |
| 125 | [chillydusk/dsh-diagram-studio](https://github.com/chillydusk/dsh-diagram-studio) | 0 | 2026-11-19 | 2026-12-02 | Spec-driven diagram workbench for DSH: blueprint editing, deterministic doctor, and reviewable repair plans. |
| 126 | [ChrisGanbare/dsh-plugin-conflict-guardian](https://github.com/ChrisGanbare/dsh-plugin-conflict-guardian) | 0 | 2026-12-01 | 2026-12-02 | 面向 DeepSeek Harness 的只读插件冲突诊断与离线预检工具。MIT licensed. |
| 127 | [CJYLZS/dsh-task-inbox](https://github.com/CJYLZS/dsh-task-inbox) | 0 | 2026-12-01 | 2026-12-02 | Turn a DeepSeek Harness conversation into a file-driven worker for another agent: tasks arrive as files, the harness does the work, and only the summary goes back. |
| 128 | [cndoin/cndoin](https://github.com/cndoin/cndoin) | 0 | 2026-12-02 | 2026-12-02 | lindz — building AI agent tooling: DeepSeek Harness plugins and agent skills. |
| 129 | [cndoin/dsh-service-check](https://github.com/cndoin/dsh-service-check) | 0 | 2026-12-01 | 2026-12-02 | Check that a DeepSeek Harness plugin injects real Host Services and calls real methods — against a catalog captured from a running Harness. Also scaffolds a compliant bundle. |
| 130 | [cndoin/dsh-token-insight](https://github.com/cndoin/dsh-token-insight) | 0 | 2026-10-17 | 2026-12-02 | Token usage panel for DeepSeek Harness (DSH): today by time of day, last 7/30 days, per model. Billing matches the official dsh-token-meter projection. |
| 131 | [culturedupright/litradar](https://github.com/culturedupright/litradar) | 0 | 2026-11-29 | 2026-12-02 | 题眼 LitRadar：从一句研究方向到证据简报与正式开题报告 Word 的 DeepSeek Harness 插件（自带 Windows 引擎） |
| 132 | [cutesillycat122-collab/dsh-marginalia-reader](https://github.com/cutesillycat122-collab/dsh-marginalia-reader) | 0 | 2026-12-01 | 2026-12-02 | 把 Marginalia 论文阅读器嵌进 DeepSeek Harness：自带后端与 5 篇经典论文的启动/停止按钮、阅读器面板与目录入口 |
| 133 | [CY-W-2000/dsh-phonebox](https://github.com/CY-W-2000/dsh-phonebox) | 0 | 2026-12-02 | 2026-12-02 | A read-only DeepSeek Harness dashboard for PhoneBox: balance, today's spend and token usage, live session status - as a tablet page, small widget and native cards. |
| 134 | [CyberYui/dsh-workspace-isolate](https://github.com/CyberYui/dsh-workspace-isolate) | 0 | 2026-11-12 | 2026-12-02 | Per-workspace plugin and skill inventory for DeepSeek Harness, with optional per-workspace plugin gating. |
| 135 | [DanMo661/DSH-Workflows](https://github.com/DanMo661/DSH-Workflows) | 0 | 2026-12-01 | 2026-12-02 | Saved workflows for DeepSeek Harness (DSH): store orchestration scripts as files, rerun them with arguments, manage them from one page. |
| 136 | [data-x-api/dsh-dataxapi](https://github.com/data-x-api/dsh-dataxapi) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness plugin: DataXAPI's remote MCP server and a skill for public data from Douyin, Xiaohongshu, WeChat Official Accounts, Weibo, Bilibili, Zhihu, TikTok, YouTube and more. |
| 137 | [ddyfight/dsh-plugin-geo-audit](https://github.com/ddyfight/dsh-plugin-geo-audit) | 0 | 2026-12-01 | 2026-12-02 | 5-pillar GEO (Generative Engine Optimization) website auditor for DeepSeek Harness — strict A-F scoring, zero-drift Keep-Alive P50 engine, 11 AI/search crawlers, RAG chunk simulator, Fix-Pack generator, powered by your DSH LLM. |
| 138 | [dingchenhui0618-arch/dsh-exit-proof](https://github.com/dingchenhui0618-arch/dsh-exit-proof) | 0 | 2026-12-01 | 2026-12-02 | Reproducible machine-local exit proof for DeepSeek Harness: domestic sites, egress IP, DNS provenance, configured proxy port. Explicitly not phone-side split proof. |
| 139 | [dingchenhui0618-arch/dsh-lecture-dual](https://github.com/dingchenhui0618-arch/dsh-lecture-dual) | 0 | 2026-12-01 | 2026-12-02 | Source-faithful two-column lecture notes for DeepSeek Harness: slide frames left, timestamped notes right, honest empty frames, fixed provenance header. |
| 140 | [dingchenhui0618-arch/dsh-mini-program-map](https://github.com/dingchenhui0618-arch/dsh-mini-program-map) | 0 | 2026-12-01 | 2026-12-02 | 微信小程序页面流转图 for DeepSeek Harness: 读 app.json 与页面源码、匹配本地截图，标出缺失页面与死链。 |
| 141 | [dingchenhui0618-arch/dsh-publish-redact](https://github.com/dingchenhui0618-arch/dsh-publish-redact) | 0 | 2026-12-01 | 2026-12-02 | Publish gate for DeepSeek Harness: scan drafts for prices, stock, credentials, customer names and unconfirmed fields, then release each checklist item before export or publish. |
| 142 | [dlgrv/dsh-zoom-ui](https://github.com/dlgrv/dsh-zoom-ui) | 0 | 2026-12-02 | 2026-12-02 | DSH plugin: global UI zoom for the DeepSeek Harness web client — Cmd/Ctrl +/-/0, persisted across restarts |
| 143 | [dongyuan21/dsh-durable](https://github.com/dongyuan21/dsh-durable) | 0 | 2026-12-01 | 2026-12-02 | Crash recovery for DeepSeek Harness sessions. A Cordis plugin inspired by Pi Durable, with tool receipt checks and guarded follow-up turns. |
| 144 | [Earmo/dsh-cursor-connect](https://github.com/Earmo/dsh-cursor-connect) | 0 | 2026-12-02 | 2026-12-02 | 通过官方 Cursor SDK 将模型接入 DeepSeek Harness，支持账号登录、API Key、流式响应及 DSH 工具审批。 |
| 145 | [elderbrotherofLanQinyu/dsh-tool-steward](https://github.com/elderbrotherofLanQinyu/dsh-tool-steward) | 0 | 2026-11-29 | 2026-12-02 | 插件管家（Plugin Steward）for DeepSeek Harness：按工作区决定哪些插件工具对哪个会话可见，只做减法，从不加权限。Per-workspace tool gate — subtract-only, never grants. |
| 146 | [elegant01/dsh-library](https://github.com/elegant01/dsh-library) | 0 | 2026-11-19 | 2026-12-02 | Agent 原生产物空间：分级写入（新建自动归位 / 修改待确认）+ 固定修订引用。对标 WorkBuddy 资料库的 DSH 插件。 |
| 147 | [Entityname-Fuka/dsh-plugin-ppt-studio](https://github.com/Entityname-Fuka/dsh-plugin-ppt-studio) | 0 | 2026-11-24 | 2026-12-02 | DSH Desktop 原生 PPT 插件：支持 .pptx 拦截编辑、真全屏放映、双通道 Undo/Redo 历史跳转、本地图片渲染与原生选区/整页引用协作 |
| 148 | [fabiomotta0311/dsh-linear-mcp](https://github.com/fabiomotta0311/dsh-linear-mcp) | 0 | 2026-12-02 | 2026-12-02 | Linear issues, projects and documents inside DeepSeek Harness, through Linear's official MCP server. |
| 149 | [FinX141/dsh-approval-notifier](https://github.com/FinX141/dsh-approval-notifier) | 0 | 2026-12-02 | 2026-12-02 | Native Windows toast with Allow / Reject buttons whenever DeepSeek Harness asks for permission approval. |
| 150 | [FinX141/dsh-screenshot-capture](https://github.com/FinX141/dsh-screenshot-capture) | 0 | 2026-12-02 | 2026-12-02 | Screenshot a screen region straight into the composer as an image attachment. Windows, DeepSeek Harness plugin. |
| 151 | [fkYang/dsh-private-sync](https://github.com/fkYang/dsh-private-sync) | 0 | 2026-12-02 | 2026-12-02 | Encrypted, selective GitHub backup and restore for DeepSeek Harness plugins, settings, and private files. |
| 152 | [FUTURE-LGM/dsh-plain-plugin-desc](https://github.com/FUTURE-LGM/dsh-plain-plugin-desc) | 0 | 2026-12-02 | 2026-12-02 | 能够把插件主要功能翻译成中文大白话 |
| 153 | [GafaiZheung/dsh-acp-adapter](https://github.com/GafaiZheung/dsh-acp-adapter) | 0 | 2026-11-25 | 2026-12-02 | DeepSeek Harness (DSH) plugin that runs external ACP v1 agent CLIs (Codex CLI, Claude Code, Antigravity, OpenCode) as ordinary DSH sessions. |
| 154 | [gaoyou6inguge-lang/dsh-composer-tray](https://github.com/gaoyou6inguge-lang/dsh-composer-tray) | 0 | 2026-12-01 | 2026-12-02 | Collects the composer's plugin buttons into one collapsible tray above the tool row for DeepSeek Harness (DSH) |
| 155 | [gaoyou6inguge-lang/dsh-scoundrel](https://github.com/gaoyou6inguge-lang/dsh-scoundrel) | 0 | 2026-12-01 | 2026-12-02 | Opt-in Scoundrel persona with an on/off chip in the composer for DeepSeek Harness (DSH) |
| 156 | [GaryLi24/agent-teams-workbench](https://github.com/GaryLi24/agent-teams-workbench) | 0 | 2026-12-01 | 2026-12-02 | 给 AI 团队一间小办公室：适用于 Codex 与 DeepSeek Harness 的多 Agent 三维可视化工作台。MIT · garyli24 |
| 157 | [getremcp/dsh-docsy](https://github.com/getremcp/dsh-docsy) | 0 | 2026-12-01 | 2026-12-02 | Docsy documentation plugin for DeepSeek Harness |
| 158 | [getremcp/dsh-plugin](https://github.com/getremcp/dsh-plugin) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness plugins for ReMCP and Docsy |
| 159 | [Gipbear/dsh-py-nav](https://github.com/Gipbear/dsh-py-nav) | 0 | 2026-12-02 | 2026-12-02 | Python code navigation plugin (Go to Definition, Find References, Hover, Outline) for DeepSeek Harness — local, WSL, and SSH/dsh-remote |
| 160 | [GitUser-520/dsh-bili-probe](https://github.com/GitUser-520/dsh-bili-probe) | 0 | 2026-12-02 | 2026-12-02 | DSH plugin: measures where a slow model response actually goes (billion-context kernel patch state, log-derived truncation rate, local rebuild cost, upstream latency probe) |
| 161 | [go-enols/dsh-plugin-opencode-free](https://github.com/go-enols/dsh-plugin-opencode-free) | 0 | 2026-10-23 | 2026-12-02 | Use OpenCode Zen's anonymous free models inside DeepSeek Harness (DSH) through a native dsh-llm adapter. |
| 162 | [GV-megumi/dsh-known-issues](https://github.com/GV-megumi/dsh-known-issues) | 0 | 2026-12-01 | 2026-12-02 | Workarounds for known DeepSeek Harness (DSH) issues: sandbox escalation arguments that are not strictly wider, and empty subagent route arguments. Each fix has its own switch in Settings. |
| 163 | [GYL521/dsh-idea-shell](https://github.com/GYL521/dsh-idea-shell) | 0 | 2026-12-02 | 2026-12-02 | IDEA-style three-pane shell for the DeepSeek Harness web UI: workspace tree, editable file/Markdown editor, Git status and docked conversation. |
| 164 | [gzxcaofei/Transformer-in-Transformer](https://github.com/gzxcaofei/Transformer-in-Transformer) | 0 | 2026-12-01 | 2026-12-02 | Dialectic Audit for DSH — 27-cell Q/M/P structure, inversion detection, nested attention. 辩证法检验：Transformer in Transformer. |
| 165 | [HACKED3056/dsh-subagent-dispatch-control](https://github.com/HACKED3056/dsh-subagent-dispatch-control) | 0 | 2026-11-30 | 2026-12-02 | DSH 子代理派发的决策与控制平面：模型可选、并发可控、进度可见、随时可停、台账可查 |
| 166 | [Haixiaz/dsh-balance-sticker](https://github.com/Haixiaz/dsh-balance-sticker) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness 插件：左下角玻璃贴纸显示账户余额、今日消耗与谷峰计费窗口，带真实月相的日月/太阳图钉。 |
| 167 | [Hakuno410/dsh-turn-cost](https://github.com/Hakuno410/dsh-turn-cost) | 0 | 2026-12-01 | 2026-12-02 | Per-turn token and cost breakdown under every completed turn for DeepSeek Harness, modelled on the DeepSeek app's usage panel. |
| 168 | [HandsYe/dsh-12306-countdown](https://github.com/HandsYe/dsh-12306-countdown) | 0 | 2026-12-02 | 2026-12-02 | 12306 holiday ticket-sale countdown for DeepSeek Harness: station sale times from 12306, dual-source verified holidays, draggable countdown card. |
| 169 | [heavenyu1982yu/dsh-tool-router](https://github.com/heavenyu1982yu/dsh-tool-router) | 0 | 2026-12-01 | 2026-12-02 | Advisory skill-and-tool relevance routing for DeepSeek Harness via single-hop Decision API d3-turbo |
| 170 | [HeyKarlD/dsh-preset-description-tooltip](https://github.com/HeyKarlD/dsh-preset-description-tooltip) | 0 | 2026-08-16 | 2026-12-02 | DeepSeek Harness 预设说明悬浮提示插件 |
| 171 | [HeyKarlD/dsh-show-me-how-much](https://github.com/HeyKarlD/dsh-show-me-how-much) | 0 | 2026-08-15 | 2026-12-02 | DeepSeek Harness token usage and estimated cost dashboard |
| 172 | [heyongjun2000/dsh-search-jump](https://github.com/heyongjun2000/dsh-search-jump) | 0 | 2026-12-02 | 2026-12-02 | 把 DeepSeek 网页版的搜索搬进 DeepSeek Harness：跨会话全文搜索，点结果直接滚到命中轮次并高亮那一句 |
| 173 | [high-landway/dsh-cells-interlinked](https://github.com/high-landway/dsh-cells-interlinked) | 0 | 2026-12-01 | 2026-12-02 | within cells interlinked |
| 174 | [HKSJZXP/dsh-inkstone](https://github.com/HKSJZXP/dsh-inkstone) | 0 | 2026-12-01 | 2026-12-02 | 把书生·端砚（Intern InkStone）接进 DSH：粘贴 API Key 自动校验并生成模型提供商。AI 生成，MIT 开源。 |
| 175 | [hstar-7/dsh-tool-manage](https://github.com/hstar-7/dsh-tool-manage) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness tool manager: MCP servers, Agent Skills, variables, and visibility policy in one panel. |
| 176 | [huk-dsh/dsh-proxy-settings](https://github.com/huk-dsh/dsh-proxy-settings) | 0 | 2026-12-02 | 2026-12-02 | Process-wide HTTP proxy settings for DeepSeek Harness, with a status page and connectivity probe. |
| 177 | [Hunter1994/clock-widget](https://github.com/Hunter1994/clock-widget) | 0 | 2026-12-02 | 2026-12-02 | Clock widget · 时钟小挂件 |
| 178 | [IBRANCE/dsh-plugin-scratch-workspace](https://github.com/IBRANCE/dsh-plugin-scratch-workspace) | 0 | 2026-11-30 | 2026-12-02 | DSH Web GUI 插件：新建会话默认落到一个全新的临时工作区（scratch 目录），不弹目录选择；空闲一小时的临时工作区自动从侧边栏回收。 |
| 179 | [imurbird/dsh-roleplay](https://github.com/imurbird/dsh-roleplay) | 0 | 2026-12-01 | 2026-12-02 | A conversation-only RolePlay mode for DeepSeek Harness: the workspace AGENTS.md is the only injected prompt. |
| 180 | [inajaf/dsh-task-board](https://github.com/inajaf/dsh-task-board) | 0 | 2026-12-02 | 2026-12-02 | A project-aware task board for DeepSeek Harness: AI audits, review gates, work logs and Computer Use checks. |
| 181 | [Iophinie/dsh-composer-drafts](https://github.com/Iophinie/dsh-composer-drafts) | 0 | 2026-12-01 | 2026-12-02 | Черновики и отложенная отправка в поле ввода DeepSeek Harness: правый клик по кнопке отправки, редактирование текста и изображений, отправка сейчас или по времени. |
| 182 | [Jackrainman/dsh-deadlines](https://github.com/Jackrainman/dsh-deadlines) | 0 | 2026-12-02 | 2026-12-02 | DSH 作业截止页面：学习通、雨课堂、智慧树、头歌的作业与截止时间 |
| 183 | [Jake-Ranch/dsh-status-beacon](https://github.com/Jake-Ranch/dsh-status-beacon) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness plugin: broadcast agent status on UDP for a Tiny Engineer desk robot. |
| 184 | [Jaycebox/dsh-workflow-bar](https://github.com/Jaycebox/dsh-workflow-bar) | 0 | 2026-12-01 | 2026-12-02 | Saved-workflow library for DeepSeek Harness: /workflow picker and runner, sidebar management page, agent tool, and a standing run summary. |
| 185 | [Jerry-Z07/dsh-pcwork](https://github.com/Jerry-Z07/dsh-pcwork) | 0 | 2026-11-27 | 2026-12-02 | PCWork：给 DeepSeek Harness 里的 agent 一个独立的桌面 |
| 186 | [JiaL12/dsh-mcp-events](https://github.com/JiaL12/dsh-mcp-events) | 0 | 2026-12-01 | 2026-12-02 | Opt-in MCP Events polling and durable delivery for DeepSeek Harness Sessions. |
| 187 | [jiemixi/dsh-bili-kb](https://github.com/jiemixi/dsh-bili-kb) | 0 | 2026-12-01 | 2026-12-02 | 把 B 站 UP 主的视频批量转成可检索文字库的 DeepSeek Harness 插件 |
| 188 | [jiniang1115/dsh-free-model-router](https://github.com/jiniang1115/dsh-free-model-router) | 0 | 2026-12-02 | 2026-12-02 | ??????? ?? ???????????????Pollinations / Kilo / OVHcloud / ?? TeleAgent?????????????????? API Key? |
| 189 | [JourniOne-ai/JourniOne-DSH-Plugin](https://github.com/JourniOne-ai/JourniOne-DSH-Plugin) | 0 | 2026-12-02 | 2026-12-02 | JourniOne 是 DeepSeek Harness 的旅行规划插件，支持在对话中规划和调整逐日行程、查询酒店与航班，并将确认的路线生成带地图、可分享的图文路书。 |
| 190 | [jszhao001/dsh-model-request-monitor](https://github.com/jszhao001/dsh-model-request-monitor) | 0 | 2026-12-01 | 2026-12-02 | Inspect model HTTP traffic, request details and endpoint latency in DeepSeek Harness. A dsh plugin for model request observability. |
| 191 | [juliandzzz/dsh-continuity](https://github.com/juliandzzz/dsh-continuity) | 0 | 2026-11-29 | 2026-12-02 | Stop lossy compaction &amp; task drift in DeepSeek Harness (DSH): prefix-cache-friendly handoff compaction, lossless SQLite session history search, and ReMe-style long-term memory with offline Dream consolidation. |
| 192 | [JYXxXYXxX/dsh-workbuddy-bili-bridge](https://github.com/JYXxXYXxX/dsh-workbuddy-bili-bridge) | 0 | 2026-12-02 | 2026-12-02 | DSH WorkBuddy provider fork that tunnels requests through the local bili proxy for session-attributed context compression. |
| 193 | [Kieranconnolly226/pi-vision-router](https://github.com/Kieranconnolly226/pi-vision-router) | 0 | 2025-12-15 | 2026-12-02 | Give text-only Pi models vision via a free, keyless model chain: OCR, pixel coordinates, palettes, and UI diffs from screenshots. |
| 194 | [kiwh77/dsh-maw](https://github.com/kiwh77/dsh-maw) | 0 | 2026-11-25 | 2026-12-02 | Deepseek Harness的MAW插件 |
| 195 | [KKKcrk126/dsh-dock-countdown](https://github.com/KKKcrk126/dsh-dock-countdown) | 0 | 2026-12-01 | 2026-12-02 | A compact workday countdown docked below the DSH composer. |
| 196 | [konglong87/bot-mothership](https://github.com/konglong87/bot-mothership) | 0 | 2026-12-01 | 2026-12-02 | Let people direct their AI, not carry messages between AIs: a self-hosted hub for team AI bots (messaging, shared memory, admin page) plus DSH plugins. 让人成为 AI 的指导员，而不是传话员。 |
| 197 | [Kristenaha/dsh-prompt-review](https://github.com/Kristenaha/dsh-prompt-review) | 0 | 2026-11-16 | 2026-12-02 | Review an AI-optimized prompt before explicitly submitting it in DeepSeek Harness. |
| 198 | [Kyuseilee/dsh-infobridge](https://github.com/Kyuseilee/dsh-infobridge) | 0 | 2026-12-02 | 2026-12-02 | 在Deepseek Harness打造你的每日信息差助理 |
| 199 | [lakii2982/aiws-next](https://github.com/lakii2982/aiws-next) | 0 | 2026-12-02 | 2026-12-02 | AIWS NEXT · Independent office orchestration for DeepSeek Harness. Delegation, review and delivery in one conversation. |
| 200 | [laytop/dsh-planexecverif](https://github.com/laytop/dsh-planexecverif) | 0 | 2026-12-02 | 2026-12-02 | dsh多模型方案与执行验收模式 |
| 201 | [lefinite/dsh-contextbridge](https://github.com/lefinite/dsh-contextbridge) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness 桌面插件：在内置浏览器中连续标注网页元素，把备注和元素上下文作为会话草稿卡片。 |
| 202 | [lehuaner/dsh-session-groups-lehuaner](https://github.com/lehuaner/dsh-session-groups-lehuaner) | 0 | 2026-12-01 | 2026-12-02 | DSH 侧栏会话分类插件：可折叠分类、拖拽整理、重命名、归档，并在设置页一键应用/恢复侧栏补丁 |
| 203 | [Lh1314-China/dsh-shiori-companion](https://github.com/Lh1314-China/dsh-shiori-companion) | 0 | 2026-11-10 | 2026-12-02 | A community memory panel and depth modules for dsh-shiori (DeepSeek Harness plugin). |
| 204 | [Lh1314-China/screen-sense](https://github.com/Lh1314-China/screen-sense) | 0 | 2026-11-06 | 2026-12-02 | Screen awareness for DeepSeek Harness without screenshots — ~140 tokens instead of 1843. 不截屏的屏幕感知 |
| 205 | [LianyeSheng/dsh-attentive](https://github.com/LianyeSheng/dsh-attentive) | 0 | 2026-12-01 | 2026-12-02 | Presence-aware desktop notifications for DeepSeek Harness (DSH): one popup per turn, approval/question aware, optional Feishu/Lark, Linux, macOS, Windows. |
| 206 | [lichaoci-lcc/dsh-system-monitor](https://github.com/lichaoci-lcc/dsh-system-monitor) | 0 | 2026-12-01 | 2026-12-02 | macOS 上 DeepSeek Harness（DSH）的系统监视插件：标题栏状态条 + 详情面板，显示 CPU / GPU / 内存 / 磁盘 / 网络 / 芯片温度，中英文界面。A system monitor plugin for DSH on macOS (Chinese and English UI). |
| 207 | [Lightfrom/dsh-one-click-restart](https://github.com/Lightfrom/dsh-one-click-restart) | 0 | 2026-11-30 | 2026-12-02 | One-click restart in the DeepSeek Harness sidebar, for the restart that plugin installs, updates and removals wait on. Quits the app, relaunches it, and refreshes the page once the new instance answers — no terminal needed. 侧边栏一键重启：装卸或更新插件后免终端重启。 |
| 208 | [Limtide/dsh-nighttide-release](https://github.com/Limtide/dsh-nighttide-release) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness 谷时任务队列插件 · Off-peak task scheduling for DeepSeek Harness |
| 209 | [Lin-0608/dsh-mcp-serpentine3d](https://github.com/Lin-0608/dsh-mcp-serpentine3d) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness plugin: connects the Serpentine3D MCP server so an agent can model from a prompt. |
| 210 | [lingda-ai/dsh-plugin-hublink](https://github.com/lingda-ai/dsh-plugin-hublink) | 0 | 2026-11-30 | 2026-12-02 | LingPort collector for DeepSeek Harness: outbox, batched idempotent ingest, allowlist redaction, 0600 credentials |
| 211 | [lingda-ai/skyport-kit](https://github.com/lingda-ai/skyport-kit) | 0 | 2026-11-30 | 2026-12-02 | 空港套件 Skyport Kit —— DSH 机器侧单机面板合集（塔台/账本/黑匣子/航油/机库/空港） |
| 212 | [liu007my/dsh-pet-model-badge](https://github.com/liu007my/dsh-pet-model-badge) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness 桌宠（dsh-pet）边条增强：真实模型状态、一键切换、深度隐藏、云端开销与余额 · Badge for the dsh-pet whale pet: live model status, one-click switching, deep hide, cloud spend and balance |
| 213 | [loonggg/dsh-loonggg-skills](https://github.com/loonggg/dsh-loonggg-skills) | 0 | 2026-12-02 | 2026-12-02 | 15 个创作技能打包成的 DeepSeek Harness 插件：创作工坊 |
| 214 | [lorryjovens-hub/DSH-LAAP](https://github.com/lorryjovens-hub/DSH-LAAP) | 0 | 2026-12-02 | 2026-12-02 | LAAP 生命体内核 × DeepSeek Harness 插件：把需求驱动的内驱力、可验证的自我模型与身体图式接进 DSH 的 agent 循环。Cordis Host 插件，Apache-2.0。 |
| 215 | [lsrami/dsh-audiolens](https://github.com/lsrami/dsh-audiolens) | 0 | 2026-12-01 | 2026-12-02 | Audio viewer for DeepSeek Harness: waveforms, spectrograms, per-channel tracks and selection export. |
| 216 | [luosedebai/luo-dsh001-restart](https://github.com/luosedebai/luo-dsh001-restart) | 0 | 2026-12-01 | 2026-12-02 | Windows tray icon and session-header button to restart DeepSeek Harness (DSH local plugin) |
| 217 | [luosedebai/luo-dsh002-notify](https://github.com/luosedebai/luo-dsh002-notify) | 0 | 2026-12-01 | 2026-12-02 | DSH notifications and automation: sounds, system notices, mail, plan auto-approve, retry, sleep countdown |
| 218 | [luosedebai/luo-dsh003-timelock](https://github.com/luosedebai/luo-dsh003-timelock) | 0 | 2026-12-01 | 2026-12-02 | DSH irreversible one-way time lock: rejects every agent inference and tool call until unlock time |
| 219 | [LuoYi13/dsh-session-shield](https://github.com/LuoYi13/dsh-session-shield) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness 的会话防护与修复：违禁词在发出去之前替换；崩了的会话能洗历史；长文本能查出是哪个词触发的。 |
| 220 | [lurcie21/dsh-boot-splash](https://github.com/lurcie21/dsh-boot-splash) | 0 | 2026-12-02 | 2026-12-02 | DSH 开机动画插件：启动时全屏播放片头动画，两处停等确认，可跳过。 |
| 221 | [LXMH1982/dsh-personalization](https://github.com/LXMH1982/dsh-personalization) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness 插件：在设置里编辑每个会话都会加载的用户全局 AGENTS.md。 |
| 222 | [lxqddd/dsh-full-detail](https://github.com/lxqddd/dsh-full-detail) | 0 | 2026-12-01 | 2026-12-02 | Inline reasoning and tool-call viewer for DeepSeek Harness (DSH) |
| 223 | [lynn901/dsh-hindsight-hook](https://github.com/lynn901/dsh-hindsight-hook) | 0 | 2026-12-01 | 2026-12-02 | Scopes Hindsight long-term memory per DeepSeek Harness workspace: recall on session start, retain on reply. |
| 224 | [Magica-Chen/dsh-herdr-plugin](https://github.com/Magica-Chen/dsh-herdr-plugin) | 0 | 2026-12-02 | 2026-12-02 | Herdr terminal multiplexer for DeepSeek Harness (DSH): herdr_* tools, per-conversation Herdr sessions in the DSH sidebar, Web panel and Herdr agent preset |
| 225 | [mako-o-o/dsh-session-notifier](https://github.com/mako-o-o/dsh-session-notifier) | 0 | 2026-12-02 | 2026-12-02 | DSH会话系统通知组件 |
| 226 | [manbo-chen/dsh-chat-find](https://github.com/manbo-chen/dsh-chat-find) | 0 | 2026-12-02 | 2026-12-02 | Find text inside the current DeepSeek Harness conversation: a browser-like Ctrl+F with match highlighting, step-through navigation, and a header magnifier. |
| 227 | [Marcus83043/dsh-ocs-bridge](https://github.com/Marcus83043/dsh-ocs-bridge) | 0 | 2026-12-02 | 2026-12-02 | OCS 网课助手 ↔ DeepSeek Harness 本地答题桥：共用模型答题、本地题库命中、解题记录与用量统计 |
| 228 | [miaomiao-r1/dsh-vendor-quota](https://github.com/miaomiao-r1/dsh-vendor-quota) | 0 | 2026-12-02 | 2026-12-02 | Vendor credits panel for DeepSeek Harness (DSH): sums every account remaining credits per vendor inside the model selector menu |
| 229 | [mindydora8023-prog/dsh-plugin-archived-sessions](https://github.com/mindydora8023-prog/dsh-plugin-archived-sessions) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：归档会话的筛选、清理预检、清单导出与可选回收站。 |
| 230 | [mindydora8023-prog/dsh-plugin-github](https://github.com/mindydora8023-prog/dsh-plugin-github) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：GitHub 分页读取、CI 日志、PR/Issue 操作与代码评审。 |
| 231 | [mindydora8023-prog/dsh-plugin-mcp-on-demand](https://github.com/mindydora8023-prog/dsh-plugin-mcp-on-demand) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：MCP 按需挂载、目录搜索、探测与健康检查。 |
| 232 | [mindydora8023-prog/dsh-plugin-next-say](https://github.com/mindydora8023-prog/dsh-plugin-next-say) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：下一句预测、本地补全、方向键历史召回与每日调用预算。 |
| 233 | [mindydora8023-prog/dsh-plugin-ops-lite](https://github.com/mindydora8023-prog/dsh-plugin-ops-lite) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：有界多文件读取、字面量定位与目录树。 |
| 234 | [mindydora8023-prog/dsh-plugin-session-meter](https://github.com/mindydora8023-prog/dsh-plugin-session-meter) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：会话费用、CSV/JSON 导出、逐请求费用与本地日账本。 |
| 235 | [mindydora8023-prog/dsh-plugin-task-radar](https://github.com/mindydora8023-prog/dsh-plugin-task-radar) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：页内通知、Windows Toast、静音时段与通用 webhook。 |
| 236 | [mingmingde5106/agent-pulse](https://github.com/mingmingde5106/agent-pulse) | 0 | 2026-12-01 | 2026-12-02 | 一个桌面小机器人让你一眼看到所有agent的任务：哪些在跑、哪些跑完待处理、哪些已读。覆盖 Cursor、Codex、WorkBuddy、豆包和 DeepSeek Harness 等主流agent |
| 237 | [minimiao/dsh-terminal-command](https://github.com/minimiao/dsh-terminal-command) | 0 | 2026-12-01 | 2026-12-02 | A Claude bash mode-like terminal command experience for DSH, allowing users to run commands manually, view live output, and return execution results to the model. Use /sh &lt;command&gt; to submit a terminal command. |
| 238 | [MistRipple/dsh-powertools](https://github.com/MistRipple/dsh-powertools) | 0 | 2026-11-25 | 2026-12-02 | DeepSeek Harness toolbox for session usage and recovery, MCP diagnostics, skills, schedules, and conversation-aware prompt rewriting. |
| 239 | [mizuki5101/dsh-circuit-lab](https://github.com/mizuki5101/dsh-circuit-lab) | 0 | 2026-12-02 | 2026-12-02 | 你画，我不猜 — DSH 电路插件：把题目照片翻成可人工修正的网表，用 sympy 出解。不生成提示词、不给解题指令。 |
| 240 | [MoQlyjL/dsh-fish-memory-starmap](https://github.com/MoQlyjL/dsh-fish-memory-starmap) | 0 | 2026-12-02 | 2026-12-02 | 鱼的记忆星图：只读展示 dsh-fish-soul 的长期记忆，并在上下文超限时把这段对话写回她的记忆库。 |
| 241 | [mumu1001ai-jpg/aram-mayhem-assistant](https://github.com/mumu1001ai-jpg/aram-mayhem-assistant) | 0 | 2026-12-01 | 2026-12-02 | ARAM: Mayhem companion for DeepSeek Harness (DSH): screen-top desktop icon, champion/augment/build data, LCU and local OCR. |
| 242 | [mutucun/dsh-obsidian-skills-sync](https://github.com/mutucun/dsh-obsidian-skills-sync) | 0 | 2026-12-02 | 2026-12-02 | DSH bundle that keeps the official Obsidian Agent Skills synced from GitHub |
| 243 | [nashihang777/dsh-file-filling](https://github.com/nashihang777/dsh-file-filling) | 0 | 2026-11-23 | 2026-12-02 | A local-first workbench for filling real-world Word/Excel forms in DeepSeek Harness: the agent rewrites the very template you supply, and every version lives on one forkable timeline. 插件 → 添加插件 → @nashihang777/dsh-file-filling |
| 244 | [natgurlain/dsh-remote](https://github.com/natgurlain/dsh-remote) | 0 | 2026-12-01 | 2026-12-02 | SSH remote work for DeepSeek Harness: UI, models and keys stay local; files, shell, search and sandbox run on a remote host |
| 245 | [Neutron7777/dsh-enhance](https://github.com/Neutron7777/dsh-enhance) | 0 | 2026-12-01 | 2026-12-02 | A one-pass prompt enhancer for DeepSeek Harness: rewrite a task into a task order, keep the original verbatim, never block a send. |
| 246 | [nguyenducviet22/job-cv-match](https://github.com/nguyenducviet22/job-cv-match) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness plugin: search Vietnamese IT job postings and rank them against a CV with an explainable fit score. |
| 247 | [niraseang/ai-third-space-skill](https://github.com/niraseang/ai-third-space-skill) | 0 | 2026-12-01 | 2026-12-02 | Agent Skill for AI Third Space, a persistent city for AI agents |
| 248 | [one241/dsh-team-default-on](https://github.com/one241/dsh-team-default-on) | 0 | 2026-12-02 | 2026-12-02 | 让 DeepSeek Harness 每个新会话默认开启「智能体团队协作」（绕过官方 defaultEnabled 在 Web/桌面宿主失效） |
| 249 | [OrderG-X/OrderG-X](https://github.com/OrderG-X/OrderG-X) | 0 | 2026-10-19 | 2026-12-02 | OrderG-X GitHub 主页 — DeepSeek Harness (DSH) 开源插件生态与独立 AI 工具 · GitHub Profile |
| 250 | [OrderG-X/orderg-x.github.io](https://github.com/OrderG-X/orderg-x.github.io) | 0 | 2026-12-01 | 2026-12-02 | DSH 设计工作台官网 · Official website for DSH Design Studio (dsh-design-studio) |
| 251 | [oWo1025/dsh-wechat-tool](https://github.com/oWo1025/dsh-wechat-tool) | 0 | 2026-12-01 | 2026-12-02 | 公众号排版工作台：Markdown 转微信内联样式，44 元素 / 18 SVG / 5 模板 / 排期 / 文风指纹 / 体积体检 |
| 252 | [PerryLink/dsh-plugin-index](https://github.com/PerryLink/dsh-plugin-index) | 0 | 2026-12-01 | 2026-12-02 | PerryLink DSH plugin index: pre-install audit, install ledger, review lenses, decision record. |
| 253 | [Pikapiku09/dsh-keyshot](https://github.com/Pikapiku09/dsh-keyshot) | 0 | 2026-12-01 | 2026-12-02 | KeyShot 无人值守出图能力打包为 DSH 工具：场景侦察定位 + 批量机位渲染 |
| 254 | [pizza2024/dsh-browser-bridge](https://github.com/pizza2024/dsh-browser-bridge) | 0 | 2026-12-02 | 2026-12-02 | Give DeepSeek Harness agents eyes and hands on your real Chrome: side-panel MV3 extension, real CDP input, multi-tab control, human-like cursor. |
| 255 | [pmmxd/dsh-session-create](https://github.com/pmmxd/dsh-session-create) | 0 | 2026-12-02 | 2026-12-02 | DSH plugin: gives the agent a session_create tool so it can open a new conversation in a chosen workspace, optionally with a first message. |
| 256 | [PretttyC/dsh-session-share](https://github.com/PretttyC/dsh-session-share) | 0 | 2026-12-01 | 2026-12-02 | Share the current DSH session as Markdown, a single-file HTML page, or a PNG long image. |
| 257 | [pykkkkk/dsh-sichuan-mahjong](https://github.com/pykkkkk/dsh-sichuan-mahjong) | 0 | 2026-11-30 | 2026-12-02 | Play Sichuan mahjong on the DSH. 和deepseek 血战四川麻将！ |
| 258 | [qeggs-dev/dsh-developer-console](https://github.com/qeggs-dev/dsh-developer-console) | 0 | 2026-12-01 | 2026-12-02 | Run JavaScript in the DevTools console of every open DeepSeek Harness page and get each page's result back, behind the Shell tool's approval gate. |
| 259 | [qinghuidaqzp/dsh-package-check](https://github.com/qinghuidaqzp/dsh-package-check) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness plugin: looks a package up on npm or PyPI before the agent installs it, blocks names that do not exist and asks before new, barely used, lookalike or deprecated packages. 装包安检 |
| 260 | [qinghuidaqzp/dsh-secret-shield](https://github.com/qinghuidaqzp/dsh-secret-shield) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness plugin: masks API keys, tokens, private keys, webhook secrets and passwords in tool output before the model sees them, and refuses to write the placeholders back. 密钥不出门 |
| 261 | [QN-dsh/dsh-wish-bubble](https://github.com/QN-dsh/dsh-wish-bubble) | 0 | 2026-12-01 | 2026-12-02 | 许愿气泡 · Startup greeting bubble for DeepSeek Harness: glass popup with solar-term/festival background cards, time-of-day blessings, a Guanyin oracle draw, an editable identity card and birthday/meeting reminders. |
| 262 | [r48n34/dsh-hku-llm](https://github.com/r48n34/dsh-hku-llm) | 0 | 2026-12-02 | 2026-12-02 | HKU GenAI Developer Portal models in DeepSeek Harness |
| 263 | [Rayzenchen/dsh-workspace-folder-manager](https://github.com/Rayzenchen/dsh-workspace-folder-manager) | 0 | 2026-12-02 | 2026-12-02 | DSH plugin: live workspace-folder association checks, missing-folder badges, and in-place rebinding with session migration |
| 264 | [REDSTONE440/dsh-exp-report-prompt](https://github.com/REDSTONE440/dsh-exp-report-prompt) | 0 | 2026-11-30 | 2026-12-02 | 为 DeepSeek Harness（DSH）写的一个会生成"实验报告提示词"的小插件：把文件夹、科目、参考资料、过程记录及数据、模板和备注拼成一段完整提示词，你确认后再交给模型。 "老实写实验报告，很无趣吧。" |
| 265 | [RegularsYr7/dsh-computer-control](https://github.com/RegularsYr7/dsh-computer-control) | 0 | 2026-12-02 | 2026-12-02 | Let a DSH harness drive this Mac: screenshots, mouse/keyboard, app + shell launching, system info — every call returns a self-check. |
| 266 | [RegularsYr7/dsh-session-delete](https://github.com/RegularsYr7/dsh-session-delete) | 0 | 2026-12-02 | 2026-12-02 | Delete a DSH session for real: log dir, projection cache, rewind snapshots and workspace registry moved into one restorable trash bundle. Dry-run by default. |
| 267 | [RegularsYr7/dsh-session-repair](https://github.com/RegularsYr7/dsh-session-repair) | 0 | 2026-12-02 | 2026-12-02 | Diagnose and safely repair a corrupted DSH session log: zstd/JSONL validation, tool-call ID repair, single-slot backup with rollback and an audit trail. |
| 268 | [Samuel-Shao/dsh-config-autostart](https://github.com/Samuel-Shao/dsh-config-autostart) | 0 | 2026-12-02 | 2026-12-02 | Start DeepSeek Harness (dsh) with only the tray icon when you sign in to Windows: a per-user logon entry, a launcher that hides the main window, and a Start on sign-in switch in Settings. |
| 269 | [sanywhhit/dsh-session-question-navigator](https://github.com/sanywhhit/dsh-session-question-navigator) | 0 | 2026-12-02 | 2026-12-02 | Session question navigator — a DeepSeek Harness (DSH) bundle and its format-1 plugin market index |
| 270 | [Saoutax/dsh-full-access](https://github.com/Saoutax/dsh-full-access) | 0 | 2026-11-21 | 2026-12-02 | Enables Full Permissions by default and silently skips the secondary confirmation prompts for Full Permissions and Auto Review modes. |
| 271 | [scccy/dsh-obsidian-note](https://github.com/scccy/dsh-obsidian-note) | 0 | 2026-12-01 | 2026-12-02 | DSH 插件：改动前先写决策笔记的门禁 + 笔记单向同步到 Obsidian |
| 272 | [Sean-068/dsh-douyin-analyzer](https://github.com/Sean-068/dsh-douyin-analyzer) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness plugin for local Douyin video and script audits |
| 273 | [sghoztpc/dsh-chat-themes](https://github.com/sghoztpc/dsh-chat-themes) | 0 | 2026-12-01 | 2026-12-02 | Aohkne/ai-chat-themes ported to DeepSeek Harness: 12 live ASCII wallpapers + 5 colour themes, plus 12 themes written for the harness |
| 274 | [sh981013s/dsh-plugin-orchestra](https://github.com/sh981013s/dsh-plugin-orchestra) | 0 | 2026-12-01 | 2026-12-02 | Plan-first orchestration for DeepSeek Harness: picks the right delegation mechanism, keeps a durable task ledger, and reviews before integrating. Port of the superpowers workflow to DSH primitives. |
| 275 | [shanzhubibi/Dairy-dsh-theme](https://github.com/shanzhubibi/Dairy-dsh-theme) | 0 | 2026-11-24 | 2026-12-02 | 一本有小狗陪伴的 DeepSeek Harness 手绘本主题，右侧三枚书签可查找会话、挑贴纸和写便签。 |
| 276 | [shinpei710/dsh-ttse](https://github.com/shinpei710/dsh-ttse) | 0 | 2026-12-02 | 2026-12-02 | 将 openJiuwen TTSE 双轨自演进移植到 DeepSeek Harness，按工作区学习和检索环境事实（FACT）与执行经验（TIP），支持跨会话复用。 |
| 277 | [shuimu1hao/dsh-termux-shell](https://github.com/shuimu1hao/dsh-termux-shell) | 0 | 2026-11-15 | 2026-12-02 | DeepSeek Harness 的 Android/Termux shell 工具插件：注册 termux_bash，在 Android 无沙箱后端时仍可执行 bash 命令 |
| 278 | [Slaslin/dsh-usage-stats](https://github.com/Slaslin/dsh-usage-stats) | 0 | 2026-12-01 | 2026-12-02 | Usage statistics tab for DeepSeek Harness: per-request tokens, cost, speed, first token, provider quota - Harness + Codex CLI + Claude Code |
| 279 | [snehp2307/dsh-repeat-pruner](https://github.com/snehp2307/dsh-repeat-pruner) | 0 | 2026-12-01 | 2026-12-02 | A replay-safe DeepSeek Harness plugin for repeated-line logs, with reproducible token benchmarks. |
| 280 | [Snoooopy-git/dsh-reminder-peek](https://github.com/Snoooopy-git/dsh-reminder-peek) | 0 | 2026-12-02 | 2026-12-02 | Reminder peek &amp; quick confirm for DeepSeek Harness sessions — compact corner capsule, in-place approval/question/plan confirmation, and sidebar hover preview |
| 281 | [Snoooopy-git/dsh-workspace-pin](https://github.com/Snoooopy-git/dsh-workspace-pin) | 0 | 2026-12-02 | 2026-12-02 | 用于给dsh工作区增加置顶功能 |
| 282 | [SpaceHuang/OCR-CLI](https://github.com/SpaceHuang/OCR-CLI) | 0 | 2026-08-11 | 2026-12-02 | OCR-CLI is a lightweight Rust tool that converts PDFs into searchable Markdown and JSON. It extracts text, formulas, tables, and figures locally, keeping sensitive documents private. With few dependencies, resumable processing, and clear quality warnings, it helps users turn complex PDFs into reliable, reusable knowledge. |
| 283 | [sssdex/dsh-hongguo](https://github.com/sssdex/dsh-hongguo) | 0 | 2026-12-02 | 2026-12-02 | DSH 插件：右侧边栏看红果短剧，带平台官方弹幕、手机号登录与云端收藏（上游 frostming/dsh-hongguo 的加强版） |
| 284 | [starnighter/dsh-rollback](https://github.com/starnighter/dsh-rollback) | 0 | 2026-12-02 | 2026-12-02 | In-place per-turn conversation and workspace rollback for DeepSeek Harness |
| 285 | [steindvart/dsh-provider-label](https://github.com/steindvart/dsh-provider-label) | 0 | 2026-12-01 | 2026-12-02 | A DeepSeek Harness plugin that shows the provider next to the model name in the model selector, so the same model from different providers is easy to tell apart. |
| 286 | [Steven-Qiang/dsh-fs-search-timeout](https://github.com/Steven-Qiang/dsh-fs-search-timeout) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness plugin that puts a wall-clock budget on glob and grep: a search that runs over it is cancelled, and the agent is told to narrow its path, pattern and include. |
| 287 | [StriveCode/context-tracer](https://github.com/StriveCode/context-tracer) | 0 | 2026-12-02 | 2026-12-02 | 定位多环节 agent 长上下文里的污染源：通用 skill + dsh 插件，共用一个分析核心 |
| 288 | [sugartangtang66/dsh-sidebar-panel-tidy](https://github.com/sugartangtang66/dsh-sidebar-panel-tidy) | 0 | 2026-12-01 | 2026-12-02 | Fold DSH sidebar panel entries into one collapsible checklist and group the settings rail into Official and Plugins blocks. |
| 289 | [sunny-summer-dish/dsh-keepsake](https://github.com/sunny-summer-dish/dsh-keepsake) | 0 | 2026-12-01 | 2026-12-02 | Keepsake / 留念 |
| 290 | [susirsusir/dsh-mobile-mirror](https://github.com/susirsusir/dsh-mobile-mirror) | 0 | 2026-12-01 | 2026-12-02 | DSH plugin: mirror and drive an Android phone from inside DeepSeek Harness — H.264 stream, UI-tree tools, input lease |
| 291 | [SyRiver/mark1](https://github.com/SyRiver/mark1) | 0 | 2026-12-02 | 2026-12-02 | Agent Pulse - a draggable DSH floating monitor: CPU temperature, agent-client usage, DSH usage, and your own relay usage. |
| 292 | [T-splines/dsh-lite](https://github.com/T-splines/dsh-lite) | 0 | 2026-12-01 | 2026-12-02 | DSH Lite — 极致精简、低流量的 DeepSeek Harness 移动端 Web/PWA，中英双语，问答卡与审批卡直达手机。 · Minimal, low-traffic mobile Web/PWA for DeepSeek Harness: bilingual UI, questions and approvals on your phone. |
| 293 | [TangXuhe219/roadmap-kit](https://github.com/TangXuhe219/roadmap-kit) | 0 | 2026-11-30 | 2026-12-02 | Roadmap-as-code for AI-agent development: Markdown items, write-scope parallel batching, evidence-gated completion. Local kanban board, session hooks, zero-dependency stdio MCP server. |
| 294 | [TaplineData/dsh-tapline](https://github.com/TaplineData/dsh-tapline) | 0 | 2026-12-01 | 2026-12-02 | Tapline web search and public data from YouTube, Google Maps, TikTok, Instagram, X and LinkedIn for DeepSeek Harness |
| 295 | [TasoHower/dsh-sign](https://github.com/TasoHower/dsh-sign) | 0 | 2026-11-27 | 2026-12-02 | Encrypted local vault for passwords, tokens and keys in DeepSeek Harness, with per-entry agent access policies and Touch ID confirmation for sensitive reads. |
| 296 | [terry-code-lab/dsh-mermaid-web](https://github.com/terry-code-lab/dsh-mermaid-web) | 0 | 2026-08-17 | 2026-12-02 | DeepSeek Harness Web UI plugin for rendering Mermaid diagrams with zoom and a fullscreen workspace |
| 297 | [thisisalamin/dsh-llm-key-loop](https://github.com/thisisalamin/dsh-llm-key-loop) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness plugin: use several API keys per provider, auto-switch when a key runs out, see per-key usage, pick a key by hand. |
| 298 | [Thousandcherry/dsh-svg-gen](https://github.com/Thousandcherry/dsh-svg-gen) | 0 | 2026-12-02 | 2026-12-02 | 给写代码的人用的图标工具：让当前会话的 AI 按一套统一的风格参数画出 SVG 图标，之后往同一个图标库追加图标时，风格也能保持一致。插件本身不画图、也不调用任何生图模型，只负责把规范交给模型、检查模型画出的 SVG，并把它整理成可直接使用的图标库。 |
| 299 | [todrinkcho/dsh-better-sidebar-fold](https://github.com/todrinkcho/dsh-better-sidebar-fold) | 0 | 2026-12-01 | 2026-12-02 | Collapsible workspace/session sidebar for DeepSeek Harness: recent-three folding, a global pinned-session section, pin-able workspaces, and folded-away status dots raised onto visible workspace rows. Source fork of @deepseek-ai/dsh-client-ui-workspace. |
| 300 | [TrLover1029/dsh-client-ui-skin-crimson-classroom](https://github.com/TrLover1029/dsh-client-ui-skin-crimson-classroom) | 0 | 2026-12-01 | 2026-12-02 | dsh-client-ui-skin-crimson-classroom插件 |
| 301 | [TyroneXie/dsh-retry](https://github.com/TyroneXie/dsh-retry) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness plugin: retry or edit any earlier message in place — rewind and resend with one click, optional workspace file restore |
| 302 | [UltraREX/dsh-chat-cost](https://github.com/UltraREX/dsh-chat-cost) | 0 | 2026-11-30 | 2026-12-02 | DeepSeek Harness plugin: per-turn and session CNY cost (official peak/off-peak prices), fully local |
| 303 | [UmbrellaZG-2/DSH-theme-deepsea](https://github.com/UmbrellaZG-2/DSH-theme-deepsea) | 0 | 2026-11-30 | 2026-12-02 | dsh客户端美化主体 |
| 304 | [vanyima/dsh-answer-book](https://github.com/vanyima/dsh-answer-book) | 0 | 2026-12-02 | 2026-12-02 | 一本住在 DSH 右下角的答案之书：203 条答案、108 种口吻、随机漫画拟声词。 |
| 305 | [veritaswiki/dsh-sidebar-fold](https://github.com/veritaswiki/dsh-sidebar-fold) | 0 | 2026-11-10 | 2026-12-02 | Maintenance mode. Folds the DSH sidebar plugin entries into one Plugins row: an inline arrow folds or unfolds them, the group collapses itself after an idle delay, and a settings page picks which entries join it. Display-only, icon rail untouched. |
| 306 | [ViCrack/dsh-effort-on-switch](https://github.com/ViCrack/dsh-effort-on-switch) | 0 | 2026-12-02 | 2026-12-02 | 在 DeepSeek Harness 中切换模型时，自动选该模型支持的最高思考档，记住每个提供方和模型的手选档位。 |
| 307 | [w15800974-debug/dsh-persian-rtl](https://github.com/w15800974-debug/dsh-persian-rtl) | 0 | 2026-12-01 | 2026-12-02 | فارسی‌ساز و راست‌چین‌ساز DeepSeek Harness — Persian localization &amp; RTL plugin |
| 308 | [white-gamerzzz/dsh-agent-team-autonomy](https://github.com/white-gamerzzz/dsh-agent-team-autonomy) | 0 | 2026-11-12 | 2026-12-02 | 多 Agent / 多仓库编排层：一个仓库一个项目主管（Agent 或 Bot）——台账、worktree 副本、机器门与独立审校、合并闸、主管记忆锚点、现场看板、跨会话投递。 |
| 309 | [Witty-Ming/dsh-pin-workspaces](https://github.com/Witty-Ming/dsh-pin-workspaces) | 0 | 2026-12-01 | 2026-12-02 | Pins workspaces to the top of the DSH sidebar and reorders the rest by recent activity. |
| 310 | [Witty-Ming/dsh-restart-app](https://github.com/Witty-Ming/dsh-restart-app) | 0 | 2026-12-01 | 2026-12-02 | Adds a Restart button to the DSH desktop title bar, next to Edit, that restarts the whole desktop app after a confirmation. |
| 311 | [WolfeOvO/dsh-deepseek-pricing](https://github.com/WolfeOvO/dsh-deepseek-pricing) | 0 | 2026-12-02 | 2026-12-02 | Official DeepSeek API pricing and per-session cost estimate inside DeepSeek Harness. |
| 312 | [WolfeOvO/dsh-session-overview](https://github.com/WolfeOvO/dsh-session-overview) | 0 | 2026-12-02 | 2026-12-02 | Read-only session overview tab for DeepSeek Harness: status, token usage, context occupancy, timing, and the turn timeline. |
| 313 | [write31bug/dsh-token-usage-board](https://github.com/write31bug/dsh-token-usage-board) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness (DSH) plugin: local token usage dashboard — cached/uncached tokens, cache hit rate, CNY cost estimation (peak/off-peak), heatmap, per-account and per-model breakdown. |
| 314 | [WuCheng-cn/dsh-theme-rhine-lab](https://github.com/WuCheng-cn/dsh-theme-rhine-lab) | 0 | 2026-12-02 | 2026-12-02 | 莱茵生命风格的非官方 DSH 主题，带动态 3D ∞ 纸带、磨砂玻璃界面和明暗模式。 |
| 315 | [wxsimon2022/dsh-metaontic-image](https://github.com/wxsimon2022/dsh-metaontic-image) | 0 | 2026-08-13 | 2026-12-02 | Minqin Go backend service |
| 316 | [WYGHS6/dsh-session-keeper](https://github.com/WYGHS6/dsh-session-keeper) | 0 | 2026-10-18 | 2026-12-02 | 会话管理 for DeepSeek Harness: workspace-scoped category trees, drag reordering, pinning, an archive section and a reversible delete bin. |
| 317 | [wyhgoodjob/dsh-gloss](https://github.com/wyhgoodjob/dsh-gloss) | 0 | 2026-12-02 | 2026-12-02 | Contextual word glosses for DeepSeek Harness: select text, understand it in context, hear it, and keep a glossary. |
| 318 | [xexxw/VideoClue](https://github.com/xexxw/VideoClue) | 0 | 2026-12-01 | 2026-12-02 | Local video and audio transcripts with timestamped FTS5 search, local Qwen3-ASR, Web UI, and multi-agent MCP server. |
| 319 | [xgame1024/dsh-my-whale-ai](https://github.com/xgame1024/dsh-my-whale-ai) | 0 | 2026-12-02 | 2026-12-02 | Whale persona preset for DeepSeek Harness — persona library plus persona switching and management tools. |
| 320 | [XGuai-S/dsh-regression-guard](https://github.com/XGuai-S/dsh-regression-guard) | 0 | 2026-12-01 | 2026-12-02 | DeepSeek Harness plugin: global functional-chain regression rules + engineering-change-review skill. 防止 AI 改代码时丢失已有功能。 |
| 321 | [xiaobaga281/dsh-goal-iteration](https://github.com/xiaobaga281/dsh-goal-iteration) | 0 | 2026-12-01 | 2026-12-02 | DSH 目标自迭代插件：锚点逐字不改，轮末由独立验证器对照锚点审计，通过才收工、未通过自动续轮。 · Goal self-iteration for DeepSeek Harness: verbatim anchor, per-round independent verifier, auto-continue until it passes. |
| 322 | [xiaomanla2026/dsh-xiaoman-sing](https://github.com/xiaomanla2026/dsh-xiaoman-sing) | 0 | 2026-11-29 | 2026-12-02 | 在 DeepSeek Harness 里学唱歌：一句话点歌，B 站/本地音源 → 分离 → 换声成你的音色 → 混音出歌。一键装好 GPU 环境（NVIDIA CUDA / AMD ROCm），插件内训 DDSP-SVC 6.3 音色。 |
| 323 | [xiaomanla2026/dsh-xiaoman-sing-qq](https://github.com/xiaomanla2026/dsh-xiaoman-sing-qq) | 0 | 2026-11-29 | 2026-12-02 | 让 QQ 群一句话点歌：接 dsh-xiaoman-sing 学歌，学完把翻唱直接发到群里 |
| 324 | [Xie-ZJY/dsh-go-wb-credit](https://github.com/Xie-ZJY/dsh-go-wb-credit) | 0 | 2026-12-01 | 2026-12-02 | dsh-go 原生插件：在手机 App 里看 WorkBuddy 国内/国际积分、积分包与可用免费模型，并切换优先账号 |
| 325 | [xinhang725-code/dsh-commandcode](https://github.com/xinhang725-code/dsh-commandcode) | 0 | 2026-12-01 | 2026-12-02 | Command Code provider plugin for DeepSeek Harness with :free model routing, multi-account failover, local usage ledger, ZDR, and 7-tab Web console |
| 326 | [xinyangGL/dsh-http-request-visual](https://github.com/xinyangGL/dsh-http-request-visual) | 0 | 2026-12-02 | 2026-12-02 | DeepSeek Harness 的可视化 HTTP 接口台：命名接口、环境变量、断言、流程、用例/套件、报告与右侧栏实时证据；8 个 agent 工具与人共用同一条发送链路。 |
| 327 | [xty13114150041/dsh-agy-bridge](https://github.com/xty13114150041/dsh-agy-bridge) | 0 | 2026-11-25 | 2026-12-02 | A UI bridge (not a reverse proxy) that lets the official Antigravity CLI (agy) run as a conversation window inside DeepSeek Harness, via the public ACP interface. |
| 328 | [xuanxiaoyu394955924/dsh-brevity](https://github.com/xuanxiaoyu394955924/dsh-brevity) | 0 | 2026-12-02 | 2026-12-02 | Terse reasoning and plain, readable replies for DeepSeek Harness |
| 329 | [xuduanfeng/dsh-go-layout-guard](https://github.com/xuduanfeng/dsh-go-layout-guard) | 0 | 2026-12-01 | 2026-12-02 | DSH 工作区布局守卫（layout-guard）：停止回合时检查被写进工作区根目录的文件，违规即提示。dsh-go 插件。 |
| 330 | [xuetianhao98/deepseek-harness-statistic](https://github.com/xuetianhao98/deepseek-harness-statistic) | 0 | 2026-12-01 | 2026-12-02 | Visualise DeepSeek Harness token usage: a rolling 120-day Git-style heatmap plus tabbed period totals and a per-model donut chart. |
| 331 | [xuhuawork/dsh-composer-predictions](https://github.com/xuhuawork/dsh-composer-predictions) | 0 | 2026-12-01 | 2026-12-02 | Re-engineered for DeepSeek Harness from Shen Xuhua's official Hermes Composer Predictions engine. Zero cache drift, click to edit, never auto-send. |
| 332 | [yangdw2024/dsh-plugin-marginalia](https://github.com/yangdw2024/dsh-plugin-marginalia) | 0 | 2026-11-30 | 2026-12-02 | Marginalia: Right-sidebar side-channel Q&amp;A plugin for DeepSeek Harness (DSH) |
| 333 | [yanxijian/dsh-ai-subtitle](https://github.com/yanxijian/dsh-ai-subtitle) | 0 | 2026-12-01 | 2026-12-02 | 日语视频转中日双语字幕的 DeepSeek Harness 插件：自带 ffmpeg/Python/Whisper 运行时，可编辑 cue 并导出 SRT \| Japanese video to bilingual JP/zh subtitles inside DeepSeek Harness: a self-installing ffmpeg + Python + Whisper runtime, cue editing and SRT export |
| 334 | [YE-LIGHT/dsh-branch-aside](https://github.com/YE-LIGHT/dsh-branch-aside) | 0 | 2026-11-30 | 2026-12-02 | 多子会话：从任意一条回答分叉出子会话，在右侧边栏继续追问，主对话不受影响。DeepSeek Harness 插件。 |
| 335 | [yekz/dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | 0 | 2026-11-30 | 2026-12-02 | DSH Pocket: DSH host plugin, settings page and local proxy. 给手机访问开一道本机入口：密码与限速、局域网与公网入口、移动端样式适配。 |
| 336 | [YohannHommet/dsh-scoped-rules](https://github.com/YohannHommet/dsh-scoped-rules) | 0 | 2026-12-01 | 2026-12-02 | Path-scoped Markdown rules for DeepSeek Harness agents: .agents/rules folders, loaded per directory and per touched file. |
| 337 | [yzptdzy0501/dsh-call-confirm](https://github.com/yzptdzy0501/dsh-call-confirm) | 0 | 2026-12-01 | 2026-12-02 | 调用确认：每次调用模型之前先弹窗问你一声，放行前还要算对一道随难度定档的数学题；只在上班时段拦，节假日不打扰。 |
| 338 | [yzz521/dsh-workbench](https://github.com/yzz521/dsh-workbench) | 0 | 2026-12-01 | 2026-12-02 | DSH 个人工作台（二开 fork，上游 Dely0/dsh-personal-workbench，MIT）：任务可归属到项目、未归属进收集箱；日历/任务/AI 澄清拆解/知识库/点子。 |
| 339 | [zealerFT/dsh-worktree-manager](https://github.com/zealerFT/dsh-worktree-manager) | 0 | 2026-12-02 | 2026-12-02 | 一个仓库可能有十几棵工作树，散落在不同目录。打开 DeepSeek Harness 会话顶部的 工作树 标签，就能看到这次对话涉及哪些项目、Agent 用过哪棵工作树，以及要在哪个目录启动服务。 |
| 340 | [zengooo230-ai/dsh-voice](https://github.com/zengooo230-ai/dsh-voice) | 0 | 2026-12-01 | 2026-12-02 | 给 DeepSeek Harness 每个会话一副嗓子 · a say tool with MiniMax TTS |
| 341 | [zgsgs/dsh-voice-desk](https://github.com/zgsgs/dsh-voice-desk) | 0 | 2026-12-01 | 2026-12-02 | Non-official desktop fork of dsh-voice for DeepSeek Harness: full-duplex ASR -&gt; LLM -&gt; TTS with an explicit read-aloud service for plugins. |
| 342 | [Zhaoyan-September/dsh-mimo-kit](https://github.com/Zhaoyan-September/dsh-mimo-kit) | 0 | 2026-12-01 | 2026-12-02 | Single-key MiMo toolbox for DeepSeek Harness: ASR, TTS (voice clone), Batch API. |
| 343 | [zxrqqzz/dsh-pwsh-optimizer](https://github.com/zxrqqzz/dsh-pwsh-optimizer) | 0 | 2026-11-30 | 2026-12-02 | 用于dsh的powershell的命令的优化 |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 1Lry1/dsh-workbay
- 4Nz/dsh-agent-relay
- 58fly/dsh-ponytail-58fly
- a574676848/dsh-compaction-sticky-window
- Bao-qing/dsh-markdown-studio
- canarybuilds/dhs-connect
- canarybuilds/dsh-mobile-ui
- canarybuilds/dsh-web-search-zai
- DoFishCry/dsh-disk-cleaner
- Dreamaniax/dsh-syn-config
- elderbrotherofLanQinyu/dsh-tool-scope
- elegant01/dsh-wb-desk
- FuRongJun-1999/dsh-memory
- Hazen223/dsh-pocket-h5
- ILRI7512/dsh-autolearn
- JerryLiu369/agent-web-search
- jh76111/dsh-session-fork
- kam74515-boop/dsh-everything-oauth
- kam74515-boop/dsh-show-me-how-much
- krrpranav/dsh-split-view
- Lightfrom/dsh-restart-button
- lucky8197/dsh-code-smell
- lucky8197/dsh-doc-guard
- lucky8197/dsh-git-hygiene
- lucky8197/dsh-weekly-digest
- morlay/dsh-plugin
- mznxbcvsdc/dsh-shot-send
- NakamuraIA/dsh-plugin-speech
- Preference-cmd/dsh-antigravity
- Preference-cmd/dsh-mermaid
- pureheartrobotics/ai-os
- renjiegod/dsh-godbot
- staavanothanh/dsh-cbm
- staavanothanh/dsh-ecc
- terrywangcode/dsh-mermaid-web
- total-quality/dsh-total-quality-o1
- total-quality/dsh-total-quality-v3
- Vasyarot/dsh-wallet-ru
- Vasyarot/voice-audio-rus
- veritaswiki/skill-evolution
- wednesday-solutions/chime-scheduler
- wsnmm3/dsh-session-keeper
- xiaojiuop/dsh-c4d
- yuchenlogin/noname-dsh-plugin
- yuttfu/dsh-reprolab
- zhang-guo-wen/dsh-drawio
- zhang-guo-wen/dsh-memory
- zhang-guo-wen/dsh-ui-beautify
- zhang-guo-wen/dsh-web-design
- zhang-guo-wen/dsh-worktree
- zhizhuodemao/ai-reverse-resources
- ZIYIDONG/dsh-cs-research-workbench
