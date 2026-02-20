# ANALYTICS

## イベント設計
- `cta_click`: CTAクリック（button_text, href, placement）
- `form_submit`: フォーム送信完了
- `scroll_depth`: 50% / 75% / 90% 到達

## 実装方針
- `src/lib/analytics.ts` でラッパー実装
- GA4 / Meta Pixelは環境変数でON/OFF
- サーバーサイド描画時は no-op にフォールバック
