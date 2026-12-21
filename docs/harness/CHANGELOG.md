# SWITCHCAST WEBSITE — HARNESS CHANGELOG

All notable changes to the SwitchCast website and its dedicated agent harness are documented here.

---

## [3.19.0] — 2026-12-21

### Fixed (Full Mobile Responsiveness & iPhone Safari Compatibility)
- **Root-Cause Mobile Overflow Fixes**:
  - `src/components/TutorialSection.astro`: Made `.workflow-cta-row` stretch full-width and wrap `.btn` text at `<= 860px` (eliminated `338px` horizontal overflow on `320px` screens caused by `white-space: nowrap`).
  - `src/components/DownloadSection.astro`: Enabled `flex-wrap: wrap` on `.footer-links`, dropped `white-space: nowrap` on `.guidance-link` at `<= 640px`, added `word-break: break-all` on `.checksum-code` (eliminated `323px` overflow on `320px`).
  - `src/pages/releases/[version].astro`: Added `overflow-wrap: anywhere; word-break: break-word;` on `.notes-content :global(code)`, `.notes-content :global(a)`, and `.step-content code`; changed `.download-banner-info` from `min-width: 260px` to `min-width: 0`; enabled `white-space: normal` on `.banner-dl-btn` at `<= 640px`; added mobile padding to `.highlights-card`/`.instructions-card` and `-webkit-overflow-scrolling: touch` on `.code-block`/`.table-container` (eliminated `387px` mobile viewport expansion on `320px` and iPhone SE `375px`).
  - `src/components/Hero.astro`: Wrapped `.hero-release-link` cleanly and removed absolute `::after` dots on `<= 640px` so wrapped spec items never dangle at line ends.
- **iPhone Safari Compatibility (`BaseLayout.astro`, `global.css`, `Navbar.astro`, `docs.css`, `Footer.astro`)**:
  - Added `viewport-fit=cover` to `<meta name="viewport">` (pinch-to-zoom preserved; no `user-scalable=no` or `maximum-scale=1`), `-webkit-text-size-adjust: 100%`, and `env(safe-area-inset-*)` padding/offsets on `.skip-link`, `.navbar-wrapper`, `.mobile-panel`, `.site-footer`, `scroll-padding-top`, and sticky Docs columns.
  - Replaced bare `100vh` with `100dvh` fallbacks across `body`, `.mobile-panel`, `.docs-sidebar-col`, `.docs-toc-col`, `.docs-mobile-nav-body`, `.docs-search-results`, and releases pages; switched `body` from `overflow-x: hidden` to `overflow-x: clip`.
  - Raised mobile computed font size to **`16px` (`1rem`)** on `.sidebar-filter-input`, `.docs-version-select`, and `.docs-search-input` (prevents iOS Safari auto-zoom on focus). Placed the `docs-version-select` media query after the base rule so it wins the cascade.
  - Upgraded mobile touch targets to **`>= 44×44px`** across `.mobile-toggle`, `.mobile-close-btn`, `.mobile-nav-link`, `.btn`/`.btn-sm` (`<= 820px`), `.checksum-copy-btn`, `.hash-copy-btn` (`<= 820px`), `.footer-nav-link` (`<= 640px`), `.docs-quick-chip`, `.docs-jump-pill`, `.sidebar-link`, `.docs-mobile-toc-list .toc-link`, and `.archive-highlights-toggle summary`.
  - Added `max-height` + `overflow-y: auto` + `overscroll-behavior: contain` on `.mobile-panel` and `.docs-mobile-nav-body` so drawers scroll cleanly on short/landscape screens.
  - Updated `src/layouts/DocsLayout.astro` to auto-close `.docs-mobile-nav` and `.docs-mobile-toc` on article/anchor click and `Escape` key (returning focus to `<summary>`).
- **Verification**:
  - Headless Chromium CDP audit (emulated, not physical iPhone Safari/WebKit): **77/77** page/viewport checks (`320×568` to `1440×900` + `844×390` landscape) → `overflowCount: 0`, `expandedViewportCount: 0`, `smallInputCount: 0`, `smallTouchTargetCount: 0`, `missingViewportFit: 0`, `badZoomMeta: 0`; verified screenshots at `375`, `768`, `1440`.
  - `npm run check`: **PASS (Code 0)** — 80 files, 0 errors, 0 warnings, 0 hints
  - `npm run build`: **PASS (Code 0)** — 35 pages + 26-route `sitemap.xml` built in 2.13s
  - `npm run seo:verify`: **1105 passed, 3 failed (Code 1)** — pre-existing modified `public/og-switchcast.png` is `1731×909` (`1028.0 KB`) instead of `1200×630` (`< 1MB`); all HTML/meta/canonical/JSON-LD/robots/sitemap checks passed
  - `npm run test:compat`: **PASS (Code 0)** — 9/9 test suites passed
  - `npm run test:releases`: **PASS (Code 0)** — 7/7 test suites passed

---

## [3.18.0] — 2026-12-21

