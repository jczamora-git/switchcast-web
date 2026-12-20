#!/usr/bin/env node
/**
 * Build-time Knowledge Base Generator for SwitchCast Assistant.
 *
 * Generates public/assistant-index.json directly from existing sources:
 * - src/data/docs.ts (navigation registry, metadata, headings, keywords)
 * - src/pages/docs/*.astro (verified article text, split by section heading IDs)
 * - src/data/feature-compatibility.json (authoritative version matrix)
 * - src/data/releases.json (published release history & latest version)
 *
 * Never maintains a duplicate manual knowledge base.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const DOCS_TS_PATH = path.join(ROOT, 'src', 'data', 'docs.ts');
const DOCS_PAGES_DIR = path.join(ROOT, 'src', 'pages', 'docs');
const COMPAT_PATH = path.join(ROOT, 'src', 'data', 'feature-compatibility.json');
const RELEASES_PATH = path.join(ROOT, 'src', 'data', 'releases.json');
const OUTPUT_PATH = path.join(ROOT, 'public', 'assistant-index.json');

const PLANNED_FEATURES = [
  {
    id: 'stages',
    name: 'Stages',
    aliases: ['stage mode', 'stages', 'multi-stage', 'custom stages'],
    note: 'Stages is not part of any published SwitchCast release and is not available to download. Use the Source Rack and PowerPoint Slide Control for current multi-source workflows.',
    alternatives: ['/docs/sources-and-output/', '/docs/switching-modes/']
  },
  {
    id: 'saved-presets',
    name: 'Saved Presets',
    aliases: ['saved presets', 'presets', 'scene presets', 'layout presets'],
    note: 'Saved Presets is not part of any published SwitchCast release and is not available in current builds. Sources are managed in the Source Rack.',
    alternatives: ['/docs/sources-and-output/#source-rack', '/docs/first-presentation/']
  },
  {
    id: 'split-view',
    name: 'Split View',
    aliases: ['split view', 'split screen', 'side by side sources', 'picture in picture'],
    note: 'Split View is not part of any published SwitchCast release. Presentation Output displays one active source at a time.',
    alternatives: ['/docs/sources-and-output/#presentation-output', '/docs/region-zoom/']
  },
  {
    id: 'grid-layouts',
    name: 'Grid Layouts',
    aliases: ['grid layout', 'grid layouts', 'multi-view grid', 'quad view'],
    note: 'Grid Layouts (showing multiple live sources simultaneously on Presentation Output) is not released. The Source Rack grid controls source selection density (2–6 columns), not multi-source output composition.',
    alternatives: ['/docs/sources-and-output/#source-rack']
  }
];

function stripFrontmatter(source) {
  return source.replace(/^---[\s\S]*?---\s*/, '');
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rarr;/g, '→')
    .replace(/&times;/g, '×')
    .replace(/&minus;/g, '−')
    .replace(/&nbsp;/g, ' ');
}

