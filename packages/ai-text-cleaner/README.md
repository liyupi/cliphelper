# `@cliphelper/ai-text-cleaner`

Zero-dependency JavaScript/TypeScript library & CLI for stripping invisible AI Unicode watermarks, Trojan Source bidi overrides, smart typography, 45+ URL tracking parameters, and leaked secrets.

Part of the open-source companion toolkit for **[ClipHelper (剪切助手 2.0)](https://jianqiezhushou.com?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)**.

> Want a browser version with zero install? Try the 100% client-side [Invisible Character & AI Watermark Remover](https://jianqiezhushou.com/en/tools/invisible-character-remover?utm_source=github&utm_medium=readme&utm_campaign=cliphelper).

## Features

- **Zero runtime dependencies** — pure ESM + TypeScript definitions (`.d.ts`).
- **Watermark & Bidi Detector (`detectAnomalies`)** — pinpoints exact offsets & codepoints for `U+200B`, `U+200C`, `U+200D`, `U+2060`, `U+FEFF`, `U+202F`, `U+00A0`, `U+00AD`, bidi overrides (`U+202A`–`U+202E`, `U+2066`–`U+2069`), smart dashes, and smart quotes.
- **URL Tracker Stripper (`stripUrlTrackingParams`)** — cleans 45+ global (`utm_*`, `fbclid`, `gclid`, `spm`, `igshid`, `si`, `mc_cid`, `mc_eid`, `yclid`, `msclkid`, `vd_source`, etc.) and host-aware (`x.com` `s`/`t`) tracking parameters without breaking YouTube timestamps (`t=42s`).
- **Secret Redactor (`redactSecrets`)** — masks OpenAI/Anthropic `sk-`, AWS `AKIA`, Stripe `sk_live_`, GitHub `ghp_`/`github_pat_`, Slack tokens, Google API keys, JWTs, DB passwords, and PEM private keys before text reaches an LLM.

## CLI Usage

```bash
# Clean clipboard on macOS (strips watermarks + tracking params)
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --clean --strip-urls | pbcopy

# Inspect anomalies & secrets as JSON
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --inspect

# Redact secrets before pasting into ChatGPT / Claude / Cursor
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --redact | pbcopy

# Clean Markdown to plain text
node packages/ai-text-cleaner/bin/cli.mjs --file draft.md --clean --strip-markdown
```

## Library Usage

```js
import { detectAnomalies, cleanAiText, redactSecrets } from '@cliphelper/ai-text-cleaner';

const report = detectAnomalies('Hello\u200B\u202Fworld\u2014test');
// report.counts => { total: 3, invisible: 1, whitespace: 1, dash: 1, ... }

const cleaned = cleanAiText('Read https://example.com/?utm_source=ai&id=7\u200B', {
  stripUrls: true,
});
// cleaned.text => 'Read https://example.com/?id=7'

const safe = redactSecrets('Authorization: Bearer eyJ...');
// safe.text => 'Authorization: Bearer [REDACTED:BEARER_TOKEN]'
```

## Run Tests

```bash
node --test packages/ai-text-cleaner/test/cleaner.test.mjs
```

## License

MIT
