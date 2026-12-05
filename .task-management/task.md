# シラバスハック タスク

運用ルールは同じフォルダの `CLAUDE.md`。索引だけ読み、必要な ID の本文だけ開く。完了したら `records/` へ。

**11月の柱（2026-10-31 制定、hq:H-24・H-25・H-28・H-29）**: AdSense 合格。①11/05 デプロイ → 12/01 再申請（11/14 ユーザー決定で 11/15 から延期。2026-11-24 時点で未申請、T-07）、②公開中の記事204本を全面リライト（T-11〜T-13）、③20時間コース: **生成AIパスポートを最優先**（T-20〜T-25）、既存コースの全面リライト（T-18・T-19・T-53）、マーケティング基礎講座の追加（T-30・T-48・T-49）。新しいコースは11月中は draft で作り、公開は審査結果の後（2026-10-31 ユーザー決定）。

**申請前の進め方（2026-11-24 ユーザー決定）**: リライトの残り（T-13 の C08〜C11、T-18 の g-kentei、T-19）を進める。新規記事の追加も続ける（T-35・T-59・T-49 など）。

## 索引

| ID | 状態 | 優先 | 規模 | タスク | 担当 | 予定日 | 基準 | 起票元 | 関連 |
|---|---|---|---|---|---|---|---|---|---|
| T-07 | 時期待ち | 1 | S | AdSense に再申請する（11/14 ユーザー決定で 11/15 → 12/01 に延期。それまでコンテンツを厚くする） | ユーザー | 12/01 | 再開 12/01 | hq:H-25 | records T-06・T-63・T-64 |
| T-08 | データ待ち | 1 | S | 審査結果を記録し、次の手を決める（不合格なら理由と再申請の間隔） | 両方 | 12/15ごろ | 申請 12/01 | hq:H-25 | T-07 |
| T-13 | 完了 | 1 | L | 全面リライト ウェーブC: 10/19〜25 に刷新した109本（C01〜C11 すべて公開済み。C09〜C11 の29本は 11/27 に検収・公開、記録 `admin-review/2026-11-26-T-13-C09-C11-T-18-gk1.md`） | Codex | 11/29 | — | hq:H-28 | 2026-11-01-T-11-rewrite-wave-a.md・2026-11-02-T-12-rewrite-wave-b.md |
| T-14 | 完了 | 2 | M | リライトで置いた AI_EXAMPLE のプロンプトを実行し、回答・画面を用意する（随時） | ユーザー | 11/30 | 11/15 ユーザー決定で実行例は載せない。11/30 に残りのマーカー135個を全記事・コースから消した | hq:H-28 | T-11〜T-13 |
| T-15 | 完了 | 2 | M | LEARNER_NOTE の候補を callout で記入するか削除する（記事・コース、随時） | ユーザー | 11/30 | 11/30 ユーザー決定で LEARNER_NOTE を廃止。未記入のマーカー122個を全記事・コースから消した（記入済みは反映済み） | hq:H-28 | `.workspace/projects/learner-notes/learner-notes-sheet.md` |
| T-16 | ユーザー待ち | 3 | L | 画像の段階B: 検収済みの記事のサムネイル・説明画像をまとめて作る（生成にはユーザーの指示が要る。T-67 の draft 3本のカバーは 12/05 に Codex が作成・検収済み） | Codex | 2026-12 | — | hq:H-28 | — |
| T-17 | データ待ち | 2 | M | 保留136本（リライト済み97・C08〜C11 39）を m11 のデータで残す／外すに再判定する | Claude | m11取得後 | 変更 11/20（C07 まで） | 旧TODO | T-13 |
| T-18 | 完了 | 1 | L | 既存コースの全面リライト（11月分: ip・sg・g-kentei すべて公開済み。gk1・gk2 は 11/27 に検収・公開、記録 `admin-review/2026-11-27-T-18-gk2.md`） | Codex | 11/30 | 11/27 公開 | hq:H-29 | 2026-10-31-T-53-diagnosis-routing.md |
| T-19 | 時期待ち | 2 | L | 既存コースの全面リライト（12月分: sc → dm → pd-s → pd-m → ai-work） | Codex | 12/20 | 再開 2026-12 | hq:H-29 | T-18 |
| T-24 | 時期待ち | 2 | M | 生成AIパスポート 公式テキストとコース・クイズを照合する（タスクI） | 両方 | 11/30 | 再開 11/24 | hq:H-29 | records T-22 |
| T-25 | 完了 | 1 | M | 生成AIパスポート コースの公開と導線（11/14 公開・11/15 本番確認・GA4 確認済み） | Claude | 11/15 | — | hq:H-29 | T-31・T-65 |
| T-26 | 保留 | 3 | L | 基本情報技術者 コース（設計・本文）。11月は生成AIパスポート・既存コース・マーケティングを優先し、12月に着手を判断 | 両方 | — | 再開 2026-12 | hq:H-29 | T-41 |
| T-30 | 完了 | 2 | L | マーケティング基礎講座 第1〜4章（draft。11/20 main 取り込み済み、LEARNER_NOTE 6個は 11/27 記入済み） | ユーザー | 11/27 | — | hq:H-26 | 2026-11-19-T-48-marketing-course-setup.md |
| T-31 | 着手可 | 2 | S | `/course/` 一覧の文言を、資格以外のコースが並んでも合う形に直す | Claude | 12/10 | — | 旧TODO | T-25 |
| T-32 | 着手可 | 2 | M | アクセスデータの取得を週次から月次へ切り替える（取得仕様・`/weekly-report`） | Claude | 11/30 | — | hq | — |
| T-33 | 時期待ち | 2 | M | Gemini の Gem → スキル統合に合わせてコラムを更新し、KW を再実査する | Codex | 11/20 | 再開 11/17 | 旧schedule | — |
| T-34 | 時期待ち | 3 | S | フッター広告枠（10/31 に外した）を戻すかを、審査結果の後に決める | ユーザー | 12/15 | 再開 審査結果後 | 旧schedule | T-08 |
| T-35 | 着手可 | 3 | L | 生成AIパスポート 用語解説コラム8本（タスクE。コース本文と重なる節は後から切り出す） | Codex | 11/30 | — | hq:H-29 | records T-22 |
| T-36 | ユーザー待ち | 3 | M | 日商PC検定「意味ない？」ドラフトの仕上げ（LEARNER_NOTE 3か所・FACT_CHECK 2か所）と公開 | 両方 | 12/10 | — | 旧TODO | — |
| T-37 | ユーザー待ち | 3 | S | 筆者の判断待ちの小項目（用語DBの confirmed、用語の定期調査、`ip-discard-strategy` の「最短」ほか） | ユーザー | 12/10 | — | 旧TODO | — |
| T-38 | 着手可 | 3 | S | Threads の投稿リンクに UTM を付ける（`/sns-post` の運用ルールを更新） | Claude | 11/20 | — | 旧w42 | — |
| T-39 | 保留 | 3 | M | note 記事「シラバスとAIで20時間コースを作るロジック」の検証と仕上げ | 両方 | — | — | 旧TODO | — |
| T-40 | 保留 | 3 | L | 「資格名＋AI」記事を非IPA資格に展開する（審査結果の後に判断） | Codex | — | 再開 2026-12 | 旧TODO | — |
| T-41 | 保留 | 3 | M | 次の20時間コースの候補を決める（AP・CCNA・AWS SAA・FP・秘書検定。PD-D は T-62 で決定済み） | 両方 | — | 再開 2026-12 | 旧TODO | — |
| T-42 | 保留 | 3 | M | コースの Tier2（有料 note）で何を売るかを決める | ユーザー | — | — | 旧TODO | — |
| T-43 | 保留 | 3 | M | Threads「テキスト」機能で保存用コンテンツを配る仕組み（機能の実機確認から） | 両方 | — | — | 旧TODO | — |
| T-44 | 時期待ち | 3 | M | 作業層の残り（`.workspace/.task/` の access-data・adsense-inventory ほか）を標準の場所へ移す | Claude | 12/15 | 再開 2026-12 | hq | — |
| T-45 | 時期待ち | 3 | S | 生成AI実務練習コース・Gemini コラムの見直し（主軸KWの再実査、Workspace・教育機関の Gem 移行の注記） | Claude | 2027-03 | 再開 2027-03 | 旧schedule | — |
| T-46 | 時期待ち | 3 | S | 令和9年度の土木施工管理技術検定の日程を `doboku-sekou-hub` に反映する（公表後） | Codex | 公表後 | — | 旧TODO | — |
| T-47 | 時期待ち | 3 | M | 生成AIパスポート 新シラバス初回試験（2027-02）の後に、コース・問題を見直す | 両方 | 2027-03 | 再開 2027-03 | 旧TODO | — |
| T-50 | 時期待ち | 3 | L | マーケティング ①物を売るコピーライティング コースの設計と本文 | 両方 | 2026-12 | 再開 2026-12 | ユーザー | T-49 |
| T-51 | 時期待ち | 3 | L | マーケティング ②市場を創る構想力 コースの設計と本文 | 両方 | 2027-01 | 再開 2027-01 | ユーザー | T-50 |
| T-52 | 時期待ち | 3 | L | マーケティング ③リサーチからはじめて戦略的に売り込む コースの設計と本文 | 両方 | 2027-02 | 再開 2027-02 | ユーザー | T-51 |
| T-58 | 完了 | 2 | S | CTR の低い2本（`ccna-vs-aws-saa`・`mos-vs-itp-job-hunting`）の title・description を直す（指示書 `2026-11-20-T-58.md`。書き手は CC のサブエージェント） | Claude | 11/21 | 11/20 公開 | 分析:2026-10 | T-61 |
| T-59 | 着手可 | 2 | M | 「シラバス」系クエリの KW 実査と、応用情報・基本情報のシラバス記事を作るかの判断 | Claude | 11/20 | — | 分析:2026-10 | records T-54 |
| T-60 | 時期待ち | 3 | M | 「捨てる」「いらない」型を他の資格へ広げる KW 実査（FE・SG・IT パスポート、冷凍ほか） | Claude | 12/10 | 再開 m11取得後 | 分析:2026-10 | T-61 |
| T-61 | データ待ち | 2 | M | m10 の強い・弱いページを m11 で効果測定する（「捨てる」系・Mermaid・ハブ・ウェーブC） | Claude | m11取得後 | 変更 11/01 | 分析:2026-10 | T-17 |
| T-63 | 完了 | 1 | L | PD-D 20時間コース（11/14 に全章・TOP・問題を検収して公開、2f4f709。残りは筆者の LEARNER_NOTE・AI_EXAMPLE） | ユーザー | 11/30 | 11/30 マーカーを消して完了（T-15） | ユーザー | records T-62・T-64 |
| T-64 | 完了 | 1 | M | 2027年度 IPA 新試験の対策一覧 hub 記事（11/14 に検収・公開、2f4f709。残りは AI_EXAMPLE 2個） | ユーザー | 11/30 | 11/30 マーカーを消して完了（T-14） | ユーザー | T-63 |
| T-65 | 完了 | 1 | S | コースTOP 2本を GSC の URL 検査で「インデックス登録をリクエスト」（`/course/pd-d/`・`/course/genai-pass/`。TOP だけ） | Claude | 11/15 | 11/15 リクエスト済み・IndexNow 送信済み | ユーザー | T-63・T-25 |
| T-66 | 完了 | 1 | M | `trend/ipa-2027-restructuring` を新試験制度の最新情報にリライト（8区分の扱い・数字を IPA で確認、コースへの導線、FE はコース準備中と明記） | Codex | 11/16 | 11/15 公開（373a94e）・本番確認・IndexNow 送信済み | ユーザー | T-64・T-26 |
| T-76 | データ待ち | 1 | M | 審査結果の後に、12/05 に作った draft（記事7本・マーケティング講座 第5〜8章）を公開する | Claude | 審査結果後 | 再開 T-08 の結果 | ユーザー（12/05） | T-08・T-49・T-67・T-73〜T-75 |

