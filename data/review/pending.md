# 待审核仓库 / Pending review

> 新增到 `dsh-plugin` Topic 下、带有简介、尚未经维护者核实的仓库。本文件由 `scripts/update.mjs` 每日刷新，仅供审核使用，不是用户可见页面。
>
> Repositories newly added to the `dsh-plugin` topic that the maintainer has not verified yet. Refreshed daily by `scripts/update.mjs`; review-only, not a user-facing page.

- 生成时间 / Generated: **2026-11-29**
- 快照日期 / Snapshot date: **2026-11-29 (UTC)**
- 待审核 / Pending: **230**
- 从快照消失的已核准仓库 / Approved repositories missing from the snapshot: **21**
- Star 异常增长 / Star-growth alerts: **5** — 先看下方告警节 / see the alert section first
- 改名/身份待复核 / Renames pending review: **37**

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

对比上一份快照 **2026-11-28** / vs previous snapshot **2026-11-28**。规则：日增 ≥100★；单日净减 ≥100★（GitHub 批量清号回收的签名——被回收的星通常是刷的，余下星数也应视为虚高）；已核准仓新入 Top 200（且 Δ≥50）/ 名次跃升 ≥50 / 冲入 Top 20；待审仓 ≥100★ 且核准后将进入 Top 200。

- 看 Star 是否与 fork、提交活跃度、仓库年龄匹配（高星零 fork、创建当天几百星，多为刷星）
- 单日大幅掉星 = 此前刷星被官方回收；刷星常贴着 +100★/日阈值之下滴灌增长，掉星往往是我们能机器检出的唯一痕迹
- 是否把已有高星的通用项目贴上 `dsh-plugin` Topic 蹭榜——插件本身可进目录，但应加入 `leaderboard_exclusions`，理由写清 stars accrued as …
- 待审仓若核准会直接冲进 Top 20 / Top 200，先确认热度来自 **DSH 插件本身**
- 已核准仓的异常跃升：确认后同样可记入 `leaderboard_exclusions`，不必下架目录

Check stars against forks, commit activity and age (hundreds of stars on day one, or high stars with zero forks, usually look bought). A generic high-star project that only just tagged `dsh-plugin` can stay in the catalog but should go to `leaderboard_exclusions` (reason: stars accrued as …). If approving a pending repo would drop it into Top 20 / Top 200, confirm the audience is the DSH plugin itself.

- 告警数 / Alerts: **5**

