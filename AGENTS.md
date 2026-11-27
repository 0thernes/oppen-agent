# AGENTS.md

Canonical instructions for every coding agent working in this repository (Codex, OpenCode, Claude Code, Gemini CLI, Antigravity, Cursor, Grok Build, Grok Bot, and others).
`CLAUDE.md`, `GEMINI.md`, `.cursor/rules/build-standard.mdc`, and `llms.txt` only point here. Edit this file, never the pointers.
This repository targets Build Standard for LLMs v1.2.0.

## Project

- Name: OppenAgent (`oppen-agent`)
- Purpose: Multi-terminal AI agent launcher prototypes (PowerShell, Python, Bash, TypeScript/Bun, Rust), 50 YAML agent-harness definitions, and a static WebUI config/script generator.
- Maintainer: Alexander Stephen Donahue (Independent Researcher, Spokane, WA, USA; ORCID `0009-0006-8168-9648`; `0_0@0thernes.art`)
- Manifest: [repo.yaml](repo.yaml)
- Version: [VERSION](VERSION) (`0.1.0`, matching [CHANGELOG.md](CHANGELOG.md), [config/default.yaml](config/default.yaml), and [CITATION.cff](CITATION.cff))
- Stack: Python 3 (`pyyaml`), PowerShell (`wt.exe`), Bash (`tmux`), TypeScript/Bun (`launchers/typescript/`, `webui/`), Rust (`launchers/rust/`), JSON Schema + YAML configs (`config/`).
- Layout:
  - `config/`: JSON schema (`schema.json`), default configuration (`default.yaml`), and 50 agent harness specs (`harnesses/*.yaml`)
  - `launchers/`: Prototype terminal launchers in `powershell/`, `python/`, `bash/`, `typescript/`, and `rust/`
  - `webui/`: Static TypeScript/HTML/CSS UI (`index.html`, `src/*.ts`, prebuilt `dist/app.js`)
  - `tests/`: Python validation script (`test_master.py`) and TypeScript config check (`test_config.ts`)
  - `docs/`: Guides (`guides/*.md`)
  - `audit/`: Historical review and audit markdown logs
  - `generate_harnesses.py`: Script used to generate harness YAML templates
- Status: Early prototype (`0.1.0`)

## Commands

Every command must work from a clean clone:

- Python integrity & launcher dry-run suite (requires `pyyaml`): `python tests/test_master.py`
- TypeScript config/harness validation (Bun): `bun run tests/test_config.ts`
- Rust launcher compile check: `cargo check --manifest-path launchers/rust/Cargo.toml`
- Python launcher help check: `python launchers/python/oppengrok.py --help`

## Hard rules

- R1. Nothing may gate, block, or slow a commit or push. No branch protection, no required status checks, no commit or tag signing requirements, no git hooks (`pre-commit`, `pre-push`, `commit-msg`), no push protection, no merge queues, and no coverage, lint, SAST, or SBOM requirement that fails or blocks anything; those tools may only report.
- R2. Commit and push straight to `main`. No pull requests and no feature branches. Fixes for failing checks are follow-up commits to `main`.
- R3. CI is informational. CI reports results on every push. A red CI run is a finding to fix, never a barrier.
- R4. Banned tools and files. No Dependabot or Renovate auto-PRs, no PR templates, no CodeRabbit, no Copilot review or `.github/copilot-instructions.md`, no `FUNDING` file unless the owner asks.
- R5. One-person lean, not corporate. Prefer one file over a framework, one command over a checklist, plain text over portals.
- R6. Never fabricate. Every claim, number, badge, screenshot, and test result must come from a real run of the current code. Unverified means labeled unverified.
- R7. Classify every finding as exactly one of: `bug`, `error`, `issue`, `problem`, `concern`, `dilemma`, `conflict`, `gap`, `hole`, `blindspot`.
- R8. Precedence when rules collide: owner's explicit instruction, then these hard rules, then Build Standard v1.2.0 items, then ecosystem conventions.

## Key project docs

- [README.md](README.md): project overview, quick start, launchers, WebUI
- [CLAIMS.md](CLAIMS.md): verifiable claims mapped to commands, tests, and falsification criteria
- [LIMITATIONS.md](LIMITATIONS.md): explicit prototype gaps and literal-versus-metaphor distinctions
- [REPLICATION.md](REPLICATION.md): step-by-step clean-clone verification commands
- [SECURITY.md](SECURITY.md): supported versions and vulnerability reporting
- [LICENSE](LICENSE): GNU Affero General Public License v3.0 (AGPL-3.0)

## Known traps

- Do not hardcode machine-specific paths like `Z:\[Vibe Coded (AI)]\...` or `Z:\Orca\...` in tests or scripts; `tests/test_master.py` and `tests/test_config.ts` now resolve paths relative to `__file__` / `import.meta.url`.
- Running launchers without `--help` actually spawns Windows Terminal (`wt.exe`) or `tmux` windows/tabs; never run launchers live during automated tests.
- Several README capabilities (YAML parsing in launchers, Win32 window snapping, prompt injection, non-Windows support in Python/TS/Rust launchers) are not yet wired into the launcher implementations — see [LIMITATIONS.md](LIMITATIONS.md) before making claims.
