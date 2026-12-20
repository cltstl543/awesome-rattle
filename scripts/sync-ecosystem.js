/**
 * awesome-rattle — Auto-Updating Live Ecosystem Radar Script
 *
 * Queries GitHub Search API (works with GITHUB_TOKEN in Actions or unauthenticated)
 * to discover new Rattle & AnTT ecosystem projects (>= 5 stars), refresh star counts,
 * update data/ecosystem.json, regenerate the Live Radar table in README.md, and
 * rebuild the searchable GitHub Pages portal (docs/index.html).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPortal } from './build-portal.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_PATH = path.join(ROOT, 'data', 'ecosystem.json');
const README_PATH = path.join(ROOT, 'README.md');

const START_MARKER = '<!-- LIVE_RADAR_START -->';
const END_MARKER = '<!-- LIVE_RADAR_END -->';

export function categorizeRepo(repo) {
  const full = String(repo.fullName || '').toLowerCase();
  const desc = String(repo.description || '').toLowerCase();
  const text = `${full} ${desc}`;

  if (full === 'anthropics/rattle') return 'Official';
  if (/arm64|apple silicon|compiler|port|rattlec|mac/.test(text)) return 'Compilers & Ports';
  if (/solana|ethereum|eth-|perps|sbpf|antt|proof|lean|formal/.test(text)) return 'Crypto & Formal Specs';
  if (/benchmark|vs-rattle|rust-vs/.test(text)) return 'Benchmarks';
  if (/web|http|router|gin|framework|sql|orm/.test(text)) return 'Web & Libraries';
  if (/skill|agent|port code|rattle-anything|mcp|claude|codex/.test(text)) return 'Agent Tooling & Porting';
  return 'Apps & Engines';
}

export function isRelevantRattleRepo(item) {
  const full = String(item.full_name || item.fullName || '').toLowerCase();
  const desc = String(item.description || '').toLowerCase();
  if (full.includes('awesome-rattle')) return false;
  if (full === 'anthropics/rattle') return true;
  // Filter out unrelated old projects named "rattle" (like R data mining GUI)
  const created = String(item.created_at || item.createdAt || '');
  if (created && created < '2026-12-17') return false;
  return (
    /rattle|antt|verified|anthropic|rust|x86|contract|proof|binary|mcp/.test(
      `${full} ${desc}`
    ) && !/baby|toy|snake game|noise/i.test(desc)
  );
}

export function renderLiveRadarMarkdown(data) {
  const rows = data.repos
    .filter((r) => r.fullName !== 'anthropics/rattle')
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 25)
    .map(
      (r) =>
        `| **[${r.fullName}](${r.url})** | ${r.category} | **${r.stars.toLocaleString('en-US')}★** | ${r.createdAt} | ${r.description || '—'} |`
    )
    .join('\n');

  return [
    START_MARKER,
    `_Auto-synced via GitHub Actions every 12 hours · Last updated: \`${data.updatedAt}\` · Tracking **${data.repos.length}** live repos_`,
    '',
    '| Repository | Category | Stars | Created | Summary |',
    '| :--- | :--- | :---: | :---: | :--- |',
    rows,
    END_MARKER,
  ].join('\n');
}

export function updateReadmeLiveTable(readmeText, data) {
  const block = renderLiveRadarMarkdown(data);
  const startIdx = readmeText.indexOf(START_MARKER);
  const endIdx = readmeText.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1) {
    return readmeText;
  }
  return (
    readmeText.slice(0, startIdx) +
    block +
    readmeText.slice(endIdx + END_MARKER.length)
  );
}

async function fetchGitHubRepos() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'awesome-rattle-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const url =
    'https://api.github.com/search/repositories?q=rattle+created:>=2026-12-17+stars:>=5&sort=stars&order=desc&per_page=40';
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  const json = await res.json();
  return Array.isArray(json.items) ? json.items : [];
}

export async function runSync() {
  const existing = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  const byName = new Map(existing.repos.map((r) => [r.fullName.toLowerCase(), r]));

  try {
    const items = await fetchGitHubRepos();
    for (const item of items) {
      if (!isRelevantRattleRepo(item)) continue;
      const key = item.full_name.toLowerCase();
      const prev = byName.get(key);
      const entry = {
        fullName: item.full_name,
        url: item.html_url,
        category: prev?.category || categorizeRepo({ fullName: item.full_name, description: item.description }),
        stars: item.stargazers_count,
        forks: item.forks_count,
        language: item.language || prev?.language || '',
        createdAt: String(item.created_at || '').slice(0, 10),
        description: item.description || prev?.description || '',
      };
      byName.set(key, entry);
    }
  } catch (err) {
    console.warn(`Live GitHub fetch skipped (${err.message}); rebuilding from existing data.`);
  }

  const nextData = {
    updatedAt: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
    repos: Array.from(byName.values()).sort((a, b) => b.stars - a.stars),
  };

  fs.writeFileSync(DATA_PATH, JSON.stringify(nextData, null, 2) + '\n', 'utf8');

  if (fs.existsSync(README_PATH)) {
    const readme = fs.readFileSync(README_PATH, 'utf8');
    fs.writeFileSync(README_PATH, updateReadmeLiveTable(readme, nextData), 'utf8');
  }

  buildPortal(nextData);
  console.log(`Synced ${nextData.repos.length} Rattle ecosystem repos & rebuilt portal.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runSync();
}
