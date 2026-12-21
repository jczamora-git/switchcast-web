# SWITCHCAST WEBSITE — HARNESS HANDOFF RECORD

**Document Version:** 3.19.0  
**Updated:** 2026-12-21  
**Harness Task:** Full Mobile Responsiveness Audit & Repair + iPhone Safari Compatibility  

---

## 1. Current Status
- **AI Assistant Status**: **PAUSED / HIDDEN** (reason: AgentRouter custom-client authorization restriction, `401 unauthorized_client_error`).
  - Default visibility: `PUBLIC_ASSISTANT_VISIBLE=false` (omits HTML, CSS, and JS completely via `src/config/assistant.ts` + `astro.config.mjs` stub alias to `AssistantWidgetDisabled.astro`).
  - Live AI: `AI_ENABLED=false`, `PUBLIC_AI_ENABLED=false` (local backend daemon stopped; port `8787` free).
  - Backend deployment: **Not enabled** (do not deploy `server/assistant-server.mjs` to Wasmer or expose `/api/assistant` or `/health` publicly).
  - Preserved for reactivation: RAG engine, OpenAI/Anthropic protocol adapters, `AssistantWidget.astro`, `assistant.css`, `scripts/build-assistant-index.mjs`, `scripts/test-assistant.mjs`, and existing `public/assistant-index.json`.
  - **Manual `.env.local` action required**: Ensure local `.env.local` sets `AI_ENABLED=false`, `PUBLIC_AI_ENABLED=false`, and `PUBLIC_ASSISTANT_VISIBLE=false` (left untouched to avoid altering private env/credentials).
- **Page Structure & Visual System**:
  - `BaseLayout.astro`: Self-hosted OFL-1.1 font preloads (`newsreader-latin-opsz-wght-normal.woff2`, `instrument-sans-latin-wght-normal.woff2`), keyboard skip link (`#main-content`), standalone multi-schema JSON-LD rendering, `og:type` support (`website` / `article`), zero external font CDN requests, AI Assistant cleanly omitted when paused.
  - `Navbar.astro`: Architectural sticky hairline header (`Features`, `Docs`, `Releases`, GitHub, `Download`) with clean unnumbered mobile drawer and 40–44px touch targets.
  - `Hero.astro`: Clean typographic release link (`v1.6.0`), solid Signal Coral `SHARE ONCE. SWITCH SEAMLESSLY.` display focal point, primary **Download for Windows** CTA, secondary **Read Documentation** CTA, clear availability specs, and eager `fetchpriority="high"` captioned conceptual routing diagram.
  - `ProductOverview.astro`: 3-column architectural specification ledger (`Meetings & Projectors`, `Native Windows x64`, `Offline by Design`).
  - `ProductCapabilities.astro`: 3-tier asymmetric showcase prioritizing **Persistent Presentation Output** (Tier 1 full-width shell), **Visual Source Rack** & **PowerPoint Slide Control** (Tier 2 asymmetric rows), and **SwitchDeck** / **Drawing & Region Zoom** / **Background Music & Media** (Tier 3 unified 3-column hairline grid). Uses honest captioned conceptual diagrams via `IllustrationSlot.astro` (never reuses v1.5.0 screenshots as v1.6.0 UI).
  - `PresenterControls.astro`: 4-column hairline hotkey reference bar with semantic `<kbd>` badges and link to all 11 shortcuts.
  - `TutorialSection.astro`: Unified 3-step hairline sequence rail (`Step 01` → `Step 02` → `Step 03`) linking to `/docs/first-presentation/` and `/docs/`.
  - `DownloadSection.astro`: Single `.editorial-shell` download container for official Installer EXE + Portable ZIP + SHA-256 copy (Clipboard API, zero `execCommand` deprecation warnings).
  - `Help Center (/docs/)`: StackMachine-inspired 3-column editorial layout (`256px` left sidebar with live filter + version selector + collapsible groups, centered `790px` article column with `Instrument Serif` title and `68ch` Inter prose, `216px` sticky right **"On This Page"** TOC + collapsible mobile TOC below `1180px`). 6 user-focused categories (**Getting Started**, **Showing Content**, **Presentation Controls**, **Audio & Media**, **Troubleshooting**, **Reference**), quick search chips, zero obsolete v1.5.0 screenshots, global `[hidden] { display: none !important; }`, `BreadcrumbList` + `TechArticle` JSON-LD, and preserved compatibility registry.
  - `Releases Center (/releases/ & /releases/[version]/)`: Architectural `.editorial-shell` latest release card, compact scannable hairline archive ledger for previous versions with expandable highlights, `BreadcrumbList` + `SoftwareApplication` JSON-LD on canonical release detail pages, and trailing-slash internal links.
  - `Footer.astro`: Proper `<h2>` nav group headings, creator attribution (`John Christopher King Zamora`, `Jeizi Productions`), and atmospheric `SWITCHCAST` wordmark.
