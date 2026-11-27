# Replication protocol

How anyone can reproduce the verified config, AST, CLI dry-run, and Rust compile checks of OppenAgent (`0.1.0`) on a clean clone. (Build Standard B43, B44.)

## Requirements

- Hardware: Any standard CPU, >= 512 MB RAM.
- OS: Windows (for PowerShell AST check + Python/Bun/Rust checks); Linux/macOS can run Python (skips PowerShell AST if `pwsh` absent), Bun, and Rust checks.
- Toolchain: Python 3.10+ with `pyyaml`, Bun (for `tests/test_config.ts`), Rust / Cargo (for `launchers/rust`), PowerShell (`pwsh` or Windows PowerShell for AST parse check).

## Steps

```bash
git clone https://github.com/0thernes/oppen-agent.git
cd oppen-agent
python -m pip install pyyaml
python tests/test_master.py
bun run tests/test_config.ts
cargo check --manifest-path launchers/rust/Cargo.toml
```

## Expected results

| Command | Expected outcome | Tolerance | Typical runtime |
|---|---|---|---|
| `python tests/test_master.py` | Validates `config/schema.json`, `config/default.yaml`, 50 YAML harnesses, `oppengrok.py --help`, PowerShell AST, and `webui/dist/app.js`; prints `[SUCCESS] ALL MASTERPIECE TESTS PASSED`, exit 0 | Exact | ~1 s |
| `bun run tests/test_config.ts` | Prints `default.yaml syntax OK` and `All 50 harnesses validated successfully.`, exit 0 | Exact | < 1 s |
| `cargo check --manifest-path launchers/rust/Cargo.toml` | Compiles `launchers/rust` with exit 0 | Exact | < 2 s |

## Reporting

Open an issue using `.github/ISSUE_TEMPLATE/bug_report.md` with your OS, tool versions, and exact command output, classified as `bug`, `error`, or `problem`.

## Replication log

| Date | Who (person or independent agent) | Machine and OS | Version | Outcome | Link |
|---|---|---|---|---|---|
| 2026-11-27 | Automated hardening audit agent | Windows x64, Python 3.12 (PyYAML 6.0.3), Bun 1.3.14, Cargo | 0.1.0 | Pass (after fixing hardcoded repo path bug in `tests/test_master.py` and `tests/test_config.ts`): Python suite OK, Bun 50-harness check OK, Rust `cargo check` OK | `tests/test_master.py`, `tests/test_config.ts` |
