# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-03。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **17**
- 待裁决总计 / total review: **17**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（17）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [RegeneratusLabs/minicpm-cook](https://github.com/RegeneratusLabs/minicpm-cook) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [robeson1010/dsh-wow-bridge](https://github.com/robeson1010/dsh-wow-bridge) | 2 | no install command extracted; no package.json |  |
| [SuperMate-Ai/SuperMate-Harness-System](https://github.com/SuperMate-Ai/SuperMate-Harness-System) | 2 | no install command extracted; no package.json |  |
| [Elegy17/dsh-root-bridge](https://github.com/Elegy17/dsh-root-bridge) | 1 | no install command extracted; no package.json | dsh plugin --profile web add ~/.dsh/dsh-go/plugins/local-root-bridge 。 |
| [Eric-GoodBoy-Tech/dsh-agsh-context](https://github.com/Eric-GoodBoy-Tech/dsh-agsh-context) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin add &lt;目录&gt; 是 link: 语义(profile 里的 dsh-agsh-context 是指向 checkout 的符号链接),ESM 加载器按链接真实路径解析,所以裸名 import 时依赖从 checkout 的 node_modules 命中 |
| [Excapesx/dsh-plugins](https://github.com/Excapesx/dsh-plugins) | 1 | no install command extracted; no package.json |  |
| [EXhypr-hub/dsh-know](https://github.com/EXhypr-hub/dsh-know) | 1 | no install command extracted; no package.json |  |
| [Fanlr1/dsh-plugins](https://github.com/Fanlr1/dsh-plugins) | 1 | no install command extracted; package.json declares no dsh bundle | pnpm dsh plugin --profile desktop add dsh-plugin-&lt;插件&gt; |
| [fanyingnie2163663/dsh-whalebuddy](https://github.com/fanyingnie2163663/dsh-whalebuddy) | 1 | no install command extracted; no package.json |  |
| [fanyingnie2163663/weave-observatory](https://github.com/fanyingnie2163663/weave-observatory) | 1 | npm dsh-client-ui-weave declares no repository (authorship unproven); no package.json | dsh plugin add dsh-client-ui-weave |
| [fatihtoprakk/scaefy-video-production](https://github.com/fatihtoprakk/scaefy-video-production) | 1 | no install command extracted; no package.json |  |
| [FaTionWu/dsh-fish-soul-patches](https://github.com/FaTionWu/dsh-fish-soul-patches) | 1 | no install command extracted; no package.json |  |
| [fengshaoA/dsh-skills-fengshaoA](https://github.com/fengshaoA/dsh-skills-fengshaoA) | 1 | no install command extracted; no package.json |  |
| [flumpfox/dsh-knowledge-base](https://github.com/flumpfox/dsh-knowledge-base) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Fridheim1/Awesome-DSH-Plugins](https://github.com/Fridheim1/Awesome-DSH-Plugins) | 1 | no install command extracted; no package.json |  |
| [FYZB2020/dsh-autodidact](https://github.com/FYZB2020/dsh-autodidact) | 1 | no install command extracted; no package.json | dsh plugin --profile &lt;你的 profile&gt; add $p |
| [gjy1992/dsh-diagram](https://github.com/gjy1992/dsh-diagram) | 1 | no install command extracted; package.json declares no dsh bundle |  |

