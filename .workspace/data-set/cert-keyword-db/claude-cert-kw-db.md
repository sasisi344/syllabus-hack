# Claude の認定資格 キーワードDB

> **対象**: Anthropic の Claude 認定資格（Claude Certification）と、無料講座 Claude Academy の修了証
> **examId**: `common`（暫定。単独の examId は作らない）
> **Hub**: なし。**作るのは1本だけ**で、クラスターにはしない
> **調査基準日**: 2026-12-24。Googleサジェスト（28語）、WebSearch 6本、競合10ページの本文、Anthropic の公式ページ。検索数の実数と日本での実際の順位は未取得（WebSearch は米国からの検索）。元の需要調査は [trend-kw-research-2026-12.md](../trend-kw-research-2026-12.md)

## 判断: 1本だけ作る（基本情報の親の後）

- 主KW は「Claude 資格」、副は「個人」「無料」「日本語」。slug 案 `trend/claude-certification-personal`、題名案「Claudeの資格は個人で受けられる？受けられないときの選び方」
- **作る理由**: 需要の倍率が調べた語で最大（5.9）。「claude 資格 個人」「claude code 資格 個人」「anthropic 資格 個人」とサジェストに「個人」が出る。答えは「受けられない」で、読者には次の行き先が要る。当サイトには行き先になる生成AIパスポート・G検定の記事がすでにある
- **1本に絞る理由**: 個人で受けられないことは競合10本のほとんどが答えていて、[re-study.jp](https://re-study.jp/claude-certification/) は代わりの資格の比較まで書いている。受験料・種類・問題数・言語が半年で何度も変わり、直し続ける手間が大きい。筆者の受験体験もない。自サイトの GSC の表示は0
- **やめる条件**: 公開から28日で表示がほとんど付かなければ、子は作らず更新も止める。個人の受験が始まったら調べ直す
- **下書き `trend/anthropic-ai-academy-start`**（`draft: true`）: 本文が旧名称・旧モデル（Claude 3.5 Sonnet）の前提で、「英語ベース」も今と合わない。文章は使わず、題材（無料講座）だけを新しい記事の節で受ける

## サジェストの向き

| 向き | 語 |
|---|---|
| 否定 | 「意味ない」は0件。受けられない不安は「個人」に出る |
| 肯定 | メリット 1、無料 4（公式 認定 資格 無料・claude code 資格 無料） |
| 中立 | 難易度・日本語・申し込み・種類・勉強（勉強時間・勉強方法）・有効期限・問題（問題集）・費用・受け方・合格率。anthropic academy 10（日本語・無料・資格・順番）、修了証 1 |

- 「claude で 資格 勉強」は、Claude を使って別の資格を勉強する意図。P10 の既存記事（`method/practice-guide-ipa` など）が受ける

## 問いの一覧と受け先

競合10ページ: re-study、ainformation、ai-heartland、smartscope、DX/AI研究所、Shift Forward、note（個人）、claudedojo、サーバーワークス、Qiita（個人）。

| 問い | 方向性パターン | 向き | 競合の答え | 受け先 | 答えに使う事実 |
|---|---|---|---|---|---|
| 個人で受けられるか | P4 | 否定 | 多い | **新規の冒頭** | 受けられない。Claude Partner Network の加盟組織で働く人だけ。個人のメールは不可（A・B） |
| 自分の会社なら受けられるか、どう確かめるか | P4 | 中立 | 中 | 新規の節 | 社内のパートナー担当者に聞く。未登録のドメインの追加は7〜10日（A・B） |
| 個人事業主・フリーランスは | P4 | 否定 | 中 | 新規の節 | 加盟は組織単位。「10人以上」は note の個人記事の話で、**公式では未確認** |
| 無料で取れるものはあるか | P4 | 肯定 | 多い | 新規の節 | Claude Academy は公開・無料。クイズに合格すると修了証（B・C） |
| 修了証と認定資格は同じか | P3 | 中立 | 多い | 新規の節 | 別物。修了証は受講とクイズの記録、認定は監督つきの試験（B） |
| 受けられない人は何を選ぶか | P3×P4 | 中立 | **少**（生成AIパスポートに触れるのは2本。目的別に比べるのは re-study だけ） | **新規・一番の差** | 使えるようになりたい → Claude Academy、個人で受けられる試験がよい → 生成AIパスポート・G検定（既存記事へ） |
| 日本語で受けられるか | P4 | 中立 | 多い（古い記事には「英語のみ」が残る） | 新規の表の1行 | 英語と日本語で受けられる。翻訳ツールは不可（A） |
| 種類と費用 | P8 | 中立 | 多い | 新規の表 | 5種類、99・125・175ドル（A） |
| 有効期限 | P8 | 中立 | 多い | 新規の表の1行 | 取得から12か月（A・B） |
| 難易度・合格率 | P8 | 中立 | 中（個人の体感が中心） | 作らない | 合格点は 100〜1,000 の 720（A）。公式の難易度・合格率は見つからない |
| 勉強時間・勉強方法・問題集 | P6 | 中立 | 多い（受験者・研修会社） | 作らない | 受けられない読者が多く、筆者の体験もない |
| 申し込みの手順 | P8 | 中立 | 多い | 作らない（公式へ送る） | 2026-11-12 に手順が変わった（A） |
| Claude Code の資格はあるか | P8 | 中立 | 中（ai-heartland・re-study） | 新規の FAQ | 5種類の名前に Claude Code 単独の試験はない（A） |
| 生成AIパスポートとは・難易度 | P8 | 中立 | 高 | **既存** `trend/what-is-genai-passport-exam` ほか | — |
| G検定の始め方 | P6 | 中立 | 高 | **既存** `method/g-kentei-hub`・`method/g-kentei-study-start` | — |

## キーワードマップ

| KW | 方向性パターン | 検索意図 | 記事タイプ | 占拠度（実査） | 上位の顔ぶれ | 優先度 | 状態 | 差別化角度 | 既存記事slug |
|---|---|---|---|---|---|---|---|---|---|
| Claude 資格 | P8×P4 | どんな資格で、自分も取れるか | trend（**主KW**） | 中〜高 | Anthropic 公式、サーバーワークス、DX/AI研究所、Qiita、smartscope | 中 | 公開済み（`/trend/claude-certification-personal/`、2026-12-24） | 受けられない人の次の行き先を、目的別に1つ選べる | — |
| Claude 資格 個人 | P4 | 個人で申し込めるか | 副KW（冒頭の答え） | 中 | note 個人、re-study、ainformation、Shift Forward、ai-heartland | 中 | × | 同上 | — |
| Claude 資格 無料 | P4 | 無料で取れるか | 副KW（節） | 中 | 同上 | 中 | × | 修了証と認定資格の違いを先に示す | — |
| Claude 資格 日本語 | P4 | 日本語で受けられるか | 副KW（表の1行） | 中 | re-study、ai-heartland、smartscope、個人ブログ | 低 | × | 公式FAQの確認日つきで示す | — |
| Claude 資格 難易度 | P8 | どれくらい難しいか | 作らない | 中〜高 | 受験者のブログ、AI専門メディア | 低 | 見送り | 体験も公式の数字もない | — |
| Anthropic 資格 | P8 | 同上 | 副KW（本文に1回） | 中〜高 | 同上 | 低 | × | — | — |
| Anthropic Academy 日本語 | P4 | 無料講座を日本語で学べるか | 節で受ける | 中（二次情報） | AI革命、個人 | 低 | 保留 | 旧 Anthropic Academy は Claude Academy に移っている | `anthropic-ai-academy-start`（未公開の下書き） |

## 見出し案

冒頭の答え: 「個人では受けられません（2026年12月時点）。受けられるのは、Claude Partner Network に加盟した会社などで働く人だけです」

1. 受けられる人の条件と、会社への確かめ方
2. 認定資格の種類・費用・言語（表1つ。確認日つき）
3. 無料の修了証は、認定資格とは別のもの
4. 受けられないときの選び方（使えるようになりたい／個人で受けられる試験がよい／会社が加盟している、の表）
5. よくある質問（日本語で受けられるか／Claude Code の資格はあるか／有効期限は）

- 送り先: `trend/what-is-genai-passport-exam`、`method/g-kentei-hub`
- 「取れば有利」「必要ない」とは書かない。公開の直前に A・B をもう一度開いて数字を確かめる

## 公式の出典（確認日 2026-12-24）

| 記号 | ページ | 確かめたこと |
|---|---|---|
| A | [Anthropic Partner Academy 認定FAQ](https://anthropic-partners.skilljar.com/page/faq-certifications) | 受験条件、5種類と受験料、18歳以上、英語と日本語、720点、12か月 |
| B | [Who can take a Claude certification exam](https://anthropic-partners.skilljar.com/page/certification-eligibility) | 加盟組織の人だけ、非加盟の人は Claude Academy へ、修了証と認定の違い |
| C | [Claude Academy](https://academy.claude.com/) | 無料の公開講座 |

- A と B で支払いの説明が違う（B は Partner Academy で払う古い手順）。新しい A に合わせる
- [需要調査](../trend-kw-research-2026-12.md)で「公式で未確認」だった**日本語での受験は、A で確認できた**
- **未確認**: パートナー加盟の人数の条件、Claude Academy の講座ごとの日本語対応（二次情報では一部の動画が日本語吹き替え）、修了証に無料アカウントで足りるか（二次情報のみ）

## 企業向けの子（2026-12-25 追加）

ユーザーの提案で、会社で取る意味を別の記事に分けた。材料は `../claude-cert-company-notes-2026-12-25.md`。Google サジェスト（2026-12-25）で「claude partner network」に 条件・メリット・個人・日本 企業・加盟企業、「claude 研修」に 法人・無料・おすすめ が出た。「claude 資格 企業」は候補なし。検索数と順位は未確認。

| KW | 方向性パターン | 読者の問い | 受ける記事 | 状態 |
|---|---|---|---|---|
| Claude 資格 会社／claude partner network 条件・メリット | P5 | 会社で取る意味と、加盟の条件・費用は何か | `trend/claude-certification-company` | 公開済み（`/trend/claude-certification-company/`、2026-12-25） |

個人向けの記事の加盟の人数は、公式の FAQ で従業員10人以上と分かり、2026-12-25 に直した。
