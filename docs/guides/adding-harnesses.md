# Adding New Harnesses

A "Harness" is a YAML file that tells OppenAgent how to launch and interact with a specific AI agent CLI.

## Harness File Structure
Harness files live in `config/harnesses/`. Here is an example:

```yaml
harness:
  name: "My Custom Agent"
  id: "my-custom-agent"
  command: "my-agent-cli --run"
  description: "A custom internal AI agent."
  platforms:
    windows: true
    macos: true
    linux: true
  model:
    provider: "Custom"
    supports_custom_model: false
```

## Required Fields
- `name`: Display name.
- `id`: Kebab-case identifier. This is what you put in `default.yaml`.
- `command`: The exact CLI command used to start the agent.

## Submitting a Harness
If you've created a harness for a popular agent that we don't support yet, please open a PR to add it to the repository!
