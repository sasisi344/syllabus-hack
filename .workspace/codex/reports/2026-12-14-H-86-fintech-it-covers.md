# H-86 金融IT検定の新規記事3本のカバー画像 報告

- 指示書 `orders/2026-12-14-H-86-fintech-it-covers.md`
- 状態 完了

## やったこと

- `src/data/post/method/fintech-it-mondaishu/cover.jpg` を仮画像から差し替えた。
- `src/data/post/method/fintech-it-benkyou-houhou/cover.jpg` を作成した。
- `src/data/post/trend/fintech-it-chukyu/cover.jpg` を作成した。

## 確認

- Pillow で3つの保存先を開き直し、すべて JPEG・1600×900（16:9）であることを確認した。
- 保存した3枚を `view_image` で1枚ずつ開き、主題、構図、配色を確認した。文字・数字・人の顔は3枚とも入っていなかった。
- 構図の出典は指示書の「対象」。確認日は2026-12-14。
- サイトのビルドは CC の検収で実施する。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| fintech-it-mondaishu | カバー | 記事カバー | 4つの四角い選択肢（1つに緑のチェック）、銀行、回路 | `src/data/post/method/fintech-it-mondaishu/cover.jpg` | 1600×900 JPEG | `image_gen` | 0回 | 保存・目視確認済み |
| fintech-it-benkyou-houhou | カバー | 記事カバー | 本からチェックリスト、銀行へ進む3段階と小さな時計 | `src/data/post/method/fintech-it-benkyou-houhou/cover.jpg` | 1600×900 JPEG | `image_gen` | 1回（時計を小さく調整） | 保存・目視確認済み |
| fintech-it-chukyu | カバー | 記事カバー | 下段の銀行とチェック、上段の丸3つと吹き出し、緑の上向き矢印 | `src/data/post/trend/fintech-it-chukyu/cover.jpg` | 1600×900 JPEG | `image_gen` | 0回 | 保存・目視確認済み |

## 生成プロンプト

### fintech-it-mondaishu

```text
Use case: stylized-concept
Asset type: wide Syllabus Hack article cover for the Financial IT certification series.
Primary request: Show the moment of choosing an answer in a financial IT practice question.
Scene/backdrop: uniform dark backdrop.
Subject: Four clearly visible square answer buttons in a precise two-by-two grid in the foreground. Exactly one button has a simple Terminal Green check mark and the other three are entirely blank. Behind the four buttons, place a smaller white classical bank-building icon and a few thin circuit traces with circular terminals. Keep the four buttons as the clear focal point.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Composition/framing: a single compact, balanced cluster with clear separation between icons. Keep all essential elements within the central crop-safe area, with generous clean perimeter space for the site’s title overlay.
Lighting/mood: crisp, calm digital learning aesthetic with flat fills and no shadows.
Color palette: Deep Indigo #171A35 background, white #FFFFFF pictograms, Terminal Green #39FF88 accents.
Text (verbatim): none.
Constraints: No visible typography, digits, labels, currency signs, or facial features anywhere. The bank pediment and all blank surfaces stay unmarked.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numerals, watermark, logos, extra text.
```

### fintech-it-benkyou-houhou

```text
Use case: stylized-concept
Asset type: wide Syllabus Hack article cover for the Financial IT certification series.
Primary request: Show the three-stage study path from textbook to practice checklist to banking concepts.
Scene/backdrop: uniform dark backdrop.
Subject: A left-to-right sequence of three distinct white pictograms: an open book with blank pages, a simple checklist of three square boxes with geometric checkmarks and short plain strokes, and a classical bank-building icon. Link the three stages with clear right-pointing Terminal Green arrows. Place a tiny, clearly secondary analog clock in the foreground just beneath the center checklist. Its diameter must be about one third of the checklist’s height. Give it only two hands, with no numerals or minute markings.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Composition/framing: a single compact, balanced cluster with clear separation between icons. Keep all essential elements within the central crop-safe area, with generous clean perimeter space for the site’s title overlay.
Lighting/mood: crisp, calm digital learning aesthetic with flat fills and no shadows.
Color palette: Navy #111D35 background, white #FFFFFF pictograms, Terminal Green #39FF88 accents.
Text (verbatim): none.
Constraints: No visible typography, digits, labels, currency signs, or facial features anywhere. The bank pediment and all blank surfaces stay unmarked.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numerals, watermark, logos, extra text.
```

### fintech-it-chukyu

```text
Use case: stylized-concept
Asset type: wide Syllabus Hack article cover for the Financial IT certification series.
Primary request: Show progress from the introductory level to a collaborative intermediate workshop.
Scene/backdrop: uniform dark backdrop.
Subject: One clear ascending staircase silhouette with exactly two levels and spacious horizontal treads. On the lower tread, place a small white classical bank icon and a green check. On the upper tread, place exactly three plain white filled circular participant markers, entirely featureless, and one empty speech bubble outline to suggest a workshop. A Terminal Green arrow clearly points upward from the lower level toward the upper level.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Composition/framing: a single compact, balanced cluster with clear separation between icons. Keep all essential elements within the central crop-safe area, with generous clean perimeter space for the site’s title overlay.
Lighting/mood: crisp, calm digital learning aesthetic with flat fills and no shadows.
Color palette: Charcoal #20262E background, white #FFFFFF pictograms, Terminal Green #39FF88 accents.
Text (verbatim): none.
Constraints: No visible typography, digits, labels, currency signs, or facial features anywhere. The bank pediment and all blank surfaces stay unmarked.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numerals, watermark, logos, extra text.
```
