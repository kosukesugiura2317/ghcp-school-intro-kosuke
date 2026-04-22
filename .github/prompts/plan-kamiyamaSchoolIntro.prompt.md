## Plan: 神山高専紹介サイト

GitHub Pages 配下の /ghcp-school-intro-kosuke/ で動く Astro 製の複数ページ紹介サイトを新規構築する。デザインは阿部寛サイト風の素朴で軽い情報重視レイアウトに寄せつつ、現代ブラウザで崩れない最小限の共通レイアウトとナビゲーションを持たせる。本文は神山まるごと高専の公式サイトを主な情報源として要約し、素材なし前提でテキスト中心に設計する。

**Steps**
1. 初期セットアップを行う。Astro の最小構成を追加し、 package.json / astro.config.mjs / tsconfig.json を整備する。GitHub Pages の公開先が /ghcp-school-intro-kosuke/ になるよう site・base・static 出力を設定する。
2. 共通土台を作る。BaseLayout、共通ヘッダー、フッター、グローバル CSS を作成し、白背景・黒文字・シンプルなリンク・狭めの本文幅という全ページ共通の表現を定義する。これは以降の各ページ作成の前提になる。
3. 情報設計を反映したページ群を作る。トップ、学校概要、学び、入試・アクセスの 4 ページを作成し、共通ナビゲーションで相互遷移できるようにする。各ページは長文 1 カラム中心にし、過度な装飾や画像依存は避ける。これは step 2 depends on。
4. コンテンツ管理方針を決めて実装する。ページごとに直接記述するか、共通の data ファイルに本文断片やリンクを寄せるかを選ぶ。今回の規模では、見出しや外部リンクのみデータ化し、本文は各ページに置く構成が最も単純で保守しやすい。
5. 公式情報の収集と要約を行う。神山まるごと高専の公式サイトを主情報源として、学校概要、学べる内容、入試関連導線、アクセス情報、公式サイトリンクを抽出する。事実関係を変えずに短く整形し、出典元 URL をリンクとして残す。これは step 3 と並行可能だが、最終文言反映は step 3 を前提にする。
6. GitHub Pages デプロイ導線を追加する。GitHub Actions の workflow を作成し、push 時に Astro を build して Pages へ公開できるようにする。リポジトリ Pages 設定は GitHub Actions ソースを前提にする。これは step 1 depends on。
7. README を更新する。開発方法、ビルド方法、GitHub Pages 公開前提、コンテンツ出典更新方法を簡潔に記載する。これは step 1 と step 6 depends on。
8. 仕上げ確認を行う。ローカル preview で base パス付きリンク切れがないか、ページ間遷移、モバイル幅での折返し、外部リンク、メタ情報を確認する。

**Relevant files**
- /workspaces/ghcp-school-intro-kosuke/README.md — 利用方法、公開方法、コンテンツ更新方針を記載する既存ファイル。
- /workspaces/ghcp-school-intro-kosuke/.devcontainer/devcontainer.json — Astro 前提の開発コンテナ設定。npm ci と開発ポート 4321 の前提確認に使う。
- /workspaces/ghcp-school-intro-kosuke/package.json — Astro 依存関係と dev/build/preview スクリプトを追加する新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/astro.config.mjs — GitHub Pages の site/base/output 設定を置く新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/tsconfig.json — Astro の標準構成に合わせる新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/src/layouts/BaseLayout.astro — 共有 HTML 骨格と meta 設定をまとめる新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/src/components/Header.astro — 上部ナビゲーションを置く新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/src/components/Footer.astro — 公式サイト導線や補足を置く新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/src/styles/global.css — 阿部寛サイト風の最小スタイルを定義する新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/src/pages/index.astro — サイトの入口。概要と各ページへの導線を配置する新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/src/pages/about/index.astro — 学校概要ページの新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/src/pages/learning/index.astro — 学びやカリキュラムの紹介ページの新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/src/pages/admissions-access/index.astro — 入試情報導線とアクセス情報をまとめる新規作成候補。
- /workspaces/ghcp-school-intro-kosuke/.github/workflows/deploy.yml — GitHub Pages 自動デプロイ用の新規作成候補。

**Verification**
1. npm install 後に npm run build を実行し、Astro が static 出力できることを確認する。
2. npm run preview または npm run dev で起動し、/ghcp-school-intro-kosuke/ 配下を想定した内部リンクとアセット参照が崩れないことを確認する。
3. 4 ページ間のナビゲーション、外部リンク、公式サイト導線がすべて有効であることを確認する。
4. モバイル幅で本文が横スクロールしないこと、見出しと本文の可読性が保たれることを確認する。
5. GitHub Actions の workflow 設定後、Pages ソースが GitHub Actions 前提で問題ないかを確認する。

**Decisions**
- 公開先はリポジトリ配下の GitHub Pages とし、base は /ghcp-school-intro-kosuke/ を前提にする。
- デザインは阿部寛サイトにかなり寄せるが、現代ブラウザでの可読性とレスポンシブ性は確保する。
- 素材なし前提のため、画像カルーセルやヒーロー画像は対象外とする。
- ページ構成は トップ / 学校概要 / 学び / 入試・アクセス の 4 ページを含める。
- 主情報源は神山まるごと高専の公式サイトとし、公式 SNS やニュース記事の取り込みは今回の基本スコープ外とする。

**Further Considerations**
1. 公式情報の要約範囲は学校紹介レベルに留めるのが安全。募集要項の細かな数値や日程まで載せる場合は更新頻度が上がるため、概要だけ載せて公式ページへリンクする構成がよい。
2. 阿部寛サイト風の雰囲気を優先しても、見出し階層と余白だけは最低限整理した方が読みやすい。完全再現より、軽量さと可読性を両立する方向を推奨する。
3. 将来ページ追加を見越すなら、ナビ項目と外部リンクのみ data 化しておくと拡張しやすい.
