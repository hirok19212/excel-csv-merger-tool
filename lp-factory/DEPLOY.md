# DEPLOY

## 前提
- `.env.local` に計測用キーを設定
- `npm run ship` がPASSしていること

## Vercel
1. Git連携
2. Build Command: `npm run ship`
3. Environment Variables を設定

## Netlify
1. Build command: `npm run ship`
2. Publish directory: `.next`
3. 失敗時は公開しない
