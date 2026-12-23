# Unicode Anomaly, URL Tracker & Secret Reference

Complete reference for every character, URL parameter, and secret pattern detected by `@cliphelper/ai-text-cleaner` (`packages/ai-text-cleaner/src/constants.mjs`).

## 1. Invisible Watermarks & Format Controls (`category: "invisible"`)

All characters below are stripped (`replacement: ""`) when `removeInvisible: true` (default).

| Code Point | Official Unicode Name | Typical Source / Failure Mode |
| --- | --- | --- |
| `U+200B` | ZERO WIDTH SPACE | LLM web UIs, web copy-paste; silently breaks CLI flags, URLs, and SQL identifiers. |
| `U+200C` | ZERO WIDTH NON-JOINER | Hidden watermark / ligature break; breaks string equality and regexes. |
| `U+200D` | ZERO WIDTH JOINER | Hidden watermark (also used inside compound ZWJ emoji). |
| `U+200E` | LEFT-TO-RIGHT MARK | Copy-paste from multilingual web UIs; invisible diff noise. |
| `U+200F` | RIGHT-TO-LEFT MARK | Copy-paste from multilingual web UIs; confuses cursor movement. |
| `U+2060` | WORD JOINER | Hidden zero-width non-breaking glue injected in rich text / LLM output. |
| `U+2061` | FUNCTION APPLICATION | Invisible math operator; breaks parsers and string matching. |
| `U+2062` | INVISIBLE TIMES | Invisible math operator; breaks parsers. |
| `U+2063` | INVISIBLE SEPARATOR | Invisible math operator; breaks parsers. |
| `U+2064` | INVISIBLE PLUS | Invisible math operator; breaks parsers. |
| `U+FEFF` | ZERO WIDTH NO-BREAK SPACE (BOM) | File heads & pasted snippets; breaks JSON/YAML parsers, shebangs, and CSV headers. |
| `U+00AD` | SOFT HYPHEN | Copy-paste from PDFs & docs; silently corrupts identifiers and passwords. |
| `U+034F` | COMBINING GRAPHEME JOINER | Invisible combining mark; invisible diff / search mismatch. |
| `U+061C` | ARABIC LETTER MARK | Invisible directional mark. |
| `U+180E` | MONGOLIAN VOWEL SEPARATOR | Historically treated as whitespace; breaks strict parsers. |

## 2. Bidirectional Spoofing Overrides & Isolates (`category: "bidi"`)

Tracked under **CVE-2021-42574 ("Trojan Source")**. These characters can visually reorder code tokens so a human reviewer sees different control flow than the compiler executes. All are stripped (`replacement: ""`) when `removeBidi: true` (default).

| Code Point | Official Unicode Name | Risk |
| --- | --- | --- |
| `U+202A` | LEFT-TO-RIGHT EMBEDDING (LRE) | Visual token reordering |
| `U+202B` | RIGHT-TO-LEFT EMBEDDING (RLE) | Visual token reordering |
| `U+202C` | POP DIRECTIONAL FORMATTING (PDF) | Terminates directional spoof block |
| `U+202D` | LEFT-TO-RIGHT OVERRIDE (LRO) | Forces deceptive left-to-right display |
| `U+202E` | RIGHT-TO-LEFT OVERRIDE (RLO) | Reverses filenames/code visually (high severity) |
| `U+2066` | LEFT-TO-RIGHT ISOLATE (LRI) | Scoped visual reordering |
| `U+2067` | RIGHT-TO-LEFT ISOLATE (RLI) | Scoped visual reordering |
| `U+2068` | FIRST STRONG ISOLATE (FSI) | Scoped visual reordering |
| `U+2069` | POP DIRECTIONAL ISOLATE (PDI) | Terminates directional isolate |

## 3. Non-Standard Whitespace (`category: "whitespace"`)

Normalized to regular ASCII space `U+0020` (`" "`) when `normalizeWhitespace: true` (default).

| Code Point | Official Unicode Name | Typical Source / Failure Mode |
| --- | --- | --- |
| `U+202F` | NARROW NO-BREAK SPACE | Famously emitted by ChatGPT / o-series models before punctuation & numbers; breaks shell/YAML/SQL. |
| `U+00A0` | NO-BREAK SPACE (NBSP) | Web pages, Notion, Figma, Slack, macOS `Option+Space`; triggers `SyntaxError` in JS/Python/Makefile. |
| `U+2000` | EN QUAD | Typeset / PDF copy-paste |
| `U+2001` | EM QUAD | Typeset / PDF copy-paste |
| `U+2002` | EN SPACE | Rich editors / docs |
| `U+2003` | EM SPACE | Rich editors / docs |
| `U+2004` | THREE-PER-EM SPACE | Typeset output |
| `U+2005` | FOUR-PER-EM SPACE | Typeset output |
| `U+2006` | SIX-PER-EM SPACE | Typeset output |
| `U+2007` | FIGURE SPACE | Financial tables / aligned numerals |
| `U+2008` | PUNCTUATION SPACE | Typeset punctuation spacing |
| `U+2009` | THIN SPACE | Scientific/math formatting & LLM output |
| `U+200A` | HAIR SPACE | Typeset output |
| `U+205F` | MEDIUM MATHEMATICAL SPACE | Math/LaTeX copy-paste |