## 本文

### T-07 AdSense 再申請

- ユーザーが AdSense の管理画面で申請する。申請日を hq の `kpi.md` に書く
- 11/14 の T-06 で条件（エラーなし・停止と統合の反映が始まっている）を満たしたと判定。根拠は `.workspace/.task/access-data/t06-monitoring-2026-11-14.md`
- 2026-11-14 ユーザー決定: 再申請を 12/01 に延期。それまでに PD-D コース（T-63）と新試験の hub（T-64）を公開し、コンテンツを厚くする
- 11/28〜11/30 に CC が T-06 と同じ確認（停止・統合の 404・転送、サイトマップ、表示回数）を API でやり直し、新しく公開したページにエラーがないことを確かめてから申請する
- **11/29 CC 確認済み: 申請の条件を満たす**（停止33本は404、統合30本は正しく転送、サイトマップはエラー0、新規24ページは全部200、内部リンク切れ0。表示は 164.6 回/日で整理前の 125.4 より上）。根拠は `.workspace/.task/access-data/t07-precheck-2026-11-29.md`。サイトマップに noindex のページ35件（`/blog/2/`〜`/blog/35/`・`/search/`）が入っていたので外す修正を作った（2026-11-29 ユーザー承認で公開。サイトマップは435→400件）
- 2026-11-24 ユーザー確認: シラバスハックは**未申請**。11/23 の「11/18 に申請済み」（inbox I-28）は生ごみ手帖の申請（11/19、`NG:T-72`）との取り違え。I-28 で一度 records に移したが、この日に戻した

### T-08 審査結果

- 結果（合格／不合格と理由）を `records/` に記録し、hq の `adsense-redesign.md` §4 と `kpi.md` を更新
- 合格: 広告の配置を決める（別タスク）。新コースの公開（T-25、マーケティング基礎講座）へ
- 不合格: 理由を見て次の申請までの間隔と直す点を決める。リライトの効果は12月以降に出るので、すぐには再申請しない
- 結果が出たら T-76（12/05 に作った draft の公開と、その前にやること）へ

