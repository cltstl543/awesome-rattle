/**
 * awesome-rattle — Searchable GitHub Pages Portal Builder
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_PATH = path.join(ROOT, 'data', 'ecosystem.json');
const OUT_PATH = path.join(ROOT, 'docs', 'index.html');

export function renderPortalHtml(data) {
  const safeJson = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Awesome Rattle — Live Anthropic Rattle &amp; AnTT Ecosystem Directory</title>
  <style>
    :root {
      --bg: #0a0c10;
      --surface: #12161f;
      --border: rgba(255, 255, 255, 0.1);
      --text: #f4f6fa;
      --muted: #939eb0;
      --accent: #f97316;
      --accent-soft: rgba(249, 115, 22, 0.14);
      --green: #34d399;
      --mono: 'JetBrains Mono', 'Cascadia Code', ui-monospace, monospace;
      --sans: 'Inter', 'Segoe UI', system-ui, sans-serif;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background:
        radial-gradient(880px 400px at 80% -10%, rgba(249, 115, 22, 0.14), transparent 62%),
        var(--bg);
      color: var(--text);
      font-family: var(--sans);
      line-height: 1.55;
    }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 36px 22px 72px; }
    header {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px;
      padding-bottom: 22px; border-bottom: 1px solid var(--border);
    }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 21px; }
    .tag { font-family: var(--mono); font-size: 11px; padding: 4px 10px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-weight: 700; }
    .btn {
      display: inline-flex; align-items: center; gap: 6px; padding: 8px 15px; border-radius: 8px;
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      text-decoration: none; font-size: 13px; font-weight: 600;
    }
    .btn.primary { background: var(--accent); color: #1a0902; border-color: transparent; }
    .hero { padding: 34px 0 22px; max-width: 760px; }
    .hero h1 { margin: 0 0 10px; font-size: clamp(30px, 4.4vw, 50px); line-height: 1.08; letter-spacing: -0.03em; }
    .hero p { margin: 0; color: var(--muted); font-size: 17px; }
    .controls { display: flex; flex-wrap: wrap; gap: 10px; margin: 24px 0 16px; align-items: center; }
    input[type="search"] {
      flex: 1; min-width: 220px; padding: 10px 14px; border-radius: 8px;
      border: 1px solid var(--border); background: var(--surface); color: var(--text); font-size: 14px;
    }
    .pills { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
    .pill {
      border: 1px solid var(--border); background: var(--surface); color: var(--muted);
      font-family: var(--mono); font-size: 12px; padding: 6px 12px; border-radius: 999px; cursor: pointer;
    }
    .pill.active { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
    .card {
      background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px;
      display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: inherit;
      transition: border-color 150ms ease, transform 150ms ease;
    }
    .card:hover { border-color: var(--accent); transform: translateY(-2px); }
    .card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .repo-name { font-family: var(--mono); font-weight: 700; font-size: 14px; color: var(--text); }
    .stars { font-family: var(--mono); font-size: 12px; font-weight: 700; color: var(--green); }
    .desc { font-size: 13.5px; color: var(--muted); flex: 1; }
    .meta { display: flex; justify-content: space-between; font-family: var(--mono); font-size: 11px; color: var(--muted); }
    .cat { color: var(--accent); }
    .meta-bar { font-family: var(--mono); font-size: 12px; color: var(--muted); margin-bottom: 14px; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand">
        <span>Awesome Rattle</span>
        <span class="tag">LIVE RADAR · AUTO-SYNCED</span>
      </div>
      <div style="display:flex;gap:10px;">
        <a class="btn" href="https://github.com/cltstl543/awesome-rattle/blob/main/CHEATSHEET.md" target="_blank" rel="noopener">Rust → Rattle Cheatsheet</a>
        <a class="btn primary" href="https://github.com/cltstl543/awesome-rattle" target="_blank" rel="noopener">Star on GitHub ★</a>
      </div>
    </header>

    <section class="hero">
      <h1>Every tool, port, proof &amp; benchmark in Anthropic's Rattle ecosystem.</h1>
      <p>Tracked automatically every 12 hours via GitHub Actions — covering the Rattle verified systems language, AnTT cubical proof assistant, and formal x86-64 model.</p>
    </section>

    <div class="controls">
      <input id="q" type="search" placeholder="Search Rattle repos, ports, Solana, Apple Silicon, 3D, benchmarks..." aria-label="Search repositories" />
    </div>
    <div class="pills" id="pills"></div>
    <div class="meta-bar" id="meta-bar"></div>
    <div class="grid" id="grid"></div>
  </div>

  <script>
    const DATA = ${safeJson};
    let activeCat = 'All';
    const categories = ['All', ...Array.from(new Set(DATA.repos.map((r) => r.category)))];
    const pillsEl = document.getElementById('pills');
    const gridEl = document.getElementById('grid');
    const metaBar = document.getElementById('meta-bar');
    const qInput = document.getElementById('q');

    function renderPills() {
      pillsEl.innerHTML = '';
      categories.forEach((cat) => {
        const btn = document.createElement('button');
        btn.className = 'pill' + (cat === activeCat ? ' active' : '');
        btn.textContent = cat;
        btn.addEventListener('click', () => { activeCat = cat; renderPills(); renderGrid(); });
        pillsEl.appendChild(btn);
      });
    }

    function renderGrid() {
      const q = qInput.value.trim().toLowerCase();
      const filtered = DATA.repos.filter((r) => {
        if (activeCat !== 'All' && r.category !== activeCat) return false;
        if (!q) return true;
        return (r.fullName + ' ' + r.description + ' ' + r.category + ' ' + r.language).toLowerCase().includes(q);
      });
      metaBar.textContent = 'Showing ' + filtered.length + ' of ' + DATA.repos.length + ' repos · Last auto-sync: ' + DATA.updatedAt;
      gridEl.innerHTML = filtered.map((r) => (
        '<a class="card" href="' + r.url + '" target="_blank" rel="noopener">' +
          '<div class="card-top"><span class="repo-name">' + r.fullName + '</span><span class="stars">★ ' + r.stars.toLocaleString() + '</span></div>' +
          '<div class="desc">' + (r.description || 'Community Rattle project') + '</div>' +
          '<div class="meta"><span class="cat">' + r.category + '</span><span>' + (r.language || 'Rattle') + ' · ' + r.createdAt + '</span></div>' +
        '</a>'
      )).join('');
    }

    qInput.addEventListener('input', renderGrid);
    renderPills();
    renderGrid();
  </script>
</body>
</html>
`;
}

export function buildPortal(dataArg) {
  const data = dataArg || JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, renderPortalHtml(data), 'utf8');
  return OUT_PATH;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = buildPortal();
  console.log(`Built searchable portal: ${out}`);
}
