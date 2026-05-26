import type { SwarmConfig } from './config.js';
import type { AgentHarness } from './harness.js';

export function initGenerator(config: SwarmConfig, harnesses: AgentHarness[]) {
  
  function getCommandForWindow(win: number): string {
    const override = config.overrides[win];
    const harnessId = override?.harness || config.defaultHarness;
    const harness = harnesses.find(h => h.id === harnessId);
    let cmd = harness?.command || 'grok';

    // Apply prompt injection if provided
    let prompt = override?.prompt || config.systemPrompt;
    if (prompt) {
       // Escape quotes for bash/ps
       const safePrompt = prompt.replace(/"/g, '\\"');
       if (config.injectionMode === 'prepend') {
         cmd = `echo "${safePrompt}" | ${cmd}`;
       } else if (config.injectionMode === 'append') {
         cmd = `${cmd} "${safePrompt}"`;
       } else if (config.injectionMode === 'replace') {
         cmd = safePrompt;
       }
    }
    return cmd;
  }

  function generatePowerShell(): string {
    return `# ============================================================
# OppenAgent Launcher - PowerShell
# ${config.windows} Windows | ${config.tabsPerWindow} Tabs | ${config.windows * config.tabsPerWindow} Agents
# ============================================================

$workspace = "${config.workspace}"
$windowCount = ${config.windows}
$tabsPerWindow = ${config.tabsPerWindow}
$monitorMode = "${config.monitorMode}"

Write-Host "☢️ OppenAgent Initializing..." -ForegroundColor Green

$invisibleWindowMarkers = @(
    [string][char]0x200B, [string][char]0x200C, 
    [string][char]0x200D, [string][char]0x2060
)

# [Interop definitions omitted for brevity in preview]

$quadrants = @("TopLeft", "TopRight", "BottomLeft", "BottomRight")

for ($w = 1; $w -le $windowCount; $w++) {
    $windowTag = $invisibleWindowMarkers[$w - 1]
    $tabCommands = @()
    
    # Logic for window $w
    ${[1,2,3,4].map(w => `if ($w -eq ${w}) { $cmd = '${getCommandForWindow(w)}' }`).join('\n    ')}

    for ($t = 1; $t -le $tabsPerWindow; $t++) {
        $tabTitle = "☢️ OPPENGROK 💥$windowTag"
        $tabCommands += "nt --title \`"$tabTitle\`" --suppressApplicationTitle -d \`"$workspace\`" cmd /k $cmd"
    }

    $wtArgs = "-w -1 " + ($tabCommands -join " ; ")
    Write-Host "Spawning Window $w..."
    Start-Process -FilePath "wt.exe" -ArgumentList $wtArgs
    
    # [Snapping logic omitted for preview brevity]
}

Write-Host "BOOM: Swarm deployed." -ForegroundColor Green
`;
  }

  function generateBash(): string {
    return `#!/usr/bin/env bash
# ============================================================
# OppenAgent Launcher - Bash (tmux fallback)
# ${config.windows} Windows | ${config.tabsPerWindow} Tabs
# ============================================================

WORKSPACE="${config.workspace}"
echo -e "\\e[32m☢️ OppenAgent Initializing...\\e[0m"

# Tmux implementation as a cross-platform fallback
tmux new-session -s oppenagent -d

for w in $(seq 1 ${config.windows}); do
  tmux new-window -t oppenagent:$w -n "Window-$w"
  
  # Agent Command
  case $w in
    1) CMD='${getCommandForWindow(1)}' ;;
    2) CMD='${getCommandForWindow(2)}' ;;
    3) CMD='${getCommandForWindow(3)}' ;;
    4) CMD='${getCommandForWindow(4)}' ;;
  esac

  for t in $(seq 1 ${config.tabsPerWindow}); do
    if [ $t -eq 1 ]; then
      tmux send-keys -t oppenagent:$w "cd \\"$WORKSPACE\\" && $CMD" C-m
    else
      tmux split-window -h -t oppenagent:$w
      tmux select-layout -t oppenagent:$w tiled
      tmux send-keys -t oppenagent:$w "cd \\"$WORKSPACE\\" && $CMD" C-m
    fi
  done
done

echo -e "\\e[32mBOOM: Swarm deployed. Attach with: tmux attach-session -t oppenagent\\e[0m"
`;
  }

  function generatePython(): string {
    return `#!/usr/bin/env python3
# ============================================================
# OppenAgent Launcher - Python
# ============================================================
import os
import sys
import platform
import subprocess

WINDOWS = ${config.windows}
TABS = ${config.tabsPerWindow}
WORKSPACE = "${config.workspace}"

def get_command(window_idx):
    cmds = {
        1: '${getCommandForWindow(1)}',
        2: '${getCommandForWindow(2)}',
        3: '${getCommandForWindow(3)}',
        4: '${getCommandForWindow(4)}'
    }
    return cmds.get(window_idx, '${getCommandForWindow(1)}')

print("☢️ OppenAgent Initializing...")

system = platform.system()
if system == 'Windows':
    for w in range(1, WINDOWS + 1):
        cmd = get_command(w)
        tab_args = ["nt", "-d", WORKSPACE, "cmd", "/k", cmd]
        wt_args = ["wt", "-w", "-1"]
        for t in range(TABS):
            wt_args.extend(tab_args)
            if t < TABS - 1:
                wt_args.append(";")
        subprocess.Popen(wt_args)
else:
    print("Fallback to shell implementation for non-Windows.")

print("BOOM: Swarm deployed.")
`;
  }

  function generateTypeScript(): string {
    return `// ============================================================
// OppenAgent Launcher - Bun TypeScript
// ============================================================
import { spawn } from 'child_process';
import os from 'os';

const WINDOWS = ${config.windows};
const TABS = ${config.tabsPerWindow};
const WORKSPACE = "${config.workspace}";

console.log("☢️ OppenAgent Initializing...");

const getCommand = (w: number) => {
  const cmds: Record<number, string> = {
    1: '${getCommandForWindow(1)}',
    2: '${getCommandForWindow(2)}',
    3: '${getCommandForWindow(3)}',
    4: '${getCommandForWindow(4)}'
  };
  return cmds[w] || cmds[1];
};

if (os.platform() === 'win32') {
  for (let w = 1; w <= WINDOWS; w++) {
    const cmd = getCommand(w);
    let wtArgs = ['-w', '-1'];
    for (let t = 0; t < TABS; t++) {
      wtArgs.push('nt', '-d', WORKSPACE, 'cmd', '/k', cmd);
      if (t < TABS - 1) wtArgs.push(';');
    }
    spawn('wt', wtArgs, { detached: true, stdio: 'ignore' }).unref();
  }
}

console.log("BOOM: Swarm deployed.");
`;
  }

  function generateRust(): string {
    return `// ============================================================
// OppenAgent Launcher - Rust (Cargo main.rs)
// ============================================================
use std::process::Command;

fn main() {
    println!("☢️ OppenAgent Initializing...");

    let windows = ${config.windows};
    let tabs = ${config.tabsPerWindow};
    let workspace = "${config.workspace}";

    let get_cmd = |w| match w {
        1 => "${getCommandForWindow(1)}",
        2 => "${getCommandForWindow(2)}",
        3 => "${getCommandForWindow(3)}",
        _ => "${getCommandForWindow(4)}"
    };

    if cfg!(target_os = "windows") {
        for w in 1..=windows {
            let cmd = get_cmd(w);
            let mut args = vec!["-w".to_string(), "-1".to_string()];
            
            for t in 0..tabs {
                args.push("nt".to_string());
                args.push("-d".to_string());
                args.push(workspace.to_string());
                args.push("cmd".to_string());
                args.push("/k".to_string());
                args.push(cmd.to_string());
                if t < tabs - 1 {
                    args.push(";".to_string());
                }
            }
            
            Command::new("wt")
                .args(&args)
                .spawn()
                .expect("Failed to spawn wt");
        }
    }

    println!("BOOM: Swarm deployed.");
}
`;
  }

  function generateYaml(): string {
    return `# OppenAgent Exported Configuration
oppenagent:
  version: "0.1.0"
  swarm:
    windows: ${config.windows}
    tabs_per_window: ${config.tabsPerWindow}
  workspace:
    path: "${config.workspace}"
  terminal:
    monitor_mode: "${config.monitorMode}"
  agent:
    harness: "${config.defaultHarness}"
  prompt:
    system_prompt: "${config.systemPrompt}"
    injection_mode: "${config.injectionMode}"
`;
  }

  return {
    generateScript(lang: string) {
      switch(lang) {
        case 'powershell': return generatePowerShell();
        case 'python': return generatePython();
        case 'bash': return generateBash();
        case 'typescript': return generateTypeScript();
        case 'rust': return generateRust();
        case 'yaml': return generateYaml();
        default: return '// Language not supported in preview';
      }
    }
  };
}
