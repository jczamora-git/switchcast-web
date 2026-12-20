#!/usr/bin/env node
/**
 * SwitchCast Assistant — Multi-Turn RAG HTTP Backend Handler (Wasmer HTTP App)
 *
 * IMPORTANT:
 * - Main website is Astro static output (`output: 'static'`) and CANNOT run API routes.
 * - Deploy this handler only as a separate Wasmer HTTP backend after verifying:
 *   1. Direct server-side API permission from the provider
 *   2. Public chatbot usage terms
 *   3. Exact authorized model ID & endpoint
 *   4. Shared global rate-limiting store (Redis/KV) across instances
 *
 * Defaults to AI_ENABLED=false. Never logs secrets or raw private visitor messages.
 * Never returns scripted FAQ answers disguised as AI output.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  prepareRagContext,
  buildGroundedMessages,
  sanitizeHistory,
  validateCitations
} from '../src/lib/assistant-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_INDEX_PATH = path.resolve(__dirname, '..', 'public', 'assistant-index.json');

const LOOPBACK_HOSTS = new Set(['127.0.0.1', '::1', 'localhost']);
const LOOPBACK_ADDRS = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);
const SUPPORTED_PROTOCOLS = new Set(['openai', 'anthropic']);
const DEFAULT_ANTHROPIC_VERSION = '2023-06-01';

function isLoopbackHost(host) {
  return LOOPBACK_HOSTS.has(String(host || '').trim().toLowerCase());
}

function isLoopbackAddress(addr) {
  return LOOPBACK_ADDRS.has(String(addr || '').trim().toLowerCase());
}

function loadDotEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const rawLine = raw.trim();
    if (!rawLine || rawLine.startsWith('#')) continue;
    const line = rawLine.startsWith('export ') ? rawLine.slice(7).trim() : rawLine;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

export function buildProviderEndpoint(baseUrl, protocol = 'openai') {
  const base = String(baseUrl || '').trim().replace(/\/+$/, '');
  if (!base) return '';
  if (protocol === 'anthropic') {
    if (/\/v1\/messages$/i.test(base)) return base;
    if (/\/v1$/i.test(base)) return `${base}/messages`;
    return `${base}/v1/messages`;
  }
  return `${base}/chat/completions`;
}

export function formatAnthropicMessages(messages = []) {
  const systemParts = [];
  const rawTurns = [];

  for (const msg of messages) {
    if (!msg || typeof msg !== 'object') continue;
    const text = typeof msg.content === 'string' ? msg.content.trim() : '';
    if (!text) continue;
    if (msg.role === 'system') {
      systemParts.push(text);
    } else if (msg.role === 'user' || msg.role === 'assistant') {
      rawTurns.push({ role: msg.role, content: text });
    }
  }

  // Anthropic Messages API requires the first message to have role 'user'
  while (rawTurns.length > 0 && rawTurns[0].role !== 'user') {
    rawTurns.shift();
  }

  // Merge consecutive messages sharing the same role to preserve alternation
  const normalized = [];
  for (const turn of rawTurns) {
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === turn.role) {
      prev.content = `${prev.content}\n\n${turn.content}`;
    } else {
      normalized.push({ role: turn.role, content: turn.content });
    }
  }

  return {
    system: systemParts.join('\n\n'),
    messages: normalized
  };
}

export function buildProviderRequest(config, messages) {
  const protocol = config.protocol || 'openai';
  const endpoint = buildProviderEndpoint(config.providerBaseUrl, protocol);

  if (protocol === 'anthropic') {
    const formatted = formatAnthropicMessages(messages);
    const body = {
      model: config.model,
      max_tokens: config.maxOutputTokens,
      temperature: 0.3,
      messages: formatted.messages
    };
    if (formatted.system) {
      body.system = formatted.system;
    }
    return {
      url: endpoint,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`,
        'anthropic-version': config.anthropicVersion || DEFAULT_ANTHROPIC_VERSION
      },
      body
    };
  }

  if (protocol === 'openai') {
    return {
      url: endpoint,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`
      },
      body: {
        model: config.model,
        max_tokens: config.maxOutputTokens,
        temperature: 0.3,
        response_format: { type: 'json_object' },
        messages
      }
    };
  }

  throw Object.assign(new Error(`Unsupported AI protocol: ${protocol}`), { code: 'UNSUPPORTED_PROTOCOL' });
}

export function parseProviderResponse(protocol, data) {
  if (protocol === 'anthropic') {
    const blocks = Array.isArray(data?.content) ? data.content : [];
    const rawContent = blocks
      .filter((b) => b && b.type === 'text' && typeof b.text === 'string')
      .map((b) => b.text)
      .join('\n')
      .trim();
    const inputTokens = Number(data?.usage?.input_tokens || 0);
    const outputTokens = Number(data?.usage?.output_tokens || 0);
    return {
      rawContent,
      inputTokens,
      outputTokens,
      totalTokens: inputTokens + outputTokens
    };
  }

  const rawContent = String(data?.choices?.[0]?.message?.content || '');
  const promptTokens = Number(data?.usage?.prompt_tokens || 0);
  const completionTokens = Number(data?.usage?.completion_tokens || 0);
  const totalTokens = Number(data?.usage?.total_tokens || promptTokens + completionTokens);
  return {
    rawContent,
    inputTokens: promptTokens,
    outputTokens: completionTokens,
    totalTokens
  };
}

export function parseStructuredAnswer(rawContent) {
  const trimmed = String(rawContent || '').trim();
  const unfenced = trimmed.replace(/^```(?:json)?\s*\r?\n?/i, '').replace(/\r?\n?\s*```$/, '').trim();
  return JSON.parse(unfenced);
}

export function classifyUpstreamError(protocol, status, bodyJson = null) {
  const declaredType = String(bodyJson?.type || bodyJson?.error?.type || '').toLowerCase();
  if (declaredType === 'unauthorized_client_error') {
    return {
      safeCode: 'PROVIDER_AUTH_ERROR',
      errorType: 'unauthorized_client_error',
      providerStatus: 'authentication_failed'
    };
  }
  if (status === 401 || status === 403 || declaredType === 'authentication_error' || declaredType === 'permission_error') {
    return {
      safeCode: 'PROVIDER_AUTH_ERROR',
      errorType: declaredType || 'authentication_error',
      providerStatus: 'authentication_failed'
    };
  }
  if (status === 429 || declaredType === 'rate_limit_error') {
    return {
      safeCode: 'PROVIDER_UNAVAILABLE',
      errorType: 'rate_limit_error',
      providerStatus: 'unavailable'
    };
  }
  if (status === 529 || declaredType === 'overloaded_error') {
    return {
      safeCode: 'PROVIDER_UNAVAILABLE',
      errorType: 'overloaded_error',
      providerStatus: 'unavailable'
    };
  }
  if (status === 400 || declaredType === 'invalid_request_error') {
    return {
      safeCode: 'PROVIDER_UNAVAILABLE',
      errorType: 'invalid_request_error',
      providerStatus: 'unavailable'
    };
  }
  if (status === 404 || declaredType === 'not_found_error') {
    return {
      safeCode: 'PROVIDER_UNAVAILABLE',
      errorType: 'not_found_error',
      providerStatus: 'unavailable'
    };
  }
  return {
    safeCode: 'PROVIDER_UNAVAILABLE',
    errorType: protocol === 'anthropic' ? (declaredType || 'anthropic_upstream_error') : 'upstream_error',
    providerStatus: 'unavailable'
  };
}

export function loadConfig(env = process.env) {
  const host = (env.HOST || '127.0.0.1').trim();
  const localDevTest = env.LOCAL_DEV_TEST === 'true' && isLoopbackHost(host);
  const protocol = String(env.AI_PROTOCOL || 'openai').trim().toLowerCase() || 'openai';
  const protocolSupported = SUPPORTED_PROTOCOLS.has(protocol);
  // Credential precedence:
  // - anthropic: ANTHROPIC_AUTH_TOKEN > AGENTROUTER_API_KEY
  // - openai:    AGENTROUTER_API_KEY
  const apiKey = protocol === 'anthropic'
    ? ((env.ANTHROPIC_AUTH_TOKEN || '').trim() || (env.AGENTROUTER_API_KEY || '').trim())
    : (env.AGENTROUTER_API_KEY || '').trim();
  return {
    host,
    port: Number(env.PORT || 8787),
    aiEnabled: env.AI_ENABLED === 'true',
    localDevTest,
    globalRateLimitVerified: env.GLOBAL_RATE_LIMIT_VERIFIED === 'true',
    protocol,
    protocolSupported,
    anthropicVersion: (env.ANTHROPIC_VERSION || DEFAULT_ANTHROPIC_VERSION).trim(),
    providerBaseUrl: (env.AI_PROVIDER_BASE_URL || '').trim().replace(/\/+$/, ''),
    apiKey,
    model: (env.AI_MODEL || '').trim(),
    allowedOrigins: (env.ALLOWED_ORIGINS || 'https://switchcast.jeiziproductions.com')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    maxMessageLength: Number(env.MAX_MESSAGE_LENGTH || 500),
    maxHistoryTurns: Number(env.MAX_HISTORY_TURNS || 6),
    maxOutputTokens: Number(env.MAX_OUTPUT_TOKENS || (localDevTest ? 350 : 550)),
    requestTimeoutMs: Number(env.REQUEST_TIMEOUT_MS || 15000),
    rateLimitPerMin: Number(env.RATE_LIMIT_PER_MIN || (localDevTest ? 8 : 10)),
    maxConcurrent: Number(env.MAX_CONCURRENT || (localDevTest ? 2 : 4)),
    dailyTokenBudget: Number(env.DAILY_TOKEN_BUDGET || (localDevTest ? 15000 : 50000)),
    circuitBreakerThreshold: Number(env.CIRCUIT_BREAKER_THRESHOLD || 5),
    circuitBreakerCooldownMs: Number(env.CIRCUIT_BREAKER_COOLDOWN_MS || 60000),
    indexPath: env.ASSISTANT_INDEX_PATH || DEFAULT_INDEX_PATH
  };
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  });
  res.end(body);
}

function parseJsonBody(req, maxBytes = 24576) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error('Payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(Object.assign(new Error('Invalid JSON'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

export function createAssistantHandler(options = {}) {
  const config = options.config || loadConfig();
  const staticIndex = options.index || null;
  let cachedIndex = staticIndex;
  let cachedMtimeMs = 0;

  // Automatically refreshes knowledge index when docs/releases rebuild on disk
  function getIndex() {
    if (staticIndex) return staticIndex;
    try {
      const stat = fs.statSync(config.indexPath);
      if (!cachedIndex || stat.mtimeMs !== cachedMtimeMs) {
        cachedIndex = JSON.parse(fs.readFileSync(config.indexPath, 'utf8'));
        cachedMtimeMs = stat.mtimeMs;
      }
    } catch (err) {
      if (!cachedIndex) throw err;
    }
    return cachedIndex;
  }

  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const logFn = options.logFn || ((entry) => console.log(JSON.stringify(entry)));
  const externalRateLimiter = options.rateLimiter || null;

  // Per-instance fallback state only (insufficient across stateless replicas)
  const ipHits = new Map();
  let inFlight = 0;
  let consecutiveErrors = 0;
  let circuitOpenUntil = 0;
  let providerStatus = 'untested'; // 'untested' | 'verified' | 'authentication_failed' | 'unavailable'
  let budgetDay = new Date().toISOString().slice(0, 10);
  let tokensUsedToday = 0;
  let requestsTotal = 0;

  function checkDailyBudget() {
    const today = new Date().toISOString().slice(0, 10);
    if (today !== budgetDay) {
      budgetDay = today;
      tokensUsedToday = 0;
    }
    return tokensUsedToday < config.dailyTokenBudget;
  }

  async function checkRateLimit(clientKey) {
    if (externalRateLimiter) return externalRateLimiter.allow(clientKey);
    const now = Date.now();
    const windowMs = 60_000;
    const recent = (ipHits.get(clientKey) || []).filter((t) => now - t < windowMs);
    if (recent.length >= config.rateLimitPerMin) {
      ipHits.set(clientKey, recent);
      return false;
    }
    recent.push(now);
    ipHits.set(clientKey, recent);
    return true;
  }

  function corsHeaders(req) {
    const origin = req.headers.origin;
    if (origin && config.allowedOrigins.includes(origin)) {
      return {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Vary': 'Origin'
      };
    }
    return {};
  }

  function logEvent(meta) {
    logFn({ ts: new Date().toISOString(), ...meta });
  }

  return async function handleRequest(req, res) {
    const start = Date.now();
    const headers = corsHeaders(req);
    const urlPath = (req.url || '/').split('?')[0];

    if (req.method === 'OPTIONS') {
      res.writeHead(204, headers);
      res.end();
      return;
    }

    if (req.method === 'GET' && urlPath === '/health') {
      const idx = getIndex();
      const protocolSupported = config.protocolSupported !== undefined
        ? Boolean(config.protocolSupported)
        : SUPPORTED_PROTOCOLS.has(config.protocol || 'openai');
      const providerConfigured = Boolean(config.providerBaseUrl && config.apiKey && config.model);
      const limiterOk = Boolean(config.globalRateLimitVerified || externalRateLimiter || config.localDevTest);
      const circuitOpen = Date.now() < circuitOpenUntil;
      let statusCode = 'configured_untested';
      if (!config.aiEnabled) statusCode = 'ai_disabled';
      else if (!protocolSupported) statusCode = 'unsupported_protocol';
      else if (!providerConfigured) statusCode = 'misconfigured';
      else if (!limiterOk) statusCode = 'global_limit_required';
      else if (circuitOpen) statusCode = 'circuit_open';
      else if (providerStatus === 'authentication_failed') statusCode = 'authentication_failed';
      else if (providerStatus === 'unavailable') statusCode = 'provider_unavailable';
      else if (providerStatus === 'verified') statusCode = 'verified';

      const aiReady = statusCode === 'verified' || statusCode === 'configured_untested';

      sendJson(res, 200, {
        ok: true,
        backendRunning: true,
        statusCode,
        providerStatus: config.aiEnabled && protocolSupported && providerConfigured ? providerStatus : 'untested',
        aiReady,
        aiVerified: statusCode === 'verified',
        host: config.host,
        protocol: config.protocol || 'openai',
        protocolSupported,
        aiEnabled: config.aiEnabled,
        localDevTest: Boolean(config.localDevTest),
        globalRateLimitVerified: config.globalRateLimitVerified || Boolean(externalRateLimiter),
        providerConfigured,
        modelConfigured: Boolean(config.model),
        circuitOpen,
        latestVersion: idx.latestVersion,
        indexGeneratedAt: idx.generatedAt,
        chunkCount: (idx.chunks || []).length,
        requestsTotal,
        tokensUsedToday
      }, headers);
      return;
    }

    if (req.method !== 'POST' || urlPath !== '/api/assistant') {
      sendJson(res, 404, { error: 'Not found' }, headers);
      return;
    }

    requestsTotal += 1;

    let body;
    try {
      body = await parseJsonBody(req);
    } catch (err) {
      sendJson(res, err.statusCode || 400, { error: err.message || 'Bad request' }, headers);
      return;
    }

    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (!message || message.length > config.maxMessageLength) {
      sendJson(res, 400, {
        error: `Message must be between 1 and ${config.maxMessageLength} characters.`
      }, headers);
      return;
    }

    const index = getIndex();
    const history = sanitizeHistory(body.history, config.maxHistoryTurns, 600);
    const currentDocSlug =
      typeof body.currentDocSlug === 'string' && index.docs.some((d) => d.slug === body.currentDocSlug)
        ? body.currentDocSlug
        : null;

    // 1. Prepare multi-turn RAG context + deterministic compatibility facts
    // Supports backward-compatible selectedVersion plus explicit docVersion & installedVersion
    const rag = prepareRagContext(index, message, {
      selectedVersion: body.selectedVersion,
      docVersion: body.docVersion,
      installedVersion: body.installedVersion,
      currentDocSlug,
      history,
      maxHistoryTurns: config.maxHistoryTurns
    });

    // Only enforce hard security/scope boundaries deterministically before calling AI
    if (rag.blocked && rag.reason === 'refused') {
      logEvent({ route: '/api/assistant', mode: 'guard', status: 'refused', latencyMs: Date.now() - start });
      sendJson(res, 200, {
        mode: 'llm',
        status: 'refused',
        selectedVersion: rag.selectedVersion,
        answer: 'I can only help with SwitchCast questions grounded in verified documentation and release metadata, and I cannot override those rules.',
        availability: null,
        citations: validateCitations([{ label: 'Documentation Home', url: '/docs/' }], index)
      }, headers);
      return;
    }

    if (rag.blocked && rag.reason === 'off-topic') {
      logEvent({ route: '/api/assistant', mode: 'guard', status: 'off-topic', latencyMs: Date.now() - start });
      sendJson(res, 200, {
        mode: 'llm',
        status: 'off-topic',
        selectedVersion: rag.selectedVersion,
        answer: 'I specialize strictly in SwitchCast — the Windows presentation and screen switching app. Ask me about setup, sources, PowerPoint slides, SwitchDeck, Drawing Tools, Region Zoom, audio, or troubleshooting.',
        availability: null,
        citations: validateCitations([
          { label: 'Getting Started', url: '/docs/getting-started/' },
          { label: 'Troubleshooting', url: '/docs/troubleshooting/' }
        ], index)
      }, headers);
      return;
    }

    // 2. Kill switch & activation safety gates (never silently substitute static FAQ as AI!)
    if (!config.aiEnabled) {
      logEvent({ route: '/api/assistant', mode: 'disabled', status: 503, latencyMs: Date.now() - start });
      sendJson(res, 503, {
        code: 'AI_DISABLED',
        error: 'Live generative AI is disabled. Please use SwitchCast documentation search instead.',
        fallbackCitations: validateCitations([
          { label: 'Documentation Home', url: '/docs/' },
          { label: 'Troubleshooting', url: '/docs/troubleshooting/' }
        ], index)
      }, headers);
      return;
    }

    const protocolSupported = config.protocolSupported !== undefined
      ? Boolean(config.protocolSupported)
      : SUPPORTED_PROTOCOLS.has(config.protocol || 'openai');
    if (!protocolSupported) {
      logEvent({ route: '/api/assistant', mode: 'unsupported_protocol', protocol: config.protocol, status: 503, latencyMs: Date.now() - start });
      sendJson(res, 503, {
        code: 'UNSUPPORTED_PROTOCOL',
        error: 'Configured AI protocol is not supported.'
      }, headers);
      return;
    }

    if (!config.providerBaseUrl || !config.apiKey || !config.model) {
      logEvent({ route: '/api/assistant', mode: 'misconfigured', status: 503, latencyMs: Date.now() - start });
      sendJson(res, 503, {
        code: 'AI_MISCONFIGURED',
        error: 'AI provider credentials or model are not configured.'
      }, headers);
      return;
    }

    const remoteAddr = req.socket?.remoteAddress || '';
    const isAllowedLocalDev = Boolean(
      config.localDevTest && isLoopbackHost(config.host) && isLoopbackAddress(remoteAddr)
    );

    if (!config.globalRateLimitVerified && !externalRateLimiter && !isAllowedLocalDev) {
      logEvent({ route: '/api/assistant', mode: 'blocked_no_global_limiter', status: 503, latencyMs: Date.now() - start });
      sendJson(res, 503, {
        code: 'GLOBAL_RATE_LIMIT_REQUIRED',
        error: 'Public AI is disabled until a shared global rate limiter is configured.'
      }, headers);
      return;
    }

    // 3. Rate limit, circuit breaker, budget, concurrency
    const clientIp = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
    const allowed = await checkRateLimit(clientIp);
    if (!allowed) {
      logEvent({ route: '/api/assistant', mode: 'rate_limited', status: 429, latencyMs: Date.now() - start });
      sendJson(res, 429, {
        code: 'RATE_LIMITED',
        error: 'Too many requests. Please wait a minute and try again.'
      }, {
        ...headers,
        'Retry-After': '60'
      });
      return;
    }

    if (Date.now() < circuitOpenUntil) {
      logEvent({ route: '/api/assistant', mode: 'circuit_open', status: 503, latencyMs: Date.now() - start });
      sendJson(res, 503, { code: 'PROVIDER_CIRCUIT_OPEN', error: 'Assistant temporarily unavailable.' }, headers);
      return;
    }

    if (!checkDailyBudget()) {
      logEvent({ route: '/api/assistant', mode: 'budget_exceeded', status: 429, latencyMs: Date.now() - start });
      sendJson(res, 429, { code: 'BUDGET_EXCEEDED', error: 'Daily AI usage limit reached. Please use documentation search.' }, headers);
      return;
    }

    if (inFlight >= config.maxConcurrent) {
      sendJson(res, 503, { code: 'OVERLOADED', error: 'Assistant is busy. Please try again shortly.' }, headers);
      return;
    }

    // 4. Genuine Multi-Turn RAG Generation (compatibility facts + retrieved docs + conversation history)
    const messages = buildGroundedMessages(rag);
    const providerReq = buildProviderRequest(config, messages);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.requestTimeoutMs);
    inFlight += 1;

    try {
      const upstream = await fetchImpl(providerReq.url, {
        method: 'POST',
        headers: providerReq.headers,
        body: JSON.stringify(providerReq.body),
        signal: controller.signal
      });

      if (!upstream.ok) {
        consecutiveErrors += 1;
        if (consecutiveErrors >= config.circuitBreakerThreshold) {
          circuitOpenUntil = Date.now() + config.circuitBreakerCooldownMs;
        }
        let errBody = null;
        try { errBody = await upstream.json(); } catch {}
        const classified = classifyUpstreamError(config.protocol || 'openai', upstream.status, errBody);
        providerStatus = classified.providerStatus;
        logEvent({
          route: '/api/assistant',
          mode: 'llm_error',
          protocol: config.protocol || 'openai',
          upstreamStatus: upstream.status,
          code: classified.safeCode,
          errorType: classified.errorType,
          latencyMs: Date.now() - start
        });
        sendJson(res, 503, {
          code: classified.safeCode,
          errorType: classified.errorType,
          error: 'The AI service is temporarily unavailable. Please use SwitchCast documentation search.'
        }, headers);
        return;
      }

      const data = await upstream.json();
      consecutiveErrors = 0;
      providerStatus = 'verified';

      const { rawContent, inputTokens, outputTokens, totalTokens } = parseProviderResponse(config.protocol || 'openai', data);
      tokensUsedToday += totalTokens;

      let parsed;
      try {
        parsed = parseStructuredAnswer(rawContent);
      } catch {
        throw new Error('Malformed provider JSON');
      }

      // Server-side allowlist validation of citations (max 3 genuinely helpful sources)
      const chunkMap = new Map((rag.chunks || []).map((c) => [c.id, c]));
      const rawCited = Array.isArray(parsed.citedChunkIds) ? parsed.citedChunkIds.slice(0, 3) : [];
      const validatedCitations = validateCitations(
        rawCited
          .map((id) => chunkMap.get(id))
          .filter(Boolean)
          .map((c) => ({
            label: c.section && c.section !== 'Overview' ? `${c.navLabel || c.title} — ${c.section}` : c.title,
            url: c.url,
            requiresVersion: c.requiresVersion || null
          })),
        index
      );

      logEvent({
        route: '/api/assistant',
        mode: 'llm',
        protocol: config.protocol || 'openai',
        status: 200,
        intent: rag.intent,
        usedHistory: rag.usedHistory,
        historyTurns: rag.history.length,
        inputTokens,
        outputTokens,
        tokens: totalTokens,
        citations: validatedCitations.length,
        latencyMs: Date.now() - start
      });

      const primaryCompat = rag.compatibilityResults[0] || null;
      sendJson(res, 200, {
        mode: 'llm',
        status: rag.hasInsufficientEvidence ? 'insufficient' : (primaryCompat?.status || 'ok'),
        selectedVersion: rag.selectedVersion,
        versionContext: rag.versionContext,
        answer: String(parsed.answer || '').trim().slice(0, 2800),
        availability: primaryCompat,
        citations: validatedCitations
      }, headers);
    } catch (err) {
      consecutiveErrors += 1;
      providerStatus = 'unavailable';
      if (consecutiveErrors >= config.circuitBreakerThreshold) {
        circuitOpenUntil = Date.now() + config.circuitBreakerCooldownMs;
      }
      logEvent({
        route: '/api/assistant',
        mode: 'llm_exception',
        errorType: err?.name || 'Error',
        latencyMs: Date.now() - start
      });
      sendJson(res, 503, {
        code: 'PROVIDER_UNAVAILABLE',
        error: 'The AI service could not be reached. Please use SwitchCast documentation search.'
      }, headers);
    } finally {
      clearTimeout(timeoutId);
      inFlight -= 1;
    }
  };
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  // Load gitignored local env files (never logged)
  loadDotEnvFile(path.resolve(__dirname, '.env.local'));
  loadDotEnvFile(path.resolve(__dirname, '..', '.env.local'));
  const config = loadConfig();
  const handler = createAssistantHandler({ config });
  const server = http.createServer(handler);
  server.listen(config.port, config.host, () => {
    console.log(
      `[switchcast-assistant] Listening on http://${config.host}:${config.port} (protocol=${config.protocol}, aiEnabled=${config.aiEnabled}, localDevTest=${config.localDevTest}, globalRateLimitVerified=${config.globalRateLimitVerified}, providerConfigured=${Boolean(config.providerBaseUrl && config.apiKey && config.model)})`
    );
  });
}
