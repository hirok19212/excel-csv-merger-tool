# LP Factory

`content.json` を差し替えるだけでLPを生成するためのテンプレートです。

## 使い方
1. `content.example.json` をコピーして `content.json` を編集
2. `npm run validate` でスキーマ検証
3. `npm run qa` で禁止表現・CTA・必須要素を検証
4. `npm run ship` で検証 + ビルド（失敗時はデプロイしない）

## 量産フロー
- 案件ごとに `project.preset` とコピーを更新
- `strategy/` にFVコピー3案と採点を出力
- 採用案を `content.json` に反映
