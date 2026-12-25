# 指示書: AI業務支援士の記事の個別カバー

- サイト: シラバスハック（作業場所 `C:\Users\sasis\344blog\.wt\syllabus-hack-aiwp`。元の `syllabus-hack/` には書き込まない）
- 元: T-114
- 種別: 画像
- 期限: 2026-12-25

## ゴール

次の1枚を作る。

| ID | 保存先 | 記事 |
|---|---|---|
| cover | `src/data/post/trend/ai-gyoumu-shienshi/cover.jpg` | AI業務支援士は意味ない？会社に勧められた研修を受けるかの決め方 |

記事の主題は「研修で学ぶことを自分の仕事と照らし合わせ、2つ以上当てはまれば受ける価値がある」。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.agents/image_rules.md`
- `.workspace/codex/image-style.md`

## 画像

- 画像: 許可（ユーザー指示 2026-12-25。記事の検収済み）
- 手段: 組み込みの `image_gen`
- 左に、同じ大きさの3枚の角丸カードを縦に並べる。上から、封筒、棒グラフ、書類のアイコンを1つずつ入れる。右に、大きな開いた本のアイコンを1つ置く
- 上の2枚のカードから本へ、Terminal Green の実線がつながる。いちばん下のカードから本へは、白い点線が途中で切れている
- 余白を広く取り、アイコンは大きく少なく
- `.agents/image_rules.md` §4 のスタイル修飾子とネガティブプロンプトを付ける。背景は Deep Navy の単色、アイコンは白、差し色は Terminal Green だけ
- 文字・数字・人の顔・ロゴ・透かしは入れない
- 16:9、1200×675 の JPEG。寸法はスクリプトで合わせ、引き伸ばさない

## 完了条件

- `cover.jpg` が保存先にあり、`view_image` で上の条件を確かめた
- 報告書を `.workspace/codex/reports/2026-12-25-T-114-ai-gyoumu-shienshi-cover.md` に書く（寸法・手段・作り直しの回数・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
