# H-94 危険物甲種の新規記事2本のカバー画像 報告

- 指示書: orders/2026-12-16-H-94-kiken-kou-covers.md
- 状態: 完了

## やったこと

- `src/data/post/method/kikenbutsu-koushu-juken-shikaku/cover.jpg` を作成（受験資格）。
- `src/data/post/method/kikenbutsu-koushu-imi-nai/cover.jpg` を作成（資格を取る意味）。

## 確認

- 構図の出どころは指示書の「対象」。配色とスタイルは `.agents/image_rules.md` §1〜§4 および `.workspace/codex/image-style.md` を参照（2026-12-16）。
- Pillow で中央を基準に1600×900へ整え、JPEGに変換。両ファイルを再度デコードし、寸法・形式を確認した。
- 2枚とも、指定のモチーフ・点数・配色が揃い、文字・数字・人の顔・ロゴ・透かしの混入がないことを目視で確認した。
- ビルド・コミット未実施。

## 画像（サムネイルの段階）

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| kikenbutsu-koushu-juken-shikaku / cover | サムネイル | — | 学位帽・フラスコ・4枚重ねのカード・ヘルメットから延びる4本の道が、1つの門に集まる | `src/data/post/method/kikenbutsu-koushu-juken-shikaku/cover.jpg` | 1600×900、JPEG | image_gen | 0回 | 生成済み |
| kikenbutsu-koushu-imi-nai / cover | サムネイル | — | 炎のピクトグラムが付いた6本のドラム缶を、1枚の資格証が上から覆う | `src/data/post/method/kikenbutsu-koushu-imi-nai/cover.jpg` | 1600×900、JPEG | image_gen | 0回 | 生成済み |

## 止めた箇所（CC の判断が要るもの）

- なし。

## 改善提案

- なし。

## 最終プロンプト

### 受験資格

```text
Use case: stylized-concept
Asset type: Syllabus Hack educational article cover
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Color palette: solid deep navy (#11182E), clean white (#F6F8FF), and restrained Terminal Green (#4ADE80) accents only.
Lighting/mood: graphic, calm and precise, with crisp edges. Keep all important content inside the central 75% of the canvas with generous empty margins.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numbers, arrows with labels, logos, watermark, pseudo-writing.
Primary request: Show exactly four different routes converging at one shared gate. Place a single white open gateway at the upper center. Exactly four distinct simple roads fan out below it, clearly separated by navy space at their lower ends and meeting only near the gateway. At their four separate beginnings, show one unmistakable white pictogram each, left to right: a graduation mortarboard, a laboratory flask, a stack of exactly four offset cards with four plainly visible layers, and a construction hard hat. Each icon sits at the start of its own road. Use terminal-green strokes as accents along the roads and a small accent on the gate. No other roads, branches, icons or gates.
```

### 資格を取る意味

```text
Use case: stylized-concept
Asset type: Syllabus Hack educational article cover
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Color palette: solid deep navy (#11182E), clean white (#F6F8FF), and restrained Terminal Green (#4ADE80) accents only.
Lighting/mood: graphic, calm and precise, with crisp edges. Keep all important content inside the central 75% of the canvas with generous empty margins.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numbers, arrows with labels, logos, watermark, pseudo-writing.
Primary request: Show one oversized professional qualification credential spanning all six drums. Compose a single centered horizontal row of EXACTLY SIX individual equal-sized white industrial drum pictograms, evenly spaced with navy gaps and no second row, facing directly forward. Every drum has exactly one green flame pictogram on its front. Above the row, one oversized horizontal white certificate card spans from the far left drum to the far right drum like a single canopy, overlapping or nearly touching their top rims. Every drum must remain separately visible and countable below the card. Put one simple green seal emblem with a check mark on the card and keep its remaining surface entirely blank. No extra drums, flames outside the drums, other cards, or background props.
```
