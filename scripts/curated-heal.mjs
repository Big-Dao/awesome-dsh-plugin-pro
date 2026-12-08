#!/usr/bin/env node

// Self-heals display-only override keys (`category_overrides`, `description_overrides`)
// in data/curated.json using definitive GitHub API observations from reconciliation.
//
// Safety boundary:
//   - Only touches `category_overrides` and `description_overrides`.
//   - Never touches `excluded_repos`, `leaderboard_exclusions`, `market_exclusions`,
//     `retained_without_topic`, `selection_metadata`, `data/approved.json`, or `data/packages.json`.
//   - Only acts on definitive observations (`missing` 404/private, `missing-topic` 200 without
//     `dsh-plugin` topic and not retained, or `renamed` 200 with topic/retained). Transient
//     rate-limit/network failures are never passed in and never delete overrides.

import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { fetchWithRetry, githubHeaders } from './github.mjs';

export const HEALABLE_SECTIONS = ['category_overrides', 'description_overrides'];

function storedKey(map, lowerKey) {
  if (!map || typeof map !== 'object') return undefined;
  return Object.keys(map).find((key) => key.toLowerCase() === lowerKey);
}

/**
 * Apply definitive repository status probes to display-only override sections.
 * Returns a new curated object plus a list of applied changes.
 */
export function healCuratedOverrides(curated, probes) {
  const next = {};
  for (const [section, value] of Object.entries(curated ?? {})) {
    next[section] = value && typeof value === 'object' && !Array.isArray(value) ? { ...value } : value;
  }
  const changes = [];
  for (const probe of probes ?? []) {
    if (!probe?.name || !probe?.status) continue;
    const lower = probe.name.toLowerCase();
    for (const section of HEALABLE_SECTIONS) {
      const map = next[section];
      if (!map || typeof map !== 'object') continue;
      const fromKey = storedKey(map, lower);
      if (fromKey === undefined) continue;
      if (probe.status === 'missing' || probe.status === 'missing-topic') {
        delete map[fromKey];
        changes.push({ section, key: fromKey, action: 'removed', reason: probe.status });
      } else if (probe.status === 'renamed' && typeof probe.to === 'string' && probe.to.trim()) {
        const target = probe.to.trim();
        if (target.toLowerCase() === lower) continue;
        const existingTarget = storedKey(map, target.toLowerCase());
        const value = map[fromKey];
        delete map[fromKey];
        if (existingTarget !== undefined) {
          changes.push({ section, key: fromKey, to: existingTarget, action: 'deduped', reason: 'renamed' });
        } else {
          map[target] = value;
          changes.push({ section, key: fromKey, to: target, action: 'renamed', reason: 'renamed' });
        }
      }
    }
  }
  return { curated: next, changes };
}

/**
 * Format a compact summary of healed override entries for logs and step summaries.
 */
export function formatHealSummary(changes) {
  if (!changes.length) return '';
  const removed = changes.filter((c) => c.action === 'removed').length;
  const renamed = changes.filter((c) => c.action === 'renamed' || c.action === 'deduped').length;
  const parts = [];
  if (removed) parts.push(`${removed} stale override(s) removed`);
  if (renamed) parts.push(`${renamed} override(s) synced to renamed slugs`);
  return `Self-healed data/curated.json: ${parts.join(', ')}.`;
}

async function main() {
  const write = process.argv.includes('--write');
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const curatedPath = resolve(root, 'data/curated.json');
  const [curated, snapshot, approved] = await Promise.all([
    readFile(curatedPath, 'utf8').then(JSON.parse),
    readFile(resolve(root, 'data/repositories.json'), 'utf8').then(JSON.parse),
    readFile(resolve(root, 'data/approved.json'), 'utf8').then(JSON.parse),
  ]);
  const snapshotNames = new Set(snapshot.repositories.map((repo) => repo.full_name.toLowerCase()));
  const approvedNames = new Set(Object.keys(approved).map((name) => name.toLowerCase()));
  const retainedIds = new Map(
    Object.entries(curated.retained_without_topic || {}).map(([name, id]) => [name.toLowerCase(), id]),
  );
  const candidates = new Map();
  for (const section of HEALABLE_SECTIONS) {
    for (const fullName of Object.keys(curated[section] || {})) {
      if (!snapshotNames.has(fullName.toLowerCase())) {
        candidates.set(fullName.toLowerCase(), fullName);
      }
    }
  }
  const headers = githubHeaders();
  const probes = [];
  const skipped = [];
  await Promise.all(
    [...candidates.values()].map(async (fullName) => {
      let response;
      try {
        response = await fetchWithRetry(`https://api.github.com/repos/${fullName}`, { headers });
      } catch (error) {
        skipped.push(`${fullName}: ${error.message}`);
        return;
      }
      if (response.status === 404) {
        probes.push({ name: fullName, status: 'missing' });
        return;
      }
      if (!response.ok) {
        skipped.push(`${fullName}: HTTP ${response.status}`);
        return;
      }
      const repo = await response.json();
      if (repo.private) {
        probes.push({ name: fullName, status: 'missing' });
        return;
      }
      const slug = fullName.toLowerCase();
      const retained = approvedNames.has(slug) && retainedIds.get(slug) === repo.id;
      if (!(repo.topics || []).includes('dsh-plugin') && !retained) {
        probes.push({ name: fullName, status: 'missing-topic', currentName: repo.full_name });
        return;
      }
      if (repo.full_name.toLowerCase() !== slug) {
        probes.push({ name: fullName, status: 'renamed', to: repo.full_name });
      }
    }),
  );
  const healed = healCuratedOverrides(curated, probes);
  if (skipped.length) {
    console.warn(`Skipped ${skipped.length} transient API failure(s): ${skipped.slice(0, 5).join('; ')}`);
  }
  if (!healed.changes.length) {
    console.log(`Checked ${candidates.size} snapshot-missing override(s); nothing to heal.`);
    return;
  }
  for (const change of healed.changes) {
    const detail = change.to ? `${change.key} → ${change.to}` : change.key;
    console.log(`  - [${change.section}] ${change.action} (${change.reason}): ${detail}`);
  }
  if (write) {
    await writeFile(curatedPath, `${JSON.stringify(healed.curated, null, 2)}\n`);
    console.log(formatHealSummary(healed.changes));
  } else {
    console.log(`Dry run: ${formatHealSummary(healed.changes)} Pass --write to apply.`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
