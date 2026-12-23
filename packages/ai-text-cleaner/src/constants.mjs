/**
 * Unicode anomalies, URL tracking parameters, and secret redaction patterns
 * for @cliphelper/ai-text-cleaner.
 *
 * Zero runtime dependencies. Pure ES module.
 */

/**
 * Character anomaly descriptors keyed by exact single code unit.
 * Covers invisible AI watermarks, Trojan Source bidi controls,
 * non-standard spaces, and smart typography frequently emitted by LLMs.
 */
export const ANOMALY_CHAR_MAP = Object.freeze({
  // Invisible / Zero-width watermarks & format controls
  '\u200B': { codePoint: 'U+200B', name: 'ZERO WIDTH SPACE', category: 'invisible', replacement: '' },
  '\u200C': { codePoint: 'U+200C', name: 'ZERO WIDTH NON-JOINER', category: 'invisible', replacement: '' },
  '\u200D': { codePoint: 'U+200D', name: 'ZERO WIDTH JOINER', category: 'invisible', replacement: '' },
  '\u200E': { codePoint: 'U+200E', name: 'LEFT-TO-RIGHT MARK', category: 'invisible', replacement: '' },
  '\u200F': { codePoint: 'U+200F', name: 'RIGHT-TO-LEFT MARK', category: 'invisible', replacement: '' },
  '\u2060': { codePoint: 'U+2060', name: 'WORD JOINER', category: 'invisible', replacement: '' },
  '\u2061': { codePoint: 'U+2061', name: 'FUNCTION APPLICATION', category: 'invisible', replacement: '' },
  '\u2062': { codePoint: 'U+2062', name: 'INVISIBLE TIMES', category: 'invisible', replacement: '' },
  '\u2063': { codePoint: 'U+2063', name: 'INVISIBLE SEPARATOR', category: 'invisible', replacement: '' },
  '\u2064': { codePoint: 'U+2064', name: 'INVISIBLE PLUS', category: 'invisible', replacement: '' },
  '\uFEFF': { codePoint: 'U+FEFF', name: 'ZERO WIDTH NO-BREAK SPACE (BOM)', category: 'invisible', replacement: '' },
  '\u00AD': { codePoint: 'U+00AD', name: 'SOFT HYPHEN', category: 'invisible', replacement: '' },
  '\u034F': { codePoint: 'U+034F', name: 'COMBINING GRAPHEME JOINER', category: 'invisible', replacement: '' },
  '\u061C': { codePoint: 'U+061C', name: 'ARABIC LETTER MARK', category: 'invisible', replacement: '' },
  '\u180E': { codePoint: 'U+180E', name: 'MONGOLIAN VOWEL SEPARATOR', category: 'invisible', replacement: '' },

  // Bidirectional override & isolate characters (CVE-2021-42574 "Trojan Source")
  '\u202A': { codePoint: 'U+202A', name: 'LEFT-TO-RIGHT EMBEDDING', category: 'bidi', replacement: '' },
  '\u202B': { codePoint: 'U+202B', name: 'RIGHT-TO-LEFT EMBEDDING', category: 'bidi', replacement: '' },
  '\u202C': { codePoint: 'U+202C', name: 'POP DIRECTIONAL FORMATTING', category: 'bidi', replacement: '' },
  '\u202D': { codePoint: 'U+202D', name: 'LEFT-TO-RIGHT OVERRIDE', category: 'bidi', replacement: '' },
  '\u202E': { codePoint: 'U+202E', name: 'RIGHT-TO-LEFT OVERRIDE', category: 'bidi', replacement: '' },
  '\u2066': { codePoint: 'U+2066', name: 'LEFT-TO-RIGHT ISOLATE', category: 'bidi', replacement: '' },
  '\u2067': { codePoint: 'U+2067', name: 'RIGHT-TO-LEFT ISOLATE', category: 'bidi', replacement: '' },
  '\u2068': { codePoint: 'U+2068', name: 'FIRST STRONG ISOLATE', category: 'bidi', replacement: '' },
  '\u2069': { codePoint: 'U+2069', name: 'POP DIRECTIONAL ISOLATE', category: 'bidi', replacement: '' },

  // Non-standard whitespace (U+202F is famously injected by ChatGPT/o-series models)
  '\u202F': { codePoint: 'U+202F', name: 'NARROW NO-BREAK SPACE', category: 'whitespace', replacement: ' ' },
  '\u00A0': { codePoint: 'U+00A0', name: 'NO-BREAK SPACE', category: 'whitespace', replacement: ' ' },
  '\u2000': { codePoint: 'U+2000', name: 'EN QUAD', category: 'whitespace', replacement: ' ' },
  '\u2001': { codePoint: 'U+2001', name: 'EM QUAD', category: 'whitespace', replacement: ' ' },
  '\u2002': { codePoint: 'U+2002', name: 'EN SPACE', category: 'whitespace', replacement: ' ' },
  '\u2003': { codePoint: 'U+2003', name: 'EM SPACE', category: 'whitespace', replacement: ' ' },
  '\u2004': { codePoint: 'U+2004', name: 'THREE-PER-EM SPACE', category: 'whitespace', replacement: ' ' },
  '\u2005': { codePoint: 'U+2005', name: 'FOUR-PER-EM SPACE', category: 'whitespace', replacement: ' ' },
  '\u2006': { codePoint: 'U+2006', name: 'SIX-PER-EM SPACE', category: 'whitespace', replacement: ' ' },
  '\u2007': { codePoint: 'U+2007', name: 'FIGURE SPACE', category: 'whitespace', replacement: ' ' },
  '\u2008': { codePoint: 'U+2008', name: 'PUNCTUATION SPACE', category: 'whitespace', replacement: ' ' },
  '\u2009': { codePoint: 'U+2009', name: 'THIN SPACE', category: 'whitespace', replacement: ' ' },
  '\u200A': { codePoint: 'U+200A', name: 'HAIR SPACE', category: 'whitespace', replacement: ' ' },
  '\u205F': { codePoint: 'U+205F', name: 'MEDIUM MATHEMATICAL SPACE', category: 'whitespace', replacement: ' ' },

  // Smart dashes & quotes frequently emitted by LLMs & word processors
  '\u2014': { codePoint: 'U+2014', name: 'EM DASH', category: 'dash', replacement: '-' },
  '\u2013': { codePoint: 'U+2013', name: 'EN DASH', category: 'dash', replacement: '-' },
  '\u2012': { codePoint: 'U+2012', name: 'FIGURE DASH', category: 'dash', replacement: '-' },
  '\u2015': { codePoint: 'U+2015', name: 'HORIZONTAL BAR', category: 'dash', replacement: '-' },
  '\u2018': { codePoint: 'U+2018', name: 'LEFT SINGLE QUOTATION MARK', category: 'quote', replacement: "'" },
  '\u2019': { codePoint: 'U+2019', name: 'RIGHT SINGLE QUOTATION MARK', category: 'quote', replacement: "'" },
  '\u201A': { codePoint: 'U+201A', name: 'SINGLE LOW-9 QUOTATION MARK', category: 'quote', replacement: "'" },
  '\u201C': { codePoint: 'U+201C', name: 'LEFT DOUBLE QUOTATION MARK', category: 'quote', replacement: '"' },
  '\u201D': { codePoint: 'U+201D', name: 'RIGHT DOUBLE QUOTATION MARK', category: 'quote', replacement: '"' },
  '\u201E': { codePoint: 'U+201E', name: 'DOUBLE LOW-9 QUOTATION MARK', category: 'quote', replacement: '"' },
  '\u2026': { codePoint: 'U+2026', name: 'HORIZONTAL ELLIPSIS', category: 'typography', replacement: '...' },
});

