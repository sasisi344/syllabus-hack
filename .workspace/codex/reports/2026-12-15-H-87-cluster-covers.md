# H-87 金融生成AIベーシック関連3記事のカバー画像報告

- 指示書　`orders/2026-12-15-H-87-cluster-covers.md`
- 状態　完了

## 画像

| 記事 | 保存先 | 主役と構図 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|
| 難易度・試験概要 | `.workspace/codex/outputs/h87-kinzai-genai-basic.jpg` | 半円ゲージの下に銀行と回路付きチップ | 1600 × 900 px、16:9、JPEG | `image_gen` | 1回（チップの回路を明確化） | 生成済み |
| 勉強方法・勉強時間 | `.workspace/codex/outputs/h87-kinzai-genai-basic-benkyou-houhou.jpg` | 開いた問題集から書類と盾へ進む矢印と時計 | 1600 × 900 px、16:9、JPEG | `image_gen` | 0回 | 生成済み |
| 生成AIパスポートとの比較 | `.workspace/codex/outputs/h87-kinzai-genai-basic-vs-genai-passport.jpg` | 銀行と無地の手帳を左右に並べ、同型のチップカードを添える構図 | 1600 × 900 px、16:9、JPEG | `image_gen` | 0回 | 生成済み |

## 確認

- Codex 組み込みの `image_gen` で、記事ごとに個別に生成した。元画像（1672 × 941 px）を Pillow で中央基準に16:9へ整え、1600 × 900 px の JPEG として保存した。保存後に Pillow で3枚の形式と寸法を検証した。
- 最終JPEGを1枚ずつ `view_image` で開き、文字・数字・ロゴ・人物の顔・透かしがないこと、濃紺の背景に白いピクトグラムがあり、緑の差し色が各1か所であることを目視確認した。
- 難易度は緑の針がわずかに右を指す半円ゲージと銀行・チップ、勉強方法は緑のチェックが1つ入った問題集と矢印・書類・盾・数字のない時計、比較は銀行と無地の手帳にそれぞれチップカードを添え、中央を緑の縦線で区切った構図を確認した。

## 使用したプロンプト

### h87-kinzai-genai-basic.jpg

```text
Use case: stylized-concept
Asset type: Syllabus Hack editorial cover for understanding a finance-focused generative AI exam's difficulty and format.
Primary request: Convey sizing up an exam at a glance with a bold analog gauge.
Subject: A dominant white semicircular gauge with evenly spaced short white tick marks only. A single Terminal Green needle points slightly right of vertical, around one o'clock. Center two smaller, distinct white pictograms below the gauge: a columned bank building with a blank pediment and a square microchip with an empty core and a few clearly visible circuit-board traces that branch out from its edges, turn at angles, and end in small round terminals.
Composition/framing: Wide landscape, centered icon group, clear silhouette hierarchy. Keep the complete composition comfortably inside the central area with broad empty navy margins for the site title overlay and crop safety.
Constraints: The needle is the only green shape. Keep the semicircle blank aside from ticks and needle. Leave all surfaces completely unlettered, including the chip and bank.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Lighting/mood: Calm and precise, with the clean geometry of a digital blueprint.
Color palette: Flat deep navy (#111C35) background, white (#F5F8FC) icons, and Terminal Green (#43EA86) in exactly one place as specified.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, digits, numerals, logos, emblems, signatures, watermarks, and decorative pseudo-writing.
```

### h87-kinzai-genai-basic-benkyou-houhou.jpg

```text
Use case: stylized-concept
Asset type: Syllabus Hack editorial cover for study methods and study time for a finance-focused generative AI exam.
Primary request: Convey a simple study progression from practice questions to reading rules and risk material, with time as a secondary visual cue.
Subject: On the left, a large open white workbook. Its pages show a neat row of square checkboxes and only one Terminal Green check mark inside one box. In the middle, one clear white right-facing arrow. On the right, a white stack of blank documents paired with a simple white shield. Beside that group, a small white analog clock with two hands and an entirely unnumbered dial.
Composition/framing: A single left-to-right sequence, wide landscape, with the open workbook and document-shield group clearly separated by the arrow. Keep the clock visually secondary. Keep broad empty navy margins for the site title overlay and crop safety.
Constraints: The single check mark is the only green shape. The workbook contains only boxes and the check. The document faces are blank. The clock uses hands and simple ticks only, with zero numerals. No symbols inside the shield.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Lighting/mood: Calm and precise, with the clean geometry of a digital blueprint.
Color palette: Flat deep navy (#111C35) background, white (#F5F8FC) icons, and Terminal Green (#43EA86) in exactly one place as specified.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, digits, numerals, logos, emblems, signatures, watermarks, and decorative pseudo-writing.
```

### h87-kinzai-genai-basic-vs-genai-passport.jpg

```text
Use case: stylized-concept
Asset type: Syllabus Hack editorial cover comparing two exams, one for generative AI in finance and one for general generative AI literacy.
Primary request: Make the shared and differing features of two qualifications immediately comparable through matching pairs of pictograms.
Subject: On the left, one white classical bank building with a plain pediment and one rectangular white-outline card containing a simple microchip pictogram. On the right, one white closed passport-like pocket booklet with a spine and a small visible page edge, plus an identical chip card. The entire front of the closed booklet is empty and unmarked. Put one straight, thin vertical Terminal Green divider between the groups.
Composition/framing: Balanced side-by-side comparison on one wide landscape canvas. Give the bank and booklet equal visual weight and align the chip cards at the same height. Keep broad empty navy margins for the site title overlay and crop safety.
Constraints: The divider is the only green shape. No badge, crest, globe, or inscription on the booklet. The chip cards contain only simple circuit geometry, with no lettering or digits. No panel labels.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Lighting/mood: Calm and precise, with the clean geometry of a digital blueprint.
Color palette: Flat deep navy (#111C35) background, white (#F5F8FC) icons, and Terminal Green (#43EA86) in exactly one place as specified.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, digits, numerals, logos, emblems, signatures, watermarks, and decorative pseudo-writing.
```
