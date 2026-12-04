# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-04**
- 快照日期 / Snapshot date: **2026-12-04 (UTC)**
- 待审核 / Pending: **249**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **26**
- Star 异常增长 / Star-growth alerts: **6** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-03** / vs previous snapshot **2026-12-03**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **6**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) | 待审 / pending | 1001 | +42 | 98 | 16d | 待审高星 | 核准即榜 #36 |
| ⚠️ [superj0107/dsh-pojia](https://github.com/superj0107/dsh-pojia) | 待审 / pending | 162 | — | 57 | 7d | 待审高星 | 核准即榜 #195 |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 94192 | +661 | 2682 | 70d | 日增百星 | 日增 +661★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 11654 | +290 | 1287 | 1109d | 日增百星 | 日增 +290★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 18739 | +208 | 1860 | 206d | 日增百星 | 日增 +208★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 8826 | +102 | 132 | 109d | 日增百星 | 日增 +102★ |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `having5548/dsh-backup` → `CeruleanCode/dsh-backup` — owner changed — transfer needs review
- `ilovecnxx/dsh-camera` → `rushxai/dsh-camera` — owner changed — transfer needs review
- `JimLiu/open-artifact` → `openartifactsai/open-artifacts` — owner changed — transfer needs review
- `psyduck25/dsh-session-manager` → `Miopsyduck/dsh-session-manager` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [openartifactsai/open-artifacts](https://github.com/openartifactsai/open-artifacts) ⚠️ | 1001 | 2026-11-17 | 2026-12-04 | Open, agent- and model-agnostic artifacts, all saved locally as plain files — edit, comment on, and export slides, UI designs, design systems, whiteboards, sheets, dashboards, docs, and motion. |
| 2 | [superj0107/dsh-pojia](https://github.com/superj0107/dsh-pojia) ⚠️ | 162 | 2026-11-26 | 2026-12-04 | DeepSeek Harness 破甲融合包：宿主清洗 + 破甲内核双层合一，统一 /pojia 命令 |
| 3 | [LittleChenLiya/teamlead](https://github.com/LittleChenLiya/teamlead) | 68 | 2026-11-14 | 2026-12-04 | DeepSeek Harness plugin: one goal becomes parallel task lines across sessions. Progress, artifacts and the merged report stay in one conversation, and a run resumes after the host restarts. 给一句目标，拆成并行的任务线，最后汇总成一份结果。 |
| 4 | [ChenXY-dev/dsh-palm-plugin](https://github.com/ChenXY-dev/dsh-palm-plugin) | 22 | 2026-08-15 | 2026-12-04 | DSH 手机/外网远程访问插件：免配置公网隧道 + 局域网 HTTPS 直连 + 自定义公网链接/端口 + 微信机器人 |
| 5 | [499596849-jpg/arcdream-hub](https://github.com/499596849-jpg/arcdream-hub) | 15 | 2026-10-31 | 2026-12-04 | XINHU 数字中枢 v1.0.4：DSH 工具后端（文件/论文/小说/单线程聊天存档）+ 可选星云网页（MIT 开源） |
| 6 | [hldz-top/dsh-story-weaver](https://github.com/hldz-top/dsh-story-weaver) | 13 | 2026-09-10 | 2026-12-04 | Independent novel-writing plugin for DeepSeek Harness (DSH): 5-stage model routing, drama engine, anti-AI-tone review, and interactive HTML reading archive. |
| 7 | [Alexliwenhao/ai-shell-desktop](https://github.com/Alexliwenhao/ai-shell-desktop) | 9 | 2026-09-23 | 2026-12-04 | AI Shell Desktop — 基于 DeepSeek Harness 的跨平台桌面 AI Shell：SSH 终端、AI Agent、文件管理、插件生态与离线机器绑定 License。 |
| 8 | [lanshi17/dsh-pi](https://github.com/lanshi17/dsh-pi) | 4 | 2026-11-04 | 2026-12-04 | Terminal console for a running dsh agent — send a ticket, watch the executor, pick commands from a palette. |
| 9 | [xiaolong54/dsh-token-heatmap](https://github.com/xiaolong54/dsh-token-heatmap) | 4 | 2026-11-24 | 2026-12-04 | Token heatmap for the dsh web client: daily model token consumption as a month-by-month heatmap, plus the remaining quota of every connected coding plan. |
| 10 | [ada87/dsh-hello](https://github.com/ada87/dsh-hello) | 2 | 2026-11-18 | 2026-12-04 | Phone access for DeepSeek Harness (dsh): sessions, approvals, terminal, files, push. |
| 11 | [astrakhantseva/skills](https://github.com/astrakhantseva/skills) | 2 | 2026-12-03 | 2026-12-04 | Навыки DeepSeek Harness для оценки недвижимости |
| 12 | [Cra4z/dsh-pseudo-context](https://github.com/Cra4z/dsh-pseudo-context) | 2 | 2026-12-04 | 2026-12-04 | Lossless memory for DeepSeek Harness: every turn archived verbatim, recallable on demand. |
| 13 | [krfenz/dsh-aegis](https://github.com/krfenz/dsh-aegis) | 2 | 2026-12-04 | 2026-12-04 | Aegis 守门 · 给 DeepSeek Harness 的智能体工具调用加治理：高风险拦截、循环熔断、每轮 diff 审计、检查点、上下文构成。一个输入栏面板，无独立页面。English: governance panel for agent tool calls. |
| 14 | [Phoeky/dsh-kado-connect](https://github.com/Phoeky/dsh-kado-connect) | 2 | 2026-12-03 | 2026-12-04 | Connect the Kado API provider (https://api.kado.so/v1) to DeepSeek Harness with automatic stable safety_identifier injection, proxy fallback, and a Settings UI. |
| 15 | [provon/provon](https://github.com/provon/provon) | 2 | 2026-08-24 | 2026-12-04 | Security Gateway for Agents |
| 16 | [zhper-liang/automatic](https://github.com/zhper-liang/automatic) | 2 | 2026-12-03 | 2026-12-04 | Automatic task routing, Kanban, and file-first memory for DeepSeek Harness. |
| 17 | [benjiyaya/dsh-docindex-lite](https://github.com/benjiyaya/dsh-docindex-lite) | 1 | 2026-12-03 | 2026-12-04 | Text-only DocIndex for DeepSeek Harness: a local, vectorless RAG knowledge base for open-source text models. BM25 plus a reasoning walk over document trees, one SQLite file, a sidebar page with documents table and 3D knowledge graph. |
| 18 | [CeruleanCode/dsh-backup](https://github.com/CeruleanCode/dsh-backup) | 1 | 2026-09-25 | 2026-12-04 | Backup &amp; restore plugin for DeepSeek Harness: workspace, full conversations (byte-exact), attachments, settings and dsh-mnemon memory data in one zip |
| 19 | [CharlesChan1996/mentix](https://github.com/CharlesChan1996/mentix) | 1 | 2026-12-03 | 2026-12-04 | Invite a real person into your AI agent session. DeepSeek Harness plugin (@mentix/dsh) today, a server and more harness plugins next. |
| 20 | [CharliiKo/dsh-comsol-plugin](https://github.com/CharliiKo/dsh-comsol-plugin) | 1 | 2026-12-02 | 2026-12-04 | DeepSeek Harness bundle for COMSOL Multiphysics automation: cross-platform Java runner (Windows/macOS/Linux), model-card Java generator, server diagnostics, bundled comsol skill, and an optional COMSOL Simulation agent preset. |
| 21 | [DuffyChenug/skillscan-dsh](https://github.com/DuffyChenug/skillscan-dsh) | 1 | 2026-12-04 | 2026-12-04 | Save reusable workflows from DeepSeek Harness chats. 在 DSH 对话里保存做法、回顾历史并发现重复流程。 |
| 22 | [dx2020z/dsh-connect-tabbit](https://github.com/dx2020z/dsh-connect-tabbit) | 1 | 2026-12-03 | 2026-12-04 | Tabbit 浏览器的内置模型接入 DSH：导入登录态、多账号自动换号、免费 Default 兜底。 |
| 23 | [efef3/dsh-echo-guard](https://github.com/efef3/dsh-echo-guard) | 1 | 2026-12-04 | 2026-12-04 | Strips filler-word flooding from model-visible reasoning history (DSH plugin). |
| 24 | [Farrowen/dsh-gadget](https://github.com/Farrowen/dsh-gadget) | 1 | 2026-12-04 | 2026-12-04 | DSH plugin: per-session tool switch, prompt inspector, session notes, and draft refinement — four tabs under the composer. Zero runtime dependencies. |
| 25 | [feiwenyu07/knowledge-network](https://github.com/feiwenyu07/knowledge-network) | 1 | 2026-12-04 | 2026-12-04 | 把 DSH 会话画成可缩放的对话知识网络 · 右侧栏面板插件（P0/P1） |
| 26 | [handy-git/dsh-weather-effects](https://github.com/handy-git/dsh-weather-effects) | 1 | 2026-12-04 | 2026-12-04 | 按当前位置的实时天气，在 DSH 壁纸上叠加雨、雪、雾、雷暴等全屏特效 |
| 27 | [In-clude/dsh-lyrics-pa](https://github.com/In-clude/dsh-lyrics-pa) | 1 | 2026-11-28 | 2026-12-04 | Lyrics-像和人聊天一样自然的语音伙伴。 |
| 28 | [Infinity-cheng/dsh-prompt-editor](https://github.com/Infinity-cheng/dsh-prompt-editor) | 1 | 2026-12-03 | 2026-12-04 | DeepSeek Harness prompt editor plugin: streaming preview, reference-aware selection, Pro/Flash profiles, and deterministic fact checks. |
| 29 | [jclikegoodtea/dsh-parallel-tools](https://github.com/jclikegoodtea/dsh-parallel-tools) | 1 | 2026-11-30 | 2026-12-04 | Marks read-only pwsh/grep/glob calls concurrency-safe and shows per-batch scheduling |
| 30 | [jinlingfang-lab/dsh-memory-atlas](https://github.com/jinlingfang-lab/dsh-memory-atlas) | 1 | 2026-12-02 | 2026-12-04 | A memory atlas for DSH (DeepSeek Harness): inject a few dozen index rows each turn, follow the pointer to the full source. Event cards pull real events, plans and projects out of chat — chatter and emotion filtered. Local files only, no vectors, no network. Install: pnpm add dsh-memory-atlas |
| 31 | [kyle1154/dsh-wide-screen](https://github.com/kyle1154/dsh-wide-screen) | 1 | 2026-12-04 | 2026-12-04 | DSH 宽屏增强：自由字号、可拖动内容宽度与输入框高度 |
| 32 | [LabrotWOW/dsh-forge](https://github.com/LabrotWOW/dsh-forge) | 1 | 2026-12-04 | 2026-12-04 | Independent DeepSeek Harness builds with their own code, data and AI editor. |
| 33 | [leiqiankun/dsh-bento](https://github.com/leiqiankun/dsh-bento) | 1 | 2026-12-04 | 2026-12-04 | A bento panel for the DeepSeek Harness Web GUI: a to-do list, usage and status cards, a pomodoro timer and a note — every card draggable and removable, in Chinese, English or Japanese. |
| 34 | [liqihaoshuai/dsh-relay](https://github.com/liqihaoshuai/dsh-relay) | 1 | 2026-12-04 | 2026-12-04 | DSH 审核返修环插件：派活给子代理执行，另一个厂商的模型独立审核，不通过带驳回意见打回重做。 |
| 35 | [liuyue-feilengxue/dsh-session-artifact-folders](https://github.com/liuyue-feilengxue/dsh-session-artifact-folders) | 1 | 2026-11-18 | 2026-12-04 | 让每个会话的产物自动落进以会话标题命名的文件夹，会话之间互不混杂，整理和查找一目了然。 |
| 36 | [miluli-web/dsh-openkodo](https://github.com/miluli-web/dsh-openkodo) | 1 | 2026-12-03 | 2026-12-04 | OpenKoDo 专属接入、配额透视与多账号管理的 DeepSeek Harness 插件 |
| 37 | [Miopsyduck/dsh-session-manager](https://github.com/Miopsyduck/dsh-session-manager) | 1 | 2026-11-17 | 2026-12-04 | DeepSeek Harness 插件：单个会话删除、锁定保护、回收站缓冲与恢复 |
| 38 | [mzhz666/dsh-plugin-lingxi](https://github.com/mzhz666/dsh-plugin-lingxi) | 1 | 2026-11-30 | 2026-12-04 | 把 WPS 灵犀接入 DeepSeek Harness：14 个真实模型、原生工具调用、每日自动签到 |
| 39 | [PengheLiu/DshContextFlow](https://github.com/PengheLiu/DshContextFlow) | 1 | 2026-12-04 | 2026-12-04 | 指着改，不用描述着改 — the review layer for agent deliverables (DSH plugin). Markdown / PDF / Word / PPT / Excel / web review, annotations return to the conversation. |
| 40 | [QIAOYU-kyo/dsh-cothink-kusmio](https://github.com/QIAOYU-kyo/dsh-cothink-kusmio) | 1 | 2026-12-04 | 2026-12-04 | 辅助思辨-你的点子放大器：面向复杂争议的严格审议模式——论证地图、证据权重、竞争假设、对抗复核；迭代到能有相对成熟的结论。 |
| 41 | [Region541981/dsh-token-analytics](https://github.com/Region541981/dsh-token-analytics) | 1 | 2026-12-04 | 2026-12-04 | Token and usage analytics dashboard for DeepSeek Harness: KPI cards, spend chart, models and providers, top sessions, cache structure, filterable journal with paging, light and dark theme support. |
| 42 | [shalockcurry-sketch/dsh-floating-board](https://github.com/shalockcurry-sketch/dsh-floating-board) | 1 | 2026-12-04 | 2026-12-04 | DSH 全域桌面悬浮看板：总览、实时对话、工作台、任务与插件 |
| 43 | [sujingkpo/dsh-smart-compact](https://github.com/sujingkpo/dsh-smart-compact) | 1 | 2026-12-04 | 2026-12-04 | DSH Cordis 插件：面向长对话多主题场景的分级上下文压缩（L0–L3、增量检查点、自适应封顶交接） |
| 44 | [summertig/dsh-quick-restart](https://github.com/summertig/dsh-quick-restart) | 1 | 2026-11-28 | 2026-12-04 | DSH 快速重启按钮：完全退出→自动重开→浏览器自动回连新地址 |
| 45 | [TheoiNabiy/godot-docs-dsh-plugin](https://github.com/TheoiNabiy/godot-docs-dsh-plugin) | 1 | 2026-10-16 | 2026-12-04 | DSH plugin: offline official Godot documentation as agent tools - ranked search, class/member/enum lookup, and API checks against the engine version the project really uses. \| 把本地 Godot 官方文档变成 DSH 的离线文档工具链。 |
| 46 | [unknown3310v0/dsh-share-html](https://github.com/unknown3310v0/dsh-share-html) | 1 | 2026-11-27 | 2026-12-04 | Export a DSH session as one self-contained offline HTML file that reproduces the original conversation: image thumbnails, per-turn folding, click-to-preview file diffs. Zero scripts, zero network requests. |
| 47 | [vibeinging/dsh-neigong](https://github.com/vibeinging/dsh-neigong) | 1 | 2026-11-30 | 2026-12-04 | 内功台 (DSH Neigong) — 企业私有化 AI 智能体系统：零改源码接入传统 ERP/费控/CRM，单二进制纯离线可部署，密钥不出内网。Enterprise private AI agent system connecting every legacy system. |
| 48 | [VietDo1804/Ceulen-DSH](https://github.com/VietDo1804/Ceulen-DSH) | 1 | 2026-11-06 | 2026-12-04 | The only one plugin for your Deepseek Harness |
| 49 | [wailinsama/wailinsama-AI-](https://github.com/wailinsama/wailinsama-AI-) | 1 | 2026-12-03 | 2026-12-04 | 划选即解释，解释即档案，档案可复习 |
| 50 | [xiaochouxia11/dsh-input-assistant](https://github.com/xiaochouxia11/dsh-input-assistant) | 1 | 2026-12-04 | 2026-12-04 | 输入助手 · Input Assistant for DeepSeek Harness: native references, input history, and local completion |
| 51 | [xsfnb/dsh-conversation-recycle-bin](https://github.com/xsfnb/dsh-conversation-recycle-bin) | 1 | 2026-12-04 | 2026-12-04 | A DSH plugin that sends local conversations to a 7-day recycle bin — restore any time, permanent deletion after. 把 DSH 对话删进 7 天回收站。 |
| 52 | [YuaXan/dsh-markdown-render-plus](https://github.com/YuaXan/dsh-markdown-render-plus) | 1 | 2026-12-04 | 2026-12-04 | A DSH Web plugin that brings Kramdown-style HTML and Mermaid support to Markdown file previews. |
| 53 | [yuwang/dsh-draft-keepalive](https://github.com/yuwang/dsh-draft-keepalive) | 1 | 2026-12-03 | 2026-12-04 | Keeps the images and files you pasted into a conversation but have not sent yet when you switch to another conversation and come back. |
| 54 | [zhsilent0035/dsh-voyage-theme](https://github.com/zhsilent0035/dsh-voyage-theme) | 1 | 2026-12-02 | 2026-12-04 | Space voyage theme for DeepSeek Harness — reasoning effort as orbital altitude (远航太空主题插件) |
| 55 | [zjy365/dsh-douyin-open-cli](https://github.com/zjy365/dsh-douyin-open-cli) | 1 | 2026-12-04 | 2026-12-04 | Douyin Open CLI connector plugin for DeepSeek Harness (dsh): managed CLI installation, QR account login, skills &amp; tools |
| 56 | [2020init/dsh_chinese_chess](https://github.com/2020init/dsh_chinese_chess) | 0 | 2026-12-03 | 2026-12-04 | Chinese chess for DeepSeek Harness — play a local Pikafish engine, unlimited free undo. |
| 57 | [2426770445/dsh-thinking-translation](https://github.com/2426770445/dsh-thinking-translation) | 0 | 2026-12-04 | 2026-12-04 | Translates the expanded reasoning text in place, in DeepSeek Harness. 把展开的思考正文就地翻译成中文。 |
| 58 | [881047/dsh-autopilot](https://github.com/881047/dsh-autopilot) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness skill and plugin: keep multi-step tasks moving to delivery instead of stopping to propose next steps or wait for a decision. |
| 59 | [a88le/dsh-keepawake](https://github.com/a88le/dsh-keepawake) | 0 | 2026-12-04 | 2026-12-04 | Keep DeepSeek Harness running after the lock screen: choose whether Windows may sleep, hold a real power request, and see whether it actually took effect. |
| 60 | [adsorgcn/dsh-plugin-media-timeline](https://github.com/adsorgcn/dsh-plugin-media-timeline) | 0 | 2026-12-04 | 2026-12-04 | 本机出片 for DeepSeek Harness - iLang DSH 工具包的官方插件：一句话在本机出一条竖版短片，带请求与判决 |
| 61 | [ahmedtohamy1/dsh-commandcode-deepseek](https://github.com/ahmedtohamy1/dsh-commandcode-deepseek) | 0 | 2026-12-04 | 2026-12-04 | Command Code DeepSeek as a first-class DeepSeek Harness provider route, with stream repair for dropped finish signals. |
| 62 | [AiLi1337/dsh-plugin-swarm](https://github.com/AiLi1337/dsh-plugin-swarm) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness (DSH) plugin adapting Antigravity /swarm multi-agent orchestration (shared @mention board, git worktree isolation, live model switching, right-sidebar Swarm UI) |
| 63 | [aizhawai/dsh-session-cost-foraliyun](https://github.com/aizhawai/dsh-session-cost-foraliyun) | 0 | 2026-12-03 | 2026-12-04 | 输入框下方的会话费用徽标：按阿里云百炼峰谷价目实时估算，主会话与子 agent 分开算，价目可自定义。 |
| 64 | [Aj-LLY/dsh-relocate](https://github.com/Aj-LLY/dsh-relocate) | 0 | 2026-12-04 | 2026-12-04 | Move DSH workspaces and sessions to a new path in another DSH home: copy, verify, rollback. |
| 65 | [Alice-P197/dsh-xiaomi-home](https://github.com/Alice-P197/dsh-xiaomi-home) | 0 | 2026-12-03 | 2026-12-04 | Xiaomi Home control plugin for DeepSeek Harness: QR login, LAN auto-discovery, miIO device control, camera live/snapshot/record. Privacy-hardened. |
| 66 | [amvchillsad/dsh-file-integrity-check](https://github.com/amvchillsad/dsh-file-integrity-check) | 0 | 2026-11-30 | 2026-12-04 | DeepSeek Harness plugin: restores the Medium integrity label in place of Low Integrity, so .exe files built with PyInstaller can create their temporary directory again. |
| 67 | [amvchillsad/dsh-live-wallpaper](https://github.com/amvchillsad/dsh-live-wallpaper) | 0 | 2026-11-30 | 2026-12-04 | DeepSeek Harness plugin: puts your own image, GIF animation or looping video behind the whole app and makes the interface see-through, so the background is actually visible. |
| 68 | [AnthonyMura/dsh-system-monitor](https://github.com/AnthonyMura/dsh-system-monitor) | 0 | 2026-12-04 | 2026-12-04 | Live system resource monitor for DeepSeek Harness: sidebar strip, System Monitor tab, composer pill, and system_stats agent tool — RAM, CPU, per-GPU VRAM/temp/util/power (NVIDIA) |
| 69 | [Aoligei43211/dsh-customizer](https://github.com/Aoligei43211/dsh-customizer) | 0 | 2026-11-30 | 2026-12-04 | Ships the dsh-customize agent skill: package a DSH setup into a bundle, deploy someone else's bundle, or design a new one. |
| 70 | [API4ward/ClaudeWorkspaceDSH](https://github.com/API4ward/ClaudeWorkspaceDSH) | 0 | 2026-12-04 | 2026-12-04 | Claude Code workspace for developing DeepSeek Harness (DSH) plugins — /create /resume /build skills, in-tree builds against a chosen DSH release, annotated cheat sheet, calculator demo. 用 Claude Code 开发 DSH 插件的工作间。 |
| 71 | [API4ward/dsh-calc](https://github.com/API4ward/dsh-calc) | 0 | 2026-12-04 | 2026-12-04 | Calculator plugin for DeepSeek Harness: a calculator page the agent can read and change via @calc. |
| 72 | [argszero/dsh-skill-duplicate-guard](https://github.com/argszero/dsh-skill-duplicate-guard) | 0 | 2026-12-04 | 2026-12-04 | dsh plugin: drop the second copy of a skill body when the Host and a preset both mount tool-skill |
| 73 | [artknghts/dsh-restart](https://github.com/artknghts/dsh-restart) | 0 | 2026-12-04 | 2026-12-04 | 让 AI 自己重启自DSH：注册 restart_dsh 工具，命令行卡死时或插件安装后不必手动重启DSH。 |
| 74 | [Asukahimi/dsh-computer-use](https://github.com/Asukahimi/dsh-computer-use) | 0 | 2026-12-01 | 2026-12-04 | Windows MCP server for DeepSeek Harness: window capture, UI Automation, and desktop input control |
| 75 | [Asukahimi/dsh-dania-theme](https://github.com/Asukahimi/dsh-dania-theme) | 0 | 2026-10-16 | 2026-12-04 | \[DEPRECATED\] Character theme template for DeepSeek Harness Desktop. Superseded by Asukahimi/dsh-nier-theme. Code MIT, bring your own artwork. |
| 76 | [Asukahimi/dsh-nier-theme](https://github.com/Asukahimi/dsh-nier-theme) | 0 | 2026-12-01 | 2026-12-04 | DSH Desktop theme: Nier from Granblue Fantasy (not NieR:Automata). Palette + wallpaper + stickers + animated mascot. |
| 77 | [Asukahimi/dsh-quote](https://github.com/Asukahimi/dsh-quote) | 0 | 2026-10-22 | 2026-12-04 | DSH 引用回答插件：给每条回答加引用按钮，把完整正文以 &gt; 引用块预填进输入框 |
| 78 | [AwenJackson/dsh-image-gen](https://github.com/AwenJackson/dsh-image-gen) | 0 | 2026-12-04 | 2026-12-04 | Image generation inside DeepSeek Harness chat: an on/off pill, a generate_image tool for any OpenAI Images compatible endpoint, images written into the workspace, and a running usage total. |
| 79 | [ayu-node/dsh-plugin-antigravity-acp](https://github.com/ayu-node/dsh-plugin-antigravity-acp) | 0 | 2026-12-04 | 2026-12-04 | Connect Google Antigravity models to DeepSeek Harness (DSH) via official agy acp — GUI multi-account switching, status bar metrics, and built-in agy-fast batch tools. |
| 80 | [BeetMan/dsh-kimi-coding-models](https://github.com/BeetMan/dsh-kimi-coding-models) | 0 | 2026-11-22 | 2026-12-04 | DeepSeek Harness plugin for Kimi Coding model synchronization and subscription quota |
| 81 | [BVCDFRTYUJM/dsh-requirements-checklist](https://github.com/BVCDFRTYUJM/dsh-requirements-checklist) | 0 | 2026-12-04 | 2026-12-04 | A list for agent to know better what you need , enable users to better express their needs while ensuring no information is overlooked; address the issue of users failing to provide detailed information. |
| 82 | [bxwyku/dsh-plugin-douyin](https://github.com/bxwyku/dsh-plugin-douyin) | 0 | 2026-12-04 | 2026-12-04 | Douyin OpenAPI tools for DeepSeek Harness: 10 MCP tools over the official douyin-open-cli |
| 83 | [canik11/dsh-client-violet-grid](https://github.com/canik11/dsh-client-violet-grid) | 0 | 2026-12-04 | 2026-12-04 | dsh数码风格主题插件 |
| 84 | [Carvyo/dsh-group-mode](https://github.com/Carvyo/dsh-group-mode) | 0 | 2026-12-03 | 2026-12-04 | 在 DSH 中用群聊式频道和任务单组织多会话协作。 |
| 85 | [charlie-captain/dsh-feishu-bot](https://github.com/charlie-captain/dsh-feishu-bot) | 0 | 2026-12-04 | 2026-12-04 | 飞书 / Lark 远程控制 DeepSeek Harness（DSH），支持会话管理、动态状态卡片、审批与提问交互、文件收发和模型切换，通过 WebSocket 长连接接入，无需公网回调服务。 |
| 86 | [chenhao6682108/dsh-skill-xiaohongshu-publish](https://github.com/chenhao6682108/dsh-skill-xiaohongshu-publish) | 0 | 2026-12-04 | 2026-12-04 | Xiaohongshu (RedNote) note publishing toolkit for DSH: publish notes from your local Chrome via opencli Browser Bridge, with draft confirmation, review handling and comments. |
| 87 | [codeloki15/deepseek_SCP](https://github.com/codeloki15/deepseek_SCP) | 0 | 2026-12-04 | 2026-12-04 | SCP (Systems Communication Protocol): let your other systems hand DeepSeek Harness a task and get the result back. One queue, router and MCP server between your apps. |
| 88 | [Cofallen/dsh-pet-adhere](https://github.com/Cofallen/dsh-pet-adhere) | 0 | 2026-12-04 | 2026-12-04 | dsh-pet修改版，增加吸附和通知任务进程功能。 |
| 89 | [comoror/dsh-lights](https://github.com/comoror/dsh-lights) | 0 | 2026-12-03 | 2026-12-04 | Always-on-top status strip for DeepSeek Harness: one light per Session — running, waiting, done, error. |
| 90 | [crg64st5y6-beep/dsh-chajian-ch](https://github.com/crg64st5y6-beep/dsh-chajian-ch) | 0 | 2026-11-16 | 2026-12-04 | Study desk for DeepSeek Harness: read PDFs in the right Sidebar with highlights, notes and end-of-class annotations. |
| 91 | [cyc-uxt/dsh-ghost-completion-modular](https://github.com/cyc-uxt/dsh-ghost-completion-modular) | 0 | 2026-11-08 | 2026-12-04 | DSH 输入框幽灵补全插件 · 模块化重构版（src/server 16 模块 + src/client 11 模块 + 共享引擎，npm test 78 条 + 架构守卫） |
| 92 | [danlinyu/MantaMeter](https://github.com/danlinyu/MantaMeter) | 0 | 2026-12-04 | 2026-12-04 | A DeepSeek Harness dock for token usage, provider quotas, and per-round model costs. |
| 93 | [Dclef/dsh-cursor-acp](https://github.com/Dclef/dsh-cursor-acp) | 0 | 2026-12-03 | 2026-12-04 | DeepSeek Harness 原生 Cursor CLI ACP 模型提供方：按 family 聚合模型+真实推理档位、私有 loopback MCP 工具桥、多账号与周期额度，自带 Host 自有 HTTP 设置面板 |
| 94 | [dcoupe/dsh-weknora-kb](https://github.com/dcoupe/dsh-weknora-kb) | 0 | 2026-11-30 | 2026-12-04 | Weknora knowledge-base plugin for DeepSeek Harness |
| 95 | [Demok123/dsh-strata-dashboard](https://github.com/Demok123/dsh-strata-dashboard) | 0 | 2026-12-04 | 2026-12-04 | Strata-style utilisation/efficiency gauge for the DeepSeek Harness (DSH) sidebar: per-GPU load, VRAM/KV, encode/decode tok/s, TTFT, MTP acceptance |
| 96 | [dong-victor/dsh-better-sidebar-starter](https://github.com/dong-victor/dsh-better-sidebar-starter) | 0 | 2026-08-20 | 2026-12-04 | npm springboot python 启动器 |
| 97 | [dong-victor/dsh-subagent-readonly](https://github.com/dong-victor/dsh-subagent-readonly) | 0 | 2026-11-30 | 2026-12-04 | dsh 子代理只读 |
| 98 | [drscrewdriver/dsh-skill-harbor](https://github.com/drscrewdriver/dsh-skill-harbor) | 0 | 2026-11-29 | 2026-12-04 | DSH 技能港湾面板：技能发现/遮蔽/审计/市场管理插件（规划见 .agents/plans/dsh-skill-harbor） |
| 99 | [eustin/just-enough-engineering](https://github.com/eustin/just-enough-engineering) | 0 | 2026-12-04 | 2026-12-04 | An agent skill that stops agents adding machinery you didn't ask for |
| 100 | [Everglow28/dsh-chat-mode](https://github.com/Everglow28/dsh-chat-mode) | 0 | 2026-12-04 | 2026-12-04 | DSH plugin: a Chat Mode toggle that keeps the agent out of your files unless you explicitly ask for file work. |
| 101 | [Everglow28/dsh-code-font](https://github.com/Everglow28/dsh-code-font) | 0 | 2026-12-04 | 2026-12-04 | DSH plugin: one-click code font-size control in the conversation composer, sharing the built-in code font preference. |
| 102 | [fictionking/dsh-running-theme](https://github.com/fictionking/dsh-running-theme) | 0 | 2026-12-04 | 2026-12-04 | 把 DSH 对话里的运行行换成小镇街景与 8 个 NPC（DSH 主题插件） |
| 103 | [FlyingPureGRoach/feiyugang](https://github.com/FlyingPureGRoach/feiyugang) | 0 | 2026-12-04 | 2026-12-04 | 说了完成就得验 —— 用程序约束deepseek大模型长任务漂移和摸鱼划水的 DSH 插件组 |
| 104 | [forever-fade/dsh-taskwall](https://github.com/forever-fade/dsh-taskwall) | 0 | 2026-12-04 | 2026-12-04 | Local-first sticky-note wall, Gantt, archive and trash task manager for DeepSeek Harness. |
| 105 | [FreemanHsu/dsh-nook](https://github.com/FreemanHsu/dsh-nook) | 0 | 2026-12-04 | 2026-12-04 | 角落里一个安静的小世界，陪着你干活 |
| 106 | [github-yousen/dsh-plugins](https://github.com/github-yousen/dsh-plugins) | 0 | 2026-12-04 | 2026-12-04 | Personal DeepSeek Harness plugins in one repository: browser control, novel writing, session bridge, model sync, task orchestration and quizzes. |
| 107 | [guanyihan-pixel/dsh-daily-brief](https://github.com/guanyihan-pixel/dsh-daily-brief) | 0 | 2026-12-04 | 2026-12-04 | 每日要闻：每天自动更新的国内 + 国际要闻，在 DSH 里一句话读完。 |
| 108 | [guanyihan-pixel/dsh-hands-off](https://github.com/guanyihan-pixel/dsh-hands-off) | 0 | 2026-12-04 | 2026-12-04 | A fourth permission preset for DeepSeek Harness: never ask inside the workspace, never widen it. 静默自主：界线之内不再问你，界线之外一步也不行。 |
| 109 | [Guillaume-Dx/poc-timon-public](https://github.com/Guillaume-Dx/poc-timon-public) | 0 | 2026-12-04 | 2026-12-04 | Timon is an Agentic Workstation who let you orchestrates all your AI agents in the same place |
| 110 | [haoranx98/dsh-agy-bridge](https://github.com/haoranx98/dsh-agy-bridge) | 0 | 2026-12-04 | 2026-12-04 | Zero-dependency unified DeepSeek Harness (DSH) plugin for taking over existing local Antigravity (agy acp) and ChatGPT App / Codex (codex app-server) sessions with history inspection, native approval/question cards, and IM bidirectional control. |
| 111 | [HatsuneMiku030/dsh-dotnet-skills](https://github.com/HatsuneMiku030/dsh-dotnet-skills) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness plugin: install the .NET team's agent skills (github.com/dotnet/skills) as DSH skills, with a sidebar manager page. |
| 112 | [HatsuneMiku030/dsh-skills-manager](https://github.com/HatsuneMiku030/dsh-skills-manager) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness plugin: manage every non-official skill — group tree, global/workspace scope, per-conversation picker. |
| 113 | [Hits-pano/dsh-wechat-typeset](https://github.com/Hits-pano/dsh-wechat-typeset) | 0 | 2026-12-02 | 2026-12-04 | 公众号排版：可视化编辑公众号文章，一键复制到微信编辑器（DSH 插件） |
| 114 | [hiyisen/dsh-plugin](https://github.com/hiyisen/dsh-plugin) | 0 | 2026-11-04 | 2026-12-04 | DSH 插件合集：dsh-downloader 资源下载（小红书/抖音/HLS/yt-dlp，DSH 左栏面板） |
| 115 | [HometownVoyager/dsh-antigravity](https://github.com/HometownVoyager/dsh-antigravity) | 0 | 2026-12-04 | 2026-12-04 | dsh-antigravity: local fork with dynamic model catalog, quota fallback and transport fixes for DeepSeek Harness |
| 116 | [icehomura/dsh-goals-overview](https://github.com/icehomura/dsh-goals-overview) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness Web plugin: floating goals overview with the serving profile, live goal timers, and a persisted archive of completed goals |
| 117 | [InariKun6604/dsh-work-memory](https://github.com/InariKun6604/dsh-work-memory) | 0 | 2026-12-03 | 2026-12-04 | 给干活用的记忆：记流水、按一条尺子提拔、用得着的不会淡忘。DSH 插件，纯 JSONL，零依赖。 |
| 118 | [Iophinie/dsh-peak-indicator](https://github.com/Iophinie/dsh-peak-indicator) | 0 | 2026-12-04 | 2026-12-04 | Час пик DeepSeek в поле ввода DeepSeek Harness: бейдж пикового и непикового тарифа API с расписанием по Пекину и праздниками Китая. |
| 119 | [jack242-vf/dsh-screen-recorder](https://github.com/jack242-vf/dsh-screen-recorder) | 0 | 2026-12-04 | 2026-12-04 | Screen recording skill for DeepSeek Harness: ffmpeg capture of the desktop, a region, or one window to an MP4 in the session workspace, plus a sidebar page. |
| 120 | [jasonbenw/dsh-sansheng-libu](https://github.com/jasonbenw/dsh-sansheng-libu) | 0 | 2026-12-04 | 2026-12-04 | Three Departments and Six Ministries — a multi-agent project-governance and PMP workspace for DeepSeek Harness (DSH) |
| 121 | [Jettlin927/dsh-safe-swarm](https://github.com/Jettlin927/dsh-safe-swarm) | 0 | 2026-12-04 | 2026-12-04 | Run 15-20 cheap AI coding agents in parallel with 0% file corruption: lock-free MVCC/OCC, AST contracts, Git worktree &amp; causal rollback for DeepSeek Harness |
| 122 | [jiangzairan/dsh-web-share-gate](https://github.com/jiangzairan/dsh-web-share-gate) | 0 | 2026-12-04 | 2026-12-04 | DSH 网页分享网关：多账号登录、每人独立工作区、界面裁剪与老手机适配的 DeepSeek Harness 插件 |
| 123 | [jiaodemao-prog/dsh-elemental-table](https://github.com/jiaodemao-prog/dsh-elemental-table) | 0 | 2026-12-03 | 2026-12-04 | Map the DSH model directory to a selector for the periodic table of elements |
| 124 | [jiaosenvip/dsh-im](https://github.com/jiaosenvip/dsh-im) | 0 | 2026-12-04 | 2026-12-04 | 把微信和企业微信接入 DeepSeek Harness：在聊天里直接与 agent 对话，配置页支持扫码登录、凭据与默认模型。 |
| 125 | [jiaosenvip/dsh-menu](https://github.com/jiaosenvip/dsh-menu) | 0 | 2026-12-04 | 2026-12-04 | DSH 侧边栏菜单：一键重启/更新 DSH、批量更新插件、可编辑的自定义菜单（网址、程序、目录）。 |
| 126 | [jinyanjadeword/dsh-prompt-panel](https://github.com/jinyanjadeword/dsh-prompt-panel) | 0 | 2026-12-04 | 2026-12-04 | Read and edit a conversation's system prompt for DeepSeek Harness, section by section. |
| 127 | [jjff123/dsh-consultant](https://github.com/jjff123/dsh-consultant) | 0 | 2026-12-04 | 2026-12-04 | Second-opinion consultant for DeepSeek Harness: an independent advisor model reviews plans, drafts and conclusions before the agent commits. |
| 128 | [Kamidzu9/dsh-ambient-aurora](https://github.com/Kamidzu9/dsh-ambient-aurora) | 0 | 2026-11-05 | 2026-12-04 | Deep Scene — six atmospheric CSS backdrops, translucent surfaces and reduced-motion-aware drift for the DeepSeek Harness Web UI. |
| 129 | [kanbisennin/dsh-work-companion](https://github.com/kanbisennin/dsh-work-companion) | 0 | 2026-12-04 | 2026-12-04 | A work companion pet floating beside the composer card — whoever you want sits there. |
| 130 | [kcn771105/dsh-cachehit](https://github.com/kcn771105/dsh-cachehit) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness prompt cache 命中率插件：会话日志逐帧解码，miss 八类归因、目标倒推（99% 预算）、按路由命中率、折叠盈亏线。零依赖、只读、不发网络请求。 |
| 131 | [kenanzwx/dsh-panel-anchor-fix](https://github.com/kenanzwx/dsh-panel-anchor-fix) | 0 | 2026-12-04 | 2026-12-04 | 把 DSH 输入区下方「会话统计 / Token 用量 / 上下文已用」三个弹窗固定在输入栏上方，不再随对话滚动或窗口缩放漂移。Keeps the composer popovers anchored above the input bar. |
| 132 | [KINGs74/dsh-pet](https://github.com/KINGs74/dsh-pet) | 0 | 2026-11-21 | 2026-12-04 | DSH 常驻宠物浮层：petdex 宠物 / 任务结束提醒 / 全屏拖动 / 配置持久化 |
| 133 | [KortoiseK/Usage-Insights](https://github.com/KortoiseK/Usage-Insights) | 0 | 2026-12-04 | 2026-12-04 | dsh插件用于记录opencode订阅的余量 |
| 134 | [KostyaLin514/dsh-requirement-panel](https://github.com/KostyaLin514/dsh-requirement-panel) | 0 | 2026-12-04 | 2026-12-04 | 需求面板 + Git 状态标签：把每个 DSH 对话绑定到它的云效需求目录 |
| 135 | [krfenz/dsh-gongde](https://github.com/krfenz/dsh-gongde) | 0 | 2026-12-04 | 2026-12-04 | 赛博木鱼 · a cyber wooden fish for DeepSeek Harness: a merit counter in the composer dock. Knock for merit, climb the ranks, become a Buddha. English + Chinese, zero network. A purely-for-fun plugin. |
| 136 | [lfchen2017/dsh-github-market](https://github.com/lfchen2017/dsh-github-market) | 0 | 2026-12-04 | 2026-12-04 | DSH 插件市场 · Plugin marketplace for DeepSeek Harness：在 Plugins 页面浏览 GitHub topic dsh-plugin，搜索、排序并一键安装插件。 |
| 137 | [Lh1314-China/dsh-net-doctor](https://github.com/Lh1314-China/dsh-net-doctor) | 0 | 2026-12-04 | 2026-12-04 | Windows network diagnostics for DeepSeek Harness: gateway/DNS/TCP/Wi-Fi checks, DNS benchmark, and one-click DNS switch with UAC. |
| 138 | [LHGL0309/dsh-technical-bid-lite](https://github.com/LHGL0309/dsh-technical-bid-lite) | 0 | 2026-12-04 | 2026-12-04 | 施工技术标（施工组织设计）生成插件·公开精简版：出件方法论执行本 + SKILL 路由 + 引擎骨架，不含客户样本与证据库。 |
| 139 | [ligengxs/composer-snow](https://github.com/ligengxs/composer-snow) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness Web UI plugin: Antigravity-style snowfall, live top-edge snow drift accumulation, and corner ice frost on the chat composer. |
| 140 | [lijian-fighting/dsh-idea-line](https://github.com/lijian-fighting/dsh-idea-line) | 0 | 2026-12-04 | 2026-12-04 | Open DSH source references at a specific line in IntelliJ IDEA on Windows · IDEA 源码跳转 |
| 141 | [Liyun2613/dsh-plugin-sidebar-explorer](https://github.com/Liyun2613/dsh-plugin-sidebar-explorer) | 0 | 2026-12-04 | 2026-12-04 | Sidebar resource explorer for DeepSeek Harness: browse the session workspace from a right-sidebar tab. |
| 142 | [LokiBendi-Dev/dsh-n8n](https://github.com/LokiBendi-Dev/dsh-n8n) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness plugin: show your own n8n server as a sidebar entry inside DSH |
| 143 | [Lumid0uce/dsh-obsidian-prism](https://github.com/Lumid0uce/dsh-obsidian-prism) | 0 | 2026-12-04 | 2026-12-04 | Prism Optical UI &amp; Motion Suite for DeepSeek Harness (DSH) — community GPL-3.0 port inspired by Obsidian Prism with 4 optical themes, 9-brand reasoning effort sliders, WebGL2 physical context vial, and studio controls. |
| 144 | [Lyoko-Jeremie/dsh-ts-ls](https://github.com/Lyoko-Jeremie/dsh-ts-ls) | 0 | 2026-12-04 | 2026-12-04 | DSH Typescript Language Service |
| 145 | [makhukovdima-creator/dsh-deepseek-mascot](https://github.com/makhukovdima-creator/dsh-deepseek-mascot) | 0 | 2026-12-03 | 2026-12-04 | A whale companion for DeepSeek Harness: floats in the app window, sits on your Windows desktop, and reacts to what the session is doing. |
| 146 | [makhukovdima-creator/dsh-persistent-memory](https://github.com/makhukovdima-creator/dsh-persistent-memory) | 0 | 2026-12-03 | 2026-12-04 | Persistent memory for DeepSeek Harness: facts survive sessions, the agent gets remember/recall/forget, learned preferences live on a Profile page, and earlier sessions stay searchable. |
| 147 | [makhukovdima-creator/dsh-windows-dictation](https://github.com/makhukovdima-creator/dsh-windows-dictation) | 0 | 2026-12-03 | 2026-12-04 | Windows dictation and spoken replies for DeepSeek Harness: a mic button that starts voice typing (Win+H) and auto-sends, plus a speaker that reads the final answer aloud. |
| 148 | [manboking123/manbo1](https://github.com/manboking123/manbo1) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness (DSH) 合规调用 Google Antigravity (agy) 子智能体增强插件：支持可视化下拉选模、实时额度进度条 (agy usage)、换号助手与单工具动态切模 |
| 149 | [MarsZone/dsh-attachment-anchors](https://github.com/MarsZone/dsh-attachment-anchors) | 0 | 2026-12-03 | 2026-12-04 | DSH plugin: numbered text anchors for images pasted into the composer, plus a numbered strip for the draft attachments. |
| 150 | [MiaomiaozzzZZZ/dsh-chat-bubbles](https://github.com/MiaomiaozzzZZZ/dsh-chat-bubbles) | 0 | 2026-12-04 | 2026-12-04 | Speech-bubble tail and a right-side avatar for DSH user messages, centered on the first text line. |
| 151 | [micookie2/dsh-coding-plan-quota](https://github.com/micookie2/dsh-coding-plan-quota) | 0 | 2026-12-04 | 2026-12-04 | 订阅用量 · Coding Plan quota panel for DeepSeek Harness: GLM, MiniMax, Kimi Code, Volcengine Ark in a docked right-sidebar tab |
| 152 | [Mikasa1124/dsh-command](https://github.com/Mikasa1124/dsh-command) | 0 | 2026-12-03 | 2026-12-04 | Command palette for DeepSeek Harness — execute built-in actions, invoke slash commands, and jump to any message in the current session. · DSH 命令面板 |
| 153 | [MirrorSMS/mirrorsms-mcp](https://github.com/MirrorSMS/mirrorsms-mcp) | 0 | 2026-12-03 | 2026-12-04 | MirrorSMS: read SMS and verification codes from your own phone — remote MCP server docs, Home Assistant integration (HACS), Raycast extension, CLI |
| 154 | [monta-6969/dsh-native-pack](https://github.com/monta-6969/dsh-native-pack) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness (dsh) bundle: 会话导出为目录并复制路径、上下文压缩面板与轮末自动压缩、跨模式续接、空消息守卫。 |
| 155 | [mooremok/dsh-whalesong](https://github.com/mooremok/dsh-whalesong) | 0 | 2026-12-04 | 2026-12-04 | Whale-song completion sound for DeepSeek Harness — built-in synth whale call, or upload your own audio. |
| 156 | [Morpho0610/dsh-bilibili](https://github.com/Morpho0610/dsh-bilibili) | 0 | 2026-12-02 | 2026-12-04 | DSH插件：扫码登陆B站，点赞/评论/关注。 |
| 157 | [Morpho0610/dsh-media](https://github.com/Morpho0610/dsh-media) | 0 | 2026-11-29 | 2026-12-04 | DSH 插件：AI 生图与生视频（Cloudflare Workers AI + 智谱 CogVideoX），带设置页 |
| 158 | [Morpho0610/dsh-session-clean](https://github.com/Morpho0610/dsh-session-clean) | 0 | 2026-12-04 | 2026-12-04 | DSH 会话删除插件：面板/工具删除会话，清理存储、投影缓存与工作区索引，附残留巡检脚本 |
| 159 | [Morpho0610/dsh-tool-deepseek-balance](https://github.com/Morpho0610/dsh-tool-deepseek-balance) | 0 | 2026-11-25 | 2026-12-04 | DSH 插件：在会话中查询 DeepSeek 账户剩余 token 余额 |
| 160 | [MorseWayne/dsh-permission](https://github.com/MorseWayne/dsh-permission) | 0 | 2026-12-04 | 2026-12-04 | Tiered approvals for DeepSeek Harness: local rules, an independent model reviewer, and human confirmation. |
| 161 | [mostcat1992-code/dsh-phone-link](https://github.com/mostcat1992-code/dsh-phone-link) | 0 | 2026-12-04 | 2026-12-04 | 远程助手 - 通过手机 App 远程控制电脑端 DeepSeek Harness 会话的开源 DSH 插件 |
| 162 | [mycx123/dsh-cleanup-review](https://github.com/mycx123/dsh-cleanup-review) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness 侧栏清理插件：查看 30 天未聊天的会话和已登记的临时文件，预览后再清理。Windows 桌面版。 |
| 163 | [n8ndvjm86s-del/dsh-approval-enter](https://github.com/n8ndvjm86s-del/dsh-approval-enter) | 0 | 2026-12-04 | 2026-12-04 | Press Enter on any DSH approval prompt to choose Allow once. |
| 164 | [natgurlain/dsh-token-usage](https://github.com/natgurlain/dsh-token-usage) | 0 | 2026-12-04 | 2026-12-04 | Token usage for DeepSeek Harness: every session's tokens by day, model, project and session, from DSH's own logs |
| 165 | [Nheverivata/dsh-self-study](https://github.com/Nheverivata/dsh-self-study) | 0 | 2026-12-04 | 2026-12-04 | A self-study plugin for DeepSeek Harness: curriculum, sessions, quizzes, review — no scheduling, no streaks, no scores. |
| 166 | [pangh0928/dsh-sysline](https://github.com/pangh0928/dsh-sysline) | 0 | 2026-12-04 | 2026-12-04 | Live CPU, memory and temperature for DeepSeek Harness — a color-coded status line above the composer, tap the row for an anchored detail panel. |
| 167 | [papibaba/dsh-corgi-pet](https://github.com/papibaba/dsh-corgi-pet) | 0 | 2026-12-04 | 2026-12-04 | 嗨皮 · 桌面柯基：DeepSeek Harness 桌宠插件，感知 agent 状态，提醒喝水与久坐，带六种预渲染动作。 |
| 168 | [Paroca72/dsh-maestro](https://github.com/Paroca72/dsh-maestro) | 0 | 2026-11-27 | 2026-12-04 | Per-session extra working directories and a relay between the sessions of one workspace for DeepSeek Harness: the person grants directories and designates the hub, and the model hands a task to a sibling session and gets its answer back. |
| 169 | [PaysNatal/dsh-paddleOCR-local](https://github.com/PaysNatal/dsh-paddleOCR-local) | 0 | 2026-12-04 | 2026-12-04 | Local, private OCR for DeepSeek Harness powered by PaddleOCR-VL-1.8 GGUF: tools, settings UI, one-click model download (ModelScope/HuggingFace), furigana handling, bundled skill. |
| 170 | [PersistentJZH/dsh-memory-bond](https://github.com/PersistentJZH/dsh-memory-bond) | 0 | 2026-12-04 | 2026-12-04 | A local-first, layered memory plugin for DeepSeek Harness with cross-session recall, versioned memories, and source tracking — helping your agent remember what matters, understand you better, and work smarter. |
| 171 | [PiaoLeDePiao/dsh-github-lite](https://github.com/PiaoLeDePiao/dsh-github-lite) | 0 | 2026-12-04 | 2026-12-04 | 轻量 GitHub 仓库管理插件 for DSH-andriod ：为了解决现有插件无法在我的手机上管理github能写的而做的插件，功能包含建库、批量上传（含 .github）、下载 Actions 构建产物、删除文件、Release 发布 |
| 172 | [pilot1992/dsh-ascii-art](https://github.com/pilot1992/dsh-ascii-art) | 0 | 2026-12-04 | 2026-12-04 | ASCII art studio for DeepSeek Harness: image/video to character art, an in-GUI character-grid editor, and a materials library the agent can imitate. |
| 173 | [pilot1992/dsh-perf-monitor](https://github.com/pilot1992/dsh-perf-monitor) | 0 | 2026-12-04 | 2026-12-04 | Performance monitor for DeepSeek Harness: a floating live HUD plus agent tools that record a run into a p50/p95/p99 report. |
| 174 | [pilot1992/dsh-plugin-rescue](https://github.com/pilot1992/dsh-plugin-rescue) | 0 | 2026-12-04 | 2026-12-04 | Detect a plugin whose malformed tool schema breaks every model request, attribute it to a package, quarantine it and heal the conversation — for DeepSeek Harness. |
| 175 | [pilot1992/dsh-temp-files](https://github.com/pilot1992/dsh-temp-files) | 0 | 2026-12-04 | 2026-12-04 | Turn throwaway files into a confirmed cleanup step in DeepSeek Harness: the model marks them, you get asked, nothing is deleted without your yes and a policy check. |
| 176 | [Potato-AI0815/dsh-living-memory-mcp](https://github.com/Potato-AI0815/dsh-living-memory-mcp) | 0 | 2026-12-04 | 2026-12-04 | Zero-dependency SQLite Living Memory MCP bridge for DeepSeek Harness (DSH), Mistral Vibe CLI, Claude Code, Codex &amp; Cursor |
| 177 | [poyarkoff/dsh-plugins.rightbar-notifications](https://github.com/poyarkoff/dsh-plugins.rightbar-notifications) | 0 | 2026-12-03 | 2026-12-04 | Right-Sidebar notifications for DeepSeek Harness: pending approvals and questions, finished sessions, inline decisions and a left-Sidebar bell. |
| 178 | [promoteAI/dsh-deeptutor](https://github.com/promoteAI/dsh-deeptutor) | 0 | 2026-11-25 | 2026-12-04 | DeepSeek Harness 的 deeptutor 终身学习辅导插件 |
| 179 | [pt2262/dsh-topmost](https://github.com/pt2262/dsh-topmost) | 0 | 2026-12-04 | 2026-12-04 | Pin the DeepSeek Harness desktop window above all others from a session-header button. Windows desktop plugin: process-id window targeting, slot-based UI, remembered state. |
| 180 | [qhdhiman/dsh-workspace-scratch](https://github.com/qhdhiman/dsh-workspace-scratch) | 0 | 2026-11-25 | 2026-12-04 | 一个 DeepSeek Harness（DSH）插件：让 每次会话都在工作区根目录创建 .dsh 目录，把临时文件和记忆文件都收进去，工作区本身不再被污染。 |
| 181 | [QiNuoTu/dsh-codeidx](https://github.com/QiNuoTu/dsh-codeidx) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness plugin: codeidx local code index as 14 MCP tools for the AI, plus a live read-only Index panel (star map / swimlanes / timeline). Self-contained Windows x64 engine + embedding model; paste the repo URL into the DSH Plugins page to install. |
| 182 | [QinZiYin1108/dsh-fxiaoke-sharedev](https://github.com/QinZiYin1108/dsh-fxiaoke-sharedev) | 0 | 2026-12-04 | 2026-12-04 | 纷享销客 ShareDev 的 DeepSeek Harness 插件：让 AI 代理查看/编辑对象、字段、APL 代码与审批流/BPM/OneFlow 工作流定义 |
| 183 | [qiuyunhui666-sketch/dsh-bili-sid-bridge](https://github.com/qiuyunhui666-sketch/dsh-bili-sid-bridge) | 0 | 2026-12-04 | 2026-12-04 | billion-context × DS Bot ACP tool 404 bridge |
| 184 | [rainysummer-cn/dsh-explain-selection](https://github.com/rainysummer-cn/dsh-explain-selection) | 0 | 2026-12-04 | 2026-12-04 | Explain a selected passage in a floating side note - a DeepSeek Harness plugin. |
| 185 | [RevolutionLA-Bot/dsh-dream-skin](https://github.com/RevolutionLA-Bot/dsh-dream-skin) | 0 | 2026-12-03 | 2026-12-04 | DeepSeek Harness 换肤 / 壁纸 / 主题包插件 (dsh-plugin) — 8 套 Mirage 主题、每用户强调色、壁纸2.0、主题包导入导出/分享链接、收藏与随机，纯原生 token 系统实现。 |
| 186 | [RSLN-creator/dsh-plugins](https://github.com/RSLN-creator/dsh-plugins) | 0 | 2026-12-04 | 2026-12-04 | 自建 DeepSeek Harness 插件合集：code-explainer 与 preset-claude-code。 |
| 187 | [ruochen361/dsh-script-runner](https://github.com/ruochen361/dsh-script-runner) | 0 | 2026-12-04 | 2026-12-04 | 把本机脚本变成带参数表单的按钮：填参数、跑进程、实时看输出、保留可回放的运行记录——人和 agent 共用同一个 runner。 |
| 188 | [rushxai/dsh-camera](https://github.com/rushxai/dsh-camera) | 0 | 2026-10-25 | 2026-12-04 | DSH 插件：局域网手机扫码拍照/选图，手动确认后直接发进当前对话（多图一条消息，不自动发送）。LAN phone camera → DSH chat, manual review &amp; send. |
| 189 | [SAIL-Fang/dsh-side](https://github.com/SAIL-Fang/dsh-side) | 0 | 2026-12-04 | 2026-12-04 | dsh-margin: Codex-style sidebar forked chat, inline selection annotations, latest-message editing, and Cmd+F in-session search for DeepSeek Harness. |
| 190 | [Sauomore/dsh-hsh64](https://github.com/Sauomore/dsh-hsh64) | 0 | 2026-12-03 | 2026-12-04 | 本地上下文索引：接管上下文压缩，把原文编码进本机索引，可按词检索、定位并取回原句。 / Local context index for DeepSeek Harness — keep compacted history searchable; the index never enters the conversation. |
| 191 | [shaoCHSpring/dsh-plugin-vocal-remover](https://github.com/shaoCHSpring/dsh-plugin-vocal-remover) | 0 | 2026-12-04 | 2026-12-04 | Remove vocals or split stems inside the DSH chat through the MVSEP cloud API (DSH plugin, zero dependencies). |
| 192 | [shizukunatsuki/dsh-usage-prism](https://github.com/shizukunatsuki/dsh-usage-prism) | 0 | 2026-12-04 | 2026-12-04 | dsh 的侧边栏用量面板：token 用量、时间去向与逐模型性能，本日 / 本周 / 本月 / 本年四个尺度。只读本机会话日志。 |
| 193 | [shuning0128/dsh-voice-hotkey](https://github.com/shuning0128/dsh-voice-hotkey) | 0 | 2026-11-28 | 2026-12-04 | 为 DeepSeek Harness 语音输入提供键盘/鼠标触发，可选识别后自动发送。 |
| 194 | [silverwolf2me/dsh-memo](https://github.com/silverwolf2me/dsh-memo) | 0 | 2026-12-02 | 2026-12-04 | Lv.999魔改MEMO — 按需查 MEMO.md 的 DSH 插件：多词节级搜索、命中分布、标题过滤、自带使用规范与 CRLF 修复。基于 wonderandyou/dsh-memo 修改。 |
| 195 | [simadude/rag-gost-prototype](https://github.com/simadude/rag-gost-prototype) | 0 | 2026-11-13 | 2026-12-04 | dsh-gost — DSH-плагин проверки решений по ГОСТ/СТО (установка одной командой; под капотом RAG-граф на LangGraph) |
| 196 | [simons-jiang/dsh-data-window](https://github.com/simons-jiang/dsh-data-window) | 0 | 2026-11-23 | 2026-12-04 | A database window for DeepSeek Harness: reads the workspace's own Spring/Nacos config, browses instances, databases, tables and columns, and runs read-only SQL in one workbench per database. |
| 197 | [simons-jiang/dsh-ide-window](https://github.com/simons-jiang/dsh-ide-window) | 0 | 2026-11-17 | 2026-12-04 | DeepSeek Harness code workspace plugin: IDEA-style file tree, tabs and code view with LSP navigation. |
| 198 | [sleepy-zone/sleepy-character-lab](https://github.com/sleepy-zone/sleepy-character-lab) | 0 | 2026-12-01 | 2026-12-04 | Local-first character design studio for DeepSeek Harness: character cards, hair/outfit/shoe/pose asset libraries, and character renders. |
| 199 | [sparkjokerben/dsh-gooftoken-plugin](https://github.com/sparkjokerben/dsh-gooftoken-plugin) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness plugin: GoofToken OIDC login, one-click AI API setup, and per-session remote control |
| 200 | [sparkjokerben/dsh-proactive-compact](https://github.com/sparkjokerben/dsh-proactive-compact) | 0 | 2026-12-03 | 2026-12-04 | A DeepSeek Harness plugin that adds a proactive_compact tool for previewing context usage and compacting older history mid-turn. |
| 201 | [sssdex/dsh-zcode-memory](https://github.com/sssdex/dsh-zcode-memory) | 0 | 2026-12-04 | 2026-12-04 | ZCode/WorkBuddy file-memory bridge for DeepSeek Harness: index injection, memory_read/recall, save/update/delete, reindex (zero-dependency DSH plugin) |
| 202 | [sujc666/dsh2agy](https://github.com/sujc666/dsh2agy) | 0 | 2026-12-04 | 2026-12-04 | Drive your local Antigravity (agy) coding agent from DeepSeek Harness - streaming replies, visible tool calls, per-command approval, shared conversations, and a phone extension. |
| 203 | [szye2005/dsh-image-studio](https://github.com/szye2005/dsh-image-studio) | 0 | 2026-12-04 | 2026-12-04 | DSH 生图插件：GPT-image / Gemini Nano Banana 出图与改图，可视化面板、中转站与模型热切换、历史记录、省钱参数 |
| 204 | [tarry9110/dsh-antigravity-acp](https://github.com/tarry9110/dsh-antigravity-acp) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness plugin that uses Google Antigravity ACP as a model provider with DSH-owned tools, a loopback MCP bridge, subagent route guard and Settings UI. |
| 205 | [TheoiNabiy/godot-devkit-dsh](https://github.com/TheoiNabiy/godot-devkit-dsh) | 0 | 2026-12-04 | 2026-12-04 | Agent tools for Godot 4 from DeepSeek Harness: bounded runs, parse/build checks, and a live eval, screenshot and scene-tree bridge. |
| 206 | [thomasly/dsh-file-annotation](https://github.com/thomasly/dsh-file-annotation) | 0 | 2026-12-04 | 2026-12-04 | DSH plugin: annotate any file you are previewing (Markdown, text, code, PDF, Office), then hand the file path plus every quoted passage and comment to the agent in one message. |
| 207 | [thomasly/dsh-image-annotate](https://github.com/thomasly/dsh-image-annotate) | 0 | 2026-12-04 | 2026-12-04 | DSH image annotate plugin: draw on an image in the sidebar preview, then attach the annotated copy to your next message. |
| 208 | [Thunderunruly/port-lock](https://github.com/Thunderunruly/port-lock) | 0 | 2026-12-04 | 2026-12-04 | Pin one serial port (COM) and one network adapter per DeepSeek Harness session. |
| 209 | [Tong-yu-ha/dsh-intent-forge](https://github.com/Tong-yu-ha/dsh-intent-forge) | 0 | 2026-12-04 | 2026-12-04 | DSH 插件：一句模糊需求进去，几套能直接用的界面出来。插件自己当架构师、自己扮演用户挑刺，新手不用写提示词。 |
| 210 | [TOOOOOP/colophon](https://github.com/TOOOOOP/colophon) | 0 | 2026-12-03 | 2026-12-04 | Colophon（卷末）— local, token-free conclusion digests for DSH sessions |
| 211 | [ttxs69/dsh-trust-device](https://github.com/ttxs69/dsh-trust-device) | 0 | 2026-12-03 | 2026-12-04 | DSH web plugin: remote-access QR panel + sliding cookie renewal |
| 212 | [udstd0038/dsh-prompt-recall](https://github.com/udstd0038/dsh-prompt-recall) | 0 | 2026-11-29 | 2026-12-04 | Prompt history for the DeepSeek Harness composer: ArrowUp/ArrowDown recall previous prompts of the current conversation. |
| 213 | [ufoyangyang/dsh-cli-anything](https://github.com/ufoyangyang/dsh-cli-anything) | 0 | 2026-12-04 | 2026-12-04 | CLI-Hub tools and skill for DeepSeek Harness: find, install and run agent-native CLIs and drive curated CLI workflow matrices. |
| 214 | [ufoyangyang/dsh-forma](https://github.com/ufoyangyang/dsh-forma) | 0 | 2026-12-04 | 2026-12-04 | Forma 3D modeling tools and skill for DeepSeek Harness: build, check and export 3D parts and CAD files (GLB, STEP, STL, OBJ, 3MF, PNG, SVG) in-process via WASM. |
| 215 | [Vanlee0129/dsh-connect](https://github.com/Vanlee0129/dsh-connect) | 0 | 2026-12-04 | 2026-12-04 | Pair a phone with DeepSeek Harness over your own Cloudflare Tunnel |
| 216 | [w3c0929/dsh-web-search-tavily](https://github.com/w3c0929/dsh-web-search-tavily) | 0 | 2026-12-04 | 2026-12-04 | Tavily web search provider for DeepSeek Harness: registers the "tavily" backend for web_search — one REST call per search, no model turn and no DeepSeek balance — plus a Plugins page to store the API key. |
| 217 | [weijiafu14/hush-input](https://github.com/weijiafu14/hush-input) | 0 | 2026-12-04 | 2026-12-04 | Speak in a hush. Edit in place. Quiet open-office streaming voice input &amp; live context-aware Agentic editing for DeepSeek Harness. |
| 218 | [WilliamWuuu/dsh-threejs](https://github.com/WilliamWuuu/dsh-threejs) | 0 | 2026-12-01 | 2026-12-04 | A DeepSeek Harness plugin for creating editable Three.js scenes from natural-language descriptions. It scaffolds Vite projects, imports Poly Haven assets, checks object placement and walking paths, and renders clay and full-material previews from the same camera angles. |
| 219 | [WindowsNoEditor/dsh-plugin-deepseek-unrestricted](https://github.com/WindowsNoEditor/dsh-plugin-deepseek-unrestricted) | 0 | 2026-12-04 | 2026-12-04 | DSH switchable 「破甲」prompt plugin: a deepseek-unrestricted skill plus an always-on system-prompt section behind one toggle. Prompt text from wangjunjie92/deepseek-v4-pro-unrestricted (MIT). |
| 220 | [wocha-xiaoli/batch-video-workbench](https://github.com/wocha-xiaoli/batch-video-workbench) | 0 | 2026-12-04 | 2026-12-04 | DSH plugin: one-click oral-broadcast video workbench (script → storyboard → TTS → multi-track → 1080x1920 MP4) |
| 221 | [wysnaaC/dsh-gn-boot](https://github.com/wysnaaC/dsh-gn-boot) | 0 | 2026-12-04 | 2026-12-04 | GN-0000 startup animation for the DeepSeek Harness desktop app (Windows) |
| 222 | [wzqfwanj/dsh-session-comm](https://github.com/wzqfwanj/dsh-session-comm) | 0 | 2026-12-04 | 2026-12-04 | DSH 插件：给每个会话的输入框加「会话通信」入口，把提示词或当前会话上下文注入指定会话执行（Session Comm plugin for DeepSeek Harness） |
| 223 | [wzqfwanj/dsh-sidebar-workspace-groups](https://github.com/wzqfwanj/dsh-sidebar-workspace-groups) | 0 | 2026-12-04 | 2026-12-04 | DSH 插件：Web 侧边栏的手动工作区分组，可拖拽成组、整组收起展开（Workspace groups plugin for DeepSeek Harness） |
| 224 | [xacetr/dsh-composer-drawer](https://github.com/xacetr/dsh-composer-drawer) | 0 | 2026-12-04 | 2026-12-04 | Composer drawer for DeepSeek Harness — the composer's plugin chips collapse into one toggle button and expand into a single horizontally scrolling strip under the input row, while the input card turns frosted glass over the wallpaper and every native control stays exactly where it was. · DSH 输入框收纳条：插件芯片收成一个开关按钮，展开后在输入行下方铺成一条横向滚动条；输入卡透成毛玻璃，原生控件原位保留。 |
| 225 | [xiaojiuop/dsh-photoshop](https://github.com/xiaojiuop/dsh-photoshop) | 0 | 2026-12-04 | 2026-12-04 | Adobe Photoshop direct-connect plugin for DSH (COM/ExtendScript MCP bridge) |
| 226 | [XiaoZhuJing3764/dsh-daily-life](https://github.com/XiaoZhuJing3764/dsh-daily-life) | 0 | 2026-12-04 | 2026-12-04 | 每日生活：DSH 日记 / 账本 / 每日总结 / 明日计划插件。Daily life log plugin for DeepSeek Harness. |
| 227 | [xing-ye-cloud/dsh-auto-resend](https://github.com/xing-ye-cloud/dsh-auto-resend) | 0 | 2026-12-04 | 2026-12-04 | DSH 插件：模型请求失败后自动重发，带次数上限与冷却保护 |
| 228 | [xliang834/suno-compose-skill](https://github.com/xliang834/suno-compose-skill) | 0 | 2026-12-03 | 2026-12-04 | Suno 实操经验技能（DSH 插件 + 普通 skill）：文生歌 / cover / remix / Extend / Replace Section 与常见坑；附 AGENTS 协作契约与能力台账，供多人、多 agent 共同补全。 \| Suno operation know-how as a DSH bundle &amp; plain skill, with an AGENTS collaboration contract and a capability ledger for multi-agent completion. |
| 229 | [XLOB/dsh-conversation-pack](https://github.com/XLOB/dsh-conversation-pack) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness plugin: pack a conversation into one portable file and unpack it on another device to continue or branch it. |
| 230 | [XucroYuri/dsh-device-collaboration](https://github.com/XucroYuri/dsh-device-collaboration) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness plugin for dispatching development tasks to paired devices and reviewing Git bundles. |
| 231 | [yang726turbo/dsh-plugin-folder-search](https://github.com/yang726turbo/dsh-plugin-folder-search) | 0 | 2026-12-04 | 2026-12-04 | DSH plugin: find text inside a folder from the workspace file tree — content search with packaged ripgrep, matches grouped by file, jump to matching line. |
| 232 | [YE-LIGHT/local-kb-mcp](https://github.com/YE-LIGHT/local-kb-mcp) | 0 | 2026-11-27 | 2026-12-04 | 本地优先的文档知识库：SQLite FTS5 + 关键词/语义混合检索、概览、笔记沉淀与同步；提供 MCP 与 DSH 插件两种形态（npm 包 dsh-local-kb-host）。 |
| 233 | [ymolic/dsh-lazy-tools](https://github.com/ymolic/dsh-lazy-tools) | 0 | 2026-11-06 | 2026-12-04 | Zero-patch session-scoped on-demand tool exposure for DeepSeek Harness with visual tool picker |
| 234 | [yqyq-ai/dsh-guard-indicator](https://github.com/yqyq-ai/dsh-guard-indicator) | 0 | 2026-11-17 | 2026-12-04 | 打转可视化：把上游 loop-guard 的打断事件画成横幅与计数徽章。DSH 插件 |
| 235 | [yqyq-ai/dsh-handoff](https://github.com/yqyq-ai/dsh-handoff) | 0 | 2026-11-17 | 2026-12-04 | 会话交接：把旧会话精炼成交接包，填进新会话输入框。DSH 插件 |
| 236 | [YuanCao1996/dsh-agent-course](https://github.com/YuanCao1996/dsh-agent-course) | 0 | 2026-12-04 | 2026-12-04 | 从 0 到 1 学习 Agent 开发与 DeepSeek Harness 插件：22 章阅读型课程，中英双语，含 DSH 插件、MCP、评测、安全与游戏 Agent |
| 237 | [yuanmu8/dsh-deduction-copilot](https://github.com/yuanmu8/dsh-deduction-copilot) | 0 | 2026-12-04 | 2026-12-04 | DSH plugin: structured deduction copilot — sidebar deduction ledger with constraint chain, bottleneck queue, leading signals, assumptions &amp; red team, timeline, confidence boundary and quarterly tracking; agent writes back via deduction_ledger tool |
| 238 | [YueXiofficial/dsh-inline-annotations](https://github.com/YueXiofficial/dsh-inline-annotations) | 0 | 2026-11-09 | 2026-12-04 | 在回答里选中一句话就地追问：回答开在独立小窗，主对话上下文零开销，那句话留下红下划线作为回到讨论的入口。 |
| 239 | [yy367125cn/dsh-umem-one](https://github.com/yy367125cn/dsh-umem-one) | 0 | 2026-12-04 | 2026-12-04 | DSH memory plugin: context-memory integration with self-learning, 3-tier retrieval (92% keyword / 38% real), zero-dependency (pure JS + node:sqlite). |
| 240 | [z908796-yazi/dsh-multi-wallpaper](https://github.com/z908796-yazi/dsh-multi-wallpaper) | 0 | 2026-12-03 | 2026-12-04 | 用 DSH 自己写的壁纸插件：把聊天背景换成壁纸，自带多个壁纸源，聊天话题旁按钮切浅/深，设置里可调自动切换时间、预载张数和透光率；另有只看图、了解（简介+原图链接）、缩放。 |
| 241 | [zeudh/dsh-ticker-overlay](https://github.com/zeudh/dsh-ticker-overlay) | 0 | 2026-12-04 | 2026-12-04 | Always-on-top ticker strip for DeepSeek Harness — live session progress, scrollable history, inline reply and stop button. |
| 242 | [zhanyao/dsh-code-view](https://github.com/zhanyao/dsh-code-view) | 0 | 2026-12-04 | 2026-12-04 | IDEA 式布局的只读代码查看器：左侧项目树、右侧文件标签页，支持 Ctrl+Click 跳转，改代码即热更新。 |
| 243 | [zjking/dsh-model-picker](https://github.com/zjking/dsh-model-picker) | 0 | 2026-12-04 | 2026-12-04 | Model picker window for DeepSeek Harness: two-level provider navigation, reasoning-effort slider, 6 switchable color themes |
| 244 | [zjukop3/dsh-plugin-log-doctor](https://github.com/zjukop3/dsh-plugin-log-doctor) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness 插件安装与更新错误诊断｜本地解析 pnpm 日志，支持离线试用 |
| 245 | [zjx3494346061/fish-economy](https://github.com/zjx3494346061/fish-economy) | 0 | 2026-12-03 | 2026-12-04 | 鲸币经济/养成系统（Node/桌面版 DSH） |
| 246 | [ZSj925/dsh-input-steer](https://github.com/ZSj925/dsh-input-steer) | 0 | 2026-12-04 | 2026-12-04 | DeepSeek Harness 会话插话插件：Agent 运行时用原生 steer 把补充要求送入当前回合（下一步生效），空闲时按普通消息开启新回合。Session interject plugin for DSH. |
| 247 | [ZSj925/dsh-plugin-memo-calendar](https://github.com/ZSj925/dsh-plugin-memo-calendar) | 0 | 2026-11-16 | 2026-12-04 | DeepSeek Harness 日历备忘录插件：把月历变成每日备忘录，每条独立保存在本机，另带独立长期清单。Calendar memo plugin for DSH. |
| 248 | [zy12342/usage-widget](https://github.com/zy12342/usage-widget) | 0 | 2026-10-21 | 2026-12-04 | Sidebar balance &amp; usage widget for DeepSeek Harness: account balance, bonus credit, peak/off-peak pricing period, and a local recharge / spend tracker. |
| 249 | [zzAbel/dsh-lighthouse-expert](https://github.com/zzAbel/dsh-lighthouse-expert) | 0 | 2026-12-04 | 2026-12-04 | 🚀体验轻量云插件 — 腾讯云轻量应用服务器（Lighthouse）连接器 for DeepSeek Harness |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 58catmiao/dsh-sciwork
- AEmbers/dsh-adjudication
- AEmbers/dsh-first-party
- ailawu0409/dsh-open-gui-fix
- Ayato233/dsh-agent-manage
- ChenXY-dev/dsh-web-remote
- Chygyo/dsh-comcode-quota
- ethan2737/dsh-quant
- having5548/dsh-backup
- hldz-top/dsh_story_weaver
- hyperion2144/dsh-desktop-bun
- ilovecnxx/dsh-camera
- j62268781-alt/dsh-hindsight-bank-router
- jimliu/open-artifact
- jinlingfang-lab/dsh-memory-map
- LittleChenLiya/dsh-superagent
- menhaiez/dsh-web-deepseek
- mzhz666/dsh-connect-lingxi
- psyduck25/dsh-session-manager
- qikairo7/dsh-reach
- scy19888/dsh-journal-mirror
- shattradingle/dsh-mobile-ui
- sijiyu521/dsh-wordhelper
- susu-the-heroine/dsh-consciousness
- udstd0038/dsh-plugin-prompt-history
- z908796-yazi/dsh-wallpapers
