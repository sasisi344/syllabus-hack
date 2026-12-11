# Regex & Generation Failure Log

このファイルは、AIが生成に失敗したパターンや、エラーを引き起こしたコード、正規表現の誤りを記録し、再発を防止するためのナレッジベースである。

## 記録フォーマット
### [YYYY-MM-DD] 事象タイトル
- **Context**: 実行しようとしたタスク（例：フロントマターの置換）
- **Failure**: 失敗したコード/正規表現
- **Error**: 発生した問題（例：0 occurrences found, 無関係な箇所まで置換された）
- **Correction**: 修正後の正解コード/パターン
- **Lesson**: なぜ失敗したか、次からどうすべきか

---

## 累積ログ

### [2026-03-20] `replace` ツールでの `old_string` 不一致
- **Context**: `src/data/post/app/pm-essay-gacha/index.md` の内容更新
- **Failure**: 省略記号 `...` を含む長い文字列を `old_string` に指定した。
- **Error**: `0 occurrences found`。
- **Correction**: `read_file` で取得した直近の完全なテキストブロックを、一文字も変えずに（改行コード含む）指定する。
- **Lesson**: `replace` ツールは完全一致を求めるため、人間が読みやすく省略した `...` は使用不可。確実を期すなら `write_file` で上書きするか、極めて短いユニークな行を対象にする。

### [2026-03-20] PowerShell内での正規表現エスケープ
- **Context**: `gemini.md` へのルール追記
- **Failure**: `-replace "- \.workspace/logs/..."`
- **Error**: ドット `.` やスラッシュ `/` がエスケープされず、意図しないマッチングが発生、または失敗。
- **Correction**: `[regex]::Escape("- .workspace/logs/...")` を使用するか、バックスラッシュで `\.` のようにエスケープする。
- **Lesson**: ツール経由でシェルを叩く場合、エスケープの階層（AI -> Shell -> Regex）を意識すること。


### [2026-03-20] GA4タグがNetworkタブに表示されない（Partytownの干渉）
- **Context**: GA4タグの設定確認
- **Failure**: src/config.yaml でGA4の id は設定されていたが、partytown がデフォルトで有効（または暗黙的に有効）になっていた。
- **Error**: Partytown（Web Worker）経由で実行されるため、メインスレッドのNetworkタブで通常の gtag.js 読み込みが確認しづらくなる。
- **Correction**: src/config.yaml の googleAnalytics セクションに partytown: false を明示的に追加。
- **Lesson**: デバッグ時や確実に動作を確認したい場合は、Partytownを無効化してメインスレッドで実行させる。

### [2026-07-11] 本番記事にU+FFFD文字化けが大量残存（183ファイル・771行）
- **Context**: w28-site-verifi T9 のタイトル改善作業中に `trend/typing-speed-60wpa` で U+FFFD（�）を発見し、全記事を走査
- **Failure**: 過去のエンコード変換ミス（推定: UTF-8以外→UTF-8変換時のバイト破損）で、日本語1文字が `�`（U+FFFD REPLACEMENT CHARACTER）に置換されたまま本番公開されていた。`src/data/post/` 配下の183ファイル・771行に残存
- **Error**: 表示上「IT業���で」のように文字が欠落し、読了品質・E-E-A-T・SERPスニペットに悪影響
- **Correction**: 検出は `grep -r $'\xEF\xBF\xBD' --include="*.md" --include="*.mdx" src/data/post`。修復は前後の文脈から欠落文字を推定して復元（例: 業���で→業界で、���産性→生産性）。機械置換は不可能（欠落文字はファイルごとに異なる）
- **Lesson**: (1) 記事の一括変換・移行スクリプトを書く際はエンコーディングを明示し、変換後に U+FFFD 検出を必ず実行する。(2) 新規記事の公開前チェック（/check-draft）にU+FFFD検出を含めるべき
- **追記（2026-07-12）**: 全量修復完了。記事182ファイル・769箇所＋クイズJSON（`src/data/quiz/`）2ファイル・10箇所を文脈から復元。適用は抽出時の前後文脈と突合する検証スクリプト経由で実施し、ミスマッチ0。src・distともU+FFFD残ゼロを確認。検出コマンドは `--include` をJSONにも広げること（初回スキャンは.md/.mdxのみでクイズデータを見落とした）

### [2026-09-15] `astro check` の sitemap `changefreq` 型エラー（修正済み）＋ 残存 hint の許容方針
- **Context**: `astro check` で 6 errors が出ていた
- **Failure**: `astro.config.ts` の sitemap `serialize()` 内で `item.changefreq = 'monthly'` のように文字列リテラルを代入していた
- **Error**: `ts(2322): Type '"monthly"' is not assignable to type 'EnumChangefreq | undefined'`
- **Cause**: `@astrojs/sitemap` の型定義が非対称。トップレベルオプション `changefreq` は文字列ユニオン型だが、`serialize(item)` の `item.changefreq` は内部依存 `sitemap` パッケージの TypeScript `enum EnumChangefreq` をそのまま参照する。TS の enum には同値の文字列リテラルでも代入不可（ランタイムは同じ `"monthly"` なので動作自体は問題なし）
- **Correction**: `import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap'` として `item.changefreq = ChangeFreqEnum.MONTHLY / WEEKLY` に置換。結果 0 errors / 0 warnings
- **Lesson**: `serialize()` / `chunks` 内で changefreq を設定するときは必ず `ChangeFreqEnum` を使う
- **許容する残存 hint（30件・非致命）**: 修正後も `astro check` は 30 hints を報告するが、ビルド・デプロイには影響しないため**毎回のチェックで許容する**（error / warning が 0 であれば合格とみなす）。内訳:
  - `ts(6133)` 未使用の import / 変数（`src/apps/**`、`src/navigation.ts`、`scripts/extract-syllabus.js`）
  - `ts(6385)` / `ts(6387)` 非推奨 API（`document.execCommand('copy')` 等。クリップボードのフォールバック用途で意図的に残している）
  - `ts(6196)` / `ts(80007)` / `ts(7016)` 未使用型・不要な await・型定義なしモジュール（`scripts/*.js`）
  - `astro(4000)` `<script type="application/ld+json" set:html>` に `is:inline` 明示を推奨するヒント（`SinglePost.astro` / `Layout.astro` / `CourseLayout.astro`。JSON-LD なので処理不要、挙動は正しい）
  - これらを「エラーがある」と誤認して調査を始めないこと。hint 件数が増減した場合のみ差分を確認する

