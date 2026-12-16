export interface RouteInfo {
  name: string;
  /** 結果として勧めるときの理由 */
  reason: string;
  /** ほかの選択肢として並べるときの、合う人 */
  fit: string;
  href: string;
  label: string;
}

export interface RouteCheckData {
  examId: string;
  /** 点が同じときに優先する順 */
  order: string[];
  questions: {
    id: string;
    text: string;
    options: { text: string; points: Record<string, number> }[];
  }[];
  routes: Record<string, RouteInfo>;
  note: string;
}

/** 選んだ答えの点を進み方ごとに足し、いちばん高いものを返す */
export const getRoute = (data: RouteCheckData, answers: Record<string, number>): string => {
  const score = (key: string) =>
    data.questions.reduce((sum, q) => sum + (q.options[answers[q.id]]?.points[key] ?? 0), 0);
  return data.order.reduce((best, key) => (score(key) > score(best) ? key : best));
};
