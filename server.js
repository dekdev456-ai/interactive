const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3000;
const ROOT_DIR = path.resolve(__dirname);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.apk': 'application/vnd.android.package-archive',
  '.exe': 'application/vnd.microsoft.portable-executable',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
  '.webm': 'video/webm',
  '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// Real-time SSE clients for instant LAN / localhost live reload & update notifications
const sseClients = new Set();
let buildTimestamp = Date.now();
let watchDebounce = null;

function broadcastUpdate(reason) {
  buildTimestamp = Date.now();
  const payload = JSON.stringify({ ts: buildTimestamp, reason: reason || 'sync' });
  for (const res of sseClients) {
    try {
      res.write(`event: update\ndata: ${payload}\n\n`);
    } catch {
      sseClients.delete(res);
    }
  }
}

try {
  fs.watch(ROOT_DIR, { recursive: false }, (_ev, filename) => {
    if (!filename) return;
    if (/\.(html|css|js|json|apk|exe|webmanifest)$/i.test(filename)) {
      clearTimeout(watchDebounce);
      watchDebounce = setTimeout(() => broadcastUpdate(filename), 600);
    }
  });
} catch {
  // Ignore watch fallback on unsupported filesystems
}

function getLanAddresses() {
  const urls = [];
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const info of ifaces[name] || []) {
      if (info && info.family === 'IPv4' && !info.internal) {
        urls.push(`http://${info.address}:${PORT}`);
      }
    }
  }
  return urls;
}

const server = http.createServer((req, res) => {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let reqPath = '/';
  try {
    const parsed = new URL(req.url || '/', `http://localhost:${PORT}`);
    reqPath = decodeURIComponent(parsed.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  // Real-time Server-Sent Events endpoint for same-LAN & local updates
  if (reqPath === '/api/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    res.write(`event: hello\ndata: ${JSON.stringify({ ts: buildTimestamp, lan: getLanAddresses() })}\n\n`);
    sseClients.add(res);
    const keepAlive = setInterval(() => {
      try { res.write(': ping\n\n'); } catch { clearInterval(keepAlive); }
    }, 20000);
    req.on('close', () => {
      clearInterval(keepAlive);
      sseClients.delete(res);
    });
    return;
  }

  if (reqPath === '/') {
    reqPath = '/index.html';
  } else if (reqPath === '/extensions' || reqPath === '/extensions/') {
    reqPath = '/extensions.html';
  } else if (/^\/(pc|minecraft|book|final)\d+\/?$/i.test(reqPath)) {
    reqPath = '/index.html';
  }
  if (reqPath === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  const normalized = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.resolve(ROOT_DIR, '.' + path.sep + normalized);

  if (!filePath.startsWith(ROOT_DIR + path.sep) && filePath !== ROOT_DIR) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const baseHeaders = {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*'
    };
    if (ext === '.apk' || ext === '.exe') {
      baseHeaders['Content-Disposition'] = `attachment; filename="${path.basename(filePath)}"`;
    }

    const range = req.headers.range;
    if (range && stat.size > 0) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      if (!match) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
        res.end();
        return;
      }
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(stat.size - 1, parseInt(match[2], 10)) : stat.size - 1;
      if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= stat.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
        res.end();
        return;
      }
      const chunkLen = end - start + 1;
      res.writeHead(206, {
        ...baseHeaders,
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Content-Length': chunkLen
      });
      if (method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(filePath, { start, end });
      stream.on('error', () => {
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
      stream.pipe(res);
      return;
    }

    res.writeHead(200, {
      ...baseHeaders,
      'Content-Length': stat.size
    });

    if (method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal Server Error');
    });
    stream.pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`AETHER Showcase running at http://localhost:${PORT}`);
  for (const lan of getLanAddresses()) {
    console.log(`AETHER LAN URL (Same Wi-Fi): ${lan}`);
  }
});
