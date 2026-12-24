# 指示書: T-105c G検定の新規記事3本（計算問題・時間配分・オンラインと会場）

- サイト: シラバスハック（`C:\Users\sasis\344blog\syllabus-hack`）
- タスク: `.task-management/task.md` の T-105（親 T-104、hq:H-104）
- 種別: 新規記事
- 期限: 2026-12-28 ／ 実施順: 2番目（a → c → b1 → b2）

## ゴール

G検定で検索した人の問いに1本で1つ答え、模擬試験・コース・入口記事へ進める記事を3本作る。

## 対象とアウトライン

| ファイル（新規） | アウトライン（`.workspace/codex/outlines/`） |
|---|---|
| `src/data/post/method/g-kentei-calculation-problems/index.md` | `2026-12-23-T-105c-g-kentei-calculation-problems.md` |
| `src/data/post/method/g-kentei-time-management/index.md` | `2026-12-23-T-105c-g-kentei-time-management.md` |
| `src/data/post/method/g-kentei-online-vs-onsite/index.md` | `2026-12-23-T-105c-g-kentei-online-vs-onsite.md` |

## この回の指定

- frontmatter: `category: 'method'`、`draft: true`（公開のときに CC が外す）、`publishDate` と `lastmod` は作業日、`knowledge.examId: 'g-kentei'`、`image: ~/data/post/method/common-cover.png`（カバーは検収の後に差し替える）
- 文体はですます調。文体の手本は `src/data/post/method/g-kentei-study-start/index.mdx`（変えない）
- 日程・申込期間・合格率は、書く日に JDLA のページを開き直し、アウトラインと違っていたら新しいほうを使って報告書に両方を書く
- 3本の間のリンクは、相手のファイルを作ってから入れる

## 画像

- カバーのマーカーとプロンプトまで（`.workspace/codex/image-style.md`）。生成は検収の後に別の指示書で頼む

## 完了条件

- [ ] 3本とも、冒頭の2文でアウトラインの「答え」を言っている
- [ ] 計算の例題は、途中式と答えを検算した
- [ ] アウトラインに「確かめられず」とある事柄を書いていない
- [ ] 1本終えるごとに報告書へ追記した
- [ ] 報告書 `.workspace/codex/reports/<作業日>-T-105c.md` を書いた。最後の節「完了報告」に、終わった記事・残った記事・CC に見てほしい点を書いた

## 禁止事項（この作業に固有のもの）

- 既存の記事・コース・アプリに、3本へのリンクを足さない（CC がつなぎ込みで行う）
- 「計算は捨てて大丈夫」「この配分なら合格できる」のように、合否を保証する書き方をしない

## CC の検収で見る点

- JDLA の数字との一致。会場の合格率が低い理由を断定していないか
- 3本とハブ・入口記事で、同じ説明を繰り返していないか
