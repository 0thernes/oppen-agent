# Limitations

Honest limits of OppenAgent (`0.1.0` early prototype). Overclaiming costs more credibility than any limitation. (Build Standard B41.)

## Not implemented / not tested

- **Launchers do not parse `config/default.yaml` or `config/harnesses/*.yaml`:** Despite docstrings/README descriptions, `oppengrok.ps1` hardcodes `$cfgWorkspace = "Z:\Orca\Workspaces\Stress Test Agents Maxxxing"`, `$cfgWindows = 4`, `$cfgTabs = 10`, `$cfgCommand = "grok"`; the Python, TypeScript, Bash, and Rust launchers take positional/flag CLI arguments only and ignore YAML files.
- **No actual window-quadrant snapping:** `oppengrok.ps1` defines Win32 `SetWindowPos` and `FindWindow` via `Add-Type`, but never invokes them. The other launchers spawn Windows Terminal (`wt`) or `tmux` without monitor geometry snapping.
- **No prompt injection in any launcher:** `config/default.yaml` defines `prompt.system_prompt` and `prompt.injection_mode`, but none of the five launchers read or inject prompts into spawned terminals.
- **Non-Windows execution is stubbed in Python, TypeScript, and Rust launchers:** On macOS/Linux, `oppengrok.py`, `oppengrok.ts`, and `launchers/rust/src/main.rs` print a placeholder message telling the user to use `launchers/bash/oppengrok.sh` (`tmux`). Only `oppengrok.sh` spawns panes on POSIX systems.
- **No live terminal-spawning integration test:** Tests verify YAML/JSON syntax, `--help`, PowerShell AST parsing, Rust compilation, and `webui/dist/app.js` existence; they do not spawn `wt.exe` or `tmux` or test WebUI interactions in a browser.
- **No GitHub Actions CI workflow yet:** Verification is currently local-only.
- **Harness count is exactly 50, not "50+":** `config/harnesses/` contains 50 YAML files (`tests/test_master.py` asserts `len(harnesses) == 50`).

## Platforms

| OS | Status |
|---|---|
| Windows | Config/AST/CLI dry-run and Rust `cargo check` tested locally on Windows x64 (Python 3.12, Bun 1.3.14, Cargo); live `wt.exe` swarm launch not run in automated tests |
| Linux | Untested; Bash launcher requires `tmux`, Python/TS/Rust launchers print stub messages |
| macOS | Untested; Bash launcher requires `tmux`, Python/TS/Rust launchers print stub messages |

## Sample sizes and statistics

No statistical claims.

## Literal versus metaphor

| Term used in README | Literal meaning in current 0.1.0 code | Metaphor or aspirational claim? |
|---|---|---|
| "Production-grade / FAANG-level engineering quality" | Early `0.1.0` prototype with minimal launcher scripts and 50 YAML templates | **Marketing exaggeration / aspirational** — not production-hardened |
| "Manhattan Swarm Intelligence / coordinated swarm" | Spawns `windows x tabs` independent terminal tabs running a CLI command | No inter-agent messaging, shared state, or coordination layer exists |
| "4 perfectly snapped terminal windows" | Spawns 4 `wt.exe` windows (or `tmux` windows) | Quadrant snapping is **not wired up** in `oppengrok.ps1` or other launchers |
| "50+ Agent Harnesses" | Exactly 50 YAML files in `config/harnesses/` | Generated catalog templates; launchers do not load them automatically |
| "Prompt Injection" | Schema fields in `config/default.yaml` and WebUI form controls | Not executed by the five terminal launcher scripts |

## Known bugs fixed & open issues

- **Fixed (2026-11-27):** `tests/test_master.py` and `tests/test_config.ts` previously hardcoded a non-existent Windows directory (`Z:\[Vibe Coded (AI)]\GROK BUILD\OppenAgent`), causing both test files to fail on any clean clone. Both now resolve the repository root dynamically.
- **Open:** `launchers/powershell/oppengrok.ps1` and `config/default.yaml` still contain a machine-specific default workspace string (`Z:\Orca\Workspaces\Stress Test Agents Maxxxing`) unless overridden by `-Workspace`.

## Corrections to past claims

- **2026-11-27:** Documented unimplemented launcher claims honestly in `CLAIMS.md` and `LIMITATIONS.md`, fixed hardcoded test paths in `tests/test_master.py` and `tests/test_config.ts`, and removed R4-banned `.github/PULL_REQUEST_TEMPLATE.md`.
