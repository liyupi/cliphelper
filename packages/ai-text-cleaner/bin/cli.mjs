#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { cleanAiText, detectAnomalies, redactSecrets } from '../src/index.mjs';

const VERSION = '0.1.0';

const HELP = `@cliphelper/ai-text-cleaner v${VERSION}
Strip invisible AI Unicode watermarks, bidi overrides, smart typography,
URL tracking parameters, and leaked secrets from stdin or files.

Usage:
  pbpaste | cliphelper-clean [options]
  cliphelper-clean --file input.txt --clean --strip-urls
  cliphelper-clean --text "Hello\\u200Bworld" --inspect

Options:
  --clean             Clean watermarks, bidi controls, spaces, dashes, quotes (default)
  --inspect           Output JSON report of Unicode anomalies & secret findings
  --redact            Redact leaked API keys, tokens, JWTs, and PEM private keys
  --strip-urls        Strip 45+ URL tracking params (utm_*, fbclid, gclid, spm, si, etc.)
  --strip-markdown    Convert Markdown syntax to clean plain text
  --keep-dashes       Do not convert em/en dashes to ASCII '-'
  --keep-quotes       Do not convert curly smart quotes to ASCII quotes
  --normalize-ellipsis Convert '…' (U+2026) to '...'
  --collapse-spaces   Collapse repeated horizontal spaces into one
  --trim-trailing     Trim trailing whitespace on every line
  --json              Emit full JSON result ({ text, changed, stats, redaction })
  --file <path>       Read input from a file instead of stdin
  --text <string>     Read input directly from a CLI argument
  -v, --version       Print version
  -h, --help          Show this help
`;

function parseArgs(argv) {
  const opts = {
    clean: false,
    inspect: false,
    redact: false,
    stripUrls: false,
    stripMarkdown: false,
    normalizeDashes: true,
    normalizeQuotes: true,
    normalizeEllipsis: false,
    collapseSpaces: false,
    trimTrailingWhitespace: false,
    json: false,
    file: null,
    text: null,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    switch (arg) {
      case '-h':
      case '--help':
        opts.help = true;
        break;
      case '-v':
      case '--version':
        opts.version = true;
        break;
      case '--clean':
        opts.clean = true;
        break;
      case '--inspect':
        opts.inspect = true;
        break;
      case '--redact':
        opts.redact = true;
        break;
      case '--strip-urls':
        opts.stripUrls = true;
        break;
      case '--strip-markdown':
        opts.stripMarkdown = true;
        break;
      case '--keep-dashes':
        opts.normalizeDashes = false;
        break;
      case '--keep-quotes':
        opts.normalizeQuotes = false;
        break;
      case '--normalize-ellipsis':
        opts.normalizeEllipsis = true;
        break;
      case '--collapse-spaces':
        opts.collapseSpaces = true;
        break;
      case '--trim-trailing':
        opts.trimTrailingWhitespace = true;
        break;
      case '--json':
        opts.json = true;
        break;
      case '--file':
        opts.file = argv[++i] ?? null;
        if (!opts.file) throw new Error('--file requires a file path');
        break;
      case '--text':
        opts.text = argv[++i] ?? '';
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }

  // Default to cleaning if neither --inspect nor --redact was explicitly chosen.
  if (!opts.inspect && !opts.redact) {
    opts.clean = true;
  }

  return opts;
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    process.stdout.write(HELP);
    return;
  }

  if (opts.version) {
    process.stdout.write(`${VERSION}\n`);
    return;
  }

  let input = '';
  if (opts.text !== null) {
    input = opts.text;
  } else if (opts.file !== null) {
    input = readFileSync(opts.file, 'utf8');
  } else if (!process.stdin.isTTY) {
    input = await readStdin();
  } else {
    process.stderr.write('No input received. Pipe via stdin or pass --file / --text.\n');
    process.exitCode = 1;
    return;
  }

  if (opts.inspect) {
    const anomalyReport = detectAnomalies(input);
    const secretReport = redactSecrets(input);
    const report = {
      length: input.length,
      anomalies: anomalyReport.anomalies,
      counts: anomalyReport.counts,
      hasWatermarks: anomalyReport.hasWatermarks,
      hasBidiOverrides: anomalyReport.hasBidiOverrides,
      secrets: {
        detected: secretReport.redacted,
        count: secretReport.redactedCount,
        findings: secretReport.findings,
      },
    };
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    return;
  }

  let output = input;
  let cleanRes = null;
  let redactRes = null;

  if (opts.clean || opts.stripUrls || opts.stripMarkdown) {
    cleanRes = cleanAiText(output, {
      normalizeDashes: opts.normalizeDashes,
      normalizeQuotes: opts.normalizeQuotes,
      normalizeEllipsis: opts.normalizeEllipsis,
      stripMarkdown: opts.stripMarkdown,
      stripUrls: opts.stripUrls,
      collapseSpaces: opts.collapseSpaces,
      trimTrailingWhitespace: opts.trimTrailingWhitespace,
    });
    output = cleanRes.text;
  }

  if (opts.redact) {
    redactRes = redactSecrets(output);
    output = redactRes.text;
  }

  if (opts.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          text: output,
          changed: output !== input,
          stats: cleanRes?.stats ?? null,
          redaction: redactRes
            ? {
                redacted: redactRes.redacted,
                redactedCount: redactRes.redactedCount,
                findings: redactRes.findings,
              }
            : null,
        },
        null,
        2,
      )}\n`,
    );
  } else {
    process.stdout.write(output);
  }
}

main().catch((err) => {
  process.stderr.write(`Error: ${err.message}\n`);
  process.exitCode = 1;
});
