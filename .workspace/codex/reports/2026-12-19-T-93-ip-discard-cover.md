# T-93 ITパスポート捨て問記事のカバー画像 報告

- 指示書 `orders/2026-12-19-T-93-ip-discard-cover.md`
- 状態 完了

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 3分野で最低ラインを越えつつ、一部の計算問題を後回しにする判断を表現 | `src/data/post/method/ip-discard-strategy/cover.jpg` | 1200×675 JPEG | 組み込み `image_gen` | 0回 | 生成済み |

## 確認

- 指示書の構図を使用。Pillow の `ImageOps.fit` で縦横比を維持して中央トリミング・縮小し、保存後に JPEG 形式と寸法を確認した。
- 保存後の JPEG を `view_image` で目視確認した。濃紺の背景、白いピクトグラム、Terminal Green の点線とチェック印、上部の余白を確認した。高さの異なる3本の棒が点線を越え、右の淡色のカード束に電卓がある。電卓を含め、文字・数字・顔・ロゴ・透かしの混入は見当たらなかった。
- 記事の画像参照は共通カバーを指しており、参照の切り替えは指示書どおり CC が担当する。

## 最終プロンプト（英語）

```text
Use case: stylized-concept
Asset type: One wide landscape blog cover for Syllabus Hack, about prioritizing IT Passport exam questions while meeting the minimum in all three subject areas.
Primary request: Show selective postponement of calculation questions while all three subject areas clear the same minimum threshold.
Subject: Exactly three prominent solid white vertical bars of clearly different heights. One straight, continuous sequence of Terminal Green dots runs horizontally across the full group near the lower third of the bars, visibly crossing all three. Every bar extends above it. Below the bars, in the foreground, place two small, neat stacks of question cards. Left stack: bright white pictogram with one large green check mark on its top card. Right stack: slightly muted white pictogram, pushed farther outward to the right, with a simple calculator pictogram on its top card. The calculator display is blank and its keypad uses simple geometric marks only.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Composition/framing: Use a few large, clean, instantly recognizable shapes. Group the bars and cards in the lower middle, with generous plain navy space at the top for an external title overlay and safe margins on every edge for a centered 16:9 crop. Keep the dotted threshold and both stacks visually distinct.
Lighting/mood: Crisp, restrained, intelligent digital study aesthetic with flat fills.
Color palette: Uniform solid Deep Navy (#0D1B2A), clean white (#FFFFFF), softly muted off-white for the deferred stack, and Terminal Green (#4ADE80) only for the dotted threshold and the check mark.
Text (verbatim): none.
Constraints: Render pictograms only. No chart axes, tick marks, annotations, digits, or printed characters anywhere, including on calculator keys and display.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numerals, people, logos, signatures, watermarks, textures, and decorative elements.
```
