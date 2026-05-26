# System Architecture

OppenAgent is designed around a hyper-parallel launcher architecture.

## How it Works

1. **Config Resolution**: The launcher reads `config/default.yaml` and any CLI argument overrides.
2. **Terminal Adapters**: 
   - On Windows, it leverages `wt.exe` (Windows Terminal) with zero-width character markers for Win32 API window snapping.
   - On Linux/macOS, it uses `tmux` as a universal fallback, or native AppleScript for iTerm2.
3. **Process Spawning**: The launcher calculates the quadrant layout, spawns the main windows, and then iteratively opens tabs within those windows.
4. **Command Execution**: Inside each tab, the specified Agent Harness command is executed, optionally preceded by Prompt Injection formatting.

## The WebUI

The WebUI (`webui/`) is a zero-dependency static application built with Bun, TypeScript, and Vanilla CSS. It parses the config schema and provides a visual interface to manipulate the JSON structure, which is then parsed by the `generator.ts` to output native launcher scripts dynamically in the browser.
