# Contributing to OppenAgent

First off, thank you for considering contributing to OppenAgent! This project is maintained by a solo developer (@0thernes), but community contributions are highly valued.

## Development Workflow

1. Fork the repo and create your branch from `main`.
2. If you've added code that should be tested, add tests.
3. Ensure the test suite passes.
4. Update the documentation.
5. Make sure your code conforms to our linting and formatting standards (check `.editorconfig`).
6. Submit a Pull Request.

## Adding a New Agent Harness

We aim to support as many AI agents as possible! To add a new one:
1. Create a new `.yaml` file in `config/harnesses/` following the existing format.
2. Ensure you provide accurate installation instructions and commands.
3. Update the `webui/src/harness.ts` file to include the new agent for the WebUI interface.
4. Submit a PR titled `feat(harness): Add support for [Agent Name]`.

## Reporting Bugs

Please use the provided Issue Template for bug reports. Provide as much detail as possible, including OS, launcher used, and agent harness.

## Pull Request Process

1. Update the README.md or docs with details of changes, if applicable.
2. Link any related issues in your PR description.
3. The maintainer will review your PR as soon as possible.
