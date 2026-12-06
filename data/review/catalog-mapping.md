# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-06。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **29**
- 待裁决总计 / total review: **29**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（29）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [d3m3nk0/dsh-pet-ru](https://github.com/d3m3nk0/dsh-pet-ru) | 1 | no install command extracted; no package.json |  |
| [liyangyu001-hue/dsh-work](https://github.com/liyangyu001-hue/dsh-work) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [lnuxe/dsh-plugins](https://github.com/lnuxe/dsh-plugins) | 1 | no install command extracted; no package.json |  |
| [lo2589/knowledge_database](https://github.com/lo2589/knowledge_database) | 1 | no install command extracted; no package.json |  |
| [Loner1024/deepseek-harness-sdk-rs](https://github.com/Loner1024/deepseek-harness-sdk-rs) | 1 | no install command extracted; no package.json |  |
| [Luislariosss/PLUGIN-DSH-WORKER](https://github.com/Luislariosss/PLUGIN-DSH-WORKER) | 1 | no install command extracted; no package.json |  |
| [lwx071001/dsh-account-meter](https://github.com/lwx071001/dsh-account-meter) | 1 | no install command extracted; no package.json |  |
| [lwx071001/dsh-mobile-console](https://github.com/lwx071001/dsh-mobile-console) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [m-f-vip/ugi-font](https://github.com/m-f-vip/ugi-font) | 1 | no install command extracted; no package.json |  |
| [MajidAsghariTabrizi/credence](https://github.com/MajidAsghariTabrizi/credence) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [MakerFlyFly/DSH-better-activity](https://github.com/MakerFlyFly/DSH-better-activity) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add /path/to/dsh-better-activity-0.2.0.tgz |
| [maskshell/solidforge-dsh](https://github.com/maskshell/solidforge-dsh) | 1 | no install command extracted; no package.json |  |
| [matrix1001/dsh-application-harness](https://github.com/matrix1001/dsh-application-harness) | 1 | unsupported source url:https://github.com/matrix1001/dsh-application-harness/releases/download/v0.1.3/matrix1001-dsh-application-harness-0.1.3.tgz; package.json declares no dsh bundle | dsh plugin --profile application-harness add https://github.com/matrix1001/dsh-application-harness/releases/download/v0.1.3/matrix1001-dsh-application-harness-0.1.3.tgz |
| [mbj733/dsh-subagent-mcp](https://github.com/mbj733/dsh-subagent-mcp) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Meqjn-Ousapva/pyforai-dsh-plugin](https://github.com/Meqjn-Ousapva/pyforai-dsh-plugin) | 1 | no install command extracted; no package.json | dsh plugin --profile web add /absolute/path/to/&lt;repo&gt;/dsh-plugin ， |
| [mikuniemo/dsh-skill-router](https://github.com/mikuniemo/dsh-skill-router) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Miles22ui/dsh-prompt-hone](https://github.com/Miles22ui/dsh-prompt-hone) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [mingger77/project-learning-helper](https://github.com/mingger77/project-learning-helper) | 1 | no install command extracted; no package.json |  |
| [Mizumic/driftmon](https://github.com/Mizumic/driftmon) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [MmMmaru/dsh-vscode-sidebar](https://github.com/MmMmaru/dsh-vscode-sidebar) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Momojie-S/deepseek-harness-101](https://github.com/Momojie-S/deepseek-harness-101) | 1 | no install command extracted; no package.json | dsh plugin --profile web add &lt;目录&gt; ）。 |
| [Mooling0602/awesome-mooling-dsh-plugins](https://github.com/Mooling0602/awesome-mooling-dsh-plugins) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Myng-i/dsh-trae-agent-team](https://github.com/Myng-i/dsh-trae-agent-team) | 1 | no install command extracted; no package.json |  |
| [nanbujiwanfeng/deepseek-harness-translation](https://github.com/nanbujiwanfeng/deepseek-harness-translation) | 1 | no install command extracted; no package.json |  |
| [niushuanan/dsh-whale-girl](https://github.com/niushuanan/dsh-whale-girl) | 1 | no install command extracted; no package.json |  |
| [NokorinNishikino/kidai-plugin-remote](https://github.com/NokorinNishikino/kidai-plugin-remote) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Ol1iv3r/ps5-recorder](https://github.com/Ol1iv3r/ps5-recorder) | 1 | no install command extracted; no package.json |  |
| [ORIOW/xparse-bridge](https://github.com/ORIOW/xparse-bridge) | 1 | no install command extracted; no package.json |  |
| [phoenixlucky/chrome-mcp-bridge-2026-skill](https://github.com/phoenixlucky/chrome-mcp-bridge-2026-skill) | 1 | no install command extracted; package.json declares no dsh bundle |  |

