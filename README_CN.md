<div align="center">

# Awesome Rattle（中文导航与每日生态雷达）

**Anthropic 新开源形式化验证语言 [Rattle](https://github.com/anthropics/rattle)、AnTT 证明助手与 x86-64 形式化模型的一站式生态大全。**

[![在线可搜索导航站](https://img.shields.io/badge/在线导航-搜索全网_Rattle_项目-F97316?style=for-the-badge)](https://cltstl543.github.io/awesome-rattle/)
[![自动同步](https://github.com/cltstl543/awesome-rattle/actions/workflows/sync-daily.yml/badge.svg)](https://github.com/cltstl543/awesome-rattle/actions/workflows/sync-daily.yml)

[English](README.md) | 简体中文 | [Rust → Rattle 速查表](CHEATSHEET.md)

</div>

---

## 30 秒搞懂 Anthropic Rattle 是什么

Anthropic 在 **2026 年 12 月 17 日** 开源了 `anthropics/rattle`（3 天破 2.2 万 Star），核心解决的是 **“AI 写代码比人审代码快得多，单测已经防不住 Bug”** 的问题——让 AI 同时写出**代码 + 数学证明**，一路验证到最终跑在 CPU 上的 x86-64 机器字节。

它由三大部分组成：
1. **Rattle 语言（`rattle/`）**：语法类似 Rust，自带依赖类型和 `requires` / `ensures` 契约；调试编译目标比 Rust 快 10 倍，增量编译 <100ms，自带经验证的 O3 优化后端（官方已做出比 `libdeflate` 快 1.5 倍的经验证 `zlib`）。
2. **AnTT 证明助手（`antt/`）**：Anthropic 自研立方类型论证明助手，面向 AI 大规模并发写证明优化，已经跑通并验证了 23 万+ 条 Lean Mathlib 定理。
3. **x86-64 与 Linux 形式化模型（`x86-model/`）**：可执行的 CPU 形式化模型，已经在上面跑通了 Linux 启动、GCC、Python、nginx 和 Doom。

> ⚠️ **注意**：官方明确声明 `anthropics/rattle` 是不维护的研究预览版，没有经过安全审计，**不要直接用于生产环境**。正因官方不做官网和生态索引，本仓库通过 **GitHub Actions 每 12 小时自动抓取全网新增 Rattle 项目与实时 Star**，方便你一键追更。

---

## 官方文档与内置 Agent Skill 直达

- **Rattle 上手**：[源码编译说明](https://github.com/anthropics/rattle/blob/main/rattle/README.md) · [官方指南 GUIDE](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md) · [语法参考 REFERENCE](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md) · [宏文档 MACROS](https://github.com/anthropics/rattle/blob/main/rattle/docs/MACROS.md) · [威胁模型 THREAT_MODEL](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)
- **AnTT 证明助手**：[入门 Primer](https://github.com/anthropics/rattle/blob/main/antt/docs/primer.md) · [语言语法](https://github.com/anthropics/rattle/blob/main/antt/docs/primer-language.md) · [策略 Tactics](https://github.com/anthropics/rattle/blob/main/antt/docs/primer-tactics.md) · [常见坑 Pitfalls](https://github.com/anthropics/rattle/blob/main/antt/docs/primer-pitfalls.md)
- **官方自带 Agent Skills**（直接拷进 Claude Code / Cursor / Codex / Antigravity 就能让 AI 写 Rattle）：
  - [`skills/rattle`](https://github.com/anthropics/rattle/tree/main/skills/rattle)
  - [`skills/antt`](https://github.com/anthropics/rattle/tree/main/skills/antt)

---

## 热门社区项目精选（实时榜单见[英文主页](README.md)与[在线导航站](https://cltstl543.github.io/awesome-rattle/)）

- **图形与独立应用**：[`Bndrwe/bob`](https://github.com/Bndrwe/bob)（1.08MB 单文件 3D 渲染引擎，比 Sculta 快 4.3 倍）、[`RitOnchain/opentick`](https://github.com/RitOnchain/opentick)（8MB 内存开源 TradingView 平替）、[`Bndrwe/andrewframes`](https://github.com/Bndrwe/andrewframes)（纯 Rattle 重写 HyperFrames，提速 77%）、[`ShuaixinHuang/sculta-rattle`](https://github.com/ShuaixinHuang/sculta-rattle)（Rattle + MCP 3D 建模）
- **Mac / Apple Silicon 移植与编译器**：[`jiayaoqijia/rattle-arm`](https://github.com/jiayaoqijia/rattle-arm)、[`punnerud/rattle`](https://github.com/punnerud/rattle)、[`RattleSolana/rattlec`](https://github.com/RattleSolana/rattlec)
- **迁移工具与 Web 框架**：[`fatihuzuntas/rattle-anything`](https://github.com/fatihuzuntas/rattle-anything)（自动把现有代码迁移到 Rattle 并证契约）、[`boracomet/rattly`](https://github.com/boracomet/rattly)（类 Gin Web 框架）
- **公链内核、虚拟机与基准对比**：[`aeyakovenko/percolator-antt`](https://github.com/aeyakovenko/percolator-antt)、[`BastianMIllan/rattlesnake`](https://github.com/BastianMIllan/rattlesnake)、[`jiayaoqijia/eth-rattle`](https://github.com/jiayaoqijia/eth-rattle)、[`bebuu-998/rust-vs-rattle-bfs`](https://github.com/bebuu-998/rust-vs-rattle-bfs)

---

欢迎提 PR 提交你的 Rattle / AnTT 项目（或等我们的 Actions 机器人每 12 小时自动收录 5★ 以上新库）。觉得这份实时索引有用，欢迎点颗 **★ Star** 收藏防走丢！
