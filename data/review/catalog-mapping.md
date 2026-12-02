# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-02。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **41**
- 待裁决总计 / total review: **41**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（41）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [PerryLink/dsh-plugin-ci](https://github.com/PerryLink/dsh-plugin-ci) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [Alone-Ray/dsh-plugins](https://github.com/Alone-Ray/dsh-plugins) | 1 | command is not a concrete paste-safe \`dsh plugin\` invocation; no package.json | dsh plugin --profile &lt;profile&gt; add "github:Alone-Ray/dsh-plugins#path:plugins/session-cost" |
| [AndyZHENG0715/dsh-recovery](https://github.com/AndyZHENG0715/dsh-recovery) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add link:/abs/path/dsh-recovery/packages/dsh-recovery-watchdog |
| [ankepoipoi/agent-model-scout](https://github.com/ankepoipoi/agent-model-scout) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Anseya/flow-tower-context](https://github.com/Anseya/flow-tower-context) | 1 | no install command extracted; no package.json |  |
| [ARKsealin/stylome](https://github.com/ARKsealin/stylome) | 1 | no install command extracted; no package.json |  |
| [ASDLYF/Bilibili-Quark-Transform](https://github.com/ASDLYF/Bilibili-Quark-Transform) | 1 | no install command extracted; no package.json |  |
| [asuramaya/osiris](https://github.com/asuramaya/osiris) | 1 | no install command extracted; no package.json |  |
| [awa21212/decay-rag](https://github.com/awa21212/decay-rag) | 1 | no install command extracted; no package.json |  |
| [baimengyan242-dot/BAI](https://github.com/baimengyan242-dot/BAI) | 1 | no install command extracted; no package.json |  |
| [bayhnf/dsh-remote-client](https://github.com/bayhnf/dsh-remote-client) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile server add , and Set up server installs it for you. \| |
| [bigricedumpling/typocket](https://github.com/bigricedumpling/typocket) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [BobAnderssoon/dafeiyu-desktop-pet](https://github.com/BobAnderssoon/dafeiyu-desktop-pet) | 1 | no install command extracted; no package.json |  |
| [bryanchen463/dsh-desktop-pet](https://github.com/bryanchen463/dsh-desktop-pet) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Cantarella-Fisalia/dsh-langgraph-canvas](https://github.com/Cantarella-Fisalia/dsh-langgraph-canvas) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile desktop add "link:$pluginPath" |
| [ccl4-56-23-5/DSH-Plugins](https://github.com/ccl4-56-23-5/DSH-Plugins) | 1 | no install command extracted; no package.json |  |
| [changli7047/DeepSeek-Harness-Plugins](https://github.com/changli7047/DeepSeek-Harness-Plugins) | 1 | no install command extracted; no package.json |  |
| [chenyinrusi/dsh-repo-health](https://github.com/chenyinrusi/dsh-repo-health) | 1 | no install command extracted; no package.json |  |
| [chiyan11/dsh-ptforge](https://github.com/chiyan11/dsh-ptforge) | 1 | no install command extracted; no package.json |  |
| [cjz-wr/agent-engineering-workflow](https://github.com/cjz-wr/agent-engineering-workflow) | 1 | no install command extracted; no package.json |  |
| [cksbsqw/dsh-browser-plugins](https://github.com/cksbsqw/dsh-browser-plugins) | 1 | no install command extracted; no package.json |  |
| [cuteG41cute/dsh-api](https://github.com/cuteG41cute/dsh-api) | 1 | no install command extracted; no package.json |  |
| [cuteG41cute/dsh-memory-db](https://github.com/cuteG41cute/dsh-memory-db) | 1 | no install command extracted; no package.json |  |
| [cuteG41cute/dsh-mobile](https://github.com/cuteG41cute/dsh-mobile) | 1 | no install command extracted; no package.json |  |
| [cuteG41cute/dsh-time-stamp](https://github.com/cuteG41cute/dsh-time-stamp) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [CZ-ZL/duo](https://github.com/CZ-ZL/duo) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [d0nj/dsh-plugins](https://github.com/d0nj/dsh-plugins) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [darker2016/dsh-feedetail](https://github.com/darker2016/dsh-feedetail) | 1 | no install command extracted; no package.json |  |
| [David7583/baigong_research_atlas](https://github.com/David7583/baigong_research_atlas) | 1 | no install command extracted; no package.json |  |
| [dff652/deepseek-harness-community-plugins](https://github.com/dff652/deepseek-harness-community-plugins) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add -w ./dff652-dsh-ai-asset-hub-0.1.3.tgz |
| [dippingOrange/dsh-conductor](https://github.com/dippingOrange/dsh-conductor) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [dongsheng123132/dsh-workspace-plugins](https://github.com/dongsheng123132/dsh-workspace-plugins) | 1 | no install command extracted; no package.json | dsh plugin --profile desktop add dsh-move-up |
| [dpwgc/dsh-coding-workflow](https://github.com/dpwgc/dsh-coding-workflow) | 1 | no install command extracted; no package.json |  |
| [dragonLongZ/log-mcp-starter](https://github.com/dragonLongZ/log-mcp-starter) | 1 | npm @zxlll/dsh-log-context declares no repository (authorship unproven); no package.json | dsh plugin --profile web add @zxlll/dsh-log-context |
| [drscrewdriver/dsh-session-search](https://github.com/drscrewdriver/dsh-session-search) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [dsboylw/LazyNoobsCockloft](https://github.com/dsboylw/LazyNoobsCockloft) | 1 | no install command extracted; no package.json |  |
| [duxingxiake3/dsh-memory](https://github.com/duxingxiake3/dsh-memory) | 1 | no install command extracted; no package.json | dsh plugin --profile default add ./dsh-memory |
| [DyingWallet/dsh-pet-configurable-llm](https://github.com/DyingWallet/dsh-pet-configurable-llm) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Dynesshely/dsh-plugin-notify](https://github.com/Dynesshely/dsh-plugin-notify) | 1 | no install command extracted; no package.json |  |
| [eleysia111/agy-video-reader](https://github.com/eleysia111/agy-video-reader) | 1 | no install command extracted; no package.json |  |
| [Elinpf/dsh-plugin-forge](https://github.com/Elinpf/dsh-plugin-forge) | 1 | no install command extracted; no package.json |  |

