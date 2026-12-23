import {
  ANOMALY_CHAR_MAP,
  GLOBAL_TRACKING_PARAMS,
  HOST_SPECIFIC_TRACKING_PARAMS,
  SECRET_PATTERNS,
} from './constants.mjs';

const URL_REGEX = /https?:\/\/[^\s<>"'`)\]]+/g;

/**
 * Inspect text for hidden Unicode AI watermarks, bidi overrides,
 * non-standard whitespace, and smart typography.
 *
 * @param {string} text
 * @returns {{
 *   anomalies: Array<{
 *     index: number,
 *     end: number,
 *     length: number,
 *     char: string,
 *     codePoint: string,
 *     name: string,
 *     category: string,
 *     replacement: string
 *   }>,
 *   counts: {
 *     total: number,
 *     invisible: number,
 *     bidi: number,
 *     whitespace: number,
 *     dash: number,
 *     quote: number,
 *     typography: number
 *   },
 *   hasWatermarks: boolean,
 *   hasBidiOverrides: boolean
 * }}
 */
export function detectAnomalies(text) {
  if (typeof text !== 'string') {
    throw new TypeError('detectAnomalies expects a string input');
  }

  const anomalies = [];
  const counts = {
    total: 0,
    invisible: 0,
    bidi: 0,
    whitespace: 0,
    dash: 0,
    quote: 0,
    typography: 0,
  };

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const descriptor = ANOMALY_CHAR_MAP[ch];
    if (!descriptor) continue;

    anomalies.push({
      index: i,
      end: i + 1,
      length: 1,
      char: ch,
      codePoint: descriptor.codePoint,
      name: descriptor.name,
      category: descriptor.category,
      replacement: descriptor.replacement,
    });

    counts.total += 1;
    if (descriptor.category in counts) {
      counts[descriptor.category] += 1;
    }
  }

  return {
    anomalies,
    counts,
    hasWatermarks: counts.invisible > 0 || counts.whitespace > 0,
    hasBidiOverrides: counts.bidi > 0,
  };
}

/**
 * Strip tracking query parameters from a single URL string.
 *
 * @param {string} rawUrl
 * @returns {{ url: string, removedParams: string[], changed: boolean }}
 */
