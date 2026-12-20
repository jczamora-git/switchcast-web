import registryData from '../data/feature-compatibility.json';
import releasesData from '../data/releases.json';

export type CompatibilityStatus =
  | 'supported'
  | 'unavailable'
  | 'changed'
  | 'removed'
  | 'unknown';

export interface FeatureCompatibilityEntry {
  id: string;
  name: string;
  introducedIn: string; // semver string e.g. "1.6.0" or "unknown"
  modifiedIn: string[];
  deprecatedIn: string | null;
  removedIn: string | null;
  docPath: string;
  releaseNotesTag: string | null;
  notes?: string;
}

export interface DocPageCompatibility {
  primaryFeatureId: string | null;
  changedIn: string[];
  changeNote: string | null;
}

export interface CompatibilityResult {
  status: CompatibilityStatus;
  selectedVersion: string;
  featureName: string;
  introducedIn: string;
  changedAfter: string[];
  removedIn: string | null;
  badge: string | null;
  headline: string;
  detail: string;
  releaseNotesUrl: string | null;
}

export function compareSemver(vA: string, vB: string): number {
  const partsA = vA.replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  const partsB = vB.replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(partsA.length, partsB.length); i++) {
    const a = partsA[i] || 0;
    const b = partsB[i] || 0;
    if (a !== b) return a - b;
  }
  return 0;
}

export function isValidSemver(value: string | null | undefined): value is string {
  if (!value || value === 'unknown') return false;
  return /^v?\d+\.\d+\.\d+$/.test(value.trim());
}

export function normalizeVersion(value: string): string {
  return value.replace(/^v/i, '').trim();
}

export function getAllFeatures(): FeatureCompatibilityEntry[] {
  return registryData.features as FeatureCompatibilityEntry[];
}

export function getFeatureById(id: string): FeatureCompatibilityEntry | undefined {
  return getAllFeatures().find(f => f.id === id);
}

export function getDocPageCompatibility(slug: string): DocPageCompatibility | undefined {
  const map = registryData.docPages as Record<string, DocPageCompatibility>;
  return map[slug];
}

export function getLatestStableVersion(): string {
  const latest = (releasesData as Array<{ version: string; isLatest?: boolean }>).find(r => r.isLatest);
  return latest?.version ?? releasesData[0]?.version ?? '1.0.0';
}

export function getAvailableDocVersions() {
  return (releasesData as Array<{
    tag: string;
    version: string;
    releaseDate: string | null;
    isLatest: boolean;
    published: boolean;
    downloadable: boolean;
    summary: string;
    highlights?: string[];
    githubUrl?: string | null;
  }>)
    .filter(r => r.published)
    .sort((a, b) => compareSemver(b.version, a.version))
    .map(r => ({
      tag: r.tag,
      version: r.version,
      releaseDate: r.releaseDate || '',
      isLatest: Boolean(r.isLatest),
      summary: r.summary,
      highlights: r.highlights || [],
      releaseNotesUrl: `/releases/${r.tag}/`
    }));
}

export function evaluateFeatureCompatibility(
  feature: FeatureCompatibilityEntry,
  selectedVersionInput: string
): CompatibilityResult {
  const selectedVersion = normalizeVersion(selectedVersionInput);

  // Removed feature check
  if (isValidSemver(feature.removedIn) && compareSemver(selectedVersion, feature.removedIn) >= 0) {
    return {
      status: 'removed',
      selectedVersion,
      featureName: feature.name,
      introducedIn: feature.introducedIn,
      changedAfter: [],
      removedIn: feature.removedIn,
      badge: `Removed in v${feature.removedIn}`,
      headline: `This feature is no longer available starting in v${feature.removedIn}.`,
      detail: feature.notes || '',
      releaseNotesUrl: `/releases/v${normalizeVersion(feature.removedIn)}/`
    };
  }

  // Unknown introduction version — never show false warnings!
  if (!isValidSemver(feature.introducedIn)) {
    return {
      status: 'unknown',
      selectedVersion,
      featureName: feature.name,
      introducedIn: 'unknown',
      changedAfter: [],
      removedIn: feature.removedIn,
      badge: null,
      headline: '',
      detail: feature.notes || '',
      releaseNotesUrl: feature.releaseNotesTag ? `/releases/${feature.releaseNotesTag}/` : null
    };
  }

  const intro = normalizeVersion(feature.introducedIn);

  // Introduced after selected version
  if (compareSemver(selectedVersion, intro) < 0) {
    return {
      status: 'unavailable',
      selectedVersion,
      featureName: feature.name,
      introducedIn: intro,
      changedAfter: [],
      removedIn: feature.removedIn,
      badge: `Requires v${intro}+`,
      headline: `This feature was introduced in v${intro}. Your selected version does not include it.`,
      detail: feature.notes || '',
      releaseNotesUrl: feature.releaseNotesTag ? `/releases/${feature.releaseNotesTag}/` : `/releases/v${intro}/`
    };
  }

  // Supported, check whether modified in newer releases after selected version
  const changedAfter = (feature.modifiedIn || [])
    .filter(isValidSemver)
    .map(normalizeVersion)
    .filter(v => compareSemver(v, selectedVersion) > 0)
    .sort((a, b) => compareSemver(a, b));

  if (changedAfter.length > 0) {
    const newestChange = changedAfter[changedAfter.length - 1];
    return {
      status: 'changed',
      selectedVersion,
      featureName: feature.name,
      introducedIn: intro,
      changedAfter,
      removedIn: feature.removedIn,
      badge: `Updated in v${newestChange}`,
      headline: 'This feature works differently in newer releases.',
      detail: feature.notes || `Updated in ${changedAfter.map(v => `v${v}`).join(', ')}.`,
      releaseNotesUrl: `/releases/v${newestChange}/`
    };
  }

  // Supported cleanly
  return {
    status: 'supported',
    selectedVersion,
    featureName: feature.name,
    introducedIn: intro,
    changedAfter: [],
    removedIn: feature.removedIn,
    badge: `Available in v${selectedVersion}`,
    headline: `Available in SwitchCast v${selectedVersion}.`,
    detail: feature.notes || '',
    releaseNotesUrl: feature.releaseNotesTag ? `/releases/${feature.releaseNotesTag}/` : null
  };
}
