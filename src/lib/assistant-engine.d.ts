export interface AssistantVersionMeta {
  version: string;
  tag: string;
  releaseDate: string;
  isLatest: boolean;
  summary: string;
  highlights: string[];
  releaseNotesUrl: string;
  hasInstaller: boolean;
  hasPortable: boolean;
  installerSize: string | null;
  portableSize: string | null;
}

export interface AssistantCitation {
  label: string;
  url: string;
  requiresVersion?: string | null;
}

export interface AssistantExcerpt {
  id: string;
  title: string;
  url: string;
  snippet: string;
  requiresVersion?: string | null;
}

export interface AssistantVersionContext {
  latestVersion: string;
  docVersion: string | null;
  installedVersion: string | null;
  mentionedVersion: string | null;
  effectiveVersion: string;
  versionSource: 'latest_baseline' | 'docs_context' | 'installed' | 'mentioned';
}

export interface AssistantResponse {
  mode: 'docs_search' | 'llm' | 'error';
  status: string;
  selectedVersion: string;
  versionContext?: AssistantVersionContext;
  answer: string;
  excerpts?: AssistantExcerpt[];
  availability: {
    status: string;
    badge?: string | null;
    headline?: string;
    detail?: string;
    releaseNotesUrl?: string | null;
  } | null;
  citations: AssistantCitation[];
}

export interface AssistantHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface AssistantIndex {
  schemaVersion: number;
  generatedAt: string;
  latestVersion: string;
  latestTag: string;
  latestReleaseDate: string;
  versions: AssistantVersionMeta[];
  docs: Array<{
    slug: string;
    title: string;
    navLabel: string;
    path: string;
    category: string;
    description: string;
    difficulty: string;
    readTime: string;
    headings: Array<{ id: string; text: string }>;
  }>;
  features: Array<Record<string, unknown>>;
  docPages: Record<string, { primaryFeatureId: string | null; changedIn: string[]; changeNote: string | null }>;
  plannedFeatures: Array<{ id: string; name: string; aliases: string[]; note: string; alternatives: string[] }>;
  allowedUrls: string[];
  chunks: Array<Record<string, unknown>>;
}

export function compareSemver(a: string, b: string): number;
export function isValidSemver(value: string | null | undefined): boolean;
export function normalizeVersion(value: string): string;
export function resolveSelectedVersion(index: AssistantIndex, requestedVersion?: string | null): string;
export function validateOptionalVersion(index: AssistantIndex, value?: string | null): string | null;
export function sanitizeHistory(rawHistory: unknown, maxTurns?: number, maxCharsPerTurn?: number): AssistantHistoryTurn[];
export function detectPromptInjection(query: string): boolean;
export function validateCitations(citations: AssistantCitation[], index: AssistantIndex): AssistantCitation[];
export function explainCurrentPage(index: AssistantIndex, docSlug: string, selectedVersionInput?: string | null): AssistantResponse;
export function searchDocsFallback(
  index: AssistantIndex,
  rawQuery: string,
  options?: { selectedVersion?: string | null; docVersion?: string | null; installedVersion?: string | null; currentDocSlug?: string | null; history?: AssistantHistoryTurn[] }
): AssistantResponse;
export function answerQuestion(
  index: AssistantIndex,
  rawQuery: string,
  options?: { selectedVersion?: string | null; docVersion?: string | null; installedVersion?: string | null; currentDocSlug?: string | null; history?: AssistantHistoryTurn[] }
): AssistantResponse;
