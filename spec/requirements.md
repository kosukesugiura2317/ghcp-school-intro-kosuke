# Requirements

## Goal
神山まるごと高専の魅力を、3Dスクロール体験とパチンコ演出で紹介するワンページサイトを実装する。

## Functional Requirements
1. 背景に固定3D Canvas、前景に縦スクロールセクションを表示する。
2. スクロール進行に応じてカメラを補間移動させる。
3. Hero/About/Curriculum/Campus/Pachinko/Contact の6セクションを実装する。
4. Pachinko で玉がポケットに入ると対応情報のジャックポット表示を行う。
5. 音声はユーザー操作後のみ再生する。
6. reduced-motion では派手演出を抑止し静的表示を優先する。
7. モバイル・低性能端末では 3D から軽量背景へフォールバックする。
8. 画像に出典キャプションを表示する。
9. GitHub Pages Project Site 向けに `/ghcp-school-intro-kosuke/` ベースで公開可能にする。
10. main push 時に GitHub Actions で自動デプロイする。

## Non-Functional Requirements
- パフォーマンス: 低性能端末で破綻しない。
- アクセシビリティ: reduced-motion、リンク安全属性、音声操作制御を担保。
- 保守性: `src/data/content.ts` で文言・リンクを一元管理。

## Edge Cases
- WebGL 非対応: 2D背景で表示継続。
- 音声ロード失敗: 無音でUI継続。
- base設定ミス: 404発生、READMEで対処を明記。

## Confidence
- 85%（実装完了、ただしローカル build 実行検証は未実施）
