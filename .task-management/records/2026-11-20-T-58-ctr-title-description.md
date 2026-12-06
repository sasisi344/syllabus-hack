# T-58 CTR の低い2本の title・description（2026-11-05 起票）

- 完了日: 2026-11-20
- 種別: 施策
- テーマ: CTR, title, description
- 対象: ccna-vs-aws-saa・mos-vs-itp-job-hunting
- 起票元: 分析:2026-10

## 何をしたか

- 対象: `/trend/ccna-vs-aws-saa/`・`/trend/mos-vs-itp-job-hunting/`（数字は月報 §5 の B）。title はどちらも m10 の期間から変わっていない
- やること: クエリ（「ccna aws」「ccna aws どっち」など）に合う語を title の前半に置き、読者が答えの方向を想像できる形にする。本文は変えない。`aws-hub` と `ccna-vs-aws-saa` のすみ分けも確かめる
- 完了条件: CC が検収。デプロイ日を T-61 に書く
- 2026-11-20: 指示書 `.workspace/codex/orders/2026-11-20-T-58.md`（CC）。GSC 08/20〜11/17 を取得（`.workspace/access-data/api/2026-11-19-t58-pq/`）: ccna は「ccna aws どっち」23表示・10位ほかでクリック0、mos はクエリが GSC に出ない。Codex の回復（15時ごろ）を待って渡す
- 2026-11-20: CC のサブエージェントが書き、CC が検収（`.workspace/admin-review/2026-11-20-T-58.md`、公開可。description・excerpt の言い過ぎを2か所直した）。11/20 公開。新しい title: ccna「CCNAとAWS SAAどっちが先？ネットワーク未経験ならCCNAが先」、mos「MOSとITパスポート、就活はどっち？求人票の要件に合う方を先に取る」。H2 のずれは I-25

## 使ったデータ・資料

- .workspace/admin-review/2026-11-20-T-58.md

## 結果

2本のtitle・descriptionを検収し11/20公開。効果測定はT-61
