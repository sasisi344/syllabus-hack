# T-114 登録日本語教員の独学記事 個別カバー制作報告

- 指示書 `.workspace/codex/orders/2026-12-25-T-114-touroku-nihongo-kyouin-dokugaku-cover.md`
- 状態　完了

## やったこと

- 記事の Page Bundle に個別カバー `cover.jpg` を追加した。

## 確認

- Pillow の `ImageOps.fit` で生成原本（1672×941）を縦横比を保って中央からトリミング・縮小し、1200×675 の JPEG（82,359 バイト）に変換した。保存後に Pillow で再度開き、形式と寸法を確認した。
- 保存した JPEG を `view_image` で開いた。濃紺地に白の本・学校・黒板と教壇を配置し、緑の実線2本が1本に合流して黒板に接続している。本からの線の途中にだけ白い山が1つあり、黒板内は無地。余白があり、文字・数字・人の顔・ロゴ・透かしは見当たらない。
- 構図は指示書と対象記事（2026-12-25 確認）に基づく。記事の `image` は指定先を参照しており、`git hash-object` で作業前後の記事ファイルが同一であることを確認した。
- コミット・ビルドは未実施。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 独学と養成機関の道が対面の実践研修につながることを示す | `src/data/post/trend/touroku-nihongo-kyouin-dokugaku/cover.jpg` | 1200×675 JPEG（16:9） | 組み込み `image_gen` | 0回 | 生成済み・目視確認済み |

## 最終プロンプト

```text
Use case: infographic-diagram
Asset type: Syllabus Hack blog cover for an article on qualifying as a registered Japanese-language teacher.
Primary request: Show two learning routes converging into a shared in-person teaching practicum, using only pictograms and lines.
Style/medium: minimalist pictogram, flat design, white icon on dark solid background, vector style, simple shapes, 16:9 aspect ratio.
Composition/framing: On the left, stack exactly two large white icons with their left-right centers aligned: an open book above and a simple school building below. On the right, center one larger combined white pictogram of a classroom blackboard with a teacher's lectern below it. Keep the blackboard interior completely blank and the same solid navy as the background. From each left icon draw one solid Terminal Green line toward the right. The two branches meet at a single clear junction in the central gap and continue as just one green line that touches the left frame of the blackboard. Draw one small white mountain pictogram centered directly over the upper green branch between the book and the junction, like an inline milestone. Keep the entire lower branch plain. Use large simple icons, ample empty space, wide outer margins, and a crop-safe composition.
Lighting/mood: Crisp, calm, digital learning aesthetic, with flat shapes and no lighting effects.
Color palette: Uniform Deep Navy (#0B1428) canvas, pure white (#FFFFFF) pictograms, Terminal Green (#39FF88) for the solid connector only. Use exactly these three flat colors.
Text (verbatim): none.
Avoid: text, letters, words, realistic photo, complex details, gradient overkill, human faces, numbers, people, logos, watermarks, arrows, dots, shadows, texture, decorative elements, and any extra icons.
```
