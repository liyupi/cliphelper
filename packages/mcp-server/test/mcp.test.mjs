import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BIN_PATH = resolve(__dirname, '../bin/mcp-server.mjs');

/**
 * Helper: spawn the real MCP server over stdio and exchange JSON-RPC 2.0 messages.
 */
function startMcpClient(dbPath) {
  const child = spawn(process.execPath, ['--no-warnings=ExperimentalWarning', BIN_PATH], {
    env: {
      ...process.env,
      CLIPHELPER_DB_PATH: dbPath,
    },
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  let stdoutBuf = '';
  let stderrText = '';
  const pending = new Map();

  child.stderr.on('data', (chunk) => {
    stderrText += chunk.toString('utf8');
  });

  child.stdout.on('data', (chunk) => {
    stdoutBuf += chunk.toString('utf8');
    let idx;
    while ((idx = stdoutBuf.indexOf('\n')) !== -1) {
      const line = stdoutBuf.slice(0, idx).trim();
      stdoutBuf = stdoutBuf.slice(idx + 1);
      if (!line) continue;
      const msg = JSON.parse(line);
      if (msg.id !== undefined && pending.has(msg.id)) {
        const resolver = pending.get(msg.id);
        pending.delete(msg.id);
        resolver(msg);
      }
    }
  });

  let nextId = 1;

  function request(method, params = {}) {
    const id = nextId++;
    return new Promise((resolveReq, rejectReq) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        rejectReq(new Error(`Timeout waiting for response to ${method}. stderr=${stderrText}`));
      }, 5000);

      pending.set(id, (msg) => {
        clearTimeout(timer);
        resolveReq(msg);
      });

      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
    });
  }

  function notify(method, params = {}) {
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method, params })}\n`);
  }

  function close() {
    return new Promise((resolveClose) => {
      if (child.exitCode !== null) {
        resolveClose();
        return;
      }
      child.once('exit', () => resolveClose());
      child.stdin.end();
    });
  }

  return { request, notify, close, getStderr: () => stderrText };
}

function parseToolJson(response) {
  assert.ok(response.result, `Expected result, got: ${JSON.stringify(response)}`);
  assert.ok(Array.isArray(response.result.content));
  assert.equal(response.result.content[0].type, 'text');
  return JSON.parse(response.result.content[0].text);
}

describe('ClipHelper MCP Server (end-to-end stdio JSON-RPC 2.0)', () => {
  let workDir;
  let desktopDbPath;
  let v2DbPath;
  let v1DbPath;
  let jsonDbPath;

  const fakeOpenAiKey = ['sk', 'proj', 'TEST1234567890abcdef1234567890'].join('-');
  const fakeAwsKey = ['AKIA', 'IOSFODNN7EXAMPLE'].join('');
  const fakeGithubToken = ['ghp', '0123456789abcdefghijklmnopqrstuvwxyz'].join('_');
  const lockedSecretPhrase = 'LOCKED_VAULT_MASTER_RECOVERY_CODE_998877';

  before(() => {
    workDir = mkdtempSync(join(tmpdir(), 'cliphelper-mcp-test-'));

    // 0. Create exact ClipHelper 2.0 Tauri desktop SQLite DB fixture (clip_items + pinboards)
    desktopDbPath = join(workDir, 'cliphelper-desktop.db');
    const dbDesktop = new DatabaseSync(desktopDbPath);
    dbDesktop.exec(`
      CREATE TABLE pinboards (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        color TEXT NOT NULL DEFAULT '#6B66F6',
        icon TEXT NOT NULL DEFAULT 'bookmark',
        is_locked INTEGER NOT NULL DEFAULT 0,
        smart_rule_json TEXT,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at INTEGER NOT NULL
      );
      CREATE TABLE clip_items (
        id TEXT PRIMARY KEY,
        content_hash TEXT NOT NULL UNIQUE,
        kind TEXT NOT NULL DEFAULT 'text',
        title TEXT NOT NULL DEFAULT '',
        content TEXT NOT NULL DEFAULT '',
        ocr_text TEXT,
        source_app TEXT NOT NULL DEFAULT 'System',
        pinboard_id TEXT REFERENCES pinboards(id),
        pinned INTEGER NOT NULL DEFAULT 0,
        is_secret INTEGER NOT NULL DEFAULT 0,
        expires_at INTEGER,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);
    const nowSec = Math.floor(Date.now() / 1000);
    dbDesktop
      .prepare('INSERT INTO pinboards (id, name, color, is_locked, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run('pb-code', 'Code', '#6B66F6', 0, 1, nowSec);
    dbDesktop
      .prepare('INSERT INTO pinboards (id, name, color, is_locked, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run('pb-vault', 'Locked Vault', '#EF4444', 1, 2, nowSec);

    const insDesktop = dbDesktop.prepare(`
      INSERT INTO clip_items
        (id, content_hash, kind, title, content, ocr_text, source_app, pinboard_id, is_secret, expires_at, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insDesktop.run(
      'item-1',
      'hash-1',
      'code',
      'Rust SQLite WAL',
      `PRAGMA journal_mode = WAL; // ${fakeOpenAiKey}`,
      'screenshot ocr token match',
      'Cursor',
      'pb-code',
      0,
      null,
      nowSec - 10,
      nowSec - 5,
    );
    insDesktop.run(
      'item-locked',
      'hash-2',
      'text',
      'Vault PIN',
      'DESKTOP_LOCKED_PINBOARD_SECRET',
      null,
      '1Password',
      'pb-vault',
      0,
      null,
      nowSec - 4,
      nowSec - 4,
    );
    insDesktop.run(
      'item-secret',
      'hash-3',
      'text',
      'Flagged Secret',
      'DESKTOP_IS_SECRET_FLAG_HIDDEN',
      null,
      'Terminal',
      'pb-code',
      1,
      null,
      nowSec - 3,
      nowSec - 3,
    );
    insDesktop.run(
      'item-expired',
      'hash-4',
      'text',
      'Expired OTP',
      'DESKTOP_EXPIRED_ITEM_HIDDEN',
      null,
      'Messages',
      null,
      0,
      nowSec - 60,
      nowSec - 120,
      nowSec - 120,
    );
    dbDesktop.close();

    // 1. Create ClipHelper 2.0 generic SQLite DB fixture
    v2DbPath = join(workDir, 'cliphelper-v2.db');
    const db2 = new DatabaseSync(v2DbPath);
    db2.exec(`
      CREATE TABLE pinboards (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        color TEXT,
        is_locked INTEGER DEFAULT 0,
        is_deleted INTEGER DEFAULT 0,
        sort_order INTEGER DEFAULT 0
      );
      CREATE TABLE clips (
        id INTEGER PRIMARY KEY,
        title TEXT,
        content TEXT NOT NULL,
        content_type TEXT DEFAULT 'text',
        source_app TEXT,
        pinboard_id INTEGER,
        tags TEXT,
        is_locked INTEGER DEFAULT 0,
        is_sensitive INTEGER DEFAULT 0,
        is_deleted INTEGER DEFAULT 0,
        created_at TEXT NOT NULL
      );
    `);

    const insertPb = db2.prepare(
      'INSERT INTO pinboards (id, name, color, is_locked, is_deleted, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
    );
    insertPb.run(1, 'Dev Snippets', '#6366F1', 0, 0, 1);
    insertPb.run(2, 'Design Colors', '#EC4899', 0, 0, 2);
    insertPb.run(3, 'Secrets Vault', '#EF4444', 1, 0, 3); // LOCKED!
    insertPb.run(4, 'Archived Old', '#64748B', 0, 1, 4); // DELETED!

    const insertClip = db2.prepare(`
      INSERT INTO clips
        (id, title, content, content_type, source_app, pinboard_id, tags, is_locked, is_sensitive, is_deleted, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertClip.run(
      101,
      'Docker cleanup command',
      'docker system prune -af --volumes',
      'code',
      'iTerm2',
      1,
      'docker,devops',
      0,
      0,
      0,
      '2026-12-20T08:00:00Z',
    );
    insertClip.run(
      102,
      'Deploy env snippet',
      `OPENAI_API_KEY=${fakeOpenAiKey}\nAWS_ACCESS_KEY_ID=${fakeAwsKey}\nGITHUB_TOKEN=${fakeGithubToken}`,
      'text',
      'VS Code',
      1,
      'env,deploy',
      0,
      0,
      0,
      '2026-12-20T08:05:00Z',
    );
    insertClip.run(
      103,
      'Primary Brand Color',
      'oklch(0.62 0.21 264) / #6366F1',
      'color',
      'Figma',
      2,
      'brand,palette',
      0,
      0,
      0,
      '2026-12-20T08:02:00Z',
    );
    insertClip.run(
      104,
      'Vault recovery code',
      `Master key: ${lockedSecretPhrase}`,
      'text',
      '1Password',
      3, // Inside LOCKED pinboard!
      'vault',
      0,
      0,
      0,
      '2026-12-20T08:06:00Z',
    );
    insertClip.run(
      105,
      'Sensitive password clip',
      'sensitive-clip-never-return-12345',
      'text',
      'Keychain',
      null,
      'password',
      0,
      1, // is_sensitive = 1
      0,
      '2026-12-20T08:07:00Z',
    );
    insertClip.run(
      106,
      'Deleted note',
      'deleted-clip-never-return',
      'text',
      'Notes',
      1,
      'old',
      0,
      0,
      1, // is_deleted = 1
      '2026-12-20T08:08:00Z',
    );
    db2.close();

    // 2. Create legacy ClipHelper v1 SQLite DB fixture
    v1DbPath = join(workDir, 'cliphelper-v1.sqlite');
    const db1 = new DatabaseSync(v1DbPath);
    db1.exec(`
      CREATE TABLE post_group (
        id INTEGER PRIMARY KEY,
        groupName TEXT NOT NULL,
        status INTEGER DEFAULT 1,
        isDelete INTEGER DEFAULT 0,
        sorted INTEGER DEFAULT 0
      );
      CREATE TABLE post (
        id INTEGER PRIMARY KEY,
        title TEXT,
        content TEXT NOT NULL,
        contentType INTEGER NOT NULL,
        sourceApp TEXT,
        tags TEXT,
        groupId INTEGER,
        groupName TEXT,
        isDelete INTEGER DEFAULT 0,
        createTime TEXT,
        editTime TEXT
      );
    `);
    db1.prepare('INSERT INTO post_group (id, groupName, status, isDelete, sorted) VALUES (?, ?, ?, ?, ?)').run(
      1,
      'SQL Queries',
      1,
      0,
      1,
    );
    db1.prepare('INSERT INTO post_group (id, groupName, status, isDelete, sorted) VALUES (?, ?, ?, ?, ?)').run(
      2,
      'Private Locked',
      2,
      0,
      2,
    );
    db1
      .prepare(
        'INSERT INTO post (id, title, content, contentType, sourceApp, tags, groupId, groupName, isDelete, createTime, editTime) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      )
      .run(
        1,
        'Active users SQL',
        `SELECT * FROM users; -- token ${fakeGithubToken}`,
        8,
        'DataGrip',
        'sql',
        1,
        'SQL Queries',
        0,
        '2026-12-19T10:00:00Z',
        '2026-12-19T10:00:00Z',
      );
    db1
      .prepare(
        'INSERT INTO post (id, title, content, contentType, sourceApp, tags, groupId, groupName, isDelete, createTime, editTime) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      )
      .run(
        2,
        'Hidden v1 locked item',
        'NEVER_EXPOSE_V1_LOCKED',
        1,
        'Notes',
        'secret',
        2,
        'Private Locked',
        0,
        '2026-12-19T11:00:00Z',
        '2026-12-19T11:00:00Z',
      );
    db1.close();

    // 3. Create JSON fallback store fixture
    jsonDbPath = join(workDir, 'cliphelper-store.json');
    writeFileSync(
      jsonDbPath,
      JSON.stringify(
        {
          pinboards: [
            { id: 'pb-1', name: 'Prompts', color: '#10B981', is_locked: false },
            { id: 'pb-locked', name: 'Locked Keys', color: '#EF4444', is_locked: true },
          ],
          clips: [
            {
              id: 'c-1',
              title: 'Refactor prompt',
              content: `Review PR using key ${fakeOpenAiKey}`,
              content_type: 'text',
              source_app: 'Cursor',
              pinboard_id: 'pb-1',
              tags: ['ai'],
              created_at: '2026-12-20T09:00:00Z',
            },
            {
              id: 'c-2',
              title: 'Locked bank PIN',
              content: 'JSON_LOCKED_SECRET_VALUE',
              content_type: 'text',
              pinboard_id: 'pb-locked',
              created_at: '2026-12-20T09:01:00Z',
            },
          ],
        },
        null,
        2,
      ),
      'utf8',
    );
  });

  after(() => {
    if (workDir) rmSync(workDir, { recursive: true, force: true });
  });

  it('reads ClipHelper 2.0 native Tauri clip_items schema, searches ocr_text, and excludes locked/secret/expired clips', async () => {
    const client = startMcpClient(desktopDbPath);
    try {
      await client.request('initialize', { protocolVersion: '2025-03-26' });

      const pbRes = parseToolJson(await client.request('tools/call', { name: 'list_pinboards', arguments: {} }));
      assert.equal(pbRes.count, 1);
      assert.equal(pbRes.pinboards[0].name, 'Code');
      assert.equal(pbRes.pinboards[0].itemCount, 1);

      const recentRes = parseToolJson(await client.request('tools/call', { name: 'get_recent_clips', arguments: {} }));
      assert.equal(recentRes.count, 1);
      assert.equal(recentRes.clips[0].id, 'item-1');
      assert.equal(recentRes.clips[0].contentType, 'code');
      assert.equal(recentRes.clips[0].redacted, true);
      assert.ok(!recentRes.clips[0].content.includes(fakeOpenAiKey));

      // Search matches ocr_text too
      const ocrSearch = parseToolJson(
        await client.request('tools/call', {
          name: 'search_clipboard',
          arguments: { query: 'screenshot ocr' },
        }),
      );
      assert.equal(ocrSearch.count, 1);
      assert.equal(ocrSearch.clips[0].id, 'item-1');

      // Locked pinboard, is_secret=1, and expired clips must never leak
      for (const secretNeedle of [
        'DESKTOP_LOCKED_PINBOARD_SECRET',
        'DESKTOP_IS_SECRET_FLAG_HIDDEN',
        'DESKTOP_EXPIRED_ITEM_HIDDEN',
      ]) {
        const leakCheck = parseToolJson(
          await client.request('tools/call', {
            name: 'search_clipboard',
            arguments: { query: secretNeedle },
          }),
        );
        assert.equal(leakCheck.count, 0, `Expected 0 results for ${secretNeedle}`);
      }
    } finally {
      await client.close();
    }
  });

  it('completes full MCP lifecycle, redacts secrets, and isolates locked pinboards on v2 SQLite DB', async () => {
    const client = startMcpClient(v2DbPath);
    try {
      // 1. initialize
      const initRes = await client.request('initialize', {
        protocolVersion: '2025-03-26',
        capabilities: {},
        clientInfo: { name: 'mcp-test-client', version: '1.0.0' },
      });
      assert.equal(initRes.jsonrpc, '2.0');
      assert.equal(initRes.result.protocolVersion, '2025-03-26');
      assert.equal(initRes.result.serverInfo.name, '@cliphelper/mcp-server');

      // 2. notifications/initialized + ping
      client.notify('notifications/initialized');
      const pingRes = await client.request('ping');
      assert.deepEqual(pingRes.result, {});

      // 3. tools/list
      const listRes = await client.request('tools/list');
      const toolNames = listRes.result.tools.map((t) => t.name);
      assert.deepEqual(toolNames, [
        'search_clipboard',
        'get_recent_clips',
        'list_pinboards',
        'clean_ai_text',
        'redact_secrets',
      ]);

      // 4. list_pinboards (must exclude locked "Secrets Vault" & deleted "Archived Old")
      const pbRes = parseToolJson(await client.request('tools/call', { name: 'list_pinboards', arguments: {} }));
      assert.equal(pbRes.backend, 'sqlite');
      assert.equal(pbRes.count, 2);
      assert.deepEqual(
        pbRes.pinboards.map((p) => [p.name, p.itemCount]),
        [
          ['Dev Snippets', 2],
          ['Design Colors', 1],
        ],
      );

      // 5. get_recent_clips (must skip locked/sensitive/deleted clips AND redact secrets in clip #102)
      const recentRes = parseToolJson(
        await client.request('tools/call', { name: 'get_recent_clips', arguments: { limit: 10 } }),
      );
      assert.equal(recentRes.count, 3);
      assert.deepEqual(
        recentRes.clips.map((c) => c.id),
        [102, 103, 101],
      );

      const envClip = recentRes.clips[0];
      assert.equal(envClip.redacted, true);
      assert.ok(!envClip.content.includes(fakeOpenAiKey));
      assert.ok(!envClip.content.includes(fakeAwsKey));
      assert.ok(!envClip.content.includes(fakeGithubToken));
      assert.ok(envClip.content.includes('[REDACTED:OPENAI_API_KEY]'));
      assert.ok(envClip.content.includes('[REDACTED:AWS_ACCESS_KEY_ID]'));
      assert.ok(envClip.content.includes('[REDACTED:GITHUB_TOKEN]'));

      // 6. search_clipboard: searching for text inside a LOCKED pinboard must return 0 results!
      const lockedSearch = parseToolJson(
        await client.request('tools/call', {
          name: 'search_clipboard',
          arguments: { query: lockedSecretPhrase },
        }),
      );
      assert.equal(lockedSearch.count, 0);

      // 7. search_clipboard: filtered by content_type + pinboard
      const colorSearch = parseToolJson(
        await client.request('tools/call', {
          name: 'search_clipboard',
          arguments: { query: 'oklch', content_type: 'color', pinboard: 'Design Colors' },
        }),
      );
      assert.equal(colorSearch.count, 1);
      assert.equal(colorSearch.clips[0].id, 103);

      // 8. clean_ai_text tool
      const cleanRes = parseToolJson(
        await client.request('tools/call', {
          name: 'clean_ai_text',
          arguments: {
            text: 'AI\u200B\u202Ftext\u2014https://jianqiezhushou.com/?utm_source=cursor&ref=mcp',
            strip_urls: true,
          },
        }),
      );
      assert.equal(cleanRes.text, 'AI text-https://jianqiezhushou.com/');
      assert.equal(cleanRes.stats.removedInvisible, 1);
      assert.equal(cleanRes.stats.cleanedUrls, 1);

      // 9. redact_secrets tool
      const redactRes = parseToolJson(
        await client.request('tools/call', {
          name: 'redact_secrets',
          arguments: { text: `token=${fakeGithubToken}` },
        }),
      );
      assert.equal(redactRes.redacted, true);
      assert.equal(redactRes.text, 'token=[REDACTED:GITHUB_TOKEN]');

      // 10. Unknown method returns JSON-RPC -32601
      const errRes = await client.request('unknown/method');
      assert.equal(errRes.error.code, -32601);
    } finally {
      await client.close();
    }
  });

  it('auto-detects legacy ClipHelper v1 SQLite schema and skips locked groups', async () => {
    const client = startMcpClient(v1DbPath);
    try {
      await client.request('initialize', { protocolVersion: '2024-11-05' });
      const pbRes = parseToolJson(await client.request('tools/call', { name: 'list_pinboards', arguments: {} }));
      assert.equal(pbRes.count, 1);
      assert.equal(pbRes.pinboards[0].name, 'SQL Queries');

      const clipsRes = parseToolJson(await client.request('tools/call', { name: 'get_recent_clips', arguments: {} }));
      assert.equal(clipsRes.count, 1);
      assert.equal(clipsRes.clips[0].contentType, 'code');
      assert.equal(clipsRes.clips[0].redacted, true);
      assert.ok(!clipsRes.clips[0].content.includes(fakeGithubToken));
      assert.ok(!JSON.stringify(clipsRes).includes('NEVER_EXPOSE_V1_LOCKED'));
    } finally {
      await client.close();
    }
  });

  it('supports JSON fallback store with secret redaction & locked pinboard isolation', async () => {
    const client = startMcpClient(jsonDbPath);
    try {
      await client.request('initialize', { protocolVersion: '2024-11-05' });
      const pbRes = parseToolJson(await client.request('tools/call', { name: 'list_pinboards', arguments: {} }));
      assert.equal(pbRes.backend, 'json');
      assert.equal(pbRes.count, 1);
      assert.equal(pbRes.pinboards[0].name, 'Prompts');

      const clipsRes = parseToolJson(
        await client.request('tools/call', { name: 'search_clipboard', arguments: { query: 'Review' } }),
      );
      assert.equal(clipsRes.count, 1);
      assert.equal(clipsRes.clips[0].redacted, true);
      assert.ok(!clipsRes.clips[0].content.includes(fakeOpenAiKey));

      const lockedRes = parseToolJson(
        await client.request('tools/call', { name: 'search_clipboard', arguments: { query: 'JSON_LOCKED' } }),
      );
      assert.equal(lockedRes.count, 0);
    } finally {
      await client.close();
    }
  });

  it('denies clipboard tools when mcpEnabled is false and excludes enc:v1: vault ciphertext', async () => {
    const secDir = mkdtempSync(join(tmpdir(), 'cliphelper-mcp-sec-'));
    try {
      const disabledPath = join(secDir, 'disabled-mcp.json');
      writeFileSync(
        disabledPath,
        JSON.stringify({
          mcpEnabled: false,
          pinboards: [{ id: 'pb-1', name: 'General', isLocked: false }],
          clips: [{ id: 'c-1', content: 'Should never be read when MCP is disabled', pinboardId: 'pb-1' }],
        }),
      );
      const client = startMcpClient(disabledPath);
      try {
        await client.request('initialize', { protocolVersion: '2024-11-05' });
        const res = await client.request('tools/call', { name: 'get_recent_clips', arguments: {} });
        assert.equal(res.result.isError, true);
        assert.ok(res.result.content[0].text.includes('disabled'));
      } finally {
        await client.close();
      }

      const encPath = join(secDir, 'enc-vault.json');
      writeFileSync(
        encPath,
        JSON.stringify({
          mcpEnabled: true,
          pinboards: [{ id: 'pb-1', name: 'General', isLocked: false }],
          clips: [
            { id: 'c-ok', content: 'Visible plain clip', pinboardId: 'pb-1' },
            { id: 'c-enc', title: 'enc:v1:aaaa', content: 'enc:v1:bbbbcccc', pinboardId: 'pb-1' },
          ],
        }),
      );
      const encClient = startMcpClient(encPath);
      try {
        await encClient.request('initialize', { protocolVersion: '2024-11-05' });
        const clipsRes = parseToolJson(await encClient.request('tools/call', { name: 'get_recent_clips', arguments: {} }));
        assert.equal(clipsRes.count, 1);
        assert.equal(clipsRes.clips[0].id, 'c-ok');
      } finally {
        await encClient.close();
      }
    } finally {
      rmSync(secDir, { recursive: true, force: true });
    }
  });
});
