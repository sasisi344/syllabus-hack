# 報告書: 生成AIパスポートの新規記事の個別カバー2枚（T-103）

- 作成・確認: CC（2026-12-24）。指示書は作っていない。Codex は使用量の上限で起動できず（リセットは 2026-12-27 9:30）、`codex-imagegen.md` §0 の代わりの手段を使った

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|
| cover-1 | `src/data/post/trend/genai-passport-nanido/cover.jpg` | 1200×675 JPEG | API（Codex の使用量の上限） | なし | 生成済み |
| cover-2 | `src/data/post/method/genai-passport-ochita/cover.jpg` | 1200×675 JPEG | API（Codex の使用量の上限） | なし | 生成済み |

- `theory/genai-passport-yougo` と `career/nissho-pc-kentei-imi-nai` は共通カバーなので作っていない

## プロンプト

```text
Blog cover illustration about how many people pass an exam. Centre: one horizontal row of exactly FIVE equal simple person pictograms (round head, rounded body, no faces), evenly spaced. The first four from the left are solid terminal green, the fifth is white outline only. Below them a single thin white horizontal line. Nothing else.

Blog cover illustration about retaking an exam after changing the plan. Left: one white answer sheet with three short horizontal bars, one small white X mark in its lower corner. Centre: one curved terminal green arrow starting from the sheet and going to the right. Right: one white open book icon with a small terminal green plus sign above it. Nothing else.

（2枚に共通の末尾）minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio landscape. Solid deep navy background (#0b1a2b), pure white icons, one accent colour terminal green (#2fdb7f). Generous empty space around the artwork. Do not include: text, letters, words, numbers, realistic photo, complex details, gradient, human faces, logos, watermark.
```
