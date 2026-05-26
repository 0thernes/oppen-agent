# Customization Guide

OppenAgent is designed to be highly customizable through `config/default.yaml` or the included WebUI generator.

## Core Settings

- `swarm.windows`: Number of terminal windows to open (1-4). Default is 4 (one for each quadrant).
- `swarm.tabs_per_window`: Number of tabs per window. Default is 10.
- `workspace.path`: The absolute path where all agents will be initialized.
- `terminal.monitor_mode`: `Primary`, `Largest`, or `Index`. Determines which monitor the swarm snaps to (Windows only).

## Per-Tab Overrides

You can configure specific windows or tabs to run different agents or prompts.

```yaml
tabs:
  - window: 1
    harness: "claude-code"
    prompt_injection: "You are the frontend architect."
  - window: 2
    harness: "grok"
    prompt_injection: "You are the backend engineer."
```

## Using the WebUI
The easiest way to customize your swarm is to use the WebUI:
1. Open `webui/index.html` in your browser.
2. Select your agents, set overrides, and click **Generate Scripts**.
3. Download the generated launcher scripts.
