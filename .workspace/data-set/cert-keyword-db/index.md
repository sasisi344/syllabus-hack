# 資格キーワードDB — インデックス

> **目的**: 検索KW・通称・略称を `examId`・Hub記事・記事タイプに結びつけ、AIエージェントが記事企画・執筆時に参照するナレッジベース。  
> **正本ディレクトリ**: `.workspace/data-set/cert-keyword-db/`  
> **連動スキル**: `.agents/cert_keyword_db.md`

---

## 使い方（AIエージェント向け）

1. 記事執筆・Hub新設・クエリ拡張タスク開始時に、対象資格の `*-kw-db.md` を **Read** する
2. KW表の `記事タイプ`（hub / method / theory / career / trend / app）と `優先度` を参照し、未着手（`×`）から着手する
3. `examId` は `.workspace/.task/exam-id-catalog.md` と `src/content/config.ts` の enum を正本とする
4. 新規KWを発見したら、該当 `*-kw-db.md` に行を追記し、本インデックスの「最終更新」を更新する

---

## 対象クラスター一覧

| examId | 資格名 | KW DB | Hub記事 | クラスター充足（2026-06） |
| --- | --- | --- | --- | --- |
| `takken` | 宅地建物取引士（宅建） | [takken-kw-db.md](./takken-kw-db.md) | `method/takken-hub` | Hubのみ・スポーク未着手 |
| `boki` | 日商簿記（2・3級中心） | [boki-kw-db.md](./boki-kw-db.md) | `method/boki-hub` | Hubのみ |
| `mos` | Microsoft Office Specialist | [mos-kw-db.md](./mos-kw-db.md) | `method/mos-hub` | Hub + Method + Career あり |
| `fp` | FP2級（2026-07-11 examId独立済み） | [fp-kw-db.md](./fp-kw-db.md) | `method/fp-hub` | Hub + Method 一部 |
| `aws` | AWS認定（SAA等）+ CCNAクラスター（2026-07-11 examId独立済み） | [aws-kw-db.md](./aws-kw-db.md) | `method/aws-hub` | Hub + 少数スポーク |
| `toeic`（予定） | TOEIC L&R | [toeic-kw-db.md](./toeic-kw-db.md) | **未作成** | 全面未着手 |
| `denken` | 電験三種（第三種電気主任技術者） | [denken-kw-db.md](./denken-kw-db.md) | `method/denken-hub` | Hubのみ・スポーク未着手（波3） |
| `kiken-butsu` | 危険物取扱者（乙4等） | [kiken-butsu-kw-db.md](./kiken-butsu-kw-db.md) | `method/kiken-butsu-hub` | Hubのみ・スポーク未着手（波3） |
| `biru-kanri` | ビル管理クラスター（ビル管理士・マンション管理士・エネルギー管理士） | [biru-kanri-kw-db.md](./biru-kanri-kw-db.md) | `method/biru-kanri-hub` | Hubのみ・サブ資格別スポーク未分離（波3） |
| `doboku-sekou` | 土木施工管理技士（1級・2級） | [doboku-sekou-kw-db.md](./doboku-sekou-kw-db.md) | `method/doboku-sekou-hub` | Hubのみ・スポーク未着手（波3） |
| `chiteki-zaisan` | 知的財産管理技能検定（知財検定、1〜3級） | [chiteki-zaisan-kw-db.md](./chiteki-zaisan-kw-db.md) | `method/chiteki-zaisan-hub` | Hubのみ・スポーク未着手（2026-07-10新設） |
| `boiler-refrigeration` | ボイラー技士・冷凍機械責任者 | [boiler-refrigeration-kw-db.md](./boiler-refrigeration-kw-db.md) | `method/boiler-refrigeration-hub` | Hubのみ・スポーク未着手（2026-07-10新設） |
| `shobo-setsubi` | 消防設備士（乙6・乙4中心） | [shobo-setsubi-kw-db.md](./shobo-setsubi-kw-db.md) | `method/shobo-setsubi-hub` | Hub公開済み・スポーク未着手（2026-07-12） |
| `nw` | ネットワークスペシャリスト | [nw-kw-db.md](./nw-kw-db.md) | 親ハブ `method/advanced-ipa-hub`（NW単独Hubなし） | エース記事 nw-mermaid-hack＋スポーク nw-kakomon-ai-hack 公開済み（2026-07-12新設） |
| `fintech-it`（予定） | 金融IT検定 | [fintech-it-kw-db.md](./fintech-it-kw-db.md) | **未作成**（段階戦略: trend記事→反応見てクラスター化） | KW-DB＋リサーチ完了（2026-07-12。materials: `data-set/fintech-it-research.md`） |
| `kinzai-genai-basic` | 金融生成AIベーシック（きんざい） | [kinzai-genai-basic-kw-db.md](./kinzai-genai-basic-kw-db.md) | `trend/kinzai-genai-basic`（入口・子2本とも 2026-12-15 公開） | KW-DB＋競合実査（2026-12-15、hq:H-87） |
| `dm` | データマネジメント試験（2027年新設・仮称） | [dm-kw-db.md](./dm-kw-db.md) | `course/dm/`（20時間コース、Hub記事は独立trendなし） | コース公開済み・週次流入が低迷したためKWリサーチ実施（2026-09-27）。PassDojo等の新興専門サイトが先行しクラスター構築済みと判明、サンプル問題記事が最優先候補 |
| `common`（IPA 2027 横断） | IPA 2027年度 新試験制度（区分をまたぐ「新試験」「シラバス案」「サンプル問題」） | [ipa-2027-kw-db.md](./ipa-2027-kw-db.md) | 新規 `method/ipa-2027-new-exam-hub`（T-64、PD-D コースの後に公開） | 2026-11-14 実査。主KW「IPA 新試験 2027 対策」は中（ニュース・TAC）、「新シラバス 対策 教材」は低。区分ごとの教材の一覧は競合にない。「基本情報 2027」の QFO を 2026-12-24 に追記（新規の親1本 `trend/fe-2027-changes` を推奨） |
| `genai-pass` | 生成AIパスポート（GUGA。2026-10-26新設） | [genai-pass-kw-db.md](./genai-pass-kw-db.md) | `trend/what-is-genai-passport-exam`（独立Hubなし。コース `course/genai-pass/` は予定（未着手）） | 新シラバス変更点・更新テストの2記事（2026-10-26）。難易度・落ちた・用語集は 2026-12-24 に公開 |
| `g-kentei` | G検定（JDLA。2026-12-23新設） | [g-kentei-kw-db.md](./g-kentei-kw-db.md) | `method/g-kentei-hub` | 記事3本を指示書済み（T-105c） |
| `common`（暫定） | Claude の認定資格（Anthropic。2026-12-24新設） | [claude-cert-kw-db.md](./claude-cert-kw-db.md) | なし（1本だけ。slug 案 `trend/claude-certification-personal`） | QFO・競合実査済み。個人は受けられないため、受けられない人の選び方に絞る。クラスター化しない |
| `common`（暫定） | 日商PC検定（2026-10-26新設） | [nissho-pc-kw-db.md](./nissho-pc-kw-db.md) | なし（既存 `method/nissho-pc-kentei-ai-hack`） | KW実査・サジェスト確認済み。需要は「履歴書」「意味ない」「MOS比較」「何級から」に集中。「生成AI」はサジェスト0件で差別化の軸 |
| `marketing` | マーケティング入門（非資格コース） | [marketing-kw-db.md](./marketing-kw-db.md) | コースTOPタイトル案 | 2026-11-18 最終更新。35候補すべて実査済み。主軸「マーケティング 入門 練習問題」、タイトル・description・全8章のKW案を作成 |
| `common`（暫定） | 検定と資格の違い・サーティファイの検定（2026-12-25新設） | [certify-kw-db.md](./certify-kw-db.md) | なし | 入口5本の QFO の構成まで。記事は未着手 |

