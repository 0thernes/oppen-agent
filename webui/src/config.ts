export interface SwarmConfig {
  windows: number;
  tabsPerWindow: number;
  workspace: string;
  monitorMode: string;
  defaultHarness: string;
  systemPrompt: string;
  injectionMode: string;
  overrides: Record<number, WindowOverride>; // Key is 1-indexed window number
}

export interface WindowOverride {
  harness?: string;
  workspace?: string;
  prompt?: string;
}

export function initConfig(): SwarmConfig {
  // Default configuration
  const config: SwarmConfig = {
    windows: 4,
    tabsPerWindow: 10,
    workspace: 'Z:\\Orca\\Workspaces\\Stress Test Agents Maxxxing',
    monitorMode: 'Largest',
    defaultHarness: 'grok',
    systemPrompt: '',
    injectionMode: 'prepend',
    overrides: {}
  };

  // Allow loading from localStorage if we had persistence, but keeping it simple for now.
  return config;
}
