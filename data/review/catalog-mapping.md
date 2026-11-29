# 市场目录安装映射 / Catalog install mappings

由 `node scripts/catalog-mappings.mjs --min-stars 0 --write-report` 生成于 2026-11-29。

范围：市场目录中尚无安装映射、快照前 90 天内有 push、且满足本轮 `--min-stars` 优先级的仓库（`data/catalog-mapping-skips.json` 已裁决过的除外；星级不再作为资格门槛）。自动补充只接受「命令逐字来自 README」或「manifest 证明是本仓库插件」的条目：npm 包的 registry `repository` 必须指向本仓库；README 没有可复制命令时，以根 `package.json` / `cordis.patch.yml` 的 dsh 声明作为证据（npm 包存在则用包名，否则用仓库地址）。其余进入下方待裁决清单，供每日 AI 审核补齐；未裁决条目会逐日结转，不会因为下一批扫描而丢失。

- 本次扫描 / scanned: **0**
- 自动补充 / auto-applied: **0**（manifest 证据 0）
- 本轮新增待裁决 / new review: **0**
- 结转待裁决 / carried forward: **35**
- 待裁决总计 / total review: **35**

## 自动补充 / Auto-applied（0）

| 仓库 / Repo | ★ | 安装目标 / Targets | 证据 / Evidence |
| --- | ---: | --- | --- |
| — | — | — | — |

## 待裁决 / Needs review（35）

| 仓库 / Repo | ★ | 原因 / Why not automatic | README 提示 / Hint |
| --- | ---: | --- | --- |
| [pipilu123566/deepseek-harness-plugin](https://github.com/pipilu123566/deepseek-harness-plugin) | 2 | no install command extracted; no package.json |  |
| [prophetcrab/dsh-qqbot](https://github.com/prophetcrab/dsh-qqbot) | 2 | no install command extracted; no package.json |  |
| [qiaozheng9/dsh-delete-session](https://github.com/qiaozheng9/dsh-delete-session) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [quan2005/dsh-plugin-jinji](https://github.com/quan2005/dsh-plugin-jinji) | 2 | no install command extracted; no package.json |  |
| [reincarnationhurry-cell/dsh-fishmate](https://github.com/reincarnationhurry-cell/dsh-fishmate) | 2 | no install command extracted; no package.json |  |
| [shaobrad639-cpu/jiwei](https://github.com/shaobrad639-cpu/jiwei) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [shayexiangpaimeng/dsh-memory](https://github.com/shayexiangpaimeng/dsh-memory) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [shellexy/dsh-webviewgtk](https://github.com/shellexy/dsh-webviewgtk) | 2 | no install command extracted; no package.json |  |
| [tiantangcao1980-web/kjds](https://github.com/tiantangcao1980-web/kjds) | 2 | no install command extracted; no package.json |  |
| [TrueHOOHA/dsh-plugin-dev-skill](https://github.com/TrueHOOHA/dsh-plugin-dev-skill) | 2 | no install command extracted; no package.json | dsh plugin add 安装 \| |
| [UnKnownFish125/dsh-deepmemory](https://github.com/UnKnownFish125/dsh-deepmemory) | 2 | no install command extracted; no package.json |  |
| [walksls/not-smarter-just-faster](https://github.com/walksls/not-smarter-just-faster) | 2 | no install command extracted; no package.json |  |
| [WeiyuZheng-CN/dsh-ecom-price](https://github.com/WeiyuZheng-CN/dsh-ecom-price) | 2 | no install command extracted; no package.json | dsh plugin --profile desktop add "file:$PWD/plugin" |
| [Wenaixi/dsh-plugin-dev](https://github.com/Wenaixi/dsh-plugin-dev) | 2 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile &lt;profile&gt; add ./path/to/my-plugin |
| [wg5759/dsh-pager](https://github.com/wg5759/dsh-pager) | 2 | no install command extracted; no package.json |  |
| [whyihaveyou/dsh-plugin-tutorial](https://github.com/whyihaveyou/dsh-plugin-tutorial) | 2 | no install command extracted; no package.json | dsh plugin add , --dump-config , headless . / |
| [WoFeng3094172/dsh-HCEM](https://github.com/WoFeng3094172/dsh-HCEM) | 2 | no install command extracted; no package.json |  |
| [xisnn/harness2-dsh](https://github.com/xisnn/harness2-dsh) | 2 | no install command extracted; no package.json | dsh plugin --profile &lt;p&gt; add &lt;bundle&gt; |
| [yuyang2230/dsh-zcode-coding-plan](https://github.com/yuyang2230/dsh-zcode-coding-plan) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [Zhaokaka21/daily-sanxing](https://github.com/Zhaokaka21/daily-sanxing) | 2 | no install command extracted; no package.json |  |
| [zhenghaoyang24/obsidian-plugin-deepshian](https://github.com/zhenghaoyang24/obsidian-plugin-deepshian) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [zhouCode/dsh-squad](https://github.com/zhouCode/dsh-squad) | 2 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add ./artifacts/dsh-squad-plugin-0.9.2.tgz --offline |
| [zuomeizuoyang/legado-reader](https://github.com/zuomeizuoyang/legado-reader) | 2 | no install command extracted; package.json declares no dsh bundle |  |
| [zzy2210/y1n-agent-flow](https://github.com/zzy2210/y1n-agent-flow) | 2 | no install command extracted; no package.json |  |
| [0231071/dsh-mobile-remote](https://github.com/0231071/dsh-mobile-remote) | 1 | no install command extracted; no package.json |  |
| [17861102832/fleet-os](https://github.com/17861102832/fleet-os) | 1 | no install command extracted; no package.json |  |
| [1nTooDeep/dsh-mcp-project](https://github.com/1nTooDeep/dsh-mcp-project) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [2522669008-zcy/dsh-time-prefix](https://github.com/2522669008-zcy/dsh-time-prefix) | 1 | no install command extracted; no package.json |  |
| [33moren33/dsh-slice-bench](https://github.com/33moren33/dsh-slice-bench) | 1 | no install command extracted; no package.json |  |
| [86cloudyun-afk/dsh-gungnir](https://github.com/86cloudyun-afk/dsh-gungnir) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [a839124348/dsh-gewu](https://github.com/a839124348/dsh-gewu) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [acleverfreebird/dsh-ppt-animation](https://github.com/acleverfreebird/dsh-ppt-animation) | 1 | no install command extracted; package.json declares no dsh bundle |  |
| [Adachi-Hougetsu/dsh-api-tools](https://github.com/Adachi-Hougetsu/dsh-api-tools) | 1 | no install command extracted; package.json declares no dsh bundle | dsh plugin --profile web add ./dsh-api-meter |
| [admiremaozhuxi/dsh-bili-learn](https://github.com/admiremaozhuxi/dsh-bili-learn) | 1 | no install command extracted; no package.json |  |
| [Aenotr/local-imagegen-skill](https://github.com/Aenotr/local-imagegen-skill) | 1 | no install command extracted; no package.json |  |