## 4. Smart Dashes, Curly Quotes & Ellipsis

| Category | Code Points | Replacement | Opt-Out CLI Flag |
| --- | --- | --- | --- |
| `dash` | `U+2014` (—), `U+2013` (–), `U+2012` (‒), `U+2015` (―) | `-` | `--keep-dashes` |
| `quote` (single) | `U+2018` (‘), `U+2019` (’), `U+201A` (‚) | `'` | `--keep-quotes` |
| `quote` (double) | `U+201C` (“), `U+201D` (”), `U+201E` („) | `"` | `--keep-quotes` |
| `typography` | `U+2026` (…) | `...` (opt-in) | `--normalize-ellipsis` |

## 5. Stripped URL Tracking Parameters (`--strip-urls`)

Trailing sentence punctuation (`.`, `,`, `;`, `:`, `!`, `?`) is preserved automatically when URLs appear inline in prose.

- **Wildcard prefix**: Any query parameter starting with `utm_` (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_id`, `utm_source_platform`, `utm_creative_format`, `utm_marketing_tactic`, and custom `utm_*`).
- **Google / Ads / Analytics**: `gclid`, `gclsrc`, `gbraid`, `wbraid`, `dclid`, `_ga`, `_gl`, `srsltid`.
- **Meta / Social**: `fbclid`, `fb_action_ids`, `fb_action_types`, `fb_source`, `igshid`, `igsh`.
- **Microsoft / Yandex / X / TikTok / LinkedIn / Pinterest**: `msclkid`, `yclid`, `twclid`, `ttclid`, `li_fat_id`, `epik`.
- **Email / CRM / Attribution**: `mc_cid`, `mc_eid`, `mkt_tok`, `_hsenc`, `_hsmi`, `hsCtaTracking`, `vero_id`, `oly_enc_id`, `oly_anon_id`, `rb_clickid`, `wickedid`, `irclickid`, `s_cid`, `scid`.
- **General Referral & Share**: `ref`, `ref_src`, `ref_url`, `si`, `share_source`, `share_medium`, `share_session_id`.
- **Major CN Platforms**: `spm`, `scm`, `pvid`, `vd_source`, `from_spmid`, `buvid`, `chksm`, `xsec_source`.
- **Host-Specific Parameters** (only stripped on matching domains to protect functional params elsewhere):
  - `x.com` / `twitter.com`: `s`, `t`
  - `www.youtube.com` / `youtu.be`: `feature`, `pp` *(preserves `v=`, `t=`, `list=`)*
  - `www.amazon.com`: `tag`, `psc`, `pd_rd_w`, `pd_rd_r`, `pd_rd_wg`, `pf_rd_p`, `pf_rd_r`, `qid`, `sr`
  - `www.bilibili.com`: `spm_id_from`, `share_from`, `share_plat`, `share_tag`, `unique_k`

## 6. Secret Redaction Patterns (`--redact`)

Replaced deterministically with `[REDACTED:<TYPE>]`:

1. `PEM_PRIVATE_KEY` (`-----BEGIN ... PRIVATE KEY----- ... -----END ... PRIVATE KEY-----`)
2. `ANTHROPIC_API_KEY` (`sk-ant-api...` / `sk-ant-admin...`)
3. `OPENAI_API_KEY` (`sk-...`, `sk-proj-...`, `sk-svcacct-...`, `sk-admin-...`)
4. `STRIPE_KEY` (`sk_live_...`, `rk_live_...`, `pk_live_...`, `*_test_*`, `whsec_...`)
5. `AWS_ACCESS_KEY_ID` (`AKIA...`, `ASIA...`, `AGPA...`, `AIDA...`, `AROA...`, `AIPA...`, `ANPA...`, `ANVA...`)
6. `GITHUB_TOKEN` (`ghp_...`, `gho_...`, `ghu_...`, `ghs_...`, `ghr_...`, `github_pat_...`)
7. `SLACK_TOKEN` (`xoxb-...`, `xoxp-...`, `xoxa-...`, `xoxr-...`, `xoxs-...`, `xapp-...`)
8. `SLACK_WEBHOOK` (`https://hooks.slack.com/services/...`)
9. `GOOGLE_API_KEY` (`AIza...`)
10. `JWT` (`eyJ....eyJ....`)
11. `DATABASE_URL_CREDENTIALS` (masks only the password portion of `postgres://`, `mysql://`, `mongodb+srv://`, `redis://`, `amqp://` URIs)
12. `AWS_SECRET_ACCESS_KEY` (masks the 40-char value following `aws_secret_access_key`)
13. `BEARER_TOKEN` (masks the token value following `Authorization: Bearer `)
