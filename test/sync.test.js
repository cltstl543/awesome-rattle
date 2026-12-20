import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  categorizeRepo,
  isRelevantRattleRepo,
  renderLiveRadarMarkdown,
  updateReadmeLiveTable,
} from '../scripts/sync-ecosystem.js';
import { renderPortalHtml } from '../scripts/build-portal.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('data/ecosystem.json is valid and has no duplicate repos', () => {
  const data = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'data', 'ecosystem.json'), 'utf8')
  );
  assert.ok(Array.isArray(data.repos));
  assert.ok(data.repos.length >= 10);
  const seen = new Set();
  for (const r of data.repos) {
    assert.ok(r.fullName && r.url && r.category);
    const key = r.fullName.toLowerCase();
    assert.ok(!seen.has(key), `Duplicate repo: ${r.fullName}`);
    seen.add(key);
  }
});

test('categorizeRepo maps compilers, crypto/proofs, benchmarks, and web frameworks accurately', () => {
  assert.equal(categorizeRepo({ fullName: 'anthropics/rattle', description: '' }), 'Official');
  assert.equal(categorizeRepo({ fullName: 'x/rattle-arm', description: 'Apple Silicon arm64 port' }), 'Compilers & Ports');
  assert.equal(categorizeRepo({ fullName: 'x/eth-rattle', description: 'Ethereum core in Rattle' }), 'Crypto & Formal Specs');
  assert.equal(categorizeRepo({ fullName: 'x/rust-vs-rattle-bfs', description: 'Benchmark' }), 'Benchmarks');
  assert.equal(categorizeRepo({ fullName: 'x/rattly', description: 'Gin-style web framework' }), 'Web & Libraries');
});

test('isRelevantRattleRepo excludes pre-launch unrelated repos and awesome-rattle mirrors', () => {
  assert.equal(isRelevantRattleRepo({ full_name: 'foo/awesome-rattle', created_at: '2026-12-19', description: 'list' }), false);
  assert.equal(isRelevantRattleRepo({ full_name: 'old/rattle', created_at: '2021-01-01', description: 'R data mining' }), false);
  assert.equal(isRelevantRattleRepo({ full_name: 'dev/fast-rattle', created_at: '2026-12-19', description: 'Verified HTTP server in Rattle' }), true);
});

test('live radar markdown updater and HTML portal renderer produce clean output', () => {
  const data = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'data', 'ecosystem.json'), 'utf8')
  );
  const md = renderLiveRadarMarkdown(data);
  assert.ok(md.includes('Bndrwe/bob'));
  assert.ok(md.includes('RitOnchain/opentick'));

  const updated = updateReadmeLiveTable(
    'Header\n<!-- LIVE_RADAR_START -->old<!-- LIVE_RADAR_END -->\nFooter',
    data
  );
  assert.ok(updated.includes('Header'));
  assert.ok(updated.includes('Footer'));
  assert.ok(updated.includes('Bndrwe/bob'));

  const html = renderPortalHtml(data);
  assert.ok(html.startsWith('<!DOCTYPE html>'));
  assert.ok(html.includes('Awesome Rattle'));
});
