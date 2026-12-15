/**
 * 資格テキストの帯カード（src/components/blog/BookObiCard.astro）で紹介する本。
 * 価格は出版社の定価。Amazon の販売価格は変わるので書かない。
 */

/** シラバスハック専用の Amazon アソシエイトのトラッキングID。ほかのサイトのIDを使わない。空の間、本番ではカードを出さない */
export const AMAZON_TRACKING_ID: string = '344syllabus-22';

export interface Book {
  title: string;
  publisher: string;
  asin: string;
  /** 出版社の定価（税込・円） */
  listPrice: number;
  /** 定価と版を確かめた月 */
  checkedAt: string;
  /** 帯の縦書き。1要素が1行。出典で確かめた事実だけを書く */
  obi: string[];
  /** 帯の数字（試験の条件など）。1要素が1行 */
  facts: { value: string; unit: string }[][];
  button: string;
}

export const books = {
  'kinzai-genai-basic-2026': {
    title: '2026年度版 金融生成AIベーシック試験問題集',
    publisher: 'きんざい',
    asin: '4322146198',
    listPrice: 2640,
    checkedAt: '2026年12月',
    obi: ['公式の対応教材は、', 'この一冊だけ。'],
    facts: [
      [
        { value: '40', unit: '問を' },
        { value: '60', unit: '分。' },
      ],
      [{ value: '70', unit: '点で合格。' }],
    ],
    button: 'Amazonで問題集を見る',
  },
} satisfies Record<string, Book>;

export type BookId = keyof typeof books;
