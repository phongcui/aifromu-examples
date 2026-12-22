# n8n

Needs n8n 2.50.0 / 3.4.0 or later for the **Custom Endpoint Chat Model** node (the **Custom Model Endpoint** credential arrived in 2.47.0 / 3.1.0).

## 1. Credential

Create a **Custom Model Endpoint** credential:

| Field | Value |
|---|---|
| Name | `AI From U` |
| Base URL | `https://api.aifromu.com/v1` |
| Authentication | Bearer Token |
| API Key | your AI From U key |

The base URL must end in `/v1`; n8n appends `/chat/completions`, `/responses` and `/models` itself.

## 2. Model

- For an **AI Agent**: add the **Custom Endpoint Chat Model** sub-node and pick the credential.
- For a single prompt in a workflow: use the **Custom Model Endpoint** node.

**Model**: type `sol-6.2` (By ID), or switch to **From List**, which reads `GET /v1/models`.

**API Format**: Chat Completions (default) or Responses. Both are served.

n8n docs: https://docs.n8n.io/integrations/builtin/credentials/custommodelendpoint/
