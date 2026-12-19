# T-94 CCNA・AWS「どっちが先？」に状況を聞く5問（2026-12-19）

- 対象: https://syllabushack.com/trend/ccna-vs-aws-saa/
- 公開: 2026-12-19（SH main `eeca3ff`、deploy 成功。本番で5問の節と部品の表示を確かめた）。予定は 12/20 だったが、ユーザーの指示で 12/19 に前倒し
- やったこと: 冒頭の「順番を決める」表のあとに H3「5つの質問で、最初に学ぶものを決める」と `RouteCheck` の5問を置いた（データ `src/data/quiz/ccna-aws/route-check.json`）。結果は4つ: CCNAから始める（`method/ccna-hub` の6か月の例）／経路の基礎だけ補ってSAAへ（同じ記事の「AWS SAAのためにCCNAのどこまで学ぶか」）／SAAから始める（`method/aws-saa-beginner-reality` の道のりの見分け方）／先にITの基礎の現在地を測る（`method/ccna-liberal-arts-roadmap` のITパスポートの過去問）
- 変えていないもの: title・description・冒頭（測定 12/28）。記事のファイルは `index.md` → `index.mdx`（URL は同じ）
- 検収: `.workspace/admin-review/2026-12-19-T-94-ccna-aws-route-check.md`（公開可）
- 測定: HQ（GA4 の `course_id` が `ccna-aws`、`quiz_mode` が `entry_route`）
- 気づき: 本文の「Geminiで実行した結果」の節が「AI の実行結果は載せない」（2026-11-15）と合わない可能性。HQ に報告