### [2026-10-17] 単一改行のみで書いた本文が描画時に1段落へ結合される
- **Context**: 教員向けコラム `method-ai-test-creation-safe-workflow` のドラフト作成（新ルール適用の初回）
- **Failure**: 「1〜2文で改行」ルールに従い、文ごとに単一の改行（空行なし）で折り返して本文を書いた
- **Error**: このサイトは remark-breaks 未導入で、Markdownの単一改行は空白として扱われる。描画すると複数の文が1段落に結合され、文字が詰まって読みづらくなる（ユーザー指摘）
- **Correction**: コードフェンス・表・リスト以外で連続する地の文の行の間に空行を挿入（61箇所）。CLAUDE.md の改行ルール、`post_writer.md` ルール11、`/check-draft` 3.5、`/new-post` 手順6に「改行は空行で入れる」を明記
- **Lesson**: 「改行」は描画結果で考える。本文の折り返しは必ず空行（段落区切り）で入れる。既存の公開記事にも同じ書き方が残っている可能性がある

### [2026-10-17] 改行コードの混在（CRLF/LF）がたびたび発生 → LF を正規に制定
- **Context**: 公開記事161件の段落区切り一括修正の際、改行コードが混在したファイルでスクリプトが全行を CRLF にそろえてしまい、差分が全行に及んだ（いったん戻して行ごとの改行を保持して再適用）
- **Failure**: リポジトリに `.gitattributes` がなく、追跡ファイルのうち CRLF 139件・混在 41件が存在していた。`.editorconfig` は `lf` 指定だったが強制力がない
- **Cause**: Windows の Python はテキストモードで書き込むと `\n` を `\r\n` に変換する（例: `.workspace/scripts/add_lastmod.py`）。エディタや外部のAIツールで編集したファイルも CRLF になりやすい
- **Correction**: 正規を LF に決定。`.gitattributes`（`* text=auto eol=lf`＋バイナリ指定）を追加し、CRLF/混在の追跡ファイル180件を LF に変換。`add_lastmod.py` に `newline='\n'` を追加。ルールを CLAUDE.md「改行コード」節に明記し、`/check-draft` に確認項目を追加
- **Lesson**: ファイルを書くスクリプトでは改行コードを明示する（Python は `newline='\n'`）。一括加工の前に `git ls-files --eol` で対象の改行コードを確認する

### [2026-11-13] Codex の作業中に git stash して、作業中のファイルを旧版に戻した
- **Context**: T-18 sg を main へ push するため、ほかのセッションの未コミットの変更を `git stash` で退避してから `git pull --rebase` した
- **Failure**: そのとき T-23b の Codex が `src/data/quiz/genai-passport/genai-knowledge.json` に書き込み中だった。stash でファイルが HEAD の旧236問へ戻り、Codex はその上に16問を足した。さらに CC が `git checkout --` で戻したとき、退避先（scratchpad）のフォルダがなくてコピーに失敗しており、その16問を失った
- **Correction**: stash の中身（177問＋Codex が先に足した12問）を戻し、Codex の同じスレッドを `--resume-last` で再開して16問を足し直させた。Codex は外部変更を検出して自分で止まっていた
- **Lesson**: Codex のジョブが動いている間は、同じリポジトリで stash・checkout・rebase などの作業ツリーを書き換える git 操作をしない（`codex-companion.mjs status` で running がないことを確かめてから）。どうしても push が要るときは、`git worktree` で別の作業ツリーを作ってそこで行う。ファイルを捨てる前のバックアップは、コピーが成功したことを確かめてから次へ進む

### [2026-12-12] 公開する push の最後のコミットに `[skip ci]` を付け、deploy が走らなかった
- **Context**: 記事とアプリの修正（`src/**`）のコミットの後に、タスク記録のコミット（`[skip ci]` 付き）を積んで、まとめて main に push した
- **Failure**: GitHub Actions は、push の先頭（最後）のコミットのメッセージに `[skip ci]` があると、その push 全体のワークフローを飛ばす。`src/**` の変更が入っていても deploy が走らなかった
- **Correction**: `gh workflow run deploy-*.yml --ref main`（workflow_dispatch）で手動実行し、本番の反映を確かめた
- **Lesson**: 公開する push では、最後のコミットに `[skip ci]` を付けない（記録のコミットを先に積み、サイトの変更のコミットを最後にする。または記録を別の push にする）。push の後は `gh run list --limit 1` で deploy が始まったかを確かめる
