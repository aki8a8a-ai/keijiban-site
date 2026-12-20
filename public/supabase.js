// Supabase(REST)に接続する。config.js が設定済みのとき、/api/posts への通信を Supabase に差し替える。
(() => {
  const cfg = window.SUPABASE || {};
  if (!cfg.url || !cfg.anonKey) return;
  const base = cfg.url.replace(/\/+$/, '') + '/rest/v1/keijiban_posts';
  const headers = { apikey: cfg.anonKey, Authorization: 'Bearer ' + cfg.anonKey, 'Content-Type': 'application/json' };
  const prev = window.fetch.bind(window);
  const reply = (code, obj) => new Response(JSON.stringify(obj), { status: code });
  const toPost = r => ({ id: r.id, name: r.name, title: r.title, body: r.body, avatar: r.avatar, createdAt: r.created_at });

  window.fetch = async (url, opt = {}) => {
    if (url !== '/api/posts') return prev(url, opt);
    if ((opt.method || 'GET') === 'GET') {
      const r = await prev(base + '?select=*&order=id.desc&limit=200', { headers });
      if (!r.ok) return reply(502, { error: 'Supabaseから読み込めません' });
      return reply(200, (await r.json()).map(toPost));
    }
    const b = JSON.parse(opt.body);
    const body = String(b.body || '').trim();
    if (!body) return reply(400, { error: '本文を入力してください' });
    if (body.length > 1000) return reply(400, { error: '本文は1000文字までです' });
    const r = await prev(base, {
      method: 'POST',
      headers: { ...headers, Prefer: 'return=representation' },
      body: JSON.stringify({
        name: String(b.name || '').trim().slice(0, 30) || '名無しさん',
        title: String(b.title || '').trim().slice(0, 60),
        body,
        avatar: b.avatar || '',
      }),
    });
    if (!r.ok) return reply(400, { error: '投稿に失敗しました（' + r.status + '）' });
    return reply(201, toPost((await r.json())[0]));
  };
})();
