# Prompt Injection

OppenAgent can automatically inject system prompts into your agents as they start. This is crucial for orchestrating a swarm where different quadrants handle different domains.

## Injection Modes

Configured via `prompt.injection_mode` in `default.yaml`.

1. **Prepend**: Pipes the prompt into the agent (e.g., `echo "Prompt" | grok`).
2. **Append**: Passes the prompt as an argument (e.g., `grok "Prompt"`).
3. **Replace**: Replaces the command entirely with the prompt string.

## Templates

We provide built-in templates in `config/prompts/injection-templates/`:
- `backend-focus.md`
- `frontend-focus.md`
- `devops-focus.md`
- `security-audit.md`

You can load these via the WebUI or copy their contents into your config overrides.