※ examId の正本は [exam-id-catalog.md](../../.task/exam-id-catalog.md) と `src/content/config.ts` の enum。

---

## KW → examId クイック逆引き

| 検索KW・通称（代表） | examId | 備考 |
| --- | --- | --- |
| 宅建、宅地建物取引士、権利関係、宅建業法 | `takken` | 民法・業法・法令制限の3本柱 |
| 簿記、日商簿記、仕訳、工業簿記、原価計算 | `boki` | 1〜初級含むがサイトは2・3級中心 |
| MOS、Excel資格、Word資格、MOS Master | `mos` | Microsoft公式のパフォーマンス試験 |
| FP、FP2級、FP3級、AFP、ファイナンシャルプランナー | `fp` | きんざい / 日本FP協会の2団体 |
| AWS、SAA、ソリューションアーキテクト、クラウド資格 | `aws` | CCNA・LPICとクラスター |
| TOEIC、英語資格、リスニング、リーディング | `toeic`（未登録） | AI音声活用に差別化 |
| 消防設備士、乙6、乙4、消火器、鑑別、ビルメン | `shobo-setsubi` | 実技（鑑別・記述式）×AI添削に差別化 |
| 金融IT検定、勘定系、全銀ネット、フィンテック資格 | `fintech-it`（未登録） | 過去問ゼロ→シラバス用語×AI対話学習に差別化 |
| Claude 資格、Anthropic 資格、Claude 認定資格、Claude Certified Architect | `common`（暫定） | 「Claude で資格を勉強する」（P10）とは意図が別 |
| 金融生成AIベーシック、金融生成AIパスポート、生成AI 金融 資格 | `kinzai-genai-basic` | 生成AIパスポートとの取り違えが多い→違いを明記。出題はリスク・法令が中心 |