- **Static Output**: Pre-rendered into `dist/` (35 static HTML pages: 26 canonical including 15 `/docs/` routes + 9 `noindex` release aliases + XML sitemap + `robots.txt`).
- **Technology Stack**: Astro 7.3.8 (Static SSG), Vanilla CSS, TypeScript, Minimal Vanilla JS. Zero external UI frameworks.

---

## 2. Design System & Asset Integrity
- **Color & Contrast (`src/styles/global.css`)**: Deep obsidian `#09090d`, elevated surface `#151620`, Signal Coral `#ff795b`, primary ink `#f1f2f6`, secondary `#a0a6ba`, tertiary `#7c839a` (WCAG AA+ contrast).
- **Hidden Attribute Safety**: Global `[hidden] { display: none !important; }` prevents `display: flex`/`inline-flex` rules in `docs.css` from inadvertently displaying hidden compatibility banners or `.vh-update-note` when `v1.6.0` is active.
- **Conceptual Diagrams (`src/data/illustrations.ts`, `src/components/IllustrationSlot.astro`)**: All homepage diagrams are explicitly captioned as conceptual diagrams and automatically upgrade if custom `.webp` assets are later added to `public/illustrations/`. Legacy `public/screenshots/*.webp` assets from v1.5.0 are intentionally NOT used on the v1.6.0 homepage.

---

## 3. Verification & QA Results

| Verification Test | Command | Result | Notes |
| :--- | :--- | :--- | :--- |
| **Diagnostics & Types** | `npm run check` | **PASS (Code 0)** | 80 files: 0 errors, 0 warnings, 0 hints |
| **Static Production Build** | `npm run build` | **PASS (Code 0)** | 35 pages + 26-route `sitemap.xml` built in 2.13s; 0 assistant leaks, `dist/design-preview` absent |
| **Automated SEO Audit** | `npm run seo:verify` | **FAIL (Code 1 — 1105/1108)** | 3 pre-existing failures on modified `public/og-switchcast.png` (`1731×909`, `1028.0 KB`); all HTML/meta/canonical/JSON-LD/robots/sitemap checks passed |
| **Docs Compatibility Tests** | `npm run test:compat` | **PASS (Code 0)** | 9/9 test suites passed |
| **Release Order Tests** | `npm run test:releases` | **PASS (Code 0)** | 7/7 test suites passed |
| **Mobile Responsive Audit** | Headless Chromium CDP (`chromium-1255`) | **PASS (77/77)** | `320×568`–`1440×900` + `844×390` landscape: 0 overflow, 0 expanded viewports, 0 `< 16px` mobile inputs, 0 `< 44px` mobile targets, `viewport-fit=cover` set; emulated only (no physical iPhone/WebKit) |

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
- Do NOT re-enable `AI_ENABLED`, `PUBLIC_AI_ENABLED`, or `PUBLIC_ASSISTANT_VISIBLE` until the provider authorization restriction is resolved.
