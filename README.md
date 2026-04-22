# 神山高専紹介サイト

GitHub Pages 配下の `/ghcp-school-intro-kosuke/` で公開する、Astro 製の複数ページ紹介サイトです。  
デザインはテキスト中心で軽量、白背景・黒文字の素朴なレイアウトを採用しています。

## 開発方法

1. 依存関係をインストール
	- `npm install`
2. 開発サーバーを起動
	- `npm run dev`
3. 本番ビルド
	- `npm run build`
4. ビルド結果を確認
	- `npm run preview`

開発サーバーは通常 `http://localhost:4321` で起動します。

## GitHub Pages 公開

- デプロイ workflow: `.github/workflows/deploy.yml`
- トリガー: `main` / `first-_pages` への push（および手動実行）
- Pages の公開元: GitHub Actions
- Astro 設定:
  - `site`: `https://kosukesugiura2317.github.io`
  - `base`: `/ghcp-school-intro-kosuke/`
  - `output`: `static`

リポジトリ設定の Pages で Source を GitHub Actions にしておくと、push 後に自動で `dist` が公開されます。

## コンテンツ更新方針

- 主情報源は神山まるごと高専の公式サイト（https://kamiyama.ac.jp/）
- 入試日程や募集要項など更新頻度が高い情報は概要に留め、詳細は公式ページへ誘導
- ナビ項目・外部リンク・見出しは `src/data/site.ts` に集約
- 本文は各ページで管理
  - `src/pages/index.astro`
  - `src/pages/about/index.astro`
  - `src/pages/learning/index.astro`
  - `src/pages/admissions-access/index.astro`

## 構成

- 共通レイアウト: `src/layouts/BaseLayout.astro`
- 共通 UI: `src/components/Header.astro`, `src/components/Footer.astro`
- スタイル: `src/styles/global.css`

