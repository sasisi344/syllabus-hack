# T-114 カウンセラーの資格の記事の個別カバー 報告

- 指示書: `orders/2026-12-26-T-114-counselor-shikaku-nashi-cover.md`
- 状態: 完了

## やったこと

- `src/data/post/career/counselor-shikaku-nashi/cover.jpg` に記事用の個別カバーを作成した。
- この報告書に生成手段と検収結果を記録した。

## 確認

- Pillow の `ImageOps.fit` で生成元の 1672×941 PNG を中央基準で切り抜き、比率を保って 1200×675 に縮小した。保存後に Pillow で JPEG 形式と寸法を確認した（89,217 バイト）。
- `view_image` で保存後の JPEG を開き、左の吹き出し2つ、右上の開いたドア、右下の閉じたドアと無地の名札を確認した。緑の実線は吹き出しから2本に分かれて各ドアにつながっている。濃紺の背景に白いアイコンと緑の線を置き、周囲に余白がある。文字・数字・顔・ロゴ・透かしの混入は見当たらなかった。
- 構図の出どころは指示書と記事の導入（2026-12-26 確認）。記事の `image` は保存先と一致し、記事の SHA-256 は作業前後で一致した。
- 作業前後の `git status --short` を照合し、今回の追加が画像と報告書の2点であることを確認した。コミットとビルドは未実施。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 相談の仕事への入口が目的によって変わることを示す | `src/data/post/career/counselor-shikaku-nashi/cover.jpg` | 1200×675 JPEG（16:9） | 組み込み `image_gen` | 0回 | 生成・目視確認済み |

## 最終プロンプト

```text
Use case: infographic-diagram
Asset type: Syllabus Hack article cover about career routes for counselors.
Primary request: Show how one counseling interest leads to two entrances with different requirements, entirely through pictograms.
Scene/backdrop: A perfectly uniform solid Deep Navy background (#0F172A), extending to all edges.
Subject: At left center, one large counseling icon made of exactly two overlapping white speech bubbles facing one another, with tails pointing in opposite directions and blank interiors. At right, stack exactly two large white door icons in one vertical column. The top icon clearly shows an open door with its hinged white leaf swung aside and visible opening. The bottom icon shows a fully closed white door with a knob. Immediately to the right of the lower door only, place one small white outlined horizontal ID card, its interior completely plain navy and empty, with no marks of any kind.
Composition/framing: A wide 16:9 canvas. One solid Terminal Green line exits the right edge of the counseling icon at mid-height. It runs horizontally to a single T junction midway across, then branches up and down, with two horizontal tips that touch the left edges of the upper open door and lower closed door respectively. Both branches are solid, clean and easy to trace. A tidy single composition, large icons, generous blank space around all elements, and ample safe margins on every edge. Use consistent pictogram stroke weight and make the open and closed doors immediately distinguishable at thumbnail size.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Lighting/mood: Crisp, quiet editorial graphic, perfectly flat.
Color palette: Deep Navy #0F172A only for the uniform backdrop and negative space, white #FFFFFF for all icons, Terminal Green #4ADE80 for the branching line only.
Text (verbatim): none.
Constraints: Exactly one pair of bubbles, one branching connector, two stacked doors and one blank outlined ID card. The connector physically meets the icons. No embellishments.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numbers, logos, watermarks, texture, lighting effects, shadows, arrowheads, extra symbols, dotted lines, markings inside the bubbles or card.
```
