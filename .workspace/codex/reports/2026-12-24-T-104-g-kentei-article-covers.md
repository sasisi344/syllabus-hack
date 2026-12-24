# T-104 G検定の記事カバー制作報告

- 指示書: orders/2026-12-24-T-104-g-kentei-article-covers.md
- 状態: 完了

## 画像

| ID | 記事・構図 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|
| cover-1 | 計算問題。割り算記号と3つの箱 | `src/data/post/method/g-kentei-calculation-problems/cover.jpg` | 1200×675 JPEG | 組み込み image_gen | 0回 | 生成・確認済み |
| cover-2 | 時間配分。目盛り4本の時計と4区画の問題列 | `src/data/post/method/g-kentei-time-management/cover.jpg` | 1200×675 JPEG | 組み込み image_gen | 0回 | 生成・確認済み |
| cover-3 | 受験方式。自宅と会場を証書でつないだ比較 | `src/data/post/method/g-kentei-online-vs-onsite/cover.jpg` | 1200×675 JPEG | 組み込み image_gen | 1回（会場側の接続線を修正） | 生成・確認済み |

## 確認

- 2026-12-24に指示書の構図と入口記事 `src/data/post/method/g-kentei-study-start/cover.jpg` を確認し、紺の背景、白いピクトグラム、緑の差し色を3枚でそろえた。
- PowerShell と System.Drawing で原画像（1672×941 PNG）の縦横比を維持したまま中央を切り出し、1200×675のJPEGに変換した。保存後に再度開いて形式と寸法を検証した。
- `view_image` で保存後の3枚を確認した。cover-1 は3本の接続線と各箱の内容、cover-2 は時計の目盛り4本と問題列の4区画、cover-3 は自宅と会場の机・機器および証書から両方への接続を確認した。3枚とも文字・数字・顔・ロゴ・透かしの混入なし。
- 対象3本の記事の `image` が指定の保存先を参照していることを確認した。作業範囲は画像3枚とこの報告書。コミット・ビルドは未実施。

## 止めた箇所

なし。

## 最終プロンプト

### cover-1

```text
Use case: infographic-diagram
Asset type: wordless Syllabus Hack G Kentei article cover
Input image: existing series cover, style and palette reference only.
Style: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Palette: perfectly flat Deep Navy (#0C1E2A) background; white icons; Terminal Green (#25D374) as the sole accent. Match the reference's simple white silhouettes and clean thin connectors.
Framing: wide 16:9. Center the group comfortably with broad uninterrupted navy margins. Use few large icons. Keep all artwork clear of the edges.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numerals, logos, watermarks, shadows, textures, extra objects.
Composition: On the left, a large white division pictogram, exactly a horizontal bar with a round dot above and below. From the right side of its horizontal bar, exactly three thin white connectors fan out to the left edges of three equally sized rectangular boxes stacked vertically at right, one connector per box. The top box has a solid Terminal Green fill and contains a simple white checkmark. The middle box has a white outline surrounding a white open-book icon. The bottom box has a dashed white outline and a completely empty navy interior.
```

### cover-2

```text
Use case: infographic-diagram
Asset type: wordless Syllabus Hack G Kentei article cover
Input image: existing series cover, style and palette reference only.
Style: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Palette: perfectly flat Deep Navy (#0C1E2A) background; white icons; Terminal Green (#25D374) as the sole accent. Match the reference's simple white silhouettes and clean thin connectors.
Framing: wide 16:9. Center the group comfortably with broad uninterrupted navy margins. Use few large icons. Keep all artwork clear of the edges.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numerals, logos, watermarks, shadows, textures, extra objects.
Composition: On the left, a large white round analog clock outlined in white with two simple white hands and exactly four short hour ticks at top, right, bottom and left, with no other marks. On the right, one vertical list of short solid white horizontal bars as abstract exam questions. Exactly three thin horizontal rules divide the list into four equal stacked sections, with two short white bars in each section. Only the uppermost dividing rule is Terminal Green. The lower two dividing rules are white. Dividing rules are longer and thinner than the question bars.
```

### cover-3

```text
Use case: infographic-diagram
Asset type: wordless Syllabus Hack G Kentei article cover
Input image: existing series cover, style and palette reference only.
Style: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Palette: perfectly flat Deep Navy (#0C1E2A) background; white icons; Terminal Green (#25D374) as the sole accent. Match the reference's simple white silhouettes and clean thin connectors.
Framing: wide 16:9. Center the group comfortably with broad uninterrupted navy margins. Use few large icons. Keep all artwork clear of the edges.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numerals, logos, watermarks, shadows, textures, extra objects.
Composition: A single short thin white center vertical divider separates two equal-sized pictograms. Left: simple white outline of a house enclosing a desk and an open laptop sitting on that desk. Right: simple white outline of a rectangular exam building enclosing a desk and a clearly distinct chair. Both pictograms have the same visual scale and baseline. Above the divider, center one Terminal Green certificate pictogram with a simple seal and a blank face. Two thin white connector lines extend from the certificate, one to the top of the house, and one to the top of the exam building.
Make both white connector paths visibly continuous, in direct contact with the certificate and the roof outlines. Use a flat-roofed exam building without a flag or pole. The house and exam building are the same overall width and height.
```
