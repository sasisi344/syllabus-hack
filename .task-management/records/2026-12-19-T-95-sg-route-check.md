# T-95 SG「未経験だと難しい？」に状況を聞く5問（2026-12-19）

- 対象: https://syllabushack.com/method/sg-beginner-roadmap/ （リンク元 https://syllabushack.com/trend/sg-syllabus-latest-change-guide/ ）
- 公開: 2026-12-19（SH main `0cdeca4`、deploy 成功。本番で5問の節とリンクを確かめた）。予定 12/21 をユーザー指示で前倒し
- やったこと: 「現在地から選ぶ3つのルート」の最後に `RouteCheck` の5問（データ `src/data/quiz/sg/route-check.json`）。結果は4つ: 20時間コースの16問の診断／科目Aのアプリ（`app/sg-quiz`）／科目Bの3事例（`app/sg-subject-b-quiz`）／同じ記事の「受験のタイミング」。シラバスの変更点の記事から5問へ1文でリンク
- 変えていないもの: title・description・冒頭。記事のファイルは `index.md` → `index.mdx`（URL は同じ）
- 検収: `.workspace/admin-review/2026-12-19-T-95-sg-route-check.md`（公開可）
- 測定: HQ（GA4 の `course_id` が `sg`、`quiz_mode` が `entry_route`）。注意: SG の20時間コースの診断も `course_id` が `sg` なので、`quiz_mode` で分ける
