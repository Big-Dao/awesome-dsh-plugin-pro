#!/usr/bin/env node

// External publication freshness probe. CI can prove that a workflow ran; this
// script checks what users and downstream consumers actually receive from npm,
// the CDN mirrors, the website proxy, and the official market-index aliases.
// Default mode is a report: mirror propagation lag is visible but not fatal.
// Pass --strict when the probe is used as a post-publish gate.

import { createHash } from 'node:crypto';

const strict = process.argv.includes('--strict');
const timeoutMs = Number(process.env.FRESHNESS_TIMEOUT_MS ?? 30000);
// jsDelivr may serve a resolved @latest file from a shared edge cache for up
// to 12 hours (s-maxage=43200). A mismatch younger than that is propagation
// lag to report, not yet an external-freshness incident.
const propagationGraceMinutes = Number(process.env.FRESHNESS_PROPAGATION_GRACE_MINUTES ?? 720);
const feedPackage = 'awesome-dsh-plugin-feed';
const catalogPath = 'data/market-catalog-v4.json';
const feedUrls = {
  jsdelivr: `https://cdn.jsdelivr.net/npm/${feedPackage}@latest/${catalogPath}`,
  unpkg: `https://unpkg.com/${feedPackage}@latest/${catalogPath}`,
  websiteProxy: 'https://dsh-market-pro.com/api/catalog-v4.json',
};
const indexUrls = {
  market: 'https://dsh-market-pro.com/index.json',
  bruc3vanDshPlugins: 'https://bruc3van.com/dsh-plugins/index.json',
  bruc3vanMarket: 'https://bruc3van.com/markets/dsh/index.json',
};

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');
const ageMinutes = (iso) => {
  const time = Date.parse(iso ?? '');
  return Number.isFinite(time) ? Math.round((Date.now() - time) / 60000) : null;
};

async function fetchBuffer(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: { 'User-Agent': 'awesome-dsh-plugin-pro external-freshness-check' },
  });
  const body = Buffer.from(await response.arrayBuffer());
  return { response, body };
}

async function probeJson(url) {
  try {
    const { response, body } = await fetchBuffer(url);
    const result = {
      ok: response.ok,
      status: response.status,
      bytes: body.length,
      sha256: sha256(body),
      etag: response.headers.get('etag'),
      url,
    };
    if (!response.ok) {
      result.error = body.subarray(0, 160).toString('utf8');
      return result;
    }
    try {
      result.json = JSON.parse(body.toString('utf8'));
    } catch (error) {
      result.ok = false;
      result.error = `invalid JSON: ${error.message}`;
    }
    return result;
  } catch (error) {
    return { ok: false, error: error.message, url };
  }
}

function catalogSummary(probe) {
  const catalog = probe.json ?? {};
  return {
    feedVersion: catalog.feed_version ?? null,
    publishedAt: catalog.published_at ?? null,
    publishedAgeMinutes: ageMinutes(catalog.published_at),
    sourceFetchedAt: catalog.source_fetched_at ?? null,
      repositories: catalog.repository_count ?? catalog.entries?.length ?? null,
      entries: catalog.entries?.length ?? null,
      subscriptionPlugins: catalog.subscription?.plugins?.length ?? null,
      subscriptionSha256: catalog.subscription_sha256 ?? null,
      featured: catalog.featured?.entries?.length ?? null,
  };
}

function packageSummary(probe) {
  const packument = probe.json ?? {};
  const version = packument['dist-tags']?.latest ?? null;
  return {
    latest: version,
    publishedAt: version ? (packument.time?.[version] ?? null) : null,
    publishedAgeMinutes: version ? ageMinutes(packument.time?.[version]) : null,
    modifiedAt: packument.time?.modified ?? null,
  };
}

function indexSummary(probe) {
  const index = probe.json ?? {};
  return {
    format: index.format ?? null,
    plugins: index.plugins?.length ?? null,
    sha256: probe.sha256 ?? null,
    updatedAt: index.metadata?.updated_at ?? index.metadata?.generated_at ?? null,
  };
}

