import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

import {
  cleanAiText,
  cleanUrl,
  detectAnomalies,
  redactSecrets,
  stripMarkdown,
  stripUrlTrackingParams,
} from '../src/index.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLI_PATH = resolve(__dirname, '../bin/cli.mjs');

describe('detectAnomalies()', () => {
  it('detects invisible watermarks with exact offsets and codepoints', () => {
    const sample = '\uFEFFHello\u200Bworld\u200C!\u200D\u2060test\u00AD';
    const res = detectAnomalies(sample);

    assert.equal(res.hasWatermarks, true);
    assert.equal(res.hasBidiOverrides, false);
    assert.equal(res.counts.invisible, 6);
    assert.deepEqual(
      res.anomalies.map((a) => [a.index, a.codePoint]),
      [
        [0, 'U+FEFF'],
        [6, 'U+200B'],
        [12, 'U+200C'],
        [14, 'U+200D'],
        [15, 'U+2060'],
        [20, 'U+00AD'],
      ],
    );
  });

  it('detects ChatGPT narrow no-break spaces (U+202F) and NBSP (U+00A0)', () => {
    const sample = '5\u202Fpm\u00A0sharp';
    const res = detectAnomalies(sample);

    assert.equal(res.hasWatermarks, true);
    assert.equal(res.counts.whitespace, 2);
    assert.equal(res.anomalies[0].codePoint, 'U+202F');
    assert.equal(res.anomalies[1].codePoint, 'U+00A0');
  });

  it('detects Trojan Source bidi overrides (U+202A..U+202E, U+2066..U+2069)', () => {
    const sample = 'if (isAdmin\u202E \u2066/* check */\u2069\u202C) {}';
    const res = detectAnomalies(sample);

    assert.equal(res.hasBidiOverrides, true);
    assert.equal(res.counts.bidi, 4);
    assert.deepEqual(
      res.anomalies.map((a) => a.codePoint),
      ['U+202E', 'U+2066', 'U+2069', 'U+202C'],
    );
  });

  it('detects smart dashes and curly quotes', () => {
    const sample = '\u201CHello\u2014world\u201D it\u2019s \u2018clean\u2019 \u2013 now';
    const res = detectAnomalies(sample);

    assert.equal(res.counts.dash, 2);
    assert.equal(res.counts.quote, 5);
    assert.equal(res.counts.total, 7);
  });
});

describe('cleanAiText()', () => {
  it('strips invisible watermarks, bidi controls, and normalizes whitespace/dashes/quotes', () => {
    const dirty = '\uFEFF\u201CClipHelper\u200B\u201D\u202F\u2014\u00A0fast\u202E!';
    const res = cleanAiText(dirty);

    assert.equal(res.text, '"ClipHelper" - fast!');
    assert.equal(res.changed, true);
    assert.equal(res.stats.removedInvisible, 2);
    assert.equal(res.stats.removedBidi, 1);
    assert.equal(res.stats.normalizedWhitespace, 2);
    assert.equal(res.stats.normalizedDashes, 1);
    assert.equal(res.stats.normalizedQuotes, 2);
  });

  it('respects opt-out flags for dashes and quotes', () => {
    const input = '\u201CHello\u201D \u2014 world\u200B';
    const res = cleanAiText(input, { normalizeDashes: false, normalizeQuotes: false });
    assert.equal(res.text, '\u201CHello\u201D \u2014 world');
    assert.equal(res.stats.removedInvisible, 1);
    assert.equal(res.stats.normalizedDashes, 0);
    assert.equal(res.stats.normalizedQuotes, 0);
  });

  it('cleans URL tracking parameters when stripUrls is true while preserving functional params', () => {
    const text =
      'Check https://jianqiezhushou.com/en?utm_source=x&utm_medium=social&fbclid=abc123&gclid=xyz&spm=a1.b2&mc_cid=99&mc_eid=88&igshid=42&si=shareid&yclid=1&msclkid=2&ref=hn&tab=pricing and https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=42s&si=trackme&feature=share.';
    const res = cleanAiText(text, { stripUrls: true });

    assert.equal(
      res.text,
      'Check https://jianqiezhushou.com/en?tab=pricing and https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=42s.',
    );
    assert.equal(res.stats.cleanedUrls, 2);
    assert.ok(res.stats.removedUrlParams.includes('utm_source'));
    assert.ok(res.stats.removedUrlParams.includes('fbclid'));
    assert.ok(res.stats.removedUrlParams.includes('spm'));
    assert.ok(res.stats.removedUrlParams.includes('si'));
    assert.ok(!res.stats.removedUrlParams.includes('t'));
    assert.ok(!res.stats.removedUrlParams.includes('v'));
  });

  it('strips host-specific X/Twitter tracking params (s, t) without breaking non-X URLs', () => {
    const xUrl = cleanUrl('https://x.com/cliphelper/status/123456?s=20&t=abcdef');
    assert.equal(xUrl.url, 'https://x.com/cliphelper/status/123456');
    assert.deepEqual(xUrl.removedParams.sort(), ['s', 't']);
  });

  it('strips Markdown formatting when stripMarkdown is enabled', () => {
    const md = '# Title\n\nThis is **bold** and *italic* with `code` and [ClipHelper](https://jianqiezhushou.com).\n\n- Item 1\n- Item 2';
    const res = cleanAiText(md, { stripMarkdown: true });
    assert.equal(
      res.text,
      'Title\n\nThis is bold and italic with code and ClipHelper.\n\nItem 1\nItem 2',
    );
    assert.equal(stripMarkdown('> Quoted\n```js\nconst a = 1;\n```'), 'Quoted\nconst a = 1;\n');
  });

  it('stripUrlTrackingParams removes params across multiple URLs in text', () => {
    const res = stripUrlTrackingParams('A: https://example.com/?utm_campaign=launch B: https://example.org/doc?id=7&ref_src=tw');
    assert.equal(res.text, 'A: https://example.com/ B: https://example.org/doc?id=7');
    assert.equal(res.cleanedUrls, 2);
  });
});

