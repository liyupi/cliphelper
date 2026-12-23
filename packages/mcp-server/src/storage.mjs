import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { extname, join } from 'node:path';
import { redactSecrets } from './cleaner.mjs';

const LEGACY_CONTENT_TYPES = Object.freeze({
  0: 'text',
  1: 'text',
  2: 'image',
  3: 'file',
  4: 'html',
  5: 'rtf',
  6: 'color',
  7: 'link',
  8: 'code',
});

/**
 * Resolve default ClipHelper database candidates for the current OS.
 * Checks ClipHelper 2.0 native app data first, then falls back to legacy v1 (~/.clipboard/db.sqlite).
 *
 * @param {string} [overridePath]
 * @returns {string[]}
 */
export function getCandidateDbPaths(overridePath) {
  const explicit = overridePath || process.env.CLIPHELPER_DB_PATH;
  if (explicit) {
    return [explicit];
  }

  const candidates = [];

  if (process.env.CLIPHELPER_DATA_DIR) {
    candidates.push(join(process.env.CLIPHELPER_DATA_DIR, 'cliphelper.db'));
  }

  const home = homedir();

  if (process.platform === 'darwin') {
    candidates.push(
      join(home, 'Library', 'Application Support', 'com.cliphelper.desktop', 'cliphelper.db'),
      join(home, 'Library', 'Application Support', 'com.jianqiezhushou.cliphelper', 'cliphelper.db'),
      join(home, 'Library', 'Application Support', 'ClipHelper', 'cliphelper.db'),
    );
  } else if (process.platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || join(home, 'AppData', 'Local');
    const appData = process.env.APPDATA || join(home, 'AppData', 'Roaming');
    candidates.push(
      join(localAppData, 'com.cliphelper.desktop', 'cliphelper.db'),
      join(appData, 'com.cliphelper.desktop', 'cliphelper.db'),
      join(appData, 'com.jianqiezhushou.cliphelper', 'cliphelper.db'),
      join(appData, 'ClipHelper', 'cliphelper.db'),
    );
  } else {
    const xdgData = process.env.XDG_DATA_HOME || join(home, '.local', 'share');
    candidates.push(
      join(xdgData, 'com.cliphelper.desktop', 'cliphelper.db'),
      join(xdgData, 'com.jianqiezhushou.cliphelper', 'cliphelper.db'),
      join(xdgData, 'ClipHelper', 'cliphelper.db'),
    );
  }

  // Fallback paths: ~/.cliphelper/cliphelper.db and legacy v1 ~/.clipboard/db.sqlite
  candidates.push(join(home, '.cliphelper', 'cliphelper.db'));
  candidates.push(join(home, '.clipboard', 'db.sqlite'));
  return candidates;
}

/**
 * Pick the first existing database path from candidates.
 *
 * @param {string} [overridePath]
 * @returns {{ path: string | null, checked: string[] }}
 */
export function resolveDbPath(overridePath) {
  const checked = getCandidateDbPaths(overridePath);
  for (const candidate of checked) {
    if (candidate && existsSync(candidate)) {
      return { path: candidate, checked };
    }
  }
  return { path: null, checked };
}

function normalizeTags(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map(String).filter(Boolean);
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
      } catch {
        // Fall through to comma-split.
      }
    }
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * Sanitize and redact a clip record before exposing it to any MCP client / LLM.
 */
function sanitizeClip(clip) {
  const contentRedaction = redactSecrets(String(clip.content ?? ''));
  const titleRedaction = clip.title ? redactSecrets(String(clip.title)) : null;

  const redactedTypes = Array.from(
    new Set([
      ...contentRedaction.findings.map((f) => f.type),
      ...(titleRedaction ? titleRedaction.findings.map((f) => f.type) : []),
    ]),
  );

  return {
    id: clip.id,
    title: titleRedaction ? titleRedaction.text : null,
    content: contentRedaction.text,
    contentType: String(clip.contentType || 'text').toLowerCase(),
    sourceApp: clip.sourceApp || null,
    pinboard: clip.pinboardName || null,
    tags: normalizeTags(clip.tags),
    createdAt: clip.createdAt || null,
    redacted: redactedTypes.length > 0,
    redactedTypes,
  };
}

/**
 * JSON store fallback adapter (used for `.json` fixtures or environments without SQLite).
 */
class JsonClipboardStore {
  constructor(filePath) {
    this.filePath = filePath;
    this.backend = 'json';
  }

  _load() {
    const raw = readFileSync(this.filePath, 'utf8');
    const data = JSON.parse(raw);
    return {
      pinboards: Array.isArray(data.pinboards) ? data.pinboards : [],
      clips: Array.isArray(data.clips) ? data.clips : [],
    };
  }