### T-76 審査後に行うこと（12/05 の draft の公開）

- 2026-12-05 ユーザー指示「審査後に行うことを記録しておいて」。T-08 で結果が出たら着手する。合格でも不合格でも、公開するかと時期はユーザーと決める（不合格なら記事を足すことが次の申請の材料になるかを T-08 で判断）
- 公開の手順は `.agents/workflows/post-complete.md`。`draft: false` にし、`lastmod` を公開日にする。`publishDate` は 2026-12-05 のまま（決まり）。deploy が走るので、ルート `CLAUDE.md` の承認の表を出してから main へ
- 対象と、それぞれ公開の前にやること:

| 記事 | 公開の前にやること | 出どころ |
|---|---|---|
| `method/genai-input-check-practice`（T-73） | 受けるリンク3か所を足す: `trend/genai-risk-cases-explained`（入力の系統の防ぎ方の段落）、`method/ai-skill-rules-setup`（社内規定の段落）、生成AIパスポート第6章の `relatedPosts` | admin-review/2026-12-05-T-73.md |
| `method/shikaku-fugoukaku-minaoshi`（T-74） | 再受験の節（2026年12月5日時点）を IPA で確かめ直す。12/28 からの休止・1月中旬の申込み再開・1月下旬の試験再開が過ぎていれば、節の時点と表を直す（FAQ の2問目も）。受けるリンク3か所: `method/shikaku-benkyou-akirameru-timing`・`method/itp-hub`・`app/ip-field-drill`（アウトライン §6） | admin-review/2026-12-05-T-74.md |
| `career/skill-goal-questions`（T-75） | `career/company-certification-support` を同時に公開しないなら、そこへのリンク（演習の節末）を外す。受けるリンク3か所: `company-certification-support`・`theory/reskilling-basics`・`method/self-loop-ai-learning`（アウトライン §6） | admin-review/2026-12-05-T-75.md |
| `career/company-certification-support`（T-67） | T-75 と同時か先に出す。T-75 からのリンクを受ける | admin-review/2026-12-05-T-67.md |
| `career/genai-passport-hiring-assignment`（T-67） | 読者が採用担当でサイトの読者から外れるので、公開するかをユーザーと決める（12/05 ユーザー決定「審査結果の後に決める」）。出すなら `method/genai-cert-study-plan` から受けるリンク | admin-review/2026-12-05-T-67.md |
| `method/secretary-scheduling-practice`（T-67） | `method/secretarial-cost-time-knowledge` から受けるリンク | admin-review/2026-12-05-T-67.md |
| `method/prompt-writing-practice-problems`（T-67） | — | admin-review/2026-12-05-T-67.md |
| マーケティング基礎講座 第5〜8章・TOP・問題（T-49） | コース全体の公開は T-25 の流れで。`/theory/swot-analysis/`・`/theory/product-life-cycle/`・`/theory/balanced-scorecard/` から受けるリンクを検討。筆者が通しで学習して think・exp を足すかはユーザー次第 | admin-review/2026-12-05-T-49.md |

- 共通: 審査の前は置かなかったアフィリエイト・広告は、T-34 と広告の配置のタスクで決めてから足す（T-74 のアウトライン §4 に、参考書を置く場所の案がある）
- 完了条件: 上の表の公開すると決めたものが本番にあり、受けるリンクを足し終え、records に公開日と URL がある

### T-13 全面リライト ウェーブC

- 10/19〜25 に書き直した110本。深さは「部分」（欠けている要素だけ足し、リードとまとめを直す）
- 11/13 ごろ、A・B の検収で見つかった直しを README の基準に入れてから `plan.py orders --wave C` で指示書を作る
- 検収が遅れたら、本数は減らさず深さを落とす（README §1）
- 指示書には `.workspace/projects/rewrite-2026-11/wave-c-notes.md` の申し送り（PD-D シラバス案の公開で直す4本: C01・C02・C05・C11。T-54）を足す
- 指示書には m10 のクエリを反映する: `ap-pm-descriptive-ai-prompts`（C09）は月報 §5 で一番伸びた記事なので、今の title の語を崩さない。`ip-discard-strategy`（C04）は title に「計算問題」を入れるか検討する
- 2026-11-15 基準の見直し（README）: ①部分リライトの範囲（足す・直すだけ。H2 の組み替えをしない、書き足しは本文の3割まで）を追加、②コースの一覧に pd-d・genai-pass を足し、FE はコースなしと明記、③2027年度の新試験は `method/ipa-2027-new-exam-hub` と食い違わないこと、④A・B の知見（実行結果の節を消さない・`.mdx` のコメント・1本ごとに報告・`--outDir`・ビルドと表示確認は CC・inbox の ID）、⑤画像は 11/06 の許可に合わせた（カバーは既存のまま）。`plan.py` の指示書の型にも入れた
- `trend/ipa-2027-restructuring` は T-66 で全面更新するので C11 から外した（109本）。申し送りとクエリは `wave-c-notes.md` に足した（GSC 10/16〜11/12、`.workspace/access-data/api/2026-11-14-wave-c-pq/gsc.csv`）
- 2026-11-15: C01〜C03 の30本を検収し公開可（`.workspace/admin-review/2026-11-15-T-13-C01-C03.md`。事実13件を一次情報で照合して全件一致、lint の既存 ERROR 2件を CC が修正、Mermaid 19 ブロックの構文とビルドを確認）
- 2026-11-15: C01〜C03 をユーザー承認のうえ公開（5885243、deploy 43676104806 成功）。本番30本とも 200・noindex なし・lastmod 11/15。IndexNow 200
- 2026-11-16: C04〜C06 を発行し Codex へ（`--background`。C04 task-mwij13lx-73mrr9・C05 task-mwij14hj-sjraxf・C06 task-mwij15ex-bewni1。期限 11/19・11/20・11/24）。C01〜C03 の検収の直し（伏せ字は「〇〇」、体験を思わせる言い回しを書かない、報告前に admin-lint で ERROR 0、LEARNER_NOTE は記録のある資格だけ、一次情報の中の食い違いは新しいほう＋両方を報告、`--outDir` は失敗しても消す）を README §2-5 と `plan.py` の型に入れた。表の「AIの実行例」はプロンプト例と読み替えて出力する。11月前半の GSC（中間解析）の傾向も申し送りに足した
- 2026-11-16: C04〜C06 の30本を検収し公開可（`.workspace/admin-review/2026-11-16-T-13-C04-C06.md`。事実13件を一次情報で照合、`itp-hub` の受験手数料のリンク先を CC が直した、`sc-hub` は文体の混在で差し戻し1回、Mermaid 19 ブロックとビルドを確認）。記事はブランチ `t13-c04-c06`（c3b1044）で公開の承認待ち。LEARNER_NOTE 16件は記入リスト `.workspace/_inbox/2026-11-16-T-13-C04-C06-記入リスト.md`
- 2026-11-16: C04〜C06 と LEARNER_NOTE 11件をユーザー承認のうえ公開（871919e、deploy 43798865881 成功）。本番30本とも 200・noindex なし・lastmod 11/16。IndexNow 200
- 2026-11-20: C07 の10本をユーザー承認のうえ公開（38b503d、deploy 44637624070）。`erp-system-integration` の例は「架空のカフェ」のまま（ユーザー決定。実在企業のシステムの中身は確かめられないため）
- **2026-11-20 ユーザー決定: C08〜C11（39本）は「軽いアウトライン」付きで出す**。CC が1本ごとに「答える問い・消さない答え（数字・表）・確かめる事実」を数行で書き、指示書に付ける（1本10分ほど。フルアウトラインにしないのは 11/26 の日程に収めるため）
- 日程: 1日10本（指示書1本）を検収する。C01 11/16・C02 11/17・C03 11/18 … C11 11/26、11/27 デプロイ（T-07 の 11/28〜30 の確認に入れる）。指示書は発行の日に作る（申し送りを最新にするため）。C04〜C06 は 11/17 ごろ発行
- **2026-11-24 ユーザー決定: C08〜C11（39本）を進める**（11/23 の保留は「申請済み」の取り違えが前提だったので取り消し）。指示書は未作成。日程の案（CC）: C08 11/25・C09 11/26・C10 11/27・C11 11/28 に検収、公開の承認をもらって 11/29 までにデプロイ（T-07 の 11/28〜30 の確認に入れる）。遅れたら、公開を申請のあとに回す
- 2026-11-24: C08 を発行（指示書 `.workspace/codex/orders/2026-11-24-T-13-C08.md`、軽いアウトライン `.workspace/codex/outlines/2026-11-24-T-13-C08.md`）。書き手は担当欄どおり Codex。C08 で分かったこと（C09〜C11 でも使う）: ①IP・SG・FE は 12/28〜1月下旬に休止（IPA 11/05）②RAG は IP 6.5・FE 9.2 の用語例になく、IP 案 0.1 にある。「頻出」は根拠がないので用語例の有無で書く
- 2026-11-24: C08 の10本を検収し公開可（`.workspace/admin-review/2026-11-24-T-13-C08.md`。CC が5本を直した。ビルド877ページ・図6枚の描画を確認）。LEARNER_NOTE 0
- 2026-11-24: C08 の10本をユーザー承認のうえ公開（576245d、deploy 45377943219 成功）。本番10本とも 200・noindex なし・変更の反映を確認。IndexNow 200

