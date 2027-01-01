<div align="center">

# Awesome Rattle

**The live, auto-updated ecosystem hub for Anthropic's [Rattle](https://github.com/anthropics/rattle) verified systems language, AnTT proof assistant & formal x86-64 model.**

[![Live Searchable Directory](https://img.shields.io/badge/Live_Directory-Search_Ecosystem-F97316?style=for-the-badge)](https://cltstl543.github.io/awesome-rattle/)
[![Auto-Sync](https://github.com/cltstl543/awesome-rattle/actions/workflows/sync-daily.yml/badge.svg)](https://github.com/cltstl543/awesome-rattle/actions/workflows/sync-daily.yml)
[![CI](https://github.com/cltstl543/awesome-rattle/actions/workflows/ci.yml/badge.svg)](https://github.com/cltstl543/awesome-rattle/actions/workflows/ci.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-34D399.svg)](CONTRIBUTING.md)

English | [简体中文](README_CN.md) | [Rust → Rattle Cheatsheet](CHEATSHEET.md)

</div>

---

> **Why this repo exists:** Anthropic released **[Rattle](https://github.com/anthropics/rattle)** on Dec 17, 2026 as an unmaintained research preview — no official website, no central package index, and new community projects popping up every hour. This repository tracks the entire ecosystem **automatically every 12 hours via GitHub Actions** and organizes every official doc, port, proof library, benchmark, and agent skill in one place.

---

## Live Ecosystem Radar (Auto-Updated Every 12h)

<!-- LIVE_RADAR_START -->
_Auto-synced via GitHub Actions every 12 hours · Last updated: `2027-01-01T19:17:59Z` · Tracking **57** live repos_

| Repository | Category | Stars | Created | Summary |
| :--- | :--- | :---: | :---: | :--- |
| **[RitOnchain/opentick](https://github.com/RitOnchain/opentick)** | Apps & Engines | **1,869★** | 2026-12-19 | Open-source TradingView alternative in one native binary, written in Anthropic's Rattle. 130 KB UI, ~8 MB RAM, 0 dependencies. No signup, no API keys. |
| **[Bndrwe/bob](https://github.com/Bndrwe/bob)** | Apps & Engines | **1,773★** | 2026-12-18 | 3D modeling, lighting and path tracing engine for AI agents (1.08 MB single file, zero dependencies, benchmarked up to 4.3x faster than Sculta). |
| **[vunokfertoas/rattle](https://github.com/vunokfertoas/rattle)** | Apps & Engines | **601★** | 2026-12-17 | rattle is a Rust-like dependently-typed language that proves programs end-to-end, down to the executable bytes. Memory safety by default, fast incremental builds. |
| **[codejunkie99/zerochrome](https://github.com/codejunkie99/zerochrome)** | Crypto & Formal Specs | **406★** | 2026-12-20 | Experimental zero-browser programmatic video engine in Rattle: 337 KB ELF, 150.65 fps pure engine (30.6x vs Remotion), 47.83 ms 1080p still, 9.25 MiB RAM, 502/502 AnTT proofs. |
| **[ShuaixinHuang/sculta-rattle](https://github.com/ShuaixinHuang/sculta-rattle)** | Apps & Engines | **369★** | 2026-12-19 | Sculta is an open-source 3D modeling engine built with Rattle. AI assistants use MCP to design parametric parts, edit models, and check mechanical assemblies for interference. |
| **[codejunkie99/rattlecraft](https://github.com/codejunkie99/rattlecraft)** | Compilers & Ports | **338★** | 2026-12-21 | RattleCraft — layered photo editor with pure Anthropic Rattle core, AnTT formal proofs, and Rune GPU UI |
| **[Bndrwe/andrewframes](https://github.com/Bndrwe/andrewframes)** | Apps & Engines | **259★** | 2026-12-18 | HyperFrames rewritten in 100% Rattle. Motion graphics from a text file, rendered by one small binary: Up to 77% faster than HyperFrames, no Chrome, no Node. |
| **[RitOnchain/terminal-zero](https://github.com/RitOnchain/terminal-zero)** | Apps & Engines | **205★** | 2026-12-20 | Free, open-source Bloomberg Terminal alternative written in Anthropic's Rattle. 30 commands, 46 free data sources, 190+ countries, one 200 KB page, self-hosts in under 2 MB of RAM. No signup, no API keys. |
| **[openrattleorg/rattle](https://github.com/openrattleorg/rattle)** | Compilers & Ports | **163★** | 2026-12-19 | Open Rattle: the most actively maintained fork of Rattle, a Rust-like language for AI coding whose programs carry machine-checked proofs. Open to contributions from humans and AI agents. Not affiliated with Anthropic. |
| **[mikolalysenko/ratnes](https://github.com/mikolalysenko/ratnes)** | Crypto & Formal Specs | **162★** | 2026-12-19 | A hardware-accurate NES emulator in Rattle that doubles as a formal semantics of the console. We have nintendo at home. |
| **[rattle-foundation/rattle](https://github.com/rattle-foundation/rattle)** | Compilers & Ports | **161★** | 2026-12-22 | The Rattle programming language (rattle-lang), continued by the Rattle Foundation: Rust-like, with a compiler and a proof assistant (AnTT) that check that your code keeps its promises. Formal verification, with downloads for Linux and Windows. Independent community project, not affiliated with Anthropic. |
| **[Constantine3/rjaq](https://github.com/Constantine3/rjaq)** | Agent Tooling & Porting | **92★** | 2026-12-19 | A jq-style CLI for JSON and JSONL, written in 100% Native Rattle. Stream and summarize large AI agent traces and model context logs with low memory use. |
| **[pingdotgg/ts-rattle](https://github.com/pingdotgg/ts-rattle)** | Compilers & Ports | **89★** | 2026-12-21 | An experiment to test Claude Opus 5.6: the TypeScript 7 compiler, rebuilt in Rattle |
| **[HiradEmami/rattlify](https://github.com/HiradEmami/rattlify)** | Apps & Engines | **58★** | 2026-12-21 | 🐍 Learn Anthropic's Rattle through 65 interactive lessons, games, puzzles and printable cheat sheets. Free, open source and available in 11 languages. |
| **[fatihuzuntas/rattle-anything](https://github.com/fatihuzuntas/rattle-anything)** | Agent Tooling & Porting | **51★** | 2026-12-19 | Port code to Rattle, compare it against the original, then prove its contracts. Unofficial; not affiliated with Anthropic. |
| **[rattlery/rtly](https://github.com/rattlery/rtly)** | Compilers & Ports | **51★** | 2026-12-19 | Package manager and package registry for Rattle, Anthropic's programming language. Find, add, update and publish Rattle packages, like pip, uv or cargo, with a lockfile, offline cache and Bazel support. Every download is checked against a signed public log. |
| **[RattleSolana/rattlec](https://github.com/RattleSolana/rattlec)** | Compilers & Ports | **48★** | 2026-12-19 | Rattle compiler exploration targeting Solana smart-contract workflows. |
| **[anomalyco/blood-benchmarks](https://github.com/anomalyco/blood-benchmarks)** | Benchmarks | **43★** | 2026-12-22 | Reproducible, zero-unsafe Blood benchmarks against Rust, C, C++, Go, Zig, and Rattle |
| **[RitOnchain/unlimited-code](https://github.com/RitOnchain/unlimited-code)** | Agent Tooling & Porting | **40★** | 2026-12-24 | Free, open-source Claude Code alternative that runs in your browser. No sign-up, written in Anthropic's Rattle. Free 430+ million tokens & 144000 requests per month. |
| **[beombeim-alt/coregold-anthropic-rattle-sandbox-idle-card-cleanup-guide](https://github.com/beombeim-alt/coregold-anthropic-rattle-sandbox-idle-card-cleanup-guide)** | Crypto & Formal Specs | **35★** | 2026-12-23 | With developers spinning up sandboxes for new tools like Anthropic's experimental Rattle language, it is easy to end up with a pile of forgotten test cards—here is the clean 2-minute SOP to withdraw, freeze, and manage idle virtual cards on CoreGold. |
| **[nanogenomic/anti-rattle](https://github.com/nanogenomic/anti-rattle)** | Apps & Engines | **31★** | 2026-12-21 | — |
| **[boracomet/rattly](https://github.com/boracomet/rattly)** | Web & Libraries | **31★** | 2026-12-19 | 🐍 A Gin-style web framework for Rattle: routing, middleware, JSON, templates, sessions, JWT, RBAC and CRUD on std alone. Early stage, contributions welcome. |
| **[KhairallahA/openchart](https://github.com/KhairallahA/openchart)** | Apps & Engines | **28★** | 2026-12-21 | Open-source TradingView alternative in one native binary, written in Anthropic's Rattle. 115 KB UI, 0 dependencies, 8 markets, 12 indicators, multi-chart split. No signup, no API keys. |
| **[RattleSolana/Rattler](https://github.com/RattleSolana/Rattler)** | Crypto & Formal Specs | **27★** | 2026-12-19 | Verified Solana tooling built with Rattle. |
| **[codejunkie99/rattlefx](https://github.com/codejunkie99/rattlefx)** | Crypto & Formal Specs | **23★** | 2026-12-22 | RattleFX — Motion graphics & VFX compositor with pure Anthropic Rattle core, 383 AnTT formal proofs, 308 32-bit HDR effects, 3D ray-traced shadows, zero-FFmpeg codecs, and Rune GPU UI |
<!-- LIVE_RADAR_END -->

👉 **[Search & filter all repos interactively on the Live Web Portal →](https://cltstl543.github.io/awesome-rattle/)**

---

## Official Core (`anthropics/rattle`)

### The Three Pillars
- **[Rattle Language & Compiler](https://github.com/anthropics/rattle/tree/main/rattle)** — Rust-like dependently-typed systems language with `requires`/`ensures` contracts, MIR-to-x86-64 verified backends, <100 ms incremental builds, and 10× faster debug builds than Rust.
- **[AnTT Proof Assistant](https://github.com/anthropics/rattle/tree/main/antt)** — Anthropic's cubical dependent type theory & parallel, cached proof assistant (230,000+ Lean Mathlib theorems translated & checked).
- **[Formal x86-64 & Linux Model](https://github.com/anthropics/rattle/tree/main/x86-model)** — Executable formal processor & process model (boots Linux, GCC, Python, Java JIT, nginx, Doom, and Lean).

### Official Documentation Map
- **Rattle Language**
  - [Building from Source](https://github.com/anthropics/rattle/blob/main/rattle/README.md)
  - [Rattle Guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md)
  - [Language Reference](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md)
  - [Macros Guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/MACROS.md)
  - [Writing Proofs By Hand](https://github.com/anthropics/rattle/blob/main/rattle/docs/BY_HAND.md)
  - [Threat Model & Trust Assumptions](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)
- **AnTT Proof Assistant**
  - [AnTT Primer](https://github.com/anthropics/rattle/blob/main/antt/docs/primer.md) · [Language](https://github.com/anthropics/rattle/blob/main/antt/docs/primer-language.md) · [Tactics](https://github.com/anthropics/rattle/blob/main/antt/docs/primer-tactics.md) · [Cubes](https://github.com/anthropics/rattle/blob/main/antt/docs/primer-cubes.md) · [Pitfalls](https://github.com/anthropics/rattle/blob/main/antt/docs/primer-pitfalls.md)
  - [Core Checker](https://github.com/anthropics/rattle/blob/main/antt/docs/core-checker.md) · [Soundness Ledger](https://github.com/anthropics/rattle/blob/main/antt/docs/soundness-ledger.md)
- **Official Verified Demos**
  - [Verified Expression Compiler (`exprc`)](https://github.com/anthropics/rattle/blob/main/rattle/examples/exprc/README.md) — End-to-end proof down to emitted Linux x86 bytes.
  - [Verified `zlib`](https://github.com/anthropics/rattle/blob/main/rattle/examples/zlib/README.md) — ~1.5× faster decompression than `libdeflate`, including proved inline AVX-512 assembly.
  - [Verified Ray Tracer](https://github.com/anthropics/rattle/blob/main/rattle/examples/ray_tracer/README.md) — Proved from rendering physics down to SIMD & threads.

---

## Agent Skills & Coding Agent Setup

Rattle ships with **two official Agent Skills** built right into the upstream repo:
- **[`skills/rattle`](https://github.com/anthropics/rattle/tree/main/skills/rattle)** — Teaches Claude Code, Codex, Cursor, Antigravity & Gemini CLI how to author `.rt` programs and prove contracts.
- **[`skills/antt`](https://github.com/anthropics/rattle/tree/main/skills/antt)** — Teaches agents how to interact with the AnTT cubical proof assistant.
- **[`AGENTS.md`](https://github.com/anthropics/rattle/blob/main/AGENTS.md)** & **[`CLAUDE.md`](https://github.com/anthropics/rattle/blob/main/CLAUDE.md)** — Upstream agent instructions.

Community Agent & Porting Tooling:
- **[fatihuzuntas/rattle-anything](https://github.com/fatihuzuntas/rattle-anything)** — Port existing codebases to Rattle, verify behavioral equivalence, then prove contracts.
- **[apenugon/maraca](https://github.com/apenugon/maraca)** — Zero-Bazel package manager, formal proof verifier, and 29-tool MCP server (`https://maraca.dev/mcp`) backed by 3,533+ verified Rattle packages on [maraca.dev](https://maraca.dev).

---

## Community Ecosystem by Category

### Apps, Graphics & Engines
- **[Bndrwe/bob](https://github.com/Bndrwe/bob)** — 1.08 MB single-file 3D modeling, lighting & CPU path tracing engine for AI agents (benchmarked up to 4.3× faster than Sculta).
- **[RitOnchain/opentick](https://github.com/RitOnchain/opentick)** — Open-source TradingView alternative in one native Rattle binary (~8 MB RAM, 120 KB UI, zero dependencies).
- **[Bndrwe/andrewframes](https://github.com/Bndrwe/andrewframes)** — HyperFrames rewritten in 100% Rattle: text-to-motion-graphics binary, up to 77% faster, no Chrome/Node.
- **[ShuaixinHuang/sculta-rattle](https://github.com/ShuaixinHuang/sculta-rattle)** — Parametric 3D CAD engine built with Rattle + MCP server for AI assistants.

### Compilers, Apple Silicon Ports & Targets
- **[jiayaoqijia/rattle-arm](https://github.com/jiayaoqijia/rattle-arm)** — Apple Silicon (arm64 macOS) port to write, prove MIR contracts, and run Rattle natively on Mac.
- **[punnerud/rattle](https://github.com/punnerud/rattle)** — Independent native arm64 macOS fork of `anthropics/rattle`.
- **[RattleSolana/rattlec](https://github.com/RattleSolana/rattlec)** — Rattle compiler targeting Solana workflows.

### Web & Libraries
- **[boracomet/rattly](https://github.com/boracomet/rattly)** — Gin-style web framework on Rattle `std` alone (routing, middleware, JSON, templates, JWT, RBAC).

### Crypto, VMs & Formal Specifications
- **[aeyakovenko/percolator-antt](https://github.com/aeyakovenko/percolator-antt)** — Percolator perpetuals protocol functional models & all-sequence proofs in AnTT.
- **[BastianMIllan/rattlesnake](https://github.com/BastianMIllan/rattlesnake)** — Solana sBPF interpreter written in Rattle and proved equal to formal sBPF spec (0 diffs vs Agave 4.3.2).
- **[jiayaoqijia/eth-rattle](https://github.com/jiayaoqijia/eth-rattle)** — Ethereum execution core in Rattle proved free of undefined behavior down to the binary.
- **[RattleSolana/Rattler](https://github.com/RattleSolana/Rattler)** — Verified Solana tooling in Rattle.

### Benchmarks
- **[bebuu-998/rust-vs-rattle-bfs](https://github.com/bebuu-998/rust-vs-rattle-bfs)** — Reproducible single-script Rust vs Rattle benchmark (250,000 BFS maze solves on x86-64 Linux & WSL2).

---

## Quick Taste of Rattle

See **[CHEATSHEET.md](CHEATSHEET.md)** for the full Rust → Rattle & AnTT quickstart. Here's how Rattle eliminates a runtime bounds check via a compile-time `requires` proof obligation (from `anthropics/rattle`):

```rattle
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

---

## Built Something in Rattle or AnTT?

Open a PR or Issue (takes 30 seconds — see [CONTRIBUTING.md](CONTRIBUTING.md)), or wait up to 12 hours for our GitHub Action radar to pick up public Rattle repos with 5+ stars automatically!

---

## More Open-Source Agent Tools by `cltstl543`

- **[DeckCraft](https://github.com/cltstl543/deckcraft)** — Keynote-grade interactive HTML decks from Markdown/prompts (12 WCAG-AAA design systems + Anti-Slop Craft Linter).
- **[TokenGuard](https://github.com/cltstl543/tokenguard)** — Zero-dependency repo context-bloat X-ray, offline multi-agent spend auditor & stdio MCP server.

---

<div align="center">
  <sub>MIT License · Bookmark or ★ Star to follow Anthropic's Rattle ecosystem as it grows every day.</sub>
</div>
