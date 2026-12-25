# T-114 AI業務支援士の記事の個別カバー 報告

- 指示書は `.workspace/codex/orders/2026-12-25-T-114-ai-gyoumu-shienshi-cover.md`
- 状態は完了

## やったこと

- `src/data/post/trend/ai-gyoumu-shienshi/cover.jpg` に個別カバーを作成した。

## 確認

- 指示書の主題「研修で学ぶことが自分の仕事に2つ以上当てはまれば受ける価値がある」を構図に反映した（2026-12-25確認）。
- Pillow の `ImageOps.fit` で生成元の 1672×941 px を縦横比を保って中央切り抜きし、1200×675 px の JPEG に変換した。保存後に形式、寸法、デコードを確認した。
- `view_image` で、濃紺の背景、左の角丸カード3枚（封筒・棒グラフ・書類）、右の開いた本、緑の実線2本、下段で途切れる白い点線、外周の余白を確認した。文字・数字・人の顔・ロゴ・透かしは見当たらない。カードは同じ幅で、生成時の微差により上段が下2枚より数ピクセル高い。
- `index.md` の SHA-256 が作業前と一致することを確認した。ビルド・コミットは未実施。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 業務を表す3枚のカードのうち2枚が研修につながる構図 | `src/data/post/trend/ai-gyoumu-shienshi/cover.jpg` | 1200×675 px、16:9、JPEG | 組み込み `image_gen` | 0回 | 生成済み・目視確認済み |

## 止めた箇所

- `index.md` の `image` は共通カバー `~/data/post/trend/common-cover.png` を参照している。今回の指示書では画像と報告書が変更対象のため、個別カバーへの参照切り替えは未実施。

## 最終プロンプト

```text
Use case: infographic-diagram
Asset type: Syllabus Hack blog cover for an article about deciding whether to take AI training.
Primary request: Illustrate a decision based on two of three everyday work tasks matching the training.
Scene/backdrop: a completely uniform solid Deep Navy (#0B1426) canvas, including the interiors of the outlined cards.
Subject: On the left, exactly three identical white-outline rounded rectangular cards stacked vertically with even spacing. Each card contains exactly one large, simple white icon. From top to bottom: a sealed envelope, a three-bar chart, and a single document sheet with a folded corner. On the right, one large white open-book icon.
Composition/framing: Landscape 16:9 with generous outer margins and negative space. In the space between the left stack and the open book, exactly two separate solid Terminal Green lines visibly connect the right edges of the top and middle cards to the book. Route them cleanly without intersecting or merging. The bottom card emits a third connector composed of short white dashes. This white dashed line stops visibly halfway across the gap and leaves a large empty space before the book. No arrowheads, nodes, or other decoration.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Color palette: Deep Navy #0B1426 background, pure white #FFFFFF for icons, card outlines and the truncated dashed line, Terminal Green #39FF14 only for the two solid connectors.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numbers, logos, watermarks, gradients, shadows, glow, textures, additional colors or extra symbols.
```
