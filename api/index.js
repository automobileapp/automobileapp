import http from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { AppStore } from '../lib/app-store.js';

const appRoot = process.cwd().includes('/app-dist') ? process.cwd() : path.join(process.cwd(), 'app-dist');
const staticRoot = existsSync(appRoot) ? appRoot : process.cwd();
const store = new AppStore(path.join(process.cwd(), 'data', 'app-data.json'));

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
};

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const readJsonBody = (req) => new Promise((resolve) => {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
  });
  req.on('end', () => {
    try {
      resolve(JSON.parse(body || '{}'));
    } catch (error) {
      resolve({});
    }
  });
});

const serveStatic = (res, requestPath) => {
  const normalizedPath = requestPath === '/' ? '/index.html' : requestPath;
  const filePath = path.normalize(path.join(staticRoot, normalizedPath));
  if (!filePath.startsWith(staticRoot)) {
    sendJson(res, 404, { error: 'Not found' });
    return;
  }

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    const fallback = path.join(staticRoot, 'index.html');
    if (existsSync(fallback) && statSync(fallback).isFile()) {
      const data = readFileSync(fallback);
      res.writeHead(200, { 'Content-Type': contentTypes['.html'] || 'text/html; charset=utf-8' });
      res.end(data);
      return;
    }
    sendJson(res, 404, { error: 'Not found' });
    return;
  }

  const ext = path.extname(filePath);
  const data = readFileSync(filePath);
  res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' });
  res.end(data);
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/health') {
    return sendJson(res, 200, { ok: true, service: 'AutoMobile API' });
  }

  if (req.method === 'GET' && url.pathname === '/api/profile') {
    return sendJson(res, 200, store.getProfile());
  }

  if (req.method === 'POST' && url.pathname === '/api/profile') {
    const payload = await readJsonBody(req);
    return sendJson(res, 200, store.saveProfile(payload));
  }

  if (req.method === 'GET' && url.pathname === '/api/events') {
    return sendJson(res, 200, { events: store.getEvents() });
  }

  if (req.method === 'POST' && url.pathname === '/api/events') {
    const payload = await readJsonBody(req);
    return sendJson(res, 200, { event: store.createEvent(payload) });
  }

  if (req.method === 'GET' && url.pathname === '/api/listings') {
    return sendJson(res, 200, { listings: store.getListings() });
  }

  if (req.method === 'POST' && url.pathname === '/api/listings') {
    const payload = await readJsonBody(req);
    return sendJson(res, 200, { listing: store.createListing(payload) });
  }

  return serveStatic(res, url.pathname);
});

const port = Number(process.env.PORT || 3000);
server.listen(port, () => {
  console.log(`AutoMobile app running on http://127.0.0.1:${port}`);
});
