# T-99 高度情報技術試験3区分（MG・DA・SY、旧PD）の入口記事

- 完了日: 2026-12-23
- 種別: 施策
- テーマ: 入口の例題, EntryCheck, 20時間コース, IPA新制度
- 対象: https://syllabushack.com/method/mg-exam-study-start/ 、 https://syllabushack.com/method/da-exam-study-start/ 、 https://syllabushack.com/method/sy-exam-study-start/
- 起票元: ユーザー（12/23）

## 何をしたか
- 「何から勉強するか」を探す人向けの記事を3区分に1本ずつ新規公開。オリジナルの例題5問を解くと、結果から20時間コースの節を1つ案内する（既存の EntryCheck を使用）。
- 行き先: 全問正解＝コースTOPの診断、「できそう」あり＝その問題の節、すべて「まだ難しい」＝第1章。
- `trend/ipa-2027-restructuring`・`method/new-ipa-exam-study-strategy`・`method/advanced-ipa-hub` からリンク。後の2本は正式名称も反映。

## 使ったデータ・資料
- 公開前の基準: GSC 2026-09-22〜12-20 で PD の3コースは合計192表示・7クリック（PD-M 104・3、PD-S 83・4、PD-D 5・0）。HQ の `.local/access-data/syllabus-hack/api/2026-12-23-course-entry-*/`
- IPA の公表（2026-12-22）、試験要綱 Ver.2.1.0、シラバス案（MG 2.0.3・DA 2.0.2・SY 2.0.3）、科目Bサンプル問題
- KW: `.workspace/data-set/cert-keyword-db/ipa-2027-kw-db.md`

## 結果
- main 9d36fca、[デプロイ成功](https://github.com/sasisi344/syllabus-hack/actions/runs/51275045172)。本番 HTTP 200、サイトマップ掲載、既存3記事からのリンクを確認。admin-lint ERROR 0／WARN 0。内部リンク・アンカー75件すべて一致、結果の分岐9通りを開発サーバーで確認。
- 測定 2027-01-20（公開日＋28日）: 3記事の表示・クリックと、GA4 の `entry_view`→`quiz_complete`→`entry_next_click`（course_id が pd-m・pd-d・pd-s、quiz_mode が entry）。
- `trend/ipa-2027-restructuring` は H-85 第2弾の測定中（12/29）。本文の後半にリンクを足しただけで、title・description・冒頭は変更なし。

## 次に使える知見
- コースの元になったシラバス案は旧版だが、MG・DA・SY の新しい案と用語はほぼ同じ（用語の文字列照合で不一致は 5/594・6/648・8/812）。コースの本文より、旧名称の表記の更新が先。
- .mdx の冒頭コメントは `{/* */}`。`<!-- -->` はビルドが止まる。
