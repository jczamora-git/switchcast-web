import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { computeReleaseCompatibilityStatus } from './sync-release.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const registryPath = path.join(rootDir, 'src', 'data', 'feature-compatibility.json');
const releasesPath = path.join(rootDir, 'src', 'data', 'releases.json');
const distDir = path.join(rootDir, 'dist');

function compareSemver(a, b) {
  const pa = String(a).replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b).replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function isValidSemver(v) {
  return typeof v === 'string' && v !== 'unknown' && /^v?\d+\.\d+\.\d+$/.test(v.trim());
}

function evalFeature(feature, selected) {
  if (isValidSemver(feature.removedIn) && compareSemver(selected, feature.removedIn) >= 0) {
    return { status: 'removed', badge: `Removed in v${feature.removedIn}` };
  }
  if (!isValidSemver(feature.introducedIn)) {
    return { status: 'unknown', badge: null };
  }
  const intro = feature.introducedIn.replace(/^v/i, '');
  if (compareSemver(selected, intro) < 0) {
    return { status: 'unavailable', badge: `Requires v${intro}+` };
  }
  const changedAfter = (feature.modifiedIn || [])
    .filter(isValidSemver)
    .filter(v => compareSemver(v, selected) > 0)
    .sort(compareSemver);
  if (changedAfter.length > 0) {
    return { status: 'changed', badge: `Updated in v${changedAfter[changedAfter.length - 1]}` };
  }
  return { status: 'supported', badge: `Available in v${selected}` };
}

