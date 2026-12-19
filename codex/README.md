# Codex CLI

1. Add the lines from [`config.toml`](config.toml) to `~/.codex/config.toml`.
2. Set the key and start Codex:

```
# macOS / Linux
export AI_FROM_U_API_KEY="your-key"
codex

# Windows PowerShell
$env:AI_FROM_U_API_KEY = "your-key"
codex
```

Codex prints `provider: aifromu` and `model: sol-6.2` in its header.

On Codex CLI 0.179.0 and later, `/model` lists all AI From U models with a short description, and the "Model metadata not found" warning does not appear. No catalogue file is needed.

Full guide: https://aifromu.com/blog/codex-cli-custom-provider
