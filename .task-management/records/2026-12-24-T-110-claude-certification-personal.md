# T-110 新規記事「Claudeの資格は個人で受けられる？」を公開した

- 完了日: 2026-12-24
- 種別: 施策
- テーマ: Claude 資格, 認定試験, Claude Academy, 生成AIパスポート, G検定, QFO, トレンドKW
- 対象: `/trend/claude-certification-personal/`（新規）、`/trend/what-is-genai-passport-exam/`・`/method/g-kentei-hub/`（リンクを1本ずつ追加）
- 起票元: ユーザー（12/24）

## 何をしたか

- QFO で決めた親記事を1本公開した。答えは「個人では受けられない」で、受けられない人の次の行き先を目的別の表にした
- 難易度・勉強法・申込手順の子記事は作らない（筆者の受験体験がなく、制度の変更も多いため）
- カバーは trend の共通画像

## 使ったデータ・資料

- [claude-cert-kw-db.md](../../.workspace/data-set/cert-keyword-db/claude-cert-kw-db.md)
- Anthropic の [認定試験のFAQ](https://anthropic-partners.skilljar.com/page/faq-certifications)・[受験できる人の案内](https://anthropic-partners.skilljar.com/page/certification-eligibility)（公開直前の 12/24 に確認）

## 結果

- 測定 2027-01-21: 「Claude 資格」「個人」「無料」「日本語」の表示・クリック・順位（新規なので比較の基準なし）。28日で表示がほとんどなければ、子記事を作らず止める

## 次に使える知見

- 受験料・種類・受験の条件は変わりやすい。記事を直すときは公式の2ページを先に開く
- 作業フォルダの `node_modules` をリンクにすると、Astro のキャッシュ（`node_modules/.astro/data-store.json`）も共有になる。別の作業フォルダと同時にビルドすると EPERM で失敗するか、記事が混ざる。ビルドは1つずつ行い、exit code は `tail` などを挟まずに見る
