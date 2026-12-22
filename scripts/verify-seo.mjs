import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const EXPECTED_ORIGIN = 'https://switchcast.jeiziproductions.com';
const LEGACY_ORIGIN = 'switchcast.wasmer.app';
const EXPECTED_SITEMAP_URL = `${EXPECTED_ORIGIN}/sitemap.xml`;

let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    passCount++;
  } else {
    console.error(`  ✗ FAILED: ${message}`);
    failCount++;
  }
}

async function verifySeo() {
  console.log('\n==================================================');
  console.log('SWITCHCAST WEBSITE — SEO & OPEN GRAPH AUDIT');
  console.log('==================================================\n');

  if (!fs.existsSync(distDir)) {
    console.error(`Error: dist directory not found at ${distDir}. Run 'npm run build' first.`);
    process.exit(1);
  }

  // 1. Homepage exists
  const homePath = path.join(distDir, 'index.html');
  assert(fs.existsSync(homePath), 'Homepage exists (dist/index.html)');

  // 2. Release Center exists
  const releasesIndexPath = path.join(distDir, 'releases', 'index.html');
  assert(fs.existsSync(releasesIndexPath), 'Release Center exists (dist/releases/index.html)');

  // 2b. Documentation Center pages exist
  const docsDir = path.join(distDir, 'docs');
  const docsIndexPath = path.join(docsDir, 'index.html');
  assert(fs.existsSync(docsIndexPath), 'Docs Center exists (dist/docs/index.html)');

  const expectedDocSlugs = [
    'getting-started', 'first-presentation', 'sources-and-output', 'powerpoint',
    'switching-modes', 'presenter-controls', 'annotations', 'region-zoom',
    'media-and-audio', 'shortcuts', 'settings', 'troubleshooting', 'faq', 'glossary'
  ];
  for (const slug of expectedDocSlugs) {
    const docPath = path.join(docsDir, slug, 'index.html');
    assert(fs.existsSync(docPath), `Docs page exists (dist/docs/${slug}/index.html)`);
  }

  // 3. Release detail pages exist
  const releasesManifestPath = path.join(rootDir, 'src', 'data', 'releases.json');
  const releasesData = JSON.parse(fs.readFileSync(releasesManifestPath, 'utf-8'));
  const publishedReleases = releasesData.filter(r => r.published);

  for (const rel of publishedReleases) {
    const canonicalDetailPath = path.join(distDir, 'releases', rel.tag, 'index.html');
    assert(fs.existsSync(canonicalDetailPath), `Release canonical detail exists (dist/releases/${rel.tag}/index.html)`);

    const aliasDetailPath = path.join(distDir, 'releases', rel.version, 'index.html');
    assert(fs.existsSync(aliasDetailPath), `Release alias detail exists (dist/releases/${rel.version}/index.html)`);
  }

  // 4-8. Indexable pages HTML inspection
  const htmlFilesToCheck = [
    { name: 'Homepage', file: homePath, isAlias: false },
    { name: 'Release Center', file: releasesIndexPath, isAlias: false },
    { name: 'Docs Home', file: docsIndexPath, isAlias: false },
    ...expectedDocSlugs.map(slug => ({
      name: `Docs ${slug}`,
      file: path.join(docsDir, slug, 'index.html'),
      isAlias: false
    })),
    ...publishedReleases.map(rel => ({
      name: `Release ${rel.tag}`,
      file: path.join(distDir, 'releases', rel.tag, 'index.html'),
      isAlias: false
    })),
    ...publishedReleases.map(rel => ({
      name: `Release Alias ${rel.version}`,
      file: path.join(distDir, 'releases', rel.version, 'index.html'),
      isAlias: true
    }))
  ];

  for (const item of htmlFilesToCheck) {
    const html = fs.readFileSync(item.file, 'utf-8');

    // Title tag
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const titleText = titleMatch ? titleMatch[1].trim() : '';
    const decodedTitleText = titleText.replace(/&amp;/g, '&');
    assert(!!titleMatch && decodedTitleText.length > 0, `${item.name} has non-empty <title> tag ("${decodedTitleText.slice(0, 40) + '...'}")`);
    assert(decodedTitleText.length <= 60, `${item.name} title is within 60 chars (length: ${decodedTitleText.length})`);

    // Meta description
    const descMatches = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/gi) || [];
    assert(descMatches.length === 1, `${item.name} has exactly one meta description tag`);
    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
    const descText = descMatch ? descMatch[1].trim() : '';
    assert(!!descMatch && descText.length > 0, `${item.name} has non-empty meta description`);
    const maxDescLen = item.name === 'Homepage' ? 220 : 160;
    assert(descText.length <= maxDescLen, `${item.name} meta description is within ${maxDescLen} chars (length: ${descText.length})`);

    // Canonical URL
    const canonicalMatches = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/gi) || [];
    assert(canonicalMatches.length === 1, `${item.name} has exactly one canonical URL (found ${canonicalMatches.length})`);

    const canonicalHrefMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
    const canonicalHref = canonicalHrefMatch ? canonicalHrefMatch[1] : '';
    assert(canonicalHref.startsWith(EXPECTED_ORIGIN), `${item.name} canonical URL uses HTTPS production origin (${canonicalHref})`);
    assert(canonicalHref.endsWith('/'), `${item.name} canonical URL has trailing slash (${canonicalHref})`);

    // No localhost or legacy domain in head metadata
    const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
    const headContent = headMatch ? headMatch[1] : '';
    assert(!headContent.includes('localhost') && !headContent.includes('127.0.0.1'), `${item.name} has no localhost URLs in <head>`);
    assert(!headContent.includes(LEGACY_ORIGIN), `${item.name} has no legacy ${LEGACY_ORIGIN} references in <head>`);

    // Open Graph URL & title & description
    const ogUrlMatches = html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/gi) || [];
    assert(ogUrlMatches.length === 1, `${item.name} has exactly one og:url tag`);
    const ogUrlMatch = html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/i);
    assert(!!ogUrlMatch && ogUrlMatch[1].startsWith(EXPECTED_ORIGIN), `${item.name} og:url uses production origin`);

    const ogTitleMatches = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/gi) || [];
    assert(ogTitleMatches.length === 1, `${item.name} has exactly one og:title tag`);
    const ogTitleMatch = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
    const ogTitleText = ogTitleMatch ? ogTitleMatch[1].replace(/&amp;/g, '&') : '';
    assert(ogTitleText.length <= 60, `${item.name} og:title is within 60 chars (length: ${ogTitleText.length})`);

    const ogDescMatches = html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/gi) || [];
    assert(ogDescMatches.length === 1, `${item.name} has exactly one og:description tag`);
    const ogDescMatch = html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i);
    const ogDescText = ogDescMatch ? ogDescMatch[1] : '';
    assert(ogDescText.length > 0, `${item.name} has non-empty og:description`);

    // Twitter URL, title & description
    const twUrlMatches = html.match(/<meta[^>]+name=["']twitter:url["'][^>]+content=["']([^"']+)["']/gi) || [];
    assert(twUrlMatches.length === 1, `${item.name} has exactly one twitter:url tag`);
    const twUrlMatch = html.match(/<meta[^>]+name=["']twitter:url["'][^>]+content=["']([^"']+)["']/i);
    assert(!!twUrlMatch && twUrlMatch[1].startsWith(EXPECTED_ORIGIN), `${item.name} twitter:url uses production origin`);

    const twTitleMatches = html.match(/<meta[^>]+name=["']twitter:title["'][^>]+content=["']([^"']+)["']/gi) || [];
    assert(twTitleMatches.length === 1, `${item.name} has exactly one twitter:title tag`);

    const twDescMatches = html.match(/<meta[^>]+name=["']twitter:description["'][^>]+content=["']([^"']+)["']/gi) || [];
    assert(twDescMatches.length === 1, `${item.name} has exactly one twitter:description tag`);

    // Specific homepage checks
    if (item.name === 'Homepage') {
      assert(decodedTitleText === 'SwitchCast – Presentation & Screen Switching for Windows', 'Homepage title matches required text');
      assert(descText === 'SwitchCast is free Windows presentation software for online meetings, classroom teaching, and live events. Switch between PowerPoint slides, applications, cameras, and media through one presentation window.', 'Homepage meta description matches required text');
      assert(ogTitleText === 'SwitchCast – Presentation & Screen Switching', 'Homepage og:title matches required text');
      assert(ogDescText === 'Present PowerPoint slides, applications, cameras, and media through one shared presentation window. Made for meetings, classrooms, and live events.', 'Homepage og:description matches required text');
      assert(ogDescText.length <= 160, `Homepage og:description is under 160 chars (got ${ogDescText.length})`);
    }

    // Open Graph tags
    const ogImageMatch = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    assert(!!ogImageMatch && ogImageMatch[1].startsWith('https://'), `${item.name} has absolute HTTPS og:image (${ogImageMatch ? ogImageMatch[1] : ''})`);

    const ogWidthMatch = html.match(/<meta[^>]+property=["']og:image:width["'][^>]+content=["'](\d+)["']/i);
    assert(!!ogWidthMatch && ogWidthMatch[1] === '1200', `${item.name} declares og:image:width 1200`);

    const ogHeightMatch = html.match(/<meta[^>]+property=["']og:image:height["'][^>]+content=["'](\d+)["']/i);
    assert(!!ogHeightMatch && ogHeightMatch[1] === '630', `${item.name} declares og:image:height 630`);

    const ogTypeMatch = html.match(/<meta[^>]+property=["']og:image:type["'][^>]+content=["']image\/png["']/i);
    assert(!!ogTypeMatch, `${item.name} declares og:image:type image/png`);

    const ogAltMatch = html.match(/<meta[^>]+property=["']og:image:alt["'][^>]+content=["']([^"']+)["']/i);
    assert(!!ogAltMatch && ogAltMatch[1].length > 0, `${item.name} declares descriptive og:image:alt`);

    // Twitter tags
    const twitterCardMatch = html.match(/<meta[^>]+name=["']twitter:card["'][^>]+content=["']summary_large_image["']/i);
    assert(!!twitterCardMatch, `${item.name} declares twitter:card summary_large_image`);

    const twitterImageMatch = html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);
    assert(!!twitterImageMatch && twitterImageMatch[1].startsWith('https://'), `${item.name} declares twitter:image`);

    // Robots meta for aliases
    if (item.isAlias) {
      const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i);
      assert(!!robotsMatch && robotsMatch[1].includes('noindex'), `${item.name} alias is set to noindex`);
    }

    // JSON-LD validation if present
    const latestManifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'src', 'data', 'release.json'), 'utf-8'));
    const jsonLdMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    for (const match of jsonLdMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        assert(typeof parsed === 'object' && parsed !== null, `${item.name} has valid JSON-LD (${parsed['@type'] || 'object'})`);
        if (item.name === 'Homepage' && parsed['@type'] === 'SoftwareApplication') {
          assert(parsed.name === 'SwitchCast', 'Homepage SoftwareApplication name is SwitchCast');
          assert(parsed.operatingSystem === 'Windows 10, Windows 11', 'Homepage SoftwareApplication operatingSystem is Windows 10, Windows 11');
          assert(parsed.applicationCategory === 'PresentationApplication', 'Homepage SoftwareApplication applicationCategory is PresentationApplication');
          assert(parsed.publisher?.name === 'Jeizi Productions', 'Homepage SoftwareApplication publisher is Jeizi Productions');
          assert(parsed.softwareVersion === latestManifest.version, `Homepage SoftwareApplication softwareVersion matches latest release (${latestManifest.version})`);
          assert(parsed.downloadUrl === latestManifest.downloadUrl, 'Homepage SoftwareApplication downloadUrl matches release.json');
          assert(parsed.url === `${EXPECTED_ORIGIN}/`, 'Homepage SoftwareApplication url uses production origin');
        }
        if (item.name === 'Homepage' && parsed['@type'] === 'WebSite') {
          assert(parsed.name === 'SwitchCast', 'Homepage WebSite name is SwitchCast');
        }
        if (item.name === 'Homepage' && parsed['@type'] === 'Organization') {
          assert(parsed.name === 'Jeizi Productions', 'Homepage Organization name is Jeizi Productions');
        }
      } catch (err) {
        assert(false, `${item.name} JSON-LD failed to parse: ${err.message}`);
      }
    }
  }

  // 10-12. OG image file verification in dist/
  const ogFile = path.join(distDir, 'og-switchcast.png');
  assert(fs.existsSync(ogFile), 'dist/og-switchcast.png exists');

  if (fs.existsSync(ogFile)) {
    const meta = await sharp(ogFile).metadata();
    assert(meta.width === 1200, `Actual OG width is exactly 1200px (got ${meta.width})`);
    assert(meta.height === 630, `Actual OG height is exactly 630px (got ${meta.height})`);
    assert(meta.format === 'png', `Actual OG format is PNG (got ${meta.format})`);
    const sizeKb = (fs.statSync(ogFile).size / 1024).toFixed(1);
    assert(fs.statSync(ogFile).size < 1000 * 1024, `Optimized OG file size is well under 1MB (${sizeKb} KB)`);
  }

  // 15. robots.txt exists
  const robotsPath = path.join(distDir, 'robots.txt');
  assert(fs.existsSync(robotsPath), 'dist/robots.txt exists');

  if (fs.existsSync(robotsPath)) {
    const robotsContent = fs.readFileSync(robotsPath, 'utf-8');
    assert(!robotsContent.includes('Disallow: /'), 'robots.txt does not disallow root');
    assert(!robotsContent.includes(LEGACY_ORIGIN), `robots.txt does not reference legacy ${LEGACY_ORIGIN}`);
    assert(robotsContent.includes(`Sitemap: ${EXPECTED_SITEMAP_URL}`), `robots.txt references exact sitemap (${EXPECTED_SITEMAP_URL})`);
  }

  // 16. Sitemap exists
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  assert(fs.existsSync(sitemapPath), 'dist/sitemap.xml exists');

  if (fs.existsSync(sitemapPath)) {
    const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');
    assert(sitemapContent.includes('<?xml version="1.0" encoding="UTF-8"?>'), 'sitemap.xml has valid XML declaration');
    assert(sitemapContent.includes('<urlset'), 'sitemap.xml has urlset container');
    assert(!sitemapContent.includes(LEGACY_ORIGIN), `sitemap.xml does not reference legacy ${LEGACY_ORIGIN}`);

    // 18. Sitemap includes canonical pages
    assert(sitemapContent.includes(`<loc>${EXPECTED_ORIGIN}/</loc>`), 'sitemap.xml includes homepage (/)');
    assert(sitemapContent.includes(`<loc>${EXPECTED_ORIGIN}/releases/</loc>`), 'sitemap.xml includes /releases/');
    assert(sitemapContent.includes(`<loc>${EXPECTED_ORIGIN}/docs/</loc>`), 'sitemap.xml includes /docs/');
    for (const slug of expectedDocSlugs) {
      assert(sitemapContent.includes(`<loc>${EXPECTED_ORIGIN}/docs/${slug}/</loc>`), `sitemap.xml includes /docs/${slug}/`);
    }

    for (const rel of publishedReleases) {
      assert(sitemapContent.includes(`<loc>${EXPECTED_ORIGIN}/releases/${rel.tag}/</loc>`), `sitemap.xml includes canonical /releases/${rel.tag}/`);
    }

    // 19. Sitemap excludes duplicate version aliases
    for (const rel of publishedReleases) {
      assert(!sitemapContent.includes(`<loc>${EXPECTED_ORIGIN}/releases/${rel.version}/</loc>`), `sitemap.xml excludes duplicate alias /releases/${rel.version}/`);
    }

    const locEntries = [...sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    assert(locEntries.length >= 6, `sitemap.xml contains at least 6 canonical loc entries (found ${locEntries.length})`);
    assert(locEntries.every(loc => !loc.includes('?')), 'sitemap.xml URLs contain no query strings');
  }

  // 21. Google site verification file
  const googleVerifyFile = path.join(distDir, 'google8e150a81a712479d.html');
  assert(fs.existsSync(googleVerifyFile), 'Google verification HTML file exists (dist/google8e150a81a712479d.html)');

  console.log('\n--------------------------------------------------');
  console.log(`SEO Audit Summary: ${passCount} passed, ${failCount} failed.`);
  console.log('--------------------------------------------------\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

verifySeo().catch(err => {
  console.error('Fatal error during SEO verification:', err);
  process.exit(1);
});
