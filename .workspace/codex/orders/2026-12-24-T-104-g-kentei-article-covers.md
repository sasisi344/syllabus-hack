# 指示書: G検定の新規記事3本の個別カバー

- サイト: シラバスハック（作業場所 `C:\Users\sasis\344blog\syllabus-hack`）
- 元: T-104（T-105c の記事3本）
- 種別: 画像
- 期限: 2026-12-24

## ゴール

次の3枚を作る。入口記事のカバー（`src/data/post/method/g-kentei-study-start/cover.jpg`。変えない）と同じシリーズに見せる。

| ID | 保存先 | 記事 |
|---|---|---|
| cover-1 | `src/data/post/method/g-kentei-calculation-problems/cover.jpg` | G検定の計算問題は捨てていい？ |
| cover-2 | `src/data/post/method/g-kentei-time-management/cover.jpg` | G検定で時間が足りない人へ |
| cover-3 | `src/data/post/method/g-kentei-online-vs-onsite/cover.jpg` | G検定はオンラインと会場のどっちがいい？ |

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.agents/image_rules.md`
- `.workspace/codex/image-style.md`

## 画像

- 画像: 許可（ユーザー指示 2026-11-06。記事の検収済み）
- 手段: 組み込みの `image_gen`。1枚ずつ別の呼び出しで作る
- cover-1: 左に大きな割り算の記号（横線と、上下の丸い点）。右へ3本の細い線が伸び、縦に並んだ同じ大きさの3つの箱につながる。いちばん上の箱だけ Terminal Green で中にチェック、真ん中の箱は開いた本、下の箱は空で点線の枠
- cover-2: 左に大きな丸い時計（目盛りは4本だけ、数字なし）。右に、短い横棒が縦に並んだ問題の列。列は細い線で4つに区切られ、上の区切りの1つだけ Terminal Green
- cover-3: 中央の細い縦線で左右に分ける。左は家の形の中に机とノートPC、右は建物の形の中に机と椅子。2つは同じ大きさ。上の中央に、左右の両方へ線がつながる Terminal Green の証書のアイコンを1つ
- 余白を広く取り、アイコンは大きく少なく
- `.agents/image_rules.md` §4 のスタイル修飾子とネガティブプロンプトを付ける。背景は Deep Navy の単色、アイコンは白、差し色は Terminal Green だけ
- 文字・数字・人の顔・ロゴ・透かしは入れない
- 16:9、1200×675 の JPEG。寸法はスクリプトで合わせ、引き伸ばさない

## 完了条件

- 3枚の `cover.jpg` が保存先にあり、`view_image` で上の条件を確かめた
- 報告書を `.workspace/codex/reports/2026-12-24-T-104-g-kentei-article-covers.md` に書く（寸法・手段・作り直しの回数・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
