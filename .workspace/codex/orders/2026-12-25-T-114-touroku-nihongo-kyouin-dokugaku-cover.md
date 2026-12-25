# 指示書: 登録日本語教員の独学の記事の個別カバー

- サイト: シラバスハック（作業場所 `C:\Users\sasis\344blog\.wt\syllabus-hack-nihongo`。元の `syllabus-hack/` には書き込まない）
- 元: T-114
- 種別: 画像
- 期限: 2026-12-25

## ゴール

次の1枚を作る。

| ID | 保存先 | 記事 |
|---|---|---|
| cover | `src/data/post/trend/touroku-nihongo-kyouin-dokugaku/cover.jpg` | 登録日本語教員は独学でなれる？試験ルートと養成機関ルートの選び方 |

記事の主題は「独学の道と、養成機関に通う道がある。どちらも最後は、対面の実践研修で教壇に立つ」。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.agents/image_rules.md`
- `.workspace/codex/image-style.md`

## 画像

- 画像: 許可（344blog の共通ルール、2026-11-06・2026-11-27 ユーザー決定。記事の検収済み）
- 手段: 組み込みの `image_gen`
- 左に、アイコンを上下に2つ置く。上は開いた本（独学）、下は学校の建物（養成機関）。右に、大きな黒板と教壇のアイコンを1つ置く。黒板の中は無地にする
- 本と学校のそれぞれから Terminal Green の実線が1本ずつ伸び、途中で1本に合わさって黒板につながる。本からの線の途中にだけ、白い小さな山のアイコンを1つ置く（基礎試験の難しさ）
- 余白を広く取り、アイコンは大きく少なく
- `.agents/image_rules.md` §4 のスタイル修飾子とネガティブプロンプトを付ける。背景は Deep Navy の単色、アイコンは白、差し色は Terminal Green だけ
- 文字・数字・人の顔・ロゴ・透かしは入れない
- 16:9、1200×675 の JPEG。寸法はスクリプトで合わせ、引き伸ばさない

## 完了条件

- `cover.jpg` が保存先にあり、`view_image` で上の条件を確かめた
- 報告書を `.workspace/codex/reports/2026-12-25-T-114-touroku-nihongo-kyouin-dokugaku-cover.md` に書く（寸法・手段・作り直しの回数・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
