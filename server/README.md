# SwitchCast Assistant Backend (PAUSED / Disabled by Default)

> **Status: PAUSED**  
> **Reason:** AgentRouter custom-client authorization restriction (`401 unauthorized_client_error`)  
> **Default Visibility:** Disabled (`PUBLIC_ASSISTANT_VISIBLE=false`)  
> **Live AI:** Disabled (`AI_ENABLED=false`, `PUBLIC_AI_ENABLED=false`)  
> **Backend Deployment:** Not enabled (do not deploy to Wasmer or expose `/api/assistant` or `/health` publicly)

The main SwitchCast website is built with **Astro static output (`output: 'static'`)** and deployed to Wasmer static hosting. Static output cannot run server-side API endpoints or protect secret API keys.

All assistant source code (`server/assistant-server.mjs`, `src/lib/assistant-engine.mjs`, `src/components/AssistantWidget.astro`, `src/styles/assistant.css`, `scripts/build-assistant-index.mjs`, `scripts/test-assistant.mjs`) is preserved for future reactivation. When `PUBLIC_ASSISTANT_VISIBLE` is unset or `false`, `astro.config.mjs` aliases `AssistantWidget.astro` to `AssistantWidgetDisabled.astro` so zero chatbot HTML, CSS, or JavaScript is emitted or loaded, and `prebuild` skips regenerating `public/assistant-index.json` (manual rebuild: `npm run assistant:index`).

`server/assistant-server.mjs` provides a standalone, zero-dependency Node.js HTTP handler intended to run as a **separate Wasmer HTTP backend app** (or locally on `127.0.0.1:8787`) only after all activation blockers are cleared.

## Reactivating in the Future

1. Obtain explicit authorization from an API provider (AgentRouter custom-client whitelisting or an authorized commercial OpenAI-compatible / Anthropic Messages API provider).
2. Confirm model ID, protocol (`openai` or `anthropic`), endpoint URL, and server-side credentials.
3. For local testing: set `PUBLIC_ASSISTANT_VISIBLE=true`, `PUBLIC_AI_ENABLED=true`, and `AI_ENABLED=true` in `.env.local`, run `npm run assistant:index`, start `node server/assistant-server.mjs`, and restart `npm run dev`.
4. For public deployment: provision a separate Wasmer HTTP backend with `GLOBAL_RATE_LIMIT_VERIFIED=true` (or an external shared limiter), complete grounded QA, and explicitly approve enabling `PUBLIC_ASSISTANT_VISIBLE=true` and `PUBLIC_AI_ENABLED=true`.

## Supported Protocols

Set `AI_PROTOCOL` to choose the upstream wire format while keeping the RAG engine, compatibility registry, citation validation, and security controls identical:

| `AI_PROTOCOL` | Endpoint Built | Auth & Headers | Payload Format |
| :--- | :--- | :--- | :--- |
| `openai` *(default)* | `{AI_PROVIDER_BASE_URL}/chat/completions` | `Authorization: Bearer <key>` | OpenAI Chat Completions (`response_format: json_object`, `usage.total_tokens`) |
| `anthropic` | `{AI_PROVIDER_BASE_URL}/v1/messages` *(never duplicates `/v1`)* | `Authorization: Bearer <token>`, `anthropic-version: 2023-06-01` | Standard Anthropic Messages API (top-level `system`, `messages`, `max_tokens`, `content[].text`, `usage.input_tokens + usage.output_tokens`) |

Unsupported `AI_PROTOCOL` values fail safely with `503 UNSUPPORTED_PROTOCOL` and report `statusCode: "unsupported_protocol"` (`aiReady: false`) on `/health`.

The Anthropic adapter sends **standard documented headers only** — it never spoofs Claude Code identity, `User-Agent`, `anthropic-beta`, or `X-Stainless-*` headers.

## Required Environment Variables & Credential Precedence

See [`server/.env.example`](.env.example) for the complete template.

- `HOST` / `PORT` — bind address and port (`127.0.0.1:8787` for local dev).
- `AI_PROTOCOL` — `openai` (default) or `anthropic`.
- `AI_PROVIDER_BASE_URL` — e.g. `https://agentrouter.org` for Anthropic Messages API ( trailing slashes and `/v1` suffix are handled safely without producing `/v1/v1/messages`).
- `AI_MODEL` — e.g. `deepseek-v4.1-flash`.
- `ANTHROPIC_VERSION` — optional header value for Anthropic protocol (default: `2023-06-01`).
- **Server-side credential precedence** (never logged or returned):
  - `AI_PROTOCOL=anthropic`: `ANTHROPIC_AUTH_TOKEN` takes precedence over `AGENTROUTER_API_KEY`.
  - `AI_PROTOCOL=openai`: `AGENTROUTER_API_KEY` is used.
- **Env file loading precedence** (each layer only fills keys not already set):
  1. Process environment (`process.env`)
  2. `server/.env.local` (if present)
  3. Root `.env.local`
  4. Safe built-in defaults (`AI_ENABLED=false`, `HOST=127.0.0.1`, `AI_PROTOCOL=openai`)

Do **not** copy credentials automatically from Claude Code config files or commit `.env.local`.

## Local Testing Requirements

1. Keep `AI_ENABLED=false` and `PUBLIC_AI_ENABLED=false` until an authorized provider credential is configured.
2. `LOCAL_DEV_TEST=true` only bypasses the shared global rate limiter when **both** `HOST` and the connecting client IP are loopback (`127.0.0.1` / `::1`).
3. Run offline protocol and RAG verification with mocked upstreams:
   ```bash
   npm run test:assistant
   npm run check
   npm run build
   ```

## Current AgentRouter Authorization Limitation

1. **Custom Node.js clients are currently blocked by AgentRouter**:
   - Direct standard `POST https://agentrouter.org/v1/messages` requests with `Authorization: Bearer` and `anthropic-version: 2023-06-01` return:
     `401 unauthorized_client_error ("unauthorized client detected, contact support for assistance at https://discord.gg/HgekCyHJqB")`.
   - AgentRouter permits approved coding clients (such as Claude Code), but protocol compatibility alone does **not** authorize custom backend access.
   - Do **not** spoof Claude Code headers, forge client fingerprints, or proxy website chatbot traffic through Claude Code CLI.
2. **Legacy `co.agentrouter.org/v1` key mismatch**:
   - Earlier `GET https://co.agentrouter.org/v1/models` checks returned `401 Invalid API Key!` (`X-Error-Code: 40001`).
3. **Stateless global rate limiting**:
   - Because Wasmer HTTP instances can scale horizontally or restart, the built-in `Map` limiter is **per-instance only**. The handler refuses to enable live AI on non-loopback hosts unless `GLOBAL_RATE_LIMIT_VERIFIED=true` or a shared external limiter (e.g., Redis/KV) is passed.

## Required Manual Actions Before Public Activation

1. Obtain explicit written authorization / client whitelisting from AgentRouter for custom backend traffic — or switch to a commercial OpenAI-compatible or Anthropic Messages API provider that permits server-side website backends.
2. Confirm the exact authorized model ID, protocol, and endpoint URL.
3. Provision a separate Wasmer HTTP backend running `node server/assistant-server.mjs` with a shared global rate limiter (`GLOBAL_RATE_LIMIT_VERIFIED=true` or external limiter).
4. Configure secrets securely in Wasmer environment variables (see `.env.example`).
5. Run grounded answer QA against live responses and approve deployment explicitly before setting `PUBLIC_AI_ENABLED=true` and `PUBLIC_AI_ASSISTANT_URL` on the static Astro build.
