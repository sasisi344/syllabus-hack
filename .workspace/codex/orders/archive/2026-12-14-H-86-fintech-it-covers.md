# 指示書: H-86 金融IT検定の新規記事3本のカバー画像

- サイト: シラバスハック（`C:\Users\sasis\344blog\syllabus-hack`）
- タスク: hq:H-86（金融IT検定のクラスタ）
- 種別: 画像
- 期限: 2026-12-15（公開日）
- 作業ブランチ: `h86-fintech-it`（いまチェックアウトしているブランチのまま作業する。ブランチを切り替えない）

## ゴール

金融IT検定の新規記事3本に、個別のカバー画像 `cover.jpg` を作って各記事の Page Bundle に置く。記事本文は CC が書いて検収する。

## 読むルール（作業の前にすべて開く）

- 常設部 `.workspace/codex/order-base.md` の §1「画像を作る作業すべて」の行
- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.agents/image_rules.md`（§1 ファイル仕様、§2 デザイン制約、§3 テーマ、§4 プロンプト構造のスタイル修飾子とネガティブプロンプト）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06。この回の作成はユーザー指示 2026-12-14）
- 読む: `.workspace/codex/image-style.md`
- 手段: `hq/.workspace/task/org/codex-imagegen.md` に従う（`image_gen` が基本。使えないときだけサイトの API スクリプト）

## 対象

| 保存先（サイトのルートから） | 記事 | 主役（記事の主題） |
|---|---|---|
| `src/data/post/method/fintech-it-mondaishu/cover.jpg`（今は仮の画像。上書きしてよい） | 金融IT検定の過去問・問題集は？練習問題11問 | 4つの選択肢を示す4つの四角いボタン（1つだけ緑のチェック）と、その奥に銀行の建物のアイコンと回路の線。問題に挑戦する感じ |
| `src/data/post/method/fintech-it-benkyou-houhou/cover.jpg` | 金融IT検定の勉強方法と勉強時間 | 開いた本（テキスト）→ チェックリスト → 銀行の建物のアイコンへと、左から右へ3段の矢印でつながる学習の順番。手前に小さな時計 |
| `src/data/post/trend/fintech-it-chukyu/cover.jpg` | 金融IT検定の中級 | 2段の階段。下の段に小さな銀行アイコンとチェック（初級）、上の段に人の集まりを示す丸いアイコン3つと会話の吹き出しの形（ワークショップ）。上の段へ緑の矢印 |

- 3枚とも、`.agents/image_rules.md` §4 のスタイル修飾子とネガティブプロンプトを付ける。背景は Deep Indigo／Navy／Charcoal のどれか、差し色は Terminal Green
- 文字・数字・人の顔は入れない（「初級」「中級」も文字で入れない）
- 16:9、JPEG、ファイル名 `cover.jpg`。既定の生成先に置いたままにせず、上の保存先にコピーする

## 完了条件

- [ ] 3つの保存先に `cover.jpg` がある（16:9、JPEG）
- [ ] 画像に文字・数字・顔がない（`view_image` で1枚ずつ確かめた）
- [ ] 報告書 `.workspace/codex/reports/2026-12-14-H-86-fintech-it-covers.md` に、3枚のプロンプト・手段（`image_gen` か `API（理由）`）・確かめた結果を書いた

## 禁止事項（この作業に固有のもの）

- 記事の `index.md` は変えない（CC が書いている途中）
- 上の3つの保存先のほかに画像を置かない・既存の画像を変えない
- ブランチを切り替えない・コミットしない
