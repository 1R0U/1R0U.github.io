# 1R0U.github.io

いちろー（1R0U）のポートフォリオサイト。ビルド不要の静的サイトです。

## 構成

```
index.html            ページ本体
assets/css/style.css  デザイン
assets/js/profile.js  自己紹介・連絡先（ここを編集すれば反映）
assets/js/works.js    作品・スキルのデータ（ここを編集すれば反映）
assets/js/main.js     描画・カバーアート・アニメーション
assets/favicon.svg
```

## 作品を追加する

`assets/js/works.js` の `WORKS` 配列に1件足すだけ。`art` は `main.js` の `ART`（dungeon / guild / nation / heart / vibe / swipe / photos / wind / cards / pose）から選ぶ。

## ローカルで確認

```bash
python3 -m http.server 8000
```

## 公開（GitHub Pages）

1. GitHub に `1R0U.github.io` という名前のリポジトリを作って push
2. Settings → Pages → Branch を `main` / `/ (root)` に
3. `https://1r0u.github.io/` で公開される
