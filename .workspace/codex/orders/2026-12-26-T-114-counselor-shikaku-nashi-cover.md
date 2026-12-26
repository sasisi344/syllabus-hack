# 指示書: カウンセラーの資格の記事の個別カバー

- サイト: シラバスハック（作業場所 `C:\Users\sasis\344blog\.wt\syllabus-hack-counselor`。元の `syllabus-hack/` には書き込まない）
- 元: T-114
- 種別: 画像
- 期限: 2026-12-26

## ゴール

次の1枚を作る。

| ID | 保存先 | 記事 |
|---|---|---|
| cover | `src/data/post/career/counselor-shikaku-nashi/cover.jpg` | カウンセラーは資格なしでもなれる？求人・開業・名乗り方で変わる条件 |

記事の主題は「名乗るだけなら自由だが、雇われる入口では資格を確かめられる。やりたいことで入口が変わる」。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.agents/image_rules.md`
- `.workspace/codex/image-style.md`

## 画像

- 画像: 許可（344blog の共通ルール、2026-11-06・2026-11-27 ユーザー決定。記事の検収済み）
- 手段: 組み込みの `image_gen`
- 左に、向かい合う2つの吹き出しのアイコンを1つ置く（相談）。右に、ドアのアイコンを上下に2つ置く。上のドアは開いている。下のドアは閉じていて、横に名札（IDカード）のアイコンが1つある。名札の中は無地にする
- 吹き出しから Terminal Green の実線が1本伸び、途中で2本に分かれて、2つのドアにつながる
- 余白を広く取り、アイコンは大きく少なく
- `.agents/image_rules.md` §4 のスタイル修飾子とネガティブプロンプトを付ける。背景は Deep Navy の単色、アイコンは白、差し色は Terminal Green だけ
- 文字・数字・人の顔・ロゴ・透かしは入れない
- 16:9、1200×675 の JPEG。寸法はスクリプトで合わせ、引き伸ばさない

## 完了条件

- `cover.jpg` が保存先にあり、`view_image` で上の条件を確かめた
- 報告書を `.workspace/codex/reports/2026-12-26-T-114-counselor-shikaku-nashi-cover.md` に書く（寸法・手段・作り直しの回数・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
