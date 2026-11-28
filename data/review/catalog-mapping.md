# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-11-28。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **24**
- 待裁决总计 / total review: **24**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（24）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [GitRuozhi/dsh-mini-win](https://github.com/GitRuozhi/dsh-mini-win) | 2 | no install command extracted; no package.json |  |
| [Gorilla-Kevv/scnu-thesis-formatter](https://github.com/Gorilla-Kevv/scnu-thesis-formatter) | 2 | no install command extracted; no package.json |  |
| [hackmagic/AI-To-Sheet-Music](https://github.com/hackmagic/AI-To-Sheet-Music) | 2 | no install command extracted; no package.json |  |
| [hejielijob-commits/SemaRail](https://github.com/hejielijob-commits/SemaRail) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [hnlg-coder/dsh-sisyphus-presets](https://github.com/hnlg-coder/dsh-sisyphus-presets) | 2 | no install command extracted; no package.json |  |
| [HUANGjiale123-bit/dsh-desktop-control](https://github.com/HUANGjiale123-bit/dsh-desktop-control) | 2 | no install command extracted; no package.json | dsh plugin --profile &lt;你的profile&gt; add "D:\\下载\\dsh-desktop-control-1.0.2.tgz" |
| [huguangyu666/open-source-first-skill](https://github.com/huguangyu666/open-source-first-skill) | 2 | no install command extracted; no package.json |  |
| [ig50-service/ig50-skill](https://github.com/ig50-service/ig50-skill) | 2 | no install command extracted; no package.json |  |
| [jeffxuan/dsh-godot-game-studio](https://github.com/jeffxuan/dsh-godot-game-studio) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-compact-provider](https://github.com/jonah791/dsh-compact-provider) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-video-studio](https://github.com/jonah791/dsh-video-studio) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [juanweimao/dsh-long-session](https://github.com/juanweimao/dsh-long-session) | 2 | no install command extracted; no package.json |  |
| [karurukaruru/agent-software-map](https://github.com/karurukaruru/agent-software-map) | 2 | no install command extracted; no package.json |  |
| [keerzzz/dsh-wechat-ro](https://github.com/keerzzz/dsh-wechat-ro) | 2 | no install command extracted; no package.json |  |
| [LCYLYM/dsh-plugin-compat-guardian](https://github.com/LCYLYM/dsh-plugin-compat-guardian) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [LiuCrane/dsh-model-router](https://github.com/LiuCrane/dsh-model-router) | 2 | no install command extracted; no package.json |  |
| [liyixuan201211/dsh-audio-read](https://github.com/liyixuan201211/dsh-audio-read) | 2 | no install command extracted; no package.json |  |
| [lovedheart/dsh-plugin-telegram](https://github.com/lovedheart/dsh-plugin-telegram) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [mbj733/dsh-hermes-memory](https://github.com/mbj733/dsh-hermes-memory) | 2 | no install command extracted; no package.json |  |
| [Mchsd/dsh-qqbot-yuro](https://github.com/Mchsd/dsh-qqbot-yuro) | 2 | no install command extracted; package.json declares no dsh bundle | npx -p @deepseek-ai/dsh dsh plugin --profile qqbot add github:&lt;your&gt;/dsh-qqbot-yuro |
| [Moming114514/Sanye-dsh](https://github.com/Moming114514/Sanye-dsh) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [mycyg/memory-palace](https://github.com/mycyg/memory-palace) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [nataliwhite20534-droid/dsh-xhs-collector](https://github.com/nataliwhite20534-droid/dsh-xhs-collector) | 2 | no install command extracted; no package.json |  |
| [nmbzth/dsh_update_check](https://github.com/nmbzth/dsh_update_check) | 2 | no install command extracted; no package.json |  |