### Changed (Global Claude-Inspired Editorial Typography: Newsreader + Instrument Sans + JetBrains Mono)
- **Self-Hosted OFL-1.1 WOFF2 Font System (`public/fonts/*`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`)**:
  - Replaced `Instrument Serif` + `Inter` with open-source variable fonts (zero proprietary Anthropic/StackMachine assets):
    - **Display / Headings (`--font-display`)**: `Newsreader` (variable optical-size `6..72`, `wght 400..500`, normal `132 KB` + italic `147 KB`, `font-optical-sizing: auto`, `font-synthesis: none`)
    - **Body / UI (`--font-body`, aliased `--font-sans`)**: `Instrument Sans` (variable `wght 400..600`, `30 KB`)
    - **Monospace (`--font-mono`)**: `JetBrains Mono` (variable `wght 400..600`, `31 KB`)
  - Updated `public/fonts/LICENSES.txt` with SIL OFL-1.1 citations and upstream repositories.
  - Preloaded only `newsreader-latin-opsz-wght-normal.woff2` and `instrument-sans-latin-wght-normal.woff2` (italic loads on demand).
- **Refined Global Weight & Scale Calibration**:
  - Applied `Newsreader` (`400` on hero/page `h1` & footer wordmark; `450` on section headings, feature titles including `.toolkit-title`, docs titles/headings, and release headings) across `Hero.astro`, `ProductCapabilities.astro`, `PresenterControls.astro`, `TutorialSection.astro`, `DownloadSection.astro`, `Footer.astro`, `src/styles/docs.css`, `src/pages/releases/index.astro`, and `src/pages/releases/[version].astro`.
  - Preserved all layouts, dark obsidian palette, coral accent `#ff795b`, 3-column Help Center, version selector, release system, SEO metadata, and paused AI Assistant state.
- **Verification**:
  - `npm run check`: **PASS (Code 0)** — 80 files, 0 errors, 0 warnings, 0 hints
  - `npm run build`: **PASS (Code 0)** — 35 pages + 26-route `sitemap.xml` built in 3.91s
  - `npm run seo:verify`: **PASS (Code 0)** — **1108/1108** checks passed
  - Built `dist/` audit: 4 self-hosted OFL WOFF2 files + `LICENSES.txt`, 0 active Google Fonts / Instrument Serif / Space Grotesk references across production pages, 0 AI Assistant leaks, `dist/design-preview` absent

---

## [3.17.0] — 2026-12-21

### Changed (StackMachine-Inspired 3-Column Docs Redesign & Global Self-Hosted Typography)
- **Self-Hosted Editorial Typography System (`public/fonts/*`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`)**:
  - Inspected `https://docs.stackmachine.com/` CSS directly: verified it uses `Inter`, `IBM Plex Mono`, and proprietary trial display font `Season VF-TRIAL` (not copied).
  - Self-hosted 4 SIL OFL-1.1 WOFF2 files (120 KB total) plus `public/fonts/LICENSES.txt`:
    - **Display (`--font-display`)**: `Instrument Serif` (400 normal & italic, `font-synthesis: none`, zero faux bold)
    - **Body / UI (`--font-sans`)**: `Inter` (400–700 variable)
    - **Monospace (`--font-mono`)**: `JetBrains Mono` (400–600 variable)
  - Eliminated all external Google Fonts CDN requests; added `<link rel="preload">` for `Instrument Serif` and `Inter`.
  - Applied consistent typography across Homepage (`Hero`, `ProductOverview`, `ProductCapabilities`, `PresenterControls`, `TutorialSection`, `DownloadSection`, `Navbar`, `Footer`), Docs Center, and Releases pages (`releases/index.astro`, `releases/[version].astro`)—keeping small card titles, controls, buttons, and nav in crisp `Inter` (`600`) and major editorial headings in `Instrument Serif` (`400`).
- **Three-Column Editorial Documentation Layout (`src/components/docs/DocsSidebar.astro`, `src/layouts/DocsLayout.astro`, `src/styles/docs.css`)**:
  - Added live sidebar filter/search input (`data-sidebar-filter`) above the version selector inside both desktop sidebar and mobile drawer (auto-expands matching collapsible groups).
  - Added collapsible mobile/tablet **"On this page"** TOC (`.docs-mobile-toc`) visible below `1180px`, complementing the desktop sticky right-hand TOC.
  - Tuned 3-column grid (`1400px` shell, `256px` left sidebar, centered `790px` article column, `216px` sticky right TOC) with crisp `scroll-margin-top: 5.5rem` anchors so headings never hide under the sticky 60px header.
- **Verification**:
  - `npm run check`: **PASS (Code 0)** — 80 files, 0 errors, 0 warnings, 0 hints
  - `npm run build`: **PASS (Code 0)** — 35 pages + 26-route `sitemap.xml` built in 2.08s
  - `npm run seo:verify`: **PASS (Code 0)** — **1108/1108** checks passed
  - `npm run test:compat`: **PASS (Code 0)** — 9/9 test suites passed
  - `npm run test:releases`: **PASS (Code 0)** — 7/7 test suites passed
  - Built `dist/` audit: 4 WOFF2 fonts + `LICENSES.txt` present, **0** external Google Fonts refs, **0** duplicate HTML IDs in `dist/docs/`, **0** broken `/docs/` links/anchors, **0** AI Assistant leaks, `dist/design-preview` absent
  - Browser visual QA: **BLOCKED** (`DevToolsActivePort` unavailable)

---

## [3.16.0] — 2026-12-21

### Changed (Documentation Center → User-Focused Windows Help Center)
- **End-User Structure & Navigation (`src/data/docs.ts`, `src/pages/docs/index.astro`, `src/layouts/DocsLayout.astro`, `src/components/docs/DocsSidebar.astro`, `src/styles/docs.css`)**:
  - Reorganized the 14 existing `/docs/*/` guides into 6 plain-English, task-oriented Help Center categories (**Getting Started**, **Showing Content**, **Presentation Controls**, **Audio & Media**, **Troubleshooting**, **Reference**) while preserving every canonical URL, anchor, and compatibility contract.
  - Updated `/docs/` landing page with a welcoming headline (*"How can we help you present?"*), quick clickable search chips (*PowerPoint*, *Projector*, *Zoom & Teams*, *Blackout*, *No sound*, *Region Zoom*), a 3-step *New to SwitchCast?* starting path, category jump links, and a single clean directory list per category.
  - Simplified Help Center chrome ("Help Center Home", "Help Center Menu", "In this guide", tightened troubleshooting card rows).
- **Plain-English Guide Rewrites (`src/pages/docs/*.astro`)**:
  - Rewrote all guides for teachers, speakers, students, event hosts, and everyday Windows presenters—removing developer-facing jargon (`.NET 8`, `Windows App SDK`, `DIPs`, `WDA_EXCLUDEFROMCAPTURE`, `SwapChainPanel`, `SoftwareBitmap`, `WARP rasterization`, `Direct3D feature level`, `window handles`, hex color codes, and enum names like `RepeatOff/RepeatOne/RepeatAll`).
  - Moved optional technical details (SHA-256 PowerShell command, local storage folder paths, static vs. animated PowerPoint comparison) inside collapsible `<AdvancedDetails>` sections so beginners stay focused on simple steps.
  - Preserved the honest v1.6.0 Switching Mode Settings warning (directing users to SwitchDeck's `L / A+L / A` button), all 11 verified shortcuts, and every version-compatibility guard.
  - Removed the obsolete v1.5.0 screenshot (`/screenshots/music-playlists.webp`) from `media-and-audio.astro` so zero legacy v1.5.0 screenshots appear as current v1.6.0 UI.
- **Verification**:
  - `npm run check`: **PASS (Code 0)** — 80 files, 0 errors, 0 warnings, 0 hints
  - `npm run build`: **PASS (Code 0)** — 35 pages + 26-route `sitemap.xml` built in 1.15s
  - `npm run seo:verify`: **PASS (Code 0)** — **1108/1108** checks passed (caught and fixed `Docs Home` meta description length from 182 → 152 chars)
  - `npm run test:compat`: **PASS (Code 0)** — 9/9 test suites passed
  - Built `dist/docs/` integrity audit: **0** legacy `/screenshots/` refs, **0** broken `/docs/` links or `#anchors`, **0** missing images, **0** AI Assistant leaks, `dist/design-preview` absent

---

## [3.15.0] — 2026-12-21

### Changed (Professional UI/UX Refinement, Docs `[hidden]` Bug Fix & Technical SEO Upgrade)
- **Design System & Accessibility (`src/styles/global.css`, `src/styles/animations.css`, `src/components/Navbar.astro`, `src/components/Footer.astro`)**:
  - Raised muted text contrast tokens (`--sc-text-secondary: #a0a6ba`, `--sc-text-tertiary: #7c839a`) to WCAG AA+ readability on obsidian dark surfaces, removed decorative `.bg-grid` / dual radial haze, and defined `--shadow-lg`.
  - Added global `[hidden] { display: none !important; }` reset rule, fixing a confirmed CSS bug where `display: flex` / `inline-flex` overrode the HTML `hidden` attribute on `.vh-update-note` (the Docs homepage older-version warning was visibly rendered even while `v1.6.0` was selected), `.compat-notice`, `.compat-inline`, and `.docs-version-return`.
  - Added keyboard-accessible Skip to Main Content link in `BaseLayout.astro`, replaced floating pill navbar with a crisp architectural sticky header bar, removed arbitrary `01`/`02`/`03` numbers from mobile nav links, and fixed skipped `<h4>` heading levels in `Footer.astro` (`<h2>`).
  - Removed unused decorative pulsing/floating/glow/scanline CSS animations while preserving restrained hover/reveal motion and `prefers-reduced-motion` overrides.
- **Homepage Refinement (`src/components/Hero.astro`, `src/components/ProductOverview.astro`, `src/components/ProductCapabilities.astro`, `src/components/PresenterControls.astro`, `src/components/TutorialSection.astro`, `src/components/DownloadSection.astro`, `src/components/IllustrationSlot.astro`, `src/data/illustrations.ts`)**:
  - Refined Hero with clean typographic release eyebrow, crisp solid Signal Coral accent headline (removing white-to-coral gradient), primary **Download for Windows** CTA, secondary **Read Documentation** CTA, clear availability specs (`Windows 10/11 x64 · Free & Standalone · 100% Offline · No Account Required`), and `fetchpriority="high"` on eager hero diagram.
  - Added honest conceptual diagram captions via `IllustrationSlot.astro` and `src/data/illustrations.ts` without misrepresenting diagrams as v1.6.0 screenshots or reusing v1.5.0 screenshots.
  - Replaced 6 repetitive identical feature rows with a **3-tier asymmetric showcase** prioritized around Persistent Presentation Output (Tier 1 full-width architectural shell), Visual Source Rack & PowerPoint Slide Control (Tier 2 asymmetric rows), and SwitchDeck / Drawing & Region Zoom / Background Music & Media (Tier 3 unified 3-column hairline grid).
  - Converted the 3-step workflow into a unified `.editorial-shell` hairline sequence, upgraded `PresenterControls.astro` with semantic `<kbd>` shortcut badges, and removed deprecated `document.execCommand('copy')` from `DownloadSection.astro` (resolving the remaining `astro check` deprecation hint).
- **Documentation & Releases UX (`src/pages/docs/index.astro`, `src/layouts/DocsLayout.astro`, `src/styles/docs.css`, `src/pages/releases/index.astro`, `src/pages/releases/[version].astro`)**:
  - Eliminated duplicate guide cards on `/docs/` (guides previously appeared up to 3 times across Start Here, Popular Guides, and Categories) by introducing a distinct 3-step Quick Start Rail, category jump strip, keyboard `/` search focus, and single authoritative hairline directory grouped by category.
  - Completed article breadcrumbs with current page title (`aria-current="page"`), tuned `.docs-prose` measure to `68ch` (`740px` container), and improved mobile nav touch targets.
  - Upgraded `/releases/` Latest Release to an architectural `.editorial-shell` and converted Previous Versions into a compact, scannable hairline archive ledger with expandable highlight disclosures, keeping 100% of release downloads, portable ZIP links, release notes, and SHA-256 checksums dynamically driven from `src/data/releases.json`.
  - Fixed undefined `var(--font-heading)` -> `var(--font-display)` and non-canonical `/releases` -> `/releases/` link in `src/pages/releases/[version].astro`, and removed above-the-fold `.reveal` opacity hiding on `/releases/` pages.
- **Technical SEO & Structured Data (`src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/layouts/DocsLayout.astro`, `src/pages/releases/[version].astro`)**:
  - Emitted standalone JSON-LD blocks for multiple schemas per page: `SoftwareApplication` + `WebSite` + `Organization` on Homepage; `BreadcrumbList` + `TechArticle` (+ `og:type="article"`) on all 14 Docs guide pages; `BreadcrumbList` + `SoftwareApplication` on canonical downloadable Release detail pages.
  - Dropped unsupported weight `800` from the `Space Grotesk` Google Fonts stylesheet (`wght@500;600;700`) to avoid synthetic bolding.
  - Preserved AI Assistant pause safety (`0` leaks across `dist/` HTML/CSS/JS).
- **Verification**:
  - `npm run check`: **PASS (Code 0)** — 76 files, 0 errors, 0 warnings, 0 hints
  - `npm run release:verify`: **PASS (Code 0)** — 9 releases synchronized to `v1.6.0`
  - `npm run build`: **PASS (Code 0)** — 35 pages + 26-route `sitemap.xml` built in 1.02s
  - `npm run seo:verify`: **PASS (Code 0)** — **1108/1108** checks passed
  - `npm run test:compat`: **PASS (Code 0)** — 9/9 test suites passed
  - `npm run test:releases`: **PASS (Code 0)** — 7/7 test suites passed
  - Browser visual/interactive QA: **Not run / BLOCKED** (`Chrome DevToolsActivePort` unavailable on this machine)

---

## [3.14.0] — 2026-12-21

### Changed (AI Assistant Paused & Hidden via Centralized Feature Flag)
- **Status**: **PAUSED** due to AgentRouter custom-client authorization restriction (`401 unauthorized_client_error`).
- **Centralized Feature Flag (`src/config/assistant.ts`, `src/layouts/BaseLayout.astro`, `src/components/AssistantWidget.astro`, `src/components/AssistantWidgetDisabled.astro`, `astro.config.mjs`)**:
  - Added `PUBLIC_ASSISTANT_VISIBLE` defaulting strictly to `false` when missing or not `'true'`.
  - Added Vite `resolve.alias` in `astro.config.mjs` swapping `AssistantWidget.astro` to empty stub `AssistantWidgetDisabled.astro` whenever `PUBLIC_ASSISTANT_VISIBLE !== 'true'` — guaranteeing **zero** chatbot HTML, **zero** `assistant.css`, **zero** `AssistantWidget` JS, **zero** `/assistant-index.json` fetches, and **zero** `/health` or `/api/assistant` calls across all 36 built HTML pages and 5 `_astro/` bundles.
  - Preserved all assistant source code, RAG engine, OpenAI/Anthropic protocol adapters, compatibility registry, and Documentation Center unchanged.
- **Build Optimization (`scripts/build-assistant-index.mjs`, `package.json`)**:
  - Updated `prebuild` to pass `--if-enabled` so `assistant-index.json` generation is skipped when `PUBLIC_ASSISTANT_VISIBLE !== 'true'`; manual `npm run assistant:index` command and existing `public/assistant-index.json` are preserved.
  - Left release sync (`scripts/sync-release.mjs`) and `sitemap.xml` generation untouched.
- **Local Backend & Docs (`server/.env.example`, `server/README.md`)**:
  - Stopped the local backend daemon (`task-106`, PID `20012`) so port `8787` is no longer running with `AI_ENABLED=true`.
  - Documented paused status, reason, default disabled flags (`AI_ENABLED=false`, `PUBLIC_AI_ENABLED=false`, `PUBLIC_ASSISTANT_VISIBLE=false`), backend deployment status (not enabled), and reactivation steps.
- **Verification**:
  - `npm run test:assistant`: **32/32 PASS**
  - `npm run check`: **PASS** (76 files: 0 errors, 0 warnings, 1 pre-existing hint)
  - `npm run build`: **PASS** (35 static pages, 26-route `sitemap.xml`, `assistant-index` skipped, 0 `AssistantWidget` files in `dist/_astro/`, 0 assistant hits across 36 HTML files)
  - `npm run release:verify`: **PASS** (9 releases valid)
  - `npm run test:compat`: **PASS** (9/9 suites)
  - `npm run seo:verify`: **PASS** (1083/1083 checks)

---

## [3.13.0] — 2026-12-21

### Added (Multi-Protocol Provider Adapter: OpenAI & Standard Anthropic Messages API)
- **Anthropic Messages API Compatibility (`server/assistant-server.mjs`)**:
  - Added configurable `AI_PROTOCOL` (`openai` default | `anthropic`); unsupported values fail safely with `503 UNSUPPORTED_PROTOCOL` and `/health` `statusCode: "unsupported_protocol"`, `aiReady: false`.
  - Added pure adapter helpers: `buildProviderEndpoint` (never duplicates `/v1`), `formatAnthropicMessages` (top-level `system` prompt, drops leading `assistant` turns, merges consecutive same-role turns), `buildProviderRequest` (standard `Authorization: Bearer` + `anthropic-version: 2023-06-01`, no OpenAI `response_format`, zero spoofed headers), `parseProviderResponse` (`content[].text` extraction ignoring non-`text` blocks + `input_tokens + output_tokens`), `parseStructuredAnswer` (strips optional ```json code fences), and `classifyUpstreamError` (classifies `unauthorized_client_error`, `authentication_error`, `rate_limit_error`, `overloaded_error`, `invalid_request_error`, `not_found_error` without leaking secrets/raw error text).
  - Documented credential precedence: `ANTHROPIC_AUTH_TOKEN` > `AGENTROUTER_API_KEY` for `anthropic`; `AGENTROUTER_API_KEY` for `openai`.
  - Exposed non-secret `protocol` and `protocolSupported` in `/health`; preserved all RAG, multi-turn history, release-compatibility, citation allowlist, loopback `LOCAL_DEV_TEST`, and global rate-limit gates unchanged.
- **Configuration & Documentation (`server/.env.example`, `server/README.md`)**:
  - Updated template to `HOST=127.0.0.1`, `PORT=8787`, `AI_PROTOCOL=anthropic`, `AI_PROVIDER_BASE_URL=https://agentrouter.org`, `AI_MODEL=deepseek-v4.1-flash`, `AI_ENABLED=false`, `LOCAL_DEV_TEST=true`, `GLOBAL_RATE_LIMIT_VERIFIED=false`, `PUBLIC_AI_ENABLED=false`.
  - Documented protocol selection, credential precedence, env-file loading order, local testing, and the confirmed AgentRouter `401 unauthorized_client_error` blocker.
- **Mocked Protocol Tests (`scripts/test-assistant.mjs`)**:
  - Expanded from 27 to **32/32 passing tests**, covering endpoint deduplication, credential precedence, full Anthropic request/response/history/RAG/version-context/citation/token flow (mocked), error classification, secret redaction, and unsupported protocol fail-safe. No live requests were sent to AgentRouter.

---

## [3.12.0] — 2026-12-21

### Fixed (Truthful `/health` Provider Status & AgentRouter Auth Diagnosis)
- **Root-Cause Auth Diagnosis**:
  - Verified `.env.local` formatting is clean (`startsWithSk=True`, `rawLen=51`, no quotes/whitespace, no `server/.env.local` override).
  - Verified `https://co.agentrouter.org/v1/models` returns `401 {"code":401,"msg":"Invalid API Key!"}` (`X-Error-Code: 40001`).
  - Verified `https://agentrouter.org/v1/models` returns `401 {"error":{"message":"unauthorized client detected, contact support for assistance at https://discord.gg/HgekCyHJqB"},"type":"unauthorized_client_error"}`. Stopped provider testing without spoofing or bypassing client restrictions.
- **Truthful `/health` & Widget Readiness (`server/assistant-server.mjs`, `src/components/AssistantWidget.astro`)**:
  - Added non-secret `backendRunning`, `providerStatus` (`untested` | `verified` | `authentication_failed` | `unavailable`), and `aiVerified` to `/health`.
  - `/health` now distinguishes `configured_untested`, `verified`, `authentication_failed`, `provider_unavailable`, `ai_disabled`, `misconfigured`, `global_limit_required`, and `circuit_open` — setting `aiReady: false` after auth/provider errors.
  - Updated `AssistantWidget.astro` to revert to **`Docs Search`** mode on `authentication_failed`, `unavailable`, `PROVIDER_AUTH_ERROR`, or `PROVIDER_CIRCUIT_OPEN`.
- **Tests (`scripts/test-assistant.mjs`)**:
  - Expanded to **27/27 passing tests**, adding regression checks for `providerStatus` transitions and the exact `"can i use slide in v1.1.0"` payload (`docVersion: "1.6.0"`, `installedVersion: null`).

---

## [3.11.0] — 2026-12-21

### Changed (Smart Version Context, Chat UI Redesign & Live Backend Status Sync)
- **4-Tier Smart Version Context (`src/lib/assistant-engine.mjs`, `src/lib/assistant-engine.d.ts`)**:
  - Separated `latestVersion` (knowledge baseline), `docVersion` (Docs browsing selector), `installedVersion` (optional user-confirmed installed version), and `mentionedVersion` (detected across current turn + follow-up history without mutating persistent settings).
  - Updated `evaluateFeature` and `buildGroundedMessages` so unknown installed versions never produce `"your v1.6.0 installation"` claims.
  - Added `validateOptionalVersion` and `detectConversationVersion`; kept backward compatibility with `selectedVersion`.
- **Backend Readiness & Loopback Dev Gate (`server/assistant-server.mjs`)**:
  - Added `HOST` (`127.0.0.1` default), gitignored `.env.local` auto-load (supports `export` syntax, never logs secrets), and loopback-only `LOCAL_DEV_TEST=true` gate without weakening `GLOBAL_RATE_LIMIT_VERIFIED`.
  - Extended `/health` with non-secret `aiReady`, `statusCode` (`ready`, `ai_disabled`, `misconfigured`, `global_limit_required`, `circuit_open`), `providerConfigured`, and `modelConfigured`.
  - Added `RATE_LIMITED` error code and passed `docVersion`/`installedVersion`/`versionContext` end-to-end.
- **Branding, Compact Welcome Experience & Status Sync (`src/components/AssistantWidget.astro`, `src/styles/assistant.css`)**:
  - Renamed launcher to **`Ask SwitchCast`**, panel title **`SwitchCast Assistant`**, subtitle **`Your presentation support companion`** (no internal `RAG` terminology in UI).
  - Replaced 7-chip wall with compact 2×2 icon welcome cards (`First Presentation`, `Connect a Projector`, `Troubleshooting`, `Explore Features`) that collapse once conversation begins.
  - Added inline optional installed-version selector + `Clear` action (`switchcast-installed-version`), separate from Docs version selector (`switchcast-docs-version`).
  - Added lazy `/health` readiness check on open, safe Markdown block/inline rendering (paragraphs, bullet/numbered lists, bold/italic/code, zero `innerHTML`), smart scroll preservation, non-duplicated `history` snapshot, and accurate error mapping (`AI_DISABLED`, network failure, `PROVIDER_UNAVAILABLE`, `429`, auth/config errors) with `Retry` + `Search Docs Instead`.
- **Tests (`scripts/test-assistant.mjs`)**:
  - Expanded to 25/25 passing checks covering 4-tier version context, loopback-only `LOCAL_DEV_TEST`, `/health` readiness, branding/welcome cards, error strings, and non-duplicated history.

---

## [3.10.0] — 2026-12-21

### Changed (Dynamic Multi-Turn RAG Architecture & Honest Fallback Separation)
- **Multi-Turn RAG Engine (`src/lib/assistant-engine.mjs`, `src/lib/assistant-engine.d.ts`)**:
  - Replaced rigid template short-circuiting with `prepareRagContext` + `buildGroundedMessages` for genuine multi-turn RAG synthesis.
  - Added `sanitizeHistory`, `detectFollowUp`, `buildContextualQuery` (so follow-ups like `"What if I want to preview another slide first?"` inherit prior PowerPoint conversation context), and `inferUserIntent` (`simplified_explanation`, `troubleshooting`, `comparison`, `version_compatibility`, `how_to_steps`, `follow_up`, `concept_explanation`).
  - Deterministic compatibility facts (`[SUPPORTED]`, `[UNAVAILABLE]`, `[CHANGED]`, `[REMOVED]`, `[UNKNOWN]`, `[NOT_RELEASED]`) are injected as verified context into the AI model so the model explains them naturally instead of outputting canned FAQ templates.
  - Kept disabled local fallback explicitly typed as `mode: 'docs_search'` returning matched excerpts instead of pretending to be generative AI.
- **Multi-Turn Backend & Index Hot Reload (`server/assistant-server.mjs`)**:
  - Sanitized and forwarded bounded multi-turn `history` into the OpenAI-compatible `messages` array.
  - Stopped short-circuiting compatibility, update, and insufficient-evidence questions with canned strings when live AI is enabled; only hard security/scope guards (`refused`, `off-topic`) block before LLM invocation.
  - Added `mtimeMs`-based hot reloading of `public/assistant-index.json` so refreshed docs/release builds update RAG retrieval automatically.
  - Capped returned verified citations to max 3 relevant chunk IDs.
- **Widget UI Mode Clarity (`src/components/AssistantWidget.astro`, `src/styles/assistant.css`)**:
  - Clearly distinguished **`Docs Search Mode`** (live AI disabled, showing clickable verified excerpt cards) from **`AI Assistant (RAG)`** (live AI enabled, forwarding multi-turn `history` including `"Explain this page"`).
- **Expanded Tests (`scripts/test-assistant.mjs`)**:
  - Expanded from 18 to 22 passing tests covering multi-turn follow-up resolution, LLM history forwarding, deterministic compatibility fact injection, intent inference, honest `docs_search` labeling, and index hot reloading.

---

## [3.9.0] — 2026-12-21

### Added (SwitchCast Support Assistant Foundation — Live AI Disabled)
- **Build-Time Knowledge Index (`scripts/build-assistant-index.mjs`, `public/assistant-index.json`, `package.json`)**:
  - Added zero-duplication index generator executed automatically via `prebuild` (and `npm run assistant:index`) directly from `src/data/docs.ts`, `src/pages/docs/*.astro`, `src/data/feature-compatibility.json`, and `src/data/releases.json`.
  - Produces 92 lean searchable chunks (14 doc pages + 9 published releases), 20 compatibility features, 4 unreleased-feature guard entries (`Stages`, `Saved Presets`, `Split View`, `Grid Layouts`), and a 97-URL canonical allowlist (`131.6 KB`).
  - Correctly distinguishes older ZIP-only releases (`v1.0.0`–`v1.4.0`: `hasInstaller: false, hasPortable: true`) and hydrates Astro `releaseData.*` expressions cleanly.
- **Grounded Retrieval & Release-Aware Engine (`src/lib/assistant-engine.mjs`, `src/lib/assistant-engine.d.ts`)**:
  - Weighted keyword/title/section/synonym retrieval with current-page context boost and brand-token dilution guard so nonsense queries return `insufficient` instead of arbitrary matches.
  - Deterministic compatibility resolver reusing `feature-compatibility.json` semantics (`supported`, `unavailable`, `changed`, `removed`, `unknown`, `planned`).
  - Prompt-injection refusal, off-topic guard, unreleased-feature guard, strict URL allowlist citation validation, `"Explain this page"` handler, and untrusted-data fenced prompt builder for future server-side AI calls.
- **Floating Assistant Widget (`src/components/AssistantWidget.astro`, `src/styles/assistant.css`, `src/layouts/BaseLayout.astro`, `src/layouts/DocsLayout.astro`)**:
  - Mounted unobtrusive dark-editorial floating assistant launcher & accessible dialog (`role="dialog"`, `Escape` close, zero emojis, Lucide-style SVGs, safe non-`innerHTML` formatting, lazy `/assistant-index.json` load, mobile responsive sheet).
  - Shared single version state with Docs via `localStorage` (`switchcast-docs-version`) and `switchcast:version-change`; added contextual `"Explain this page"` bar inside `/docs/<slug>/`.
  - Defaults to local **Verified Docs Mode** (`data-ai-enabled="false"`).
- **Standalone Disabled Wasmer HTTP Backend (`server/assistant-server.mjs`, `server/.env.example`, `server/README.md`)**:
  - Zero-dependency HTTP handler defaulting to `AI_ENABLED=false` with strict validation, request timeouts, concurrency limit, daily token budget, circuit breaker, privacy-conscious logging (no secrets or full private messages), server-side citation ID validation, and explicit `GLOBAL_RATE_LIMIT_REQUIRED` gate (refuses to claim global multi-instance protection from an in-memory `Map`).
  - Documented AgentRouter feasibility blockers (`agentrouter.org` community relay targeted at coding agents, unverified direct public-chatbot terms/model `deepseek-v4.1-flash`/credits, no credentials configured).
- **Automated Tests (`scripts/test-assistant.mjs`)**:
  - Added 18-check test suite (`npm run test:assistant`) covering grounded answers, version states, planned features, unknown history, URL validation, off-topic, insufficient evidence, prompt injection, page context, version sync, disabled/unconfigured backend, global rate-limit gate, 401 circuit breaker, privacy logging, rate limiting, and zero-emoji/ARIA widget checks.

---

## [3.8.0] — 2026-12-21

### Changed (Docs Visual-First Documentation UX Redesign)
- **7 Custom Explanatory SVG Diagrams (`public/illustrations/docs/`)**:
  - Added responsive, dark-editorial, emoji-free conceptual SVGs (`role="img"`, `<title>`, explicit `width`/`height`): `source-rack.svg` (680×340), `presentation-output.svg` (680×280), `powerpoint-preview-live.svg` (680×320), `switchdeck-controls.svg` (680×230), `drawing-tools.svg` (680×280), `region-zoom.svg` (680×280), and `music-playback.svg` (680×260).
- **Reusable Visual Docs Components (`src/components/docs/`, `src/styles/docs.css`)**:
  - Added `VisualGuide.astro` (labeled conceptual figure with optional `minVersion` → `data-visual-min-version`), `AdvancedDetails.astro` (accessible native `<details>`/`<summary>` progressive disclosure), and `GuideMeta.astro` (difficulty + reading time strip with inline SVG icons).
  - Added styles for `.visual-guide`, `.advanced-details`, `.guide-meta-strip`, collapsible `.sidebar-group`, and `.docs-card-head`/`.docs-card-icon`/`.docs-card-meta`.
- **Collapsible Sidebar Groups & Guide Metadata (`src/data/docs.ts`, `src/components/docs/DocsSidebar.astro`, `src/layouts/DocsLayout.astro`)**:
  - Added `difficulty` and `readTime` to `DocEntry` and all 14 documentation articles.
  - Rendered `<GuideMeta>` in `DocsLayout.astro` article header and wired `applyVersion()` to hide `[data-visual-min-version]` diagrams when the selected version predates `minVersion`.
  - Converted sidebar category headings to collapsible `<details class="sidebar-group" open>` elements while preserving dynamic `data-sidebar-min-version` badges.
- **8 Priority Tutorials Restructured (`src/pages/docs/`)**:
  - Updated `getting-started.astro`, `first-presentation.astro`, `sources-and-output.astro`, `powerpoint.astro`, `presenter-controls.astro`, `annotations.astro`, `region-zoom.astro`, and `media-and-audio.astro` with explanatory SVG guides and progressive disclosure of detailed reference tables.
- **`/docs/` Learning Entry Point (`src/pages/docs/index.astro`)**:
  - Replaced text tags with consistent `Icon.astro` vector icons and difficulty/read-time metadata across Start Here, Popular Guides, and category cards while preserving search, `DocsVersionHighlights`, Troubleshooting, and latest release link.

---

## [3.7.0] — 2026-12-21

### Changed (Docs Version-Aware UX Refinement)
- **Feature Discoverability in Sidebar (`src/components/docs/DocsSidebar.astro`, `src/styles/docs.css`)**:
  - Kept all documentation topics visible and clickable regardless of selected version.
  - Added dynamic, muted minimum-version badges (`v1.6.0+`, `v1.5.5+`, `v1.3.0+`) sourced directly from `feature-compatibility.json` for exclusive feature pages (`region-zoom`, `annotations`, `powerpoint`) when viewing older versions.
- **Single Neutral Availability Notice & Content Gate (`src/layouts/DocsLayout.astro`, `src/components/docs/FeatureAvailability.astro`, `src/components/docs/DocsVersionSelector.astro`)**:
  - Replaced repetitive amber warnings with a single compact neutral informational card (`#16161f`, restrained coral accent bar, inline SVG info icon, zero emojis) showing `"Available starting in vX.X.X"` and `"You're viewing vY.Y.Y documentation. This feature was introduced in a newer SwitchCast release."` with **`View Latest Version Guide`**, **`Get Latest SwitchCast`**, and **`Release Notes`** actions.
  - Hid incompatible step-by-step instructions by default on exclusive newer-feature pages (`region-zoom`, `annotations`, `powerpoint`) via `[data-docs-content-gate]`, and suppressed duplicate inline notices on gated pages.
  - Suppressed unnecessary inline notices for already-supported and unknown-compatibility features.
  - Added `sessionStorage`-backed **`Return to vX.X.X`** button under the version selector after jumping to the latest guide.
- **Sticky Navbar & Anchor Spacing Fixes (`src/styles/docs.css`)**:
  - Increased `.docs-shell` top padding (`clamp(2.75rem, 4vw, 3.5rem)` desktop / `2rem` mobile), shifted `.docs-sidebar-col` and `.docs-toc-col` sticky offsets to `top: 6rem`, and set `scroll-margin-top: 6.5rem` on `h2`, `h3`, and `.issue-card`.
- **Expanded Compatibility Tests (`scripts/test-docs-compatibility.mjs`)**:
  - Verified dynamic sidebar badges, single notice copy, content gate, return button, and clean canonical URLs in built HTML.

---

## [3.6.0] — 2026-12-21

### Changed (Homepage Redesign + Visual Product Illustrations)
- **Simplified Navigation (`src/components/Navbar.astro`, `src/components/Footer.astro`)**:
  - Streamlined top & mobile navigation to **`Features | Docs | Releases | Get App`** with active route/section states (`aria-current="page"` and IntersectionObserver `#features` highlight).
  - Updated Footer links to match (`Features`, `How It Works`, `Documentation`, `Get App`).
- **Centralized Illustration Asset System (`src/data/illustrations.ts`, `src/components/IllustrationSlot.astro`, `src/components/Icon.astro`, `public/illustrations/*-diagram.svg`)**:
  - Created 6 cohesive dark-editorial conceptual SVG diagrams (`hero-output-diagram.svg`, `source-rack-diagram.svg`, `slide-control-diagram.svg`, `drawing-zoom-diagram.svg`, `switchdeck-diagram.svg`, `audio-controls-diagram.svg`) matching `#09090D`, `#16161F`, `#FF795B`, `#EDEDF2`, and `#8990A6`.
  - Built `IllustrationSlot.astro` using Vite `import.meta.glob` so future drop-in `.webp` artwork (`hero-output.webp`, `source-rack.webp`, `slide-control.webp`, `drawing-zoom.webp`, `switchdeck.webp`, `audio-controls.webp`) activates automatically on the next build with zero code edits.
  - Added lightweight inline Lucide-style vector icon component (`Icon.astro`) and removed all emoji icons from the homepage.
- **New Visual-First Homepage Structure (`src/pages/index.astro`, `Hero.astro`, `ProductOverview.astro`, `ProductCapabilities.astro`, `PresenterControls.astro`, `TutorialSection.astro`, `src/styles/global.css`)**:
  - Reordered homepage: Hero (with dynamic version pill, `Get SwitchCast` / `Explore Features`, and prominent converging-output illustration) → Product Overview (3-pillar hairline strip) → Core Features (6 alternating illustration + text showcases, zero outdated v1.5 screenshots, legacy `#capabilities` anchor preserved) → Supporting Controls strip (`#controls`, emoji-free, linked to docs) → How SwitchCast Works (3-step connected workflow, legacy `#tutorials` anchor preserved, `View Full Tutorial` → `/docs/`) → Download (`#download`) → Footer.
  - Harmonized CSS design tokens to the `#09090D` / `#16161F` / `#FF795B` / `#EDEDF2` / `#8990A6` brand palette.
  - Historical screenshots in `public/screenshots/` preserved intact for Documentation Center reference.

---

## [3.5.0] — 2026-12-21

### Changed (Download UI/UX Cleanup)
- **Clear Navigation vs File Download CTAs (`src/components/Navbar.astro`, `src/components/Hero.astro`, `src/components/Footer.astro`, `src/components/docs/DocsSidebar.astro`)**:
  - Renamed Navbar (desktop + mobile), Hero primary CTA, Footer link, and Docs sidebar link pointing to `#download` to **`Get SwitchCast`** with navigation icons (instead of file-download icons) and descriptive `aria-label`s.
  - Preserved `Docs` link in both desktop and mobile navigation and `See How It Works` as the Hero secondary CTA.
- **Streamlined Download Section (`src/components/DownloadSection.astro`)**:
  - Made `#download` the single clear download location with **`Download Installer`** (primary coral button) and **`Download Portable ZIP`** (secondary button).
  - Displayed `v1.6.0`, `Windows 10/11 (x64)`, installer size (`42.5 MB`), portable size (`64.3 MB`), concise Installer vs Portable explanation (linked to `/docs/getting-started/#installer-vs-portable`), release notes link, all releases link, and SHA-256 copy button with `aria-live="polite"` feedback and clipboard fallback.
  - Replaced the repetitive 3-column `01 Download / 02 Install / 03 Present` box row with a compact quick-start guide strip linking to `/docs/first-presentation/`.
- **Cross-Origin Anchor Cleanup & Accessibility (`src/components/DownloadSection.astro`, `src/pages/docs/getting-started.astro`, `src/pages/releases/index.astro`, `src/pages/releases/[version].astro`, `src/styles/global.css`)**:
  - Removed ineffective HTML `download` attributes on external GitHub release asset links across all pages and added `rel="noopener noreferrer"`.
  - Tightened spacing between Hero and Product Capabilities and inside Download Section; added `scroll-margin-top: 96px` on `#download`.
  - Added `@media (prefers-reduced-motion: reduce)` (`scroll-behavior: auto`) and global `:focus-visible` outlines in `src/styles/global.css`.

---

## [3.4.0] — 2026-12-21

### Added (Smart Version-Aware Documentation System)
- **Centralized Feature Compatibility Registry (`src/data/feature-compatibility.json`, `src/utils/compatibility.ts`)**:
  - Cataloged 20 verified SwitchCast features with exact `introducedIn`, `modifiedIn`, `deprecatedIn`, `removedIn`, `docPath`, `releaseNotesTag`, and compatibility notes backed strictly by official GitHub release notes and v1.6.0 source inspection.
  - Marked unverifiable introduction versions as `"unknown"` (`presentation-cursor-toggle`, `hotkey-draw-mode`) so zero false warnings appear.
  - Mapped page-level requirements and change notes across all 14 docs guides.
- **Persistent Version Selector & Smart Notices (`src/components/docs/DocsVersionSelector.astro`, `FeatureAvailability.astro`, `DocsVersionHighlights.astro`, `src/layouts/DocsLayout.astro`, `src/styles/docs.css`)**:
  - Added accessible `SwitchCast Version` dropdown inside desktop sidebar and mobile collapsible menu, populated dynamically from `src/data/releases.json` and persisted in `localStorage` (`switchcast-docs-version`).
  - Added page-level and inline compatibility notices for supported, unavailable, changed, and removed states with direct **View Latest Documentation**, **Download Latest Version**, and **View Release Notes** links (no popups, no duplicate canonical URLs).
  - Added dynamic **Version Status** highlights panel on `/docs/` showing selected version, latest version, release date, summary, highlights, and update guidance for older versions.
- **Version-Aware Search & Release Sync (`src/data/docs.ts`, `src/pages/docs/index.astro`, `scripts/sync-release.mjs`, `src/data/release-compatibility-status.json`)**:
  - Attached verified `minVersion` and `changedIn` metadata to static search results so newer features remain discoverable with clear `Requires vX.X.X+` or `Updated in vX.X.X` badges updating live on version change.
  - Integrated `computeReleaseCompatibilityStatus` into `scripts/sync-release.mjs` to flag newly published unclassified releases in `src/data/release-compatibility-status.json` without overwriting curated compatibility metadata or inventing tutorials.
- **Automated Compatibility Test Suite (`scripts/test-docs-compatibility.mjs`, `package.json`)**:
  - Added `npm run test:compat` verifying registry integrity, latest/older version evaluation, changed/removed/unknown states, simulated future release (`v1.7.0`) flagging, and built HTML output.

---

## [3.3.0] — 2026-12-21

### Added (Complete User Documentation Center — Verified Against v1.6.0)
- **Documentation Architecture (`src/data/docs.ts`, `src/layouts/DocsLayout.astro`, `src/styles/docs.css`, `src/components/docs/*`)**:
  - Added reusable 3-column editorial `DocsLayout` (left grouped sidebar, main prose reading area with breadcrumbs and Prev/Next pager, right sticky "On This Page" TOC with scroll-spy, collapsible mobile `<details>` menu).
  - Added static components: `DocsSidebar.astro`, `DocsCallout.astro`, `DocsPager.astro`, `DocsFigure.astro`.
  - Added zero-backend client-side documentation search on `/docs/` matching titles, headings, descriptions, and keywords.
- **15 Public Documentation Pages (`src/pages/docs/`)**:
  - `/docs/` (landing page with search, Quick Start, Popular Tutorials, grouped topic cards, Troubleshooting, and latest release link).
  - `/docs/getting-started/`, `/docs/first-presentation/`, `/docs/sources-and-output/`, `/docs/powerpoint/`, `/docs/switching-modes/`, `/docs/presenter-controls/`, `/docs/annotations/`, `/docs/region-zoom/`, `/docs/media-and-audio/`, `/docs/shortcuts/`, `/docs/settings/`, `/docs/troubleshooting/`, `/docs/faq/`, `/docs/glossary/`.
  - All UI labels, workflows, supported file formats, switching modes, SwitchDeck controls, Drawing Tools, Region Zoom, Music Player, 11 default global shortcuts, and Settings options verified strictly read-only against SwitchCast desktop repo `v1.6.0`.
- **Site & SEO Integration (`src/components/Navbar.astro`, `src/components/Footer.astro`, `src/components/TutorialSection.astro`, `scripts/sitemap-integration.mjs`, `scripts/verify-seo.mjs`)**:
  - Added visible `Docs` navigation link to both desktop and mobile navbar.
  - Added `Documentation` and `Troubleshooting` footer links.
  - Added contextual doc links and `Read Full Documentation` CTA to homepage `TutorialSection.astro`, and updated chapter notes/labels to match v1.6.0.
  - Updated `sitemap-integration.mjs` to prioritize `/docs/` (`0.9`) and `/docs/*/` (`0.8`).
  - Expanded `scripts/verify-seo.mjs` to validate all 15 documentation pages and sitemap entries (1083/1083 passed).

---

## [3.2.0] — 2026-12-21

### Changed (Phase 1: Release Synchronization + Essential SEO)
- **Release Synchronization & Build Integration (`scripts/sync-release.mjs`, `package.json`)**:
  - Updated GitHub Releases API request to use `?per_page=100` with a 10-second timeout (`AbortSignal.timeout`) and explicit rate-limit reporting.
  - Added official highlights and summaries for `v1.6.0` and `v1.5.5` from published GitHub release notes.
  - Added markdown fallback extractors (`extractSummaryFromBody`, `extractHighlightsFromBody`) so future published releases receive concise summaries and highlights automatically.
  - Added atomic JSON writes (`writeJsonAtomic`) and `--allow-fallback` mode, refusing to overwrite valid local manifests on API failure, rate limit, or incomplete data.
  - Added `publishedAt` to `src/data/release.json` for accurate Schema.org `dateModified` metadata.
  - Integrated release sync into production builds via `"prebuild": "node scripts/sync-release.mjs --allow-fallback"`.
- **Synced Official Release Manifests (`src/data/releases.json`, `src/data/release.json`)**:
  - Synced 9 published stable releases from GitHub (`v1.6.0`, `v1.5.5`, `v1.5.0`, `v1.4.0`, `v1.3.0`, `v1.2.1`, `v1.2.0`, `v1.1.0`, `v1.0.0`).
  - Latest release updated to `v1.6.0` (`SwitchCast-Setup-v1.6.0-x64.exe` / `SwitchCast-v1.6.0-win-x64.zip`) with verified SHA-256 checksums.
- **Dynamic Release Tests & Verification (`scripts/test-release-order.mjs`, `scripts/verify-release.mjs`, `src/components/DownloadSection.astro`)**:
  - Removed hardcoded `v1.5.0` latest-release assertions in `test-release-order.mjs`; added dynamic semver selection checks, portable package sync checks, and markdown fallback extraction tests.
  - Expanded `verify-release.mjs` to validate `releaseTag`, `filename`, `portableFilename`, `portableDownloadUrl`, and `portableSha256` parity between `release.json` and `releases.json`.
  - Guarded SHA-256 checksum UI rendering in `DownloadSection.astro` when `sha256` is absent.
- **Custom Domain & Essential SEO (`astro.config.mjs`, `src/config/seo.ts`, `src/pages/index.astro`, `src/pages/releases/index.astro`, `public/robots.txt`, `scripts/sitemap-integration.mjs`, `scripts/generate-og.mjs`, `scripts/verify-seo.mjs`)**:
  - Updated canonical origin, sitemap, `robots.txt`, OG/Twitter URLs, and JSON-LD URLs to `https://switchcast.jeiziproductions.com/`.
  - Updated homepage `<title>`, `<meta name="description">`, and OG/Twitter descriptions to naturally target SwitchCast, Windows presentation software, presentation source switching, screen switching, and PowerPoint presentation control within length limits.
  - Updated `SoftwareApplication` JSON-LD with dynamic `softwareVersion` (`1.6.0`), `dateModified`, `releaseNotes`, `downloadUrl`, and `fileSize`.
  - Updated Release Center title to `"SwitchCast Releases — Latest & Previous Versions"` (52 chars HTML-escaped).
  - Updated `sitemap-integration.mjs` to populate per-release `lastmod` dates from `src/data/releases.json` (`publishedAt`).
  - Updated `scripts/generate-og.mjs` domain text to `https://switchcast.jeiziproductions.com` (existing custom `public/og-switchcast.png` preserved untouched).
  - Expanded `scripts/verify-seo.mjs` to assert zero `switchcast.wasmer.app` references in `<head>`, `robots.txt`, and `sitemap.xml`, single `og:url`/`twitter:url` tags, and JSON-LD `softwareVersion`/`downloadUrl`/`url` parity (633/633 passed).

---

## [3.1.0] — 2026-10-21

### Fixed (SEO & Open Graph Metadata Optimization)
- **Concise Homepage SEO Metadata (`src/config/seo.ts`, `src/pages/index.astro`)**:
  - Set `<title>` to `"SwitchCast — Screen Sharing for Meetings & Webinars"` (51 chars, < 60 chars).
  - Set `<meta name="description">` to `"Share one window and switch between apps, slides, cameras, and videos without interrupting meetings or webinars. Download SwitchCast for Windows."` (145 chars, target 140–155 chars).
  - Preserved canonical URL (`https://switchcast.wasmer.app/`) and SoftwareApplication JSON-LD structured data.
- **Dedicated Open Graph & Twitter/X Preview Tags (`src/layouts/BaseLayout.astro`)**:
  - Decoupled `og:title` and `twitter:title` from the raw HTML page title, setting them to `"SwitchCast — Share Once. Switch Seamlessly."` (44 chars, < 60 chars).
  - Set `og:description` and `twitter:description` to `"Share one window. Switch between apps, slides, cameras, and videos without interrupting your presentation."` (107 chars, < 125 chars).
  - Preserved active 1200×630 Open Graph banner image (`https://switchcast.wasmer.app/og-switchcast.png`) and `twitter:card` as `summary_large_image`.
  - Guaranteed zero duplicate tags across `<title>`, `<meta name="description">`, `og:title`, `og:description`, `twitter:title`, and `twitter:description`.
- **Release Pages Metadata Optimization (`src/pages/releases/index.astro`, `src/pages/releases/[version].astro`)**:
  - Set Release Center title to `"SwitchCast Releases — Download Previous Versions"` (48 chars).
  - Set Release dynamic detail titles to `"SwitchCast v${version} — Download & Release Notes"` (44 chars) with concise descriptions strictly under 160 characters.
- **Verification Suite Enhancement (`scripts/verify-seo.mjs`)**:
  - Expanded automated test suite from 277 to 426 assertions verifying character limits, tag uniqueness, and Open Graph content.

---

## [3.0.0] — 2026-10-20

### Added (Editorial Storyboard UI Refactor)
- **Continuous Global Editorial Grid System (`src/styles/global.css`)**:
  - Implemented `.editorial-shell`, `.editorial-tag`, and `.editorial-divider` utility tokens.
  - Replaced isolated, individually bordered cards and floating boxes with a continuous structural grid divided by 1px hairline separators (`var(--sc-border-base)`).
  - Enforced shared boundaries between adjacent cells with zero double borders.
- **Product Capabilities Asymmetric Grid (`src/components/ProductCapabilities.astro`)**:
  - Refactored 6 core capabilities into a continuous 12-column modular grid with asymmetric spans (8/4, 4/8, 6/6).
  - Integrated genuine application screenshots (`presenter-dock.webp`, `powerpoint.webp`, `music-playlists.webp`) and conceptual SVG diagrams (`single-output.svg`, `external-display.svg`, `source-switching.svg`).
  - Fixed and verified all image paths, completely eliminating broken image tags and placeholder labels.
- **Product Storyboard Tutorial System (`src/components/TutorialSection.astro`)**:
  - Redesigned Getting Started into a 6-chapter visual product storyboard sequence:
    - Chapter 01: *PREPARE* (`/screenshots/sources.webp`)
    - Chapter 02: *SHARE* (`/screenshots/presentation-output.webp`)
    - Chapter 03: *SWITCH* (`/screenshots/dashboard.webp`)
    - Chapter 04: *CONTROL* (`/screenshots/presenter-dock.webp`)
    - Chapter 05: *PRESENT* (`/screenshots/powerpoint.webp`)
    - Chapter 06: *PLAY* (`/screenshots/music-playlists.webp`)
  - Implemented alternating two-column layouts on desktop and stacked mobile order.
  - Replaced redundant cards with clean vertical numbered step lists separated by subtle dividers.
  - Built an accessible full-resolution screenshot Lightbox modal with zoom button, backdrop click, and Escape-key dismissal.
- **Compact Presenter Controls Matrix (`src/components/PresenterControls.astro`)**:
  - Converted bulky cards into a compact 3×2 continuous matrix with 1px hairline dividers, control icons, and verified keyboard shortcuts.
- **Streamlined Download Section (`src/components/DownloadSection.astro`)**:
  - Removed nested card bloat; restructured into a single grid-aligned editorial container.
  - Kept official Windows Setup EXE as primary CTA (`SwitchCast-Setup-v1.5.0-x64.exe`), with portable ZIP link, compact 3-step setup (`Download → Install → Present`), and quiet SHA-256 copy button.
- **Hero & Navigation Refinement (`src/components/Hero.astro`, `src/components/Navbar.astro`)**:
  - Reduced unnecessary vertical space, aligned container widths, and added a subtle 1px lower grid boundary.
  - Synchronized navigation order: Capabilities -> How It Works -> Controls -> Releases -> Download.
  - Refactored mobile navigation into a single, unified Raycast-inspired glass overlay panel (`.mobile-panel`):
    - Merged header row (SwitchCast brand logo & dedicated close X button) inside the blurred glass panel rather than floating detached.
    - Softened and dimmed page background via fixed `.mobile-backdrop` with `backdrop-filter: blur(14px)`.
    - Added body scroll locking (`overflow: hidden`) during mobile menu interaction with Escape and backdrop click dismissal.
    - Preserved full desktop navigation pill and functionality completely intact.
- **Verification & Testing**:
  - `npm run check` (0 errors, 0 warnings, 0 hints across 35 files).
  - `npm run release:verify` (All 7 releases verified).
  - `npm run build` (16 static HTML pages generated in static mode).
  - `npm run seo:verify` (277/277 passed).
  - Visual browser QA on desktop (1920/1440px) and mobile viewports (390×844) confirming zero horizontal overflow and responsive layout.

---

## [2.5.0] — 2026-10-20

### Added (Editorial Grid & Product Tutorial Landing Page)
- **New Homepage Layout & Simplified Structure (`src/pages/index.astro`)**:
  - Rebuilt the homepage into an editorial, tutorial-driven landing page: Floating Glass Navigation -> Minimal Hero -> Product Capabilities Grid -> Product Tutorials -> Presenter Controls -> Windows Installer Download -> Spacious Editorial Footer.
  - Temporarily removed the cinematic product showcase (`ProductShowcase.astro`) and in-browser simulator (`ProductExperience.astro`) from the live homepage, preserving their source code completely in the repository for future reintroduction without loading unnecessary JavaScript.
- **Asymmetric Editorial Capabilities Grid (`src/components/ProductCapabilities.astro`)**:
  - Implemented a 12-column asymmetric CSS Grid inspired by Raycast editorial design principles, featuring 1px dividers, dark gradient card surfaces, and coral accents.
  - Highlights 6 core capabilities with zero technical developer jargon:
    - 01: *One Shared Window* ("Share once. Switch between everything you present.")
    - 02: *External Displays* ("Present to a meeting, projector, or second screen.")
    - 03: *Presenter Dock* ("Keep essential controls within reach.")
    - 04: *Source Switching* ("Move between apps, slides, videos, and cameras.")
    - 05: *PowerPoint & Media* ("Present slides, images, and videos without switching your shared window.")
    - 06: *Background Music* ("Manage presentation music independently of your visual content.")
- **Custom Original SVG Illustration System (`public/illustrations/`)**:
  - Authored 7 dark isometric line art SVG illustrations with thin strokes (1–1.5px), subtle depth, and coral accents (`#ff7a59`):
    - `single-output.svg` (Multi-source convergence into single presentation window)
    - `source-switching.svg` (Seamless source selection and output cut with 0ms drop)
    - `presenter-dock.svg` (Always-on-top companion dock with hotkey annotations)
    - `media-presentation.svg` (Direct PowerPoint deck and MP4 video playback surfaces)
    - `audio-isolation.svg` (Isolated walk-in music playlist alongside video sound)
    - `external-display.svg` (Primary presenter workspace routing clean output to projector)
    - `presentation-workflow.svg` (3-stage presentation setup and streaming flow)
- **Authentic Application Screenshot Asset Architecture (`src/data/tutorial-assets.ts`, `docs/SCREENSHOT_ASSETS.md`)**:
  - Configured 10 predictable screenshot slots for the real Windows desktop application (Dashboard, Sources, Queued Sources, Output Window, Presenter Dock, PowerPoint, Video Playback, Music Playlists, Displays, Settings).
  - Configured concept fallback illustrations for all slots until real screenshots are supplied, guaranteeing zero broken images or layout shifts.
  - Documented capture instructions, aspect ratios, recommended resolutions, and integration steps in `docs/SCREENSHOT_ASSETS.md`.
- **Step-by-Step Practical Tutorials (`src/components/TutorialSection.astro`)**:
  - Authored 5 instructional guides matching verified SwitchCast v1.5.0 features:
    - 01: *Prepare your presentation* (Sources library and queuing)
    - 02: *Start with one shared window* (Presentation output in Zoom/Teams/Meet)
    - 03: *Switch without interrupting your meeting* (Switching modes: Live Only, Active + Live, Active Only)
    - 04: *Control your presentation anywhere* (Presenter Dock, Pause, Blackout, Hotkeys)
    - 05: *Present more than just windows* (PowerPoint slide stepping, MP4 video playback, walk-in music)
  - Features alternating two-column layouts on desktop and single-column reading flow on mobile.
  - Built lightweight accessible image lightbox modal with zero third-party dependencies (Escape key, backdrop dismissal, full accessibility).
- **Small Illustrated Presenter Controls Grid (`src/components/PresenterControls.astro`)**:
  - Highlights 6 verified presenter controls with keyboard hotkeys (`Ctrl+Shift+→/←`, `Ctrl+Shift+P`, `Ctrl+Shift+B`, Modes L/A+L/A, Always on Top, `Ctrl+Shift+1..5`).
- **Navigation & Mobile Responsiveness (`src/components/Navbar.astro`, `src/components/Footer.astro`)**:
  - Synchronized navigation links (`How It Works`, `Capabilities`, `Controls`, `Releases`, `Download`).
  - Verified mobile responsive layouts at 390px, 360px, and 768px with zero horizontal document overflow.

---

## [2.4.0] — 2026-10-20

### Added (Official Windows Setup EXE as Primary Download)
- **Windows Setup Installer as Primary Download Target**:
  - Designated `SwitchCast-Setup-v1.5.0-x64.exe` (44.5 MB, 44,451,001 bytes, SHA-256: `7D193E6AEAAA698BE7D9BB944C30C225618A11F19E5E693F23C611A657AA2351`) as the primary recommended package for v1.5.0.
  - Preserved `SwitchCast-v1.5.0-win-x64.zip` (64.0 MB, 67,121,906 bytes, SHA-256: `13553770161D343C8A116DDF31099FD4D2DB47D819462EE5F5866909649A7FC9`) as the alternate portable version with separate metadata and independent verification checksum.
- **Enhanced Release Synchronization (`scripts/sync-release.mjs`)**:
  - Updated asset selection pipeline to prefer official Windows x64 setup EXE installers while retaining ZIP packages as portable alternatives.
  - Implemented separate checksum matching per binary asset, resolving canonical SHA-256 hashes directly from GitHub API asset digests with remote `.sha256` asset fallback.
  - Ensured future releases cleanly support both installer EXE and portable ZIP assets without hash cross-contamination.
- **Verification Harness Expansion (`scripts/verify-release.mjs`, `scripts/test-release-order.mjs`)**:
  - Removed ZIP-only verification constraints; added full validation for both `.exe` and `.zip` packages, package-specific checksum filenames, and portable package URLs.
  - Updated regression test assertions to verify v1.5.0 primary Setup EXE and alternate portable ZIP.
- **Homepage Download Section Updates (`src/components/DownloadSection.astro`)**:
  - Primary button: "Download for Windows" targeting `SwitchCast-Setup-v1.5.0-x64.exe`.
  - Supporting label: "Setup Installer · Windows x64 · 44.5 MB".
  - Subtle secondary option link: "Prefer the portable version? Download ZIP".
  - Quick Setup updated for installer workflow: 01 Download, 02 Install (Run setup wizard), 03 Present (Launch from Start Menu or Desktop shortcut).
  - Quick checksum toggle configured to copy installer SHA-256 hash.
- **Hero Messaging Alignment (`src/components/Hero.astro`)**:
  - Replaced outdated "No Installation Wizard" messaging with "Easy Windows Setup · Local-First · No Remote Tracking".
- **Release Center & Detail Pages (`src/pages/releases/index.astro`, `src/pages/releases/[version].astro`)**:
  - Dual action buttons: Primary "Download Installer (.exe)" and secondary "Download Portable ZIP".
  - Separate checksum display blocks and one-click copy buttons for both installer and portable packages.
  - Added "Installation & Getting Started" guide on release detail page.
  - Updated hosting notice to reflect installer and portable package coexistence.
- **SEO Structured Data**:
  - Verified `SoftwareApplication` JSON-LD schema on homepage points to `SwitchCast-Setup-v1.5.0-x64.exe` with `44.5 MB` file size.

---

## [2.3.0] — 2026-10-20

### Added (Premium Editorial Footer High-Pass)
- **Mobbin-Inspired Editorial Footer Architecture (`src/components/Footer.astro`)**:
  - Replaced the compact utilitarian footer with a spacious, typography-driven editorial footer adhering to Mobbin's visual principles while strictly preserving SwitchCast's distinct visual branding.
  - Palette: Deep near-black background (`#050507`), subtle upper divider (`rgba(255, 255, 255, 0.08)`), refined typography hierarchy, and restrained SwitchCast coral accent highlights (`#ff7a59`).
  - Multi-column editorial layout:
    - **Brand Column (Left)**: SwitchCast vector icon and title, evocative product descriptor (*"One shared window. Everything you present."*), and formal creator attribution (*"Created by John Christopher King Zamora / A Jeizi Productions project"*).
    - **Navigation Columns (Right)**:
      - `Product`: `How It Works` (`/#showcase`), `Interactive Demo` (`/#demo`), `Download for Windows` (`/#download`).
      - `Releases`: `Latest Release (v1.5.0)` (`/releases/v1.5.0/`), `All Versions` (`/releases/`), `GitHub Repository` (`https://github.com/jczamora-git/SwitchCast`).
      - `Creator`: `Jeizi Productions` (`https://jeiziproductions.com`), `Contact Developer` (`mailto:jeizi.productions@gmail.com`).
  - Dynamic release metadata integration: Uses `getLatestRelease()` to dynamically generate `Latest Release v${releaseData.version}` linking directly to its release detail page.
  - Bottom copyright row: Clean dynamic copyright (`© 2026 SwitchCast. All rights reserved. • Built by John Christopher King Zamora`) and standalone application indicator.
- **Oversized Background Wordmark (`SWITCHCAST`)**:
  - Implemented an oversized typography display feature spanning the bottom of the footer: `font-size: clamp(5.5rem, 17.5vw, 18.5rem)`.
  - Subtle dark-gray contrast gradient with faint coral warmth (`rgba(255, 255, 255, 0.045)` to `rgba(255, 122, 89, 0.015)`).
  - Strictly decorative (`aria-hidden="true"`, `pointer-events: none`, `user-select: none`).
  - Contained within `overflow: hidden` bounding wrapper with bleed effect; verified zero horizontal document overflow across all viewports.
- **Seamless Dark Section Transition (`src/components/DownloadSection.astro`)**:
  - Refined download section lower edge with subtle vertical gradient fade into the deep `#050507` footer surface, avoiding jarring surface contrasts while preserving natural document scrolling.
- **Subtle Interactions & Accessibility**:
  - Restrained hover micro-interactions (soft coral text shifts and directional underlines).
  - Explicit keyboard focus rings (`outline: 2px solid var(--accent-coral)`).
  - Full `prefers-reduced-motion` compliance.
- **Responsive Adaptations**:
  - Desktop (1440px): 4-column balanced grid with generous negative space and giant wordmark.
  - Tablet / Mobile (390px, 768px): Stacks brand information with a clean 2-column navigation grid, scaling wordmark to `clamp(4rem, 16vw, 7.5rem)`.
- **Browser Subagent Visual QA**:
  - Verified across Desktop (1440x900), Mobile (390x844), and Release Catalog (`/releases/`) with automated screenshot captures.

---

## [2.2.0] — 2026-10-20

### Added (Premium Product Experience & Glass Navbar Redesign)
- **Removal of Technical Developer Scenes & Metrics**:
  - Completely purged code editor views (`PresentationCoordinator.cs`, `Renderer.cs`, C# method implementations), Direct3D latency claims, pipeline reliability percentages, and cloud telemetry counters from the showcase.
  - Refocused the showcase on a realistic business presentation workflow: **"One Meeting. Multiple Sources. One Shared Window."**
- **Real-World Presenter Showcase (`src/components/ProductShowcase.astro`)**:
  - Implemented 4 connected business presentation scenes based on an executive Quarterly Business Review:
    - `01 / PREPARE ("Everything ready")`: Session Manager queueing business sources (`Quarterly Review.pptx`, `Sales Dashboard — Browser`, `Product Walkthrough.mp4`, `Presenter Camera`) with active/next indicators and staged preview.
    - `02 / SHARE ("Share once")`: Presentation Output window displaying a professional business slide with key metrics (+38% YoY, 94% Retention, 12,400+ Teams) and quarterly performance chart.
    - `03 / SWITCH ("Switch seamlessly")`: Single persistent output window smoothly cycling through Sales Dashboard, Walkthrough Video, and Presenter Studio Camera without changing the screen share.
    - `04 / CONTROL ("Stay in control")`: Floating Presenter Dock with slide navigation (`‹ Slide 4 / 18 ›`), Freeze-Frame Pause, and Blackout curtain demonstration.
  - Mobile-first adaptation: Prioritizes large audience output previews, legible metrics, and tap-friendly scene selector buttons without horizontal overflow.
- **Premium Floating Glass Navigation (`src/components/Navbar.astro`)**:
  - Refined floating navbar with dark translucent glass (`rgba(24, 25, 34, 0.78)` to `rgba(14, 15, 21, 0.84)`), 22px backdrop blur, subtle 1px border, and top-edge light reflection highlight (`inset 0 1px 0 0 rgba(255, 255, 255, 0.14)`).
  - Navigation links: `How It Works`, `Try Demo`, `Why SwitchCast`, `Releases`, GitHub repo icon, and Coral `Download` button.
  - Added full-screen dimmed backdrop overlay for mobile menu drawer with Escape key, outside-click, and link selection auto-dismissal.
- **Anchor Offset & Scroll Clearance (`src/styles/global.css`)**:
  - Configured `html { scroll-padding-top: 104px; }` and `.section, .hero-section { scroll-margin-top: 104px; }` ensuring zero heading overlap under the floating navbar.
- **Dedicated Interactive Simulator Entry Point (`src/components/ProductExperience.astro`)**:
  - Streamlined `ProductExperience.astro` to provide a dedicated hands-on invitation (*"Try It Yourself" / "Hands-on Interactive Simulator"*).
  - Removed redundant duplicate workflow steps to keep homepage concise and non-repetitive.
- **Comprehensive Visual & Browser QA**:
  - Executed browser subagent testing on desktop (1280x800) and mobile (390x844) viewports confirming zero overlap, real-world scenes, and working mobile navigation.

---

## [2.1.0] — 2026-10-20

### Added (Cinematic Website & Product Experience High-Pass)
- **Floating Inset Navigation Bar (`src/components/Navbar.astro`)**:
  - Implemented centered floating dark surface (`max-width: 1140px`, `top: 0.85rem`) with 20px backdrop blur, subtle 1px border, and controlled shadow.
  - Desktop: SwitchCast brand icon and title | `How It Works`, `Simulator`, `Why SwitchCast`, `Releases` | GitHub repository link + Download button.
  - Mobile: Floating pill with logo and animated hamburger toggle button. Dropdown card drawer includes all navigation routes, GitHub repository link, and full-width Download CTA. Auto-closes on link selection, outside click, and Escape key.
- **Hero Hierarchy & Supporting Copy Refinement (`src/components/Hero.astro`)**:
  - Preserved headline `SHARE ONCE. SWITCH SEAMLESSLY.`.
  - Added product identifier pill: `SwitchCast for Windows · v1.5.0` with subtle coral pulse indicator.
  - Updated supporting copy to exact value proposition: *"Switch between apps, slides, cameras, and media without changing the window your audience sees."*
  - Dual CTAs: `Download for Windows` (`#download`) and `See How It Works` (`#showcase`).
- **Cinematic Product Showcase (`src/components/ProductShowcase.astro`)**:
  - Created a dedicated, reusable component showcasing the authentic Windows desktop presentation environment with subtle coral glow backdrop.
  - 4-scene interactive storyboard:
    - `01 One Window`: Presentation Output displaying keynote slide deck with live audience view pill.
    - `02 Switch Sources`: Seamless source transition into live code editor window.
    - `03 Stay in Control`: Zoomed view of Floating Presenter Dock with Next/Prev source, slide counter (`4 / 18`), Freeze-Frame Pause, and Blackout curtain.
    - `04 Ready to Present`: Unified presentation workflow showing Control Application queue, active mode bar, and floating dock.
  - Autoplays smoothly (4.5s per scene), pauses when offscreen (`IntersectionObserver`), respects `prefers-reduced-motion`, with manual tab triggers and Play/Pause control. Zero layout shift.
  - Mobile adaptation: Responsive portrait stage with bold titles, readable text, and tap-friendly tabs.
- **Interactive Simulator Preservation (`src/components/ProductExperience.astro`)**:
  - Maintained complete interactive simulator (`InteractiveDemo.astro`) as a dedicated hands-on section with `#demo` and `#experience` anchor support.
  - Accompanied by the 3 simple steps: Select, Share, Switch.
- **Anchor Navigation & Scroll Alignment (`src/styles/global.css`)**:
  - Configured `html { scroll-padding-top: 96px; }` and `.section { scroll-margin-top: 96px; }` to eliminate heading clipping under the floating navbar.
- **Download Section Polish (`src/components/DownloadSection.astro`)**:
  - Updated section title to `Ready for Your Next Presentation?` and button to `Download for Windows`.
- **Browser Visual Verification**:
  - Completed end-to-end browser subagent verification on desktop (1920x1080) and mobile (390x844) viewports.

---

## [2.0.0] — 2026-10-20

### Added (SwitchCast v1.5.0 Release Integration & Website Overhaul)
- **Official SwitchCast v1.5.0 Publication & Synchronization**:
  - Integrated official release `v1.5.0` as the latest stable Windows release (`SwitchCast-v1.5.0-win-x64.zip`, 64.0 MB, 67,120,738 bytes).
  - Pinned SHA-256 verification hash `DE5D44FDE3BDECF4094A2618E042DFBF4146DABFB1B698D6484E4C7B0C9EB324` with dedicated `.sha256` download asset.
  - Successfully synced complete 7-release historical catalog (`v1.5.0`, `v1.4.0`, `v1.3.0`, `v1.2.1`, `v1.2.0`, `v1.1.0`, `v1.0.0`).
- **Release Synchronization Overhaul (`scripts/sync-release.mjs`)**:
  - Fixed sync script to gracefully handle published releases without Windows ZIP archives as `downloadable: false`, `package: null`, and status `Download Unavailable` without skipping or crashing.
  - Preserved release notes, publication dates, and GitHub links for non-downloadable releases.
  - Enforced strict semantic version ordering over GitHub publication timestamps (`1.5.0 > 1.4.0 > 1.3.0 > 1.2.1 > 1.2.0 > 1.1.0 > 1.0.0`).
  - Added release deduplication by version.
- **Dynamic Release Verification & Order Regression Tests**:
  - Refactored `scripts/verify-release.mjs` and `scripts/test-release-order.mjs` to remove hardcoded version `1.2.1` and release count `4`.
  - Added automated test cases for semver vs timestamp anomalies, non-downloadable published release handling, deduplication, and brief changelog highlights.
- **Product Capabilities & Positioning Update**:
  - Updated positioning to "A simpler way to manage everything you present" across Hero, ProductExperience, and WhySwitchCast.
  - Highlighted PowerPoint slide support, live slideshows, webcam feeds, background music playlists, and external display routing.
  - Updated privacy language: "No remote tracking. Local-first performance and diagnostics."
  - Added compact "What's New in v1.5" highlight card in the download area.
- **Interactive Simulator Expansion**:
  - Added PowerPoint Slideshow with Previous / Next slide stepping controls in both dashboard and floating dock.
  - Added simulated Webcam / Camera video source with synthetic preview (zero permissions or hardware capture).
  - Added Background Music view with local playlist preview, track controls, volume, and mini floating dock audio button.
  - Added compact Performance & Telemetry monitor in Settings (labeled DEMO DATA, strictly zero GPU probing).
  - Added Flow 6 to interactive demo test suite (`scripts/test-demo-store.mjs`).
- **Evergreen Social Artwork & SEO Updates**:
  - Updated Open Graph artwork badge to `Free • Standalone` (version-independent) and regenerated `public/og-switchcast.png`.
  - Updated `SoftwareApplication` JSON-LD schema, sitemap generator, and SEO metadata to reflect v1.5.0.

---

## [1.9.0] — 2026-10-10

### Added (Production SEO & Open Graph Overhaul)
- **Centralized SEO Architecture (`src/config/seo.ts`)**:
  - Centralized production origin (`https://switchcast.wasmer.app`), default title, description, and canonical trailing-slash URL generator.
- **Reproducible 1200x630 Open Graph Generator (`scripts/generate-og.mjs`)**:
  - Implemented automated Sharp-based generator creating a 1200x630 px PNG (`public/og-switchcast-v2.png` and `public/og-switchcast.png`).
  - Optimized file size from 1.48 MB down to 85.1 KB with authentic vector logo, editorial typography, platform pills, and live presenter dock preview.
  - Added safe area padding (>80px) for zero-clipping social link previews.
- **Automated XML Sitemap Integration (`scripts/sitemap-integration.mjs`)**:
  - Added custom Astro build integration generating `dist/sitemap.xml` with all 6 canonical routes.
  - Strictly excluded duplicate version aliases (`/releases/1.2.1/`) from sitemap.
- **Search Engine Canonicalization & Alias Noindex Handling**:
  - Standardized trailing slash URLs across navbar, footer, buttons, and detail pages.
  - Added `<meta name="robots" content="noindex, follow" />` on non-canonical version aliases while preserving bookmarks.
- **Page-Specific Schema.org Structured Data**:
  - Bound authoritative `SoftwareApplication` JSON-LD schema exclusively to homepage (`/`).
  - Added `BreadcrumbList` schema to Release Center (`/releases/`) and release detail pages (`/releases/v1.2.1/`).
- **Google Search Console Readiness**:
  - Deployed verification file `public/google8e150a81a712479d.html` and meta tag `<meta name="google-site-verification" content="google8e150a81a712479d" />`.
  - Documented setup guide in `docs/deployment/SEO.md`.
- **20-Point Automated Verification Suite (`scripts/verify-seo.mjs`)**:
  - Added `npm run seo:verify` covering 179 distinct assertion checks across build outputs.

---

## [1.8.0] — 2026-10-10

### Fixed (Open Graph Domain & Scraper Cache-Busting)
- **Active Wasmer Domain Realignment**:
  - Updated `astro.config.mjs`, `BaseLayout.astro`, releases pages, and `robots.txt` from non-resolving placeholder domain `https://switchcast.jeiziproductions.com` to the live active domain `https://switchcast.wasmer.app`.
  - Fixed 404 response on social crawler image scrapers fetching `og-switchcast.png`.
- **Open Graph Asset Cache-Busting**:
  - Appended version parameter `?v=1.2.1` to `<meta property="og:image">` and `twitter:image` to bust edge proxy and social crawler image caches.

---

## [1.7.0] — 2026-10-10

### Changed (SwitchCast v1.2.1 Release Integration)
- **Official SwitchCast v1.2.1 Publication**:
  - Integrated newly published release `v1.2.1` as the latest stable Windows release (`SwitchCast-v1.2.1-win-x64.zip`, 63.8 MB, 66,891,945 bytes).
  - Pinned SHA-256 ZIP verification hash `0A6D1EB0970800CF971ACFC2799908FE8D5B38AFFAE2DB6A7513B8B917DF643C` with separate `.sha256` download asset.
  - Moved `v1.2.0` to previous versions list; preserved all historical releases (`v1.2.0`, `v1.1.0`, `v1.0.0`) with direct downloads.
- **Brief v1.2.1 User-Facing Changelog**:
  - Added 4 concise highlights to `sync-release.mjs` and release manifests: media source presentation output activation, enhanced dock with direct source unqueue, fixed mixed-source queue navigation, and updated application branding.
- **Homepage & Release Center Consistency**:
  - Automatically synchronized `src/data/release.json` and `src/data/releases.json`.
  - Homepage Hero, Download Section, JSON-LD `SoftwareApplication` schema, and Release Center catalog seamlessly reflect `v1.2.1`.
  - Statically generated detail pages `/releases/v1.2.1/` and `/releases/1.2.1/` with overview highlights, package downloads, and collapsible full documentation.
- **Authentic Branding Asset Synchronization**:
  - Imported updated multi-resolution `SwitchCast.ico` (22,089 bytes) from desktop project `Assets/` into `public/favicon.ico` and `public/assets/SwitchCast.ico`.
- **Harness & Verification Hardening**:
  - Updated `scripts/verify-release.mjs` and `scripts/test-release-order.mjs` to validate 4 releases with `v1.2.1` as latest.

---

## [1.6.0] — 2026-10-10

### Changed (Interactive Demo UI/UX High-Pass & Website Navigation)
- **Stable Demonstration Window Geometry**:
  - Stabilized desktop demo layout (`.demo-grid: minmax(0, 1.2fr) minmax(0, 0.95fr)`) with fixed height (`height: 520px`) and dedicated internal vertical scrolling on `.win-content` and `.sources-catalog-list`, eliminating layout shifting across tab switches or presentation states.
  - Pinned presentation canvas strictly to `aspect-ratio: 16 / 9; width: 100%;` to maintain constant visual framing.
  - Implemented stable explanation container (`min-height: 86px`) to prevent right-column height jumps upon interaction.
- **Unified Single Explanation System**:
  - Consolidated overlapping instructional copy into ONE dynamic explanation card titled `WHAT THIS DOES` (default: *"Explore the controls to see how SwitchCast works."*).
  - Standardized all interaction explanations to 15–25 word single-sentence descriptions.
  - Removed clutter: meeting tip dashed banner, verbose subheaders, and clunky 4-step workflow chip badges.
- **Dedicated Mobile Demonstration Layout**:
  - Implemented top-level mobile view switcher (`[ SwitchCast App ] [ Audience Output ] [ Presenter Dock ]`) on screens `<= 1024px`.
  - Replaced vertical sidebar with responsive horizontal navigation pills for the App view on mobile.
  - Adapted Presenter Dock into a touch-friendly wrapped control grid while retaining full shared state synchronization with `DemoStore`.
- **Website Navigation Polish**:
  - Removed redundant `v1.2.0` badge beside SwitchCast in the top website navbar (`Navbar.astro`).

---

## [1.5.0] — 2026-10-10

### Changed (Release Center History Correction & Brief Changelogs)
- **Official SwitchCast v1.1.0 Publication**:
  - Removed outdated "Development Milestone", "Not Published", and "No Binary Package Available" statuses now that v1.1.0 has been officially published on GitHub Releases.
  - Linked real official downloadable Windows asset (`SwitchCast-v1.1.0-win-x64.zip`, 61.6 MB) with direct download button.
  - Extracted asset digest (`B743987499576EDAD4176F4A8B8CA66E0D0570D3E8CE6D9BA02298A7C23D46F4`) with one-click copy button without inventing a non-existent standalone `.sha256` download file.
- **Strict Semantic Version Ordering**:
  - Pinned `v1.2.0` strictly as "Latest Release" based on semantic version hierarchy (`1.2.0 > 1.1.0 > 1.0.0`) despite GitHub's `published_at` timestamp showing v1.1.0 published at a later time.
  - Pinned `v1.1.0` as "Previous Release" and `v1.0.0` as "Initial Release".
  - Created automated regression test (`scripts/test-release-order.mjs` via `npm run test:releases`) proving semantic order stability across future synchronizations.
- **Concise User-Facing Changelog Highlights**:
  - Simplified changelog presentation across the entire website to 3–4 concise bullet points per version, eliminating internal implementation jargon (Direct3D, COMException, HWND, threading internals).
  - Placed "What's New in vX.X.X" highlights prominently at the top of individual release pages (`/releases/[version]/`), with full technical documentation housed in an accessible collapsible section.
- **Release Synchronization & Verification Hardening**:
  - Updated `scripts/sync-release.mjs` to seamlessly merge official published metadata for `v1.1.0` while maintaining idempotent deduplication.
  - Updated `scripts/verify-release.mjs` to accept digest-only checksums when no standalone file asset is uploaded.

---

## [1.4.0] — 2026-10-10
 
### Added (Interactive Product Demonstration Simulation)
- **Interactive SwitchCast Demonstration Simulator (`src/components/demo/InteractiveDemo.astro`)**:
  - Replaced the static Product Experience mockup with a fully functional, authentic browser simulation of the SwitchCast desktop application.
  - Replicated WinUI 3 desktop shell with custom title bar, navigation sidebar, 4-column status strip, and Fluent-styled controls.
  - Implemented 3 application tabs: **Dashboard** (presentation status, active source selector, pause/blackout toggles, live queue list), **Sources** (category tabs for Application Windows, Displays, and Media with search and queue toggling), and **Settings** (General & About v1.2.0, platform metadata, theme preview).
  - Implemented **Presentation Output Window** displaying 6 distinct source previews (Web Browser, PowerPoint Slides, VS Code Editor, Hardware Displays 1 & 2, Media Video, and System Architecture Diagram), standby screen, frozen frame pause indicator, and 100% opaque privacy blackout curtain.
  - Implemented **Floating Presenter Dock** with on-air status pill, previous/next source switching, switching mode toggles (`Live Only`, `Active + Live`, `Active Only`), pause, blackout, stop presenting, borderless fullscreen toggle, and adaptive video transport controls (play/pause, seek -10s/+10s, restart, timeline progress, volume slider, mute).
  - Implemented **Dynamic Explanation Card (`CONTROL EXPLAINED`)** updating seamlessly on every user interaction with human-friendly descriptions.
  - Implemented **Guided Workflow Tracker** tracking 4 steps: 1. Add Sources -> 2. Open Output -> 3. Start Presenting -> 4. Switch Sources.
  - Implemented **Reset Demo** button restoring initial simulator defaults without reloading the page.
- **Simulator Architecture & Pure State Engine**:
  - `src/scripts/demo/demo-types.ts`: Comprehensive TypeScript types.
  - `src/scripts/demo/demo-data.ts`: 7 synthetic demo sources and initial state.
  - `src/scripts/demo/demo-store.ts`: Single-source-of-truth state container with subscription pattern, video timeline loop, and prerequisite checking.
  - `src/scripts/demo/demo-controller.ts`: Pure Vanilla DOM controller connecting UI events to `DemoStore`.
  - `src/styles/interactive-demo.css`: Authentic WinUI 3 styling and responsive layout (side-by-side desktop view, mobile view switcher).
  - `scripts/test-demo-store.mjs`: Node test suite validating all 5 interactive simulation user flows via `npm run test:demo`.
 
---

## [1.3.1] — 2026-10-10

### Added (Historical Version Timeline — v1.1.0 Milestone)
- **SwitchCast v1.1.0 Historical Development Milestone**:
  - Added intermediate milestone `v1.1.0` (tagged in local repository on October 9, 2026) to the version history timeline between `v1.2.0` and `v1.0.0`.
  - Audited and verified changes from desktop Git commit history: direct local media presentation (Images & Videos), initial local media audio playback, floating presenter dock dragging improvements, unified stop presenting workflow, and UI dropdown overflow constraints.
  - Clearly marked `v1.1.0` as `Development Milestone / Not Published` with zero fake download buttons, zero fabricated ZIP packages, and no dangling checksum or GitHub Release links.
  - Statically generated detail routes `/releases/v1.1.0/` and `/releases/1.1.0/` with milestone notices and verified notes.
- **Release Data & Synchronization Hardening**:
  - Extended `src/utils/releases.ts` with explicit `published` and `downloadable` flags.
  - Hardened `scripts/sync-release.mjs` to protect unpublished milestones from being overwritten or deleted across remote synchronizations.
  - Updated `scripts/verify-release.mjs` to enforce contracts for both published downloadable releases and unpublished development milestones.

---

## [1.3.0] — 2026-10-10

### Added (Release Center Implementation)
- **Official SwitchCast Release Center (`/releases/`)**:
  - `src/pages/releases/index.astro`: Comprehensive release catalog featuring prominent latest release showcase (`v1.2.0`), direct Windows download button, SHA-256 verification hash copy, and chronological previous version history (`v1.0.0`).
- **Dynamic Static Version Detail Pages (`/releases/[version]/`)**:
  - `src/pages/releases/[version].astro`: Pre-rendered static pages for all versions (`v1.2.0`, `1.2.0`, `v1.0.0`, `1.0.0`) with formatted changelogs, system specs, direct package download, and breadcrumb back navigation.
- **Centralized Release Manifest Architecture**:
  - `src/data/releases.json`: Centralized single source of truth containing structured records for all published releases.
  - `src/utils/releases.ts`: Typed data access helpers (`getAllReleases`, `getLatestRelease`, `getPreviousReleases`, `getReleaseByVersion`).
  - `src/utils/markdown.ts`: Pure TypeScript markdown parser rendering release notes cleanly into accessible HTML without external dependencies.
- **Automated Synchronization & Verification Workflows**:
  - `scripts/sync-release.mjs`: Extracted official GitHub releases, assets, sizes, and release notes; keeps `releases.json` and `release.json` synchronized. Added `npm run releases:sync` alias.
  - `scripts/verify-release.mjs`: Validates release manifest schema, download URLs, archive file extensions, and optional checksums. Added `npm run releases:verify` alias.
- **Navigation & Homepage Integration**:
  - Added `Releases` (`/releases`) to header navbar and mobile drawer menu with root-relative navigation anchors.
  - Added `Releases` link to site footer.
  - Updated homepage download section with prominent `View All Releases →` link.

---

## [1.2.1] — 2026-10-10

### Changed (Product Website Redesign)
- **Reduced Page to 4 Core Sections**:
  - `Hero.astro`: Replaced crowded technical layout with bold headline *"SHARE ONCE. SWITCH SEAMLESSLY."*, concise value proposition, subtle release pill, and prominent download CTA.
  - `ProductExperience.astro`: Replaced artificial code/stream mockup with clean presentation canvas showcase and 3 concise steps (*SELECT -> SHARE -> SWITCH*).
  - `WhySwitchCast.astro`: Replaced bloated 9-card feature grid with 3 focused, human-centered use cases (*Business Meetings*, *Webinars & Online Classes*, *Live Demonstrations*).
  - `DownloadSection.astro`: Replaced technical architecture boxes with focused download card, 3-step setup, and quiet SHA-256 copy toggle.
- **Simplified Navigation**: Condensed header to 3 links (*How It Works*, *Why SwitchCast*, *Download*), GitHub link, and download CTA.
- **Refined Footer**: Minimal layout attributing John Christopher King Zamora and Jeizi Productions without decorative tech badges.
- **Design System Polish**: Reduced excessive section padding (`clamp(3.25rem, 5.5vw, 5.25rem)`), softened card borders, eliminated nested cards, and removed uppercase monospace tags everywhere.
- **Removed Obsolete Components**: Deleted `ProductPreview.astro`, `Features.astro`, `HowItWorks.astro`, `UseCases.astro`, `SystemRequirements.astro`, `FAQ.astro`, and `features.ts`.

---

## [1.2.0] — 2026-10-10

### Added
- Complete standalone production website built with Astro (Static Generation), TypeScript, and Vanilla CSS.
- Dedicated Website Coding-Agent Harness: `AGENTS.md`, `README.md`, `docs/harness/AUDIT.md`, `docs/harness/HANDOFF.md`, `docs/harness/CHANGELOG.md`.
- Release Automation & Verification Scripts: `sync-release.mjs`, `verify-release.mjs`, `harness-status.mjs`.
- Assets: Authentic `favicon.ico` imported directly from desktop application source assets and vector `switchcast-logo.svg`.
