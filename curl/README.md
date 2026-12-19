# curl

```
export AI_FROM_U_API_KEY="your-key"
```

List models:

```
curl -s https://api.aifromu.com/v1/models \
  -H "Authorization: Bearer $AI_FROM_U_API_KEY"
```

Chat Completions:

```
curl -s https://api.aifromu.com/v1/chat/completions \
  -H "Authorization: Bearer $AI_FROM_U_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"sol-6.2","messages":[{"role":"user","content":"Hello"}]}'
```

Responses API:

```
curl -s https://api.aifromu.com/v1/responses \
  -H "Authorization: Bearer $AI_FROM_U_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"sol-6.2","input":"Hello","reasoning":{"effort":"low"}}'
```

Windows PowerShell: use `curl.exe` and `$env:AI_FROM_U_API_KEY`.
