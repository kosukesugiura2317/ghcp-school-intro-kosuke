# 神山まるごと高専 3D紹介サイト

神山まるごと高専をテーマにした、3Dワンページ紹介サイトです。
スクロール連動カメラ演出に加え、R3F + Rapier で動く「パチンコ台モード」を含みます。

- 公開URL: https://kosukesugiura2317.github.io/ghcp-school-intro-kosuke/
- 公開形態: GitHub Pages Project Site
- 表記: 非公式ファンメイド

## 使用技術

- Vite + React + TypeScript
- three / @react-three/fiber / @react-three/drei
- @react-three/rapier（物理）
- GSAP + Lenis（演出・スクロール）
- howler（効果音・BGM）

## ローカル開発

1. 依存をインストール

```bash
npm install
```

2. 開発サーバー起動

```bash
npm run dev
```

3. 本番ビルド確認

```bash
npm run build
npm run preview
```

## GitHub Pages デプロイ

このリポジトリは `.github/workflows/deploy.yml` で自動デプロイします。

1. リポジトリの Settings -> Pages を開く
2. Source を `GitHub Actions` に設定
3. `main` へ push
4. Actions の `Deploy to GitHub Pages` が成功したら公開URLを確認

### 期待結果

- main への push ごとに build + deploy が自動実行される
- `https://kosukesugiura2317.github.io/ghcp-school-intro-kosuke/` で表示できる

## 素材出典ポリシー

- 現在はプレースホルダ画像を同梱しています
- 本番素材へ差し替える際は、公式サイト/SNS等の利用規約と許諾を確認してください
- 画像や引用テキストには出典URLとクレジットを必ず明記してください

## アクセシビリティと軽量化

- `prefers-reduced-motion: reduce` で派手な点滅・フラッシュを停止
- モバイル/低性能端末では 3D を軽量背景へフォールバック
- 音声はユーザー操作があるまで再生しません

## トラブルシュート

### 1) Pagesで 404 になる

- 症状: 公開URLで白画面や 404
- 対処:
  - `vite.config.ts` の `base` が `/ghcp-school-intro-kosuke/` になっているか確認
  - Settings -> Pages が `GitHub Actions` になっているか確認

### 2) 画面が真っ白になる

- 症状: ビルド成功後も何も表示されない
- 対処:
  - ブラウザのコンソールでアセットの 404 を確認
  - `npm run build` を再実行し、`dist` 内のパスがサブパスになっているか確認

### 3) Actions でビルド失敗

- 症状: `npm ci` または `npm run build` で失敗
- 対処:
  - `package-lock.json` と `package.json` の整合を確認
  - Node バージョン差異がないか確認（workflow は Node 22）
  - ローカルで `npm install && npm run build` が通る状態にして再push

## 備考

- `public/.nojekyll` を同梱して Jekyll 処理を無効化しています
- カスタムドメイン（`CNAME`）は未使用です
