# AI の実行結果を Sonnet のサブエージェントで作り直す 監査記録

- 日付: 2026-12-19 ／ 監査: CC（hq のセッション。書き手も CC 本体）
- 依頼: ユーザー（2026-12-19）「AI で実行したことの欄を、CC のモデルで実行するように。Sonnet で別エージェントを立てて実行し、結果を貼る」。10本も作り直す、筆者の callout とつながる節は残す（ユーザー回答）
- 決まり: 新規 `.agents/ai_run_rules.md`。`learner_experience.md`・`CLAUDE.md`・`post_writer.md`・ブランド・マントラ（hq の正本も）を更新
- 実行記録: `.workspace/ai-runs/<slug>/2026-12-19-sonnet-*.md`（送ったメッセージと回答の全文）

## 判定

**公開可**

| 記事 | 扱い | ひとこと |
|---|---|---|
| `career/shuukatsu-shikaku-imi-nai` | 差し替え（Claude 2回の会話） | 架空の学習ログは同じ。本文の「筆者の実行記録」を「実行記録」に |
| `method/notebooklm-features-guide` | ステップ2だけ差し替え | ステップ3は NotebookLM の機能なので記録を残した。本文の参照（下位層→ネットワーク層の説明）を直した |
| `method/nw-mermaid-hack` | 3か所差し替え | 要件→図、障害の想像（同じ会話の続き）、手書き写真の読み取り。参考図は ChatGPT で作った材料と明記して残した |
| `theory/aws-concept-metaphor-hack` | 差し替え | |
| `theory/hicchi-shikaku-toha` | 差し替え | 回答の条文番号の誤りを本文で指摘 |
| `method/ai-dj-pomodoro` | 残して追加 | exp あり。Gemini の音楽生成は Sonnet ではできないので、未実行だった1つ目のプロンプトを実行 |
| `method/new-ipa-exam-study-strategy` | 残して追加 | exp あり |
| `method/secretarial-cost-time-knowledge` | 残して追加 | think あり |
| `theory/shikaku-kamoku-menjo-ichiran` | 残して追加 | exp あり。回答の誤り2点を本文で指摘。公式でない対象表のリンクを実施団体の案内へ差し替え |
| `trend/ccna-vs-aws-saa` | 残して追加 | exp あり。2つのプロンプトを別の会話で実行 |

## 機械チェック

- admin-lint: 10本 ERROR 0・WARN 0。`**` は shuukatsu のプロンプトのコード内だけ（決まりどおり）
- ビルド: 成功（920ページ）。glob-loader の「Duplicate id」警告が編集した9本に出たが、ビルド後の HTML は新しい本文になっていることを全10本で確かめた
- Mermaid: プレビューをブラウザで開き、追加した3つ（nw-mermaid の障害図・写真の図、aws の経路図）がエラーなしで描けることを確かめた

## ファクトチェック（回答の事実）

| 記事 | 回答の主張 | 出典 | 確認日 | 結果 |
|---|---|---|---|---|
| hicchi | 割合は「施行規則15条の2」 | e-Gov 法令 API（332M50004000012 第15条の5の3・第15条の2） | 2026-12-19 | **誤り**。正しくは15条の5の3（5分の1以上・案内所等は1以上）。15条の2は営業保証金の有価証券。本文で指摘 |
| hicchi | 基準を欠いたら2週間以内に措置 | e-Gov 法令 API（327AC1000000176 第31条の3第3項） | 2026-12-19 | 一致 |
| shikaku-kamoku | 応用情報が免除対象か断定できない／高度区分に限られる可能性 | 中小企業庁 Q&A、実施団体の過去の試験案内（応用情報は経営情報システムの免除対象） | 2026-12-19 | **後ろ向きの誤り**。本文で指摘 |
| shikaku-kamoku | 実施団体は中小企業診断協会 | https://www.chusho.meti.go.jp/shindanshi/download/qanndamezasu.pdf（指定試験機関は日本中小企業診断士協会連合会） | 2026-12-19 | **旧名**。本文で指摘 |
| new-ipa | 確認問題の答え | 計算（1011＋0110＝10001＝17、擬似コードは42） | 2026-12-19 | CC が計算して記載 |
| nw-mermaid | VRRP の切り替えは既定で約3秒、プリエンプトは既定で有効 | RFC 5798（Master_Down_Interval＝3×広告間隔＋Skew、Preempt_Mode 既定 True） | 2026-12-19 | 一致。要件に書かれていない点は本文で注記 |
| ccna | 各サブネットで5個の IP を予約、サブネットは1つの AZ | AWS VPC ユーザーガイド | 2026-12-19 | 一致 |

## 書き方の検収

| 見る点 | 結果 |
|---|---|
| 見出しは「Claude（Sonnet 5.5）で実行した結果」、最初の文に実行日とツールなしの条件 | ○ |
| AI の言葉を筆者の言葉・体験として書かない | ○ |
| 筆者の callout を書き換えない | ○（5本とも元の節ごと残した） |
| Sonnet が作れない画像・音楽を載せない | ○ |
