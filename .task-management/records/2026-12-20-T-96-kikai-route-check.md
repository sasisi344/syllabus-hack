# T-96 機械保全技能士「独学できる？」に状況を聞く5問（2026-12-20）

- 対象: https://syllabushack.com/method/kikai-hozen-ginoushi-dokugaku/
- 公開: 2026-12-20（SH main `7073a00`、deploy 成功。本番で5問の節とカードを確かめた）。予定 12/22 を前倒し、main へはユーザー承認（12/20）
- 着手前の照合（I-40）: 登録済み・canonical 一致。Google は90日で31表示とほぼ出ず、訪問は Bing（「2級 実技 対策」「設備診断 実技 勉強方法」など）。既存の記事に足すと判断し、title・description・冒頭は据え置き
- やったこと: 第1節に作業ごとの実技の課題数・時間。第3節の後に公式の過去問（3年分・正解つき、公表されない範囲）の段落と H3「機械系の実技は課題ごとの解説で補う」に帯カード（`jmam-kikaihozen-kikai-jitsugi-2026`）。新しい H2「次にやることを5つの質問で決める」に `RouteCheck`（データ `src/data/quiz/kikai-hozen/route-check.json`）。結果は4つ: 受検級の節／電気系の事前公開問題（公式）／公式の過去問／機械系の実技の教材（H3）
- 変えていないもの: title・description・冒頭。記事のファイルは `index.md` → `index.mdx`（URL は同じ）
- 検収: `.workspace/admin-review/2026-12-20-T-96-kikai-route-check.md`（公開可。内部リンクは △ → inbox I-42）
- 測定: HQ（GA4 の `course_id` が `kikai-hozen`、`quiz_mode` が `entry_route`、`book_card_click` の `book_id`）。訪問が Bing なので Bing の語も見る
