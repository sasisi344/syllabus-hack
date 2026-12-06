# T-30 マーケティング基礎講座

- 完了日: 2026-11-27
- 種別: 施策
- テーマ: マーケティング, 下書き, 基礎講座
- 対象: /course/marketing/ 第1〜4章
- 起票元: hq:H-26

## 何をしたか

- 2026-10-31 ユーザー決定: マーケティングは「基礎講座」＋3つの方向（①物を売るコピーライティング ②市場を創る構想力 ③リサーチからはじめて戦略的に売り込む）に分ける。シリーズの設計は `.workspace/.new-contentplan/marketing-course/marketing-series-plan.md`
- 基礎講座の章立て: `marketing-course-curriculum.md` §1（8章・知識×経験の2軸・実践→理論の章の型・通し課題「青葉園」）
- T-48（CC＋ユーザー）: 同 §3 の未決事項（examId・題材・事前チェックの実装・検定の打ち出し方）を確定し、KW実査（`.agents/kw_pattern_research.md`）、スキャフォールド、青葉園の共通素材を作る。その後 T-30 の指示書を書く
- 2026-11-02: §3 の未決事項 1〜4 をユーザーが決定（curriculum §3 の冒頭）。examId `marketing`、通し課題は架空の店舗（青葉園）を成長させるストーリーを全8章に織り込む、事前チェックは `ChapterQuiz` を拡張（CC）、検定は範囲の確認だけ。T-48 の残り: KW実査→タイトル、スキャフォールドとスキーマ、`ChapterQuiz` の拡張、青葉園の共通素材（ストーリーの全体を含む）→ T-30 の指示書
- 2026-11-12: 青葉園の共通素材（人物・章ごとの課題と到達点・架空データ）の案を作成 `.workspace/.new-contentplan/marketing-course/aobaen-story.md`（2026-11-12 ユーザー承認: 案のまま確定）。T-48 の残り: KW実査→タイトル、スキャフォールドとスキーマ、`ChapterQuiz` の拡張 → T-30 の指示書
- 2026-11-12 ユーザー指示: KW実査とスキャフォールドは Codex で進める。指示書 `.workspace/codex/orders/2026-11-12-T-48a.md`（KW実査・タイトル案、11/16）と `2026-11-12-T-48b.md`（骨組み・`ChapterQuiz` の4ルート拡張、11/18）。判定の線は CC が決定（知識あり＝正答率60%以上、経験あり＝自己申告4問で「はい」1つ以上）。検収後に T-30 の指示書
- 2026-11-18: 期限超過: Codex の成果物（報告書・`marketing-kw-db.md`・`src/data/course/marketing/`）がどこにもなく未納品。ユーザー指示で同じ指示書のまま Codex に再実行させた。検収は納品後
- 2026-11-18: T-48a 検収合格（`.workspace/admin-review/2026-11-18-T-48a.md`）。コースTOPの title はユーザー決定で「マーケティング入門｜練習問題で学ぶ20時間コース（基礎・全8章）」。T-48b の検収時に index.mdx へ反映する
- 2026-11-18: T-48b 検収合格（`.workspace/admin-review/2026-11-18-T-48b.md`）、main に取り込み済み（5119955、marketing は全ページ draft）。T-48 の残り: T-30 の指示書（KW は `marketing-kw-db.md`、章 slug は T-48b の報告書）
- 2026-11-19: T-48 完了（records `2026-11-19-T-48-marketing-course-setup.md`）。T-30 の指示書 `.workspace/codex/orders/2026-11-19-T-30.md`（アウトライン `.workspace/codex/outlines/2026-11-19-T-30-ch1.md`〜`ch4.md`）。Codex に渡せば着手できる。第1〜4章の title は指示書で CC が決定
- 2026-11-19: T-30 検収合格（`.workspace/admin-review/2026-11-19-T-30.md`、ビルド成功・全ページ draft）。本文はブランチ `t30-marketing-ch1-4` にあり、main への取り込み（deploy が走る）はユーザーの承認待ち。LEARNER_NOTE 6個（第2章の exp を含む）は筆者の記入待ち
- 2026-11-27: 筆者が Notion のタスク欄に書いたメモ6つを、第1〜4章の LEARNER_NOTE に反映（think 5・exp 1。意味を変えずにですます調へ整えた）。第3章の欄は候補「アンカリングとフレーミングの違い」とは別の、LP の言い回しの繰り返しについての感想をそのまま使った。T-30 完了。全ページ draft のまま
- 2026-11-20: ユーザー承認のうえ main に取り込み（074e37c、C07 と同じ push・deploy 44637624070）。全ページ draft のまま。残りは LEARNER_NOTE 6個の記入（T-49 と一緒に 11/27 まで）
- 2026-11-27: T-49 のアウトライン5本を作成（CC）: `.workspace/codex/outlines/2026-11-27-T-49-ch5.md`〜`ch8.md`・`2026-11-27-T-49-top.md`（コースTOP・事前チェック16問・総復習20問）。第5〜8章の title は T-48a の章タイトル案で CC が決定。ステマ規制（消費者庁）と GA4 デモアカウント（Google ヘルプ）は 11/27 に CC がページで確認。「広告」「PR」の表記の付け方は運用基準を未読なので、書き手が確かめる指定。次は指示書（`order-base.md` の常設部＋5本のアウトライン）を書いて Codex へ
- 筆者の失敗談（第2章の `[!exp]`）は筆者が記入する。下書きには LEARNER_NOTE だけ置く
- 知識×経験の4ルート: T-48 のスキャフォールドで `ChapterQuiz` を拡張する（設計は `20hours-course-template.md` §1-1 の末尾。資格コースの3ルートは T-53 で実装済み）

## 使ったデータ・資料

- .workspace/admin-review/2026-11-19-T-30.md

## 結果

draftのまま11/20にmainへ取り込み、11/27に筆者メモ6件を反映。後半はT-49
