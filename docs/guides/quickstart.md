# Quickstart Guide

Get your swarm running in 5 minutes.

## Prerequisites
1. **Git** installed on your system.
2. **Terminal Emulator**: Windows Terminal (Windows), iTerm2 (macOS), or tmux (Linux).
3. **Agent CLI**: At least one AI agent CLI installed (e.g., `grok`, `claude`, or `gemini`).

## 1. Clone the Repository
```bash
git clone https://github.com/0thernes/OppenAgent.git
cd OppenAgent
```

## 2. Configure Your Swarm
Edit `config/default.yaml` to set your target workspace and default agent harness.

```yaml
workspace:
  path: "/path/to/your/code"
agent:
  harness: "grok"
```

## 3. Launch
Run the launcher for your platform:

- **Windows**: `.\launchers\powershell\oppengrok.ps1`
- **macOS/Linux**: `./launchers/bash/oppengrok.sh`

## 4. Verify
You should see 4 windows snap to your screen quadrants, each containing 10 tabs running your selected AI agent. Boom. Swarm deployed.