  _activePinboardMap(pinboards) {
    const map = new Map();
    for (const pb of pinboards) {
      map.set(String(pb.id), pb);
    }
    return map;
  }

  isMcpEnabled() {
    const raw = readFileSync(this.filePath, 'utf8');
    const data = JSON.parse(raw);
    return data.mcpEnabled !== false;
  }

  _isClipAccessible(clip, pbMap) {
    if (clip.is_deleted || clip.isDeleted || clip.is_locked || clip.isLocked || clip.is_sensitive || clip.isSensitive) {
      return false;
    }
    if (typeof clip.content === 'string' && clip.content.startsWith('enc:v1:')) {
      return false;
    }
    if (typeof clip.title === 'string' && clip.title.startsWith('enc:v1:')) {
      return false;
    }
    const pbId = clip.pinboard_id ?? clip.pinboardId;
    if (pbId !== null && pbId !== undefined) {
      const pb = pbMap.get(String(pbId));
      if (pb && (pb.is_locked || pb.isLocked || pb.is_deleted || pb.isDeleted)) {
        return false;
      }
    }
    return true;
  }

  listPinboards({ includeCounts = true } = {}) {
    const { pinboards, clips } = this._load();
    const pbMap = this._activePinboardMap(pinboards);
    const counts = new Map();

    if (includeCounts) {
      for (const clip of clips) {
        if (!this._isClipAccessible(clip, pbMap)) continue;
        const pbId = clip.pinboard_id ?? clip.pinboardId;
        if (pbId !== null && pbId !== undefined) {
          const key = String(pbId);
          counts.set(key, (counts.get(key) || 0) + 1);
        }
      }
    }

    return pinboards
      .filter((pb) => !pb.is_locked && !pb.isLocked && !pb.is_deleted && !pb.isDeleted)
      .map((pb) => ({
        id: pb.id,
        name: pb.name,
        color: pb.color || null,
        itemCount: includeCounts ? counts.get(String(pb.id)) || 0 : undefined,
      }));
  }

  getRecentClips({ limit = 10, contentType = null, pinboard = null } = {}) {
    const { pinboards, clips } = this._load();
    const pbMap = this._activePinboardMap(pinboards);
    const normalizedType = contentType ? contentType.toLowerCase() : null;
    const normalizedPb = pinboard ? pinboard.toLowerCase() : null;

    const filtered = clips
      .filter((clip) => this._isClipAccessible(clip, pbMap))
      .map((clip) => {
        const pbId = clip.pinboard_id ?? clip.pinboardId;
        const pb = pbId !== null && pbId !== undefined ? pbMap.get(String(pbId)) : null;
        return {
          id: clip.id,
          title: clip.title ?? null,
          content: clip.content ?? '',
          contentType: String(clip.content_type ?? clip.contentType ?? 'text').toLowerCase(),
          sourceApp: clip.source_app ?? clip.sourceApp ?? null,
          pinboardName: pb?.name ?? clip.pinboard ?? null,
          tags: clip.tags ?? [],
          createdAt: clip.created_at ?? clip.createdAt ?? null,
        };
      })
      .filter((clip) => (!normalizedType || clip.contentType === normalizedType))
      .filter((clip) => (!normalizedPb || (clip.pinboardName && clip.pinboardName.toLowerCase() === normalizedPb)))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
      .slice(0, limit);

    return filtered.map(sanitizeClip);
  }

  searchClipboard({ query, contentType = null, pinboard = null, limit = 15 } = {}) {
    const needle = String(query || '').trim().toLowerCase();
    const all = this.getRecentClips({ limit: 500, contentType, pinboard });
    if (!needle) return all.slice(0, limit);

    return all
      .filter((clip) => {
        const haystack = [
          clip.title || '',
          clip.content || '',
          clip.sourceApp || '',
          clip.pinboard || '',
          clip.tags.join(' '),
        ]
          .join('\n')
          .toLowerCase();
        return haystack.includes(needle);
      })
      .slice(0, limit);
  }
}

/**
 * SQLite store powered by Node 22 built-in `node:sqlite` (zero native compilation!).
 * Opens databases strictly in read-only mode (`readOnly: true`).
 * Automatically supports both ClipHelper 2.0 (`clips`/`pinboards`) and legacy v1 (`post`/`post_group`).
 */
class SqliteClipboardStore {
  constructor(dbPath, DatabaseSync) {
    this.dbPath = dbPath;
    this.DatabaseSync = DatabaseSync;
    this.backend = 'sqlite';
  }

