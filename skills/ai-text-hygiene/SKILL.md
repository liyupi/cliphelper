---
name: ai-text-hygiene
description: Audit, sanitize, and verify copy-pasted LLM or web text for invisible Unicode watermarks (U+200B, U+200C, U+200D, U+2060, U+FEFF, U+202F, U+00A0, U+00AD), Trojan Source bidi spoofing overrides (U+202A–U+202E, U+2066–U+2069), smart dashes/quotes, Markdown clutter, 45+ URL tracking parameters, and leaked secrets using `@cliphelper/ai-text-cleaner`. Use whenever a user pastes text from ChatGPT, Claude, Gemini, or rich-text editors into code, YAML, SQL, shell commands, PRs, docs, or configs, reports mysterious syntax/diff failures, asks to remove AI watermarks or hidden characters, or wants tracking parameters stripped from URLs.
---

# AI Text & Unicode Hygiene (`ai-text-hygiene`)

Text copied from LLM web UIs, PDFs, Slack, or rich editors routinely contains invisible Unicode characters and typographic substitutions — notably Narrow No-Break Space (`U+202F`), Zero-Width Space (`U+200B`), Word Joiner (`U+2060`), BOM (`U+FEFF`), Soft Hyphen (`U+00AD`), smart dashes (`—`/`–`), curly quotes (`“”`/`‘’`), and even Trojan Source bidirectional overrides (`U+202A`–`U+202E`, `U+2066`–`U+2069`). These characters silently break shell flags, YAML indentation, SQL queries, JSON parsers, and Git diffs while looking completely normal on screen.

Use `@cliphelper/ai-text-cleaner` (zero runtime dependencies, pure ESM + CLI) to run a deterministic **Audit → Sanitize → Verify** pass.

## Three-Stage Hygiene Workflow

### Stage 1: Audit Exact Codepoints & Leaked Secrets

Always inspect before mutating when reviewing code, PRs, or suspicious build failures so you can report the exact character offsets and threat categories to the user.

```bash
# Audit a file
node packages/ai-text-cleaner/bin/cli.mjs --file path/to/file.txt --inspect

# Audit clipboard directly
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --inspect          # macOS
wl-paste | node packages/ai-text-cleaner/bin/cli.mjs --inspect         # Linux (Wayland)
xclip -o -sel clip | node packages/ai-text-cleaner/bin/cli.mjs --inspect  # Linux (X11)
Get-Clipboard | node packages/ai-text-cleaner/bin/cli.mjs --inspect    # Windows PowerShell
```

Key fields in the JSON audit output:
- `hasWatermarks`: `true` if any `invisible` (`U+200B`, `U+200C`, `U+200D`, `U+2060`, `U+FEFF`, `U+00AD`, etc.) or non-standard `whitespace` (`U+202F`, `U+00A0`, `U+2000`–`U+200A`, `U+205F`) codepoints appear.
- `hasBidiOverrides`: `true` if any Trojan Source directional control (`U+202A`–`U+202E`, `U+2066`–`U+2069`) appears. Treat `hasBidiOverrides: true` in source code or PR diffs as a high-severity security finding (CVE-2021-42574).
- `anomalies`: exact `{ index, end, codePoint, name, category, replacement }` records.
- `secrets`: `{ detected, count, findings }` flagging leaked API keys, JWTs, DB passwords, or PEM keys.

### Stage 2: Sanitize with Context-Appropriate Flags

Choose flags based on where the cleaned text is going:

- **Code, shell commands, YAML, JSON, SQL** (strict ASCII hygiene):
  ```bash
  node packages/ai-text-cleaner/bin/cli.mjs --file snippet.sh --clean --strip-urls --trim-trailing
  ```
- **Editorial prose, READMEs, or marketing copy** (strip hidden watermarks/bidi/NBSP, preserve intentional em-dashes and curly quotes):
  ```bash
  node packages/ai-text-cleaner/bin/cli.mjs --file draft.md --clean --keep-dashes --keep-quotes --strip-urls
  ```
- **Plain-text paste into email, tickets, or forms** (also unwrap Markdown formatting):
  ```bash
  pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --clean --strip-urls --strip-markdown | pbcopy
  ```
- **Logs or configs heading to an LLM or public issue** (clean + mask secrets in one pass):
  ```bash
  pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --clean --redact | pbcopy
  ```
- **Machine-readable output** (returns `{ text, changed, stats, redaction }`):
  ```bash
  node packages/ai-text-cleaner/bin/cli.mjs --file input.txt --clean --strip-urls --redact --json
  ```

### Stage 3: Verify Zero Residual Anomalies

After writing cleaned output back to a file or clipboard, re-run `--inspect` on the sanitized artifact and confirm:
- `counts.invisible === 0`
- `counts.bidi === 0`
- `counts.whitespace === 0`
- `secrets.count === 0` (when redaction was requested)

Never rely on visual inspection alone — zero-width characters and `U+202F` are invisible in standard monospace fonts.

## Programmatic ESM / TypeScript Usage

When integrating hygiene into a Node.js script, CI pre-commit check, or build pipeline, import directly from `@cliphelper/ai-text-cleaner`:

```js
import {
  detectAnomalies,
  cleanAiText,
  stripUrlTrackingParams,
  cleanUrl,
  stripMarkdown,
  redactSecrets,
} from './packages/ai-text-cleaner/src/index.mjs';

const audit = detectAnomalies(rawInput);
if (audit.hasBidiOverrides) {
  throw new Error('Blocked: Trojan Source bidirectional control characters detected.');
}

const { text, stats } = cleanAiText(rawInput, {
  removeInvisible: true,
  removeBidi: true,
  normalizeWhitespace: true,
  normalizeDashes: true,
  normalizeQuotes: true,
  stripUrls: true,
  trimTrailingWhitespace: true,
});

const safe = redactSecrets(text);
```

If `@cliphelper/mcp-server` is connected, you can also invoke the `clean_ai_text` and `redact_secrets` MCP tools directly without spawning a shell command.

## Nuance & Edge Cases

- **Preserve functional URL parameters**: `--strip-urls` strips 45+ global trackers (`utm_*`, `fbclid`, `gclid`, `msclkid`, `mc_cid`, `spm`, `si`, `vd_source`, etc.) and host-specific noise (`s`/`t` on `x.com`/`twitter.com`, `feature`/`pp` on YouTube, referral tags on Amazon/Bilibili) while keeping functional parameters such as YouTube timestamps (`?v=...&t=42s`), search queries (`?q=...`), and pagination (`?page=2`).
- **Emoji ZWJ sequences**: Note that `U+200D` (Zero-Width Joiner) is stripped when `removeInvisible: true`, which separates compound emoji glyphs (e.g., family or skin-tone ZWJ sequences). For social/chat copy containing compound emoji, inspect anomalies first before stripping `U+200D`.
- **CJK typography**: Full-width Chinese/Japanese punctuation (`，`, `。`, `「」`, `——`) is intentionally left untouched; only hidden watermarks, non-standard spaces, bidi controls, and Western curly quotes/dashes are normalized.

## Full Unicode & Tracking Reference

Read [references/unicode-table.md](./references/unicode-table.md) for the complete codepoint-by-codepoint table of all 49 tracked Unicode anomalies, all stripped global and host-specific URL parameters, and all 13 secret redaction patterns.
