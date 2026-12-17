# I-41 SG 初心者ロードマップの個別カバー 報告

- 指示書 `.workspace/codex/orders/2026-12-17-I-41-sg-roadmap-cover.md`
- 状態は完了

## やったこと

- 組み込みの `image_gen` で個別カバーを1枚生成。元の PNG から Pillow で縦横比を維持して縮小し、記事のフォルダに JPEG として保存した。

## 確認

- 保存した JPEG を `view_image` で開き、Deep Navy の背景、Terminal Green の上り道の3段、白い盾と錠前、封筒と鍵各1つ、周囲の余白を確認した。文字・数字・顔・ロゴ・透かしの混入はなかった。
- Pillow で保存後のファイルを読み直し、JPEG、1200×675 px、40,816バイトであることを確認した。
- 構図と配色は I-41 の指示書に基づく（2026-12-17 確認）。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 封筒と鍵を経て錠前入りの盾に至る3段の上り道で、初学者のロードマップを表す | `src/data/post/method/sg-beginner-roadmap/cover.jpg` | 1200×675 px（16:9）JPEG | 組み込みの `image_gen` | 0回 | 生成済み |

## CC への引き継ぎ

- 記事の画像参照の更新は CC が行う。参照先は `~/data/post/method/sg-beginner-roadmap/cover.jpg`。

## 最終プロンプト

```text
Use case: infographic-diagram
Asset type: Text-free 16:9 landscape blog cover for Syllabus Hack's beginner Information Security Management exam roadmap.
Primary request: Show the beginner's path to learning security as one gentle climb with exactly three broad, shallow treads.
Subject: One dominant white shield with exactly one recognizable closed padlock centered inside it at the end of the path. Place one white sealed envelope along the first tread and one white key along the second tread. Keep the final tread clear in front of the shield.
Scene/backdrop: Uniform solid Deep Navy background (#0B162A), edge to edge.
Composition/framing: A single continuous ascending staircase in flat side profile, climbing left to right from a low foreground to the shield at upper right. Draw exactly three distinct horizontal treads joined by two short rises, with no extension that looks like a fourth tread. Set each small icon clearly above its own tread, with open space around it. The three icons are bold and readable at thumbnail size, with the shield clearly largest. Use a compact central grouping with generous negative space on all sides. Keep every element inside the central area of the wide frame.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio
Color palette: Pure white (#FFFFFF) for every icon. Terminal Green (#39FF88) only for the continuous staircase line. Solid Deep Navy (#0B162A) everywhere else.
Text (verbatim): none
Constraints: One shield containing one padlock, one envelope, one key, one continuous staircase with exactly three treads. No additional graphic elements.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numerals, logos, watermarks, glow, shadows, scenery, arrows, duplicate symbols.
```