### T-14 AI_EXAMPLE の実行（ユーザー）

- **2026-11-15 ユーザー決定: 実行例は載せない**。AI の回答は毎回変わり、筆者は多くの資格を受験・学習していないので、AI 活用はプロンプト例を示すまでにする（`CLAUDE.md`「学習体験の共有ルール」）。公開中の記事のマーカー（HTML コメントで画面には出ない）は、その記事を次に直すときに消す。下の一覧は使わない

- リライトの報告書の「止めた箇所」に、記事ごとの AI_EXAMPLE（使うAI・プロンプト・見せたいこと）が並ぶ。CC が週ごとにここへ一覧を足す
- 回答・画面ができたら CC か Codex が記事に入れ、マーカーを消す
- 2026-11-10: ITパスポートのコースの8件（各章1件）。一覧は `.workspace/codex/reports/2026-11-10-T-18-ip1.md`・`ip2.md` の「章ごとの検収メモ」
- 2026-11-15: ウェーブC の C01〜C03 で30件（C01 9・C02 11・C03 10）。一覧は `.workspace/codex/reports/2026-11-15-T-13-C01.md`〜`C03.md` の「止めた箇所」。**記入リスト: `.workspace/_inbox/2026-11-15-T-13-C01-C03-記入リスト.md`**（A-01〜A-30）
- 一覧: A01・A02 の15件は `.workspace/codex/reports/2026-10-31-T-11-A01-A02.md`、A03〜A07 は `2026-10-31-T-11-A03.md`〜`2026-11-01-T-11-A07.md` の「止めた箇所」（A05 は6件、A06 は7件、A07 は2件）

### T-15 LEARNER_NOTE の記入（ユーザー）

- **2026-11-30 ユーザー決定: LEARNER_NOTE は使わない**。記入が追いつかず空の候補が残るため。未記入のマーカー122個（コース40章・記事88本）と AI_EXAMPLE 135個を消した（ブランチ `t15-remove-markers`）。以後 AI は候補を置かない（`.agents/learner_experience.md`）。下の記入シート・記入リストは使わない

- 記事・コースの LEARNER_NOTE の候補を、筆者が `[!exp]`・`[!think]`・`[!question]` で書くか、要らなければ消す（CLAUDE.md「学習体験の共有ルール」）
- 記入シート: `.workspace/projects/learner-notes/learner-notes-sheet.md`（2026-11-01 時点の26件。記事とコースのマーカーから作成）。ユーザーが判定・種類・本文を書き、CC が記事に反映して状態を「反映済」にする
- 2026-11-10: ITパスポートのコース（T-18）の24件を記入シートの #33〜#56 に足した（ip は合格済みなので exp の候補もある）
- 2026-11-13: 情報セキュリティマネジメントのコース（T-18）の24件を #57〜#80 に足した（筆者未受験なので think の候補のみ）
- 2026-11-15: ウェーブC の C01〜C03 で17件（think 16・question 1）。一覧は各報告書の「止めた箇所」。うち9件は記録のない資格（FE・CCNA・ビル管）の記事で、AI を使ったときの気づきに限った候補。記入するか消すかを筆者が決める（`.workspace/admin-review/2026-11-15-T-13-C01-C03.md`）。**記入リスト: 同じファイルの L-01〜L-17**
- 2026-11-16: ウェーブC の C04〜C06 の16件を筆者が記入、CC が反映（callout 11件・削除5件。ブランチ `t13-c04-c06`。記入リスト `.workspace/_inbox/2026-11-16-T-13-C04-C06-記入リスト.md`）
- コースの章ごとの進み具合は `.workspace/.task/course-seat-notes.md`。未処理の LEARNER_NOTE は本番に残さない（ビルドでは表示されないが、移行チェックで確かめる）

### T-16 画像の段階B

- 検収済みの記事の「画像計画」（報告書）を材料に、サムネイルと説明画像をまとめて作る（`hq/.workspace/task/org/README.md` §4、`.workspace/codex/image-style.md`）
- 生成はユーザーの指示があるときだけ。指示があれば CC が指示書の「画像」欄に許可を書く。theory は共通カバー
- 生成AI実務練習コースのコラム2本、日商PC検定の記事のカバーもここに含める

### T-17 保留136本の再判定

