// 依存なしの掲示板サーバー: node server.js
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const DATA = path.join(__dirname, 'data.json');
const MAX_NAME = 30, MAX_TITLE = 60, MAX_BODY = 1000;

let posts = [];
// data.json が無ければサンプル(data.sample.json)で初期化
for (const f of [DATA, path.join(__dirname, 'data.sample.json')]) {
  try { posts = JSON.parse(fs.readFileSync(f, 'utf8')); break; } catch {}
}
const save = () => fs.writeFile(DATA, JSON.stringify(posts, null, 2), () => {});

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

function json(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let s = '';
    req.on('data', c => { s += c; if (s.length > 80000) { reject(new Error('too large')); req.destroy(); } });
    req.on('end', () => resolve(s));
    req.on('error', reject);
  });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/api/posts' && req.method === 'GET') {
    return json(res, 200, [...posts].reverse());
  }

  if (url.pathname === '/api/posts' && req.method === 'POST') {
    try {
      const b = JSON.parse(await readBody(req));
      const name = String(b.name || '').trim().slice(0, MAX_NAME) || '名無しさん';
      const title = String(b.title || '').trim().slice(0, MAX_TITLE);
      const body = String(b.body || '').trim();
      if (!body) return json(res, 400, { error: '本文を入力してください' });
      if (body.length > MAX_BODY) return json(res, 400, { error: `本文は${MAX_BODY}文字までです` });
      let avatar = '';
      if (typeof b.avatar === 'string' && b.avatar) {
        const ok = /^preset:[a-z]{2,12}$/.test(b.avatar) || (/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(b.avatar) && b.avatar.length <= 40000);
        if (!ok)
          return json(res, 400, { error: 'アイコン画像が不正です' });
        avatar = b.avatar;
      }
      const post = { id: (posts.at(-1)?.id || 0) + 1, name, title, body, avatar, createdAt: new Date().toISOString() };
      posts.push(post);
      save();
      return json(res, 201, post);
    } catch {
      return json(res, 400, { error: '不正なリクエストです' });
    }
  }

  if (req.method !== 'GET') return json(res, 405, { error: 'Method Not Allowed' });

  const rel = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname).replace(/^\/+/, '');
  const file = path.join(PUBLIC, rel);
  if (!file.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not Found'); }
    res.writeHead(200, { 'Content-Type': (TYPES[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8' });
    res.end(data);
  });
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