/**
 * Global URL tracking parameters stripped regardless of domain (45+ parameters).
 * Any parameter starting with `utm_` is also stripped automatically.
 */
export const GLOBAL_TRACKING_PARAMS = new Set([
  // Google / Ads / Analytics
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'utm_source_platform',
  'utm_creative_format',
  'utm_marketing_tactic',
  'gclid',
  'gclsrc',
  'gbraid',
  'wbraid',
  'dclid',
  '_ga',
  '_gl',
  'srsltid',
  // Meta / Facebook / Instagram
  'fbclid',
  'fb_action_ids',
  'fb_action_types',
  'fb_source',
  'igshid',
  'igsh',
  // Microsoft / Bing / Yandex / TikTok / X / LinkedIn / Pinterest
  'msclkid',
  'yclid',
  'twclid',
  'ttclid',
  'li_fat_id',
  'epik',
  // Email / CRM / Attribution
  'mc_cid',
  'mc_eid',
  'mkt_tok',
  '_hsenc',
  '_hsmi',
  'hsCtaTracking',
  'vero_id',
  'oly_enc_id',
  'oly_anon_id',
  'rb_clickid',
  'wickedid',
  'irclickid',
  's_cid',
  'scid',
  // General referral & social share params
  'ref',
  'ref_src',
  'ref_url',
  'si',
  'share_source',
  'share_medium',
  'share_session_id',
  // Major CN platforms (Alibaba/Taobao, Bilibili, WeChat, Xiaohongshu)
  'spm',
  'scm',
  'pvid',
  'vd_source',
  'from_spmid',
  'buvid',
  'chksm',
  'xsec_source',
]);

