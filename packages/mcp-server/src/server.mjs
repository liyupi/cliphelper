import { cleanAiText, redactSecrets } from './cleaner.mjs';
import { createClipboardStore } from './storage.mjs';
import { createStdioTransport } from './protocol.mjs';

export const SERVER_INFO = Object.freeze({
  name: '@cliphelper/mcp-server',
  version: '0.1.1',
});

export const SUPPORTED_PROTOCOL_VERSIONS = Object.freeze([
  '2025-06-18',
  '2025-03-26',
  '2024-11-05',
]);

export const TOOL_DEFINITIONS = Object.freeze([
  {
    name: 'search_clipboard',
    description:
      'Search ClipHelper local clipboard history by keyword, content type, or Pinboard name. Locked/sensitive Pinboards are always skipped and API keys/tokens/PEM keys are automatically redacted.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Keyword or phrase to search across clip content, title, tags, and source app.',
        },
        content_type: {
          type: 'string',
          description: 'Optional content type filter (e.g. "text", "code", "link", "color", "json", "image", "file").',
        },
        pinboard: {
          type: 'string',
          description: 'Optional Pinboard name filter (case-insensitive). Locked Pinboards are never accessible.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          default: 15,
          description: 'Maximum number of matching clips to return (1-50, default 15).',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_recent_clips',
    description:
      'Retrieve the most recent clipboard items from ClipHelper. Automatically skips locked/sensitive Pinboards and redacts secrets before returning.',
    inputSchema: {
      type: 'object',
      properties: {
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          default: 10,
          description: 'Number of recent clips to retrieve (1-50, default 10).',
        },
        content_type: {
          type: 'string',
          description: 'Optional content type filter (e.g. "text", "code", "link", "color").',
        },
        pinboard: {
          type: 'string',
          description: 'Optional Pinboard name filter.',
        },
      },
    },
  },
  {
    name: 'list_pinboards',
    description:
      'List all unlocked ClipHelper Pinboards along with their accessible clip counts. Locked Pinboards are excluded.',
    inputSchema: {
      type: 'object',
      properties: {
        include_counts: {
          type: 'boolean',
          default: true,
          description: 'Include count of accessible clips in each Pinboard.',
        },
      },
    },
  },
  {
    name: 'clean_ai_text',
    description:
      'Strip hidden AI Unicode watermarks (U+200B, U+202F, U+FEFF), Trojan Source bidi overrides, smart dashes/quotes, Markdown syntax, and 45+ URL tracking parameters.',
    inputSchema: {
      type: 'object',
      properties: {
        text: {
          type: 'string',
          description: 'Input text to clean.',
        },
        strip_urls: {
          type: 'boolean',
          default: false,
          description: 'Remove URL tracking query parameters (utm_*, fbclid, gclid, spm, si, etc.).',
        },
        strip_markdown: {
          type: 'boolean',
          default: false,
          description: 'Convert Markdown formatting to clean plain text.',
        },
        normalize_dashes: {
          type: 'boolean',
          default: true,
          description: 'Convert em/en dashes to ASCII "-".',
        },
        normalize_quotes: {
          type: 'boolean',
          default: true,
          description: 'Convert curly smart quotes to ASCII quotes.',
        },
      },
      required: ['text'],
    },
  },
  {
    name: 'redact_secrets',
    description:
      'Scan text for leaked OpenAI/Anthropic/AWS/Stripe/GitHub/Slack tokens, JWTs, DB passwords, and PEM private keys and replace them with safe [REDACTED:<TYPE>] placeholders.',
    inputSchema: {
      type: 'object',
      properties: {
        text: {
          type: 'string',
          description: 'Input text to scan and redact.',
        },
      },
      required: ['text'],
    },
  },
]);

function clampLimit(value, fallback, max = 50) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 1) return fallback;
  return Math.min(Math.floor(num), max);
}

function makeTextResult(payload, isError = false) {
  return {
    content: [
      {
        type: 'text',
        text: typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2),
      },
    ],
    ...(isError ? { isError: true } : {}),
  };
}

/**
 * Create a ClipHelper MCP server message handler.
 *
 * @param {{ dbPath?: string }} [options]
 */
