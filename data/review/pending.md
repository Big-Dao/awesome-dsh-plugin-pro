# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-12-03**
- 快照日期 / Snapshot date: **2026-12-03 (UTC)**
- 待审核 / Pending: **331**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **42**
- Star 异常增长 / Star-growth alerts: **9** — 先看下方告警节 / see the alert section first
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

对比上一份快照 **2026-12-02** / vs previous snapshot **2026-12-02**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **9**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 已核准 / approved | 93531 | +859 | 2664 | 69d | 日增百星 | 日增 +859★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 11364 | +558 | 1246 | 1108d | 日增百星 | 日增 +558★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 18531 | +261 | 1844 | 205d | 日增百星 | 日增 +261★；已不进榜单 |
| ⚠️ [tw93/Mole](https://github.com/tw93/Mole) | 已核准 / approved | 77066 | +173 | 2795 | 435d | 日增百星 | 日增 +173★；已不进榜单 |
| ⚠️ [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | 已核准 / approved | 8724 | +113 | 131 | 108d | 日增百星 | 日增 +113★ |
| ⚠️ [Fei-Craft/DS-Bot](https://github.com/Fei-Craft/DS-Bot) | 已核准 / approved | 9742 | +109 | 982 | 56d | 日增百星 | 日增 +109★ |
| ⚠️ [alchaincyf/nuwa-skill](https://github.com/alchaincyf/nuwa-skill) | 已核准 / approved | 39670 | +108 | 5027 | 241d | 日增百星 | 日增 +108★；已不进榜单 |
| ⚠️ [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | 已核准 / approved | 31588 | +103 | 3327 | 227d | 日增百星 | 日增 +103★；已不进榜单 |
| ⚠️ [renjiegod/godbot](https://github.com/renjiegod/godbot) | 已核准 / approved | 171 | +100 | 0 | 11d | 日增百星、新入 Top 200 | 日增 +100★；新入 Top 200 #186；高星零 fork |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `bakkhos8/dsh-macos-share` → `AI2lab/dsh-macos-share` — owner changed — transfer needs review
- `godchen520/collab-canvas` → `ChenXY-dev/collab-canvas` — owner changed — transfer needs review
- `godchen520/dsh-web-remote` → `ChenXY-dev/dsh-web-remote` — owner changed — transfer needs review
- `lingmoe404/dsh-cot-translation-reader` → `RinMoe404/dsh-cot-translation-reader` — owner changed — transfer needs review
- `haruka0000000/dsh-connect-quwork` → `Haruka06317/dsh-connect-quwork` — owner changed — transfer needs review
- `yestardays/dsh-plugin-chat-rewind` → `Nioyastra/dsh-rewind-chat` — owner changed — transfer needs review
- `edsml-jz2321/quotemem` → `QuoteMem/QuoteMem` — owner changed — transfer needs review
- `chocobo77/dsh-agent-session-tools` — identity change: repository id 1456996036 → 1482057099 under the same slug — approval needs review
- `chocobo77/dsh-infinite-context` — identity change: repository id 1350669689 → 1482056362 under the same slug — approval needs review
- `chocobo77/dsh-search-path-guard` — identity change: repository id 1456979368 → 1482056797 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [ChenXY-dev/dsh-web-remote](https://github.com/ChenXY-dev/dsh-web-remote) | 22 | 2026-08-15 | 2026-12-03 | DSH 手机/外网远程访问插件：免配置公网隧道 + 局域网 HTTPS 直连 + 自定义公网链接/端口 + 微信机器人 |
| 2 | [uni-medical/Sage-Med-Harness](https://github.com/uni-medical/Sage-Med-Harness) | 18 | 2026-12-02 | 2026-12-03 | An open component ecosystem for medical AI agents: discover capabilities, build agents, improve through task feedback. |
| 3 | [BinaryTape/LittlePress](https://github.com/BinaryTape/LittlePress) | 6 | 2026-11-28 | 2026-12-03 | Open Intelligent UI for your agent: turn AI answers into interactive UI on Web, Android, and iOS with LP-MDX, Widgets, Reports, and sandboxed Aegis programs. Self-hosted, Apache-2.0. |
| 4 | [oxmumu3/dot-memory](https://github.com/oxmumu3/dot-memory) | 6 | 2026-11-25 | 2026-12-03 | Dot 记忆总线 — Cross-agent local memory bus for DeepSeek Harness, Antigravity, Claude Code &amp; Codex |
| 5 | [oceanz0312/dsh-lovideo](https://github.com/oceanz0312/dsh-lovideo) | 5 | 2026-11-25 | 2026-12-03 | lovideo 视频插件：在 DeepSeek Harness 里一句话做出任意风格的视频（导演用你选的模型，画面在你自己的电脑上渲染） |
| 6 | [PyModel/dsh-research-plugins](https://github.com/PyModel/dsh-research-plugins) | 5 | 2026-08-18 | 2026-12-03 | Research plugins for DeepSeek Harness: web search and MCP bridges for Tavily, Firecrawl, and Context7. |
| 7 | [winston003/dsh-plugin-still-in-business](https://github.com/winston003/dsh-plugin-still-in-business) | 5 | 2026-12-03 | 2026-12-03 | 活过第一年（Still in Business）— 装上即玩的单机经营模拟 DSH 插件：随包前端 + 本地引擎 + 部署裁剪。 Standalone-playable business simulation as a DSH plugin. |
| 8 | [lsr911/diagram-kit](https://github.com/lsr911/diagram-kit) | 3 | 2026-12-02 | 2026-12-03 | 40 editorial-grade technical diagram templates as code: hand-built SVG, 3 themes, PNG output, linter with auto-fix, clickable catalog, DSH plugin. |
| 9 | [shenjackyuanjie/dsh-expand-think](https://github.com/shenjackyuanjie/dsh-expand-think) | 3 | 2026-10-23 | 2026-12-03 | DSH thinking 输出时自动展开、结束后自动收起，并保留手动查看。 |
| 10 | [AiLunSin/dsh-swarm](https://github.com/AiLunSin/dsh-swarm) | 2 | 2026-11-13 | 2026-12-03 | Controlled agent swarm for DeepSeek Harness: task market, isolated worktrees, review gates, and a three-level token budget. |
| 11 | [Doya16/dsh-aemeath](https://github.com/Doya16/dsh-aemeath) | 2 | 2026-11-23 | 2026-12-03 | 爱弥斯桌宠 · DeepSeek Harness 完整版插件：《鸣潮》爱弥斯陪你使用 DeepSeek Harness，跟随任务切换表情，用她的声音回应你。 |
| 12 | [Doya16/dsh-selena](https://github.com/Doya16/dsh-selena) | 2 | 2026-11-14 | 2026-12-03 | 《战双帕弥什》赛琳娜桌宠 · DeepSeek Harness 完整版插件（npm: dsh-selena） |
| 13 | [hjr1391/ambition-prompts](https://github.com/hjr1391/ambition-prompts) | 2 | 2026-12-02 | 2026-12-03 | 野心提示词：让需求更有野心，释放 AI 最大潜能。支持 DeepSeek Harness / Antigravity / Claude Code，输入 /ambition 即可使用。 |
| 14 | [jadense-ai/jadense-science](https://github.com/jadense-ai/jadense-science) | 2 | 2026-12-01 | 2026-12-03 | Jadense Science · 攻玉科研 — A local research workspace for DeepSeek Harness with a paper library, PDF reader, traceable citations, and editable figures. |
| 15 | [LabrotWOW/dsh-key-balance](https://github.com/LabrotWOW/dsh-key-balance) | 2 | 2026-12-02 | 2026-12-03 | DeepSeek API balance chip in the DSH message composer. Host-side key use, 60s refresh, tooltip breakdown, trilingual UI. |
| 16 | [lilac1395/dsh-video-lecture-note](https://github.com/lilac1395/dsh-video-lecture-note) | 2 | 2026-12-03 | 2026-12-03 | DeepSeek Harness 插件：把 B 站 / YouTube 学习视频整理成带图讲义，字幕与语音识别全部在本机完成 |
| 17 | [loftspire/dsh-extension-inventory](https://github.com/loftspire/dsh-extension-inventory) | 2 | 2026-11-15 | 2026-12-03 | 给 DeepSeek Harness 设置页加一页「本地扩展清单」：看清从 GitHub 装了什么、能干什么、装在哪、有没有新版本，不用的技能随手关掉。 |
| 18 | [Merziller/heyang-pan-workbench](https://github.com/Merziller/heyang-pan-workbench) | 2 | 2026-12-03 | 2026-12-03 | 禾杨云盘工坊 (Heyang CloudDrive Studio) — 零依赖纯原生 Node.js 多网盘聚合搜源、洗白加工、8+1 号池自动换链、扫码登录、循环删源腾空间与真 AI Agent 领航工作台（DSH / Antigravity MCP Apps / Claude Code / Codex / Docker &amp; NAS） |
| 19 | [Neflibata02/dsh-Obsidian-Prism](https://github.com/Neflibata02/dsh-Obsidian-Prism) | 2 | 2026-12-03 | 2026-12-03 | DeepSeek Harness (dsh) port of Obsidian Prism — optical themes, 2D fluid ripple, starry reasoning slider, DeepSeek whale mascot &amp; session tools · Obsidian Prism 的 DeepSeek Harness 移植版（光学主题、流体波纹、星空推理滑条、蓝鲸像素宠与会话增强） |
| 20 | [NieLingfeng/Nautilus](https://github.com/NieLingfeng/Nautilus) | 2 | 2026-12-03 | 2026-12-03 | The learning layer for DeepSeek Harness — cross-session memory, group chat, external experts, compounding skill cards, and a whitebox dashboard. Same model, better with use.DeepSeek Harness 的「学习层」：跨会话记忆、微聊群、外置专家、可复利技能卡与白箱观测。同一模型，越用越熟练。 |
| 21 | [PengJunchen/dsh-sidecar-chat](https://github.com/PengJunchen/dsh-sidecar-chat) | 2 | 2026-12-02 | 2026-12-03 | Side chat with independent model selection for DeepSeek Harness |
| 22 | [PenglinChina/dsh-footgun-guard](https://github.com/PenglinChina/dsh-footgun-guard) | 2 | 2026-12-01 | 2026-12-03 | DSH plugin based on the project: https://github.com/PenglinChina/footgun-guard |
| 23 | [QoderAI/dsh-qoder-bots](https://github.com/QoderAI/dsh-qoder-bots) | 2 | 2026-11-27 | 2026-12-03 | DeepSeek Harness plugin for running persistent cloud bots and teams on Qoder Cloud Agents, with cloud desktops, long-term memory, live browser takeover, and 24/7 routines. |
| 24 | [ShinLee666/dsh-ggs-reverse-master](https://github.com/ShinLee666/dsh-ggs-reverse-master) | 2 | 2026-12-03 | 2026-12-03 | DeepSeek Harness bundle: AI-authored reverse-engineering practice arena (CTF/crack/malware/pwn/APK). |
| 25 | [31guzhou/dsh-vpn-watchdog](https://github.com/31guzhou/dsh-vpn-watchdog) | 1 | 2026-11-30 | 2026-12-03 | DSH 侧栏面板：把 proxy-watchdog（Windows / macOS）的启动、停止、查流量、恢复网络、带代理运行、提交推送搬到 GUI。0 token，纯本地。 |
| 26 | [AI2lab/dsh-macos-share](https://github.com/AI2lab/dsh-macos-share) | 1 | 2026-10-30 | 2026-12-03 | macOS Share menu target for DeepSeek Harness: share files, images, text and links into the current thread's draft attachments. |
| 27 | [AiLunSin/dsh-cloud-memory](https://github.com/AiLunSin/dsh-cloud-memory) | 1 | 2026-11-10 | 2026-12-03 | Cross-session memory plugin for DeepSeek Harness: hybrid semantic + BM25 retrieval, RRF fusion, three-tier cache, and a Web management page. |
| 28 | [AiLunSin/dsh-pressure](https://github.com/AiLunSin/dsh-pressure) | 1 | 2026-11-13 | 2026-12-03 | Pressure gauge and budget valve for DeepSeek Harness agent loops: see the token waste, then decide whether to brake. |
| 29 | [AiLunSin/dsh-review-gate](https://github.com/AiLunSin/dsh-review-gate) | 1 | 2026-11-17 | 2026-12-03 | Deterministic pre-write scope gate and review sequencing for DeepSeek Harness: catch out-of-scope edits before they land. |
| 30 | [AporiFell/dsh-PraxiFold](https://github.com/AporiFell/dsh-PraxiFold) | 1 | 2026-11-05 | 2026-12-03 | Practice-driven Agent Reflection and Experience Governance |
| 31 | [Asxy040608/dsh-paper-shelf](https://github.com/Asxy040608/dsh-paper-shelf) | 1 | 2026-12-03 | 2026-12-03 | Deepseek Harness论文管理器插件，集论文库 + PDF 阅读 + 学术翻译+ai问答为一体 |
| 32 | [Cyberbolt/dsh-iphone-mirroring](https://github.com/Cyberbolt/dsh-iphone-mirroring) | 1 | 2026-11-30 | 2026-12-03 | Let DeepSeek Harness drive your iPhone. \| 让 DeepSeek Harness 操作你的 iPhone。 |
| 33 | [deepseekv41flash1017/deepseek-v4-1-1017-flash](https://github.com/deepseekv41flash1017/deepseek-v4-1-1017-flash) | 1 | 2026-12-03 | 2026-12-03 | deepseek-v4-1-1017-flash runs the DeepSeek V4.1 1017 Flash model in a local desktop chat pane with 1M-token thread routing, raw vision inputs, OpenRouter fallback, and Ollama sessions. |
| 34 | [dshfast/dshfast](https://github.com/dshfast/dshfast) | 1 | 2026-12-03 | 2026-12-03 | Boilerplate built on DeepSeek Harness: Everything is a Plugin. |
| 35 | [FukeWang/dsh-context-squeeze](https://github.com/FukeWang/dsh-context-squeeze) | 1 | 2026-12-02 | 2026-12-03 | Compresses aged conversation turns into structured summaries with on-demand expansion, cutting context cost. |
| 36 | [GamePlayer-1001/DSH-Mobile-Agent-Remote](https://github.com/GamePlayer-1001/DSH-Mobile-Agent-Remote) | 1 | 2026-11-28 | 2026-12-03 | DSH Mobile-Agent Remote: phone console for DeepSeek Harness — send tasks, watch progress, get notifications and approve actions from your phone. Independent; not affiliated with or endorsed by DeepSeek. |
| 37 | [GROWL-SNEER/dsh-thinking-sound](https://github.com/GROWL-SNEER/dsh-thinking-sound) | 1 | 2026-12-01 | 2026-12-03 | 让你的DSH大肥鱼在思考时唱歌吧！ |
| 38 | [Haruka06317/dsh-connect-quwork](https://github.com/Haruka06317/dsh-connect-quwork) | 1 | 2026-11-30 | 2026-12-03 | 把本机 QuWork 客户端已登录的模型接入 DeepSeek Harness，并自动完成每日签到、显示积分余额 |
| 39 | [HometownVoyager/dsh-preset-menu-compress](https://github.com/HometownVoyager/dsh-preset-menu-compress) | 1 | 2026-12-02 | 2026-12-03 | Compact preset menu for DeepSeek Harness (DSH): hides long preset descriptions in the new-session menu and reveals the full text in a theme-aware side card on hover or keyboard focus. DSH 新会话预设菜单紧凑化 |
| 40 | [huasheng-labs/dsh-huasheng](https://github.com/huasheng-labs/dsh-huasheng) | 1 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin for making videos with Huasheng. |
| 41 | [jinlingfang-lab/dsh-memory-map](https://github.com/jinlingfang-lab/dsh-memory-map) | 1 | 2026-12-02 | 2026-12-03 | A memory map for DSH (DeepSeek Harness): inject a few dozen index rows each turn, then follow the pointer to the full source. Ships event cards that pull real events, plans, and projects out of chat — chatter and emotion filtered — one card per thing. Local files only, no vectors, no network. |
| 42 | [Kanadego/dsh-shiori](https://github.com/Kanadego/dsh-shiori) | 1 | 2026-10-25 | 2026-12-03 | Shiori (栞) 是一个为 DSH Agent 打造的四层认知记忆管理插件。包含常驻人设与全局记忆、图谱式自动召回的原子化记忆，以及自主检索的长记忆，自我记忆整理和记忆遗忘。支持人设卡，动态系统提示词更新，KV Cache 友好。 |
| 43 | [L1daye/dsh-m3e-mcp](https://github.com/L1daye/dsh-m3e-mcp) | 1 | 2026-12-02 | 2026-12-03 | Bridges the official @m3e/mcp catalog server into DeepSeek Harness: six MCP tools behind a switch that leaves 0 tools and 0 processes when off. Ships a vendored M3E Studio. |
| 44 | [lang363/dshm-image-gallery](https://github.com/lang363/dshm-image-gallery) | 1 | 2026-12-02 | 2026-12-03 | DSHM / DeepSeek Harness image gallery plugin — aggregates all generated images with clear generation model badges, filters, lightbox preview, and customizable placement. |
| 45 | [lanyulanxi/dsh-workspace-lock](https://github.com/lanyulanxi/dsh-workspace-lock) | 1 | 2026-12-03 | 2026-12-03 | Password lock for the DeepSeek Harness workspace UI: unlock screen, recovery codes, idle auto-lock. |
| 46 | [Lh1314-China/dsh-powang](https://github.com/Lh1314-China/dsh-powang) | 1 | 2026-11-30 | 2026-12-03 | 破妄：把工程经验沉淀成可检索的卡片（FTS + LIKE，可选语义向量；独立可用，可与 cortex 并存）。Engineering memory cards for DeepSeek Harness. |
| 47 | [nathanbk/dsh-bk-dream](https://github.com/nathanbk/dsh-bk-dream) | 1 | 2026-12-01 | 2026-12-03 | Background session summarizer and work-pattern analyst for DeepSeek Harness: durable dream excerpts + evidence-based work-pattern reports, zero dependencies. |
| 48 | [nightzas/dsh-turn-toc](https://github.com/nightzas/dsh-turn-toc) | 1 | 2026-12-03 | 2026-12-03 | Session Assistant for DeepSeek Harness: right-pane turn outline with keyword search and click-to-jump. · DSH 会话助手：右栏轮次目录，搜索与跳转。 |
| 49 | [Nioyastra/dsh-rewind-chat](https://github.com/Nioyastra/dsh-rewind-chat) | 1 | 2026-11-30 | 2026-12-03 | Edit and resend your latest message in the same DeepSeek Harness chat, including supported subagent history. |
| 50 | [No1064/dsh-active-sessions](https://github.com/No1064/dsh-active-sessions) | 1 | 2026-12-03 | 2026-12-03 | Sidebar panel for DeepSeek Harness: running, waiting-for-review, completed-unread and recent sessions with status badges. |
| 51 | [officesdk/officesdk-plugin](https://github.com/officesdk/officesdk-plugin) | 1 | 2026-11-16 | 2026-12-03 | OfficeSDK brings Word, Excel, and PowerPoint editing to AI agent workspaces. Find the installation path for your client. |
| 52 | [pangh0928/dsh-model-balances](https://github.com/pangh0928/dsh-model-balances) | 1 | 2026-12-02 | 2026-12-03 | 在 DSH 侧边栏集中显示各模型提供商的可用余额：DeepSeek 账号钱包与 API Key 钱包分行展示，并列出其它可读取余额的提供商。 |
| 53 | [PolarVag/dsh-autofit](https://github.com/PolarVag/dsh-autofit) | 1 | 2026-12-02 | 2026-12-03 | 把已有项目改造成可直接安装的 DSH 插件：左侧栏面板、迁移流水线、任务中心、批量导入、作者签名保留。 |
| 54 | [pygent-ai/lara-dsh](https://github.com/pygent-ai/lara-dsh) | 1 | 2026-11-09 | 2026-12-03 | Standalone Lara agent runtime (complete agent implementation) |
| 55 | [Region541981/dsh-palette-studio](https://github.com/Region541981/dsh-palette-studio) | 1 | 2026-12-03 | 2026-12-03 | Theme studio bundle for DeepSeek Harness: ready palettes, custom named themes, 19 UI color tokens with live preview, and a custom app logo. |
| 56 | [RinMoe404/dsh-cot-translation-reader](https://github.com/RinMoe404/dsh-cot-translation-reader) | 1 | 2026-10-29 | 2026-12-03 | Show the official COT machine translation inside dsh-better-display's reading view · 让阅读页显示官方「思考过程机器翻译」的译文 |
| 57 | [ruichina/dsh-session-delete](https://github.com/ruichina/dsh-session-delete) | 1 | 2026-11-19 | 2026-12-03 | DeepSeek Harness plugin: delete sessions permanently from the sidebar |
| 58 | [SeeYangZhi/dsh-plugin-lark-profiles](https://github.com/SeeYangZhi/dsh-plugin-lark-profiles) | 1 | 2026-12-02 | 2026-12-03 | DeepSeek Harness plugin: a Settings page that lists every lark-cli profile (Lark and Feishu) and lets you choose the default. |
| 59 | [Shi6-k/dsh-qq-song](https://github.com/Shi6-k/dsh-qq-song) | 1 | 2026-12-02 | 2026-12-03 | QQ 点歌插件（DSH）：B站优先，0-10 分评分挑原版，封面卡片，长歌语音分段 |
| 60 | [Snownee/dsh-last-updated-workspaces](https://github.com/Snownee/dsh-last-updated-workspaces) | 1 | 2026-12-02 | 2026-12-03 | DeepSeek Harness sidebar plugin: orders workspace groups by their most recently updated session. |
| 61 | [TaoruiLiu19/dsh-hud](https://github.com/TaoruiLiu19/dsh-hud) | 1 | 2026-12-03 | 2026-12-03 | Description Read-only heads-up display for DeepSeek Harness: one state word in the centre, six fixed material seats around the ring, and sub-agents on an inner ring. One GET, one snapshot, no writes, no model calls. |
| 62 | [theliquidationlab/blackvault-commander-mcp](https://github.com/theliquidationlab/blackvault-commander-mcp) | 1 | 2026-11-26 | 2026-12-03 | BlackVault Commander: OAuth-protected remote MCP for authorized Windows GUI screenshots, desktop control, files and device diagnostics. Gemini CLI, Cursor, Zed and AI agents. |
| 63 | [TwinsEarth/TimeMachine-dsh-plugin](https://github.com/TwinsEarth/TimeMachine-dsh-plugin) | 1 | 2026-12-03 | 2026-12-03 | DSH 一键还原点（Time Machine）。它把 DSH 客户端的会话、工作区、配置与插件清单打包成一个可迁移的还原点，并在需要时把整台机器上的 DSH 恢复成还原点里的样子。 |
| 64 | [Wakotu/dsh-docker-workspace](https://github.com/Wakotu/dsh-docker-workspace) | 1 | 2026-12-02 | 2026-12-03 | Docker remote workspaces for DeepSeek Harness — add a container folder as a workspace. |
| 65 | [wangjianghu/dsh-document-reader](https://github.com/wangjianghu/dsh-document-reader) | 1 | 2026-11-15 | 2026-12-03 | Document &amp; image reader and Markdown notes editor for DeepSeek Harness — PDF/DOCX/EPUB/Office, lossless WYSIWYG editing, doc_reader and note agent tools, selection translate. DSH 文档阅读器与笔记编辑器：读 PDF、Office、EPUB 和 Markdown，所见即所得无损编辑，AI 可读可写笔记，选段翻译。 |
| 66 | [x1ptase/dsh-security-guidance](https://github.com/x1ptase/dsh-security-guidance) | 1 | 2026-12-02 | 2026-12-03 | Plugin DSH quét code/git diff tìm rủi ro bảo mật và xếp hạng file quan trọng của project để quét sâu trước. |
| 67 | [zhaoalex97-alt/dsh-coop-guide](https://github.com/zhaoalex97-alt/dsh-coop-guide) | 1 | 2026-12-03 | 2026-12-03 | 虚拟指针（大箭头 + 红圈）+ 右上角不抢焦点分步卡：DeepSeek Harness 电脑操作交接插件。Cooperative guide for DeepSeek Harness: on-screen arrow pointer + non-activating step card for computer-use handoff. |
| 68 | [zxl176463834/dsh-whale-senses](https://github.com/zxl176463834/dsh-whale-senses) | 1 | 2026-11-11 | 2026-12-03 | 给 AI 装上眼睛耳朵嘴和手｜DSH 感官插件，v0.7 起能连续读屏、自己点按钮 |
| 69 | [1736castle/dsh-workspace-decor](https://github.com/1736castle/dsh-workspace-decor) | 0 | 2026-12-02 | 2026-12-03 | DSH 侧边栏工作区配色插件：每个工作区一个 emoji 图标和颜色，项目块整块着色，选择器、输入框与会话标签同色显示。DSH sidebar plugin: emoji icon + colour per workspace, tinted session blocks, and matching colours in the picker, composer chip and chat badges. |
| 70 | [2276923860/dsh-composer-tags](https://github.com/2276923860/dsh-composer-tags) | 0 | 2026-12-02 | 2026-12-03 | DSH 输入框标签插件：需求 / BUG / 设计 一键打标，自动加「需求：」等前缀并按行编号，换行自动续号，默认不选。 |
| 71 | [2426770445/dsh-cot-i18n](https://github.com/2426770445/dsh-cot-i18n) | 0 | 2026-12-03 | 2026-12-03 | Translate the reasoning (thinking) inside DeepSeek Harness into Chinese or any target language, in place, with a one-click switch back to the original. DSH ??????? |
| 72 | [40n14/dsh-dead-end-check](https://github.com/40n14/dsh-dead-end-check) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin: check whether a piece of work is stuck in a dead end. DSH 插件：让 AI 查自己干活的路子是不是走进了死胡同。 |
| 73 | [54786569358/dsh-screen-sense](https://github.com/54786569358/dsh-screen-sense) | 0 | 2026-12-02 | 2026-12-03 | 让 DeepSeek Harness 的智能体真正看到屏幕：整屏 / 矩形 / 预设区域截图，直接以图片回到模型，同一区域可跨轮次反复观察。 |
| 74 | [550AW/dsh-chat-preset](https://github.com/550AW/dsh-chat-preset) | 0 | 2026-12-02 | 2026-12-03 | Chat Mode agent preset for DeepSeek Harness: a chat-only assistant with web search and fetch, plus a 50k-token context guard. |
| 75 | [550AW/dsh-compute-lock](https://github.com/550AW/dsh-compute-lock) | 0 | 2026-12-02 | 2026-12-03 | A full-screen compute-load overlay that blocks mouse and keyboard input until you unlock it with Ctrl+Alt+B, typing letmeout, or reloading the page. |
| 76 | [550AW/dsh-kicad-sch](https://github.com/550AW/dsh-kicad-sch) | 0 | 2026-12-02 | 2026-12-03 | KiCad schematic toolkit for DeepSeek Harness: components, nets, buses, design checks, SVG plots, and Altium import. |
| 77 | [550AW/dsh-pdf-to-image](https://github.com/550AW/dsh-pdf-to-image) | 0 | 2026-12-02 | 2026-12-03 | Rasterize PDF pages to PNG inside DeepSeek Harness, with page ranges, DPI control, and inline previews. |
| 78 | [550AW/dsh-token-furnace](https://github.com/550AW/dsh-token-furnace) | 0 | 2026-12-02 | 2026-12-03 | A deliberately useless DeepSeek Harness bundle: one no-op token_furnace tool plus a /token slash command. |
| 79 | [Aampidy/dsh-showshowwei](https://github.com/Aampidy/dsh-showshowwei) | 0 | 2026-12-03 | 2026-12-03 | 去除对话中的“鱼八股”，让你的大肥鱼说人话。让你安装的去除AI味skills能应用于对话中。名字是「收收味」的谐音。 |
| 80 | [accors/dsh-home-router](https://github.com/accors/dsh-home-router) | 0 | 2026-12-03 | 2026-12-03 | Read-only home router tools for AI agents: DeepSeek Harness plugin with per-brand drivers |
| 81 | [ai-graveyard/dsh-skin-com](https://github.com/ai-graveyard/dsh-skin-com) | 0 | 2026-08-15 | 2026-12-03 | Independent visual skins for the DeepSeek Harness Web UI |
| 82 | [ai-workspace-lab/dsh-connectors](https://github.com/ai-workspace-lab/dsh-connectors) | 0 | 2026-11-17 | 2026-12-03 | connectors plugin for DeepSeek Harness (dsh). |
| 83 | [ai-workspace-lab/dsh-workbench-analytics](https://github.com/ai-workspace-lab/dsh-workbench-analytics) | 0 | 2026-12-01 | 2026-12-03 | Optional standalone Workbench Analytics Dashboard plugin for DeepSeek Harness (dsh) and XWorkmate |
| 84 | [AiLunSin/dsh-reasoning-audit](https://github.com/AiLunSin/dsh-reasoning-audit) | 0 | 2026-12-03 | 2026-12-03 | Audit a DeepSeek Harness session's chain of thought against its tool evidence: deterministic R1-R5 findings, an argument graph, a Markdown report. Zero model calls. |
| 85 | [aishenkiki/dsh-go-printable-doc](https://github.com/aishenkiki/dsh-go-printable-doc) | 0 | 2026-11-12 | 2026-12-03 | DSH Go 插件：把文章排成可直接打印的 A4 Word（printable-doc 技能） |
| 86 | [albumsean441-lang/psyche-core](https://github.com/albumsean441-lang/psyche-core) | 0 | 2026-12-01 | 2026-12-03 | LivingMemory v2 × Living Cognitive Engine for DeepSeek Harness (DSH 0.1.0-rc.5 .. 0.2.x) — 面向核心开发者与科研合作者的渠道无关认知陪伴实验运行时，内置七状态递归自改进（RSI）状态机、三阶认知蒸馏管线、Super-Agent 跨窗连续性与 WebUI 观测/治理控制台。 |
| 87 | [aleksandr-ermakov/dsh-language-1c-bsl](https://github.com/aleksandr-ermakov/dsh-language-1c-bsl) | 0 | 2026-12-03 | 2026-12-03 | Подсветка синтаксиса 1С (BSL/SDBL) в DeepSeek Harness: просмотр .bsl/.sbsl/.os/.sdbl в панели документов и блоки кода в чате. |
| 88 | [aleksandr-ermakov/dsh-yandex-wiki](https://github.com/aleksandr-ermakov/dsh-yandex-wiki) | 0 | 2026-12-03 | 2026-12-03 | Коннектор Яндекс Вики для DeepSeek Harness: поиск, чтение, правка и удаление страниц, комментарии, вложенные файлы, мастер авторизации OAuth. Yandex Wiki connector for DeepSeek Harness: search, read, edit and delete pages, comments, attachments, OAuth setup wizard. |
| 89 | [alertxsto/dsh-memory-relay](https://github.com/alertxsto/dsh-memory-relay) | 0 | 2026-12-03 | 2026-12-03 | File-backed persistent memory for DeepSeek Harness with owner approval and opt-in self-improvement review. |
| 90 | [AliceSync/dsh_reader_by_obscura](https://github.com/AliceSync/dsh_reader_by_obscura) | 0 | 2026-12-03 | 2026-12-03 | dsh 读取插件，基于浏览器实现绕过js渲染 |
| 91 | [AliceSync/dsh_search_by_obscura](https://github.com/AliceSync/dsh_search_by_obscura) | 0 | 2026-12-03 | 2026-12-03 | dsh 搜索插件，基于浏览器实现无需任何api |
| 92 | [AlphaOneKing/dsh-skills-manager](https://github.com/AlphaOneKing/dsh-skills-manager) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness (DSH) plugin for browsing, installing, updating, and managing Skills.sh skills from WebUI Settings |
| 93 | [Anakonda124/dsh-peak-status](https://github.com/Anakonda124/dsh-peak-status) | 0 | 2026-12-02 | 2026-12-03 | Форк dsh-peak-status для DSH Web GUI: русский интерфейс, время и окна пика по Москве (МСК). |
| 94 | [Anakonda124/dsh-uno-office-win](https://github.com/Anakonda124/dsh-uno-office-win) | 0 | 2026-12-02 | 2026-12-03 | LibreOffice (UNO) office engine for DSH - Windows-ready fork with full Writer formatting |
| 95 | [another-solution-lab/ambition-prompts](https://github.com/another-solution-lab/ambition-prompts) | 0 | 2026-12-03 | 2026-12-03 | LAB-01 野心提示词：让需求更有野心，释放 AI 最大潜能。支持 DeepSeek Harness / Antigravity / Claude Code，输入 /ambition 即可使用。 |
| 96 | [AR-26710-1/dsh-plugin-scu-urp](https://github.com/AR-26710-1/dsh-plugin-scu-urp) | 0 | 2026-11-18 | 2026-12-03 | DeepSeek Harness 四川大学教务系统 (URP) 与微服务助手：免密自动登录、高颜值课表、手机日历同步、培养方案大纲与保研GPA测算、考试与空闲教室、一卡通流水与宿舍电费监控 |
| 97 | [AwenJackson/dsh-ssh-remote](https://github.com/AwenJackson/dsh-ssh-remote) | 0 | 2026-12-03 | 2026-12-03 | SSH remote connection manager for DeepSeek Harness: saved servers, explicit per-session authorization, and automatic reconnect. |
| 98 | [awhg23/dsh-appshot](https://github.com/awhg23/dsh-appshot) | 0 | 2026-12-03 | 2026-12-03 | DSH Appshot — 按下左右 Command，把上一个应用的窗口和文字收进 DeepSeek Harness 输入框 |
| 99 | [ayachinene285/dsh-last-run-sessions](https://github.com/ayachinene285/dsh-last-run-sessions) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness 插件：侧栏「上次启动」页签，列出上一个 DSH 进程里「本次启动」中保留下来的会话 · A "last run" sidebar tab for DSH listing the sessions that survived the previous run |
| 100 | [Azetus/dsh-theme-elwire](https://github.com/Azetus/dsh-theme-elwire) | 0 | 2026-12-01 | 2026-12-03 | An electroluminescent retro theme for the DeepSeek Harness UI. |
| 101 | [B7777-c/dsh-library-shelf](https://github.com/B7777-c/dsh-library-shelf) | 0 | 2026-12-02 | 2026-12-03 | Shelve a DeepSeek Harness session instead of deleting it — and take it back any time. |
| 102 | [baidu/aiqicha-dsh-mcp-legal-oauth](https://github.com/baidu/aiqicha-dsh-mcp-legal-oauth) | 0 | 2026-12-01 | 2026-12-03 | A DeepSeek Harness (DSH) plugin that connects the "Aiqicha Legal Expert" MCP service to DSH through OAuth sign-in. |
| 103 | [baidu/aiqicha-dsh-mcp-oauth](https://github.com/baidu/aiqicha-dsh-mcp-oauth) | 0 | 2026-12-01 | 2026-12-03 | A DeepSeek Harness (DSH) plugin that connects the "Aiqicha Business Information" MCP service to DSH through OAuth sign-in. |
| 104 | [baidu/aiqicha-dsh-mcp-tender-oauth](https://github.com/baidu/aiqicha-dsh-mcp-tender-oauth) | 0 | 2026-12-01 | 2026-12-03 | A DeepSeek Harness (DSH) plugin that connects the "Aiqicha Tender and Bidding" MCP service to DSH through OAuth sign-in. |
| 105 | [bigfatdsh/dsh-tdx](https://github.com/bigfatdsh/dsh-tdx) | 0 | 2026-12-03 | 2026-12-03 | Windows 通达信（TDX）与 DeepSeek Harness 的单 bundle 桥接插件：原生 7709 行情、K线、财报、选股、区间扫描、安全板块写入、交付前自检与「通达信研究官」Agent 预设。 |
| 106 | [Bocland/dsh-privacy-plugins](https://github.com/Bocland/dsh-privacy-plugins) | 0 | 2026-12-02 | 2026-12-03 | Password-gated workspaces and real conversation deletion for DeepSeek Harness |
| 107 | [boninglyu-code/dsh-piano-room](https://github.com/boninglyu-code/dsh-piano-room) | 0 | 2026-12-02 | 2026-12-03 | Classical piano salon for the DeepSeek Harness sidebar: search, player with covers, composer shelf, local play ranking. |
| 108 | [boninglyu-code/dsh-weread-dock](https://github.com/boninglyu-code/dsh-weread-dock) | 0 | 2026-12-03 | 2026-12-03 | Dock WeChat Reading beside DeepSeek Harness: shelf, reading stats and highlights in a side panel. |
| 109 | [BukSeong/dsh-weather](https://github.com/BukSeong/dsh-weather) | 0 | 2026-12-02 | 2026-12-03 | 一款可以查询天气并支持后台调用的DeepSeek Harness插件。 |
| 110 | [C163q/dsh-bili-upstream-proxy-patch](https://github.com/C163q/dsh-bili-upstream-proxy-patch) | 0 | 2026-12-02 | 2026-12-03 | \[CODING WITH AI\] A DeepSeek Harness plugin that lets billion-context use your shell’s proxy settings for model requests in auto mode. |
| 111 | [caprimoon/dsh-plugin-session-sidebar-delete](https://github.com/caprimoon/dsh-plugin-session-sidebar-delete) | 0 | 2026-12-03 | 2026-12-03 | Delete a DeepSeek Harness session from its sidebar row menu only - no header button, no agent tool |
| 112 | [ccr-wer/dsh-workbuddy-lite](https://github.com/ccr-wer/dsh-workbuddy-lite) | 0 | 2026-12-03 | 2026-12-03 | Bring WorkBuddy accounts and your paid subscriptions (Codex / Claude / Gemini) into DeepSeek Harness, with image understanding and read-only memory tools. |
| 113 | [charles-fin-leo-mc/dsh-kb-layers](https://github.com/charles-fin-leo-mc/dsh-kb-layers) | 0 | 2026-12-03 | 2026-12-03 | 本地四层知识库插件：原文 + 锚点文本 + FTS5 检索 + 章节知识树，PDF/Office 上传即建库，按会话挂载，无 Docker、无外部向量库。 |
| 114 | [charles-fin-leo-mc/dsh-skill-curator](https://github.com/charles-fin-leo-mc/dsh-skill-curator) | 0 | 2026-12-03 | 2026-12-03 | Agent-managed skills for DeepSeek Harness: a skill_manage tool, session-review forks, provenance tiers, soft archive, per-entry rollback, and a sidebar panel. |
| 115 | [charles-fin-leo-mc/dsh-skin-liquid-pistachio](https://github.com/charles-fin-leo-mc/dsh-skin-liquid-pistachio) | 0 | 2026-12-03 | 2026-12-03 | 液态玻璃马卡龙主题 for DeepSeek Harness · 三套配色 + 昼夜双模式 |
| 116 | [chenfongchong7-pixel/dsh-workspace-clean](https://github.com/chenfongchong7-pixel/dsh-workspace-clean) | 0 | 2026-11-28 | 2026-12-03 | DeepSeek Harness 工作区清理工具：智能体结束编码/探索任务后按流程清理残留文件，删除命令须经用户确认才执行 |
| 117 | [chenjie-cloud/dsh-freehand](https://github.com/chenjie-cloud/dsh-freehand) | 0 | 2026-12-03 | 2026-12-03 | microsoft/FreeHand dsh port  |
| 118 | [ChenXY-dev/collab-canvas](https://github.com/ChenXY-dev/collab-canvas) | 0 | 2026-10-01 | 2026-12-03 | DSH 协作画布插件（话布）：人和 AI 共写的 Markdown 文档面。AI 通过 canvas_* 工具读写，带版本冲突检测、可撤销历史与文件持久化。 |
| 119 | [chliny/dsh-permission-auto-default](https://github.com/chliny/dsh-permission-auto-default) | 0 | 2026-12-02 | 2026-12-03 | 让DSH的新会话以「自动审查」（Auto review）为预设权限 |
| 120 | [chliny/dsh-workspace-order](https://github.com/chliny/dsh-workspace-order) | 0 | 2026-12-03 | 2026-12-03 | 支持DSH工作区排序 |
| 121 | [ChrisGanbare/dsh-sidechat](https://github.com/ChrisGanbare/dsh-sidechat) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness side chats: selection or direct entry, native child sessions, backhaul and save. |
| 122 | [ChrisGanbare/dsh-tobottom-pulse](https://github.com/ChrisGanbare/dsh-tobottom-pulse) | 0 | 2026-12-03 | 2026-12-03 | Codex-style running indicator for the DSH chat scroll-to-bottom button: three waving dots while a session runs, arrow on hover. |
| 123 | [CilaWaller/opencodego-buddy](https://github.com/CilaWaller/opencodego-buddy) | 0 | 2026-12-03 | 2026-12-03 | Probes an llm-pi-ai route and writes the usable models back: opencode-go catalog refresh, quota sidebar, and one-click NVIDIA model probe with per-model latency. |
| 124 | [Cirmaster/dsh-balance-panel](https://github.com/Cirmaster/dsh-balance-panel) | 0 | 2026-12-03 | 2026-12-03 | 在输入框下方常驻一行：本会话消费 · 账户余额 · 峰谷时段。按会话逐笔记账，余额跟随当前模型渠道，点击查看明细。 One line under the composer: per-conversation spend, the balance behind your selected model, and peak/off-peak billing. Free balance lookups. |
| 125 | [Closegamer/ai-short-answer-dsh](https://github.com/Closegamer/ai-short-answer-dsh) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin that makes cloud LLMs answer briefly by default and expand only when you ask for detail. |
| 126 | [Closegamer/deepseek-models-discount-time-dsh](https://github.com/Closegamer/deepseek-models-discount-time-dsh) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek peak price plugin for DeepSeek Harness: adds the current token price window to every session. |
| 127 | [Closegamer/kitchen-boops-dsh](https://github.com/Closegamer/kitchen-boops-dsh) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin that plays three boop sounds when the agent finishes an answer. |
| 128 | [Closegamer/universal-llm-prompt-anonymizer-dsh](https://github.com/Closegamer/universal-llm-prompt-anonymizer-dsh) | 0 | 2026-12-03 | 2026-12-03 | Universal LLM Prompt Anonymizer for DeepSeek Harness: local PII proxy for cloud LLMs. |
| 129 | [cloudwqy/dsh-desktop-alert](https://github.com/cloudwqy/dsh-desktop-alert) | 0 | 2026-12-03 | 2026-12-03 | DSH 挂在后台时的 Windows 桌面提醒：系统通知或可点穿的全屏弹幕。Windows toasts or click-through desktop danmaku for DeepSeek Harness. |
| 130 | [cndoin/dsh-lean4](https://github.com/cndoin/dsh-lean4) | 0 | 2026-12-03 | 2026-12-03 | Lean 4 formal verification plugin for DeepSeek Harness (dsh) — resident LSP, tactic goals, Lake tasks &amp; right-sidebar live monitor |
| 131 | [Coldwings/dsh-quire](https://github.com/Coldwings/dsh-quire) | 0 | 2026-12-02 | 2026-12-03 | Interactive result pages for DeepSeek Harness sessions. |
| 132 | [crrvx/dsh-transcript-zoom](https://github.com/crrvx/dsh-transcript-zoom) | 0 | 2026-12-02 | 2026-12-03 | dsh 缩放会话正文 |
| 133 | [cuoduidui/capability-guard](https://github.com/cuoduidui/capability-guard) | 0 | 2026-12-03 | 2026-12-03 | Cross-harness capability guard skill for DSH: audit loaded skills and MCP tools, score overlaps, and disable a skill by moving it out of every scan root, reversibly. |
| 134 | [cuoduidui/dsh-plugin-capability-manager](https://github.com/cuoduidui/dsh-plugin-capability-manager) | 0 | 2026-12-03 | 2026-12-03 | Capability Manager for DeepSeek Harness: audit, score, and reversibly trim the skills and MCP tools the model can see. |
| 135 | [danielwf8726/dsh-bili-vix](https://github.com/danielwf8726/dsh-bili-vix) | 0 | 2026-11-28 | 2026-12-03 | bili-vix b站恐贪明灯插件 |
| 136 | [dingzy53/dsh-plugin-chat-mode](https://github.com/dingzy53/dsh-plugin-chat-mode) | 0 | 2026-12-01 | 2026-12-03 | Chat / Code mode switch for DeepSeek Harness: Chat mode shows the official DeepSeek chat-demo UI |
| 137 | [doubleLLL3/dsh-awesome-workspace-ux](https://github.com/doubleLLL3/dsh-awesome-workspace-ux) | 0 | 2026-12-03 | 2026-12-03 | Workspace UX for DeepSeek Harness: recent-activity group ordering, pinned shelf, workspace colours with remote marks, and the workspace name beside the composer. |
| 138 | [EarnMikasong/dsh-chat-bookmark](https://github.com/EarnMikasong/dsh-chat-bookmark) | 0 | 2026-12-03 | 2026-12-03 | Bookmark chat turns in DeepSeek Harness and highlight matching ticks in blue on the right-hand turn navigator. |
| 139 | [endlessstary/dsh-whale-heart](https://github.com/endlessstary/dsh-whale-heart) | 0 | 2026-11-25 | 2026-12-03 | 情绪、记忆与关系，让大肥鱼拥有自己的心 |
| 140 | [EoLW/dsh-selection-explainer](https://github.com/EoLW/dsh-selection-explainer) | 0 | 2026-12-03 | 2026-12-03 | Explain a selected term in a small card, without writing to the conversation |
| 141 | [faith372/dsh-notes-wall](https://github.com/faith372/dsh-notes-wall) | 0 | 2026-12-03 | 2026-12-03 | Sticky-note wall for DeepSeek Harness: sidebar entry, random colours, drag-to-resize cards, per-note typography. |
| 142 | [feiyuwsg/dsh-shiguang-handover](https://github.com/feiyuwsg/dsh-shiguang-handover) | 0 | 2026-12-02 | 2026-12-03 | 给 AI 一副不会忘的骨架：交接三行、清单与白名单、一次体检。DeepSeek Harness plugin with three tools: init / handover / check. |
| 143 | [ffr-41/dsh-anchor-kit](https://github.com/ffr-41/dsh-anchor-kit) | 0 | 2026-12-03 | 2026-12-03 | Keeps a long agent session recoverable after context compaction: a nudge to re-read the summary, an edit ledger that flags a sudden block-count drop, structure and dependency checks, and pointer-only recall over the session log. |
| 144 | [FireCatRush/dsh-cardbench](https://github.com/FireCatRush/dsh-cardbench) | 0 | 2026-11-27 | 2026-12-03 | DeepSeek Harness 白板插件。按组整理卡片，在自由画布上摆放任务，用有向或无向连线连接节点，并从节点继续 Agent 讨论。 |
| 145 | [FJT-ing/dsh-plugin-agnes-image](https://github.com/FJT-ing/dsh-plugin-agnes-image) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness plugin: Agnes image generation tool and a settings-page console. |
| 146 | [FJT-ing/dsh-plugin-android-adb](https://github.com/FJT-ing/dsh-plugin-android-adb) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness plugin: Android ADB phone control and an in-DSH workbench; ships a companion Android APK for Tailscale, wireless debugging and one-tap pairing. |
| 147 | [fluxvita/saveslot-dsh-plugin](https://github.com/fluxvita/saveslot-dsh-plugin) | 0 | 2026-12-01 | 2026-12-03 | Connect DSH to SaveSlot: the user's long-term record shared by every agent |
| 148 | [flyyly/dsh-codexUI-style](https://github.com/flyyly/dsh-codexUI-style) | 0 | 2026-12-03 | 2026-12-03 | Codex-style DSH interface with built-in SSH remote projects, workspace picker, archived chat management, and a balance indicator. |
| 149 | [FormaMindPro/dsh-vibeforma](https://github.com/FormaMindPro/dsh-vibeforma) | 0 | 2026-12-02 | 2026-12-03 | VibeForma speech-to-text plugin for DeepSeek Harness (DSH): microphone button, file transcription tools, setup master |
| 150 | [free5394/dsh-prompt-optimizer-plus](https://github.com/free5394/dsh-prompt-optimizer-plus) | 0 | 2026-12-03 | 2026-12-03 | DSH 插件：输入框内一键优化提示词，vendor 上游 prompt-optimizer 模板并保持逐字保真（AGPL-3.0-only） |
| 151 | [fsyyft-ai/dsh-feishu-bridge](https://github.com/fsyyft-ai/dsh-feishu-bridge) | 0 | 2026-12-02 | 2026-12-03 | DSH 的飞书桥接插件。 |
| 152 | [FukeWang/dsh-quick-buttons](https://github.com/FukeWang/dsh-quick-buttons) | 0 | 2026-12-02 | 2026-12-03 | One-click prompt and shell-command buttons scoped to a single conversation for DeepSeek Harness. |
| 153 | [FukeWang/dsh-xp-pixel-font](https://github.com/FukeWang/dsh-xp-pixel-font) | 0 | 2026-12-02 | 2026-12-03 | Bundles a 12px pixel font for the XP Luna theme so the XP text look is consistent across platforms. |
| 154 | [FukeWang/dsh-xp-sidebar-skin](https://github.com/FukeWang/dsh-xp-sidebar-skin) | 0 | 2026-12-02 | 2026-12-03 | Restyles the Better Sidebar panel with Windows XP chrome for the XP Luna skin. |
| 155 | [fxxxysh-andy/dsh-office-mode](https://github.com/fxxxysh-andy/dsh-office-mode) | 0 | 2026-09-27 | 2026-12-03 | dsh办公插件 |
| 156 | [git-xuliang/dsh-intranet-skill-hub](https://github.com/git-xuliang/dsh-intranet-skill-hub) | 0 | 2026-12-03 | 2026-12-03 | DSH plugin: manage intranet skills from a skill-dist-server (list/install/update/uninstall/download), with an in-app settings page. |
| 157 | [gittuyn/dsh-trae-multi](https://github.com/gittuyn/dsh-trae-multi) | 0 | 2026-11-30 | 2026-12-03 | Several trae.cn accounts serving at the same time behind one model-picker entry — a DeepSeek Harness plugin with credit readout, account scanning and expiry-aware account selection. |
| 158 | [gknows/dsh-collab-review](https://github.com/gknows/dsh-collab-review) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness 的显式协作评审插件：/collab-review 触发只读评审者返回结构化问题清单，主 agent 逐条裁决修复后交付。支持子 agent 与 Claude Code 两种评审后端，配置可在界面完成。 |
| 159 | [gonh70216230/dsh-doc-analysis](https://github.com/gonh70216230/dsh-doc-analysis) | 0 | 2026-12-03 | 2026-12-03 | DSH plugin: local document analysis (PDF/DOCX/PPTX/XLSX/EPUB), offline OCR for scanned pages, and an offline catalog of document tooling. |
| 160 | [goolw374-arch/dsh-requirement-aligner](https://github.com/goolw374-arch/dsh-requirement-aligner) | 0 | 2026-12-03 | 2026-12-03 | 需求对齐闸门：需求模糊、变更或冲突时强制弹窗追问与报告确认，期间只读隔离。DeepSeek Harness 插件 |
| 161 | [gotohkiichi/dsh-plugin-improve-codebase-architecture](https://github.com/gotohkiichi/dsh-plugin-improve-codebase-architecture) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin: find deepening opportunities in a codebase, render a self-contained HTML report, then grill the candidate you pick. |
| 162 | [grigri201/nacha-editor](https://github.com/grigri201/nacha-editor) | 0 | 2026-11-28 | 2026-12-03 | Nacha 是为 DeepSeek Harness Desktop 开发的 CoC7 模组编辑器。你可以在故事板上手动编辑，或者让 AI 帮你编辑跑团模组，最后将模组导出为 PDF 或带插图的 Markdown。 |
| 163 | [GT-610/dsh-surcharge-guard](https://github.com/GT-610/dsh-surcharge-guard) | 0 | 2026-11-18 | 2026-12-03 | Compact DeepSeek Harness context before configured model surcharge thresholds. |
| 164 | [gua-zi-ke/dsh-qa-split](https://github.com/gua-zi-ke/dsh-qa-split) | 0 | 2026-12-03 | 2026-12-03 | DSH 插件：把每个回合排成左提问、右回答的双栏视图，带彩色画框、可拖动分割线与旧回答折叠。 |
| 165 | [guangfengs/dsh-agent-map](https://github.com/guangfengs/dsh-agent-map) | 0 | 2026-12-02 | 2026-12-03 | A live map of the DeepSeek Harness session in the right sidebar: stations, pulses, a flow graph and a feed. / 右侧边栏里的实时会话地图。 |
| 166 | [guo-zhuang999/dsh-work-memory-convenience](https://github.com/guo-zhuang999/dsh-work-memory-convenience) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness 插件：按会话工作模式——规则注入、会话收尾三分类归档、对话内开关。一键开启工作模式，不用担心跨对话还要重新训练了，自动整理对话，分类，持久记忆文件夹（规则层）会在每次对话之前读取，保证之前的记忆，会在每次对话之后总结信息。Skill 文件夹可以总结之前工作的正确步骤，确保下次相似工作可以顺畅进行。无用文件夹并非无用，可以定期看看有什么落下的手动补充进持久记忆文件夹（规则层） |
| 167 | [h2ohorse/dsh-mimo-plan](https://github.com/h2ohorse/dsh-mimo-plan) | 0 | 2026-12-03 | 2026-12-03 | DSH sidebar plugin: hover card for MiMo Token Plan quota progress and per-model token usage via official platform APIs |
| 168 | [hackgun/dsh-mobile-relay-plugin](https://github.com/hackgun/dsh-mobile-relay-plugin) | 0 | 2018-01-04 | 2026-12-03 | Outbound WebSocket relay so the phone app can reach this DSH from anywhere without opening inbound ports. Zero-dependency DSH plugin. |
| 169 | [halo1699/excalidraw-board](https://github.com/halo1699/excalidraw-board) | 0 | 2026-12-02 | 2026-12-03 | Excalidraw whiteboard panel for the DeepSeek Harness Web GUI: aggregates .excalidraw files from every workspace as a collapsible folder tree, with an agent tool for listing, reading and saving boards. |
| 170 | [handelxh/dsh-desktop-notify](https://github.com/handelxh/dsh-desktop-notify) | 0 | 2026-12-03 | 2026-12-03 | Zed-style desktop floating card for DeepSeek Harness: session finished / confirmation waiting / question asked. |
| 171 | [Haruka06317/dsh-connect-astudio](https://github.com/Haruka06317/dsh-connect-astudio) | 0 | 2026-12-03 | 2026-12-03 | 把本机 AStudio 已登录账号的模型接入 DeepSeek Harness：账号池、短信/密码/微信登录、模型目录、点数积分胶囊 |
| 172 | [Haruka06317/dsh-connect-autoclaw](https://github.com/Haruka06317/dsh-connect-autoclaw) | 0 | 2026-12-03 | 2026-12-03 | AutoClaw model connector for DeepSeek Harness: local accounts, model controls, credit visibility and resilient tool streaming. |
| 173 | [hentai-joshu/dsh-session-finder](https://github.com/hentai-joshu/dsh-session-finder) | 0 | 2026-12-03 | 2026-12-03 | DSH 跨会话全文搜索浮窗（Ctrl+F 搜所有历史对话、中文任意子串、点结果跳到那句话）的 macOS 分支：在上游 dsh-search-plus 与 zyl33687 的定位重写之上，修掉建库时卡住宿主的问题 |
| 174 | [HITM-L/dsh-embedded-browser-next](https://github.com/HITM-L/dsh-embedded-browser-next) | 0 | 2026-12-02 | 2026-12-03 | A browser living inside DeepSeek Harness (DSH): one tab per session, 26 AI tools, plus Sidebar / Float / Real Window human takeover — AI-maintained fork of imroc/dsh-embedded-browser. |
| 175 | [hrz-x/dsh-md-zh-translate](https://github.com/hrz-x/dsh-md-zh-translate) | 0 | 2026-12-02 | 2026-12-03 | 在 DeepSeek Harness Web GUI 的右侧面板里，用中文读 Markdown 文件。 |
| 176 | [huangxicheng1/dsh-hxc-homepage](https://github.com/huangxicheng1/dsh-hxc-homepage) | 0 | 2026-12-01 | 2026-12-03 | A DSH panel with token totals, a yearly activity heatmap, model and tool rankings, workspace cards and recent sessions. |
| 177 | [huanlanmie/dsh-era](https://github.com/huanlanmie/dsh-era) | 0 | 2026-12-02 | 2026-12-03 | ERA (Flat UCB tree search) experiment dashboard and remote GPU orchestration plugin for DeepSeek Harness (DSH). |
| 178 | [HuayiDudu/Pixel-agent-studio](https://github.com/HuayiDudu/Pixel-agent-studio) | 0 | 2026-12-03 | 2026-12-03 | A pixel-painting plugin for agent especially for dsh |
| 179 | [iamvinico/dsh](https://github.com/iamvinico/dsh) | 0 | 2026-12-02 | 2026-12-03 | iamvinico plugins for the DeepSeek Harness |
| 180 | [imxieZ/dsh-PRISM](https://github.com/imxieZ/dsh-PRISM) | 0 | 2026-11-30 | 2026-12-03 | Prism Auto Research for DeepSeek Harness (DSH): literature review, research maps, experiment agents, and a Web/Desktop research workbench. |
| 181 | [ixww/dsh-plugins](https://github.com/ixww/dsh-plugins) | 0 | 2026-12-03 | 2026-12-03 | A collection of DSH plugins: SCAPI media generation and more to come. |
| 182 | [jamesZrc/dsh-mobile-wechat](https://github.com/jamesZrc/dsh-mobile-wechat) | 0 | 2026-12-02 | 2026-12-03 | DSH 手机端界面：会话列表、聊天页、任务组、技能、用量、我——只在手机窄屏生效，PC 端保持原样。 |
| 183 | [jamesZrc/dsh-zrc-usage](https://github.com/jamesZrc/dsh-zrc-usage) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek 余额与 Token 用量面板（DSH 插件） |
| 184 | [Jason25417/studymate-dsh](https://github.com/Jason25417/studymate-dsh) | 0 | 2026-12-02 | 2026-12-03 | StudyMate for DeepSeek Harness 0.2.2 — a patched fork of Cattofu's Study-Mate (MIT) with a clickable progress chip, lesson PDF export and layout fixes. |
| 185 | [jiapengkong27-cmyk/dsh-notebook](https://github.com/jiapengkong27-cmyk/dsh-notebook) | 0 | 2026-12-03 | 2026-12-03 | Page-grounded study notebook for DeepSeek Harness: answers cite your own material, quizzes and spaced review from the pages you uploaded. |
| 186 | [jidekaixin2dian/dsh-recall-search](https://github.com/jidekaixin2dian/dsh-recall-search) | 0 | 2026-12-02 | 2026-12-03 | Spotlight-style cross-workspace recall search for DSH sessions, with snippet quoting into the composer. |
| 187 | [jmyuwj/dsh-workspace-bot](https://github.com/jmyuwj/dsh-workspace-bot) | 0 | 2026-12-03 | 2026-12-03 | Workspace-bound Bot shortcuts and per-session settings plugin for DeepSeek Harness (DSH) |
| 188 | [jove-rina/rinova-dsh-subagent-model-badge](https://github.com/jove-rina/rinova-dsh-subagent-model-badge) | 0 | 2026-12-03 | 2026-12-03 | DSH plugin: shows the provider/model each session and subagent conversation actually uses, with a subagent model dropdown. |
| 189 | [jshaofa1-svg/DSH-Work](https://github.com/jshaofa1-svg/DSH-Work) | 0 | 2026-12-03 | 2026-12-03 | Versioned hierarchical workflow editor and SOP plugin for DeepSeek Harness |
| 190 | [JulyFai/dsh-chat-mode](https://github.com/JulyFai/dsh-chat-mode) | 0 | 2026-12-03 | 2026-12-03 | Chat mode for DeepSeek Harness: a light agent preset with on-demand web search, plus a two-button New Session row. |
| 191 | [JV-1054/focus-fabric-dsh](https://github.com/JV-1054/focus-fabric-dsh) | 0 | 2026-12-03 | 2026-12-03 | ADHD-friendly output shaping for DeepSeek Harness. |
| 192 | [JYXxXYXxX/dsh-connect-doubao-bili](https://github.com/JYXxXYXxX/dsh-connect-doubao-bili) | 0 | 2026-12-03 | 2026-12-03 | Fork of dsh-connect-doubao-plus that tunnels Doubao chat requests through the local bili proxy so they are attributed to the current DeepSeek Harness session and qualify for context compression, keeping the upstream scan-login session and quota dashboard. |
| 193 | [JYXxXYXxX/dsh-connect-minimaxcode-bili](https://github.com/JYXxXYXxX/dsh-connect-minimaxcode-bili) | 0 | 2026-12-03 | 2026-12-03 | Fork of dsh-connect-minimaxcode that tunnels MiniMax Code chat requests through the local bili proxy so they are attributed to the current DeepSeek Harness session and qualify for context compression, keeping the upstream local login-state credentials. |
| 194 | [JYXxXYXxX/dsh-connect-qoder-bili](https://github.com/JYXxXYXxX/dsh-connect-qoder-bili) | 0 | 2026-12-03 | 2026-12-03 | Fork of dsh-connect-qoder that tunnels Qoder chat requests through the local bili proxy so they are attributed to the current DeepSeek Harness session and qualify for context compression. |
| 195 | [JYXxXYXxX/dsh-connect-trae-bili](https://github.com/JYXxXYXxX/dsh-connect-trae-bili) | 0 | 2026-12-03 | 2026-12-03 | Fork of dsh-connect-trae-models that tunnels Trae chat requests through the local bili proxy so they are attributed to the current DeepSeek Harness session and qualify for context compression, keeping the upstream multi-account credential pool. |
| 196 | [kamisangk/dsh-sync](https://github.com/kamisangk/dsh-sync) | 0 | 2026-11-24 | 2026-12-03 | DeepSeek Harness 多机同步与远端备份插件：通过 WebDAV 或 Git 同步插件、设置、模型、MCP 与 Skill 配置，支持独立远端快照备份与定时任务。 |
| 197 | [Kianchales/dsh-plugin-organizer](https://github.com/Kianchales/dsh-plugin-organizer) | 0 | 2026-12-02 | 2026-12-03 | DSH plugin organizer: multi-tag installed DeepSeek Harness plugins (tags are categories), batch tagging and toggling, right-click tagging with inline tag creation. 插件分类管理 / 打标签 / 批量启停。 |
| 198 | [kid-wang/dsh-market-inline-comments](https://github.com/kid-wang/dsh-market-inline-comments) | 0 | 2026-12-03 | 2026-12-03 | The dsh-market plugin lets you view and submit comments directly inside the plugin without having to jump to the GitHub repository |
| 199 | [koopmannleon19977-cmyk/dsh-unthrottle](https://github.com/koopmannleon19977-cmyk/dsh-unthrottle) | 0 | 2026-11-29 | 2026-12-03 | Model routes for DeepSeek Harness from your API keys and subscription plans, with a failover pool and a cockpit. |
| 200 | [krintcal/dsh-muninn](https://github.com/krintcal/dsh-muninn) | 0 | 2026-10-24 | 2026-12-03 | Muninn — Zero-dependency long-term memory &amp; SOUL engine for DeepSeek Harness (SQLite FTS5, 256d local HRR semantic vectors, 1-hop Graph-RAG, session recall &amp; visual memory console) |
| 201 | [ku4nc4/dsh-skillwright](https://github.com/ku4nc4/dsh-skillwright) | 0 | 2026-12-02 | 2026-12-03 | A learning loop for DeepSeek Harness that creates new skills itself, but only proposes diffs for ones you already wrote. Fork of dsh-learn (MIT). |
| 202 | [Kyf-eng/dsh-cacheline](https://github.com/Kyf-eng/dsh-cacheline) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin: prompt-cache compiler, prefix X-ray blame workbench, and anti-loss silent keepalive engine. |
| 203 | [lamnguyen3119/dsh-memory](https://github.com/lamnguyen3119/dsh-memory) | 0 | 2026-12-03 | 2026-12-03 | Bộ nhớ dài hạn cho DeepSeek Harness (DSH): mỗi ký ức là 1 file = 1 commit git, chỉ mục FTS/embedding, 18 tool memory_* và trang quản lý trong Web UI. |
| 204 | [lamnguyen3119/dsh-vietnamese-language-pack](https://github.com/lamnguyen3119/dsh-vietnamese-language-pack) | 0 | 2026-12-03 | 2026-12-03 | Gói ngôn ngữ Tiếng Việt cho DeepSeek Harness (DSH): 60 namespace / 3.150 chuỗi, tự lùi về tiếng Anh khi thiếu. |
| 205 | [Langdex/dsh-keep-fit](https://github.com/Langdex/dsh-keep-fit) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness（DSH）插件：每日训练计划、模板复用、按日/周/月与训练项目的统计、历史记录管理，并支持导出 Markdown。 |
| 206 | [laraveladmin-cn/dsh-stay-awake](https://github.com/laraveladmin-cn/dsh-stay-awake) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin that keeps your machine awake only while unattended work is still running — agent turns, background jobs, manual compaction — then releases automatically and plays a completion sound. macOS, Windows, Linux. Zero runtime dependencies, MIT. |
| 207 | [laurence8023/dsh-ig5-badge-hider](https://github.com/laurence8023/dsh-ig5-badge-hider) | 0 | 2026-12-03 | 2026-12-03 | Hides the Infinite Gen 5 composer badge in DeepSeek Harness with a single CSS rule. |
| 208 | [lawrsp/dsh-model-guard](https://github.com/lawrsp/dsh-model-guard) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness（DSH）的按目录模型白名单插件：锁定输入框，模型选择器和发送按钮变红，并通过 Host pre-step 阻止不允许的模型请求；规则保存在 DSH profile 中，多浏览器共享。 |
| 209 | [lay-folk/dsh-dispatch-evidence](https://github.com/lay-folk/dsh-dispatch-evidence) | 0 | 2026-12-03 | 2026-12-03 | Parallel evidence-backed dispatch for DSH — fan out read-only subagents that must cite source files, then verify every quotation mechanically in code. · DSH 并行证据型派发：子智能体必须交文件锚点引文，由插件代码逐条回源比对。 |
| 210 | [lay-folk/dsh-lazy-boot](https://github.com/lay-folk/dsh-lazy-boot) | 0 | 2026-12-03 | 2026-12-03 | Staged boot for DSH — defer heavy/non-critical plugins past first paint, then mount them in four stages. · DSH 分阶段启动：把重型插件推迟到窗口出现之后再逐步挂载，缩短开窗等待。 |
| 211 | [lay-folk/dsh-pvf-toolkit](https://github.com/lay-folk/dsh-pvf-toolkit) | 0 | 2026-12-03 | 2026-12-03 | DSH sidebar PVF compiler — unpack, browse, preview and rebuild DNF/DFO Script.pvf archives with byte-exact round-trip. · DSH 侧边栏 PVF 编译工具：解包、浏览、预览并逐字节重建 DNF/DFO 的 Script.pvf。 |
| 212 | [lc69282940/dsh-resend](https://github.com/lc69282940/dsh-resend) | 0 | 2026-10-01 | 2026-12-03 | 为 **DeepSeek Harness 桌面端**增加「重新生成」「编辑」按钮。使用宿主真实 V4 替换协议修改上下文，聊天隐藏旧轮，轨迹和磁盘日志保留原始记录。 |
| 213 | [LeeonDaa/dsh-pr-northstar](https://github.com/LeeonDaa/dsh-pr-northstar) | 0 | 2026-12-03 | 2026-12-03 | Trajectory-aware PR review for GitHub and GitCode, delivered as a DeepSeek Harness plugin. |
| 214 | [LeeonDaa/dsh-ssh-guard](https://github.com/LeeonDaa/dsh-ssh-guard) | 0 | 2026-12-03 | 2026-12-03 | Guarded SSH remote development for DeepSeek Harness: per-session policy, container confinement, and an agent bypass tripwire. |
| 215 | [leonardrua/dsh-deep-research](https://github.com/leonardrua/dsh-deep-research) | 0 | 2026-12-02 | 2026-12-03 | Gemini-style deep research plugin for DeepSeek Harness: autonomous multi-round web investigation with validated, cited Markdown reports. |
| 216 | [Lh1314-China/dsh-yebian](https://github.com/Lh1314-China/dsh-yebian) | 0 | 2026-12-03 | 2026-12-03 | Night Letter - a dialogue-fiction studio for DeepSeek Harness: two rooms, per-session/per-character memory, glass UI, local data. |
| 217 | [lieliedragon-commits/dsh-token-ledger](https://github.com/lieliedragon-commits/dsh-token-ledger) | 0 | 2026-12-01 | 2026-12-03 | Local-first token usage and coding plan ledger for DeepSeek Harness |
| 218 | [LiGuanHongO/dsh-novel-valves](https://github.com/LiGuanHongO/dsh-novel-valves) | 0 | 2026-12-03 | 2026-12-03 | 把长篇小说的阀门做成 DeepSeek Harness 插件：机械门、账本一致性、已发布章节冻结、补圆闭环、交付检查 |
| 219 | [Like6666666666/dsh-voice-plugin](https://github.com/Like6666666666/dsh-voice-plugin) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness 语音插件：流式文字分句播报 + 7 组可自定义事件音效（MOSS 风格启动音） |
| 220 | [liujianqiao701/dsh-pentest-framework](https://github.com/liujianqiao701/dsh-pentest-framework) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness ??????:???? ? ???? ? ????/???? ? ?? SQL??/??/XSS ? ????? ? ???????(???????)? |
| 221 | [liyu56563-maker/dsh-p3r-ui](https://github.com/liyu56563-maker/dsh-p3r-ui) | 0 | 2026-11-24 | 2026-12-03 | P3R style theme for the DeepSeek Harness Web UI - sea backdrop, frosted sidebar, moon-phase indicators, P3R dialogue-plate composer. |
| 222 | [lpf20200901/dsh-product-flow](https://github.com/lpf20200901/dsh-product-flow) | 0 | 2026-12-03 | 2026-12-03 | 产品进度：一屏看清项目走到哪 |
| 223 | [luzi2333/ppt-cn](https://github.com/luzi2333/ppt-cn) | 0 | 2026-12-03 | 2026-12-03 | 中文 PPT 技能：按「人味」标准写文案，产出真实 .pptx。含 13 条语言黑名单与一个成品扫描器。 |
| 224 | [lymk1998/agent-sandbox](https://github.com/lymk1998/agent-sandbox) | 0 | 2026-11-22 | 2026-12-03 | superagent agent work repo |
| 225 | [m38d1/dsh-persian](https://github.com/m38d1/dsh-persian) | 0 | 2026-12-03 | 2026-12-03 | Persian (Farsi) support for DeepSeek Harness in one plugin: per-block RTL, Persian font picker, correct code comments. |
| 226 | [makhukovdima-creator/dsh-wallet-strip](https://github.com/makhukovdima-creator/dsh-wallet-strip) | 0 | 2026-12-03 | 2026-12-03 | Money left on your DeepSeek API key or account wallet, in a strip under the chat composer - with a spend ledger, peak/off-peak tariff clock and an api_balance tool for the agent. |
| 227 | [maque2333/dsh-ui-local-profile](https://github.com/maque2333/dsh-ui-local-profile) | 0 | 2026-12-03 | 2026-12-03 | DSH local display profile: custom avatar/name in the sidebar footer (install as a DSH bundle) |
| 228 | [maque2333/dsh-ui-split-pane](https://github.com/maque2333/dsh-ui-split-pane) | 0 | 2026-12-03 | 2026-12-03 | DSH same-Session split view: read-only context pane beside the normal conversation (install as a DSH bundle) |
| 229 | [maro114510/dsh-matriarch](https://github.com/maro114510/dsh-matriarch) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness plugin that lets one session send a message to another, and stops relay chains without new user input |
| 230 | [maro114510/dsh-workspace-model](https://github.com/maro114510/dsh-workspace-model) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin that starts new sessions in a workspace on a model bound to that workspace |
| 231 | [maxisoft-git/dsh-auto-update](https://github.com/maxisoft-git/dsh-auto-update) | 0 | 2026-12-03 | 2026-12-03 | Applies newer plugin releases automatically at DeepSeek Harness startup through the plugin market's update API: version policy, include/exclude lists, a quiet-moment wait while an agent is mid-turn, /auto-update command, dry run and last-run state. Off means nothing is checked or installed. |
| 232 | [Minestar114514/dsh-fairy-theme](https://github.com/Minestar114514/dsh-fairy-theme) | 0 | 2026-11-26 | 2026-12-03 | 一个面向 DeepSeek Harness（DSH）的 Fairy 主题：HDD 深色/日间皮肤、新会话页大眼睛与字标、侧栏余额卡、语音包，以及用本机 GPT-SoVITS 朗读回复。 |
| 233 | [mjc69213/dsh-ttsr](https://github.com/mjc69213/dsh-ttsr) | 0 | 2026-12-03 | 2026-12-03 | Configurable TTSR tool-call safety rules for DeepSeek Harness |
| 234 | [mmmying/dsh-trajectory-reader](https://github.com/mmmying/dsh-trajectory-reader) | 0 | 2026-12-03 | 2026-12-03 | DSH 轨迹解读：把轨迹每一步写成看得懂的中文，点开看详情，英文说明用 Bing 翻译。 |
| 235 | [MorseWayne/dsh-mcp-manage](https://github.com/MorseWayne/dsh-mcp-manage) | 0 | 2026-11-24 | 2026-12-03 | Drop-in upgrade for DSH Web Connectors: unified mcp_search on-demand gateway (less prompt bloat, per-agent isolation, cache-stable reconnects), remote manual OAuth callback, and Codex plugin/skill import with 3-way diff updates. |
| 236 | [Mr-Y-LYB/liquid-glass-skin](https://github.com/Mr-Y-LYB/liquid-glass-skin) | 0 | 2026-12-02 | 2026-12-03 | Liquid glass skin for DeepSeek Harness - keeps the active theme's palette, only lowers background opacity. Layers over Claude-style instead of replacing it. |
| 237 | [mskproger/dsh-phone-bridge](https://github.com/mskproger/dsh-phone-bridge) | 0 | 2026-12-03 | 2026-12-03 | Open your running DeepSeek Harness on a phone through a TLS reverse proxy, protected by an access key |
| 238 | [mskproger/dsh-web-push](https://github.com/mskproger/dsh-web-push) | 0 | 2026-12-03 | 2026-12-03 | Native Web Push notifications for the DeepSeek Harness home-screen web app when the agent needs approval |
| 239 | [multigram/dsh-hardware-lite](https://github.com/multigram/dsh-hardware-lite) | 0 | 2026-12-03 | 2026-12-03 | Free KiCad &amp; hardware design starter kit for DeepSeek Harness — bundled 5-step Lite Skill + native KiCad CLI tools (board summary, ERC/DRC checks, 3D &amp; layer previews). |
| 240 | [mysterycode-liwen/dsh-cloudflared-tunnel](https://github.com/mysterycode-liwen/dsh-cloudflared-tunnel) | 0 | 2026-11-27 | 2026-12-03 | DSH 插件：从左侧栏管理 cloudflared CLI 与 Cloudflare Tunnel、Ingress 路由、快速隧道。 |
| 241 | [napa3um/dsh-no-auth](https://github.com/napa3um/dsh-no-auth) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness plugin that skips the Web client's launch-token check, so the GUI opens without a ?token= URL — convenient for devcontainers and local proxies. |
| 242 | [napa3um/dsh-session-delete](https://github.com/napa3um/dsh-session-delete) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness plugin: a real Delete action for sessions — removes the stored log, subagent sessions, orphaned attachments and reminders. |
| 243 | [nightshadecf/dsh-pwa-fix](https://github.com/nightshadecf/dsh-pwa-fix) | 0 | 2026-12-03 | 2026-12-03 | PWA install fix for DeepSeek Harness: a tokenless manifest start URL that authenticates after Chrome's launcher cold start. |
| 244 | [odysseykernelt/dsh-carddeck](https://github.com/odysseykernelt/dsh-carddeck) | 0 | 2026-12-02 | 2026-12-03 | DSH回复美化插件 |
| 245 | [olegedly/dsh-plugin-jev-mcp](https://github.com/olegedly/dsh-plugin-jev-mcp) | 0 | 2026-12-02 | 2026-12-03 | Jev decision models (TypeSafe System One) as always-available MCP tools for DeepSeek Harness, over an OpenCode Go subscription. |
| 246 | [OrangeNekoo/dsh-mcp_and_skills-manager](https://github.com/OrangeNekoo/dsh-mcp_and_skills-manager) | 0 | 2026-11-29 | 2026-12-03 | 在DSH中可视化的管理MCP和Skills/Management MCP and Skills visualized in DSH |
| 247 | [overboming/dsh-freehand](https://github.com/overboming/dsh-freehand) | 0 | 2026-12-03 | 2026-12-03 | Freehand agent preset for DeepSeek Harness: one shell, a context file the model edits itself, one context meter per turn. |
| 248 | [oxmumu3/dsh-ecosystem-feed](https://github.com/oxmumu3/dsh-ecosystem-feed) | 0 | 2026-11-04 | 2026-12-03 | 第三方 DSH 生态精选：公共 feed + Personal Agent 轻量订阅 |
| 249 | [oxmumu3/dsh-reel-desk](https://github.com/oxmumu3/dsh-reel-desk) | 0 | 2026-11-14 | 2026-12-03 | 制片台 (Reel Desk) — Storyboard-driven product &amp; explainer video workbench for DeepSeek Harness |
| 250 | [Paimonshen/dsh-code-lab](https://github.com/Paimonshen/dsh-code-lab) | 0 | 2026-12-03 | 2026-12-03 | 代码实验室 — DSH 插件：四语言悬浮运行面板 / 课程关卡评判 / 笔记片段 / 发到对话分析 |
| 251 | [pordlm/dsh-antigravity-bridge](https://github.com/pordlm/dsh-antigravity-bridge) | 0 | 2026-11-23 | 2026-12-03 | Bring Antigravity's official agy acp into DeepSeek Harness: task tools, a web panel, and a native Gemini provider — no upstream proxying. |
| 252 | [qiejianchuangyi/dsh-powercut](https://github.com/qiejianchuangyi/dsh-powercut) | 0 | 2026-12-03 | 2026-12-03 | 给 DSH 桌面版加一个右上角电源按钮（刷新/关闭/重启）。关闭与重启走一个原生退出助手，点击后约 0.2 秒窗口就开始关，替代上游每次 6-8 秒的 PowerShell 冷启动路径。 |
| 253 | [qikairo7/dsh-reach](https://github.com/qikairo7/dsh-reach) | 0 | 2026-11-23 | 2026-12-03 | DSH-Reach：DeepSeek Harness 的搜索与抓取，背后多了一整个互联网 |
| 254 | [RedPig-yj/dsh-poor-agent](https://github.com/RedPig-yj/dsh-poor-agent) | 0 | 2026-12-03 | 2026-12-03 |   Poor Agent — split work into tickets, run Worker sessions in parallel. A DSH orchestration plugin. |
| 255 | [robinwlive/dsh-bloom-mobile-off](https://github.com/robinwlive/dsh-bloom-mobile-off) | 0 | 2026-12-03 | 2026-12-03 | Phone-only guard: auto-disable dsh-bloom-theme on mobile so DSH's sidebar drawer stays opaque and tappable. |
| 256 | [Saisui/dsh-dark-mode](https://github.com/Saisui/dsh-dark-mode) | 0 | 2026-12-03 | 2026-12-03 | Light/dark appearance switch for the DeepSeek Harness web GUI sidebar foot |
| 257 | [santera-pixel/dsh-loom](https://github.com/santera-pixel/dsh-loom) | 0 | 2026-12-03 | 2026-12-03 | Codebase memory for DeepSeek Harness. Reads a repository once, keeps the symbols and the lines between them in a graph, and gives the agent 17 tools to query it instead of grepping. |
| 258 | [santera-pixel/dsh-mastery](https://github.com/santera-pixel/dsh-mastery) | 0 | 2026-11-11 | 2026-12-03 | A Skills button for the DeepSeek Harness composer. Turn a set of skills on for one chat, and see which ones the model actually opened. |
| 259 | [schovest/dsh-launch-token-env](https://github.com/schovest/dsh-launch-token-env) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness 插件 — 用环境变量固定 DSH Web 的 launch token（无需修改 DSH 包文件） |
| 260 | [scy19888/dsh-journal-mirror](https://github.com/scy19888/dsh-journal-mirror) | 0 | 2026-12-03 | 2026-12-03 | DSH bundle: paragraph-level discourse profiling of Chinese social-science journals (style report, paragraph skeletons, draft diagnosis, topic &amp; outline reference) |
| 261 | [shenbimicro233/dsh-simpfun-helper](https://github.com/shenbimicro233/dsh-simpfun-helper) | 0 | 2026-12-03 | 2026-12-03 | 一款将简幻欢搬进DeepSeek Harness的DSH插件 |
| 262 | [shuimu1hao/dsh-termux-bootstrap](https://github.com/shuimu1hao/dsh-termux-bootstrap) | 0 | 2026-12-03 | 2026-12-03 | dshtermux 环境配置问题解决 — 在 Termux 上一键修复 dsh 的 Android 环境问题，并附带安装 dsh-termux-shell 终端插件；完成后自动关闭。 |
| 263 | [sinyookkkk/emil-skills-dsh](https://github.com/sinyookkkk/emil-skills-dsh) | 0 | 2026-12-02 | 2026-12-03 | Emil Kowalski's twenty design-engineering skills for DeepSeek Harness |
| 264 | [sinyookkkk/impeccable-dsh](https://github.com/sinyookkkk/impeccable-dsh) | 0 | 2026-12-02 | 2026-12-03 | Impeccable design skill for DeepSeek Harness — UI quality rules, critique and polish, bundled as a DSH plugin bundle |
| 265 | [Skylloolo/dsh-openkodo-provider](https://github.com/Skylloolo/dsh-openkodo-provider) | 0 | 2026-12-03 | 2026-12-03 | OpenKodo chat models, thinking levels and quota for DeepSeek Harness |
| 266 | [somebody-else-again/multicrawl-plugin](https://github.com/somebody-else-again/multicrawl-plugin) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin for multi-platform content collection (Bilibili/Zhihu/Weibo/Douyin/Xiaohongshu/Kuaishou) |
| 267 | [Squid-2000/dsh-session-workspace-cleanup](https://github.com/Squid-2000/dsh-session-workspace-cleanup) | 0 | 2026-12-03 | 2026-12-03 | Per-session workspace cleanup for DeepSeek Harness: review changed files, then quarantine or delete. |
| 268 | [StarKnight1994/dsh-session-groups](https://github.com/StarKnight1994/dsh-session-groups) | 0 | 2026-12-03 | 2026-12-03 | View-only session grouping for DeepSeek Harness: nested virtual folders, drag &amp; drop, colors and status lights in the left sidebar. Nothing on disk is touched. |
| 269 | [starpickerr/dsh-alcor-secretary](https://github.com/starpickerr/dsh-alcor-secretary) | 0 | 2026-12-02 | 2026-12-03 | 私人ai助手 |
| 270 | [starpickerr/dsh-fudan-elearning](https://github.com/starpickerr/dsh-fudan-elearning) | 0 | 2026-09-29 | 2026-12-03 | 复旦elearning的dsh插件 |
| 271 | [successfu1/dsh-tool-ocr](https://github.com/successfu1/dsh-tool-ocr) | 0 | 2026-12-03 | 2026-12-03 | Локальное распознавание текста (OCR) для DeepSeek Harness: изображения, PDF, TIFF, HEIC — без облака. Local, offline OCR for DeepSeek Harness. |
| 272 | [suiy-2021/dsh-plugin-update-manager](https://github.com/suiy-2021/dsh-plugin-update-manager) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness (DSH) 插件批量更新：检查所有 npm 安装插件的更新并一键批量更新所选插件，附更新说明摘要。 Batch update plugins for DSH: check npm-installed plugins, update the selected ones in one pass, with release-note summaries. |
| 273 | [sulbon/dsh-houdini-vex](https://github.com/sulbon/dsh-houdini-vex) | 0 | 2026-12-02 | 2026-12-03 | Offline Houdini VEX function reference for DeepSeek Harness, with bilingual notes and examples |
| 274 | [superpenshine/dsh-openviking-su](https://github.com/superpenshine/dsh-openviking-su) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin: several OpenViking accounts, one per conversation — messages and the model's memory tools follow the account each conversation chooses. |
| 275 | [sxxmk/dsh-memory-plugin](https://github.com/sxxmk/dsh-memory-plugin) | 0 | 2026-11-03 | 2026-12-03 | Turn-end memory capture for DSH: analyses each finished turn, asks you to confirm the memorable facts, appends them to the workspace MEMORY.md, and feeds the latest file back into the system prompt. |
| 276 | [TheTouYu/dsh-forge-pack](https://github.com/TheTouYu/dsh-forge-pack) | 0 | 2026-12-03 | 2026-12-03 | MetaForge (L0) + GameForge (L1) as an installable DSH plugin: meta-methodology toolchain, zero-dependency canvas game engine and both agent skills. |
| 277 | [Tian2en/dsh-plugin-modern-web-guidance](https://github.com/Tian2en/dsh-plugin-modern-web-guidance) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin: the GoogleChrome modern-web-guidance corpus (214 guides) as an offline skill bundle, with a grep-first catalog and a web-project hint. |
| 278 | [TJC326/dsh-liangpv-time](https://github.com/TJC326/dsh-liangpv-time) | 0 | 2026-12-03 | 2026-12-03 | A 22px titlebar pill for DSH: shows 梁文峰时间 during Beijing work hours and 梁文谷时间 otherwise. |
| 279 | [Tong-yu-ha/dsh-phone-host](https://github.com/Tong-yu-ha/dsh-phone-host) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness, untethered. Native Android WebView shell + desktop reverse-proxy bridge: desktop-grade UI, curated plugin whitelist, automatic Tailscale/LAN discovery. 桌面级 DSH,装进口袋。 |
| 280 | [Tony333222/dsh-memos-publish](https://github.com/Tony333222/dsh-memos-publish) | 0 | 2026-12-03 | 2026-12-03 | dsh 插件——可以把对话中生成的md文件内容快速发布到memos |
| 281 | [TwinJades/dsh-ustc-campus](https://github.com/TwinJades/dsh-ustc-campus) | 0 | 2026-12-01 | 2026-12-03 | 独立的科大校园工作台：DeepSeek Harness 原生插件 |
| 282 | [U-first/dsh-clash-sentinel](https://github.com/U-first/dsh-clash-sentinel) | 0 | 2026-12-02 | 2026-12-03 | 零依赖 DeepSeek Harness 代理节点体检与智能选路插件：一键实测 Clash / Clash Verge / Mihomo 延迟抖动、IPPure 纯净度与 Claude / OpenAI / Gemini 防降智连通性，支持零打断隔离探测、滞回防抖与自动回滚 \| Zero-dep DSH plugin for Clash/Mihomo node evaluation &amp; smart selection. |
| 283 | [UranusNo7/dsh-agy](https://github.com/UranusNo7/dsh-agy) | 0 | 2026-12-02 | 2026-12-03 | Use the Google Antigravity CLI from DeepSeek Harness over ACP: model route, delegation tools, quota badge. |
| 284 | [V-dev-388/dsh-swarm](https://github.com/V-dev-388/dsh-swarm) | 0 | 2026-12-02 | 2026-12-03 | Native swarm plugin for DeepSeek Harness: shared ordered message board, member roster, and @mention wake-up. |
| 285 | [vellan-tcn/TIA21-Portal-Plugin](https://github.com/vellan-tcn/TIA21-Portal-Plugin) | 0 | 2026-12-03 | 2026-12-03 | Siemens TIA Portal V20/V21 automation for DeepSeek Harness: the TIA Openness MCP server as agent tools, plus operating discipline and SCL/LAD coding skills. |
| 286 | [Venpor/dsh-mail-account](https://github.com/Venpor/dsh-mail-account) | 0 | 2026-12-02 | 2026-12-03 | Manage mcp-email-server accounts from DSH Settings: replace a mailbox authorization code and test IMAP/SMTP connectivity in place. |
| 287 | [Vertudo/dsh-hooks-adapter](https://github.com/Vertudo/dsh-hooks-adapter) | 0 | 2026-11-26 | 2026-12-03 | A hooks configuration compatibility layer for DeepSeek Harness (dsh): claude, codex, opencode |
| 288 | [Vertudo/dsh-plugin-mcp-apps](https://github.com/Vertudo/dsh-plugin-mcp-apps) | 0 | 2026-11-19 | 2026-12-03 | fork https://github.com/xiaoqin422/dsh-plugin-mcp-apps |
| 289 | [VictorKozachek/dsh-math](https://github.com/VictorKozachek/dsh-math) | 0 | 2026-12-02 | 2026-12-03 | LaTeX in DeepSeek Harness chat: formulas in user messages, physics macro pack, mhchem, tidy parse errors (KaTeX) |
| 290 | [vizer0n/gigaam-dsh-voice](https://github.com/vizer0n/gigaam-dsh-voice) | 0 | 2026-12-03 | 2026-12-03 | Local voice dictation for the DeepSeek Harness composer: GigaAM-v4 streaming model, pause and resume, no cloud API |
| 291 | [Wanhang95/dsh-browser-control](https://github.com/Wanhang95/dsh-browser-control) | 0 | 2026-11-18 | 2026-12-03 | Edge / 360 / QQ browser control plugins for DSH, sharing one CDP core. |
| 292 | [Wanhang95/dsh-plugin-index](https://github.com/Wanhang95/dsh-plugin-index) | 0 | 2026-11-18 | 2026-12-03 | Plugin index (format 1) for DeepSeek Harness plugins by Wanhang95. |
| 293 | [Wanhang95/dsh-rpa](https://github.com/Wanhang95/dsh-rpa) | 0 | 2026-11-18 | 2026-12-03 | Windows UI-Automation desktop RPA for DSH: observe, act, verify, with emergency stop and deterministic replay. |
| 294 | [Wanhang95/dsh-sidebar-pet](https://github.com/Wanhang95/dsh-sidebar-pet) | 0 | 2026-11-18 | 2026-12-03 | DeepSeek Harness plugin: a big fish companion that swims across the UI (RunCat style). 大肥鱼桌宠。 |
| 295 | [Wanhang95/dsh-vba-studio](https://github.com/Wanhang95/dsh-vba-studio) | 0 | 2026-11-18 | 2026-12-03 | VBA development tooling for Excel/WPS workbooks inside DSH: extract, inject, compile-verify, run, debug with line mapping, static scan. |
| 296 | [warriorkuts/dsh-auto-recall](https://github.com/warriorkuts/dsh-auto-recall) | 0 | 2026-12-03 | 2026-12-03 | Cross-session memory for DeepSeek Harness with automatic ingestion and a confidence gate. Forked from dsh-core-memory. |
| 297 | [weilai5201314/dsh-mcp-bridge](https://github.com/weilai5201314/dsh-mcp-bridge) | 0 | 2026-12-03 | 2026-12-03 | External Agent MCP bridge &amp; native control panel for DeepSeek Harness (DSH) |
| 298 | [wellsoren/dsh-secret-redaction](https://github.com/wellsoren/dsh-secret-redaction) | 0 | 2026-11-30 | 2026-12-03 | 一个给 DeepSeek Harness用的输出脱敏插件。  Agent 排查问题时，常会把配置文件、日志、环境变量整段打印出来，里面可能就有 API key。这个插件在工具输出进入模型上下文和会话记录之前，把识别到的密钥替换成占位符，会话日志里记下的也是占位符；原始密钥不会进入对话，也不会写进可回放的记录。 |
| 299 | [wellsoren/dsh-skill-lazy](https://github.com/wellsoren/dsh-skill-lazy) | 0 | 2026-12-01 | 2026-12-03 | 让 skill 按需加载，而不是在会话启动时注入目录，减少上下文消耗 |
| 300 | [wendyltan/dsh-ops-console](https://github.com/wendyltan/dsh-ops-console) | 0 | 2026-08-16 | 2026-12-03 | Lightweight Tailscale remote-access plugin for DeepSeek Harness with local token QR login, Funnel exposure guard, and Mac-only controls. |
| 301 | [xdzhang-ai/dsh-chat-navigator](https://github.com/xdzhang-ai/dsh-chat-navigator) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness 插件：对话内 Cmd/Ctrl+F 查找高亮 + 悬停轮次横杠浏览历史提问 |
| 302 | [xiaojiuop/dsh-tokenrhythm-connect](https://github.com/xiaojiuop/dsh-tokenrhythm-connect) | 0 | 2026-12-03 | 2026-12-03 | 把基元律动（TokenRhythm）多模型接入 DSH 的插件：模型目录、OpenAI 兼容对话、设置卡片里的账户余额。 |
| 303 | [xiaoxi-kobo/dsh-model-sync](https://github.com/xiaoxi-kobo/dsh-model-sync) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness plugin: import the models a provider catalog publishes into a route's model list, keeping only the ones that answer a real DSH request. |
| 304 | [xinhailaopo/dsh-dl-router-go](https://github.com/xinhailaopo/dsh-dl-router-go) | 0 | 2026-12-03 | 2026-12-03 | DSH 下载插件：下载前并发实测各渠道最快通路，再分段并发下载（断点续传 + 摘要校验）。 |
| 305 | [xkshct198570/dsh-tied-memory](https://github.com/xkshct198570/dsh-tied-memory) | 0 | 2026-11-23 | 2026-12-03 | Whale Memory: local long-term memory and rule source for DeepSeek Harness |
| 306 | [xlcongi/dsh-plugin-kanban](https://github.com/xlcongi/dsh-plugin-kanban) | 0 | 2026-12-03 | 2026-12-03 | A-share watchlist/holdings dashboard DSH plugin (local Flask :5000). Not investment advice. |
| 307 | [xuanli-cn/dsh-token-atlas](https://github.com/xuanli-cn/dsh-token-atlas) | 0 | 2026-12-03 | 2026-12-03 | DSH 侧边栏的工作区级 Token 账本：右键项目看累计/平均 Token、步数、工具调用与对话排行 |
| 308 | [xuanyuanchumo/dsh-plugin-git-dev-kb](https://github.com/xuanyuanchumo/dsh-plugin-git-dev-kb) | 0 | 2026-12-03 | 2026-12-03 | DSH 插件：团队 Git/GitHub 工程规范知识库 + 只读前置校验 + 可选提交门禁（离线、零运行时依赖、可溯源） |
| 309 | [YangYu10410/dsh-session-sidebar](https://github.com/YangYu10410/dsh-session-sidebar) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness 原生外观的会话侧栏：关闭只在本机隐藏、不归档；「全部会话」页归档/恢复会话；没有可见会话的工作区组自动隐藏。 |
| 310 | [YoakeLight/dsh-open-in-app-off](https://github.com/YoakeLight/dsh-open-in-app-off) | 0 | 2026-12-03 | 2026-12-03 | DSH 打开入口禁用插件：禁用「在应用中打开」，移除其全部界面入口。 |
| 311 | [YoakeLight/dsh-preset-chat](https://github.com/YoakeLight/dsh-preset-chat) | 0 | 2026-12-03 | 2026-12-03 | DSH 对话模式预设插件：添加「对话模式」Agent 预设，只保留联网与识图能力。 |
| 312 | [YoakeLight/dsh-session-recycle](https://github.com/YoakeLight/dsh-session-recycle) | 0 | 2026-12-03 | 2026-12-03 | DSH 会话删除插件：在会话菜单中增加「删除会话（回收站）」。 |
| 313 | [YoakeLight/dsh-thinking-zh](https://github.com/YoakeLight/dsh-thinking-zh) | 0 | 2026-12-03 | 2026-12-03 | DSH 中文思考插件：注入「用简体中文思考」规则并在每轮追加中文锚点。 |
| 314 | [YoakeLight/dsh-workspace-reveal](https://github.com/YoakeLight/dsh-workspace-reveal) | 0 | 2026-12-03 | 2026-12-03 | DSH 工作区定位插件：在工作区右键菜单增加「在文件夹中显示」。 |
| 315 | [Yocaihua8/dsh-repowiki](https://github.com/Yocaihua8/dsh-repowiki) | 0 | 2026-11-17 | 2026-12-03 | Generates a multi-page, source-backed wiki and knowledge cards for local repositories inside a native DSH panel. |
| 316 | [Yoomu-nia/dsh-file-provenance](https://github.com/Yoomu-nia/dsh-file-provenance) | 0 | 2026-12-03 | 2026-12-03 | File provenance for DeepSeek Harness: which Session wrote each workspace file, and why. |
| 317 | [youdu041010/dsh-diary](https://github.com/youdu041010/dsh-diary) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness 上下文日记插件，在会话达到上下文阈值时生成可检索的本地 Markdown 日记。 |
| 318 | [Yuanzhou79/dsh-pspilot](https://github.com/Yuanzhou79/dsh-pspilot) | 0 | 2026-12-03 | 2026-12-03 | PowerShell console for DeepSeek Harness: live runs with a timeline and per-chunk arrivals, Agent activity, and a persistent PowerShell 5.1 PTY. |
| 319 | [Yusuf-dz/dsh-plugin-ofd-preview](https://github.com/Yusuf-dz/dsh-plugin-ofd-preview) | 0 | 2026-12-03 | 2026-12-03 | ofd预览支持deepseek harness |
| 320 | [yyywaiwaiwia/dsh-chat-scroll-lock](https://github.com/yyywaiwaiwia/dsh-chat-scroll-lock) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness 对话流小鲸鱼角标：中途插话标米饭碗、最终回答标蓝鲸鱼并钉在顶部，附「转到」按钮一键回到回答开头。 |
| 321 | [yyywaiwaiwia/dsh-whale-notifier](https://github.com/yyywaiwaiwia/dsh-whale-notifier) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness 任务完成提醒插件：鲸娘贴纸 WPF 卡片、任务名滚动、多卡叠放、点击跳回会话（仅 Windows 桌面版）。 |
| 322 | [yzxdd123/dsh-codex-session-import](https://github.com/yzxdd123/dsh-codex-session-import) | 0 | 2026-12-03 | 2026-12-03 | 把 Codex 历史会话导入 DeepSeek Harness，变成可继续对话的会话，并按原工作目录归回对应项目 / Import Codex conversation history into DeepSeek Harness as resumable Sessions, filed under their original project workspaces. |
| 323 | [z908796-yazi/dsh-wallpapers](https://github.com/z908796-yazi/dsh-wallpapers) | 0 | 2026-12-03 | 2026-12-03 | 用 DSH 自己写的壁纸插件：把聊天背景换成壁纸，自带多个壁纸源，聊天话题旁按钮切浅/深，设置里可调自动切换时间、预载张数和透光率；另有只看图、了解（简介+原图链接）、缩放。 |
| 324 | [zeng-x-ZX/dsh-sidebar-fold](https://github.com/zeng-x-ZX/dsh-sidebar-fold) | 0 | 2026-12-03 | 2026-12-03 | DSH sidebar plugin: fold the global panel list (plugins / schedules / context) into one collapsible row, leaving New session and workspaces. |
| 325 | [zhang1024899756/dsh-memory-neurode](https://github.com/zhang1024899756/dsh-memory-neurode) | 0 | 2026-12-03 | 2026-12-03 | Local synapse-graph memory for DeepSeek Harness: SQLite hot layer, FTS5, forgetting curve, Hebbian plasticity, Markdown distillation. Zero native deps, zero resident injection. |
| 326 | [zhiyuanvision-lang/ClaimDiff](https://github.com/zhiyuanvision-lang/ClaimDiff) | 0 | 2026-12-02 | 2026-12-03 | Code Review &amp; Diff · ClaimDiff: Verify what your AI coding agent (Cursor, Claude Code, DeepSeek, Antigravity, VS Code) says it built against the real git diff — AI 代码审查 / 改动导读 / 漏改暗改预警 |
| 327 | [zhongWJCH/dsh-13yi-genius-game](https://github.com/zhongWJCH/dsh-13yi-genius-game) | 0 | 2026-12-02 | 2026-12-03 | 13亿天才游戏：DSH 国内 A 股与 ETF 自选、成本记录和文档策略模型研究工作台。 |
| 328 | [zijiu123/dsh-plugin-knowledge-tutor](https://github.com/zijiu123/dsh-plugin-knowledge-tutor) | 0 | 2026-12-03 | 2026-12-03 | 学习模式：先摸底再讲、把不懂的挂成清单，下次会话接着讲。DeepSeek Harness 插件。 |
| 329 | [zty00101/dsh-process-ztyy](https://github.com/zty00101/dsh-process-ztyy) | 0 | 2022-12-31 | 2026-12-03 | dsh-process-ztyy — Process view (流程) for DeepSeek Harness: live step flowchart, variables, technologies, click-to-jump. |
| 330 | [zweily/dsh-memory-manager](https://github.com/zweily/dsh-memory-manager) | 0 | 2026-12-03 | 2026-12-03 | DeepSeek Harness Memory Usage Manager |
| 331 | [ZxyueHA/dsh-qwen-coupon](https://github.com/ZxyueHA/dsh-qwen-coupon) | 0 | 2026-12-02 | 2026-12-03 | DeepSeek Harness 侧栏插件：读取阿里云千问卡券余额 |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 58catmiao/dsh-sciwork
- ai-graveyard/dsh-skin
- AporiFell/dsh-lessons
- aspirinaskd/edge-browser-bridge
- bai111111/dsh-pet-luotianyi
- bakkhos8/dsh-macos-share
- BillionSeniors/dsh-project-file-explorer
- chiyulogg-commits/deepseek-harness-sentence-reasoning
- chiyulogg-commits/deepseek-harness-zh-tw
- chiyulogg-commits/dsh-zh-hant-tw
- dx12xyz/dsh-asar-framework
- EChan684/dsh-web-verify-panel
- endlessstary/dsh-emotion-recognition
- GamePlayer-1001/DSH-Mobile
- godchen520/collab-canvas
- godchen520/dsh-web-remote
- Goku-Raku/dsh-appearance-studio
- guazixiong/dsh-coding-mode-preset
- hajimilvdou/dsh-storecloud
- Haruka0000000/dsh-connect-quwork
- Isyyyue/dsh-ai-memory
- jadense-ai/dsh-science
- joythatway/dsh-submit-check
- koopmannleon19977-cmyk/pairgate
- lc69282940/dsh-resend-0.2.0
- LingMoe404/dsh-cot-translation-reader
- loftspire/dsh-github-inventory
- loonylabs/dsh-cache-guard
- mindydora8023-prog/dsh-plugin-github
- nexscope-ai/dsh-nexscope-plugin
- officesdk/officesdk-plugin-dsh
- pordlm/dsh-agy-bridge
- qikairo7/dsh-web-search
- susu-the-heroine/dsh-consciousness
- TerebiSAMA/dsh-openviking-settings
- TerebiSAMA/dsh-plugin-update-all
- TwinsEarth/NewAgentUniverseByDeepSeek
- weilifox/dsh-quick-connect
- xkshct198570/dsh-whale-memory
- xkzdwb/DSH-WeeklyReport-WhenOneWeekFinish
- XuTeng-Stone/SciTrans-DSH
- Yestardays/dsh-plugin-chat-rewind
