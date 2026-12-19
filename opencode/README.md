# OpenCode

Tested on OpenCode 2.6.4. Model discovery for custom providers needs OpenCode 2.6.0 or later.

1. Put [`opencode.json`](opencode.json) in your project folder, or in `~/.config/opencode/opencode.json` for every project.
2. Set the key and start OpenCode:

```
# macOS / Linux
export AI_FROM_U_API_KEY="your-key"
opencode

# Windows PowerShell
$env:AI_FROM_U_API_KEY = "your-key"
opencode
```

3. Pick a model with `/models`. With `discovery` on, OpenCode reads the IDs from `/v1/models` and refreshes them every 10 minutes, so new models show up by themselves.

Run one prompt without the TUI:

```
opencode run -m aifromu/sol-6.2 "Explain what this repository does"
```

Full guide: https://aifromu.com/blog/opencode-custom-provider
