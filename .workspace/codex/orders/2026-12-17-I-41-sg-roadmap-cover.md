# 指示書: SG 初心者ロードマップの個別カバー1枚

- サイト: シラバスハック（作業場所 `C:\Users\sasis\344blog\syllabus-hack`）
- 元: inbox I-41（記事に科目Bの FAQ を足して公開する回）
- 種別: 画像
- 期限: 2026-12-17

## ゴール

`src/data/post/method/sg-beginner-roadmap/cover.jpg` を1枚作る。記事は「情報セキュリティマネジメント試験は未経験だと難しい？」。今は共通カバーを使っている。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.agents/image_rules.md`
- `.workspace/codex/image-style.md`

## 画像

- 画像: 許可（ユーザー指示 2026-12-17）
- 手段: 組み込みの `image_gen`
- 主役: 錠前の入った盾のアイコン。その手前から盾へ、緩やかな上り道（3つの段）が続き、道の途中に封筒（不審なメール）と鍵のアイコンが1つずつ。余白を広く取り、アイコンは大きく少なく
- `.agents/image_rules.md` §4 のスタイル修飾子とネガティブプロンプトを付ける。背景は Deep Navy の単色、アイコンは白、差し色は Terminal Green
- 文字・数字・人の顔・ロゴは入れない
- 16:9、1200×675 の JPEG。既定の生成先に置いたままにせず、保存先にコピーする

## 完了条件

- `cover.jpg` が保存先にあり、`view_image` で上の条件を確かめた
- 報告書を `.workspace/codex/reports/2026-12-17-I-41-sg-roadmap-cover.md` に書く（寸法・手段・最終のプロンプト）
- 記事の `index.md` は CC が直す。画像と報告書のほかは変えない。コミット・ビルドはしない