- 実施日: 12/02 以降（m11 のデータ）。対象: 棚卸しで「保留」の136本
- **内訳を分けて見る（2026-11-24）**: リライト済み97本＝ウェーブB 26（11/02）・C01〜C03 30（11/15）・T-66 1（11/15）・C04〜C06 30（11/16）・C07 10（11/20）。残り39本＝C08〜C11（11月末に公開の予定、T-13。一覧は `.workspace/projects/rewrite-2026-11/waves.csv` の `T-13-C08`〜`C11`）
- 基準値: w41 の GSC 3か月（`inventory.csv` の表示3か月）。指標: m11 の表示回数・クリック
- 判定: 表示が出始めた記事は残す。リライト後も表示がほぼない記事は、統合か公開停止を提案（ユーザー確認）。C08〜C11 の39本は、m11 にリライト後の日数がほぼないので数字を記録するだけにし、m12 で判定する
- 注意: m11 のうちリライト後の日数は、C01〜C03 が15日ほど、C07 は10日ほど。公開日の前後を日平均で比べ、表示が少ないだけで外すと決めない
- m10 で流入がある保留は21本（Google 1クリック以上か15表示以上、Bing 3クリック以上か50表示以上）。外す候補から除く（`ap-pm-descriptive-ai-prompts`・`shikaku-teate-soba-ichiran`・`advanced-ipa-hub`・`cloud-saas-paas-iaas-basics` ほか）

### T-18・T-19 既存コースの全面リライト

- 基準: `.workspace/projects/course-expansion-2026-11/README.md` §5（2026-10-31 ユーザー指示で「補強」から「全面リライト」に変更）
- 指示書は1コース2本（第1〜4章／第5〜8章＋コースTOP・診断）。ip の2本は作成済み（`.workspace/codex/orders/2026-10-31-T-18-ip1.md`・`ip2.md`）
- 2026-11-02: sg・g-kentei の各2本を作成（`2026-11-02-T-18-sg1.md`・`sg2`・`gk1`・`gk2`）。ip の2本にも、ウェーブA・T-21 の知見（新しい語の割り当てと抜けの報告、1章ごとに報告、outDir）を足した。sg は筆者未受験のため think のみ、g-kentei はデータ分析の実務に関わる箇所だけ exp の候補可。11/09 に ip1・ip2 から渡す
- 2026-11-10: ip1・ip2 を見直して Codex へ渡した（ip1 → ip2 の順に連続実行）。直したのは3点: 差分レポートのパス（`2027-exams/` に ip の差分はなく、`.new-contentplan/archive/ip-course/2027-syllabus-diff.md` が正）、画像欄（11/06 の決定に合わせて「許可」。コースの図は Mermaid が基本）、期限（ip1 11/13・ip2 11/16）。sg・g-kentei の4本は ip の検収で出た指摘を足してから渡す
- 2026-11-10: ip1・ip2 を検収して公開可（監査記録 `.workspace/admin-review/2026-11-10-T-18-ip-course.md`）。指摘のうち、診断と章末・導入問の重複を禁止する条件とビルドの代替手段を sg・g-kentei の4本に足した。残り: ip の診断のうち章末・導入問と重なる6問（diag-7・8・9・10・13・15）の差し替え。LEARNER_NOTE 24件は記入シート #33〜#56（T-15）、AI_EXAMPLE 8件は報告書の各章の節（T-14）
- 2026-11-13: sg1・sg2 の画像欄を 11/06 の決定（許可。図は Mermaid）に直し、sg1 を Codex へ渡した（background）
- 2026-11-13: sg1 を検収（`.workspace/admin-review/2026-11-13-T-18-sg1.md`、公開可・sg2 と一緒に公開）。sg2 を Codex へ。Codex のサンドボックスではビルドが権限エラーで通らないので、ビルドは CC が行う
- 2026-11-13: sg2 を検収（`.workspace/admin-review/2026-11-13-T-18-sg2.md`、公開可）。8章の Mermaid をブラウザで確認。LEARNER_NOTE 24件を記入シート #57〜#80 に足した（T-15）
- 2026-11-13: gk1・gk2 を ip・sg の検収の指摘で直した（画像欄を 11/06 の決定に、ビルドの代替手段とサンドボックスの権限エラー時の止め方、診断と導入問・章末の重複禁止と対照表、シラバスの原表記を1回は出す）。差分レポートがないので、語の割り当ての基準を `syllabus-g-kentei.json` の例示キーワード（各章の `syllabusRefs` の項目分）にした。JDLA に新しい版があれば JSON は変えずに報告させる。gk2 は gk1 の検収後に渡す（診断と第1〜4章の重複を見るため）
- T-18（11月）: ip → sg → g-kentei。T-19（12月）: sc（12章のため3本）→ dm → pd-s → pd-m → ai-work
- 診断を16〜24問に増やす作業は指示書に含める。ルートの表示（コード）は T-53 で実装済み（2026-10-31）
- 公開済み: ip は 11/10（ce525d1）、sg は 11/13（d431f7a）
- **2026-11-24 ユーザー決定: g-kentei（T-18）と T-19 も進める**（11/23 の保留は取り消し）。gk1・gk2 は指示書まで（11/24 時点で報告書なし）。gk1 を実行していないことを確かめてから渡す

### T-24 公式テキストとの照合

- 翔泳社版の発送開始は 2026-11-24。入手後、用語・解釈のずれを照合してコース・問題を直す（本文は転載しない）

### T-25 生成AIパスポート コース公開

- 2026-11-14 ユーザー指示で、再申請（12/01）の前に公開する。11/14 に9ファイルの `draft: false`、`cert-hubs.ts` に追加、関連4本（変更点・更新テスト・リスク事例・クイズ）からリンク。11/14 `itp-hub` の試験情報の一覧にコースを追加。11/14 に公開（2f4f709）。残り: GA4 のイベント確認
- 2026-11-15 本番確認（CC）: deploy は 11/14 の run 43537823463（2f4f709）で成功済み、11/15 の 4c0522f（デザイン刷新）の後も表示は崩れていない。TOP＋8章の9ページが 200・noindex なし・canonical 正しい・sitemap に9件。導線は `/course/`・`itp-hub`・変更点・更新テスト・リスク事例・クイズ（`/app/genai-passport-quiz/`）の6か所すべてで有効。章の前後ナビ・8章リンク・診断・gtag の読み込みも OK、コンソールエラーなし
- GA4 のイベント確認は止まっている: GA4 の作成ルールが page_view を `chapter_complete`・`course_complete`（どちらもキーイベント）に複製していた（11/14 は3つとも68件）→ I-18。ルールを消してから、`course_nav_click`・`chapter_complete` を確かめる
- 2026-11-15 ユーザーが作成ルール3件を削除、Admin API で空を確認（キーイベントの指定はそのまま。コードが送る本物のイベントを数えるため）。10/01〜11/14 の内訳は、`course_id` 付き（コードが送った本物）が `chapter_complete` 6件（g-kentei 4・ip 1・sc 1）、`course_complete` 0件、`course_id` なし（複製）は約670件ずつ。genai-pass では `quiz_complete` が3件届いており、計測は動いている。11/15 以前の `chapter_complete`・`course_complete`・キーイベントは、`course_id` が入っている行だけを数える
- コースの全ページ（ip・pd-d なども）に H1 がない（`CourseLayout.astro` に元からない。4c0522f が原因ではない）→ I-19
- 当初: 審査結果（T-08）の後、12/15 までに `draft: false`。`cert-hubs.ts`、変更点記事・リスク事例・用語解説・アプリとの相互リンク（`genai-pass-task.md` タスクH）
- 申込締切 2027-01-31 の前に学習を始める人に間に合わせる

