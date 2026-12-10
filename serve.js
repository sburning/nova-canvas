#!/usr/bin/env node
// Optional: serve Nova Canvas on http://localhost so the browser remembers the microphone permission
// and can install it as an app. No dependencies. Run:  node serve.js   (or: node serve.js 5000 to pick a port)
// Only this machine can reach it: it listens on 127.0.0.1.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const port = Number(process.argv[2] || process.env.PORT || 4800);
// The app's own files, and nothing else in the folder.
const FILES = {
  '/nova-canvas.html': 'text/html; charset=utf-8',
  '/index.html': 'text/html; charset=utf-8',
  '/manifest.webmanifest': 'application/manifest+json',
  '/sw.js': 'text/javascript; charset=utf-8',
  '/icon.svg': 'image/svg+xml',
  '/icon-192.png': 'image/png',
  '/icon-512.png': 'image/png',
};

http.createServer((req, res) => {
  let url = (req.url || '/').split('?')[0];
  if (url === '/') url = '/nova-canvas.html';
  const type = FILES[url];
  if (!type) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    return res.end('Not found');
  }
  fs.readFile(path.join(__dirname, url.slice(1)), (err, data) => {
    if (err) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found'); }
    res.writeHead(200, { 'content-type': type, 'cache-control': 'no-cache' });
    res.end(data);
  });
}).listen(port, '127.0.0.1', () => {
  const url = `http://localhost:${port}/`;
  console.log(`Nova Canvas: ${url}  (Ctrl+C to stop)`);
  if (process.argv.includes('--no-open')) return;
  const open = process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(open, () => {});
}).on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `Port ${port} is busy. Try: node serve.js ${port + 1}` : e.message);
  process.exit(1);
});
