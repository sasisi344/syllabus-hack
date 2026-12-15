# H-87 金融生成AIベーシックの練習問題 カバー画像報告

- 指示書　`.workspace/codex/orders/2026-12-15-H-87-kinzai-genai-cover.md`
- 状態　完了

## 画像

| ID | 種類 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|
| cover | サムネイル | `src/data/post/method/kinzai-genai-basic-mondaishu/cover.jpg`（CC が生成物をコピーして配置） | 1600 × 900 px、16:9、JPEG | 組み込みの `image_gen` | 0回 | 生成済み |

## 確認

- Pillow で生成画像を中央基準で16:9に整えてJPEGに変換し、保存後に形式と寸法を確認した。
- 最終JPEGを `view_image` で開き、紺色の背景に四角い選択肢が3つあり、中央だけに緑のチェックがあることを確認した。銀行、回路付きチップ、盾、天秤があり、文字・数字・人の顔は見当たらなかった。

## 使用プロンプト

```text
Use case: stylized-concept
Asset type: Syllabus Hack blog cover for a practice quiz on generative AI in finance.
Primary request: Show the moment of choosing an answer in a three-option practice quiz, with pictograms for banking, AI, risk, and compliance.
Subject: Exactly three large, equally sized square answer buttons in one horizontal row in the foreground. Two buttons are empty white outlines. The middle button alone contains one bold Terminal Green check mark. Behind and above the row, place a simple white bank-building pictogram and a small white microchip with short circuit traces. To the side, include two distinct smaller white icons, a shield and balanced scales.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Composition/framing: Wide landscape cover. The three answer buttons are the strongest visual element. Arrange all four supporting icons as a coherent group with clear silhouettes. Keep broad solid margins for the site's title overlay and for safe cropping.
Lighting/mood: Clean, calm, digital exam preparation, with a subtle blueprint sensibility in the circuit traces.
Color palette: Solid deep navy (#111C35), white icons (#F5F8FC), Terminal Green (#43EA86) only as the check mark.
Text (verbatim): none.
Constraints: Exactly three choice squares, exactly one check mark, no numbers or letters anywhere, including on the chip, bank, and buttons.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numbers, logos, watermarks.
```
