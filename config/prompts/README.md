# Prompt Injections

This directory contains system prompts and injection templates for OppenAgent.

## How it works
Prompt injections allow you to pre-load each agent tab with specific instructions on startup.

- **Prepend**: `echo "Prompt" | agent`
- **Append**: `agent "Prompt"`
- **Replace**: `agent-with-different-args`

## Customizing
Edit the templates in `injection-templates/` or create your own. Reference them in your `config/default.yaml` overrides section.
