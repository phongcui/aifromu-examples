# AI From U examples

Copy-paste setups for using an [AI From U](https://aifromu.com) key with coding agents, SDKs and automation tools.

AI From U is an OpenAI-compatible API: one key, one base URL, fixed-price prepaid credit plans.

```
Base URL:  https://api.aifromu.com/v1
Key:       export AI_FROM_U_API_KEY="your-key"
Models:    GET https://api.aifromu.com/v1/models
```

| Folder | What it sets up |
|---|---|
| [`opencode/`](opencode) | OpenCode custom provider with automatic model discovery |
| [`codex/`](codex) | Codex CLI custom provider (`config.toml`) |
| [`n8n/`](n8n) | n8n Custom Model Endpoint credential and chat model node |
| [`python/`](python) | Official `openai` Python SDK, Chat Completions and Responses |
| [`node/`](node) | Official `openai` Node.js SDK |
| [`curl/`](curl) | Raw HTTP requests |

## Another tool or another provider?

The [config generator](https://aifromu.com/tools/config-generator) writes the setup for Codex CLI, OpenCode, Cline, Continue, Zed or n8n from a base URL and a model ID. It works with any OpenAI-compatible provider, explains the common errors (401, 404, model not found), and never asks for your key.

## Models

| Model | Underlying model | Good for |
|---|---|---|
| `sol-6.2` | GPT-6.2 Sol | Default for coding agents: refactors, multi-file changes, debugging |
| `astra-6.3` | GPT-6.3 Astra | The hardest problems |
| `astra-6.2` | GPT-6.2 Astra | Previous Astra, same rate as astra-6.3 |
| `sol-6.1`, `sol-6` | GPT-6.1 Sol, GPT-6 Sol | Earlier Sol versions |
| `terra` | GPT-6.1 Terra | Fast everyday tasks at half the Sol rate |
| `luna-6` | GPT-6 Luna | Lowest rate, high volume |

The live list is always `GET /v1/models`. Credits per model and plan prices: https://aifromu.com/models and https://aifromu.com/pricing.

## Notes

- Both `/v1/chat/completions` and `/v1/responses` are served. Tool calling, images as input and streaming work.
- Reasoning effort accepts `low`, `medium`, `high`, `xhigh` and `max`.
- Keep the key in an environment variable. Never commit it.

## Guides

- OpenCode: https://aifromu.com/blog/opencode-custom-provider
- Codex CLI: https://aifromu.com/blog/codex-cli-custom-provider

AI From U is an independent service and is not affiliated with OpenAI.
