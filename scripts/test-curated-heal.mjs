import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatHealSummary, healCuratedOverrides } from './curated-heal.mjs';

test('healCuratedOverrides prunes missing and untagged display overrides without touching safety lists', () => {
  const curated = {
    category_overrides: {
      'gone/repo': 'utilities',
      'untagged/repo': 'developer-tools',
      'alive/repo': 'web-browser',
    },
    description_overrides: {
      'Gone/Repo': 'stale desc',
      'alive/repo': 'valid desc',
    },
    excluded_repos: {
      'gone/repo': 'must stay excluded',
    },
    leaderboard_exclusions: {
      'untagged/repo': 'must stay off board',
    },
    market_exclusions: {
      'gone/repo': 'must stay off market',
    },
  };
  const { curated: next, changes } = healCuratedOverrides(curated, [
    { name: 'gone/repo', status: 'missing' },
    { name: 'untagged/repo', status: 'missing-topic' },
  ]);
  assert.deepEqual(next.category_overrides, { 'alive/repo': 'web-browser' });
  assert.deepEqual(next.description_overrides, { 'alive/repo': 'valid desc' });
  assert.deepEqual(next.excluded_repos, curated.excluded_repos);
  assert.deepEqual(next.leaderboard_exclusions, curated.leaderboard_exclusions);
  assert.deepEqual(next.market_exclusions, curated.market_exclusions);
  assert.equal(changes.length, 3);
  assert.match(formatHealSummary(changes), /3 stale override\(s\) removed/);
});

test('healCuratedOverrides migrates and deduplicates renamed display overrides including cross-owner renames', () => {
  const curated = {
    category_overrides: {
      'old-owner/alpha': 'developer-tools',
      'old-owner/beta': 'utilities',
      'new-owner/beta': 'web-browser',
    },
    description_overrides: {
      'old-owner/alpha': 'Alpha summary',
    },
  };
  const { curated: next, changes } = healCuratedOverrides(curated, [
    { name: 'old-owner/alpha', status: 'renamed', to: 'new-owner/alpha' },
    { name: 'old-owner/beta', status: 'renamed', to: 'new-owner/beta' },
  ]);
  assert.deepEqual(next.category_overrides, {
    'new-owner/alpha': 'developer-tools',
    'new-owner/beta': 'web-browser',
  });
  assert.deepEqual(next.description_overrides, {
    'new-owner/alpha': 'Alpha summary',
  });
  assert.equal(changes.filter((c) => c.action === 'renamed').length, 2);
  assert.equal(changes.filter((c) => c.action === 'deduped').length, 1);
  assert.match(formatHealSummary(changes), /3 override\(s\) synced to renamed slugs/);
});
