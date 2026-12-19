# T-93 ITパスポート「計算問題は捨てていい？」に状況を聞く5問（2026-12-19）

- 対象: https://syllabushack.com/method/ip-discard-strategy/
- 公開: 2026-12-19（SH main `074c488`、deploy 成功。本番で5問の節・部品の JS・カバー画像（og:image）の表示を確かめた）
- やったこと: 計算問題の判断表と分野別の基準点の説明のあとに `RouteCheck` の5問を置いた（データ `src/data/quiz/it-passport/route-check.json`）。結果は4つ: 先に公開問題100問で点数を出す（同じ記事の Day 1）／模擬試験（`app/it-passport-quiz`）／分野別ドリル（`app/ip-field-drill`）／20時間コース（`course/ip/` の16問の診断）。指示の「模擬試験・講座」に、記事の Day 1・Day 4-5 に合わせて診断とドリルを足した
- カバー: 共通カバーから個別カバーへ（ユーザー指示 12/19。Codex `image_gen`、報告書 `.workspace/codex/reports/2026-12-19-T-93-ip-discard-cover.md`）
- 変えていないもの: title・description・冒頭（測定 12/29）。記事のファイルは `index.md` → `index.mdx`（URL は同じ）
- 検収: `.workspace/admin-review/2026-12-19-T-93-ip-route-check.md`（公開可）
- 測定: HQ（GA4 の `course_id` が `ip`、`quiz_mode` が `entry_route`）
