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
  /** 出版社の定価（税込・円）。出版社のページで確かめられないときは書かない（カードに価格を出さない） */
  listPrice?: number;
  /** 定価と版を確かめた月 */
  checkedAt: string;
  /** 帯の縦書き。1要素が1行。出典で確かめた事実だけを書く */
  obi: string[];
  /** 帯の数字（試験の条件など）。1要素が1行 */
  facts: { value: string; unit: string }[][];
  button: string;
}

export const books = {
  'jmam-kikaihozen-kikai-jitsugi-2026': {
    title: '2026年度版 機械保全の徹底攻略［機械系・実技］',
    publisher: '日本能率協会マネジメントセンター',
    asin: '4800594696',
    listPrice: 3300,
    checkedAt: '2026年12月',
    obi: ['機械系の実技は、', '見て判断する試験。'],
    facts: [
      [
        { value: '8', unit: '課題を' },
        { value: '80', unit: '分。' },
      ],
      [{ value: '1・2', unit: '級の判断等試験。' }],
    ],
    button: 'Amazonでテキストを見る',
  },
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
  'natsume-reitou3-text-3': {
    title: 'トコトンわかりやすい！ 第3種冷凍機械責任者試験完全テキスト 第3版',
    publisher: 'ナツメ社',
    asin: '4816376666',
    listPrice: 2640,
    checkedAt: '2026年12月',
    obi: ['学ぶのは、法令と', '保安管理技術。'],
    facts: [
      [
        { value: '法令20', unit: '問と' },
        { value: '保安15', unit: '問。' },
      ],
      [{ value: '年1', unit: '回の試験に備える。' }],
    ],
    button: 'Amazonでテキストを見る',
  },
  'goodway-fintech-it-text-2026': {
    title: '金融IT検定公式テキスト＜初級＞【2026年改定版】',
    publisher: 'グッドウェイ',
    asin: '4991285488',
    checkedAt: '2026年12月',
    obi: ['新シラバス対応の、', '公式テキスト。'],
    facts: [
      [
        { value: '60', unit: '問を' },
        { value: '60', unit: '分。' },
      ],
      [
        { value: '3', unit: '分野' },
        { value: '18', unit: '項目。' },
      ],
    ],
    button: 'Amazonでテキストを見る',
  },
} satisfies Record<string, Book>;

export type BookId = keyof typeof books;