export async function createMcpServer(options = {}) {
  const store = await createClipboardStore({ dbPath: options.dbPath });

  function ensureMcpEnabled() {
    if (typeof store.isMcpEnabled === 'function' && !store.isMcpEnabled()) {
      return makeTextResult(
        {
          error:
            'MCP clipboard access is disabled in ClipHelper Settings -> Sync & AI. Enable "Allow local AI assistants to read clips" to allow access.',
        },
        true,
      );
    }
    return null;
  }

  async function callTool(name, args = {}) {
    switch (name) {
      case 'search_clipboard': {
        const denied = ensureMcpEnabled();
        if (denied) return denied;
        if (typeof args.query !== 'string' || args.query.trim().length === 0) {
          return makeTextResult({ error: 'Parameter "query" must be a non-empty string.' }, true);
        }
        const limit = clampLimit(args.limit, 15, 50);
        const clips = store.searchClipboard({
          query: args.query,
          contentType: args.content_type || null,
          pinboard: args.pinboard || null,
          limit,
        });
        return makeTextResult({
          backend: store.backend,
          dbFound: store.dbPath !== null,
          count: clips.length,
          clips,
        });
      }

      case 'get_recent_clips': {
        const denied = ensureMcpEnabled();
        if (denied) return denied;
        const limit = clampLimit(args.limit, 10, 50);
        const clips = store.getRecentClips({
          limit,
          contentType: args.content_type || null,
          pinboard: args.pinboard || null,
        });
        return makeTextResult({
          backend: store.backend,
          dbFound: store.dbPath !== null,
          count: clips.length,
          clips,
        });
      }

      case 'list_pinboards': {
        const denied = ensureMcpEnabled();
        if (denied) return denied;
        const includeCounts = args.include_counts !== false;
        const pinboards = store.listPinboards({ includeCounts });
        return makeTextResult({
          backend: store.backend,
          dbFound: store.dbPath !== null,
          count: pinboards.length,
          pinboards,
        });
      }

      case 'clean_ai_text': {
        if (typeof args.text !== 'string') {
          return makeTextResult({ error: 'Parameter "text" must be a string.' }, true);
        }
        const result = cleanAiText(args.text, {
          stripUrls: Boolean(args.strip_urls),
          stripMarkdown: Boolean(args.strip_markdown),
          normalizeDashes: args.normalize_dashes !== false,
          normalizeQuotes: args.normalize_quotes !== false,
        });
        return makeTextResult(result);
      }

      case 'redact_secrets': {
        if (typeof args.text !== 'string') {
          return makeTextResult({ error: 'Parameter "text" must be a string.' }, true);
        }
        const result = redactSecrets(args.text);
        return makeTextResult({
          text: result.text,
          redacted: result.redacted,
          redactedCount: result.redactedCount,
          findings: result.findings,
        });
      }

      default:
        return makeTextResult({ error: `Unknown tool: ${name}` }, true);
    }
  }

  async function handleMessage(msg) {
    if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
      return {
        jsonrpc: '2.0',
        id: msg?.id ?? null,
        error: {
          code: -32600,
          message: 'Invalid JSON-RPC 2.0 request',
        },
      };
    }

    const isNotification = msg.id === undefined || msg.id === null;
    const { id, method, params = {} } = msg;

    switch (method) {
      case 'initialize': {
        const requestedVersion = params?.protocolVersion;
        const negotiated = SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion)
          ? requestedVersion
          : '2024-11-05';
        return {
          jsonrpc: '2.0',
          id,
          result: {
            protocolVersion: negotiated,
            capabilities: {
              tools: { listChanged: false },
            },
            serverInfo: SERVER_INFO,
          },
        };
      }

      case 'notifications/initialized':
      case 'initialized':
      case 'notifications/cancelled':
        return null;

      case 'ping':
        return isNotification ? null : { jsonrpc: '2.0', id, result: {} };

      case 'tools/list':
        return {
          jsonrpc: '2.0',
          id,
          result: {
            tools: TOOL_DEFINITIONS,
          },
        };

      case 'tools/call': {
        const toolName = params?.name;
        const toolArgs = params?.arguments ?? {};
        if (typeof toolName !== 'string') {
          return {
            jsonrpc: '2.0',
            id,
            error: {
              code: -32602,
              message: 'Missing required parameter: name',
            },
          };
        }
        const result = await callTool(toolName, toolArgs);
        return {
          jsonrpc: '2.0',
          id,
          result,
        };
      }

      default:
        if (isNotification) return null;
        return {
          jsonrpc: '2.0',
          id,
          error: {
            code: -32601,
            message: `Method not found: ${method}`,
          },
        };
    }
  }

  function startStdio(streams = {}) {
    return createStdioTransport({
      input: streams.input || process.stdin,
      output: streams.output || process.stdout,
      onMessage: handleMessage,
      onError: (err) => {
        process.stderr.write(`[cliphelper-mcp] error: ${err.message}\n`);
      },
    });
  }

  return {
    store,
    handleMessage,
    startStdio,
  };
}
