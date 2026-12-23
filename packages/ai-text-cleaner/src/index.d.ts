export type AnomalyCategory =
  | 'invisible'
  | 'bidi'
  | 'whitespace'
  | 'dash'
  | 'quote'
  | 'typography';

export interface TextAnomaly {
  index: number;
  end: number;
  length: number;
  char: string;
  codePoint: string;
  name: string;
  category: AnomalyCategory;
  replacement: string;
}

export interface AnomalyCounts {
  total: number;
  invisible: number;
  bidi: number;
  whitespace: number;
  dash: number;
  quote: number;
  typography: number;
}

export interface DetectAnomaliesResult {
  anomalies: TextAnomaly[];
  counts: AnomalyCounts;
  hasWatermarks: boolean;
  hasBidiOverrides: boolean;
}

export interface CleanAiTextOptions {
  removeInvisible?: boolean;
  removeBidi?: boolean;
  normalizeWhitespace?: boolean;
  normalizeDashes?: boolean;
  dashReplacement?: string;
  normalizeQuotes?: boolean;
  normalizeEllipsis?: boolean;
  stripMarkdown?: boolean;
  stripUrls?: boolean;
  collapseSpaces?: boolean;
  trimTrailingWhitespace?: boolean;
}

export interface CleanAiTextStats {
  removedInvisible: number;
  removedBidi: number;
  normalizedWhitespace: number;
  normalizedDashes: number;
  normalizedQuotes: number;
  normalizedTypography: number;
  cleanedUrls: number;
  removedUrlParams: string[];
}

export interface CleanAiTextResult {
  text: string;
  changed: boolean;
  stats: CleanAiTextStats;
}

export interface CleanUrlResult {
  url: string;
  removedParams: string[];
  changed: boolean;
}

export interface StripUrlsResult {
  text: string;
  cleanedUrls: number;
  removedParams: string[];
}

export interface RedactSecretsOptions {
  placeholderPrefix?: string;
}

export interface SecretFinding {
  type: string;
  index: number;
  length: number;
  replacement: string;
}

export interface RedactSecretsResult {
  text: string;
  redacted: boolean;
  redactedCount: number;
  findings: SecretFinding[];
}

export function detectAnomalies(text: string): DetectAnomaliesResult;
export function cleanUrl(rawUrl: string): CleanUrlResult;
export function stripUrlTrackingParams(text: string): StripUrlsResult;
export function stripMarkdown(text: string): string;
export function cleanAiText(text: string, options?: CleanAiTextOptions): CleanAiTextResult;
export function redactSecrets(text: string, options?: RedactSecretsOptions): RedactSecretsResult;
