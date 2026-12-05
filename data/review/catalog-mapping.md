# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-05。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **27**
- 待裁决总计 / total review: **27**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（27）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [499596849-jpg/arcdream-hub](https://github.com/499596849-jpg/arcdream-hub) | 15 | no install command extracted; package.json declares no dsh bundle |  |
| [astrakhantseva/skills](https://github.com/astrakhantseva/skills) | 2 | no install command extracted; no package.json |  |
| [jmctsh/dsh-ui-desktop-pet](https://github.com/jmctsh/dsh-ui-desktop-pet) | 1 | no install command extracted; no package.json |  |
| [jonah791/dsh-agent-evolve](https://github.com/jonah791/dsh-agent-evolve) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-llm-retry](https://github.com/jonah791/dsh-agent-llm-retry) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-skill-forge](https://github.com/jonah791/dsh-agent-skill-forge) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-telegram](https://github.com/jonah791/dsh-agent-telegram) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-agent-webops](https://github.com/jonah791/dsh-agent-webops) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-anima-tags](https://github.com/jonah791/dsh-anima-tags) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-clyan](https://github.com/jonah791/dsh-clyan) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-comfyui](https://github.com/jonah791/dsh-comfyui) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-freelance-radar](https://github.com/jonah791/dsh-freelance-radar) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-life-core](https://github.com/jonah791/dsh-life-core) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-prompt-defense](https://github.com/jonah791/dsh-prompt-defense) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add link:&lt;工作区&gt;/self-plugins/dsh-prompt-defense |
| [jonah791/dsh-red-team](https://github.com/jonah791/dsh-red-team) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-session-eject](https://github.com/jonah791/dsh-session-eject) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [jonah791/dsh-tool-wsl](https://github.com/jonah791/dsh-tool-wsl) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [joshua05100413-cmd/dsh-AcidCore-plugins](https://github.com/joshua05100413-cmd/dsh-AcidCore-plugins) | 1 | no install command extracted; no package.json |  |
| [JUST-MX/claude-dsh-bridge](https://github.com/JUST-MX/claude-dsh-bridge) | 1 | no install command extracted; no package.json |  |
| [Kcx520/dsh-plugins](https://github.com/Kcx520/dsh-plugins) | 1 | no install command extracted; no package.json |  |
| [kinglhy2006/dsh-crt-theme](https://github.com/kinglhy2006/dsh-crt-theme) | 1 | README unreachable on main |  |
| [kolezka/claude-performance-analyzer](https://github.com/kolezka/claude-performance-analyzer) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin add file:/absolute/path/to/claude-performance-analyzer/dsh . To see what it registers without touching a profile, run bun x claude-plugin-dsh@0.2.0 inspect /absolute/path/to/claude-performa |
| [kolezka/self-improvement-loop](https://github.com/kolezka/self-improvement-loop) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [l-da-da/credit-board](https://github.com/l-da-da/credit-board) | 1 | no install command extracted; no package.json | dsh plugin --profile web add "$env:LOCALAPPDATA\\credit-board\\plugin" |
| [LeeX852/dsh-plugins](https://github.com/LeeX852/dsh-plugins) | 1 | no install command extracted; no package.json |  |
| [linxsy-code/dsh-plugin-window-input](https://github.com/linxsy-code/dsh-plugin-window-input) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [littlemosquito123/reportgem-global-research](https://github.com/littlemosquito123/reportgem-global-research) | 1 | unsupported source url:git+https://github.com/littlemosquito123/reportgem-global-research.git#path:/dsh-plugin; no package.json | dsh plugin --profile web add "git+https://github.com/littlemosquito123/reportgem-global-research.git#path:/dsh-plugin" |

