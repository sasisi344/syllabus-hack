# TOPデザインモック：資格の辞書をめくる

- 作業日: 2026-11-14
- 依頼: このチャットのユーザー指示。今回は方向性を確認する静止画像モック。
- 参照元: https://i.pinimg.com/1200x/87/8f/a3/878fa3d055dbe9252fb7740360a796f7.jpg
- 参照画像: `reference-pinterest.jpg`（検討用。サイトには配信しない。作者・利用許諾は未確認）
- 制作物: `top-dictionary-mock-v1.png`（PCとスマホの構成案）
- 生成プロンプト: `prompt-v1.txt`

## ユーザーの要望

資格試験のナレッジを辞書に見立て、TOPだけにページをめくるカルーセルを置く。スマホでは左右スワイプで資格を選ぶ。ThreadsなどSNSから訪れた人に、印象と遊び心のある動的なLPを届ける。記事は検索流入を主とし、同じアニメーションを載せない。

## 今回の構図

参照画像から大きな余白、中央が大きく見える横並び、上下の段差、下段の編集的な情報配置を取り入れる。旅行写真は使わず、資格ごとの色付きインデックスと辞書の見開きへ置き換える。白〜紙色を土台に、ネイビーの文字とターミナルグリーンを使う。静止画は見た目の検討用で、動作検証済みを意味しない。

見開き左ページは資格の見出しとシンプルな図柄、右ページは資格への入口とCTA。両側に次・前のページを見せ、めくれることを伝える。ITパスポート、G検定、日商簿記などの名称は `src/data/cert-hubs.ts` を参照。合格率、試験日程、対応記事数などの未確認の数値は載せない。

## 動きの意図（今後の試作で検証）

- PC: 矢印・ドラッグで資格が切り替わり、辞書のページが中央の綴じ目を軸にめくれる。
- スマホ: 縦スクロールを保った左右スワイプ。選択中の見開きを主役にし、隣の紙端を見せる。
- 資格の選択後: 明示的な「この資格を開く」ボタンから既存の資格Hubへ進む。
- 資格一覧・検索も入口として残す。自動再生の有無と動きの強さは未決定。
- 実装時にキーボード操作、動きの軽減設定、表示速度、狭い画面での可読性を確かめる。

## 作業範囲

サイト本体、記事、設定、タスク管理ファイルは変更しない。生成物と検討記録のみ。このフォルダを以降の関連アイテムの保存先とする。


## 実装・微調整（2026-11-14）

ユーザーの続けての依頼により、静止モックからTOPの実装まで作業範囲を拡張した。

- TOP: `src/pages/index.astro`、辞書: `src/components/home/QualificationDictionary.astro`。
- 大分類は IT（IPA）／AI・データ／ビジネス／クラウド／設備・施工。
- 分類のタブで対象を切り替え、その分類内の資格を矢印・スワイプ・ドラッグ・キーボードでめくる。ドロップダウンから資格を直接選択できる。
- 「他のも見る」は既存の `/certifications/#分類slug` へ移動する。個別資格は既存Hub、または既存の高度試験ガイド内の該当見出しへ進む。
- 共有フッターとTOP下部の一覧は、各分類につき資格5件まで＋「他のも見る」。共有フッターの変更は全ページに反映する。記事にカルーセルは追加しない。
- IPAは既存ガイドに載っている個別試験と新試験（仮称）の入口へ展開。新制度の詳細は既存記事に任せる。
- 画像モックを背景に使わず、本文・リンク・図柄をHTML/CSS/SVGで実装。自動再生なし。OSの動きを減らす設定に対応。
- 開発サーバー: http://127.0.0.1:4321/ （ユーザーによる確認用に継続稼働）。
- 動作確認: `verify-browser.mjs`、結果: `browser-refinement-checks.json`。
- 実装後画像: `refined-desktop-1440.png`、`refined-mobile-390.png`、`refined-mobile-320-long-name.png`、`refined-mobile-dark-320.png`。
- ビルドログ: `build-refinement.log`。公開・コミットは行っていない。


