const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.env.PORT || 8090);
const root = path.resolve(process.argv[2] || 'dist');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function send(res, status, file) {
  const ext = path.extname(file).toLowerCase();
  res.writeHead(status, { 'Content-Type': types[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    const clean = decodeURIComponent((req.url || '/').split('?')[0]);
    let file = path.join(root, clean === '/' ? 'index.html' : clean);

    if (!file.startsWith(root)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    fs.stat(file, (err, stat) => {
      if (!err && stat.isDirectory()) file = path.join(file, 'index.html');
      fs.stat(file, (innerErr) => {
        if (!innerErr) {
          send(res, 200, file);
          return;
        }
        send(res, 200, path.join(root, 'index.html'));
      });
    });
  })
  .listen(port, '127.0.0.1', () => {
    console.log(`XINC Astro static server http://127.0.0.1:${port}`);
  });