### T-26 基本情報技術者 コース（保留）

- 2026-10-31: 生成AIパスポートを優先し、既存コースのリライトとマーケティングを追加すると決めたため、12月に着手を判断する
- 着手するときの材料: `src/data/master/syllabus-fe-2027.json`、`.workspace/.new-contentplan/2027-exams/fe-2027-diff-report.md`、テンプレート §7

### T-30・T-48・T-49 マーケティング基礎講座

- 2026-10-31 ユーザー決定: マーケティングは「基礎講座」＋3つの方向（①物を売るコピーライティング ②市場を創る構想力 ③リサーチからはじめて戦略的に売り込む）に分ける。シリーズの設計は `.workspace/.new-contentplan/marketing-course/marketing-series-plan.md`
- 基礎講座の章立て: `marketing-course-curriculum.md` §1（8章・知識×経験の2軸・実践→理論の章の型・通し課題「青葉園」）
- T-48（CC＋ユーザー）: 同 §3 の未決事項（examId・題材・事前チェックの実装・検定の打ち出し方）を確定し、KW実査（`.agents/kw_pattern_research.md`）、スキャフォールド、青葉園の共通素材を作る。その後 T-30 の指示書を書く
- 2026-11-02: §3 の未決事項 1〜4 をユーザーが決定（curriculum §3 の冒頭）。examId `marketing`、通し課題は架空の店舗（青葉園）を成長させるストーリーを全8章に織り込む、事前チェックは `ChapterQuiz` を拡張（CC）、検定は範囲の確認だけ。T-48 の残り: KW実査→タイトル、スキャフォールドとスキーマ、`ChapterQuiz` の拡張、青葉園の共通素材（ストーリーの全体を含む）→ T-30 の指示書
- 2026-11-12: 青葉園の共通素材（人物・章ごとの課題と到達点・架空データ）の案を作成 `.workspace/.new-contentplan/marketing-course/aobaen-story.md`（2026-11-12 ユーザー承認: 案のまま確定）。T-48 の残り: KW実査→タイトル、スキャフォールドとスキーマ、`ChapterQuiz` の拡張 → T-30 の指示書
- 2026-11-12 ユーザー指示: KW実査とスキャフォールドは Codex で進める。指示書 `.workspace/codex/orders/2026-11-12-T-48a.md`（KW実査・タイトル案、11/16）と `2026-11-12-T-48b.md`（骨組み・`ChapterQuiz` の4ルート拡張、11/18）。判定の線は CC が決定（知識あり＝正答率60%以上、経験あり＝自己申告4問で「はい」1つ以上）。検収後に T-30 の指示書
- 2026-11-18: 期限超過: Codex の成果物（報告書・`marketing-kw-db.md`・`src/data/course/marketing/`）がどこにもなく未納品。ユーザー指示で同じ指示書のまま Codex に再実行させた。検収は納品後
- 2026-11-18: T-48a 検収合格（`.workspace/admin-review/2026-11-18-T-48a.md`）。コースTOPの title はユーザー決定で「マーケティング入門｜練習問題で学ぶ20時間コース（基礎・全8章）」。T-48b の検収時に index.mdx へ反映する
- 2026-11-18: T-48b 検収合格（`.workspace/admin-review/2026-11-18-T-48b.md`）、main に取り込み済み（5119955、marketing は全ページ draft）。T-48 の残り: T-30 の指示書（KW は `marketing-kw-db.md`、章 slug は T-48b の報告書）
- 2026-11-19: T-48 完了（records `2026-11-19-T-48-marketing-course-setup.md`）。T-30 の指示書 `.workspace/codex/orders/2026-11-19-T-30.md`（アウトライン `.workspace/codex/outlines/2026-11-19-T-30-ch1.md`〜`ch4.md`）。Codex に渡せば着手できる。第1〜4章の title は指示書で CC が決定
- 2026-11-19: T-30 検収合格（`.workspace/admin-review/2026-11-19-T-30.md`、ビルド成功・全ページ draft）。本文はブランチ `t30-marketing-ch1-4` にあり、main への取り込み（deploy が走る）はユーザーの承認待ち。LEARNER_NOTE 6個（第2章の exp を含む）は筆者の記入待ち
- 2026-11-27: 筆者が Notion のタスク欄に書いたメモ6つを、第1〜4章の LEARNER_NOTE に反映（think 5・exp 1。意味を変えずにですます調へ整えた）。第3章の欄は候補「アンカリングとフレーミングの違い」とは別の、LP の言い回しの繰り返しについての感想をそのまま使った。T-30 完了。全ページ draft のまま
- 2026-11-20: ユーザー承認のうえ main に取り込み（074e37c、C07 と同じ push・deploy 44637624070）。全ページ draft のまま。残りは LEARNER_NOTE 6個の記入（T-49 と一緒に 11/27 まで）
- 2026-11-27: T-49 のアウトライン5本を作成（CC）: `.workspace/codex/outlines/2026-11-27-T-49-ch5.md`〜`ch8.md`・`2026-11-27-T-49-top.md`（コースTOP・事前チェック16問・総復習20問）。第5〜8章の title は T-48a の章タイトル案で CC が決定。ステマ規制（消費者庁）と GA4 デモアカウント（Google ヘルプ）は 11/27 に CC がページで確認。「広告」「PR」の表記の付け方は運用基準を未読なので、書き手が確かめる指定。次は指示書（`order-base.md` の常設部＋5本のアウトライン）を書いて Codex へ
- 筆者の失敗談（第2章の `[!exp]`）は筆者が記入する。下書きには LEARNER_NOTE だけ置く
- 知識×経験の4ルート: T-48 のスキャフォールドで `ChapterQuiz` を拡張する（設計は `20hours-course-template.md` §1-1 の末尾。資格コースの3ルートは T-53 で実装済み）
- 2026-12-05: T-49 完了（records `2026-12-05-T-49-marketing-course-ch5-8.md`）。全8章・TOP・問題を draft で仕上げた（CC のサブエージェントが執筆、検収 `admin-review/2026-12-05-T-49.md`）

### T-50〜T-52 マーケティングの3つの方向

- 設計: `marketing-series-plan.md` §2〜§4（章の案まで）。基礎講座の公開後に、①→②→③の順で1コースずつ設計と本文を進める

### T-31 `/course/` 一覧の文言

