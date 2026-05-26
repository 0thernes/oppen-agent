export interface AgentHarness {
  id: string;
  name: string;
  provider: string;
  command: string;
  description: string;
  type: 'cli' | 'local' | 'editor';
  tags: string[];
}

export function initHarnesses(): AgentHarness[] {
  // Mocking the 50 harnesses for the WebUI interface
  return [
    { id: 'grok', name: 'Grok CLI', provider: 'xAI', command: 'grok', description: 'xAI Grok terminal interface for building.', type: 'cli', tags: ['fast', 'cli'] },
    { id: 'claude-code', name: 'Claude Code', provider: 'Anthropic', command: 'claude', description: 'Anthropic Claude Code CLI.', type: 'cli', tags: ['smart', 'cli'] },
    { id: 'gemini-cli', name: 'Gemini CLI', provider: 'Google', command: 'gemini', description: 'Google Gemini CLI interface.', type: 'cli', tags: ['google', 'cli'] },
    { id: 'codex', name: 'Codex CLI', provider: 'OpenAI', command: 'codex', description: 'OpenAI Codex for code generation.', type: 'cli', tags: ['openai', 'cli'] },
    { id: 'aider', name: 'Aider', provider: 'Paul Gauthier', command: 'aider', description: 'AI pair programming in your terminal.', type: 'cli', tags: ['pair', 'git'] },
    { id: 'cursor', name: 'Cursor Agent', provider: 'Cursor', command: 'cursor --agent', description: 'Cursor AI IDE agent mode.', type: 'editor', tags: ['ide', 'editor'] },
    { id: 'ollama', name: 'Ollama', provider: 'Ollama', command: 'ollama run llama3', description: 'Run local open-source models.', type: 'local', tags: ['local', 'free'] },
    { id: 'cline', name: 'Cline', provider: 'VS Code', command: 'cline', description: 'Autonomous coding agent for VS Code.', type: 'editor', tags: ['vscode', 'agent'] },
    { id: 'bolt', name: 'Bolt.new', provider: 'StackBlitz', command: 'bolt', description: 'Browser-based web development AI.', type: 'cli', tags: ['web', 'fast'] },
    { id: 'devin', name: 'Devin', provider: 'Cognition', command: 'devin', description: 'Autonomous software engineer.', type: 'cli', tags: ['autonomous', 'agent'] }
    // Note: The rest of the 50 harnesses would be dynamically loaded from config/harnesses in a real Node/Bun backend setup.
    // For this static WebUI MVP, we bundle a representative subset to demonstrate UI functionality.
  ];
}
