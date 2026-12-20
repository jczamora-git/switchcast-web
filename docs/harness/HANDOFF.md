# SWITCHCAST WEBSITE — HARNESS HANDOFF RECORD

**Document Version:** 3.14.0  
**Updated:** 2026-12-21  
**Harness Task:** Temporarily Pause & Hide AI Assistant Behind Centralized Flag  

---

## 1. Current Status
- **AI Assistant Status**: **PAUSED / HIDDEN** (reason: AgentRouter custom-client authorization restriction, `401 unauthorized_client_error`).
  - Default visibility: `PUBLIC_ASSISTANT_VISIBLE=false` (omits HTML, CSS, and JS completely via `src/config/assistant.ts` + `astro.config.mjs` stub alias to `AssistantWidgetDisabled.astro`).
  - Live AI: `AI_ENABLED=false`, `PUBLIC_AI_ENABLED=false` (local backend daemon stopped; port `8787` free).
  - Backend deployment: **Not enabled** (do not deploy `server/assistant-server.mjs` to Wasmer or expose `/api/assistant` or `/health` publicly).
  - Preserved for reactivation: RAG engine, OpenAI/Anthropic protocol adapters, `AssistantWidget.astro`, `assistant.css`, `scripts/build-assistant-index.mjs`, `scripts/test-assistant.mjs`, and existing `public/assistant-index.json`.
  - **Manual `.env.local` action required**: Update local `.env.local` to set `AI_ENABLED=false`, `PUBLIC_AI_ENABLED=false`, and `PUBLIC_ASSISTANT_VISIBLE=false` (left untouched to avoid altering private env/credentials).
- **Page Structure (`src/pages/index.astro`)**:
  - `Navbar.astro`: Sticky floating glass navigation with aligned narrative order (`Capabilities`, `How It Works`, `Controls`, `Releases`, `Download`) and unified single-container mobile glass overlay with internal header row, close button, backdrop blur, and body scroll locking.
  - `Hero.astro`: Headline *"SHARE ONCE. SWITCH SEAMLESSLY."* with coral gradient, single installer primary CTA, secondary tutorial CTA, and 1px hairline lower grid boundary.
  - `ProductCapabilities.astro`: Continuous 12-column modular editorial grid with shared 1px hairline dividers, asymmetric column spans (8/4, 4/8, 6/6), genuine screenshots, and zero broken images.
  - `TutorialSection.astro`: 6-chapter sequential product storyboard (`Prepare`, `Share`, `Switch`, `Control`, `Present`, `Play`) in a continuous alternating 2-column grid, vertical numbered micro-steps (no isolated cards), authentic v1.5.0 screenshots, and accessible lightbox modal.
  - `PresenterControls.astro`: Compact 3×2 continuous control matrix with hairline dividers, icons, and keyboard shortcuts.
  - `DownloadSection.astro`: Clean, streamlined single editorial container with official Windows Setup EXE CTA, specs, 3-step setup (`Download → Install → Present`), and SHA-256 copy button.
  - `Footer.astro`: Premium editorial footer with creator attribution (`John Christopher King Zamora`, `Jeizi Productions`) and oversized atmospheric `SWITCHCAST` wordmark.
- **Static Output**: Pre-rendered into `dist/` (35 static HTML pages: 26 canonical including 15 `/docs/` routes + 9 `noindex` release aliases + XML sitemap + `robots.txt`).
- **Technology Stack**: Astro 7.3.8 (Static SSG), Vanilla CSS, TypeScript, Minimal Vanilla JS, Sharp (build-time WebP optimization). Zero external UI frameworks.

---

## 2. Editorial Storyboard Architecture

### Reusable Editorial Grid Tokens & Shell (`src/styles/global.css`)
- `.editorial-shell`: Continuous perimeter container (`border: 1px solid var(--sc-border-base)`), surface background, minimal corner rounding (`var(--radius-sm)`).
- `.editorial-tag`: Small monospaced uppercase category indicator in coral accent (`#ff7a59`).
- `.editorial-divider`: 1px hairline divider (`var(--sc-border-subtle)`).
- Eliminated stacked SaaS cards, thick borders, nested box wrappers, and arbitrary vertical whitespace gaps.

