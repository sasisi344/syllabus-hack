# 資格テキストのカード（本の帯）

2026-12-15 ユーザー決定。アフィリエイトは Amazon 物販の資格テキストを主体にし、カードは「本の帯」の形に統一する（トップの本のデザインと同じ緑・紙色・明朝体）。

- 部品: `src/components/blog/BookObiCard.astro`。本のデータとトラッキングID: `src/data/books.ts`
- 使い方: 記事を `.mdx` にし、frontmatter のすぐ下で `import BookObiCard from '~/components/blog/BookObiCard.astro';`、置く所に `<BookObiCard id="kinzai-genai-basic-2026" />`
- 置く所: 教材を説明した文のすぐ後。1記事に1枚。まとめや冒頭には置かない
- トラッキングID はシラバスハック専用のものだけを使う。空の間、本番ではカードが出ない（開発サーバーでは出る）
- 帯の縦書き（`obi`）と数字（`facts`）は、公式ページで確かめた事実だけ。「必ず合格」「いちばん売れている」などは書かない。1行10字ほど、2行まで
- 価格は出版社の定価と確認した月。Amazon の販売価格は書かない。定価を出版社のページで確かめられない本は `listPrice` を省き、価格なしで出す。年度版が替わったら行を差し替える
- 「PR」の表示、Amazon アソシエイトの開示文、`rel="nofollow sponsored noopener"` は外さない。表紙画像は使わない
- クリックは GA4 の `book_card_click`（`book_id`・`page_path`）
