# シラバスハックの下書き4件から完成稿2件を作成

- 指示書は2026-11-28のユーザー直接依頼。正式タスクIDの指定がないため、依頼内容をファイル名に使用。
- 状態は完了。筆者コメントから方向性が定まった2件を、Page Bundleに `draft: true` で保存した。公開準備時に公開日を確認する。

## 完成稿

| 完成稿 | TARGET_KW・読者 | 記事の答え・持ち帰れること |
| --- | --- | --- |
| [Google Prompting Essentialsは履歴書に書ける？](../../../src/data/post/career/google-prompting-essentials-resume/index.md) | Google Prompting Essentials 履歴書。新卒就活を控えた学生 | 講座名の記載例、履歴書とプロフィールの使い分け、架空の会議メモを使った成果物の作り方と説明の観点。外部出典1件 |
| [資格勉強の目的と目標はどう違う？](../../../src/data/post/method/qualification-study-purpose-goal/index.md) | 資格勉強 目的 目標 違い。ITパスポートの勉強を始めた学生 | 目的と主目標、小目標、今週の行動の対応。ITパスポートの例、見直しの判断表、質問を求めるAIプロンプト。外部出典・内部リンク各1件 |

- Google講座は筆者の要点から、入門として得られる知識、プロフィールへの記載、応募先に近い成果物を反映した。日本の採用現場での評価については、講座単体を評価する直接データが確認できていないことを本文に記載した。
- 元の4ファイルを資料として保持した。マーケティングは体系を学ぶ順番とMBA独学の企画が併存している。経済学は20時間コースの教材を試した後の筆者の所感が企画の前提にある。両件はアウトライン段階。

## 確認

- 2026-11-28にCourseraの公式講座案内と大阪大学のシラバス作成ハンドブックを確認。根拠は本文に掲載。
- `admin-lint.mjs --site syllabus-hack --files` を対象の2件に実行し、ERROR 0、WARN 0。YAML、LF、未公開フラグ、画像参照、公開済み記事への内部リンクを確認。ビルドはCCの検収で実施。
- サムネイルは組み込みの画像生成で新規作成。生成結果の主題・配色・文字やロゴの混入を目視で確認し、JPEGに変換して寸法を検証した。

## サムネイル

| 記事 | 保存先 | 形式 | 手段 | 作り直し |
| --- | --- | --- | --- | --- |
| Google講座 | [cover.jpg](../../../src/data/post/career/google-prompting-essentials-resume/cover.jpg) | 1600×900 JPEG | image_gen | 0回 |
| 資格勉強 | [cover.jpg](../../../src/data/post/method/qualification-study-purpose-goal/cover.jpg) | 1600×900 JPEG | image_gen | 0回 |

### 使用した画像生成プロンプト

Google講座

> Use case: stylized-concept. Asset type: Syllabus Hack blog cover about sharing a short prompt-design course certificate alongside a practical portfolio sample. One unified white pictogram of a paper certificate with a small four-point seal integrated into the bottom corner and a pair of simple code chevrons integrated into the upper half. Crisp geometric flat vector style, white icon on solid deep navy #101A30, with just one restrained terminal-green accent at the seal. Icon centered above vertical midpoint, occupies at most 38% width, broad clear margins and negative space below. Wide 16:9 composition. Intelligent, minimalist digital-learning mood. No text, letters, words, numerals, Google logo, watermark, realistic photo, complex details, gradients, faces, people, frames or mockups.

資格勉強

> Use case: stylized-concept. Asset type: Syllabus Hack blog cover about turning the purpose of exam study into a goal and a weekly action. One unified white pictogram: a simple three-step line ascending toward a small bullseye, with the staircase and target connected in one coherent geometric symbol. Crisp minimalist pictogram, flat design, white icon on solid deep navy #101A30, vector style, simple shapes, one restrained terminal-green accent inside the bullseye. Icon centered just above vertical midpoint with broad clear margins and negative space below. Wide 16:9 composition. No text, letters, words, numerals, logos, watermark, realistic photo, complex details, gradients, faces, people, frames or mockups.