function cleanText(raw, releaseInfo) {
  let text = raw
    // Preserve readable text from common Astro/JSX prop values
    .replace(/<VisualGuide[^>]*caption="([^"]+)"[^>]*\/?>/gi, ' Diagram: $1. ')
    .replace(/<DocsFigure[^>]*caption="([^"]+)"[^>]*\/?>/gi, ' Figure: $1. ')
    .replace(/<DocsCallout[^>]*title="([^"]+)"[^>]*>/gi, ' Note ($1): ')
    .replace(/<AdvancedDetails[^>]*title="([^"]+)"[^>]*>/gi, ' Advanced ($1): ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    // Hydrate known releaseData expressions cleanly
    .replace(/\{releaseData\.portableSize\s*\?[^}]*\}/g, releaseInfo?.portableSize ? `(${releaseInfo.portableSize})` : '')
    .replace(/\{releaseData\.version\}/g, releaseInfo?.version || 'LATEST_VERSION')
    .replace(/\{releaseData\.releaseTag\}/g, releaseInfo?.tag || 'LATEST_TAG')
    .replace(/\{releaseData\.packageName\}/g, releaseInfo?.packageName || 'Windows Installer')
    .replace(/\{releaseData\.packageSize\}/g, releaseInfo?.packageSize || '')
    .replace(/\{releaseData\.portableName\}/g, releaseInfo?.portableName || 'Portable ZIP')
    .replace(/\{releaseData\.portableSize\}/g, releaseInfo?.portableSize || '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|li|h2|h3|h4|tr|div|summary|dt|dd)>/gi, '\n')
    .replace(/<\/(td|th)>/gi, ' | ')
    .replace(/<[^>]+>/g, ' ');

  text = decodeHtmlEntities(text);
  // Strip any remaining simple JSX expressions (including one-level nested braces)
  text = text
    .replace(/\{`([^`]*)`\}/g, '$1')
    .replace(/\{'([^']*)'\}/g, '$1')
    .replace(/\{"([^"]*)"\}/g, '$1')
    .replace(/\{releaseData\.[a-zA-Z0-9_.]+\s*\?[\s\S]*?\}/g, '')
    .replace(/\{[^{}]*\}/g, ' ');

  return text
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').replace(/\s*\|\s*$/g, '').replace(/\(\s*\)/g, '').trim())
    .filter((line) => line.length > 0 && !line.startsWith('{releaseData.'))
    .join('\n');
}

function truncateAtBoundary(text, maxLen = 950) {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen);
  const lastBreak = Math.max(slice.lastIndexOf('\n'), slice.lastIndexOf('. '));
  return (lastBreak > maxLen * 0.55 ? slice.slice(0, lastBreak + 1) : slice).trim();
}

function extractSectionsFromAstro(source, doc, compat, releaseInfo) {
  const body = stripFrontmatter(source);
  const headingRegex = /<h([23])\s+[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/gi;
  const matches = [];
  let m;
  while ((m = headingRegex.exec(body)) !== null) {
    matches.push({
      depth: Number(m[1]),
      id: m[2],
      headingText: cleanText(m[3], releaseInfo).replace(/\s+/g, ' ').trim(),
      start: m.index,
      contentStart: m.index + m[0].length
    });
  }

  const pageCompat = compat.docPages[doc.slug] || { primaryFeatureId: null, changedIn: [] };
  const primaryFeature = pageCompat.primaryFeatureId
    ? compat.features.find((f) => f.id === pageCompat.primaryFeatureId)
    : null;
  const linkedFeatures = compat.features.filter((f) => f.docPath && f.docPath.startsWith(doc.path));

  const chunks = [];

  if (matches.length === 0) {
    const plain = cleanText(body, releaseInfo);
    chunks.push({
      id: `${doc.slug}#overview`,
      docId: doc.slug,
      type: 'doc',
      title: doc.title,
      navLabel: doc.navLabel,
      section: 'Overview',
      category: doc.category,
      url: doc.path,
      content: truncateAtBoundary(plain || doc.description),
      keywords: doc.keywords,
      minVersion: primaryFeature?.introducedIn ?? null,
      featureIds: linkedFeatures.map((f) => f.id)
    });
    return chunks;
  }

  // Always include concise overview chunk for "Explain this page" and broad queries
  const introRaw = body.slice(0, matches[0].start);
  const introClean = cleanText(introRaw, releaseInfo).replace(/\bDocsLayout\b/g, '').trim();
  chunks.push({
    id: `${doc.slug}#overview`,
    docId: doc.slug,
    type: 'doc',
    title: doc.title,
    navLabel: doc.navLabel,
    section: 'Overview',
    category: doc.category,
    url: doc.path,
    content: truncateAtBoundary(
      introClean && introClean.length > 40 ? `${doc.description}\n${introClean}` : doc.description,
      700
    ),
    keywords: doc.keywords,
    minVersion: primaryFeature?.introducedIn ?? null,
    featureIds: linkedFeatures.map((f) => f.id)
  });

  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    const nextStart = i + 1 < matches.length ? matches[i + 1].start : body.length;
    const rawSlice = body.slice(current.contentStart, nextStart);
    const cleaned = cleanText(rawSlice, releaseInfo);
    if (!cleaned) continue;

    // Match features tied to this exact anchor first, else page-level
    const anchorUrl = `${doc.path}#${current.id}`;
    const exactFeatures = compat.features.filter((f) => f.docPath === anchorUrl);
    const sectionFeatures = exactFeatures.length > 0 ? exactFeatures : (primaryFeature ? [primaryFeature] : []);
    const sectionMinVersion =
      exactFeatures.length === 1
        ? exactFeatures[0].introducedIn
        : primaryFeature?.introducedIn ?? null;

    const sectionKeywords = Array.from(
      new Set([
        ...doc.keywords,
        ...current.headingText
          .toLowerCase()
          .replace(/[^a-z0-9+.\s-]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 3)
      ])
    );

    chunks.push({
      id: `${doc.slug}#${current.id}`,
      docId: doc.slug,
      type: 'doc',
      title: doc.title,
      navLabel: doc.navLabel,
      section: current.headingText,
      category: doc.category,
      url: anchorUrl,
      content: truncateAtBoundary(cleaned, 950),
      keywords: sectionKeywords,
      minVersion: sectionMinVersion,
      featureIds: sectionFeatures.map((f) => f.id)
    });
  }

  return chunks;
}

