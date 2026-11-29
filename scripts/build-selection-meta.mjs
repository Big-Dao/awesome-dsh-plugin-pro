#!/usr/bin/env node
// Build data/plugin-selection-meta.json — normalized zh summaries + bilingual keywords
// for AI selection consumption (dsh-market-pro). Base: phase-3 audit R1 draft;
// overlay: R2 second-pass rows (web-verified, higher quality).
import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';

const base = 'Temp/metadata-audit/full-review';
const rows = new Map(); // lowercase full_name -> {s, k}

function clip(s, n) { return s.length > n ? s.slice(0, n) : s; }
function put(fullName, summary, keywords) {
  if (typeof summary !== 'string' || summary.length < 10) return;
  const k = (Array.isArray(keywords) ? keywords : [])
    .filter(x => typeof x === 'string' && x.trim().length > 0)
    .slice(0, 15)
    .map(x => clip(x.trim(), 50));
  if (k.length < 2) return;
  rows.set(fullName.toLowerCase(), { s: clip(summary, 200), k: k });
}

// 1. base layer: the committed sidecar is the reproducible source of truth.
// The historical audit workspace only fills keys missing from it; Temp/ is not
// available in fresh clones and must never be required to preserve migrations.
let baseCount = 0;
let baseMode = 'empty';
if (existsSync('data/plugin-selection-meta.json')) {
  const existing = JSON.parse(readFileSync('data/plugin-selection-meta.json', 'utf8'));
  for (const [key, val] of Object.entries(existing.meta ?? {})) put(key, val?.s, val?.k);
  baseCount = rows.size;
  baseMode = 'committed-sidecar';
}

// Historical audit inputs are fallback evidence for keys the committed sidecar
// does not know yet. They deliberately do not overwrite the committed file:
// that file may already contain rename migrations and manual corrections.
if (baseCount === 0 && existsSync(`${base}/selection-metadata-draft.json`)) {
  const draft = JSON.parse(readFileSync(`${base}/selection-metadata-draft.json`, 'utf8'));
  for (const d of draft) {
    if (!rows.has(d.full_name.toLowerCase())) put(d.full_name, d.summary_zh, d.keywords);
  }
  if (baseCount === 0) {
    baseCount = rows.size;
    baseMode = 'audit-workspace';
  }
}

// 2. fallback overlay: R2 second-pass rows, again only for otherwise unknown keys.
let overlay = 0;
if (baseCount === 0 && existsSync(`${base}/decisions-r2`)) {
  for (const f of readdirSync(`${base}/decisions-r2`).sort()) {
    for (const line of readFileSync(`${base}/decisions-r2/${f}`, 'utf8').trim().split('\n')) {
      if (!line.trim()) continue;
      const d = JSON.parse(line);
      const key = d.full_name.toLowerCase();
      if (!rows.has(key)) {
        put(d.full_name, d.summary_zh, d.keywords);
        if (rows.has(key)) overlay++;
      }
    }
  }
}

// 2b. top layer: curated.json selection_metadata (daily review increments — final say)
let curatedInc = 0;
try {
  const curated = JSON.parse(readFileSync('data/curated.json', 'utf8'));
  for (const [key, val] of Object.entries(curated.selection_metadata ?? {})) {
    if (val && typeof val.s === 'string') {
      put(key, val.s, val.k);
      curatedInc++;
    }
  }
} catch { /* curated optional */ }
console.log('curated selection_metadata increments applied:', curatedInc);

// 3. envelope: source_fetched_at mirrors the crawl snapshot; feed_version/published_at
//    are stamped by publish-npm-feed.mjs at publish time (same pattern as market-catalog-v4)
let sourceFetchedAt = null;
try {
  const snapshot = JSON.parse(readFileSync('data/repositories.json', 'utf8'));
  sourceFetchedAt = snapshot.fetched_at ?? null;
} catch { /* snapshot optional in dev */ }

const meta = {};
for (const [key, val] of [...rows.entries()].sort()) meta[key] = val;
const out = JSON.stringify({ source_fetched_at: sourceFetchedAt, meta }) + '\n';
writeFileSync('data/plugin-selection-meta.json', out);
console.log(`selection-meta: ${rows.size} rows (${baseMode} base ${baseCount}, r2-overlay ${overlay}, curated +${curatedInc}), ${(Buffer.byteLength(out) / 1024 / 1024).toFixed(2)} MB`);
