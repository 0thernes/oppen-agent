# ☢️ OppenAgent — Manhattan Swarm Intelligence

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![OS Support](https://img.shields.io/badge/OS-Windows%20%7C%20macOS%20%7C%20Linux-brightgreen)](#)
[![Languages](https://img.shields.io/badge/Launchers-PowerShell%20%7C%20Python%20%7C%20Bash%20%7C%20TS%20%7C%20Rust-orange)](#)

> **40 Agents. 4 Quadrants. 1 Command.**

OppenAgent is a production-grade, cross-platform AI agent swarm launcher. Built for indie developers who demand maximum parallelism and FAANG-level engineering quality, it instantly deploys a coordinated swarm of 40 AI agents (4 terminal windows × 10 tabs) across your monitors.

## 🚀 What Is OppenAgent?

OppenAgent turns your workstation into a command center. Instead of running one AI agent at a time, OppenAgent launches a true "Manhattan Project" style swarm.

*   **Multi-Agent Swarm**: Launches 4 perfectly snapped terminal windows, each running 10 tabs. That's 40 independent AI agents.
*   **50+ Agent Harnesses**: Pre-configured for Grok, Claude Code, Gemini CLI, Codex, Aider, Cursor, and 45 more.
*   **Prompt Injection**: Pre-load each agent with specific system prompts or context directly on startup.
*   **Any OS, Any Language**: Launchers written in PowerShell, Python, Bash, TypeScript (Bun), and Rust. Use what you prefer.
*   **Zero-Dependency WebUI**: An integrated static WebUI for visually configuring your swarm and generating launch scripts.

## ⚡ Quick Start

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/0thernes/OppenAgent.git
cd OppenAgent
\`\`\`

### 2. Configure Your Swarm
Edit \`config/default.yaml\` to set your preferred agent (e.g., \`grok\`), workspace path, and prompt injections. 

*Or use the WebUI to generate a custom configuration!*

### 3. Launch the Swarm

Choose your weapon:

**PowerShell (Windows native)**:
\`\`\`powershell
./launchers/powershell/oppengrok.ps1
\`\`\`

**Python (Cross-platform)**:
\`\`\`bash
python3 ./launchers/python/oppengrok.py
\`\`\`

**Bash (Linux/macOS)**:
\`\`\`bash
./launchers/bash/oppengrok.sh
\`\`\`

**TypeScript (Bun)**:
\`\`\`bash
bun run ./launchers/typescript/oppengrok.ts
\`\`\`

**Rust**:
\`\`\`bash
cd launchers/rust
cargo run
\`\`\`

## 📚 Documentation

Detailed documentation is available in the \`docs/\` directory:

- [Quickstart Guide](docs/guides/quickstart.md)
- [Customization & Configuration](docs/guides/customization.md)
- [Prompt Injection Strategies](docs/guides/prompt-injection.md)
- [Adding New Agent Harnesses](docs/guides/adding-harnesses.md)
- [Architecture Overview](docs/guides/architecture.md)
- [Folder Structures (ERM/ERD)](docs/guides/folder-structures.md)

## 🛠️ The WebUI

OppenAgent includes a stunning, zero-dependency WebUI for generating launcher scripts visually.

1. Ensure you have [Bun](https://bun.sh) installed.
2. Navigate to \`webui/\`.
3. Run \`bun run dev\` or serve the \`index.html\` file locally.
4. Configure your swarm, visually assign agents to quadrants, and click **Download Archive**.

## 🤝 Contributing

We welcome contributions from fellow indie developers! Please see our [Contributing Guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md).

## 🛡️ Security & Audit

OppenAgent is built with the **Gold Standard Code Review Framework**. See the \`audit/\` directory for our strict quality gates, security checklists, and review history. Report security vulnerabilities via our [Security Policy](SECURITY.md).

## 📄 License

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)** - see the [LICENSE](LICENSE) file for details.

---
*Created by [0thernes](https://github.com/0thernes)*
