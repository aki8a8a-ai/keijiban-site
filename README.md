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

## 構成
- `server.js` — API（`GET/POST /api/posts`）と静的配信
- `public/` — 画面（`index.html`, `style.css`, `app.js`, `icons.js`）
- `build-standalone.py` — 単体HTML生成
