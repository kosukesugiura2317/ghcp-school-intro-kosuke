# Design

## Architecture
- Vite + React + TypeScript
- 3D: three + @react-three/fiber + @react-three/drei
- 物理: @react-three/rapier
- 演出: GSAP（依存導入済） + Lenis
- 音: howler

## Key Modules
- `src/App.tsx`: 全体オーケストレーション（Canvas、ナビ、各セクション）
- `src/hooks/useCameraJourney.ts`: スクロール進行に応じたカメラ補間
- `src/hooks/useReducedMotion.ts`: OS設定反映
- `src/hooks/useDeviceProfile.ts`: モバイル/低性能判定
- `src/scenes/WorldScene.tsx`: 共有3D空間
- `src/scenes/PachinkoMachine.tsx`: 物理シミュ
- `src/sections/*.tsx`: 各セクションUI
- `src/components/{LEDFrame, FeverText, JackpotOverlay}.tsx`: パチンコ演出UI

## Data Model
- `content.hero/about/curriculum/campus/links/pachinkoTopics`
- `sectionIds` と `SectionId` でセクションIDを型管理

## Accessibility
- reduced-motion時: LED点滅・フラッシュ・FEVER演出を停止
- 外部リンク: `rel="noreferrer noopener"`
- 音: ユーザー操作でのみ ON

## Deployment
- `vite.config.ts` の `base: '/ghcp-school-intro-kosuke/'`
- `.github/workflows/deploy.yml` で Pages 配備
- `public/.nojekyll` で Jekyll 無効化
