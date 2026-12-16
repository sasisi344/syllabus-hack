# 指示書: H-94 危険物甲種の新規記事2本のカバー画像

- サイト: シラバスハック（作業場所は、この指示書がある worktree `C:\Users\sasis\344blog\.wt\syllabus-wave2`。元の `syllabus-hack/` には書き込まない）
- タスク: hq:H-94
- 種別: 画像
- 期限: 2026-12-16

## ゴール

新規記事2本に、個別のカバー画像 `cover.jpg` を作って各記事の Page Bundle に置く。フォルダがまだない記事は、フォルダを作って `cover.jpg` だけを置く（記事本文は CC が書く。触らない）。

## 読むルール（作業の前にすべて開く）

- `.workspace/codex/order-base.md` の §1「画像を作る作業すべて」の行
- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.agents/image_rules.md`（§1〜§4）
- `.workspace/codex/image-style.md`

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）
- 手段: `image_gen` が基本

## 対象

| 保存先（worktree のルートから） | 主役（記事の主題） |
|---|---|
| `src/data/post/method/kikenbutsu-koushu-juken-shikaku/cover.jpg` | 1つの門へ向かう4本の道。道の始まりに、学位帽、フラスコ、4枚重ねのカード、ヘルメットのアイコンを1つずつ |
| `src/data/post/method/kikenbutsu-koushu-imi-nai/cover.jpg` | 炎のアイコンの付いたドラム缶が6本並び、その全部を1枚の大きな資格証のカードが上から覆う |

- `.agents/image_rules.md` §4 のスタイル修飾子とネガティブプロンプトを付ける。背景は Deep Indigo／Navy／Charcoal のどれか、差し色は Terminal Green
- 文字・数字・人の顔は入れない
- 16:9、JPEG、1600×900、ファイル名 `cover.jpg`。既定の生成先に置いたままにせず、上の保存先にコピーする

## 完了条件

- 2枚が保存先にあり、文字・数字・顔が入っていない
- 報告書を `.workspace/codex/reports/2026-12-16-H-94-kiken-kou-covers.md` に書く
- コミット・ビルドはしない。画像と報告書のほかのファイルは変えない
