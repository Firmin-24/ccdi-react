import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.join(root, 'data', 'content.json');
const distDir = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const galleryDir = path.join(publicDir, 'gallery');
const port = Number(process.env.PORT || 8787);
const sessions = new Map();
const fallbackCertificates = await import('./src/data/certificates.js');

fs.mkdirSync(path.dirname(dataFile), { recursive: true });
fs.mkdirSync(galleryDir, { recursive: true });

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify({
    events: [
      { id: 'table-ronde', nameLabel: 'Nom de l’événement', name: 'Table ronde de l’élite congolaise', venue: 'Cyprus International University', date: 'December 17, 2026', isoDate: '2026-12-17', host: 'CCDI Team', image: '/events/e1.jpg' },
      { id: 'evolving-in-tech', nameLabel: 'Event name', name: 'Evolving in Tech', venue: 'IG Live', date: 'April 8, 2023', isoDate: '2023-04-08', host: 'Nomadi Team', image: '/events/e2.jpg' },
    ],
    certificateEvents: {
      ...fallbackCertificates.certificateEvents,
    },
    participants: fallbackCertificates.participants,
    gallery: [],
  }, null, 2));
}

const readContent = () => {
  const content = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  if (!Array.isArray(content.gallery)) content.gallery = [];
  return content;
};
const writeContent = (content) => {
  const temporary = `${dataFile}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(content, null, 2));
  fs.renameSync(temporary, dataFile);
};

const send = (res, status, body, extraHeaders = {}) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders });
  res.end(JSON.stringify(body));
};

const cookies = (req) => Object.fromEntries((req.headers.cookie || '').split(';').map((part) => part.trim().split('=')).filter((pair) => pair[0]).map(([key, ...rest]) => [key, rest.join('=')]));
const authenticated = (req) => {
  const token = cookies(req).ccdi_admin;
  return Boolean(token && sessions.has(token));
};

const readJson = async (req) => {
  let raw = '';
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 10 * 1024 * 1024) throw new Error('Payload too large');
    raw += chunk;
  }
  return raw ? JSON.parse(raw) : {};
};

const mimeTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.json': 'application/json' };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (req.method === 'GET' && url.pathname === '/api/content') return send(res, 200, readContent());
    if (req.method === 'GET' && url.pathname === '/api/admin/session') return authenticated(req) ? send(res, 200, { authenticated: true }) : send(res, 401, { error: 'Unauthorized' });
    if (req.method === 'POST' && url.pathname === '/api/admin/login') {
      const body = await readJson(req);
      const username = process.env.ADMIN_USERNAME || 'admin';
      const password = process.env.ADMIN_PASSWORD;
      if (!password) return send(res, 503, { error: 'Set ADMIN_PASSWORD before starting the server' });
      if (body.username !== username || body.password !== password) return send(res, 401, { error: 'Invalid username or password' });
      const token = crypto.randomBytes(32).toString('hex');
      sessions.set(token, Date.now());
      res.setHeader('Set-Cookie', `ccdi_admin=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800`);
      return send(res, 200, { authenticated: true });
    }
    if (req.method === 'POST' && url.pathname === '/api/admin/logout') {
      const token = cookies(req).ccdi_admin;
      if (token) sessions.delete(token);
      res.setHeader('Set-Cookie', 'ccdi_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0');
      return send(res, 200, { authenticated: false });
    }
    if (url.pathname.startsWith('/api/admin/') && !authenticated(req)) return send(res, 401, { error: 'Unauthorized' });

    if (req.method === 'PUT' && url.pathname === '/api/admin/events') {
      const body = await readJson(req);
      if (!body.id || !body.name) return send(res, 400, { error: 'Event ID and name are required' });
      const content = readContent();
      content.events = content.events.filter((item) => item.id !== body.id);
      content.events.push({ nameLabel: body.nameLabel || 'Event name', ...body });
      writeContent(content);
      return send(res, 200, content);
    }
    if (req.method === 'DELETE' && url.pathname.startsWith('/api/admin/events/')) {
      const id = decodeURIComponent(url.pathname.split('/').pop());
      const content = readContent();
      content.events = content.events.filter((item) => item.id !== id);
      writeContent(content);
      return send(res, 200, content);
    }
    if (req.method === 'PUT' && url.pathname === '/api/admin/certificate-events') {
      const body = await readJson(req);
      if (!body.id || !body.name) return send(res, 400, { error: 'Certificate event ID and name are required' });
      const content = readContent();
      content.certificateEvents[body.id] = body;
      writeContent(content);
      return send(res, 200, content);
    }
    if (req.method === 'PUT' && url.pathname === '/api/admin/gallery') {
      const body = await readJson(req);
      if (!body.title || !body.photo) return send(res, 400, { error: 'Event title and photo are required' });
      const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(body.photo);
      if (!match) return send(res, 400, { error: 'Unsupported image format' });
      const extension = match[1] === 'image/png' ? 'png' : match[1] === 'image/webp' ? 'webp' : 'jpg';
      const filename = `${Date.now()}-${crypto.randomBytes(5).toString('hex')}.${extension}`;
      fs.writeFileSync(path.join(galleryDir, filename), Buffer.from(match[2], 'base64'));
      const content = readContent();
      let group = content.gallery.find((item) => item.title === body.title);
      if (!group) {
        group = { title: body.title, photos: [] };
        content.gallery.push(group);
      }
      group.photos.push(`/gallery/${filename}`);
      writeContent(content);
      return send(res, 200, content);
    }
    if (req.method === 'DELETE' && url.pathname.startsWith('/api/admin/gallery/')) {
      const title = decodeURIComponent(url.pathname.split('/').pop());
      const content = readContent();
      const group = content.gallery.find((item) => item.title === title);
      if (group) {
        for (const photo of group.photos) {
          const filename = path.basename(photo);
          const filePath = path.join(galleryDir, filename);
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }
      }
      content.gallery = content.gallery.filter((item) => item.title !== title);
      writeContent(content);
      return send(res, 200, content);
    }
    if (req.method === 'PUT' && url.pathname === '/api/admin/participants') {
      const body = await readJson(req);
      if (!body.name || !body.eventId || !body.reference) return send(res, 400, { error: 'Name, event and reference are required' });
      const content = readContent();
      content.participants = content.participants.filter((item) => item.reference !== body.reference);
      content.participants.push(body);
      writeContent(content);
      return send(res, 200, content);
    }
    if (req.method === 'DELETE' && url.pathname.startsWith('/api/admin/participants/')) {
      const reference = decodeURIComponent(url.pathname.split('/').pop());
      const content = readContent();
      content.participants = content.participants.filter((item) => item.reference !== reference);
      writeContent(content);
      return send(res, 200, content);
    }

    if (url.pathname.startsWith('/gallery/')) {
      const publicFile = path.join(publicDir, decodeURIComponent(url.pathname));
      if (publicFile.startsWith(publicDir) && fs.existsSync(publicFile) && fs.statSync(publicFile).isFile()) {
        res.writeHead(200, { 'Content-Type': mimeTypes[path.extname(publicFile)] || 'application/octet-stream', 'Cache-Control': 'public, max-age=3600' });
        return fs.createReadStream(publicFile).pipe(res);
      }
      return send(res, 404, { error: 'Photo not found' });
    }
    if (!fs.existsSync(distDir)) return send(res, 404, { error: 'Run npm run build first' });
    let filePath = path.join(distDir, decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!filePath.startsWith(distDir)) return send(res, 403, { error: 'Forbidden' });
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) filePath = path.join(distDir, 'index.html');
    res.writeHead(200, { 'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(filePath).pipe(res);
  } catch (error) {
    send(res, 500, { error: error instanceof SyntaxError ? 'Invalid JSON' : 'Server error' });
  }
});

server.listen(port, () => console.log(`CCDI server listening on http://localhost:${port}`));
