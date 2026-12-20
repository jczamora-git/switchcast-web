/**
 * Centralized feature flag for the SwitchCast AI Assistant.
 *
 * Defaults strictly to `false` when PUBLIC_ASSISTANT_VISIBLE is missing or not `'true'`.
 * When disabled, BaseLayout omits AssistantWidget completely (no HTML, CSS, JS,
 * `/assistant-index.json` fetches, or `/health` / `/api/assistant` requests).
 */
export const PUBLIC_ASSISTANT_VISIBLE =
  import.meta.env.PUBLIC_ASSISTANT_VISIBLE === 'true';
