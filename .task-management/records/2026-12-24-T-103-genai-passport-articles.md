# T-103 生成AIパスポートの記事構成を完了させて公開

- 完了日: 2026-12-24
- 種別: 施策
- テーマ: 生成AIパスポート, 入口の例題, EntryCheck, 用語集, 合格率
- 対象: `/method/genai-passport-study-start/`・`/trend/genai-passport-nanido/`・`/method/genai-passport-ochita/`・`/theory/genai-passport-yougo/`・`/method/genai-input-check-practice/`（どれも新規公開）
- 起票元: ユーザー（12/23）・hq:H-103。T-102 の生成AIパスポート分、T-35（用語解説8本）、T-73 の下書きの公開を含む

## 何をしたか

- 足す記事をサジェストと WebSearch で決めた。新規は難易度・合格率、落ちた、用語集の3本。文系・社会人はサジェストが0なので作らない
- T-35 の用語解説8本は、資格名と組んだサジェストが0なので1本ずつは作らず、用語集に統合してコース第4・6・7章の節へリンクした
- 入口の例題の行き先・コース・既存記事を相互につないだ。`EntryCheck` に「あわせて読む」（`related`、GA4 の `entry_related_click`）を足した
- 測定中の `trend/genai-passport-2027-syllabus-changes`・`genai-passport-renewal-test`・`kinzai-genai-basic-vs-genai-passport` はリンクだけ足し、title・description・冒頭は変えていない

## 使ったデータ・資料

- GUGA の公式発表10回分の合格率、公式FAQ（合格ラインは非開示）、新シラバスの PDF
- `.workspace/data-set/cert-keyword-db/genai-pass-kw-db.md`、`.workspace/codex/reports/2026-12-24-T-103-article-covers.md`

## 結果

- main 234b896、[デプロイ](https://github.com/sasisi344/syllabus-hack/actions/runs/51474044210)。新しい5本は本番で HTTP 200
- 公開前の検収: admin-lint ERROR 0／WARN 0、ビルド946ページ、対象21ページのリンク・アンカー切れ0、例題4通りの行き先、スマホ幅の横はみ出しなし
- 測定 2027-01-21（HQ）: 表示・クリックと、GA4 の `entry_view`→`quiz_complete`→`entry_next_click`／`entry_related_click`（course_id が genai-pass、quiz_mode が entry）。基準は 2026-09-22〜12-20 のコース（章を含む）16表示・1クリック

## 次に使える知見

- 用語の解説は、資格名と組んだ検索があるかを先に見る。なければ1本にまとめて、コースの節へつなぐ
- G検定分（T-104）は混ぜていない。`method/genai-cert-study-plan` の G検定へのリンクは、元のフォルダに未コミットで残してある
