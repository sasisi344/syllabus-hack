# T-65 コースTOP のインデックス登録リクエスト（2026-11-14 起票）

- 完了日: 2026-11-15
- 種別: 施策
- テーマ: GSC, インデックス登録, IndexNow
- 対象: /course/pd-d/・/course/genai-pass/
- 起票元: ユーザー

## 何をしたか

- ユーザー指示（11/14）: PD-D の検収が終わってから、コースの TOP の URL だけを優先して手動で登録をリクエストする。章のページ・hub はリクエストしない（サイトマップと IndexNow に任せる）
- 対象: `https://syllabushack.com/course/pd-d/`・`https://syllabushack.com/course/genai-pass/`
- 前提: T-63 の検収と、main への取り込み・deploy（ユーザーの承認後）が済み、本番で2つの URL が 200 を返すこと。CC が確かめてから声をかける
- やること: GSC の URL 検査に URL を入れ、「公開 URL をテスト」で取得できることを確かめてから「インデックス登録をリクエスト」
- 完了条件: 2本のリクエスト日を CC に伝える。CC が IndexNow でも送る
- 2026-11-15 ユーザー指示で CC が実施: URL Inspection API で2本とも「URL is unknown to Google」を確認 → GSC の URL 検査（Chrome）で2本とも「インデックス登録をリクエスト済み」（genai-pass は公開 URL のテストを通ってから受理）→ IndexNow に2本を送信（200）。GSC の画面では「参照元サイトマップが検出されませんでした」（サイトマップの最終読み込みが公開前のため）。登録の確認は 11/22 ごろ、API で再検査する

## 使ったデータ・資料

- T-65本文の確認記録

## 結果

GSCで両URLの登録リクエストが受理され、IndexNowも送信済み
