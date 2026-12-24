# T-88 応用情報の捨て問の記事に5問のチェックを置いた

- 完了日: 2026-12-24
- 種別: 施策
- テーマ: 応用情報, 捨て問, EntryCheck, 入口の例題
- 対象: `/method/ap-discard-strategy/`（5問）、`/method/ap-kiso-riron-suteru/`・`/method/ap-programming-suteru/`・`/method/ap-kouki-3months/`・`/method/ap-grader-intent-hack/`（5問へのリンク）
- 起票元: ユーザー（12/16）

## 何をしたか

- 設計書の5問（論理演算・稼働率・損益分岐点・2分探索・待ち行列）を `src/data/quiz/ap/entry-check.json` に作り、H3「捨てる前に、5問だけ確かめる」の下に置いた
- 間違えた問題だけ「説明できそうか」を聞き、次の一歩を1つ出す（正答率ではなく自己判定で決める型）
- title・description・冒頭・URL・publishDate は変えていない

## 使ったデータ・資料

- [設計書](../../.workspace/projects/entry-check-ap/README.md) §4.1（公開過去問6回分での型の確認）

## 結果

- main 6918871、[デプロイ](https://github.com/sasisi344/syllabus-hack/actions/runs/51487583002)。測定 2027-01-21（HQ）
- 公開前の検収: 5問の答えを計算で確認、admin-lint ERROR 0／WARN 0、ビルド946ページ、送り先とリンクの切れ0、答え方4通りの行き先、スマホ幅、明暗の表示
- 未確認: GA4 にイベントが届くこと（測定のときに見る）
- 設計書から変えた点: コースの章末の戻り口は見送り（全コースの表示に影響し、ほかの資格の例題にも付けていない）

## 次に使える知見

- Notion では 12/17 に「完了」になっていたが、実装もコミットもなかった。閉じる前に、本番のページとコミットで確かめる
- 12/26 に測る記事の本文を 12/24 に変えた。12/26 の測定は、公開前日までのデータで見る
