# T-100 PD3コースの名称を正式名称（MG・DA・SY）に更新

- 完了日: 2026-12-23
- 種別: 施策
- テーマ: IPA新制度, 正式名称, 20時間コース
- 対象: https://syllabushack.com/course/pd-m/ 、 https://syllabushack.com/course/pd-d/ 、 https://syllabushack.com/course/pd-s/ （章を含む27ページ）
- 起票元: ユーザー（12/23。T-99 の入口から進んだ先が旧名称だったため）

## 何をしたか
- 本文・description・プロンプト・PD-S のクイズ2件を正式名称と MG・DA・SY に統一。コースTOP の title と説明に「旧PD-M」などを残した。URL・slug・examId は変更なし。
- MG・SY のコースTOP: 開始時期（2027年秋以降の見込み）、科目A-1 の説明（I-15 の「未取得」を解消）、試験時間・問題数の FAQ、公式サンプル問題への案内を更新。
- 支援士コース3ページ・`method/advanced-ipa-hub` のリンク名、`cert-hubs.ts` の表示名、入口記事3本の説明も合わせた。

## 使ったデータ・資料
- [IPA の公表（2026-12-22）](https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html)、試験要綱 Ver.2.1.0

## 結果
- main 460209b、[デプロイ成功](https://github.com/sasisi344/syllabus-hack/actions/runs/51276833807)。本番27ページが HTTP 200、「旧」の付かない PD-M・PD-D・PD-S は0件。admin-lint ERROR 0／WARN 0。
- コースの title が変わったので、T-99 の測定（2027-01-20）でコースページの数字を見るときは、入口記事の効果と名称変更の影響を分けられない点に注意する。
- 旧名称が残る記事は I-43。

## 次に使える知見
- 名称が仮のうちに作るコースは、TOP の1か所に正式名称と略称を置き、章では略称だけを使うと、決まったあとの直しが少ない。