  _withDb(fn) {
    const db = new this.DatabaseSync(this.dbPath, { readOnly: true });
    try {
      const tables = new Set(
        db
          .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
          .all()
          .map((row) => row.name),
      );
      const schemaVersion = tables.has('clip_items')
        ? 'v2_desktop'
        : tables.has('clips')
          ? 'v2'
          : tables.has('post')
            ? 'v1'
            : 'unknown';
      return fn(db, schemaVersion, tables);
    } finally {
      db.close();
    }
  }

  _getTableColumns(db, tableName) {
    return new Set(
      db
        .prepare(`PRAGMA table_info(${tableName})`)
        .all()
        .map((row) => row.name),
    );
  }

  isMcpEnabled() {
    return this._withDb((db, _schema, tables) => {
      if (!tables.has('app_settings')) return true;
      try {
        const row = db
          .prepare("SELECT value FROM app_settings WHERE key = 'settings_json'")
          .get();
        if (!row || typeof row.value !== 'string') return true;
        const parsed = JSON.parse(row.value);
        return parsed?.mcpEnabled !== false;
      } catch {
        return true;
      }
    });
  }

  listPinboards({ includeCounts = true } = {}) {
    return this._withDb((db, schema, tables) => {
      if ((schema === 'v2_desktop' || schema === 'v2') && tables.has('pinboards')) {
        const clipTable = schema === 'v2_desktop' ? 'clip_items' : 'clips';
        const pbCols = this._getTableColumns(db, 'pinboards');
        const clipCols = tables.has(clipTable) ? this._getTableColumns(db, clipTable) : new Set();

        const pbWhere = [];
        if (pbCols.has('is_locked')) pbWhere.push('COALESCE(p.is_locked, 0) = 0');
        if (pbCols.has('is_deleted')) pbWhere.push('COALESCE(p.is_deleted, 0) = 0');

        const clipConds = ['c.pinboard_id = p.id'];
        if (clipCols.has('is_deleted')) clipConds.push('COALESCE(c.is_deleted, 0) = 0');
        if (clipCols.has('is_locked')) clipConds.push('COALESCE(c.is_locked, 0) = 0');
        if (clipCols.has('is_sensitive')) clipConds.push('COALESCE(c.is_sensitive, 0) = 0');
        if (clipCols.has('is_secret')) clipConds.push('COALESCE(c.is_secret, 0) = 0');
        if (clipCols.has('expires_at')) {
          clipConds.push(`(c.expires_at IS NULL OR c.expires_at > ${Math.floor(Date.now() / 1000)})`);
        }

        const colorCol = pbCols.has('color') ? 'p.color' : 'NULL AS color';
        const orderCol = pbCols.has('sort_order') ? 'COALESCE(p.sort_order, 999999) ASC, p.id ASC' : 'p.id ASC';

        const sql = `
          SELECT p.id, p.name, ${colorCol}
          ${includeCounts ? `, COUNT(c.id) AS item_count` : ''}
          FROM pinboards p
          ${includeCounts ? `LEFT JOIN ${clipTable} c ON ${clipConds.join(' AND ')}` : ''}
          ${pbWhere.length ? `WHERE ${pbWhere.join(' AND ')}` : ''}
          ${includeCounts ? 'GROUP BY p.id' : ''}
          ORDER BY ${orderCol}
        `;

        return db
          .prepare(sql)
          .all()
          .map((row) => ({
            id: row.id,
            name: row.name,
            color: row.color ?? null,
            ...(includeCounts ? { itemCount: Number(row.item_count || 0) } : {}),
          }));
      }

      if (schema === 'v1' && tables.has('post_group')) {
        const sql = `
          SELECT g.id, g.groupName AS name
          ${includeCounts ? ', COUNT(p.id) AS item_count' : ''}
          FROM post_group g
          ${includeCounts ? 'LEFT JOIN post p ON p.groupId = g.id AND COALESCE(p.isDelete, 0) = 0' : ''}
          WHERE COALESCE(g.isDelete, 0) = 0 AND COALESCE(g.status, 1) != 2
          ${includeCounts ? 'GROUP BY g.id' : ''}
          ORDER BY COALESCE(g.sorted, 99999) ASC, g.id ASC
        `;
        return db
          .prepare(sql)
          .all()
          .map((row) => ({
            id: row.id,
            name: row.name,
            color: null,
            ...(includeCounts ? { itemCount: Number(row.item_count || 0) } : {}),
          }));
      }

      return [];
    });
  }