export function cleanUrl(rawUrl) {
  let trailing = '';
  let candidate = rawUrl;

  // Preserve trailing sentence punctuation attached to URLs in prose.
  while (/[.,;:!?]$/.test(candidate)) {
    trailing = candidate.slice(-1) + trailing;
    candidate = candidate.slice(0, -1);
  }

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return { url: rawUrl, removedParams: [], changed: false };
  }

  const hostParams = HOST_SPECIFIC_TRACKING_PARAMS[parsed.hostname.toLowerCase()];
  const removedParams = [];
  const keys = Array.from(parsed.searchParams.keys());

  for (const key of keys) {
    const lower = key.toLowerCase();
    const isUtm = lower.startsWith('utm_');
    const isGlobal = GLOBAL_TRACKING_PARAMS.has(lower);
    const isHostSpecific = Boolean(hostParams && hostParams.has(lower));

    if (isUtm || isGlobal || isHostSpecific) {
      parsed.searchParams.delete(key);
      removedParams.push(key);
    }
  }

  if (removedParams.length === 0) {
    return { url: rawUrl, removedParams: [], changed: false };
  }

  let cleaned = parsed.toString();
  // Remove artificial trailing slash added by URL() when original URL had none and path was empty.
  if (
    parsed.pathname === '/' &&
    !candidate.replace(/^https?:\/\/[^/?#]+/, '').startsWith('/') &&
    cleaned.endsWith('/')
  ) {
    cleaned = cleaned.slice(0, -1);
  }

  return {
    url: cleaned + trailing,
    removedParams,
    changed: true,
  };
}

/**
 * Clean tracking parameters from all HTTP(S) URLs embedded in text.
 *
 * @param {string} text
 * @returns {{ text: string, cleanedUrls: number, removedParams: string[] }}
 */
export function stripUrlTrackingParams(text) {
  if (typeof text !== 'string') {
    throw new TypeError('stripUrlTrackingParams expects a string input');
  }

  let cleanedUrls = 0;
  const removedParams = [];

  const result = text.replace(URL_REGEX, (match) => {
    const { url, removedParams: removed, changed } = cleanUrl(match);
    if (changed) {
      cleanedUrls += 1;
      removedParams.push(...removed);
    }
    return url;
  });

  return { text: result, cleanedUrls, removedParams };
}

/**
 * Strip common Markdown syntax into clean plain text while keeping code content and link labels.
 *
 * @param {string} text
 * @returns {string}
 */
export function stripMarkdown(text) {
  if (typeof text !== 'string') {
    throw new TypeError('stripMarkdown expects a string input');
  }

  let out = text;
  // Unwrap fenced code blocks (keep inner code, remove fences and language tags).
  out = out.replace(/```[^\n]*\n([\s\S]*?)```/g, '$1');
  // Images ![alt](url) -> alt
  out = out.replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1');
  // Links [label](url) -> label
  out = out.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  // Headings (# Title -> Title)
  out = out.replace(/^\s{0,3}#{1,6}\s+/gm, '');
  // Blockquotes (> quote -> quote)
  out = out.replace(/^\s{0,3}>\s?/gm, '');
  // Horizontal rules
  out = out.replace(/^\s{0,3}(?:[-*_]\s*){3,}$/gm, '');
  // Inline code (`code` -> code)
  out = out.replace(/`([^`]+)`/g, '$1');
  // Bold / Italic / Strikethrough
  out = out.replace(/(\*\*|__)(.*?)\1/g, '$2');
  out = out.replace(/~~(.*?)~~/g, '$1');
  out = out.replace(/(?<!\w)(\*|_)(?!\s)(.*?)(?<!\s)\1(?!\w)/g, '$2');
  // Unordered list bullets (- item / * item -> item)
  out = out.replace(/^(\s*)[-*+]\s+/gm, '$1');
  return out;
}

/**
 * Clean AI-generated text by stripping invisible Unicode watermarks & bidi overrides,
 * normalizing whitespace/dashes/quotes, and optionally stripping Markdown or URL trackers.
 *
 * @param {string} text
 * @param {{
 *   removeInvisible?: boolean,
 *   removeBidi?: boolean,
 *   normalizeWhitespace?: boolean,
 *   normalizeDashes?: boolean,
 *   dashReplacement?: string,
 *   normalizeQuotes?: boolean,
 *   normalizeEllipsis?: boolean,
 *   stripMarkdown?: boolean,
 *   stripUrls?: boolean,
 *   collapseSpaces?: boolean,
 *   trimTrailingWhitespace?: boolean
 * }} [options]
 * @returns {{
 *   text: string,
 *   changed: boolean,
 *   stats: {
 *     removedInvisible: number,
 *     removedBidi: number,
 *     normalizedWhitespace: number,
 *     normalizedDashes: number,
 *     normalizedQuotes: number,
 *     normalizedTypography: number,
 *     cleanedUrls: number,
 *     removedUrlParams: string[]
 *   }
 * }}
 */
export function cleanAiText(text, options = {}) {
  if (typeof text !== 'string') {
    throw new TypeError('cleanAiText expects a string input');
  }

  const opts = {
    removeInvisible: true,
    removeBidi: true,
    normalizeWhitespace: true,
    normalizeDashes: true,
    dashReplacement: '-',
    normalizeQuotes: true,
    normalizeEllipsis: false,
    stripMarkdown: false,
    stripUrls: false,
    collapseSpaces: false,
    trimTrailingWhitespace: false,
    ...options,
  };

  const stats = {
    removedInvisible: 0,
    removedBidi: 0,
    normalizedWhitespace: 0,
    normalizedDashes: 0,
    normalizedQuotes: 0,
    normalizedTypography: 0,
    cleanedUrls: 0,
    removedUrlParams: [],
  };

  let out = '';

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const descriptor = ANOMALY_CHAR_MAP[ch];

    if (!descriptor) {
      out += ch;
      continue;
    }

    switch (descriptor.category) {
      case 'invisible':
        if (opts.removeInvisible) {
          stats.removedInvisible += 1;
        } else {
          out += ch;
        }
        break;

      case 'bidi':
        if (opts.removeBidi) {
          stats.removedBidi += 1;
        } else {
          out += ch;
        }
        break;

      case 'whitespace':
        if (opts.normalizeWhitespace) {
          out += descriptor.replacement;
          stats.normalizedWhitespace += 1;
        } else {
          out += ch;
        }
        break;

      case 'dash':
        if (opts.normalizeDashes) {
          out += opts.dashReplacement;
          stats.normalizedDashes += 1;
        } else {
          out += ch;
        }
        break;

      case 'quote':
        if (opts.normalizeQuotes) {
          out += descriptor.replacement;
          stats.normalizedQuotes += 1;
        } else {
          out += ch;
        }
        break;

      case 'typography':
        if (opts.normalizeEllipsis) {
          out += descriptor.replacement;
          stats.normalizedTypography += 1;
        } else {
          out += ch;
        }
        break;

      default:
        out += ch;
    }
  }

  if (opts.stripUrls) {
    const urlRes = stripUrlTrackingParams(out);
    out = urlRes.text;
    stats.cleanedUrls = urlRes.cleanedUrls;
    stats.removedUrlParams = urlRes.removedParams;
  }

  if (opts.stripMarkdown) {
    out = stripMarkdown(out);
  }

  if (opts.collapseSpaces) {
    out = out.replace(/[ \t]{2,}/g, ' ');
  }

  if (opts.trimTrailingWhitespace) {
    out = out.replace(/[ \t]+$/gm, '');
  }

  return {
    text: out,
    changed: out !== text,
    stats,
  };
}

/**
 * Redact common secrets (API keys, cloud credentials, JWTs, PEM private keys,
 * DB credentials, bearer tokens) before pasting text into AI prompts or logs.
 *
 * @param {string} text
 * @param {{ placeholderPrefix?: string }} [options]
 * @returns {{
 *   text: string,
 *   redacted: boolean,
 *   redactedCount: number,
 *   findings: Array<{ type: string, index: number, length: number, replacement: string }>
 * }}
 */
export function redactSecrets(text, options = {}) {
  if (typeof text !== 'string') {
    throw new TypeError('redactSecrets expects a string input');
  }

  const prefix = options.placeholderPrefix ?? 'REDACTED';
  const findings = [];
  let current = text;

  for (const rule of SECRET_PATTERNS) {
    const regex = new RegExp(rule.regex.source, rule.regex.flags);
    const placeholder = `[${prefix}:${rule.type}]`;

    if (rule.maskMode === 'capture_group_2') {
      current = current.replace(regex, (fullMatch, g1, g2, g3, offset) => {
        findings.push({
          type: rule.type,
          index: offset + g1.length,
          length: g2.length,
          replacement: placeholder,
        });
        return `${g1}${placeholder}${g3 ?? ''}`;
      });
    } else if (rule.maskMode === 'uri_password') {
      current = current.replace(regex, (fullMatch, user, pass, offset) => {
        findings.push({
          type: rule.type,
          index: offset,
          length: pass.length,
          replacement: placeholder,
        });
        const needle = `${user}:${pass}@`;
        return fullMatch.replace(needle, `${user}:${placeholder}@`);
      });
    } else {
      current = current.replace(regex, (fullMatch, ...args) => {
        const offset = args[args.length - 2];
        findings.push({
          type: rule.type,
          index: offset,
          length: fullMatch.length,
          replacement: placeholder,
        });
        return placeholder;
      });
    }
  }

  return {
    text: current,
    redacted: findings.length > 0,
    redactedCount: findings.length,
    findings,
  };
}
