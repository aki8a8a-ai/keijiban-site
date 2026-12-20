# 掲示板サイト

攻殻機動隊・NERV・公的サイトを混ぜたイメージの、シンプルな掲示板。外部ライブラリなし（Node.js のみ）。

## 機能
- 投稿（名前・件名・本文）と一覧表示、15秒ごとの自動更新
- 顔アイコン: 自作SVGの30種（機械・ロボ・動物・顔）か、手持ち画像（96×96に自動縮小）
- 投稿時に銃声（Web Audioで合成）と画面フラッシュ・揺れの演出
- 起動アニメーション、新着投稿のスライドイン、走査線、タイトルのグリッチ（`prefers-reduced-motion` では停止）

## 使い方
```bash
node server.js          # http://localhost:3000
PORT=8080 node server.js
```
投稿は `data.json` に保存されます（無ければ `data.sample.json` のサンプル20件で開始）。

### サーバー不要の単体HTML
```bash
python3 build-standalone.py            # dist/keijiban.html
```
投稿はブラウザの localStorage に保存されます（そのブラウザ内のみ）。

GitHub Pages 用の `docs/index.html` は `python3 build-standalone.py docs/index.html` で再生成できます。
公開ページ: https://aki8a8a-ai.github.io/keijiban-site/

## Supabase につなぐ（全員で投稿を共有）
1. https://supabase.com で無料プロジェクトを作る
2. SQL Editor に `supabase/schema.sql` を貼って Run（テーブルと権限を作成）。サンプル投稿が欲しければ `supabase/seed.sql` も Run
3. Project Settings → API の **Project URL** と **anon public key** を `public/config.js` に書く
4. `python3 build-standalone.py docs/index.html` で公開用を作り直して push（GitHub Pagesでも共有掲示板になる）

anon key は公開前提のキーです。書き込み権限は RLS で「読む・追加する」だけに制限しています。**service_role キーは絶対にコミットしないでください。**

## 構成
- `server.js` — API（`GET/POST /api/posts`）と静的配信
- `public/` — 画面（`index.html`, `style.css`, `app.js`, `icons.js`）
- `public/config.js`, `public/supabase.js` — Supabase 接続設定と通信の差し替え
- `supabase/` — `schema.sql`, `seed.sql`
- `build-standalone.py` — 単体HTML生成