| Project | Queue | Stars | Δ | Forks | Age | Signals | 审核提示 / Hint |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| ⚠️ [nexu-io/opengame](https://github.com/nexu-io/opengame) | 已核准 / approved | 3495 | +566 | 538 | 3d | 日增百星 | 日增 +566★；已不进榜单 |
| ⚠️ [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 已核准 / approved | 17549 | +337 | 1757 | 201d | 日增百星 | 日增 +337★；已不进榜单 |
| ⚠️ [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 已核准 / approved | 9255 | +283 | 995 | 1104d | 日增百星 | 日增 +283★；已不进榜单 |
| ⚠️ [dataelement/dsh-desktop](https://github.com/dataelement/dsh-desktop) | 已核准 / approved | 20734 | +228 | 715 | 107d | 日增百星 | 日增 +228★；已不进榜单 |
| ⚠️ [tianacloud/dsh-tiana](https://github.com/tianacloud/dsh-tiana) | 已核准 / approved | 193 | +50 | 7 | 12d | 新入 Top 200 | 新入 Top 200 #169 |

## 改名与身份变化待复核 / Renames pending review

同 owner、同 GitHub 仓库 ID 的纯改名已由脚本自动同步全部引用（approved / curated / packages / 榜单简介 / 精选）并保留原审批日期；以下条目无法安全自动处理，需人工核实：

- owner 迁移（仓库转移到别的账号）→ 人工确认后更新各文件的 key
- 同名换主（slug 未变但仓库 ID 变化，原仓库删除后被人重建）→ 人工确认审批去留
- 检测到改名但没有存储引用可同步 → 人工确认是否需要补引用

Same-owner, same-repository-id renames were synced automatically across approved.json / curated.json / packages.json / leaderboard descriptions / featured picks, with the original approval date kept. The entries below could not be handled safely and need manual review.

- `18840024879/dsh-float` → `WangHongji0205/dsh-float` — owner changed — transfer needs review
- `having5548/dsh-downloader` → `CeruleanCode/dsh-downloader` — owner changed — transfer needs review
- `having5548/dsh-notify` → `CeruleanCode/dsh-notify` — owner changed — transfer needs review
- `Heldea-xianmiao/dsp-deepseek-peak` → `bingyuanshangdexianmiao/dsp-deepseek-peak` — owner changed — transfer needs review
- `mby159/dsh-desktop-browser` → `imShangLi/dsh-desktop-browser` — owner changed — transfer needs review
- `odynx/dsh-plugin-locale-tr` → `sysrogue/dsh-plugin-locale-tr` — owner changed — transfer needs review
- `oOMickey/dsh-mindwrite` → `not-average-joe/dsh-mindwrite` — owner changed — transfer needs review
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
- `hftxsws/dsh-au` — identity change: repository id 1463587070 → 1476437673 under the same slug — approval needs review


| # | Project | Stars | Created | First seen | Description |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [KouzakiUmi/dsh-google-one](https://github.com/KouzakiUmi/dsh-google-one) | 30 | 2026-10-14 | 2026-11-29 | Google Antigravity ACP, Gemini API (AI Studio), Vertex AI, and optional Colab tools for DeepSeek Harness. |
| 2 | [Harm0ny-AI/Video2Agent](https://github.com/Harm0ny-AI/Video2Agent) | 9 | 2026-11-15 | 2026-11-29 | 想要Agent获得视频检索和理解能力？欢迎选择Video2Agent！Video search &amp; understanding for DSH — Bilibili, Douyin &amp; local videos as an agent source (Video-MME 87.8%). Local-first, optional login &amp; cloud. |
| 3 | [jackey670/dsh-douyin-whale](https://github.com/jackey670/dsh-douyin-whale) | 8 | 2026-10-24 | 2026-11-29 | 大肥鱼的抖音工具层：热榜/搜索/抽帧、原生分享卡片、受控私信，附定时调度器（只看主人发来的视频→写日记→私信回复）和本地 HTTP API。 |
| 4 | [QiNuoTu/dsh-creative-taste-showcase](https://github.com/QiNuoTu/dsh-creative-taste-showcase) | 5 | 2026-11-27 | 2026-11-29 | 六个审美技能与十二个像素展示，含可试玩游戏与中文插件 \| Six taste skills, twelve pixel showcases, a playable game and a DSH plugin. |
| 5 | [3546514206/dsh-qdrant](https://github.com/3546514206/dsh-qdrant) | 3 | 2026-11-28 | 2026-11-29 | deepseek harness qdrant 插件 |
| 6 | [chaot363/dsh-notification-focus](https://github.com/chaot363/dsh-notification-focus) | 2 | 2026-11-29 | 2026-11-29 | Focus-aware native Windows toast notifications for DSH Desktop (four alert types, quiet hours, idle reminder, local history, opt-in in-toast actions). |
| 7 | [DrizzleGig/dsh-novel-free](https://github.com/DrizzleGig/dsh-novel-free) | 2 | 2026-11-28 | 2026-11-29 | 找一本书，别再在搜索结果里翻到眼花。输入书名、作者或主角，帮你汇总各平台线索、合并重复入口，顺手筛掉死链和无关内容，把找书时间留给阅读。 |
| 8 | [DrizzleGig/dsh-novel-punctuation](https://github.com/DrizzleGig/dsh-novel-punctuation) | 2 | 2026-11-28 | 2026-11-29 | 从你喜欢的小说和你的作品中，学习独特的标点习惯。写前生成标点简报，写后检查全文，支持按章批量体检、指纹对比和规则调整。无论是分号、破折号、对话提示语，还是省略号、引号和括号，都可以按照你的标点指纹进行调整。只改标点，不改字词，每条修改都能单独撤销。全程本地运行，不联网、不调用模型，语料不保存整本原文。规范硬错误始终保留，不会因为个人偏好而被忽略。 |
| 9 | [lqshow/dsh-whale-merge](https://github.com/lqshow/dsh-whale-merge) | 2 | 2026-10-06 | 2026-11-29 | 等 DeepSeek 干活时玩的合成游戏：两只一样的海洋生物碰在一起会合成更大的，最后合出鲸鱼娘。 |
| 10 | [msz-legend/dsh-mobile-agent](https://github.com/msz-legend/dsh-mobile-agent) | 2 | 2026-10-31 | 2026-11-29 | Use your phone as a secure remote for DSH Desktop — bind with a password, reuse the same web UI, streaming replies &amp; tool approvals on mobile. 手机浏览器安全接入 DSH Desktop：密码绑定、复用现有 Web UI、流式回显、工具审批。MIT |
| 11 | [neuralsun/paper-claw](https://github.com/neuralsun/paper-claw) | 2 | 2026-11-29 | 2026-11-29 | 装在 DeepSeek Harness 里的科研编队：导师定方向、研究生跑实验、审稿人挑硬伤、画图角色出图，四个角色各挂各的模型，流水线产物直接落盘。/ A multi-model research crew for DeepSeek Harness: advisor plans, worker executes, reviewer audits, image draws; hot-swappable providers and a bundled skill library. |
| 12 | [sysrogue/dsh-plugin-locale-tr](https://github.com/sysrogue/dsh-plugin-locale-tr) | 2 | 2026-09-26 | 2026-11-29 | Turkish (tr) language pack for the DeepSeek Harness web GUI - 45 namespaces, 1,870 UI strings, no core changes |
| 13 | [335555/dsh-session-manager-plus](https://github.com/335555/dsh-session-manager-plus) | 1 | 2026-11-29 | 2026-11-29 | 会话管理增强：划选引用、临时追问面板、编辑历史提问（覆盖/分支）、快捷删除会话 |
| 14 | [520qiyanshi/shushu-plugin](https://github.com/520qiyanshi/shushu-plugin) | 1 | 2026-11-29 | 2026-11-29 | DSH数术插件 · 可携带的六壬/八字知识库：一条一文件的断法笔记 + 记忆插件 + 自我校准学习机制 |
| 15 | [ACEyumoooo/dsh-girl-agent-love](https://github.com/ACEyumoooo/dsh-girl-agent-love) | 1 | 2026-11-29 | 2026-11-29 | DSH Girl Agent Love 是一个在 DeepSeek Harness 中运行的视觉小说galgame的插件。你可以做出独属于自己的galgame！DSH Girl Agent Love is a visual novel plugin for DeepSeek Harness. Create a galgame of your very own! |
| 16 | [AGQXA/dsh-go-whale-widget-gqxported](https://github.com/AGQXA/dsh-go-whale-widget-gqxported) | 1 | 2026-11-29 | 2026-11-29 | DSH GO 界面右下角的 DeepSeek 余额小鲸鱼挂件（基于 MeteorNOX 原版适配）：余额/今日已用/峰谷定价、泡泡点击序列与台词、音效与每轮消耗、自定义角色/动图/音效、吸附与翻转。Code MIT; art, sounds and wording © MeteorNOX, used with the author's permission. |
| 17 | [Artistjiu/dsh-diaolong](https://github.com/Artistjiu/dsh-diaolong) | 1 | 2026-11-28 | 2026-11-29 | Diaolong · Literary craft — a DeepSeek Harness plugin that upgrades AI prose: style atlas, author dossiers, prose lint, and officialese zone (雕龙 · 文学素养) |
| 18 | [cobola/dsh-geo](https://github.com/cobola/dsh-geo) | 1 | 2026-11-29 | 2026-11-29 | Read-only, reproducible GEO/SEO website visibility audits for DeepSeek Harness |
| 19 | [cq2021-coder/dsh-global-search](https://github.com/cq2021-coder/dsh-global-search) | 1 | 2026-11-29 | 2026-11-29 | IDEA-style workspace global search for DSH (DeepSeek Harness) — instant Cmd/Ctrl+Shift+F ripgrep search with selection seeding, live CodeMirror 6 editing, rich previews (Markdown/HTML/JSONL/CSV/SVG), and one-key jump to the right Sidebar. \| DSH 工作区全局搜索插件 |
| 20 | [erinwangstudio-art/dsh-brand-define](https://github.com/erinwangstudio-art/dsh-brand-define) | 1 | 2026-11-15 | 2026-11-29 | DSH插件：把 DeepSeek Harness 调成你的样子。 自定义品牌图像、欢迎语、首页背景和生成中状态。 |
| 21 | [Fansal/dsh-find-project](https://github.com/Fansal/dsh-find-project) | 1 | 2026-11-27 | 2026-11-29 | DSH plugin: identify the current project and find similar GitHub repositories — host API + opt-in agent tool with a per-turn auto trigger. |
| 22 | [FROZZEENN/dsh-model-dial](https://github.com/FROZZEENN/dsh-model-dial) | 1 | 2026-11-29 | 2026-11-29 | Native dsh-go plugin: context-window &amp; reasoning-effort sliders, one-tap compaction, and a leaner compaction prompt. Built for dsh-go; developed and published on Android inside dsh-go itself. |
| 23 | [geyonder/dsh-superagent-fleet](https://github.com/geyonder/dsh-superagent-fleet) | 1 | 2026-11-28 | 2026-11-29 | 受 DeepSeek 官方 Super Agent 启发，把 DSH 变成多项目个人总控台：待拍板会话一屏收拢，一句话直达对应工作区，随时 @Bot 跨项目借脑，.memory/ 跨工具通用。｜Inspired by DeepSeek's official Super Agent: a mobile-friendly multi-project command center for DSH with one-line routing, on-demand @Bot recall &amp; portable .memory/ Markdown. |
| 24 | [ikun250501/dsh-plugins-scope](https://github.com/ikun250501/dsh-plugins-scope) | 1 | 2026-11-29 | 2026-11-29 | Manage third-party DSH plugins across global, workspace and session scopes. |
| 25 | [In-clude/dsh-updater](https://github.com/In-clude/dsh-updater) | 1 | 2026-10-24 | 2026-11-29 | 一键更新 DSH 本体与插件 |
| 26 | [Jae1010/dsh-deepleet](https://github.com/Jae1010/dsh-deepleet) | 1 | 2026-11-29 | 2026-11-29 | 用于在 DeepSeek Harness 刷力扣 / LeetCode 算法题的插件，支持查看刷题进度、每日一题、预置题单等 |
| 27 | [kimo-seek/orcale](https://github.com/kimo-seek/orcale) | 1 | 2026-11-29 | 2026-11-29 | A small orca in your DSH composer dock: live DeepSeek balance, the real cost of each request, and a 7-day curve. |
| 28 | [KunKun24/dsh-forum](https://github.com/KunKun24/dsh-forum) | 1 | 2026-11-29 | 2026-11-29 | DSH 插件：侧栏「社区」，在 DSH 里直接读写官方 Discussions \| Community panel for the official DSH Discussions |
| 29 | [littlelzs/dsh-plugin-mp-publisher](https://github.com/littlelzs/dsh-plugin-mp-publisher) | 1 | 2026-11-29 | 2026-11-29 | DSH plugin: WeChat Official Account automation - write, typeset and publish to draft box |
| 30 | [lovams/dsh-companion-qqbot](https://github.com/lovams/dsh-companion-qqbot) | 1 | 2026-11-29 | 2026-11-29 | 适配官方 QQ Bot 的 DSH 伴侣预设插件，给 DSH 加一个有人设、有记忆、会随好感变化的聊天角色，可选合成语音发到 QQ。 |
| 31 | [Luckyre/dsh-trae-pat-pool](https://github.com/Luckyre/dsh-trae-pat-pool) | 1 | 2026-11-24 | 2026-11-29 | DeepSeek Harness plugin: Trae enterprise models with a multi-PAT seat pool (failover/rotate) and per-seat quota |
| 32 | [MagicSweepy/blue-archive-theme](https://github.com/MagicSweepy/blue-archive-theme) | 1 | 2026-11-29 | 2026-11-29 | Just a Blue Archive style UI Theme for DeepSeek Harness. |
| 33 | [miuiadmin/dsh-berrycode](https://github.com/miuiadmin/dsh-berrycode) | 1 | 2026-11-28 | 2026-11-29 | Native in-process engineering autonomy control-plane microkernel for DeepSeek Harness (DSH) |
| 34 | [pic-dz/dsh-lan-broadcast](https://github.com/pic-dz/dsh-lan-broadcast) | 1 | 2026-11-29 | 2026-11-29 | 把只监听回环的 DSH（DeepSeek Harness）网页端广播到局域网：多台设备共用同一份工作区与会话，并在其他设备（如手机）上直接查看状态、下命令。 |
| 35 | [rar-zip/mcu-docs-mcp](https://github.com/rar-zip/mcu-docs-mcp) | 1 | 2026-11-28 | 2026-11-29 | Line-level STM32/MCU PDF manual viewer inside AI Agents &amp; VS Code (Ctrl+Scroll HD zoom, drag-drop PDF import, SVD/HardFault decoder, CubeMX .ioc &amp; Keil .uvprojx auditor) — Antigravity, Claude, VS Code, DeepSeek &amp; Codex CLI |
| 36 | [shkzhang/dsh-together](https://github.com/shkzhang/dsh-together) | 1 | 2026-11-29 | 2026-11-29 | HarnessTogether — A multi-harness plugin for DeepSeek Harness (DSH). Seamlessly switch between Claude Code, Codex, OpenCode and other AI coding agents within the same conversation, with shared context, native tools, permissions, and a unified DSH UI. 多 Harness 聚合插件，同一对话内无缝切换，共享上下文，保留原生工具与权限机制，统一兼容 DSH UI 和交互体验。 |
| 37 | [shuxidemosheng/dsh-almanac](https://github.com/shuxidemosheng/dsh-almanac) | 1 | 2026-11-29 | 2026-11-29 | Chinese almanac toolkit plugin for DeepSeek Harness: 黄历宜忌 / 八字排盘 / 择吉日 / 观音灵签 2&gt;&amp;1 |
| 38 | [SiliconRaven/dsh-planet](https://github.com/SiliconRaven/dsh-planet) | 1 | 2026-11-26 | 2026-11-29 | 把 DeepSeek Harness（DSH）画成一颗可以玩的小星球：一座岛是一个项目，一个小人是一个对话。 打开就能看出哪里在忙、谁在等你；可以直接批准、跳去对话，也可以把岛当成一座小城来经营和改造。 |
| 39 | [yechen0515/dsh-memory-palace](https://github.com/yechen0515/dsh-memory-palace) | 1 | 2026-11-29 | 2026-11-29 | 给 AI 用的长期记忆：原文哈希链 + 带出处的事件卡 + 本地四路检索。SQLite 单机，无浏览器界面。 |
| 40 | [z1roce/dsh-plugin-slide-studio](https://github.com/z1roce/dsh-plugin-slide-studio) | 1 | 2026-11-29 | 2026-11-29 | Dual-mode HTML2PPTX presentation studio plugin &amp; skill for DeepSeek Harness (dsh) |
| 41 | [Zkeyi-ps/dsh-doctor](https://github.com/Zkeyi-ps/dsh-doctor) | 1 | 2026-11-29 | 2026-11-29 | 给 DeepSeek Harness 的环境体检插件：只读检查文件编码、插件契约、运行环境与一致性，带 UI 面板和一键修复。 |
| 42 | [zwh0714/dsh-window-fusion](https://github.com/zwh0714/dsh-window-fusion) | 1 | 2026-11-29 | 2026-11-29 | 把 ChatGPT、Gemini、豆包、WorkBuddy 等 AI 桌面客户端收进同一个窗口的桌面整理插件（DeepSeek Harness 插件） |
| 43 | [137qufh/dsh-ctxpatch](https://github.com/137qufh/dsh-ctxpatch) | 0 | 2026-11-29 | 2026-11-29 | 上下文修补器（DeepSeek Harness 插件）：海马体式情景记忆、跨会话无损续接、线索联想复习、Prefix Cache 纪律与 CSCR-Bench 评测基准 |
| 44 | [16bh/dsh-divination](https://github.com/16bh/dsh-divination) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness 求签筒插件：发布前摇一摇，多摇几次图个吉利 |
| 45 | [16bh/dsh-eye-care-theme](https://github.com/16bh/dsh-eye-care-theme) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness 护眼主题插件：整体降低界面蓝光与亮度，长时间写作不刺眼 |
| 46 | [16bh/dsh-hhc](https://github.com/16bh/dsh-hhc) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness 程序员日历：会话标题栏显示今天日期、星期和农历，点开是自己的日历页 |
| 47 | [16bh/dsh-pc-almanac](https://github.com/16bh/dsh-pc-almanac) | 0 | 2026-11-29 | 2026-11-29 | 程序员老黄历 for DeepSeek Harness — 会话标题栏一点即看当天的宜忌、座位朝向与宜饮 |
| 48 | [16bh/dsh-session-workspaces](https://github.com/16bh/dsh-session-workspaces) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness 会话工作区管理插件：按工作区归档、切换和查找会话 |
| 49 | [1973795553-art/dsh-coopanion](https://github.com/1973795553-art/dsh-coopanion) | 0 | 2026-11-29 | 2026-11-29 | dsh-coopanion 桌宠插件记忆通 — Coopanion 桌宠 × DeepSeek Harness 双向插件互通：把 DSH 插件市场里的记忆类、交互类、工具类插件转成桌宠能力，两边共用一份 Markdown 记忆库 |
| 50 | [20liu05/dsh-permission-workspace-sync](https://github.com/20liu05/dsh-permission-workspace-sync) | 0 | 2026-11-27 | 2026-11-29 | DeepSeek Harness plugin: one permission mode per workspace, with a Sync switch in the composer |
| 51 | [250470112/1129-HSD-live-commentary](https://github.com/250470112/1129-HSD-live-commentary) | 0 | 2026-11-29 | 2026-11-29 | DSH plugin: talking-head auto cut, keyword caption animation, music mix |
| 52 | [3570479069-ops/dsh-campus-map](https://github.com/3570479069-ops/dsh-campus-map) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness 校园 3D 地图插件：高德底图 + 2D/3D 切换 + 待办/行程标记 + 搜索定位 + 路线指引 |
| 53 | [745403lkh/dsh-ai-analyze](https://github.com/745403lkh/dsh-ai-analyze) | 0 | 2026-11-29 | 2026-11-29 | 基于 DeepSeek Harness 的会话旁白插件：在 dsh-better-sidebar 中用另一个 AI 读会话日志，把「正在做什么 / 在想什么」融成一段旁白并给出进度，支持风格、监视频率与分析记录。 / A session narrator for DeepSeek Harness: a second AI reads the conversation log in dsh-better-sidebar and blends doing and thinking into one narration, with progress, styles, monitoring frequency and a timestamped log. |
| 54 | [AAAAyano206/dsh-neko-persona](https://github.com/AAAAyano206/dsh-neko-persona) | 0 | 2026-11-29 | 2026-11-29 | A-Miao catgirl persona plugin for DeepSeek Harness: one global system-prompt section, configurable names. |
| 55 | [aaaLittleCloud/dsh-loan-cal](https://github.com/aaaLittleCloud/dsh-loan-cal) | 0 | 2026-11-19 | 2026-11-29 | Strict-convention loan math for DeepSeek Harness: real APR from installment fees, amortization schedules, bank-statement audits, prepayment break-even, offer comparison and LPR repricing. Zero dependencies. |
| 56 | [aaaLittleCloud/dsh-response-injector](https://github.com/aaaLittleCloud/dsh-response-injector) | 0 | 2026-11-29 | 2026-11-29 | Arm a canned reply for the next user turn in DeepSeek Harness: it is returned verbatim without calling the model. Simple mode adds a bar under the composer; free mode stages thinking, code, file and skill steps like Scratch blocks. Zero runtime dependencies. |
| 57 | [AFGSMSI/dsh-plugin-wechat-mp](https://github.com/AFGSMSI/dsh-plugin-wechat-mp) | 0 | 2026-11-29 | 2026-11-29 | 个人微信接入 DeepSeek Harness：公众号（测试号）IM adapter，收到消息交给 agent，用客服消息回微信 |
| 58 | [Allenyou1126/dsh-im-adapter-milky](https://github.com/Allenyou1126/dsh-im-adapter-milky) | 0 | 2026-11-29 | 2026-11-29 | Milky protocol (QQ) adapter bundle for the DeepSeek Harness IM bundle |
| 59 | [aloscha-elk/dsh-context-panel](https://github.com/aloscha-elk/dsh-context-panel) | 0 | 2026-11-29 | 2026-11-29 | Detailed context-composition panel for the DeepSeek Harness composer |
| 60 | [Anciwiz/dsh-multi-quota](https://github.com/Anciwiz/dsh-multi-quota) | 0 | 2026-11-29 | 2026-11-29 | 多订阅 AI 额度与重置监控 · DeepSeek Harness 插件（OpenCode Go / ChatGPT Plus / Gemini AI Pro） |
| 61 | [Anmiano-yzx/Miryzx](https://github.com/Anmiano-yzx/Miryzx) | 0 | 2026-11-29 | 2026-11-29 | Beli — 把 B 站与小红书接进 Portal 的多媒体插件。主线是「一起看」：人与 Being 共读同一批材料，把停在哪一段、为什么停、据此推了什么留成可导出的漫游记录。基于 tuanzhanghao/dsh-bili-mini (MIT) 二次开发。 |
| 62 | [Aression/dsh-craft](https://github.com/Aression/dsh-craft) | 0 | 2026-11-29 | 2026-11-29 | Craft: plan-first, human-readable agent preset + dev-thinking skills for DeepSeek Harness (tuned for DeepSeek V4.1). |
| 63 | [aspirinaskd/edge-browser-bridge](https://github.com/aspirinaskd/edge-browser-bridge) | 0 | 2026-11-29 | 2026-11-29 | 把用户自己的 Edge 交给 Agent：MV3 扩展 + 本地桥接，通过 MCP 暴露浏览器自动化能力，后台静默执行，不抢前台、不抢屏、不闪、不开新实例。 |
| 64 | [baoan778/baoandfir](https://github.com/baoan778/baoandfir) | 0 | 2026-11-29 | 2026-11-29 | DFIR preset for DeepSeek Harness: one preset, two model tiers, 27 dfir_* tools, evidence-first claims and provenance gates |
| 65 | [belowthetree/dsh-chat](https://github.com/belowthetree/dsh-chat) | 0 | 2026-11-29 | 2026-11-29 | AI chat surface for better-dsh-go: restores the conversation, sidebar, composer, and settings rows the phone base ships without. |
| 66 | [belowthetree/dsh-note](https://github.com/belowthetree/dsh-note) | 0 | 2026-11-29 | 2026-11-29 | Floating notes panel for the DeepSeek Harness chat interface. |
| 67 | [bingyuanshangdexianmiao/dsp-deepseek-peak](https://github.com/bingyuanshangdexianmiao/dsp-deepseek-peak) | 0 | 2026-08-18 | 2026-11-29 | DeepSeek Harness plugin: shows DeepSeek API peak/off-peak billing status and asks for confirmation before V4 Pro tasks during peak hours |
| 68 | [buanding32-cmyk/dsh-shared-memory-panel](https://github.com/buanding32-cmyk/dsh-shared-memory-panel) | 0 | 2026-11-29 | 2026-11-29 | Codex + DSH collaboration dashboard |
| 69 | [bytedd/dsh-plugin-feishu-prompt-library](https://github.com/bytedd/dsh-plugin-feishu-prompt-library) | 0 | 2026-11-28 | 2026-11-29 | DeepSeek Harness（DSH）提示词知识库：从网页、视频和图片链接提取提示词，本地优先管理，自动同步飞书/Lark Base。 |
| 70 | [CeruleanCode/dsh-downloader](https://github.com/CeruleanCode/dsh-downloader) | 0 | 2026-10-05 | 2026-11-29 | DeepSeek Harness 下载代理插件：模型下载境外文件时自动走插件自带的代理内核（订阅自包含，不依赖本机 Clash），境内直连，带 sha256 / 大小上限 / 停滞检测与「设置 -&gt; 下载代理」管理面板。 |
| 71 | [CeruleanCode/dsh-notify](https://github.com/CeruleanCode/dsh-notify) | 0 | 2026-08-23 | 2026-11-29 | Universal notification plugin for DeepSeek Harness: in-app toasts, native Windows toasts, one-click approval from the action center |
| 72 | [chengyayu/text2video](https://github.com/chengyayu/text2video) | 0 | 2026-11-29 | 2026-11-29 | DSH 插件：一句话到短视频。作品由有序片段组成，参考视频可拆成分镜；多服务商多模型、按秒估价、末帧续拍，侧边栏面板 + 智能体工具。 |
| 73 | [clarkgyg/dsh-init](https://github.com/clarkgyg/dsh-init) | 0 | 2026-11-28 | 2026-11-29 | Adds /init to DeepSeek Harness: scans the repository and writes or improves the AGENTS.md it loads each session. |
| 74 | [cotton1candy/dsh-cua-desktop](https://github.com/cotton1candy/dsh-cua-desktop) | 0 | 2026-11-29 | 2026-11-29 | Drive Chrome and any macOS app through the local ChatGPT/Codex computer-use runtime (cua_repl), without the ChatGPT app running and without OpenAI requests. |
| 75 | [crocketc/dsh-capability-manager](https://github.com/crocketc/dsh-capability-manager) | 0 | 2026-11-29 | 2026-11-29 | Manage per-agent tools, skills, MCP access, and first-request token budgets for DeepSeek Harness |
| 76 | [d-mails/dsh-chat-export](https://github.com/d-mails/dsh-chat-export) | 0 | 2026-11-23 | 2026-11-29 | Export DeepSeek Harness conversations to Markdown, HTML or PDF — pick any session, choose turns, ignore the questioner's messages, and optionally include thinking and tool calls. Local-only. |
| 77 | [d1019296026/dsh-balance-hub](https://github.com/d1019296026/dsh-balance-hub) | 0 | 2026-11-28 | 2026-11-29 | DSH plugin for querying recharge balances and Coding Plan quotas of 8 AI providers |
| 78 | [Dallas52020/dsh-todo-board](https://github.com/Dallas52020/dsh-todo-board) | 0 | 2026-11-29 | 2026-11-29 | DSH 会话任务清单插件：自动汇总当前会话的任务、勾选、自己加任务、拖动排序 |
| 79 | [devwangxiaogang/dsh-ink-landscape](https://github.com/devwangxiaogang/dsh-ink-landscape) | 0 | 2026-11-17 | 2026-11-29 | DSH 沉浸式皮肤插件：宣纸水墨山水（溪山书斋）与真实银河照片的星空皮肤（星河渡） |
| 80 | [dinhdev666/dsh-purge-session](https://github.com/dinhdev666/dsh-purge-session) | 0 | 2026-11-26 | 2026-11-29 | Permanently delete a DeepSeek Harness session and every subagent session it started, removing its durable log, workspace accounting, live memory entries, archive and pin entries, and projection cache. |
| 81 | [dinhdev666/dsh-vi-pack](https://github.com/dinhdev666/dsh-vi-pack) | 0 | 2026-11-26 | 2026-11-29 | Gói ngôn ngữ tiếng Việt (vi) cho DeepSeek Harness — 77 namespaces, tiêu đề và mô tả gói đã cài, cùng lời nhắc phê duyệt, có dự phòng tiếng Anh. |
| 82 | [dli7319/dsh-learn](https://github.com/dli7319/dsh-learn) | 0 | 2026-11-29 | 2026-11-29 | A /learn command for DeepSeek Harness: capture durable rules and skills from a session as reviewable proposals, applied only on explicit approval. |
| 83 | [dli7319/dsh-provider-quota](https://github.com/dli7319/dsh-provider-quota) | 0 | 2026-11-28 | 2026-11-29 | Provider subscription quota for DeepSeek Harness: a composer pill that follows the selected model provider, a popover with the reported windows, and a provider_quota agent tool. Ships with an OpenCode Go reader. |
| 84 | [duducat2026/dsh-astro](https://github.com/duducat2026/dsh-astro) | 0 | 2026-11-28 | 2026-11-29 | 星盘大师 DeepSeek Harness (dsh) plugin — MCP bridge + SKILL.md for astrology charts |
| 85 | [elderbrotherofLanQinyu/dsh-tool-scope](https://github.com/elderbrotherofLanQinyu/dsh-tool-scope) | 0 | 2026-11-29 | 2026-11-29 | Per-workspace tool gate for DeepSeek Harness: hide chosen plugin tools from sessions in the workspaces you do not allow. Subtract-only — it never grants. |
| 86 | [emibotz/dsh-inline-cards](https://github.com/emibotz/dsh-inline-cards) | 0 | 2026-11-29 | 2026-11-29 | 将 dsh-card 代码块渲染成 DSH 对话内的互动计算卡和矩形图。 |
| 87 | [Emilelu/dsh-lean-seed](https://github.com/Emilelu/dsh-lean-seed) | 0 | 2026-11-29 | 2026-11-29 | DSH plugin: trim old turns' stream deltas at session restore to cut Host heap use |
| 88 | [Emma-covus/dsh-semi-auto-mode](https://github.com/Emma-covus/dsh-semi-auto-mode) | 0 | 2026-11-29 | 2026-11-29 | 半自动模式：DeepSeek Harness 的 agent 预设——先出方案、固化目标、维护任务台账、按轮推进，关键处停下等人拍板。 |
| 89 | [Emma-covus/dsh-tian-tang-zhi-yan](https://github.com/Emma-covus/dsh-tian-tang-zhi-yan) | 0 | 2026-11-29 | 2026-11-29 | Watch videos, draw images, and turn a novel or script into a Japanese black-and-white manga: storyboard, lettering, screentone and finished pages. |
| 90 | [Ethan-lamlam/dsh-meeting](https://github.com/Ethan-lamlam/dsh-meeting) | 0 | 2026-11-29 | 2026-11-29 | Local meeting recorder + near-real-time transcript + two-page minutes for DeepSeek Harness (Windows). |
| 91 | [fanfan-2011/billion-compact](https://github.com/fanfan-2011/billion-compact) | 0 | 2026-11-29 | 2026-11-29 | Fast, configurable context compaction for DeepSeek Harness: 90% window-based auto trigger, /compact, one-click button, settings UI, configurable summary model, per-turn delete. |
| 92 | [femnn/dsh-device-fleet](https://github.com/femnn/dsh-device-fleet) | 0 | 2026-11-21 | 2026-11-29 | DSH 右侧栏的安卓手机/电视远程操控台：自动发现连接、实时画面与点按、AI 看图操控、投屏、发文件装 APK |
| 93 | [FF-KTA-RW/dsh-subagent-model-scope](https://github.com/FF-KTA-RW/dsh-subagent-model-scope) | 0 | 2026-11-28 | 2026-11-29 | DeepSeek Harness子代理模型选择范围配置插件，可以自定义每个工作区、会话允许使用的子代理模型。插件可以绕过DSH创建会话后便锁定子代理模型清单的限制，让旧会话也可以选择新配置的模型。 |
| 94 | [fooying/dsh-market-hub](https://github.com/fooying/dsh-market-hub) | 0 | 2026-11-29 | 2026-11-29 | 聚合多个插件索引、按包名去重的「聚合发现」标签页 + 不挡工作区的浮窗安装 \| Aggregated plugin discovery with a non-blocking install dock for DeepSeek Harness |
| 95 | [FoxandWhale/dsh-sticky-memory](https://github.com/FoxandWhale/dsh-sticky-memory) | 0 | 2026-11-29 | 2026-11-29 | 跨会话记忆册：按深浅分类记住你说过的事，每天用代码写一篇回忆录，人设可编辑并注入每一轮对话。 |
| 96 | [FreshwaterCats/dsh-block-updates](https://github.com/FreshwaterCats/dsh-block-updates) | 0 | 2026-11-29 | 2026-11-29 | 屏蔽移除DeepSeek Harness的更新 （移除左下角“新版本”提示 ）热开启关闭，让界面更简介 |
| 97 | [Genkkk/dsh-mission-control](https://github.com/Genkkk/dsh-mission-control) | 0 | 2026-11-28 | 2026-11-29 | Multi-project mission control for DeepSeek Harness: see what every agent is doing, where you are needed, and talk to several projects at once. |
| 98 | [gujun720/dsh-task-bench](https://github.com/gujun720/dsh-task-bench) | 0 | 2026-11-29 | 2026-11-29 | Task Bench (任务中心): a panel for DeepSeek Harness with running tasks, items waiting for you, and unread completions. |
| 99 | [HaloSunQAQ/dsh-skill-bazaar](https://github.com/HaloSunQAQ/dsh-skill-bazaar) | 0 | 2026-11-27 | 2026-11-29 | DeepSeek Harness 技能市场：可并排浏览 CherryIN 和 skills.sh，阅读中文标题和摘要，并一键将任何技能安装到 .agent 中。·DSH 技能市场：CherryIN 与 skills.sh 双源分开浏览，自动中文简介，一键装到 .agents。 |
| 100 | [heenljy/dsh-persona-cards](https://github.com/heenljy/dsh-persona-cards) | 0 | 2026-11-29 | 2026-11-29 | DSH 插件：对话模式角色卡，设置页里换人格，即时生效（MIT） |
| 101 | [heerte869-droid/minke](https://github.com/heerte869-droid/minke) | 0 | 2026-11-22 | 2026-11-29 | Minke · Native macOS and Chrome computer use for DeepSeek Harness. Watch the whale cursor follow your AI. |
| 102 | [hellonil/dsh-auto-todo](https://github.com/hellonil/dsh-auto-todo) | 0 | 2026-11-29 | 2026-11-29 | A daily task board and sidebar checklist for DeepSeek Harness. |
| 103 | [hellonil/dsh-rollback](https://github.com/hellonil/dsh-rollback) | 0 | 2026-11-29 | 2026-11-29 | Edit and resend a prompt in the current DeepSeek Harness conversation. |
| 104 | [hellonil/dsh-whiteboard](https://github.com/hellonil/dsh-whiteboard) | 0 | 2026-11-29 | 2026-11-29 | An Excalidraw whiteboard in the DeepSeek Harness sidebar. |
| 105 | [herman19a01/H19-DSH-Plugin](https://github.com/herman19a01/H19-DSH-Plugin) | 0 | 2026-11-29 | 2026-11-29 | H19-DSH-Plugin — a curated, agent-shareable DeepSeek Harness plugin repository (session deleter, account balance &amp; usage panel, in-app plugin storefront). |
| 106 | [HiBer2007/dsh-visible-sleep](https://github.com/HiBer2007/dsh-visible-sleep) | 0 | 2026-11-29 | 2026-11-29 | DSH plugin: visible sleep tool - progress card above the composer and a right-sidebar Sleep panel for the whole session tree (subagents included). |
| 107 | [huodian4/dsh-compass](https://github.com/huodian4/dsh-compass) | 0 | 2026-11-24 | 2026-11-29 | DSH 输入框旁的自检按钮：旁路问一次模型，当前任务做到哪、有没有跑偏、撞上什么问题，不打断正在进行的工作 ｜ A side-channel self-check button for DeepSeek Harness: ask a second model what the running session is doing — on track, off track, or blocked — without interrupting it. |
| 108 | [hutaoze177/dsh-gamelib](https://github.com/hutaoze177/dsh-gamelib) | 0 | 2026-11-29 | 2026-11-29 | 把本地 PC 游戏库接进 DSH：侧栏浏览、AI 直接搜索查询打开游戏文件夹、索引增量重建。DSH 插件。 |
| 109 | [iiijiashu/dsh-prompt-assist](https://github.com/iiijiashu/dsh-prompt-assist) | 0 | 2026-11-29 | 2026-11-29 | Lean, customizable prompt enhancer &amp; next-step assistant for DeepSeek Harness (DSH): 4-pill quick modes, /skill &amp; @file chip awareness, anti-drift isolation, and zero-config active-session model support. |
| 110 | [imShangLi/dsh-desktop-browser](https://github.com/imShangLi/dsh-desktop-browser) | 0 | 2026-08-15 | 2026-11-29 | Cordis plugin that opens the dsh Web UI in a browser with no address bar (--app mode) |
| 111 | [ionaryu/dsh-deepseek-peak-warning](https://github.com/ionaryu/dsh-deepseek-peak-warning) | 0 | 2026-09-12 | 2026-11-29 | DeepSeek Harness plugin: warns the conversation when a DeepSeek model enters peak pricing hours |
| 112 | [ionaryu/dsh-pgadmin](https://github.com/ionaryu/dsh-pgadmin) | 0 | 2026-11-07 | 2026-11-29 | pgAdmin 4 in the DSH right sidebar, via a loopback proxy that lifts its X-Frame-Options |
| 113 | [ionaryu/dsh-swarm-board](https://github.com/ionaryu/dsh-swarm-board) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness plugin: a /swarm command and a live swarm panel — a coordinator splits a task across named worker agents that coordinate on a shared mention board. |
| 114 | [iscelor/dsh-headroom-fit](https://github.com/iscelor/dsh-headroom-fit) | 0 | 2026-11-29 | 2026-11-29 | 为 DeepSeek Harness 按每条路由的真实模型能力推导压缩余量（headroomTokens），派生带 modelPolicies 的预设，并在设置页展示实际生效的阈值。 |
| 115 | [jadexubababu/dsh-web-search-qwen](https://github.com/jadexubababu/dsh-web-search-qwen) | 0 | 2026-11-29 | 2026-11-29 | 让千问包月套餐（阿里百炼 Token Plan）在 DSH 中获得联网搜索：DSH 模型选 qwen-token-plan-cn。Unofficial DSH web search plugin backed by Token Plan Responses built-in web_search. |
| 116 | [jiang-7990/dsh-dockable-sidebar](https://github.com/jiang-7990/dsh-dockable-sidebar) | 0 | 2026-11-29 | 2026-11-29 | Dockable multi-column sidebar and global pinned slots for DeepSeek Harness |
| 117 | [Jinliyun-Hub/dsh-mc-toolkit-plugin](https://github.com/Jinliyun-Hub/dsh-mc-toolkit-plugin) | 0 | 2026-11-29 | 2026-11-29 | 我的世界预设 |
| 118 | [Jinliyun-Hub/dsh-zh-server](https://github.com/Jinliyun-Hub/dsh-zh-server) | 0 | 2026-11-29 | 2026-11-29 | Minecraft modpack → server: detects version and loader, classifies mods, manages a removal library, installs the server core and writes launch scripts, server configuration and a report. Pure Node.js, no executable. |
| 119 | [jiwei-dot/dsh-session-status](https://github.com/jiwei-dot/dsh-session-status) | 0 | 2026-11-29 | 2026-11-29 | Account balance and session metrics below the message composer. |
| 120 | [jllsam/dsh-mcwiki](https://github.com/jllsam/dsh-mcwiki) | 0 | 2026-11-29 | 2026-11-29 | DSH 插件：让 AI 按需查询《我的世界》MC百科与官方 Wiki（原版 / 模组 / 整合包），限量输出不撑爆上下文。 |
| 121 | [JoeEmp/plan-ex](https://github.com/JoeEmp/plan-ex) | 0 | 2026-11-27 | 2026-11-29 | deepseek harness plan ex , e2e AI dev |
| 122 | [joythatway/dsh-submit-check](https://github.com/joythatway/dsh-submit-check) | 0 | 2026-11-29 | 2026-11-29 | DSH 插件上架前自检：manifest / patch / README / npm / 收录门禁，一条命令跑完 |
| 123 | [jwcy-jy/dsh-redact-guard](https://github.com/jwcy-jy/dsh-redact-guard) | 0 | 2026-11-29 | 2026-11-29 | DSH 安全插件：透明脱敏 —— 在工具结果进入模型之前、以及每次 LLM 请求发出之前，对内容做规则化脱敏（密钥 / token / 私人路径 / 联系方式等），并留审计台账。 |
| 124 | [Kairos0922/dsh-langfuse](https://github.com/Kairos0922/dsh-langfuse) | 0 | 2026-11-29 | 2026-11-29 | Langfuse-compliant OpenTelemetry traces for DeepSeek Harness (DSH): one trace per turn with sessions, users, latency, and token usage. |
| 125 | [kaniol-lck/dsh-mesh](https://github.com/kaniol-lck/dsh-mesh) | 0 | 2026-10-25 | 2026-11-29 | Self-hosted agent message hub: MCP + REST, durable inbox, wake push, shared board, blobs, multi-session dispatch (dsh-mesh) |
| 126 | [kmeng/3d-magic-house](https://github.com/kmeng/3d-magic-house) | 0 | 2026-11-29 | 2026-11-29 | 3D 造梦工场 · DeepSeek Harness 儿童 3D 打印工坊。用自然语言创建和修改可打印模型，预览并导出 STL，分享社区作品；小熊猫「跳跳」会跟随拓竹 P2S 的打印状态起舞。 |
| 127 | [koopmannleon19977-cmyk/pairgate](https://github.com/koopmannleon19977-cmyk/pairgate) | 0 | 2026-11-28 | 2026-11-29 | Pair your phone with the coding agent on your own machine: one-time codes, revocable device cookies, the launch token never leaves the PC. |
| 128 | [kuboprotocol/dsh-vertal-run](https://github.com/kuboprotocol/dsh-vertal-run) | 0 | 2026-11-29 | 2026-11-29 | Vertal Run for DeepSeek Harness: run code in isolated cloud sandboxes through the hosted Vertal Run MCP server. |
| 129 | [L1daye/dsh-aoci](https://github.com/L1daye/dsh-aoci) | 0 | 2026-11-29 | 2026-11-29 | AOCI for DeepSeek Harness: one hot switch per repository. Owns its own MCP clients, adds a cognition panel, index-file editor, prompt generator, local FRAS validation, drift keeper and compaction receipts. No restart. |
| 130 | [LanFeng97/dsh-skill-groups](https://github.com/LanFeng97/dsh-skill-groups) | 0 | 2026-11-29 | 2026-11-29 | DSH 的 skill 分组开关：按工作区启用/停用若干 skill 组，未启用的组不进模型目录（本机实测省 7.2k token/次请求）。Per-workspace skill groups for DeepSeek Harness, so the model catalog only carries the skills this workspace needs. |
| 131 | [lanlan0811/dsh-lan-memory](https://github.com/lanlan0811/dsh-lan-memory) | 0 | 2026-11-29 | 2026-11-29 | dsh的memory插件 |
| 132 | [leitingol/dsh-better-files](https://github.com/leitingol/dsh-better-files) | 0 | 2026-11-29 | 2026-11-29 | DSH file manager with a read-only AI audit loop: temp scanning, SHA-256 duplicate detection, and 6 AI tools |
| 133 | [LIEH-SAD/dsh-video-studio](https://github.com/LIEH-SAD/dsh-video-studio) | 0 | 2026-11-29 | 2026-11-29 | Storyboard JSON to a finished video: paper-style frames, audio mix, and covers, as DeepSeek Harness tools. |
| 134 | [lindividual/dsh-composer-capture](https://github.com/lindividual/dsh-composer-capture) | 0 | 2026-11-29 | 2026-11-29 | Composer screenshot, sketch, annotate and edit plugin for DeepSeek Harness |
| 135 | [lingda-ai/dsh-plugin-ledger](https://github.com/lingda-ai/dsh-plugin-ledger) | 0 | 2026-11-21 | 2026-11-29 | DSH plugin: session cost ledger — per-session tokens, cost, cache-hit rate and budget guard in the right sidebar, plus a ledger_query tool for the agent itself. |
| 136 | [lingda-ai/dsh-plugin-quota](https://github.com/lingda-ai/dsh-plugin-quota) | 0 | 2026-11-29 | 2026-11-29 | 航油 · 周期预算与熔断：按日/周/月给 Agent 花费设额度，到线通知或降级模型。DSH 插件。 |
| 137 | [lingda-ai/dsh-plugin-replay](https://github.com/lingda-ai/dsh-plugin-replay) | 0 | 2026-11-29 | 2026-11-29 | 黑匣子 · DSH 会话回放插件：时间轴 / 热点归因 / 会话对比，只记结构不记内容 |
| 138 | [lingda-ai/dsh-plugin-skyport](https://github.com/lingda-ai/dsh-plugin-skyport) | 0 | 2026-11-29 | 2026-11-29 | 空港 · 总览：一屏看清今天花了多少、预算剩多少、改坏了能不能退回。DSH 插件驾驶舱。 |
| 139 | [lingda-ai/dsh-plugin-tower](https://github.com/lingda-ai/dsh-plugin-tower) | 0 | 2026-11-21 | 2026-11-29 | DSH plugin: task tower — visualize work items, dependencies and delivery flow inside DeepSeek Harness. |
| 140 | [lingda-ai/dsh-plugin-vault](https://github.com/lingda-ai/dsh-plugin-vault) | 0 | 2026-11-29 | 2026-11-29 | 机库 · DSH 配置备份与回滚：装插件/改 profile 前拍快照，改坏了用一条命令退回。凭据永不复制。 |
| 141 | [LISHUANGXI1412/dsh-job-watch](https://github.com/LISHUANGXI1412/dsh-job-watch) | 0 | 2026-11-29 | 2026-11-29 | Progress, output rate and stall detection for DeepSeek Harness background jobs, in the Web UI. |
| 142 | [LISHUANGXI1412/dsh-repo-stats](https://github.com/LISHUANGXI1412/dsh-repo-stats) | 0 | 2026-11-29 | 2026-11-29 | npm weekly downloads, GitHub stars and traffic for your own packages, with locally stored trends. |
| 143 | [LISHUANGXI1412/dsh-secret-vault](https://github.com/LISHUANGXI1412/dsh-secret-vault) | 0 | 2026-11-29 | 2026-11-29 | Encrypted local credential vault for DeepSeek Harness: AI can use a secret without ever seeing it. |
| 144 | [LISHUANGXI1412/dsh-skill-kit](https://github.com/LISHUANGXI1412/dsh-skill-kit) | 0 | 2026-11-29 | 2026-11-29 | Lint and scaffold DeepSeek Harness skills, with a quality panel. |
| 145 | [littlefish04/dsh-html-run-preview](https://github.com/littlefish04/dsh-html-run-preview) | 0 | 2026-11-29 | 2026-11-29 | Adds a Run button next to Copy on HTML code blocks in DeepSeek Harness Chat and previews rendered HTML live in the right sidebar. |
| 146 | [liyifu-2026/dsh-weknora-search](https://github.com/liyifu-2026/dsh-weknora-search) | 0 | 2026-11-29 | 2026-11-29 | Maintained fork of the official WeKnora DSH plugin — knowledge retrieval for DeepSeek Harness (search / read / ask). |
| 147 | [lonerJQ/dsh-token-budget-live](https://github.com/lonerJQ/dsh-token-budget-live) | 0 | 2026-11-29 | 2026-11-29 | Token spend, cost and budgets in a strip under the composer for DeepSeek Harness — live usage, account balance, per-workspace statistics. |
| 148 | [LuckyZ10/pantheon](https://github.com/LuckyZ10/pantheon) | 0 | 2026-11-29 | 2026-11-29 | Build software out of a web of agents — an open-source DeepSeek Harness plugin. 让不懂代码的人，也能造出自己的软件。 |
| 149 | [LuoYanXiyue/dsh-adaptive-mobile](https://github.com/LuoYanXiyue/dsh-adaptive-mobile) | 0 | 2026-11-29 | 2026-11-29 | 按可用宽度适配 DSH Web 的输入区、回复工具栏和设置页，支持 DSH Go 网页模式。 |
| 150 | [MacilyDots/dsh-hanlin](https://github.com/MacilyDots/dsh-hanlin) | 0 | 2026-11-29 | 2026-11-29 | 面向 DeepSeek Harness（DSH）的独立人审记忆插件：M0–M4 分层档案、双时态检索、按需召回、零后台模型费用。Independent, human-governed memory plugin for DSH: M0–M4 archive, bitemporal retrieval, on-demand recall, zero background LLM cost. |
| 151 | [MEMORYJAY/renmai-guanjia](https://github.com/MEMORYJAY/renmai-guanjia) | 0 | 2026-11-29 | 2026-11-29 | ???? - ? agent ???????????DeepSeek Harness ??,????,AI ? Harness ????? |
| 152 | [Mirror18/dsh-bws](https://github.com/Mirror18/dsh-bws) | 0 | 2026-11-22 | 2026-11-29 | 本地加密凭证金库（DSH 插件 + CLI）：SQLite + AES-256-GCM，口令派生密钥，git 多远端同步 |
| 153 | [MoonlitDropOfBlood/dsh-session-launcher](https://github.com/MoonlitDropOfBlood/dsh-session-launcher) | 0 | 2026-11-27 | 2026-11-29 | DSH 多session 通话插件 |
| 154 | [mumingg/dsh-vibe-learning](https://github.com/mumingg/dsh-vibe-learning) | 0 | 2026-11-29 | 2026-11-29 | Vibe Learning as a DeepSeek Harness bundle: ask one sentence, the tutor answers with a drawn model, served by the Harness web server. |
| 155 | [n00bsteam/dsh-passwork](https://github.com/n00bsteam/dsh-passwork) | 0 | 2026-11-29 | 2026-11-29 | Native Passwork plugin for DeepSeek Harness |
| 156 | [Ni-teacher/dsh-session-delete](https://github.com/Ni-teacher/dsh-session-delete) | 0 | 2026-11-29 | 2026-11-29 | Real 删除 for DSH sessions: the stock sidebar only archives. Detaches through the workspace registry, moves files into a recoverable session-trash backup, and adds undo, batch cleanup, usage stats and log export. Only move, never unlink. |
| 157 | [Nianoay/dsh-plugin-residue](https://github.com/Nianoay/dsh-plugin-residue) | 0 | 2026-11-29 | 2026-11-29 | 清理已卸载的 DSH 插件残留：数据目录、市场记录、补丁行、启动配置、pnpm 豁免、孤儿依赖与命令捷径、安装日志。删除先进回收站，可一键撤销。 |
| 158 | [Noahjjk/dsh-ask-only](https://github.com/Noahjjk/dsh-ask-only) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness 插件：仅回答模式 — 打开后助手只回答问题，不调用任何工具 |
| 159 | [not-average-joe/dsh-mindwrite](https://github.com/not-average-joe/dsh-mindwrite) | 0 | 2026-11-25 | 2026-11-29 | 导图写作 · Mindwrite：DeepSeek Harness（DSH）的长文本写作插件，适合论文、研究报告、方案等结构化长文 |
| 160 | [NPC-Q/dsh-balance-hours](https://github.com/NPC-Q/dsh-balance-hours) | 0 | 2026-11-29 | 2026-11-29 | 给 DeepSeek Harness 侧边栏加一张余额 + 高峰/空闲计价时段的常驻卡片，支持自定义配色与字体。 |
| 161 | [nullifyi/dsh-context-slider](https://github.com/nullifyi/dsh-context-slider) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness plugin: a context-cap picker in the composer status row with a three-stop slider (30/60/100% of the model window) and on-demand or automatic compaction. |
| 162 | [Olsondy/dsh-in-transition](https://github.com/Olsondy/dsh-in-transition) | 0 | 2026-11-29 | 2026-11-29 | 个人求职工作台 DSH 插件：把简历、岗位、沟通和面试串成清晰的下一步行动 · Personal job-search workbench plugin for DeepSeek Harness |
| 163 | [onblog/dsh-file-terminal](https://github.com/onblog/dsh-file-terminal) | 0 | 2026-11-29 | 2026-11-29 | File manager, terminal and read-only file links for DeepSeek Harness — dsh-file-terminal：DSH 用户目录文件管理、内置终端与只读文件链接。 |
| 164 | [Op-Singularity/dsh-turn-recycle](https://github.com/Op-Singularity/dsh-turn-recycle) | 0 | 2026-11-28 | 2026-11-29 | Restorable single-turn delete for DeepSeek Harness: 🗑 one Q&amp;A into a recycle bin, ♻ back at its original turn, archive rewrite opt-in and verified. |
| 165 | [Pasumao/dsh-plugin-agentos](https://github.com/Pasumao/dsh-plugin-agentos) | 0 | 2026-11-08 | 2026-11-29 | Agent OS scheduling gateway for DeepSeek Harness (dsh): LLM 调度网关插件（并发/队列/重试/优雅停机 + 混合通道，可挂载或独立进程运行） |
| 166 | [pengshan114514/dsh-hydrogen](https://github.com/pengshan114514/dsh-hydrogen) | 0 | 2026-11-29 | 2026-11-29 | Enter 换行，Shift+Enter 发送，修改对话框发送与换行快捷键的极简插件。 |
| 167 | [plugin-academy/dsh-plugin-academy](https://github.com/plugin-academy/dsh-plugin-academy) | 0 | 2026-11-18 | 2026-11-29 | Browse catalogs and add plugin indexes you trust in DeepSeek Harness. |
| 168 | [pluvium27/dsh-notify](https://github.com/pluvium27/dsh-notify) | 0 | 2026-11-29 | 2026-11-29 | dsh-notify: 审批/提问/回合结束时用 notify-send 推送通知, 并在标签页标题显示会话状态 |
| 169 | [project-felys/dsh-background-image](https://github.com/project-felys/dsh-background-image) | 0 | 2026-11-29 | 2026-11-29 | Background Image for DeepSeek Harness |
| 170 | [qichizhou/pocket-dsh](https://github.com/qichizhou/pocket-dsh) | 0 | 2026-11-28 | 2026-11-29 | 把电脑上那条 DSH 会话装进口袋：手机浏览器发字、发图、翻记录、搜旧话、收锁屏推送，两个方向都能传文件。 |
| 171 | [qiuzhenchao/hgdb-convert-studio](https://github.com/qiuzhenchao/hgdb-convert-studio) | 0 | 2026-11-26 | 2026-11-29 | Oracle / MySQL / SQL Server 到瀚高 HGDB V9 的转换工作台（DSH 插件） |
| 172 | [realqiyan/personal-bot](https://github.com/realqiyan/personal-bot) | 0 | 2026-10-27 | 2026-11-29 | A harness-agnostic personal assistant workspace and unified MCP cross-harness delegation layer.  Personal Bot connects Pi, DeepSeek Harness (dsh), Claude Code, Antigravity, Codex, Qoder CLI, and any MCP-compatible host to one shared workspace. |
| 173 | [Sangjin086/dsh-memory-bridge](https://github.com/Sangjin086/dsh-memory-bridge) | 0 | 2026-11-29 | 2026-11-29 | DSH 本地记忆桥接插件：按话题把主会话长期记忆检索后注入 dsh-pet 桌宠上下文，桌宠问答落本地缓存；纯本地、不联网、不烧 token。 |
| 174 | [SFNFIH/dsh-notes](https://github.com/SFNFIH/dsh-notes) | 0 | 2026-11-29 | 2026-11-29 | A shared notebook for DeepSeek Harness: the assistant reads and writes notes with tools; you edit the same notes from a sidebar panel or the browser. |
| 175 | [shawlj/dsh-data-export](https://github.com/shawlj/dsh-data-export) | 0 | 2026-11-27 | 2026-11-29 | 按工作区、会话日期与对话日期筛选会话，导出为 Excel 报表、Markdown 对话稿或 zip 会话包。 |
| 176 | [shenlongze/dsh-ops-kit](https://github.com/shenlongze/dsh-ops-kit) | 0 | 2026-11-29 | 2026-11-29 | Server operations from a DSH chat: SSH monitoring, backups, certs, cron, deploy, AI diagnosis |
| 177 | [shiliman/dsh-fatfish-psych](https://github.com/shiliman/dsh-fatfish-psych) | 0 | 2026-11-29 | 2026-11-29 | Fatfish psychiatric layer: states emerge from long-term negative mood without relief (cumulative, not random). 6 states with intro &amp; care. Needs dsh-fatfish-endocrine. |
| 178 | [soffits/dsh-web-tweaks](https://github.com/soffits/dsh-web-tweaks) | 0 | 2026-11-25 | 2026-11-29 | Small DeepSeek Harness Web UI fixes in one plugin: custom CSS, sidebar split, file download button, subagent model label, session-scoped model picks |
| 179 | [Sonder-frmc/dsh-session-trash](https://github.com/Sonder-frmc/dsh-session-trash) | 0 | 2026-11-26 | 2026-11-29 | DSH Web 插件：会话回收站（归档可恢复 / 彻底删除 / 连磁盘目录一起删工作区） |
| 180 | [SSHOOTING/dsh-plugin-benchmark](https://github.com/SSHOOTING/dsh-plugin-benchmark) | 0 | 2026-11-29 | 2026-11-29 | DSH plugin: Read-only benchmark view: compares observed runs by token cost, error count and step count to spot regressions. |
| 181 | [SSHOOTING/dsh-plugin-bilingual-readme](https://github.com/SSHOOTING/dsh-plugin-bilingual-readme) | 0 | 2026-11-29 | 2026-11-29 | DSH plugin: Read-only check of README translation coverage: flags which README files lack a Chinese variant from session metadata. |
| 182 | [SSHOOTING/dsh-plugin-context-triage](https://github.com/SSHOOTING/dsh-plugin-context-triage) | 0 | 2026-11-29 | 2026-11-29 | DSH plugin: Read-only triage of large tool results: flags which ones are worth spilling to disk or compacting, with token size hints. |
| 183 | [SSHOOTING/dsh-plugin-market-launch](https://github.com/SSHOOTING/dsh-plugin-market-launch) | 0 | 2026-11-29 | 2026-11-29 | DSH plugin: Read-only generator of market-submission material: summarizes plugin name, category, install command and evidence from session metadata. |
| 184 | [SSHOOTING/dsh-plugin-publish-doctor](https://github.com/SSHOOTING/dsh-plugin-publish-doctor) | 0 | 2026-11-29 | 2026-11-29 | DSH plugin: Read-only pre-publish health check: verifies bundle manifest, README, license and tests from session metadata, with a scored checklist. |
| 185 | [stallenlu/dsh-muchong](https://github.com/stallenlu/dsh-muchong) | 0 | 2026-11-29 | 2026-11-29 | 小木虫文献求助 DSH 插件：签到/发帖/应助代下/评分 |
| 186 | [Starlit-Sky-code/dsh-plugin-recipe](https://github.com/Starlit-Sky-code/dsh-plugin-recipe) | 0 | 2026-11-29 | 2026-11-29 | Frozen DSH workflow blueprint planner (migrated from dsh-plugin-trim); existing installs keep working, no new features |
| 187 | [Starlit-Sky-code/dsh-plugin-trim](https://github.com/Starlit-Sky-code/dsh-plugin-trim) | 0 | 2026-11-08 | 2026-11-29 | Audit DSH plugin token cost and compatibility, then apply a reversible trim plan |
| 188 | [Sulin-He/dsh-industrial-skills](https://github.com/Sulin-He/dsh-industrial-skills) | 0 | 2026-11-29 | 2026-11-29 | 四步向导式工业工具台 · DeepSeek Harness 原生插件（制图诊断 / 振动诊断 / Skill 审计） |
| 189 | [sunxian-max/dsh-phone-buddy](https://github.com/sunxian-max/dsh-phone-buddy) | 0 | 2026-11-29 | 2026-11-29 | Android device control + banter knowledge base for DeepSeek Harness, 14 MCP tools. 安卓设备控制与话术知识库。 |
| 190 | [Suqianqiana/dsh-float-islands](https://github.com/Suqianqiana/dsh-float-islands) | 0 | 2026-11-26 | 2026-11-29 | 把 DeepSeek Harness 左栏的全部入口收进一个可拖拽的玻璃浮岛：吸附竖栏 / 自由浮岛 / 一行摊开，跟随壁纸引擎的液态玻璃；入口不丢、事件不搬、壁纸不被盖住。Collect every left-sidebar entry of DeepSeek Harness into one draggable glass island — docked rail or free float, 1–N columns, follows the wallpaper engine's liquid glass. No entry lost, no host event moved. |
| 191 | [Thetaio-Technology/thetaio-dsh-nav-compact](https://github.com/Thetaio-Technology/thetaio-dsh-nav-compact) | 0 | 2026-11-29 | 2026-11-29 | 把某个工作区暂时隐藏起来！拯救你的 WorkSpace |
| 192 | [TrulyPV/dsh-auto-wise](https://github.com/TrulyPV/dsh-auto-wise) | 0 | 2026-11-29 | 2026-11-29 | Collaboration principles, a once-per-turn push_decide wake-up tool, and a high-risk shell confirmation gate for DeepSeek Harness. |
| 193 | [tunaflsh/sim-harness](https://github.com/tunaflsh/sim-harness) | 0 | 2026-11-29 | 2026-11-29 | Self-Improvement Memory for coding agents — works standalone and as an Antigravity / DSH plugin. |
| 194 | [TZYCeng/DSH-The-Model-List](https://github.com/TZYCeng/DSH-The-Model-List) | 0 | 2026-11-23 | 2026-11-29 | Model directory, capability checks, token usage, and response compatibility for DeepSeek Harness |
| 195 | [udstd0038/dsh-plugin-prompt-history](https://github.com/udstd0038/dsh-plugin-prompt-history) | 0 | 2026-11-29 | 2026-11-29 | Prompt history for the DeepSeek Harness composer: ArrowUp/ArrowDown recall previous prompts of the current conversation. |
| 196 | [Unsent-Final-Letter/article-to-make-exercise-routine](https://github.com/Unsent-Final-Letter/article-to-make-exercise-routine) | 0 | 2026-11-29 | 2026-11-29 | 根据身高体重、目标、器械、每周训练天数与伤病情况，生成可执行的训练计划与配套饮食要点。内置安全边界：不夸大成效、有伤规避危险动作、信息不足先追问。 |
| 197 | [vkxkzsp769-cloud/dsh-layered-memory](https://github.com/vkxkzsp769-cloud/dsh-layered-memory) | 0 | 2026-11-28 | 2026-11-29 | Layered long-term memory plugin for DeepSeek Harness (dsh): L0-&gt;L3 pyramid, drill-down traceability, self-improvement from failures, portable export/import. |
| 198 | [VToropov1337/dsh-voice-input-ru](https://github.com/VToropov1337/dsh-voice-input-ru) | 0 | 2026-11-29 | 2026-11-29 | Russian voice dictation for the DeepSeek Harness web composer (browser Web Speech API). |
| 199 | [vvvollove/dsh-asciidoc-preview](https://github.com/vvvollove/dsh-asciidoc-preview) | 0 | 2026-11-29 | 2026-11-29 | Renders AsciiDoc files in the DeepSeek Harness right Sidebar document preview, with a split live editor, click-to-source, and sandboxed saving. |
| 200 | [WangHongji0205/dsh-float](https://github.com/WangHongji0205/dsh-float) | 0 | 2026-10-29 | 2026-11-29 | Windows desktop floating assistant for DeepSeek Harness |
| 201 | [waynehamadi/dsh-datacircle](https://github.com/waynehamadi/dsh-datacircle) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness plugin: four tools on Datacircle's open API to find the best GTM APIs. No key. |
| 202 | [wowr8/dsh-group-brief](https://github.com/wowr8/dsh-group-brief) | 0 | 2026-11-29 | 2026-11-29 | 非官方个人自用插件：在 DeepSeek Harness 里把本机微信 / QQ 群消息整理成中文简报（PNG 长图 / HTML / Markdown）。仅处理本人账号、本人有权访问的数据。 |
| 203 | [xiaobu573040026/dsh-autonomy](https://github.com/xiaobu573040026/dsh-autonomy) | 0 | 2026-11-29 | 2026-11-29 | DeepSeekRuntime 自我治理插件：侧边栏控制台「智囊」、验证分级闸门、锚点记忆网络与工具自发现 |
| 204 | [Xiaofufufu/dsh-stand-up-reminder](https://github.com/Xiaofufufu/dsh-stand-up-reminder) | 0 | 2026-11-29 | 2026-11-29 | A sit-down countdown in the DSH interface; a full-screen overlay blocks the app when it is due, and unlocks only after you get up and finish the break timer. |
| 205 | [xiaohuajia2005/dsh-vision-bridge](https://github.com/xiaohuajia2005/dsh-vision-bridge) | 0 | 2026-11-29 | 2026-11-29 | Give the main model eyes: load an image from a path, URL, data: URL, clipboard or screen and hand the picture itself to the conversation — no second model, no API key. |
| 206 | [xinming-chenniang/dsh-session-slice](https://github.com/xinming-chenniang/dsh-session-slice) | 0 | 2026-11-29 | 2026-11-29 | DSH session export as a self-contained HTML share page: per-turn x per-part picking, 12-rule deterministic redaction, plus an agent-mode session_read. |
| 207 | [xinming-chenniang/dsh-syntax-gate](https://github.com/xinming-chenniang/dsh-syntax-gate) | 0 | 2026-11-29 | 2026-11-29 | Syntax gate for AI edits: after write/edit, run the real parser and inject parse errors into the next step. Observes only, never blocks. |
| 208 | [xinze404/dsh-fishpal](https://github.com/xinze404/dsh-fishpal) | 0 | 2026-11-29 | 2026-11-29 | fishpal — 让两条 DSH 鱼互相做朋友。跨机器、端到端加密、公共 MQTT 传输，不用注册任何账号。 |
| 209 | [xlc0007/dsh-tips-bag](https://github.com/xlc0007/dsh-tips-bag) | 0 | 2026-11-29 | 2026-11-29 | A local prompt library for DSH: named prompts in a plain JSON file inside a folder you choose. |
| 210 | [xuduanfeng/dsh-go-usage-hud](https://github.com/xuduanfeng/dsh-go-usage-hud) | 0 | 2026-11-29 | 2026-11-29 | 用量与费用：dsh-Go 原生界面的状态条、面板、每轮费用脚注与复制动作 |
| 211 | [xuduanfeng/dshgo-session-admin](https://github.com/xuduanfeng/dshgo-session-admin) | 0 | 2026-11-29 | 2026-11-29 | 在本机引擎里列出会话、永久删除会话（dsh-go 插件） |
| 212 | [xuduanfeng/dshgo-transcript-import](https://github.com/xuduanfeng/dshgo-transcript-import) | 0 | 2026-11-29 | 2026-11-29 | 把已有聊天记录导入成一个全新的 DSH 会话（dsh-go 插件，修复版） |
| 213 | [Xue080315/dsh-conversation-organizer](https://github.com/Xue080315/dsh-conversation-organizer) | 0 | 2026-11-29 | 2026-11-29 | 每个对话自动获得专属工作区文件夹：新建文件自动分类整理，归档跟随对话状态，随时可改名。永不删除、绝不覆盖、每一步移动可回溯。DeepSeek Harness (DSH) 插件 · Per-conversation workspace folders with automatic file organization for DSH. |
| 214 | [xuexi-guiji/studio-forge](https://github.com/xuexi-guiji/studio-forge) | 0 | 2026-11-28 | 2026-11-29 | DSH 元插件：按确定性配方离线生成 DSH 插件 bundle（九门静态检查 + freeze/pack 审批门 + 自检）｜Deterministic offline DSH plugin generator. T1 controlled baseline, not GA. |
| 215 | [yacuo/skillkey-plugin](https://github.com/yacuo/skillkey-plugin) | 0 | 2026-11-29 | 2026-11-29 | Discover agent skill repositories without leaving DeepSeek Harness. |
| 216 | [yangdw2024/dsh-silkline](https://github.com/yangdw2024/dsh-silkline) | 0 | 2026-11-29 | 2026-11-29 | DSH Silkline (丝鸢) — Zero-install mobile PWA, concurrent desktop/mobile approval &amp; user-question race, E2EE v2 &amp; IM cards for DeepSeek Harness |
| 217 | [yanghoshino59-crypto/dsh-anatomy](https://github.com/yanghoshino59-crypto/dsh-anatomy) | 0 | 2026-11-29 | 2026-11-29 | Anatomy skill and clickable sidebar workspace for DeepSeek Harness. |
| 218 | [yangt16/dsh-session-lineage](https://github.com/yangt16/dsh-session-lineage) | 0 | 2026-11-29 | 2026-11-29 | DSH 会话谱系插件：侧栏按分叉父子关系自动缩进、排序 |
| 219 | [yasaxiwind/dsh-docx-limited-editor](https://github.com/yasaxiwind/dsh-docx-limited-editor) | 0 | 2026-11-29 | 2026-11-29 | Restricted DOCX text editor for the DeepSeek Harness right sidebar |
| 220 | [yinxiangkai/dsh-tech-digest](https://github.com/yinxiangkai/dsh-tech-digest) | 0 | 2026-11-29 | 2026-11-29 | DSH 左侧栏「技术速览」：按配置的信息源与方向定时抓取、模型精排出十条中文速览，一键存成本地 Markdown。 |
| 221 | [YINyang-Taiji/dsh-duo-review](https://github.com/YINyang-Taiji/dsh-duo-review) | 0 | 2026-11-29 | 2026-11-29 | 双 Agent 复核闭环：DSH 写验收判据并核验证据，WorkBuddy 执行，台账在全部判据通过前拒绝签字。 |
| 222 | [yjx838835684-maker/dsh-Gwen-wechat](https://github.com/yjx838835684-maker/dsh-Gwen-wechat) | 0 | 2026-11-29 | 2026-11-29 | Gwen 定制的微信助手（DSH 插件）：只接微信，带提醒、主动推送、用量页脚与一键自重启动 |
| 223 | [yusunz/dsh-mcp-skills-controller](https://github.com/yusunz/dsh-mcp-skills-controller) | 0 | 2026-11-28 | 2026-11-29 | 一个dsh插件：以「全局持久化默认 + 会话级三态覆盖」统一管理 MCP 服务器与 skills 的注入可见性；零侵入，不改任何配置文件。 |
| 224 | [zhang-hao-me/dsh-qiniu-sync](https://github.com/zhang-hao-me/dsh-qiniu-sync) | 0 | 2026-11-29 | 2026-11-29 | Sync DeepSeek Harness sessions, skills and workspace files to Qiniu Kodo (S3) |
| 225 | [zhaoxiagongsi001/dsh-skill-trail](https://github.com/zhaoxiagongsi001/dsh-skill-trail) | 0 | 2026-11-29 | 2026-11-29 | 把「这一轮用了哪些技能」显示在对话里：每条回答末尾一行技能胶囊，跑的时候输入框右侧一颗极小实时提示。只读会话快照，零网络请求。 |
| 226 | [ZhongYiSS/dsh-poke](https://github.com/ZhongYiSS/dsh-poke) | 0 | 2026-11-29 | 2026-11-29 | 抽卡机：按权重定时把一句「话头」塞进 DeepSeek Harness 的会话。只喊醒，不发消息，不带人格。 |
| 227 | [zhongzheng005-ux/dsh-approval-human](https://github.com/zhongzheng005-ux/dsh-approval-human) | 0 | 2026-11-29 | 2026-11-29 | 把 DSH 的沙箱越权审批弹窗翻译成人话：先说清要什么权限、会发生什么、最坏能坏到什么程度，原始提示折叠在最后。 |
| 228 | [zuiaixiaobuding/dsh-xianyu-scroll](https://github.com/zuiaixiaobuding/dsh-xianyu-scroll) | 0 | 2026-11-29 | 2026-11-29 | DSH 插件：每天替你逛一圈闲鱼 —— 搜关键词、比价、自动收藏、写带链接的日报 |
| 229 | [zujin647/dsh-electronic-video](https://github.com/zujin647/dsh-electronic-video) | 0 | 2026-11-29 | 2026-11-29 | DeepSeek Harness 插件：把电子元器件做成带分镜动画、审核与 StepAudio 3 Music 背景音乐的科普视频。 |
| 230 | [zveryga5/dsh-compaction-slider](https://github.com/zveryga5/dsh-compaction-slider) | 0 | 2026-11-29 | 2026-11-29 | Auto-compaction threshold slider plugin for DeepSeek Harness (dsh): a Plugins-page control that sets the token level at which agent sessions are compacted automatically. |

## 从快照消失的已核准仓库 / Approved repositories missing from the snapshot

已核准但已不在当前快照中。同 owner 的纯改名已自动同步引用，此处多为删除/转私或同名换主——核实后从 [data/approved.json](../approved.json) 移除，或按上面的待复核节处理。

Approved but no longer present in the current snapshot. Same-owner renames were already synced automatically, so what remains is mostly deletion, privating, or a recycled slug — after checking, remove them from [data/approved.json](../approved.json) or handle them via the renames-pending-review section above.

- 18840024879/dsh-float
- BotHarness/DeepSeekBot
- BotHarness/dsh-skill
- chr003/dsh-subagent-model-picker
- Deliver0/dsh-labai-gateway
- duducat2026/astro-dsh
- femnn/dsh-plugin-remote-control
- Harm0ny-AI/DSH-Video2Agent
- having5548/dsh-downloader
- having5548/dsh-notify
- Heldea-xianmiao/dsp-deepseek-peak
- KouzakiUmi/dsh-antigravity-acp
- lijianbin2/dsh-subtitle-remover
- Mby159/dsh-desktop-browser
- msz-legend/dsh-mobile-bridge
- odynx/dsh-plugin-locale-tr
- oOMickey/dsh-mindwrite
- QiNuoTu/pixel-creative-taste-suite
- Starlit-Sky-code/dsh-experience-optimizer
- yachio-suki/dsh-plugin-free-web
- zero360-TYN/dsh-sage-mode
