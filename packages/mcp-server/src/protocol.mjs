/**
 * Stdio JSON-RPC 2.0 transport for Model Context Protocol (MCP).
 *
 * Follows the official MCP stdio transport specification:
 * - One JSON-RPC message per line (newline-delimited UTF-8 JSON on stdin/stdout).
 * - Also accepts Content-Length framed input for compatibility with legacy LSP-style clients.
 * - Never writes diagnostic output to stdout.
 */

export function createStdioTransport({ input = process.stdin, output = process.stdout, onMessage, onError }) {
  let buffer = Buffer.alloc(0);

  function send(message) {
    output.write(`${JSON.stringify(message)}\n`, 'utf8');
  }

  function processBuffer() {
    while (buffer.length > 0) {
      // Skip leading CR/LF whitespace between messages
      let start = 0;
      while (start < buffer.length && (buffer[start] === 0x0a || buffer[start] === 0x0d)) {
        start += 1;
      }
      if (start > 0) {
        buffer = buffer.subarray(start);
      }
      if (buffer.length === 0) break;

      // Support optional Content-Length header framing if present
      if (buffer.subarray(0, 15).toString('ascii').toLowerCase() === 'content-length:') {
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) break;
        const headerText = buffer.subarray(0, headerEnd).toString('ascii');
        const match = /content-length:\s*(\d+)/i.exec(headerText);
        if (!match) {
          buffer = buffer.subarray(headerEnd + 4);
          continue;
        }
        const length = Number.parseInt(match[1], 10);
        const bodyStart = headerEnd + 4;
        if (buffer.length < bodyStart + length) break;
        const body = buffer.subarray(bodyStart, bodyStart + length).toString('utf8');
        buffer = buffer.subarray(bodyStart + length);
        dispatchRaw(body);
        continue;
      }

      // Standard MCP stdio newline-delimited JSON
      const newlineIdx = buffer.indexOf(0x0a);
      if (newlineIdx === -1) break;

      const line = buffer.subarray(0, newlineIdx).toString('utf8').trim();
      buffer = buffer.subarray(newlineIdx + 1);
      if (line.length > 0) {
        dispatchRaw(line);
      }
    }
  }

  function dispatchRaw(rawText) {
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      send({
        jsonrpc: '2.0',
        id: null,
        error: {
          code: -32700,
          message: `Parse error: ${err.message}`,
        },
      });
      return;
    }

    Promise.resolve(onMessage(parsed)).then(
      (response) => {
        if (response !== undefined && response !== null) {
          send(response);
        }
      },
      (err) => {
        if (onError) onError(err);
        if (parsed && parsed.id !== undefined) {
          send({
            jsonrpc: '2.0',
            id: parsed.id,
            error: {
              code: -32603,
              message: err?.message || 'Internal error',
            },
          });
        }
      },
    );
  }

  input.on('data', (chunk) => {
    const bufChunk = typeof chunk === 'string' ? Buffer.from(chunk, 'utf8') : chunk;
    buffer = Buffer.concat([buffer, bufChunk]);
    processBuffer();
  });

  input.on('end', () => {
    // Flush any trailing unterminated JSON line on EOF
    const remainder = buffer.toString('utf8').trim();
    buffer = Buffer.alloc(0);
    if (remainder.length > 0) {
      dispatchRaw(remainder);
    }
  });

  return { send };
}
