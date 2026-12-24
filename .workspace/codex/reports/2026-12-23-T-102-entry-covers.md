# 報告書: 生成AIパスポート・G検定の入口記事の個別カバー2枚（T-102）

- 指示書: `.workspace/codex/orders/2026-12-23-T-102-entry-covers.md`
- 作成・確認: CC（2026-12-23）。Codex は使用量の上限で起動できず（リセットは 2026-12-27 9:30）、`codex-imagegen.md` §0 の代わりの手段を使った

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|
| cover-1 | `src/data/post/method/genai-passport-study-start/cover.jpg` | 1200×675 JPEG | API（Codex の使用量の上限） | 1回（点が4つだった） | 生成済み |
| cover-2 | `src/data/post/method/g-kentei-study-start/cover.jpg` | 1200×675 JPEG | API（Codex の使用量の上限） | 1回（層の中に縦線が入った） | 生成済み |

- cover-2 の緑の点は、指示書の左から2番目ではなく3番目。「5つのうち1つで手が止まる」という意味は変わらないので採用した
- 背景の薄いノイズは、紺1色にそろえた（図の形は変えていない）

## 最終のプロンプト

```text
Blog cover illustration. Left: one large white speech bubble containing a four-pointed sparkle star, with a small white shield at its lower right corner. From the main icon, one thin white horizontal line runs to the right through exactly FIVE equal round dots in a single row, evenly spaced. Dots one, two, three and five are white; only the FOURTH dot is green. From the green fourth dot a short green vertical line goes down to a white open book icon directly below it. Nothing else. minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio landscape. Solid deep navy background (#0b1a2b), pure white icons, one accent colour terminal green (#2fdb7f). Generous empty space at the top. Do not include: text, letters, words, numbers, realistic photo, complex details, gradient, human faces, logos, watermark. IMPORTANT: count the dots from left to right: white, white, white, GREEN, white. Five dots in total, to the right of the speech bubble; the speech bubble is smaller, about one quarter of the width, so that all five dots fit.

Blog cover illustration. Left: one large simple neural network icon made of white circles joined by thin white lines, three layers with 3, 4 and 2 circles. From the main icon, one thin white horizontal line runs to the right through exactly FIVE equal round dots in a single row, evenly spaced. Dots one, three, four and five are white; only the SECOND dot is green. From the green second dot a short green vertical line goes down to a white open book icon directly below it. Nothing else. minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio landscape. Solid deep navy background (#0b1a2b), pure white icons, one accent colour terminal green (#2fdb7f). Generous empty space at the top. Do not include: text, letters, words, numbers, realistic photo, complex details, gradient, human faces, logos, watermark. IMPORTANT: in the neural network, lines connect only circles of neighbouring columns; circles in the same column are never joined, so there are no vertical lines inside the network.
```