---

## 記事タイプとフレームワーク対応

| 記事タイプ | カテゴリ | 推奨フレームワーク | タイトルパターン（restructure-plan準拠） |
| --- | --- | --- | --- |
| hub | method | BEAF | `{資格名} 完全攻略ガイド｜{ターゲット}の最短ロードマップ` |
| method | method | BEAF / PASONA | `{問題/状況}を{AI/手法}で{解決}する` |
| theory | theory | QUEST | `{用語名}とは？{一文解説}【{資格名}】` |
| career | career | BEAF | `{職種/状況}が{資格名}で{成果}を得る方法` |
| trend | trend | QUEST | 試験制度変更・日程・合格率ニュース |
| app | app | PASONA | `{資格名} {問題種別}ドリル — AIが{機能説明}` |

---

## 関連ドキュメント

| ファイル | 用途 |
| --- | --- |
| `.agents/cert_keyword_db.md` | 本DBの参照手順（スキル定義） |
| `.workspace/.task/exam-id-catalog.md` | examId 正本カタログ |
| `.workspace/.task/task-archieve/restructure-plan-2026-06.md` | クラスター充足率・Phase 2 優先度（アーカイブ済み） |
| `.agents/cert_hub_template.md` | Hub記事構成テンプレート |
| `.agents/tag_rules.md` | タグ正規名（拡張候補あり） |

---

**最終更新**: 2026-12-25（certify-kw-db.md を新設）／2026-12-24（claude-cert-kw-db.md を新設、ipa-2027-kw-db.md に「基本情報 2027」の QFO を追記）／2026-12-24（資格をまたぐトレンドKWの需要調査 → [trend-kw-research-2026-12.md](../trend-kw-research-2026-12.md)）／2026-12-23（g-kentei-kw-db.md を新設）／2026-11-18（marketing-kw-db.md を新設）／2026-11-14（IPA 2027 横断の ipa-2027-kw-db.md を新設）/2026-10-26（日商PC検定の nissho-pc-kw-db.md を新設）/2026-10-21（aws-kw-db に CCNAサブネット計算の実査行を追記）／2026-10-06（aws-kw-db に P3/P2/P4 実査行を追記）／2026-09-27（P10「資格名×AI」横断リサーチ → [p10-ai-query-research-2026-09.md](./p10-ai-query-research-2026-09.md)。boki/takken/aws/fp/denkenのDBにP10行を追記）
**次回リサーチ候補**: 消防設備士スポーク2本（鑑別×AI／落ちた原因）、金融IT検定 第1弾trend記事、TOEIC Hub 新設（ユーザー判断待ち）、GSCクエリCSVとの突合
