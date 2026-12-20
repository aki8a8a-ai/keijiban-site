const form = document.getElementById('form');
const list = document.getElementById('posts');
const errorEl = document.getElementById('error');
const statusEl = document.getElementById('status');
const countEl = document.getElementById('count');

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text; // textContent でXSSを防ぐ
  return e;
}

function fmt(iso) {
  const d = new Date(iso), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

// アイコン値 -> 要素の見た目に反映（preset:<id> か JPEGのdata URL）
function applyAvatar(node, value) {
  node.className = 'avatar';
  node.style.backgroundImage = '';
  node.replaceChildren();
  if (value && value.startsWith('preset:') && ICONS[value.slice(7)]) {
    node.classList.add('preset');
    node.innerHTML = iconSVG(value.slice(7)); // ICONSは固定文字列。ユーザー入力は含まれない
  } else if (value && value.startsWith('data:image/jpeg;base64,')) {
    node.style.backgroundImage = `url("${value}")`; // サーバー側でJPEGのみ許可
  } else {
    node.classList.add('none');
  }
}

// ---------- 一覧表示（初回は順番に、以降は新着だけ演出） ----------
const seen = new Set();
let first = true, signature = '';

function render(posts) {
  const sig = posts.length + ':' + (posts[0]?.id ?? 0);
  if (sig === signature) return;
  signature = sig;

  list.replaceChildren();
  countEl.textContent = `TOTAL ${String(posts.length).padStart(3, '0')}`;
  if (!posts.length) {
    list.append(el('p', 'empty', '// 投稿はまだありません'));
    return;
  }
  posts.forEach((p, i) => {
    const card = el('article', 'post');
    if (first) { card.classList.add('boot'); card.style.setProperty('--i', Math.min(i, 14)); }
    else if (!seen.has(p.id)) card.classList.add('fresh');
    seen.add(p.id);

    const av = el('div');
    applyAvatar(av, p.avatar);
    const box = el('div', 'content');
    card.append(av, box);
    const meta = el('div', 'meta');
    meta.append(el('span', 'no', 'No.' + String(p.id).padStart(4, '0')), el('span', 'name', p.name), el('span', null, fmt(p.createdAt)));
    box.append(meta);
    if (p.title) box.append(el('h3', null, p.title));
    box.append(el('div', 'body', p.body));
    list.append(card);
  });
  first = false;
}

async function load() {
  try {
    const res = await fetch('/api/posts');
    render(await res.json());
    statusEl.textContent = '● 接続中';
    statusEl.className = '';
  } catch {
    statusEl.textContent = '▲ 接続エラー';
    statusEl.className = 'err';
  }
}

// ---------- 送信 ----------
form.addEventListener('submit', async e => {
  e.preventDefault();
  errorEl.textContent = '';
  const btn = form.querySelector('button[type=submit]');
  btn.disabled = true;
  prime();
  try {
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), avatar }),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    gunshot();
    muzzleFlash();
    form.body.value = '';
    form.title.value = '';
    await load();
  } catch (err) {
    errorEl.textContent = '▲ ' + err.message;
    form.classList.remove('deny'); void form.offsetWidth; form.classList.add('deny');
  } finally {
    btn.disabled = false;
  }
});

// 発砲演出: 画面フラッシュ + 揺れ
function muzzleFlash() {
  const f = document.getElementById('flash');
  f.classList.remove('go'); document.body.classList.remove('shake');
  void f.offsetWidth;
  f.classList.add('go'); document.body.classList.add('shake');
  setTimeout(() => document.body.classList.remove('shake'), 400);
}

// ---------- 顔アイコン（端末に保存され、次回以降も使われる） ----------
const preview = document.getElementById('avatarPreview');
const fileInput = document.getElementById('avatarFile');
const clearBtn = document.getElementById('avatarClear');
const picker = document.getElementById('iconPicker');
let avatar = localStorage.getItem('avatar') || '';

function showAvatar() {
  applyAvatar(preview, avatar);
  clearBtn.hidden = !avatar;
  picker.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.id === avatar));
}

// 30種のプリセットを並べる
for (const [id, [name]] of Object.entries(ICONS)) {
  const b = el('button');
  b.type = 'button'; b.className = 'pick'; b.dataset.id = 'preset:' + id; b.title = name;
  b.innerHTML = iconSVG(id);
  b.onclick = () => { avatar = 'preset:' + id; localStorage.setItem('avatar', avatar); showAvatar(); };
  picker.append(b);
}
document.getElementById('presetToggle').onclick = () => { picker.hidden = !picker.hidden; };
showAvatar();

document.getElementById('avatarPick').onclick = () => fileInput.click();
clearBtn.onclick = () => { avatar = ''; localStorage.removeItem('avatar'); showAvatar(); };

fileInput.onchange = () => {
  const f = fileInput.files[0];
  fileInput.value = '';
  if (!f) return;
  const img = new Image();
  const url = URL.createObjectURL(f);
  img.onload = () => {
    // 中央を正方形に切り出して 96x96 に縮小
    const S = 96, c = document.createElement('canvas');
    c.width = c.height = S;
    const m = Math.min(img.width, img.height);
    c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, S, S);
    avatar = c.toDataURL('image/jpeg', 0.8);
    localStorage.setItem('avatar', avatar);
    URL.revokeObjectURL(url);
    showAvatar();
  };
  img.onerror = () => { errorEl.textContent = '▲ 画像を読み込めませんでした'; };
  img.src = url;
};

// ---------- 銃声（Web Audioで合成。音声ファイル不要） ----------
let actx;
function prime() { // 送信ボタンの操作中に音声を有効化（ブラウザの自動再生制限対策）
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch {}
}
function gunshot() {
  try {
    prime();
    const t = actx.currentTime, out = actx.createGain();
    out.gain.value = 0.8;
    out.connect(actx.destination);

    const noise = (dur, decay, type, freq, vol, start = 0) => {
      const n = Math.floor(actx.sampleRate * dur), buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (actx.sampleRate * decay));
      const src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
      src.buffer = buf; f.type = type; f.frequency.value = freq; g.gain.value = vol;
      src.connect(f); f.connect(g); g.connect(out); src.start(t + start);
    };
    noise(0.08, 0.015, 'highpass', 1500, 1.0);          // 破裂音（クラック）
    noise(0.25, 0.06, 'lowpass', 900, 0.9);             // 爆風
    noise(1.0, 0.25, 'lowpass', 500, 0.35, 0.03);       // 反響（残響）

    const o = actx.createOscillator(), g = actx.createGain();   // 低音のキック
    o.frequency.setValueAtTime(170, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    g.gain.setValueAtTime(1, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.3);
  } catch {}
}

load();
setInterval(load, 15000);
