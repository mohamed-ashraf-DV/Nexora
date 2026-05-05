const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const FALLBACK_DB = path.join(DATA_DIR, 'messages.json');
const PORT = Number(process.env.PORT || 9000);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store'
  });
  res.end(payload);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Request body is too large.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload.'));
      }
    });
    req.on('error', reject);
  });
}

function clean(value, max = 5000) {
  return String(value || '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function validateInquiry(input, type) {
  const inquiry = {
    id: crypto.randomUUID(),
    type,
    name: clean(input.name, 160),
    email: clean(input.email, 190).toLowerCase(),
    company: clean(input.company, 190),
    phone: clean(input.phone, 60),
    subject: clean(input.subject, 220),
    message: clean(input.message, 5000),
    priority: ['normal', 'high', 'urgent'].includes(input.priority) ? input.priority : 'normal',
    source: 'website',
    created_at: new Date().toISOString()
  };

  if (inquiry.name.length < 2) return { error: 'Please enter your name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) return { error: 'Please enter a valid email address.' };
  if (inquiry.subject.length < 3) return { error: 'Please add a subject.' };
  if (inquiry.message.length < 10) return { error: 'Please describe how Nexora Labs can help.' };

  return { inquiry };
}

async function saveToMysql(inquiry, req) {
  if (!process.env.MYSQL_URL) return false;

  let mysql;
  try {
    mysql = require('mysql2/promise');
  } catch {
    return false;
  }

  const connection = await mysql.createConnection(process.env.MYSQL_URL);
  try {
    await connection.execute(
      `INSERT INTO inquiries
        (type, name, email, company, phone, subject, message, priority, source, user_agent, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        inquiry.type,
        inquiry.name,
        inquiry.email,
        inquiry.company || null,
        inquiry.phone || null,
        inquiry.subject,
        inquiry.message,
        inquiry.priority,
        inquiry.source,
        clean(req.headers['user-agent'], 500),
        clean(req.socket.remoteAddress, 80)
      ]
    );
  } finally {
    await connection.end();
  }

  return true;
}

function saveToFile(inquiry) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const existing = fs.existsSync(FALLBACK_DB)
    ? JSON.parse(fs.readFileSync(FALLBACK_DB, 'utf8') || '[]')
    : [];
  existing.unshift(inquiry);
  fs.writeFileSync(FALLBACK_DB, JSON.stringify(existing.slice(0, 1000), null, 2));
}

async function handleInquiry(req, res, type) {
  try {
    const body = await parseBody(req);
    const { inquiry, error } = validateInquiry(body, type);
    if (error) return sendJson(res, 422, { ok: false, error });

    const storedInMysql = await saveToMysql(inquiry, req);
    if (!storedInMysql) saveToFile(inquiry);

    sendJson(res, 201, {
      ok: true,
      message: type === 'support'
        ? 'Support request received. Nexora Labs will respond through info@nxoralabs.com.'
        : 'Thank you. Nexora Labs will contact you shortly.',
      storage: storedInMysql ? 'mysql' : 'file'
    });
  } catch (error) {
    sendJson(res, 400, { ok: false, error: error.message || 'Unable to submit request.' });
  }
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const requestedPath = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
  const filePath = path.normalize(path.join(PUBLIC_DIR, requestedPath));

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (indexError, indexData) => {
        if (indexError) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': MIME_TYPES['.html'] });
        res.end(indexData);
      });
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api/contact') return handleInquiry(req, res, 'contact');
  if (req.method === 'POST' && req.url === '/api/support') return handleInquiry(req, res, 'support');
  if (req.method === 'GET' && req.url === '/api/health') return sendJson(res, 200, { ok: true, service: 'nexora-labs', time: new Date().toISOString() });
  if (req.method === 'GET') return serveStatic(req, res);

  res.writeHead(405, { Allow: 'GET, POST' });
  res.end('Method not allowed');
});

server.listen(PORT, () => {
  console.log(`Nexora Labs website running at http://localhost:${PORT}`);
});
