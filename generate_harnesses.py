import os
import json

harnesses = [
    {"id": "grok", "name": "Grok CLI", "command": "grok", "provider": "xAI", "description": "xAI Grok terminal interface."},
    {"id": "claude-code", "name": "Claude Code", "command": "claude", "provider": "Anthropic", "description": "Anthropic Claude Code CLI."},
    {"id": "gemini-cli", "name": "Gemini CLI", "command": "gemini", "provider": "Google", "description": "Google Gemini CLI interface."},
    {"id": "codex", "name": "Codex CLI", "command": "codex", "provider": "OpenAI", "description": "OpenAI Codex for code generation."},
    {"id": "aider", "name": "Aider", "command": "aider", "provider": "Paul Gauthier", "description": "AI pair programming in your terminal."},
    {"id": "continue", "name": "Continue.dev", "command": "continue", "provider": "Continue", "description": "Open-source autopilot for VS Code/JetBrains."},
    {"id": "cursor-agent", "name": "Cursor Agent", "command": "cursor --agent", "provider": "Cursor", "description": "Cursor AI IDE agent mode."},
    {"id": "windsurf", "name": "Windsurf", "command": "windsurf", "provider": "Codeium", "description": "Codeium Windsurf IDE agent."},
    {"id": "cline", "name": "Cline", "command": "cline", "provider": "VS Code", "description": "Autonomous coding agent for VS Code."},
    {"id": "roo-code", "name": "Roo Code", "command": "roo", "provider": "Roo", "description": "Roo Code agent."},
    {"id": "copilot-cli", "name": "Copilot CLI", "command": "github-copilot-cli", "provider": "GitHub", "description": "GitHub Copilot CLI."},
    {"id": "open-interpreter", "name": "Open Interpreter", "command": "interpreter", "provider": "Killian Lucas", "description": "Open Interpreter."},
    {"id": "autogpt", "name": "AutoGPT", "command": "autogpt", "provider": "Significant Gravitas", "description": "AutoGPT."},
    {"id": "crewai", "name": "CrewAI", "command": "crewai run", "provider": "CrewAI", "description": "CrewAI framework."},
    {"id": "langchain-agent", "name": "LangChain Agent", "command": "langchain exec", "provider": "LangChain", "description": "LangChain Agent."},
    {"id": "ollama", "name": "Ollama", "command": "ollama run llama3", "provider": "Ollama", "description": "Ollama local models."},
    {"id": "lmstudio", "name": "LM Studio", "command": "lms", "provider": "LM Studio", "description": "LM Studio CLI."},
    {"id": "jan", "name": "Jan.ai", "command": "jan run", "provider": "Jan", "description": "Jan.ai local models."},
    {"id": "msty", "name": "Msty", "command": "msty", "provider": "Msty", "description": "Msty local models."},
    {"id": "text-gen-webui", "name": "Text Gen WebUI", "command": "text-generation-webui", "provider": "Oobabooga", "description": "Text Gen WebUI."},
    {"id": "koboldcpp", "name": "KoboldCpp", "command": "koboldcpp", "provider": "Kobold", "description": "KoboldCpp."},
    {"id": "tabby", "name": "Tabby", "command": "tabby", "provider": "TabbyML", "description": "Tabby self-hosted."},
    {"id": "void-editor", "name": "Void Editor", "command": "void", "provider": "Void", "description": "Void Editor."},
    {"id": "zed-agent", "name": "Zed AI", "command": "zed", "provider": "Zed", "description": "Zed AI."},
    {"id": "plandex", "name": "Plandex", "command": "plandex", "provider": "Plandex", "description": "Plandex terminal AI."},
    {"id": "sweep", "name": "Sweep AI", "command": "sweep", "provider": "Sweep", "description": "Sweep AI."},
    {"id": "devin", "name": "Devin", "command": "devin", "provider": "Cognition", "description": "Devin AI software engineer."},
    {"id": "smol-developer", "name": "Smol Developer", "command": "smol", "provider": "Smol", "description": "Smol Developer."},
    {"id": "gpt-engineer", "name": "GPT Engineer", "command": "gpt-engineer", "provider": "Anton Osika", "description": "GPT Engineer."},
    {"id": "mentat", "name": "Mentat", "command": "mentat", "provider": "AbanteAI", "description": "Mentat AI coding assistant."},
    {"id": "rawdog", "name": "Rawdog", "command": "rawdog", "provider": "Rawdog", "description": "Rawdog CLI."},
    {"id": "fabric", "name": "Fabric", "command": "fabric", "provider": "Daniel Miessler", "description": "Fabric AI prompts."},
    {"id": "goose", "name": "Goose", "command": "goose", "provider": "Block", "description": "Goose developer agent."},
    {"id": "aide", "name": "Aide", "command": "aide", "provider": "CodeStory", "description": "Aide editor."},
    {"id": "bolt", "name": "Bolt.new", "command": "bolt", "provider": "StackBlitz", "description": "Bolt.new web AI."},
    {"id": "lovable", "name": "Lovable", "command": "lovable", "provider": "Lovable.dev", "description": "Lovable.dev."},
    {"id": "v0", "name": "v0", "command": "v0", "provider": "Vercel", "description": "Vercel v0 CLI."},
    {"id": "replit-agent", "name": "Replit Agent", "command": "replit", "provider": "Replit", "description": "Replit Agent."},
    {"id": "amazon-q", "name": "Amazon Q", "command": "q", "provider": "Amazon", "description": "Amazon Q Developer."},
    {"id": "codeium", "name": "Codeium", "command": "codeium", "provider": "Codeium", "description": "Codeium CLI."},
    {"id": "supermaven", "name": "Supermaven", "command": "supermaven", "provider": "Supermaven", "description": "Supermaven CLI."},
    {"id": "sourcegraph-cody", "name": "Sourcegraph Cody", "command": "cody", "provider": "Sourcegraph", "description": "Sourcegraph Cody CLI."},
    {"id": "tabnine", "name": "Tabnine", "command": "tabnine", "provider": "Tabnine", "description": "Tabnine CLI."},
    {"id": "phind", "name": "Phind", "command": "phind", "provider": "Phind", "description": "Phind CLI."},
    {"id": "blackbox", "name": "Blackbox", "command": "blackbox", "provider": "Blackbox AI", "description": "Blackbox AI CLI."},
    {"id": "pieces", "name": "Pieces", "command": "pieces", "provider": "Pieces", "description": "Pieces for Developers."},
    {"id": "double", "name": "Double", "command": "double", "provider": "Double", "description": "Double AI pair programmer."},
    {"id": "greptile", "name": "Greptile", "command": "greptile", "provider": "Greptile", "description": "Greptile CLI."},
    {"id": "bloop", "name": "Bloop", "command": "bloop", "provider": "Bloop", "description": "Bloop semantic search."},
    {"id": "llama-cpp", "name": "llama.cpp", "command": "llama-cli", "provider": "Georgi Gerganov", "description": "llama.cpp local inference."}
]

out_dir = r"Z:\[Vibe Coded (AI)]\GROK BUILD\OppenAgent\config\harnesses"
os.makedirs(out_dir, exist_ok=True)

for h in harnesses:
    yaml_content = f"""# Agent Harness: {h['name']}
harness:
  name: "{h['name']}"
  id: "{h['id']}"
  command: "{h['command']}"
  args: []
  install: "echo 'See documentation for install instructions.'"
  website: "https://google.com/search?q={h['name'].replace(' ', '+')}"
  description: "{h['description']}"
  
  platforms:
    windows: true
    macos: true
    linux: true
  
  capabilities:
    subagents: false
    code_editing: true
    terminal_access: true
    web_browsing: false
    file_system: true
  
  model:
    provider: "{h['provider']}"
    default_model: "default"
    supports_custom_model: true
  
  notes: ""
"""
    
    with open(os.path.join(out_dir, f"{h['id']}.yaml"), "w", encoding="utf-8") as f:
        f.write(yaml_content)

print(f"Generated {len(harnesses)} harness files in {out_dir}/")