const [npm, npmmirror] = await Promise.all([
  probeJson(`https://registry.npmjs.org/${feedPackage}`),
  probeJson(`https://registry.npmmirror.com/${feedPackage}`),
]);
const feedEntries = await Promise.all(
  Object.entries(feedUrls).map(async ([name, url]) => [name, await probeJson(url)]),
);
const indexEntries = await Promise.all(
  Object.entries(indexUrls).map(async ([name, url]) => [name, await probeJson(url)]),
);

const report = {
  checked_at: new Date().toISOString(),
  strict,
  registries: {
    npm: { ...packageSummary(npm), ok: npm.ok, status: npm.status, error: npm.error },
    npmmirror: { ...packageSummary(npmmirror), ok: npmmirror.ok, status: npmmirror.status, error: npmmirror.error },
  },
  catalogs: Object.fromEntries(feedEntries.map(([name, probe]) => [name, {
    ok: probe.ok,
    status: probe.status,
    bytes: probe.bytes,
    error: probe.error,
    ...catalogSummary(probe),
  }])),
  indexes: Object.fromEntries(indexEntries.map(([name, probe]) => [name, {
    ok: probe.ok,
    status: probe.status,
    bytes: probe.bytes,
    etag: probe.etag,
    error: probe.error,
    ...indexSummary(probe),
  }])),
};

const failures = [];
const mismatches = [];
const propagationPending = [];
const recordMirrorMismatch = (message, publishedAgeMinutes) => {
  if (publishedAgeMinutes !== null && publishedAgeMinutes < propagationGraceMinutes) propagationPending.push(message);
  else mismatches.push(message);
};
for (const [name, probe] of [['npm', npm], ['npmmirror', npmmirror], ...feedEntries, ...indexEntries]) {
  if (!probe.ok) failures.push(`${name}: ${probe.error ?? `HTTP ${probe.status}`}`);
}
const npmLatest = report.registries.npm.latest;
if (npmLatest) {
  for (const [name, catalog] of Object.entries(report.catalogs)) {
    if (catalog.feedVersion && catalog.feedVersion !== npmLatest) {
      recordMirrorMismatch(`${name} serves feed ${catalog.feedVersion}, npm latest is ${npmLatest}`, report.registries.npm.publishedAgeMinutes);
    }
  }
  if (report.registries.npmmirror.latest && report.registries.npmmirror.latest !== npmLatest) {
    mismatches.push(`npmmirror latest is ${report.registries.npmmirror.latest}, npm latest is ${npmLatest}`);
  }
}
const indexHashes = [...new Set(Object.values(report.indexes).map((item) => item.sha256).filter(Boolean))];
if (indexHashes.length > 1) mismatches.push(`official index aliases serve different SHA-256 values: ${indexHashes.join(', ')}`);
const catalogSubscriptionHashes = [...new Set(Object.values(report.catalogs).map((item) => item.subscriptionSha256).filter(Boolean))];
if (catalogSubscriptionHashes.length > 1) {
  recordMirrorMismatch(`catalog mirrors report different subscription SHA-256 values: ${catalogSubscriptionHashes.join(', ')}`, report.registries.npm.publishedAgeMinutes);
} else if (catalogSubscriptionHashes.length === 1 && indexHashes.length === 1 && catalogSubscriptionHashes[0] !== indexHashes[0]) {
  recordMirrorMismatch(`catalog subscription SHA ${catalogSubscriptionHashes[0]} does not match official index SHA ${indexHashes[0]}`, report.registries.npm.publishedAgeMinutes);
}

report.failures = failures;
report.mismatches = mismatches;
report.propagation_pending = propagationPending;
report.propagation_grace_minutes = propagationGraceMinutes;
console.log(JSON.stringify(report, null, 2));
if (failures.length || (strict && mismatches.length)) process.exit(1);