function run() {
  console.log('==================================================');
  console.log('SWITCHCAST DOCS — VERSION COMPATIBILITY TEST SUITE');
  console.log('==================================================\n');

  const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
  const releases = JSON.parse(fs.readFileSync(releasesPath, 'utf8'));
  const latest = releases.find(r => r.isLatest);
  const featureById = new Map(registry.features.map(f => [f.id, f]));
  const releaseTags = new Set(releases.map(r => r.tag));

  assert.ok(latest, 'Must have a latest stable release in releases.json');

  // TEST 1: Registry integrity
  console.log('TEST 1: Verifying feature compatibility registry integrity...');
  assert.ok(registry.features.length >= 15, 'Expected comprehensive feature registry');
  for (const f of registry.features) {
    assert.ok(f.id && f.name && f.docPath, `Feature missing core fields: ${JSON.stringify(f)}`);
    assert.ok(f.introducedIn === 'unknown' || isValidSemver(f.introducedIn), `Invalid introducedIn on ${f.id}: ${f.introducedIn}`);
    if (f.releaseNotesTag) {
      assert.ok(releaseTags.has(f.releaseNotesTag), `Unknown releaseNotesTag "${f.releaseNotesTag}" on feature "${f.id}"`);
    }
    const cleanDoc = f.docPath.split('#')[0].replace(/^\//, '').replace(/\/$/, '');
    const pageFile = path.join(rootDir, 'src', 'pages', `${cleanDoc}.astro`);
    assert.ok(fs.existsSync(pageFile), `docPath page does not exist for ${f.id}: ${pageFile}`);
  }
  console.log(`  ✓ Validated ${registry.features.length} features against releases.json and src/pages/docs/.\n`);

  // TEST 2: Latest version selected -> v1.6.0 features supported
  console.log(`TEST 2: Latest version (v${latest.version}) selected...`);
  const rzLatest = evalFeature(featureById.get('region-zoom'), latest.version);
  assert.equal(rzLatest.status, 'supported');
  const annLatest = evalFeature(featureById.get('live-annotations'), latest.version);
  assert.equal(annLatest.status, 'supported');
  console.log(`  ✓ Region Zoom & Live Annotations supported on latest v${latest.version}.\n`);

  // TEST 3: Older version selected -> unavailable newer feature
  console.log('TEST 3: Older version (v1.5.0) selected -> newer feature unavailable...');
  const rz150 = evalFeature(featureById.get('region-zoom'), '1.5.0');
  assert.equal(rz150.status, 'unavailable');
  assert.equal(rz150.badge, 'Requires v1.6.0+');
  const ann150 = evalFeature(featureById.get('live-annotations'), '1.5.0');
  assert.equal(ann150.status, 'unavailable');
  assert.equal(ann150.badge, 'Requires v1.5.5+');
  console.log('  ✓ Region Zoom requires v1.6.0+ and Live Annotations requires v1.5.5+ on v1.5.0.\n');

  // TEST 4: Supported feature with newer modifications -> changed state
  console.log('TEST 4: Supported feature modified in newer release...');
  const ann155 = evalFeature(featureById.get('live-annotations'), '1.5.5');
  assert.equal(ann155.status, 'changed');
  assert.equal(ann155.badge, 'Updated in v1.6.0');
  const ppt140 = evalFeature(featureById.get('powerpoint-sources'), '1.4.0');
  assert.equal(ppt140.status, 'changed');
  assert.equal(ppt140.badge, 'Updated in v1.6.0');
  console.log('  ✓ Live Annotations (on v1.5.5) and PowerPoint (on v1.4.0) flag updates in v1.6.0.\n');

  // TEST 5: Unknown introduction version -> no false warning
  console.log('TEST 5: Unknown introduction version produces no false warning...');
  const cursorUnknown = evalFeature(featureById.get('presentation-cursor-toggle'), '1.0.0');
  assert.equal(cursorUnknown.status, 'unknown');
  assert.equal(cursorUnknown.badge, null);
  const hotkeyUnknown = evalFeature(featureById.get('hotkey-draw-mode'), '1.2.0');
  assert.equal(hotkeyUnknown.status, 'unknown');
  assert.equal(hotkeyUnknown.badge, null);
  console.log('  ✓ Unknown features emit status="unknown" with no false warnings on older versions.\n');

  // TEST 6: Removed feature contract
  console.log('TEST 6: Removed feature detection...');
  const mockRemoved = { id: 'mock', name: 'Mock', introducedIn: '1.0.0', modifiedIn: [], removedIn: '1.5.0' };
  assert.equal(evalFeature(mockRemoved, '1.4.0').status, 'supported');
  assert.equal(evalFeature(mockRemoved, '1.5.0').status, 'removed');
  assert.equal(evalFeature(mockRemoved, '1.6.0').status, 'removed');
  console.log('  ✓ Removed feature reports removed starting at removedIn version.\n');

  // TEST 7: Older version (v1.0.0) core capture changed across newer versions
  console.log('TEST 7: v1.0.0 compatibility across all core features...');
  const installer100 = evalFeature(featureById.get('windows-installer'), '1.0.0');
  assert.equal(installer100.status, 'unavailable');
  assert.equal(installer100.badge, 'Requires v1.5.0+');
  const music100 = evalFeature(featureById.get('background-music'), '1.0.0');
  assert.equal(music100.status, 'unavailable');
  assert.equal(music100.badge, 'Requires v1.4.0+');
  console.log('  ✓ Installer (v1.5.0+) and Background Music (v1.4.0+) accurately gated on v1.0.0.\n');

  // TEST 8: Simulated new release (v1.7.0) added to release data
  console.log('TEST 8: Simulated future release v1.7.0 flagged as unclassified...');
  const simulatedReleases = [
    { version: '1.7.0', published: true, draft: false, prerelease: false, isLatest: true },
    ...releases.map(r => ({ ...r, isLatest: false }))
  ];
  const status = computeReleaseCompatibilityStatus(simulatedReleases, registry);
  assert.equal(status.latestPublishedVersion, '1.7.0');
  assert.deepEqual(status.unclassifiedVersions, ['1.7.0']);
  assert.ok(status.knownReleaseVersions.includes('1.6.0'), 'Must keep existing versions intact');
  console.log('  ✓ Future release v1.7.0 is tracked and flagged unclassified without mutating registry.\n');

  // TEST 9: Built HTML checks (if dist/ exists)
  if (fs.existsSync(path.join(distDir, 'docs', 'index.html'))) {
    console.log('TEST 9: Verifying built docs HTML contains selector, highlights, search index, and clean canonicals...');
    const docsHomeHtml = fs.readFileSync(path.join(distDir, 'docs', 'index.html'), 'utf8');
    assert.ok(docsHomeHtml.includes('data-doc-version-select'), 'Docs home must include version selector');
    assert.ok(docsHomeHtml.includes('data-version-highlights'), 'Docs home must include version highlights panel');
    assert.ok(docsHomeHtml.includes('localStorage'), 'Docs layout must persist selected version locally');
    assert.ok(docsHomeHtml.includes('switchcast:version-change'), 'Docs layout must broadcast version changes');
    assert.ok(docsHomeHtml.includes('minVersion'), 'Search index must carry verified minVersion metadata');
    assert.ok(docsHomeHtml.includes('https://switchcast.jeiziproductions.com/docs/'), 'Canonical URL must remain clean without query strings');

    const rzHtml = fs.readFileSync(path.join(distDir, 'docs', 'region-zoom', 'index.html'), 'utf8');
    assert.ok(rzHtml.includes('data-doc-version-banner'), 'Tutorial page must render page-level version notice slot');
    assert.ok(rzHtml.includes('data-docs-content-gate'), 'Exclusive feature page must render content gate wrapper');
    assert.ok(rzHtml.includes('data-sidebar-min-version="1.6.0"'), 'Sidebar must include dynamic min-version badge for Region Zoom');
    assert.ok(rzHtml.includes('data-sidebar-min-version="1.5.5"'), 'Sidebar must include dynamic min-version badge for Annotations');
    assert.ok(rzHtml.includes('data-sidebar-min-version="1.3.0"'), 'Sidebar must include dynamic min-version badge for PowerPoint');
    assert.ok(rzHtml.includes('data-version-return-btn'), 'Version selector must include return-to-previous-version control');
    assert.ok(rzHtml.includes('View Latest Version Guide'), 'Notice must include View Latest Version Guide action');
    assert.ok(rzHtml.includes('Get Latest SwitchCast'), 'Notice must include Get Latest SwitchCast action');
    assert.ok(rzHtml.includes('Available starting in v'), 'Notice must use concise "Available starting in v..." copy');
    assert.ok(rzHtml.includes('data-feature-compat'), 'Tutorial page must render FeatureAvailability slot');
    console.log('  ✓ Built HTML verified for sidebar badges, single notice, content gate, return button, and clean canonicals.\n');
  } else {
    console.log('TEST 9: Skipped (dist/ not built yet).\n');
  }

  console.log('==================================================');
  console.log('SUCCESS: ALL DOCS COMPATIBILITY TESTS PASSED');
  console.log('==================================================');
}

run();