- 一覧ページが「資格学習法」「診断テスト」前提の文言で、非資格コース（ai-work・marketing）が並ぶと合わない。新コースの公開（T-25）の前に直す

### T-32 月次取得への切り替え

- hq の原則は月次取得（`hq/.workspace/seo/export-spec.md`）。このサイトは週次（w41・w42）のまま。暦月で取る取得仕様を `.workspace/.task/access-data/export-spec.md` に書き（T-44 で `.workspace/access-data/` へ移す）、`/weekly-report` を月次の分析に合わせる（防音Lab・生ごみ手帖の移行を参考に）
- m11 の取得（12/02〜03）から月次にする

### T-33 Gemini の Gem → スキル

- 2026-11-17 以降。手順・対象の12行・完了条件は `.workspace/archive/legacy/schedule-task.md` §8（そのまま指示書の材料にする）

### T-34 フッター広告枠を戻すか

- 2026-10-31 に AdSense の審査中のため外した（`records/` の T-04）。戻すなら `src/components/widgets/Footer.astro` を git の履歴から復元し、グリッドを3列に戻す
- 9/15〜10/31 の実績（A8 のクリック・発生、GA4 の `click` × `link_domain=px.a8.net`）を見て決める。旧手順は `.workspace/archive/legacy/schedule-task.md` §9

### T-35 生成AIパスポート 用語解説コラム

- `genai-pass-task.md` タスクE の8本（AI倫理とELSI、AI事業者ガイドライン、AIガバナンス、AI法、EU AI Act、シャドーAI、Human-in-the-Loop、出力の評価・検証）。法令・ガイドラインは一次情報で
- 新規記事なので、公開は審査結果の後にまとめて行う（draft で作る）

### T-36 日商PC検定のドラフト

- `.workspace/draft/career-nissho-pc-kentei-imi-nai.md`。LEARNER_NOTE 3か所（筆者）、FACT_CHECK 2か所（職業訓練の案内・資格名の正式表記）、知恵袋の投稿の確認 → `/check-draft` → `/publish-post`。公開は審査結果の後
- 2026-11-27: ユーザーの依頼で Codex がリード文を悩みの問いかけに直した（報告 `.workspace/codex/reports/2026-11-27-nissho-pc-lead.md`）。LEARNER_NOTE・FACT_CHECK は残ったまま

### T-37 筆者の判断待ちの小項目

- `.workspace/archive/legacy/TODO.md` §0.11: 生成AI用語DBの3語を confirmed にするか、用語の定期調査を設定するか、`portfolio-vs-cert` の採用担当の声、地域別賃金の IT 職種版（任意）、`ip-discard-strategy` のタイトルの「最短」

### T-38 Threads の UTM

- `utm_source=threads&utm_medium=social&utm_campaign={投稿ID}`。`/sns-post` と `.workspace/draft/sns/posting-strategy.md` を更新

### T-39〜T-43 保留

- T-39: `.workspace/.new-contentplan/note-20hours-logic/`（プロンプトの無料プラン検証、【要記入】の実体験、仕上げ）
- T-40: 旧TODO §2「資格名＋AI」。新規記事は審査結果の後
- T-41: 旧TODO §4・§4.5、`.workspace/.task/追加カリュキュラムメモ.md`
- T-42: 旧TODO §0（Tier2）
- T-43: 旧TODO §0.9

### T-44 作業層の移行

- `.workspace/.task/` に残っている access-data（`/weekly-report` が参照）・adsense-inventory・course-seat-notes・exam-id-catalog ほかを、標準（`hq/.workspace/task/standard.md` §6）の場所へ移す。参照の書き換えは `rewrite-links.mjs`
- 審査と11月の作業が終わってから（コマンドが参照するパスを動かすため）

### T-45〜T-47 時期待ち

- T-45: `.workspace/archive/legacy/schedule-task.md` §10
- T-46: 国土交通省・JCTC の公表後
- T-47: 受験者の声・出題傾向でコース・問題を見直す

### T-58 CTR の低い2本の title・description（2026-11-05 起票）

- 対象: `/trend/ccna-vs-aws-saa/`・`/trend/mos-vs-itp-job-hunting/`（数字は月報 §5 の B）。title はどちらも m10 の期間から変わっていない
- やること: クエリ（「ccna aws」「ccna aws どっち」など）に合う語を title の前半に置き、読者が答えの方向を想像できる形にする。本文は変えない。`aws-hub` と `ccna-vs-aws-saa` のすみ分けも確かめる
- 完了条件: CC が検収。デプロイ日を T-61 に書く
- 2026-11-20: 指示書 `.workspace/codex/orders/2026-11-20-T-58.md`（CC）。GSC 08/20〜11/17 を取得（`.workspace/access-data/api/2026-11-19-t58-pq/`）: ccna は「ccna aws どっち」23表示・10位ほかでクリック0、mos はクエリが GSC に出ない。Codex の回復（15時ごろ）を待って渡す
- 2026-11-20: CC のサブエージェントが書き、CC が検収（`.workspace/admin-review/2026-11-20-T-58.md`、公開可。description・excerpt の言い過ぎを2か所直した）。11/20 公開。新しい title: ccna「CCNAとAWS SAAどっちが先？ネットワーク未経験ならCCNAが先」、mos「MOSとITパスポート、就活はどっち？求人票の要件に合う方を先に取る」。H2 のずれは I-25

### T-59 「シラバス」系クエリの実査と判断（2026-11-05 起票）

- ゴール: 応用情報・基本情報のシラバス記事を新しく作るか、既存記事で受けるか、見送るかを決める
- 背景: 27クエリ・102表示でクリック0（月報 §5 の C）。title の変更の前後で数字が変わっていないので、title を戻すだけでは解決しない見込み
- やること: 先に `.agents/kw_pattern_research.md` を読む。「応用情報 シラバス 最新」「基本情報 シラバス いつ変わる」などの上位を実査し、IPA 公式の占有度と、公式にない価値（変更点の要約など）が出せるかを見る。T-54 のシラバス案の取り込みと合わせて判断
- 完了条件: 判断を本文に書く。作るなら Codex の記事タスクを起票し、見送りなら records へ

### T-60 「捨てる」「いらない」型の横展開（2026-11-05 起票）

- ゴール: サイトで強い2つの型を、他の資格へ広げるかを決める
- やること: `.agents/kw_pattern_research.md` に従い、基本情報・SG・IT パスポートの「捨てる」、冷凍・ボイラーほかの「いらない」「必要ない」を実査して KW DB に記録する。`ap-discard-strategy` の m11 の結果（T-61）を見てから始める
- 完了条件: 記事候補を KW DB に載せ、書く分を起票する

### T-61 m10 の強い・弱いページの効果測定（2026-11-05 起票）