  _queryV2Clips(db, tables, clipTable, { query = null, contentType = null, pinboard = null, limit = 10 }) {
    const clipCols = this._getTableColumns(db, clipTable);
    const hasPinboards = tables.has('pinboards');
    const pbCols = hasPinboards ? this._getTableColumns(db, 'pinboards') : new Set();
    const typeCol = clipCols.has('kind') ? 'kind' : clipCols.has('content_type') ? 'content_type' : null;

    const where = [];
    const params = [];

    if (clipCols.has('is_deleted')) where.push('COALESCE(c.is_deleted, 0) = 0');
    if (clipCols.has('is_locked')) where.push('COALESCE(c.is_locked, 0) = 0');
    if (clipCols.has('is_sensitive')) where.push('COALESCE(c.is_sensitive, 0) = 0');
    if (clipCols.has('is_secret')) where.push('COALESCE(c.is_secret, 0) = 0');
    where.push("COALESCE(c.content, '') NOT LIKE 'enc:v1:%'");
    if (clipCols.has('title')) where.push("COALESCE(c.title, '') NOT LIKE 'enc:v1:%'");
    if (clipCols.has('expires_at')) {
      where.push('(c.expires_at IS NULL OR c.expires_at > ?)');
      params.push(Math.floor(Date.now() / 1000));
    }

    if (hasPinboards && clipCols.has('pinboard_id')) {
      if (pbCols.has('is_locked')) where.push('(p.id IS NULL OR COALESCE(p.is_locked, 0) = 0)');
      if (pbCols.has('is_deleted')) where.push('(p.id IS NULL OR COALESCE(p.is_deleted, 0) = 0)');
    }

    if (contentType && typeCol) {
      where.push(`LOWER(c.${typeCol}) = LOWER(?)`);
      params.push(contentType);
    }

    if (pinboard && hasPinboards && clipCols.has('pinboard_id')) {
      where.push('LOWER(p.name) = LOWER(?)');
      params.push(pinboard);
    }

    if (query) {
      const like = `%${query}%`;
      const searchFields = ['c.content LIKE ?'];
      params.push(like);
      if (clipCols.has('title')) {
        searchFields.push('c.title LIKE ?');
        params.push(like);
      }
      if (clipCols.has('ocr_text')) {
        searchFields.push('COALESCE(c.ocr_text, \'\') LIKE ?');
        params.push(like);
      }
      if (clipCols.has('tags')) {
        searchFields.push('c.tags LIKE ?');
        params.push(like);
      }
      if (clipCols.has('source_app')) {
        searchFields.push('c.source_app LIKE ?');
        params.push(like);
      }
      where.push(`(${searchFields.join(' OR ')})`);
    }

    const selectCols = [
      'c.id',
      clipCols.has('title') ? 'c.title' : 'NULL AS title',
      'c.content',
      typeCol ? `c.${typeCol} AS contentType` : "'text' AS contentType",
      clipCols.has('source_app') ? 'c.source_app AS sourceApp' : 'NULL AS sourceApp',
      clipCols.has('tags') ? 'c.tags' : 'NULL AS tags',
      clipCols.has('updated_at')
        ? 'c.updated_at AS createdAt'
        : clipCols.has('created_at')
          ? 'c.created_at AS createdAt'
          : 'NULL AS createdAt',
      hasPinboards && clipCols.has('pinboard_id') ? 'p.name AS pinboardName' : 'NULL AS pinboardName',
    ];

    const joinSql =
      hasPinboards && clipCols.has('pinboard_id') ? 'LEFT JOIN pinboards p ON c.pinboard_id = p.id' : '';
    const orderSql = clipCols.has('updated_at')
      ? 'c.updated_at DESC, c.id DESC'
      : clipCols.has('created_at')
        ? 'c.created_at DESC, c.id DESC'
        : 'c.id DESC';

    const sql = `
      SELECT ${selectCols.join(', ')}
      FROM ${clipTable} c
      ${joinSql}
      ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
      ORDER BY ${orderSql}
      LIMIT ?
    `;

    params.push(limit);
    return db.prepare(sql).all(...params).map(sanitizeClip);
  }