/**
 * Host-specific tracking parameters that would be ambiguous globally
 * (e.g., `t` is a timestamp on YouTube, so only strip `t`/`s` on X/Twitter).
 */
export const HOST_SPECIFIC_TRACKING_PARAMS = Object.freeze({
  'x.com': new Set(['s', 't']),
  'twitter.com': new Set(['s', 't']),
  'www.youtube.com': new Set(['feature', 'pp']),
  'youtu.be': new Set(['feature', 'pp']),
  'www.amazon.com': new Set(['tag', 'psc', 'pd_rd_w', 'pd_rd_r', 'pd_rd_wg', 'pf_rd_p', 'pf_rd_r', 'qid', 'sr']),
  'www.bilibili.com': new Set(['spm_id_from', 'share_from', 'share_plat', 'share_tag', 'unique_k']),
});

/**
 * Secret detection patterns ordered from most specific (multi-line blocks / typed prefixes)
 * to broader credential tokens.
 */
export const SECRET_PATTERNS = Object.freeze([
  {
    type: 'PEM_PRIVATE_KEY',
    regex: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g,
  },
  {
    type: 'ANTHROPIC_API_KEY',
    regex: /\bsk-ant-(?:api\d{2}|admin\d{2})-[A-Za-z0-9_-]{20,}\b/g,
  },
  {
    type: 'OPENAI_API_KEY',
    regex: /\bsk-(?:proj-|svcacct-|admin-)?[A-Za-z0-9_-]{20,}\b/g,
  },
  {
    type: 'STRIPE_KEY',
    regex: /\b(?:sk|rk|pk)_(?:live|test)_[A-Za-z0-9]{16,}\b|\bwhsec_[A-Za-z0-9]{24,}\b/g,
  },
  {
    type: 'AWS_ACCESS_KEY_ID',
    regex: /\b(?:AKIA|ASIA|AGPA|AIDA|AROA|AIPA|ANPA|ANVA)[0-9A-Z]{16}\b/g,
  },
  {
    type: 'GITHUB_TOKEN',
    regex: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b|\bgithub_pat_[A-Za-z0-9_]{22,}\b/g,
  },
  {
    type: 'SLACK_TOKEN',
    regex: /\bxox(?:b|p|a|r|s)-[A-Za-z0-9-]{16,}\b|\bxapp-\d-[A-Za-z0-9-]{16,}\b/g,
  },
  {
    type: 'SLACK_WEBHOOK',
    regex: /https:\/\/hooks\.slack\.com\/services\/T[A-Z0-9]{8,}\/B[A-Z0-9]{8,}\/[A-Za-z0-9]{20,}/g,
  },
  {
    type: 'GOOGLE_API_KEY',
    regex: /\bAIza[0-9A-Za-z_-]{35}\b/g,
  },
  {
    type: 'JWT',
    regex: /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g,
  },
  {
    type: 'DATABASE_URL_CREDENTIALS',
    regex: /\b(?:postgres(?:ql)?|mysql|mariadb|mongodb(?:\+srv)?|redis|rediss|amqp|amqps):\/\/([^:\s/@]*):([^@\s/]+)@[^\s"'`<>]+/gi,
    maskMode: 'uri_password',
  },
  {
    type: 'AWS_SECRET_ACCESS_KEY',
    regex: /(aws_secret_access_key\s*[:=]\s*["']?)([A-Za-z0-9/+=]{40})(["']?)/gi,
    maskMode: 'capture_group_2',
  },
  {
    type: 'BEARER_TOKEN',
    regex: /(\bAuthorization\s*:\s*Bearer\s+)([A-Za-z0-9._~+/-]{20,}=*)/gi,
    maskMode: 'capture_group_2',
  },
]);
