# Rust → Rattle & AnTT Quickstart Cheatsheet

A concise reference grounded directly in [`anthropics/rattle`](https://github.com/anthropics/rattle) (research preview, Dec 2026).

---

## 1. Mental Model: Rust vs Rattle

| Dimension | Rust | Rattle |
| :--- | :--- | :--- |
| Primary guarantee | Memory safety (borrow checker) | Memory safety **+ functional correctness proofs down to x86-64 bytes** |
| Contract language | None built-in (`debug_assert!`) | `requires { ... }` and `ensures { ... }` written in **AnTT** |
| Backend verification | LLVM (trusted unverified) | Self-hosted verified backends proving MIR → x86-64 semantics preservation |
| Compile speed goal | Moderate debug / slow release | ~10× faster debug builds than Rust, **<100 ms incremental rebuilds** |
| Target platform (upstream) | Multi-target | **x86-64 Linux** (see community `rattle-arm` ports for Apple Silicon) |
| Production readiness | Production-ready | **Research preview** — unmaintained & unaudited |

---

## 2. Core Contract Syntax (`.rt`)

Functions declare preconditions (`requires`) and postconditions (`ensures`) expressed in AnTT. Callers must satisfy `requires` at compile time, letting implementations drop runtime bounds checks safely:

```rattle
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

Key pieces:
- `#[total]` — Marks the function as terminating / total for proof checking.
- `requires { ... }` — Proof obligation every caller must discharge.
- `ensures { ... }` — Postcondition guaranteed about `result` (and mutable state transitions like `self.now`).
- **MIR semantics** — Rattle lifts contracts onto its Mid-level IR (MIR), verifies proof obligations in AnTT, and proves backend lowering preserves MIR semantics. *(Note: the surface syntax → MIR frontend is currently part of the trusted computing base; read `rattle/docs/THREAT_MODEL.md`.)*

---

## 3. Giving Your Coding Agent Rattle Superpowers

Anthropic ships two first-party Agent Skills directly inside `anthropics/rattle/skills/`:

```bash
git clone https://github.com/anthropics/rattle.git

# Copy official Rattle & AnTT skills into Claude Code / Codex / Cursor / Antigravity
cp -r rattle/skills/rattle ~/.claude/skills/rattle
cp -r rattle/skills/antt ~/.claude/skills/antt
```

Once installed, instruct your agent to:
1. Write a concise **specification** first (small enough for a human to audit in minutes).
2. Implement the `.rt` code and let the agent discharge the AnTT proof obligations iteratively.
3. Audit the specification and `THREAT_MODEL.md` assumptions rather than line-by-line assembly.

---

## 4. Recommended Reading Order (Upstream Docs)

1. [`rattle/README.md`](https://github.com/anthropics/rattle/blob/main/rattle/README.md) — Build from source & bootstrapping architecture
2. [`rattle/docs/GUIDE.md`](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md) — End-to-end language walkthrough
3. [`rattle/docs/THREAT_MODEL.md`](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md) — Exactly what is proved vs trusted
4. [`antt/docs/primer.md`](https://github.com/anthropics/rattle/blob/main/antt/docs/primer.md) — Learning AnTT contracts & tactics
5. [`rattle/examples/zlib/README.md`](https://github.com/anthropics/rattle/blob/main/rattle/examples/zlib/README.md) — Real-world verified high-performance systems example
