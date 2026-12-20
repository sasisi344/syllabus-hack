# T-37 筆者の判断待ちの小項目

- 完了日: 2026-12-21
- 種別: 施策
- テーマ: 筆者の判断, 生成AI用語DB, title, 旧TODO
- 対象: `.workspace/data-set/genai-terms-db/`、`/method/ip-discard-strategy/`、`portfolio-vs-cert`、`regional-salary-qualification-correlation`
- 起票元: 旧TODO（`.workspace/archive/legacy/TODO.md` §0.11）

## 何をしたか

筆者（ユーザー）が 2026-12-21 に5項目を判断した。

| 項目 | 判断 | 対応 |
|---|---|---|
| 生成AI用語DBの3語を confirmed にするか | AI法だけ confirmed | `terms.json` の `ai-act-japan` を confirmed（confirmedAt 2026-12-21、confirmedBy sasisi）。10大脅威・AI事業者ガイドラインは本文が未確認のため candidate・uncertain のまま |
| 用語の定期調査を設定するか | 設定しない | なし。用語は記事を書くときに足す |
| `ip-discard-strategy` の title の「最短」 | 残す | なし。今後の title の見直しは HQ の順位帯の施策（8〜30位は QFO）に任せる |
| `portfolio-vs-cert` の採用担当の声の追記 | 見送り | なし |
| `regional-salary` の IT 職種別賃金（任意） | 見送り | なし |

あわせて、`schema.json` の「`addedBy: ai` は candidate／rejected だけ」の決まりを、「`confirmedBy` がないときだけ」に直した（AI が足した用語は筆者が確認しても確定できなかったため）。README も同じ内容に直した。

## 使ったデータ・資料

- `.workspace/archive/legacy/TODO.md` §0.11
- `hq/.workspace/seo/analysis/2026-12-14-sh-qfo-rank8-30-list.md`（「itパスポート 計算問題 捨てる」9〜10位）

## 結果

T-37 を閉じた。0.11 のうち土木施工管理の日程は T-46 で別に扱う。

## 次に使える知見

- AI法の用語から問題を作るときは、名称・施行日・戦略本部の設置までにする（条文と AI基本計画は未確認）
- 残りの2語を confirmed にするなら、IPA の解説書と AI事業者ガイドライン第1.2版の本文を読んでから、もう一度筆者に聞く
- 2つの任意の追記は、取材・出典が手に入ったときに新しい ID で起票する