- 実施日: m11 の GSC の取得後（12/04 以降）。対象: `ap-discard-strategy`、`nw-mermaid-hack`、`fp-hub`・`takken-hub`・`boki-hub`、ウェーブC の110本、T-58 の2本（title 変更 11/20 公開）、`ipa-2026-cbt-schedule-guide`（title 変更 11/05）
- 基準値: 月報 §5 と `.workspace/access-data/api/monthly/2026/m10/`。ページ×日別は `api/2026-11-05-sep-oct-page-date/`
- 見る指標: 表示/日・クリック/日・順位・CTR（日平均で比べる）
- 判定: 「捨てる」系は順位が上がれば T-60 へ。Mermaid は順位が9位より下がり続けるなら title を見直す。ハブは順位が9月の水準に戻らなければ原因を調べる。ウェーブC は暫定の「効果あり」を確定する。`ipa-2026-cbt-schedule-guide` は11/06以降の順位と CTR を、m10 の 13.9位・0.5% と比べる

### T-63 PD-D 20時間コースの本文

- 11/14: pdd3 を検収し、コース一式と hub を公開（2f4f709、ユーザー承認）。残り: 筆者の LEARNER_NOTE 22個・AI_EXAMPLE 10個（T-15 の流れ）
- 11/14: pdd1・pdd2 を CC が検収（`.workspace/admin-review/2026-11-14-T-63-pdd1-pdd2.md`、公開可）。第1・2章の `field2027` を直し、全体のビルドが通った。pdd3（TOP・診断16問・総復習20問）を Codex に渡した

- 2026-11-14 ユーザー指示で12月から前倒し。設計は records T-62（`.workspace/.new-contentplan/pd-d-course/pd-d-course-curriculum.md`）
- 指示書: `.workspace/codex/orders/2026-11-14-T-63-pdd1.md`（第1〜4章）・`-pdd2.md`（第5〜8章）。11/14 に Codex へ渡した（並行）。検収後に pdd3（コースTOP・診断16問・総復習20問）を作って渡す
- Codex が使ってよい事実は `.workspace/.new-contentplan/pd-d-course/pd-d-facts-2026-11-14.md`。2026-11-14 ユーザー決定で、検収が済んだら 12/01 の再申請の前に公開する（新コースは審査結果の後、の方針の例外）
- 完了したら T-64 の hub の表で PD-D を「コースあり」にする

### T-64 2027年度 IPA 新試験の対策一覧 hub（2026-11-14 起票）

- ゴール: IPA「新試験制度のシラバス案」ページ（https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20260630.html）の9本のシラバス案について、区分ごとに当サイトの対策（20時間コース・hub・クイズ・記事）を一覧にした hub を作る。強みは「シラバス案が出た区分の大半を、2027年版の教材で対策済み」
- 決定: 公開は PD-D のコース（T-63）ができてから（2026-11-14 ユーザー決定）。コースと一緒に 12/01 の再申請の前に公開する（同日決定）。「対策済み」は事実どおりに書く（コースなしの区分は「準備中」）
- 今の対応（11/14 時点）: コースあり IP・SG・SC・DM・PD-M・PD-S。FE は hub のみ（コースは T-26）、PD-D は T-63、科目A-1 はコースの範囲外（I-15）
- やること: ①`.agents/kw_pattern_research.md` で KW を実査（「IPA 新試験 対策」「2027 情報処理技術者試験 変更」など）②既存の `trend/ipa-2027-restructuring`（何が変わるか）・`method/new-ipa-exam-study-strategy`（勉強法）・`method/cbt-2026-syllabus-complete-guide`・`method/advanced-ipa-hub` とのすみ分けを決める ③`.agents/cert_hub_template.md` で指示書を作る ④検収
- 完了条件: hub を公開し、上の4本から hub へリンクする
- 11/14: Codex が作成し CC が検収（`.workspace/admin-review/2026-11-14-T-64-hub.md`、公開可）。公開は T-63 と同時
- 11/14: 既存4本（ipa-2027-restructuring・new-ipa-exam-study-strategy・cbt-2026-syllabus-complete-guide・advanced-ipa-hub）から hub へリンク。advanced-ipa-hub の PD コース一覧に PD-D を追加
- 11/14: KW を実査して `.workspace/data-set/cert-keyword-db/ipa-2027-kw-db.md` に記録（主KW「IPA 新試験 2027 対策」）。指示書 `.workspace/codex/orders/2026-11-14-T-64-hub.md` を Codex に渡した（draft で作成。slug `method/ipa-2027-new-exam-hub`）

### T-65 コースTOP のインデックス登録リクエスト（2026-11-14 起票）

- ユーザー指示（11/14）: PD-D の検収が終わってから、コースの TOP の URL だけを優先して手動で登録をリクエストする。章のページ・hub はリクエストしない（サイトマップと IndexNow に任せる）
- 対象: `https://syllabushack.com/course/pd-d/`・`https://syllabushack.com/course/genai-pass/`
- 前提: T-63 の検収と、main への取り込み・deploy（ユーザーの承認後）が済み、本番で2つの URL が 200 を返すこと。CC が確かめてから声をかける
- やること: GSC の URL 検査に URL を入れ、「公開 URL をテスト」で取得できることを確かめてから「インデックス登録をリクエスト」
- 完了条件: 2本のリクエスト日を CC に伝える。CC が IndexNow でも送る
- 2026-11-15 ユーザー指示で CC が実施: URL Inspection API で2本とも「URL is unknown to Google」を確認 → GSC の URL 検査（Chrome）で2本とも「インデックス登録をリクエスト済み」（genai-pass は公開 URL のテストを通ってから受理）→ IndexNow に2本を送信（200）。GSC の画面では「参照元サイトマップが検出されませんでした」（サイトマップの最終読み込みが公開前のため）。登録の確認は 11/22 ごろ、API で再検査する

### T-66 `trend/ipa-2027-restructuring` の最新化（2026-11-14 起票）

- ユーザー指示（11/14）: PD-D まで公開したので、新試験制度の既存記事を最新に更新する（なければ新規。既存あり → リライト）
- 背景: 記事は 2026-04 の「検討中」の段階で書いたまま。区分ごとの試験時間・出題数、SG・FE・SC の一部変更、シラバス案とサンプル問題の公開、コースへの導線がない。PD の「想定される職種」の表は推測
- 材料: 筆者メモ `.workspace/_inbox/IPA資格試験の再編と新体制について.md`、すみ分けは `.workspace/data-set/cert-keyword-db/ipa-2027-kw-db.md`（教材の一覧は hub の役割）
- 注意: FE の20時間コースはまだない（T-26）。科目A-1 もコースの範囲外。「全区分にコースあり」と書かない
- 指示書: `.workspace/codex/orders/2026-11-14-T-66-restructuring.md`
- 2026-11-15: Codex がリライト、CC が検収（`.workspace/admin-review/2026-11-15-T-66.md`。IPA と15件照合で全件一致、冒頭の余分な横線を削除）。ユーザー承認のうえ公開（373a94e、deploy 43661549520 成功）。本番: 200・noindex なし・canonical 正・新タイトル。IndexNow 200。筆者メモは削除されていたため使っていない
- 完了条件: CC が検収し、ユーザーの承認後に main へ取り込む（deploy が走る）
