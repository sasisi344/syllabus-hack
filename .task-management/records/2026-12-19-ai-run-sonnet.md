# AI の実行結果を Sonnet のサブエージェントで作り直す（2026-12-19）

- 依頼: ユーザー（2026-12-19）。起票なしで直接実施
- 公開: 2026-12-19（SH main `468de51`、deploy 成功。本番で新しい節を確かめた）
- 決まり: `.agents/ai_run_rules.md`（新規）。AI の実行結果は、CC が Sonnet のサブエージェントで記事のプロンプトを実行し、その回答を貼る。2026-11-15 の「実行結果は載せない」を改めた
- 対象10本: 差し替え5本（shuukatsu-shikaku-imi-nai・notebooklm-features-guide（ステップ2）・nw-mermaid-hack（3か所）・aws-concept-metaphor-hack・hicchi-shikaku-toha）、筆者の callout があるので元の節を残して追加5本（ai-dj-pomodoro・new-ipa-exam-study-strategy・secretarial-cost-time-knowledge・shikaku-kamoku-menjo-ichiran・ccna-vs-aws-saa）
- 回答の誤りを本文で指摘: 宅建の省令の条番号、診断士の免除対象と実施団体名
- 実行記録: `.workspace/ai-runs/`、検収: `.workspace/admin-review/2026-12-19-ai-run-sonnet.md`