  _queryV1Clips(db, tables, { query = null, contentType = null, pinboard = null, limit = 10 }) {
    const hasGroups = tables.has('post_group');
    const where = ['COALESCE(p.isDelete, 0) = 0'];
    const params = [];

    if (hasGroups) {
      where.push('(g.id IS NULL OR (COALESCE(g.isDelete, 0) = 0 AND COALESCE(g.status, 1) != 2))');
    }

    if (pinboard) {
      if (hasGroups) {
        where.push('LOWER(COALESCE(g.groupName, p.groupName, \'\')) = LOWER(?)');
      } else {
        where.push('LOWER(COALESCE(p.groupName, \'\')) = LOWER(?)');
      }
      params.push(pinboard);
    }

    if (query) {
      const like = `%${query}%`;
      where.push('(p.content LIKE ? OR p.title LIKE ? OR p.tags LIKE ? OR p.sourceApp LIKE ?)');
      params.push(like, like, like, like);
    }

    const sql = `
      SELECT
        p.id,
        p.title,
        p.content,
        p.contentType,
        p.sourceApp,
        p.tags,
        ${hasGroups ? 'COALESCE(g.groupName, p.groupName)' : 'p.groupName'} AS pinboardName,
        COALESCE(p.editTime, p.createTime) AS createdAt
      FROM post p
      ${hasGroups ? 'LEFT JOIN post_group g ON p.groupId = g.id' : ''}
      WHERE ${where.join(' AND ')}
      ORDER BY COALESCE(p.editTime, p.createTime) DESC, p.id DESC
      LIMIT ?
    `;

    const fetchLimit = contentType ? Math.max(limit * 5, 100) : limit;
    params.push(fetchLimit);

    let rows = db.prepare(sql).all(...params).map((row) => ({
      ...row,
      contentType: LEGACY_CONTENT_TYPES[row.contentType] || String(row.contentType || 'text'),
    }));

    if (contentType) {
      const want = contentType.toLowerCase();
      rows = rows.filter((r) => r.contentType.toLowerCase() === want).slice(0, limit);
    }

    return rows.map(sanitizeClip);
  }

  getRecentClips({ limit = 10, contentType = null, pinboard = null } = {}) {
    return this._withDb((db, schema, tables) => {
      if (schema === 'v2_desktop') {
        return this._queryV2Clips(db, tables, 'clip_items', { limit, contentType, pinboard });
      }
      if (schema === 'v2') {
        return this._queryV2Clips(db, tables, 'clips', { limit, contentType, pinboard });
      }
      if (schema === 'v1') {
        return this._queryV1Clips(db, tables, { limit, contentType, pinboard });
      }
      return [];
    });
  }

  searchClipboard({ query, contentType = null, pinboard = null, limit = 15 } = {}) {
    return this._withDb((db, schema, tables) => {
      if (schema === 'v2_desktop') {
        return this._queryV2Clips(db, tables, 'clip_items', { query, contentType, pinboard, limit });
      }
      if (schema === 'v2') {
        return this._queryV2Clips(db, tables, 'clips', { query, contentType, pinboard, limit });
      }
      if (schema === 'v1') {
        return this._queryV1Clips(db, tables, { query, contentType, pinboard, limit });
      }
      return [];
    });
  }
}

/**
 * Open a clipboard store (SQLite via Node 22 `node:sqlite` or JSON fallback).
 * Returns a null-safe adapter when no local database exists yet.
 *
 * @param {{ dbPath?: string }} [options]
 */
export async function createClipboardStore(options = {}) {
  const { path: resolvedPath, checked } = resolveDbPath(options.dbPath);

  if (!resolvedPath) {
    return {
      backend: 'empty',
      dbPath: null,
      checkedPaths: checked,
      isMcpEnabled: () => true,
      listPinboards: () => [],
      getRecentClips: () => [],
      searchClipboard: () => [],
    };
  }

  if (extname(resolvedPath).toLowerCase() === '.json') {
    const store = new JsonClipboardStore(resolvedPath);
    return {
      backend: store.backend,
      dbPath: resolvedPath,
      checkedPaths: checked,
      isMcpEnabled: () => store.isMcpEnabled(),
      listPinboards: (opts) => store.listPinboards(opts),
      getRecentClips: (opts) => store.getRecentClips(opts),
      searchClipboard: (opts) => store.searchClipboard(opts),
    };
  }

  let DatabaseSync;
  try {
    const sqlite = await import('node:sqlite');
    DatabaseSync = sqlite.DatabaseSync;
  } catch (err) {
    throw new Error(
      `node:sqlite is required to read SQLite databases (Node >= 22.5). Alternatively, pass a .json fixture via CLIPHELPER_DB_PATH. (${err.message})`,
    );
  }

  const store = new SqliteClipboardStore(resolvedPath, DatabaseSync);
  return {
    backend: store.backend,
    dbPath: resolvedPath,
    checkedPaths: checked,
    isMcpEnabled: () => store.isMcpEnabled(),
    listPinboards: (opts) => store.listPinboards(opts),
    getRecentClips: (opts) => store.getRecentClips(opts),
    searchClipboard: (opts) => store.searchClipboard(opts),
  };
}
