# 指示書: H-87 金融生成AIベーシックの記事3本のカバー画像

- サイト: シラバスハック（`C:\Users\sasis\344blog\syllabus-hack`）
- タスク: hq:H-87（金融生成AIベーシックの親＋子2本）
- 種別: 画像
- 期限: 2026-12-15（記事の公開に合わせる）
- 保存先: git と作業ツリーには触らない。画像は `C:\Users\sasis\344blog\syllabus-hack\.workspace\codex\outputs\` に下の名前で置く（記事のフォルダへは CC がコピーする）

## ゴール

3本の記事に、それぞれ見分けのつく個別のカバー画像を作る。

## 読むルール（作業の前にすべて開く）

- 常設部 `.workspace/codex/order-base.md` の §1「画像を作る作業すべて」の行
- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.agents/image_rules.md`（§1〜§4）、`.workspace/codex/image-style.md`

## 画像

- 画像: 許可（ユーザー指示 2026-11-06。記事はユーザー指示 2026-12-15「3本書いて公開まで」）
- 手段: 組み込みの `image_gen`。使えないときは止めて報告する（API スクリプトは使わない）

| ファイル名 | 記事 | 主役（記事の主題） |
|---|---|---|
| `h87-kinzai-genai-basic.jpg` | 金融生成AIベーシックの難易度・合格率・試験日と配点 | 大きな半円のゲージ（目盛りだけ。針は緑で、やや右寄り）。中央下に銀行の建物と、回路の線つきの AI チップ。難しさの見当をつける感じ |
| `h87-kinzai-genai-basic-benkyou-houhou.jpg` | 勉強方法と勉強時間 | 開いた問題集（チェックの四角が並ぶ。1つだけ緑のチェック）→ 矢印 → 書類と盾（法令・リスクの資料）。横に数字のない時計。順番に進む感じ |
| `h87-kinzai-genai-basic-vs-genai-passport.jpg` | 生成AIパスポートとの違い | 左に銀行の建物とチップのカード、右に手帳（パスポート風。紋章や文字なし）とチップのカード。間に緑の縦の仕切り線。似た2つを見比べる感じ |

- `.agents/image_rules.md` §4 のスタイル修飾子とネガティブプロンプトを付ける。背景は Deep Indigo／Navy／Charcoal、アイコンは白、差し色は Terminal Green を1か所だけ
- 文字・数字・ロゴ・人の顔は入れない（「AI」も文字で入れない）
- 16:9、1600×900、JPEG

## 完了条件

- [ ] 3枚が保存先にある（16:9、JPEG）
- [ ] `view_image` で、文字・数字・顔がないことを確かめた
- [ ] 報告書 `C:\Users\sasis\344blog\syllabus-hack\.workspace\codex\outputs\2026-12-15-H-87-cluster-covers.md` に、プロンプト・手段・確かめた結果を書いた

## 禁止事項（この作業に固有のもの）

- 上の保存先のほかに書き込まない。git を使わない・コミットしない