describe('redactSecrets()', () => {
  it('redacts OpenAI, Anthropic, AWS, Stripe, GitHub, Slack, JWT, DB URLs, and PEM private keys', () => {
    const fakeOpenAi = ['sk', 'proj', 'ABCDEF1234567890abcdef1234567890'].join('-');
    const fakeAnthropic = ['sk', 'ant', 'api03', 'ABCDEF1234567890abcdef1234567890'].join('-');
    const fakeAws = ['AKIA', 'IOSFODNN7EXAMPLE'].join('');
    const fakeStripe = ['sk', 'live', '51AbCdEfGhIjKlMnOpQrStUvWx'].join('_');
    const fakeGithub = ['ghp', '1234567890abcdefghijklmnopqrstuvwxyz'].join('_');
    const fakeGithubPat = ['github', 'pat', '11ABCDEF0123456789_abcdefghijklmnop'].join('_');
    const fakeSlack = ['xoxb', '123456789012', '123456789012', 'AbCdEfGhIjKlMnOpQrStUvWx'].join('-');
    const fakeJwt = [
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
      'eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkNsaXBIZWxwZXIifQ',
      'SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    ].join('.');
    const fakePem = [
      '-----BEGIN PRIVATE KEY-----',
      'MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCtestkeydata',
      '-----END PRIVATE KEY-----',
    ].join('\n');
    const fakeDb = 'postgres://admin:SuperSecretPass99@db.internal:5432/prod';

    const payload = [
      `OPENAI=${fakeOpenAi}`,
      `ANTHROPIC=${fakeAnthropic}`,
      `AWS=${fakeAws}`,
      `STRIPE=${fakeStripe}`,
      `GH=${fakeGithub}`,
      `GHPAT=${fakeGithubPat}`,
      `SLACK=${fakeSlack}`,
      `JWT=${fakeJwt}`,
      `DB=${fakeDb}`,
      fakePem,
    ].join('\n');

    const res = redactSecrets(payload);

    assert.equal(res.redacted, true);
    assert.ok(res.redactedCount >= 10);
    assert.ok(!res.text.includes(fakeOpenAi));
    assert.ok(!res.text.includes(fakeAnthropic));
    assert.ok(!res.text.includes(fakeAws));
    assert.ok(!res.text.includes(fakeStripe));
    assert.ok(!res.text.includes(fakeGithub));
    assert.ok(!res.text.includes(fakeGithubPat));
    assert.ok(!res.text.includes(fakeSlack));
    assert.ok(!res.text.includes(fakeJwt));
    assert.ok(!res.text.includes('SuperSecretPass99'));
    assert.ok(!res.text.includes('MIIEvQIBADAN'));
    assert.ok(res.text.includes('[REDACTED:OPENAI_API_KEY]'));
    assert.ok(res.text.includes('[REDACTED:ANTHROPIC_API_KEY]'));
    assert.ok(res.text.includes('[REDACTED:AWS_ACCESS_KEY_ID]'));
    assert.ok(res.text.includes('[REDACTED:STRIPE_KEY]'));
    assert.ok(res.text.includes('[REDACTED:GITHUB_TOKEN]'));
    assert.ok(res.text.includes('[REDACTED:SLACK_TOKEN]'));
    assert.ok(res.text.includes('[REDACTED:JWT]'));
    assert.ok(res.text.includes('[REDACTED:PEM_PRIVATE_KEY]'));
    assert.ok(res.text.includes('postgres://admin:[REDACTED:DATABASE_URL_CREDENTIALS]@db.internal:5432/prod'));
  });

  it('leaves normal prose and code untouched', () => {
    const clean = 'const version = "2.0.0"; // ClipHelper desktop clipboard manager';
    const res = redactSecrets(clean);
    assert.equal(res.redacted, false);
    assert.equal(res.redactedCount, 0);
    assert.equal(res.text, clean);
  });
});

describe('CLI bin/cli.mjs', () => {
  it('cleans stdin pipes with --clean --strip-urls', () => {
    const input = 'Hello\u200B\u202Fworld\u2014visit https://jianqiezhushou.com/?utm_source=ai&fbclid=99';
    const out = execFileSync(process.execPath, [CLI_PATH, '--clean', '--strip-urls'], {
      input,
      encoding: 'utf8',
    });
    assert.equal(out, 'Hello world-visit https://jianqiezhushou.com/');
  });

  it('outputs structured JSON report with --inspect', () => {
    const fakeKey = ['sk', 'proj', 'ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ'].join('-');
    const out = execFileSync(process.execPath, [CLI_PATH, '--inspect'], {
      input: `Hi\u200B ${fakeKey}`,
      encoding: 'utf8',
    });
    const parsed = JSON.parse(out);
    assert.equal(parsed.hasWatermarks, true);
    assert.equal(parsed.counts.invisible, 1);
    assert.equal(parsed.secrets.detected, true);
    assert.equal(parsed.secrets.findings[0].type, 'OPENAI_API_KEY');
  });

  it('redacts secrets in --redact mode', () => {
    const fakeAws = ['AKIA', '1234567890ABCDEF'].join('');
    const out = execFileSync(process.execPath, [CLI_PATH, '--redact'], {
      input: `export AWS_ACCESS_KEY_ID=${fakeAws}`,
      encoding: 'utf8',
    });
    assert.equal(out, 'export AWS_ACCESS_KEY_ID=[REDACTED:AWS_ACCESS_KEY_ID]');
  });
});