### Authentic Screenshot Asset Mapping
All 6 authentic v1.5.0 SwitchCast application screenshots are mapped and displayed with both WebP and PNG sources:
1. `public/screenshots/sources.webp` — Sources Manager interface with running app queue checkboxes (*Chapter 01 — Prepare*).
2. `public/screenshots/presentation-output.webp` — Dedicated Presentation Output window (*Chapter 02 — Share*).
3. `public/screenshots/dashboard.webp` — Main Dashboard with session state and switching controls (*Chapter 03 — Switch*).
4. `public/screenshots/presenter-dock.webp` — Floating Presenter Dock with chevrons, pause, and blackout (*Chapter 04 — Control* & *Capability 03*).
5. `public/screenshots/powerpoint.webp` — PowerPoint and media slides presentation engine (*Chapter 05 — Present* & *Capability 05*).
6. `public/screenshots/music-playlists.webp` — Independent background music playlists and volume player (*Chapter 06 — Play* & *Capability 06*).

### Secondary SVG Concept Illustrations (`public/illustrations/`)
Used strictly for conceptual workflows that cannot be captured in a single screenshot:
- `single-output.svg` — 01 One Shared Window routing concept.
- `external-display.svg` — 02 External displays and projector routing diagram (no external monitor required).
- `source-switching.svg` — 04 Source switching pipeline illustration.

---

## 3. Verification & QA Results

| Verification Test | Command | Result | Notes |
| :--- | :--- | :--- | :--- |
| **Diagnostics & Types** | `npm run check` | **PASS (Code 0)** | 0 errors, 0 warnings, 1 deprecation hint across 76 files (`DownloadSection.astro:403`) |
| **Assistant Test Suite** | `npm run test:assistant` | **PASS (Code 0)** | 32/32 checks passed (OpenAI + mocked Anthropic adapter, RAG, version context, security gates) |
| **Release Manifest Contract** | `npm run release:verify` | **PASS (Code 0)** | 9 releases validated; `release.json` synced to `v1.6.0` |
| **Static Production Build** | `npm run build` | **PASS (Code 0)** | `assistant-index` skipped (`--if-enabled`), 35 pages + 26-route `sitemap.xml` built in 1.50s; 0 assistant JS/CSS/HTML in `dist/` |
| **Docs Compatibility Tests** | `npm run test:compat` | **PASS (Code 0)** | 9/9 test suites passed |
| **Automated SEO Audit** | `npm run seo:verify` | **PASS (Code 0)** | 1083/1083 checks passed |
| **Live AgentRouter Probe** | `POST agentrouter.org/v1/messages` | **BLOCKED (401)** | `unauthorized_client_error` (`unauthorized client detected`); AI Assistant paused |
| **Docs Compatibility Tests** | `npm run test:compat` | **PASS (Code 0)** | 9/9 test suites passed |
| **Automated SEO Audit** | `npm run seo:verify` | **PASS (Code 0)** | 1083/1083 checks passed |
| **Browser Visual & Interaction QA** | Chrome DevTools | **Not run** | Chrome `DevToolsActivePort` unavailable on this machine |

---

## 4. Source References
- **Local Application Repository (READ-ONLY)**: `C:\Users\JC Zamora\source\repos\SwitchCast\SwitchCast\`
- **GitHub Releases Portal**: `https://github.com/jczamora-git/SwitchCast/releases`
- **Jeizi Productions Studio**: `https://jeiziproductions.com`

---

## 5. Constraints & Prohibitions
- Do NOT push or deploy without prior user local review.
- Do NOT touch or modify files in `C:\Users\JC Zamora\source\repos\SwitchCast\SwitchCast\`.
- Do NOT invent fake screenshot filenames or display broken image tags.
- Do NOT use third-party CSS or JavaScript frameworks (Tailwind, React, Vue, GSAP).
- Do NOT reintroduce nested card wrappers or duplicate explanations across sections.
