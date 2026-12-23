#!/usr/bin/env node
import { createMcpServer, SERVER_INFO } from '../src/server.mjs';

const HELP = `${SERVER_INFO.name} v${SERVER_INFO.version}
Local Model Context Protocol (MCP) server for ClipHelper (剪切助手 2.0).

Usage:
  node --no-warnings=ExperimentalWarning bin/mcp-server.mjs [options]

Options:
  --db <path>     Path to ClipHelper SQLite database (.db/.sqlite) or JSON fixture (.json)
                  (Defaults to CLIPHELPER_DB_PATH or standard OS ClipHelper data directory)
  -v, --version   Print server version
  -h, --help      Show help

Security defaults:
  - Opens SQLite in strict read-only mode
  - Automatically skips all locked / sensitive Pinboards
  - Automatically redacts API keys, tokens, JWTs, DB passwords, and PEM private keys
`;

function parseArgs(argv) {
  let dbPath = undefined;
  let help = false;
  let version = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      help = true;
    } else if (arg === '-v' || arg === '--version') {
      version = true;
    } else if (arg === '--db') {
      dbPath = argv[++i];
      if (!dbPath) throw new Error('--db requires a path argument');
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return { dbPath, help, version };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    process.stdout.write(HELP);
    return;
  }

  if (opts.version) {
    process.stdout.write(`${SERVER_INFO.version}\n`);
    return;
  }

  const server = await createMcpServer({ dbPath: opts.dbPath });
  server.startStdio();
}

main().catch((err) => {
  process.stderr.write(`[cliphelper-mcp] fatal: ${err.message}\n`);
  process.exitCode = 1;
});
