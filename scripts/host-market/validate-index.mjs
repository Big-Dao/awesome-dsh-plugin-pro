/** Validate the committed index, its report hash, and the published plugin cap. */
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseMarketIndex } from '@deepseek-ai/dsh-plugin-market-index'
import { SELF_EXCLUDED_REPOS } from '../market-pool.mjs'
import { assertPublishable, MAX_PLUGINS, PINNED_SELECTION_POLICY, SUBSCRIPTION_PICK } from './policy.mjs'
import { rankedRepository, repositorySlug } from './repository-policy.mjs'

const root = fileURLToPath(new URL('../..', import.meta.url))
const args = process.argv.slice(2)
const checkStars = args.includes('--check-stars')
const [indexArg, reportArg] = args.filter((arg) => arg !== '--check-stars')
const indexPath = resolve(indexArg ?? resolve(root, 'data/dsh-market-index.json'))
const reportPath = resolve(
  reportArg ?? indexPath.replace(/\.json$/, '.report.json'),
)

const indexText = await readFile(indexPath, 'utf8')
const index = parseMarketIndex(
  JSON.parse(indexText),
  'https://bruc3van.com/dsh-plugins/index.json',
)
const report = JSON.parse(await readFile(reportPath, 'utf8'))
const curated = JSON.parse(
  await readFile(resolve(root, 'data/curated.json'), 'utf8'),
)
const featured = JSON.parse(
  await readFile(resolve(root, 'data/featured.json'), 'utf8'),
)

function fail(message) {
  throw new Error(`${message}; published data must not be committed`)
}

const hasPinnedPick = report.selection?.policy === PINNED_SELECTION_POLICY
assertPublishable({
  index,
  indexBytes: Buffer.byteLength(indexText, 'utf8'),
  fetchFailures: report.fetchFailures,
  featuredRepositoryCount: report.summary.featuredRepositories,
  expectedFeaturedRepositoryCount: featured.expected_repository_count + Number(hasPinnedPick),
  selectionPolicy: report.selection?.policy,
})

if (index.plugins.length > MAX_PLUGINS)
  fail(`index contains ${index.plugins.length} plugins, sanity ceiling is ${MAX_PLUGINS}`)
if (report.included !== index.plugins.length)
  fail(`report included=${report.included}, index plugins=${index.plugins.length}`)
if (report.indexSha256 !== createHash('sha256').update(indexText).digest('hex'))
  fail('report indexSha256 does not match the index bytes')
let snapshotStars
if (checkStars) {
  const raw = await readFile(resolve(root, 'data/repositories.json'))
  if (report.starSource !== 'repository' ||
      report.candidateSelection?.sourceSha256?.['data/repositories.json'] !== createHash('sha256').update(raw).digest('hex'))
    fail('report did not use this repository snapshot for Star attribution')
  snapshotStars = new Map(JSON.parse(raw).repositories.map((repo) => [repo.full_name.toLowerCase(), repo.stargazers_count]))
}
if (report.selection) {
  if (report.selection.included !== index.plugins.length)
    fail(
      `report selection included=${report.selection.included}, index plugins=${index.plugins.length}`,
    )
  if (report.selection.eligiblePlugins < index.plugins.length)
    fail('report selection eligible count is smaller than the published index')
  if (
    report.selection.droppedByLimit !==
    report.selection.eligiblePlugins - index.plugins.length
  )
    fail('report selection droppedByLimit is inconsistent')
}
const blockedRepositories = new Set([
  ...Object.keys(curated.excluded_repos || {}),
  ...Object.keys(curated.market_exclusions || {}),
  ...SELF_EXCLUDED_REPOS,
].map((name) => name.toLowerCase()))
const featuredRepositories = new Set(
  (featured.entries ?? [])
    .map((entry) => String(entry?.full_name ?? '').toLowerCase())
    .filter(Boolean),
)
if (hasPinnedPick) featuredRepositories.add(SUBSCRIPTION_PICK.full_name)

let previousStars = Infinity
const names = new Set()
for (const [position, plugin] of index.plugins.entries()) {
  if (names.has(plugin.name))
    fail(`duplicate plugin name in index: ${plugin.name}`)
  names.add(plugin.name)
  const stars = plugin.metadata?.sortKeys?.stars ?? -1
  if (snapshotStars) {
    const displayed = repositorySlug(plugin.repository?.url)
    const ranked = repositorySlug(rankedRepository(plugin)?.url)
    if (displayed !== ranked || stars !== (snapshotStars.get(ranked) ?? -1))
      fail(`Star attribution for ${plugin.name} does not match its published repository`)
  }
  if (!hasPinnedPick || position > 0) {
    if (stars > previousStars)
      fail(`index is not sorted by stars: ${plugin.name}`)
    previousStars = stars
  }
  for (const reference of [
    plugin.repository?.url,
    ...plugin.versions.map((version) =>
      version.source?.type === 'git' ? version.source.url : null,
    ),
  ]) {
    const slug = repositorySlug(reference)
    // Editor's-pick repositories are exempt from the package-level blacklist
    // (same rule as generate.mjs): board/leaderboard exclusions police star
    // provenance, not market fitness.
    if (slug && blockedRepositories.has(slug) && !featuredRepositories.has(slug))
      fail(`index contains blacklisted repository ${slug} via ${plugin.name}`)
  }
}

console.log(
  `Index policy OK: ${index.plugins.length} plugins within the gateway byte budget (${Buffer.byteLength(indexText, 'utf8')} bytes), ` +
    `report hash matches, Star ordering and package sources pass validation` +
    (report.selection
      ? `, ${report.selection.droppedByLimit} verified plugins beyond the cap`
      : ''),
)