function loadDocsRegistry() {
  const source = fs.readFileSync(DOCS_TS_PATH, 'utf8');
  const start = source.indexOf('export const DOCS_CATEGORIES');
  const end = source.indexOf('export const ALL_DOCS');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('Could not locate DOCS_CATEGORIES array inside src/data/docs.ts');
  }
  const literal = source
    .slice(start, end)
    .replace(/^export const DOCS_CATEGORIES\s*:\s*DocCategory\[\]\s*=\s*/, '')
    .trim()
    .replace(/;$/, '');
  const categories = new Function(`"use strict"; return (${literal});`)();
  return categories.flatMap((c) => c.items);
}

function readEnvFlagFromDotEnv(filePath, key) {
  if (!fs.existsSync(filePath)) return undefined;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const cleaned = line.startsWith('export ') ? line.slice(7).trim() : line;
    const eq = cleaned.indexOf('=');
    if (eq === -1) continue;
    if (cleaned.slice(0, eq).trim() !== key) continue;
    let val = cleaned.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    return val;
  }
  return undefined;
}

function isAssistantVisibleForBuild() {
  if (Object.prototype.hasOwnProperty.call(process.env, 'PUBLIC_ASSISTANT_VISIBLE')) {
    return process.env.PUBLIC_ASSISTANT_VISIBLE === 'true';
  }
  const localVal = readEnvFlagFromDotEnv(path.join(ROOT, '.env.local'), 'PUBLIC_ASSISTANT_VISIBLE');
  return localVal === 'true';
}

