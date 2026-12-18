# T-92 冷凍機械「必要ない？」に状況を聞く5問（2026-12-18）

- 対象: https://syllabushack.com/method/reitoukikai-3shu-iranai/
- 公開: 2026-12-18（SH main `8aea1e3`、deploy 成功。本番で5問の節・部品の JS・カバー画像の表示を確かめた）
- やったこと: 判断軸の表のあとに `RouteCheck` の5問を置いた（データ `src/data/quiz/reitoukikai-3shu/route-check.json`）。結果は4つ: 先に職場・応募先に確かめる（同じ記事の表）／難易度（`reitoukikai-3shu-nanido`）／テキストで独学（難易度の記事の独学の準備）／講習（`reitoukikai-3shu-koushuu`）。「確かめる」は、職場で要らない人にテキストを勧めないために足した（ユーザー承認 12/18）
- 変えていないもの: title・description・冒頭（測定中）。記事のファイルは `index.md` → `index.mdx`（URL は同じ）
- 検収: `.workspace/admin-review/2026-12-18-T-92-reitou-route-check.md`（公開可。KHK の試験問題の掲載は令和8年度だけ・2027年1月下旬まで、と直した）
- 測定: HQ（GA4 の `course_id` が `reitoukikai-3shu`、`quiz_mode` が `entry_route`）
