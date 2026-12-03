import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

export const inputFiles = {
  snapshot: 'data/repositories.json',
  curated: 'data/curated.json',
  approved: 'data/approved.json',
  packages: 'data/packages.json',
  featured: 'data/featured.json',
}

const root = new URL('../../', import.meta.url)
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex')

export async function marketInputStatus() {
  const read = (file) => readFile(new URL(file, root))
  const [reportRaw, indexRaw, releaseRaw] = await Promise.all([
    read('data/dsh-market-index.report.json'),
    read('data/dsh-market-index.json'),
    read('data/dsh-market-release.json'),
  ])
  const report = JSON.parse(reportRaw)
  const release = JSON.parse(releaseRaw)
  const hashes = {}
  let snapshotFetchedAt
  for (const [name, file] of Object.entries(inputFiles)) {
    const bytes = await read(file)
    hashes[file] = sha256(bytes)
    if (name === 'snapshot') snapshotFetchedAt = JSON.parse(bytes).fetched_at
  }
  const mismatchedInputs = Object.keys(hashes).filter(
    (file) => hashes[file] !== report.candidateSelection?.sourceSha256?.[file],
  )
  const releaseValid = release.format === 1 && Number.isSafeInteger(release.runId) && release.runId > 0 &&
    report.fetchFailures === 0 && report.indexSha256 === sha256(indexRaw) &&
    release.indexSha256 === report.indexSha256 && release.auditSha256 === sha256(reportRaw)
  return {
    matches: releaseValid && report.starSource === 'repository' && mismatchedInputs.length === 0,
    inputsDigest: sha256(JSON.stringify(hashes)),
    snapshotSha256: hashes[inputFiles.snapshot],
    snapshotFetchedAt,
    indexGeneratedAt: report.generatedAt,
    indexSha256: report.indexSha256,
    runId: release.runId,
    mismatchedInputs,
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const status = await marketInputStatus()
  const age = Date.now() - Date.parse(status.indexGeneratedAt)
  const recent = status.matches && age >= 0 && age < 2 * 60 * 60 * 1000
  console.log(JSON.stringify({ ...status, recent }))
}
