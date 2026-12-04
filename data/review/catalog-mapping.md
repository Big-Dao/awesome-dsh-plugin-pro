# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-12-04。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **20**
- 待裁决总计 / total review: **20**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（20）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [THUjry/HarnessAMS](https://github.com/THUjry/HarnessAMS) | 7 | no install command extracted; no package.json | dsh plugin --profile web add --save-exact @linxin666/dsh-ssh@0.4.22 |
| [lsr911/diagram-kit](https://github.com/lsr911/diagram-kit) | 3 | no install command extracted; no package.json |  |
| [TAsteroid/DSH-Email-Automation](https://github.com/TAsteroid/DSH-Email-Automation) | 2 | no install command extracted; no package.json | dsh plugin --profile desktop add file:&lt;下载位置&gt;/dsh-mail-plugin-0.4.0.tgz |
| [Asxy040608/dsh-paper-shelf](https://github.com/Asxy040608/dsh-paper-shelf) | 1 | no install command extracted; no package.json |  |
| [dshfast/dshfast](https://github.com/dshfast/dshfast) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [GaryLi24/agent-teams-workbench](https://github.com/GaryLi24/agent-teams-workbench) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile desktop add ./gary-dsh-agent-teams-1.0.0.tgz |
| [GuTianshuo/qianghua-wenjian-xiezuo](https://github.com/GuTianshuo/qianghua-wenjian-xiezuo) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add file:… ），并从 base preset 复制出 ~/.dsh/.agent-presets/qianghua-wenjian-xiezuo/ 新 preset，在其 agent.cordis.yml 末尾追加插件行，不改动 shipped preset。随后在 DSH GUI 新开会话时选择「强化文件协作」preset 即生效。 |
| [hany-php/dsh-arabic-english-ui-switcher](https://github.com/hany-php/dsh-arabic-english-ui-switcher) | 1 | no install command extracted; no package.json |  |
| [HappytheAlf/dsh-task-progress](https://github.com/HappytheAlf/dsh-task-progress) | 1 | no install command extracted; no package.json |  |
| [HeIIoAgain/dsh-wechat-notify](https://github.com/HeIIoAgain/dsh-wechat-notify) | 1 | no install command extracted; no package.json |  |
| [hh719509125/deepseek_harness_plugin](https://github.com/hh719509125/deepseek_harness_plugin) | 1 | no install command extracted; no package.json |  |
| [HiBer2007/DSH-Document-Writer](https://github.com/HiBer2007/DSH-Document-Writer) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [hlwzm/memory-star](https://github.com/hlwzm/memory-star) | 1 | no install command extracted; no package.json |  |
| [Hoshino910/REMI](https://github.com/Hoshino910/REMI) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [hrhgit/deepseek-harness-plugin-manager](https://github.com/hrhgit/deepseek-harness-plugin-manager) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [hy-sde/dsh-graph](https://github.com/hy-sde/dsh-graph) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add @hy-sde-org/dsh-graph-host |
| [hy-sde/dsh-orchestration-policy](https://github.com/hy-sde/dsh-orchestration-policy) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin add is not an install path — |
| [hZsFN/dsh-qq-bot](https://github.com/hZsFN/dsh-qq-bot) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Jaffe2718/s1cap](https://github.com/Jaffe2718/s1cap) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Jensen-Yao/dsh-plus-plus](https://github.com/Jensen-Yao/dsh-plus-plus) | 1 | no install command extracted; no package.json |  |