async function main() {
  if (process.argv.includes('--if-enabled') && !isAssistantVisibleForBuild()) {
    console.log(
      '[assistant-index] Skipped during build (PUBLIC_ASSISTANT_VISIBLE is not "true"; AI Assistant is paused). Run "npm run assistant:index" to rebuild manually.'
    );
    return;
  }

  const compat = JSON.parse(fs.readFileSync(COMPAT_PATH, 'utf8'));
  const releases = JSON.parse(fs.readFileSync(RELEASES_PATH, 'utf8'));
  const publishedReleases = releases.filter((r) => r.published);
  const latest = publishedReleases.find((r) => r.isLatest) || publishedReleases[0];

  const allDocs = await loadDocsRegistry();
  const chunks = [];
  const allowedUrls = new Set(['/', '/#download', '/#features', '/docs/', '/releases/']);

  const docMeta = allDocs.map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    navLabel: doc.navLabel,
    path: doc.path,
    category: doc.category,
    description: doc.description,
    difficulty: doc.difficulty,
    readTime: doc.readTime,
    headings: doc.headings.map((h) => ({ id: h.id, text: h.text }))
  }));

  const releaseInfo = {
    version: latest.version,
    tag: latest.tag,
    packageName: latest.package?.name || '',
    packageSize: latest.package?.size || '',
    portableName: latest.portablePackage?.name || '',
    portableSize: latest.portablePackage?.size || ''
  };

  for (const doc of allDocs) {
    allowedUrls.add(doc.path);
    const astroPath = path.join(DOCS_PAGES_DIR, `${doc.slug}.astro`);
    if (!fs.existsSync(astroPath)) {
      console.warn(`[assistant-index] Missing astro page for slug "${doc.slug}" at ${astroPath}`);
      continue;
    }
    const source = fs.readFileSync(astroPath, 'utf8');
    const docChunks = extractSectionsFromAstro(source, doc, compat, releaseInfo);
    for (const chunk of docChunks) {
      allowedUrls.add(chunk.url);
      chunks.push(chunk);
    }
  }

  // Add concise release chunks (no full markdown bloat)
  const versions = publishedReleases.map((r) => {
    const primaryIsExe = Boolean(r.package?.name && r.package.name.toLowerCase().endsWith('.exe'));
    const primaryIsZip = Boolean(r.package?.name && r.package.name.toLowerCase().endsWith('.zip'));
    const hasPortable = Boolean(r.portablePackage?.downloadUrl) || primaryIsZip;
    const installerSize = primaryIsExe ? (r.package?.size || null) : null;
    const portableSize = r.portablePackage?.size || (primaryIsZip ? (r.package?.size || null) : null);
    return {
      version: r.version,
      tag: r.tag,
      releaseDate: r.releaseDate || '',
      isLatest: Boolean(r.isLatest),
      summary: r.summary,
      highlights: r.highlights || [],
      releaseNotesUrl: `/releases/${r.tag}/`,
      hasInstaller: primaryIsExe,
      hasPortable,
      installerSize,
      portableSize
    };
  });

  for (const rel of publishedReleases) {
    const relUrl = `/releases/${rel.tag}/`;
    allowedUrls.add(relUrl);
    chunks.push({
      id: `release:${rel.tag}`,
      docId: 'releases',
      type: 'release',
      title: `SwitchCast ${rel.tag} Release Notes`,
      navLabel: `${rel.tag}${rel.isLatest ? ' (Latest)' : ''}`,
      section: rel.isLatest ? `Latest Release (${rel.releaseDate})` : `Released ${rel.releaseDate}`,
      category: 'Releases',
      url: relUrl,
      content: truncateAtBoundary(
        `${rel.summary}\n${(rel.highlights || []).map((h) => `- ${h}`).join('\n')}`,
        800
      ),
      keywords: ['release', 'version', rel.tag.toLowerCase(), rel.version, 'changelog', 'update', 'notes', ...(rel.isLatest ? ['latest', 'newest', 'current'] : [])],
      minVersion: rel.version,
      featureIds: []
    });
  }

  for (const f of compat.features) {
    if (f.docPath) allowedUrls.add(f.docPath);
    if (f.releaseNotesTag) allowedUrls.add(`/releases/${f.releaseNotesTag}/`);
  }

  const indexPayload = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    latestVersion: latest.version,
    latestTag: latest.tag,
    latestReleaseDate: latest.releaseDate || '',
    versions,
    docs: docMeta,
    features: compat.features,
    docPages: compat.docPages,
    plannedFeatures: PLANNED_FEATURES,
    allowedUrls: Array.from(allowedUrls).sort(),
    chunks
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(indexPayload, null, 2), 'utf8');

  const sizeKb = (Buffer.byteLength(JSON.stringify(indexPayload), 'utf8') / 1024).toFixed(1);
  console.log(
    `[assistant-index] Built ${OUTPUT_PATH}: ${chunks.length} chunks (${allDocs.length} docs, ${publishedReleases.length} releases), ${compat.features.length} features, ${allowedUrls.size} allowed URLs (${sizeKb} KB).`
  );
}

main().catch((err) => {
  console.error('[assistant-index] Failed:', err);
  process.exit(1);
});