## スワイプ修正（2026-11-14）

右ページのリンク上からスワイプを始めると認識しない不具合を修正。リンクを除外せず、横移動が確定してから捕捉し、スワイプ後の誤クリックを抑える。左右の表紙・リンク・CTA上のタッチ操作、左右のマウスドラッグ、通常タップと縦操作を `verify-swipe.mjs` で確認。結果は `browser-swipe-checks.json`、修正前の再現結果は `browser-swipe-before.json`、最終ビルドは `build-swipe.log`。


## 記事検索（2026-11-14）

TOPデザイン完了後のユーザー依頼により、メニューのカテゴリの左に記事検索フォームを追加。TOPと共通ヘッダーに配置し、`/search/?q=キーワード` で検索結果を表示する。公開中の記事のタイトル・概要・本文・タグ・カテゴリを対象に、複数語で絞り込める。下書き・編集用コメントは対象外。コース本文・問題データは今回の索引には含まない。

- 確認スクリプト: `verify-search.mjs`
- 確認結果: `browser-search-checks.json`（23項目）
- 確認画像: `search-home-desktop.png`、`search-home-mobile-390.png`、`search-results-desktop.png`、`search-results-mobile-390.png`、`search-results-mobile-dark.png`、`search-article-desktop.png`、`search-menu-mobile-390.png`
- ビルド: `build-search.log`
- 公開・コミットなし。開発サーバーで確認可能。


## 共通ページのデザイン統一（2026-11-14）

TOPを基本型に、共通ヘッダー・フッター・記事・About・資格一覧・記事一覧・法務ページなどの配色、見出し、余白を調整した。記事本文は読みやすいサンセリフを保ち、見出しを明朝体、区切りを細いグリーンの線に統一。Aboutは既存の文章・プロフィールを保ち、写真中心の導入を文字と本の静止モチーフに変更。辞書カルーセルはTOPだけ。

- 共通スタイル: `src/assets/styles/editorial.css`
- 確認スクリプト: `verify-unified-design.mjs`（`--anchors` は目次移動だけを確認）
- 確認結果: `browser-unified-design-checks.json`（50項目）、`browser-anchor-checks.json`（2項目）
- 確認画像: `unified-*.png`
- 旧本文の比較用控え: `article-before-unified.html`
- 最終ビルド: `build-unified-design.log`
- 反映先: 開発サーバーのみ。コミット・公開なし。


## コード・引用ブロック（2026-11-15）

コードはネイビーの背景と常時表示のコピー用ツールバー、引用は紙色の背景とグリーンの左線に統一。コピーは元のテキストと改行を保ち、成功/失敗を表示する。初回表示・Astroの画面遷移後・記事・コースに対応し、図用の非表示ソースは除外。

- 実装: `src/components/common/CodeBlockTools.astro`、`src/assets/styles/editorial.css`
- 確認: `verify-code-blocks.mjs`、`browser-code-block-checks.json`（25項目成功）
- 画像: `code-block-*.png`、`quote-block-desktop.png`（成功/失敗状態の表示も含む）
- ビルド: `build-code-blocks.log`（891ページ成功）
- コピー内容の確認はテスト用の書込先で行い、OSの既存クリップボードは上書きしていない。


## 本番反映完了（2026-11-15）

ユーザーのローカル確認完了・本番反映指示を受け、ソース24ファイルをmainへ反映した。

- 本番: https://syllabushack.com/
- コミット: `4c0522f43599a5ac0072a9866ec09869bc0e9209`
- GitHub Actions: https://github.com/sasisi344/syllabus-hack/actions/runs/43610046409 （ビルド・FTP公開成功）
- 本番確認スクリプト: `verify-production.mjs`
- 本番確認結果: `production/production-checks.json`（24項目成功）
- 本番確認画像: `production/*.png`
- 詳細報告: `.workspace/codex/reports/2026-11-15-design-production-deploy.md`
- ソースのみをコミット。作業用画像・プロファイル・既存の未整理差分は公開に含めていない。
