import { spawn } from 'child_process';
import os from 'os';

const args = process.argv.slice(2);
const WINDOWS = parseInt(args[0]) || 4;
const TABS = parseInt(args[1]) || 10;
const WORKSPACE = args[2] || process.cwd();
const CMD = args[3] || 'grok';

console.log("☢️ OppenAgent Initializing...");

if (os.platform() === 'win32') {
  for (let w = 1; w <= WINDOWS; w++) {
    let wtArgs = ['-w', '-1'];
    for (let t = 0; t < TABS; t++) {
      wtArgs.push('nt', '-d', WORKSPACE, 'cmd', '/k', CMD);
      if (t < TABS - 1) wtArgs.push(';');
    }
    spawn('wt', wtArgs, { detached: true, stdio: 'ignore' }).unref();
  }
} else {
  console.log("Non-Windows detected. Use bash script for tmux implementation.");
}

console.log("BOOM: Swarm deployed.");
