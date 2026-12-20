#!/usr/bin/env python3
"""サーバー不要の単体HTMLを作る。使い方: python3 build-standalone.py [出力先]
投稿はブラウザの localStorage に保存され、初回だけ data.sample.json のサンプルが入る。"""
import json, os, sys

root = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(root, p), encoding='utf-8').read()
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, 'dist', 'keijiban.html')

shim = """// 単体ファイル版: サーバーの代わりに localStorage へ投稿を保存する
const SAMPLES = %s;
if (localStorage.getItem('posts') === null) localStorage.setItem('posts', JSON.stringify(SAMPLES));
const _fetch = window.fetch.bind(window);
window.fetch = async (url, opt = {}) => {
  if (url !== '/api/posts') return _fetch(url, opt);
  const posts = JSON.parse(localStorage.getItem('posts') || '[]');
  const reply = (code, obj) => new Response(JSON.stringify(obj), { status: code });
  if ((opt.method || 'GET') === 'GET') return reply(200, [...posts].reverse());
  const b = JSON.parse(opt.body);
  const body = String(b.body || '').trim();
  if (!body) return reply(400, { error: '本文を入力してください' });
  if (body.length > 1000) return reply(400, { error: '本文は1000文字までです' });
  const av = b.avatar || '';
  const post = { id: (posts.at(-1)?.id || 0) + 1,
    name: String(b.name || '').trim().slice(0, 30) || '名無しさん',
    title: String(b.title || '').trim().slice(0, 60), body,
    avatar: (/^preset:[a-z]{2,12}$/.test(av) || /^data:image\\/jpeg;base64,[A-Za-z0-9+\\/=]+$/.test(av)) ? av : '',
    createdAt: new Date().toISOString() };
  posts.push(post);
  localStorage.setItem('posts', JSON.stringify(posts));
  return reply(201, post);
};
""" % json.dumps(json.loads(rd('data.sample.json')), ensure_ascii=False)

html = rd('public/index.html')
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + rd('public/style.css') + '</style>')
html = html.replace('<script src="config.js"></script>\n<script src="supabase.js"></script>\n<script src="icons.js"></script>\n<script src="app.js"></script>',
                    '<script>\n' + shim + rd('public/config.js') + '\n' + rd('public/supabase.js') + '\n' + rd('public/icons.js') + '\n' + rd('public/app.js') + '</script>')
assert 'src="app.js"' not in html and 'src="supabase.js"' not in html and 'href="style.css"' not in html
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(html)
print('wrote', out)
