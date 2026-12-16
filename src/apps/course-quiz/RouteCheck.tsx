import { useEffect, useState } from 'preact/hooks';
import { entryStyles } from './entryStyles';
import { getRoute } from './entryRoute';
import type { RouteCheckData } from './entryRoute';
import { trackEvent } from '~/utils/ga';

/** 入口の記事に置く、今の状況を聞く設問。結果から進み方を1つ勧め、ほかの選択肢も残す */
export default function RouteCheck({ data }: { data: RouteCheckData }) {
  const { examId, questions, routes } = data;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const params = { course_id: examId, quiz_mode: 'entry_route' };

  // client:visible で読み込むので、マウント＝画面に入ったとき
  useEffect(() => {
    trackEvent('entry_view', params);
  }, []);

  const remaining = questions.filter((q) => answers[q.id] === undefined).length;
  const route = remaining === 0 ? getRoute(data, answers) : null;

  const handleSelect = (id: string, index: number) => {
    const updated = { ...answers, [id]: index };
    const count = Object.keys(updated).length;
    if (Object.keys(answers).length === 0) trackEvent('quiz_start', params);
    if (count === questions.length && remaining > 0) trackEvent('quiz_complete', { ...params, total_count: count });
    setAnswers(updated);
  };
  const handleClick = () => trackEvent('entry_next_click', params);

  return (
    <div class="ec-root not-prose">
      {questions.map((q, idx) => (
        <fieldset class="ec-question" key={q.id}>
          <legend class="ec-text">
            <span class="ec-num">質問{idx + 1}</span> {q.text}
          </legend>
          {q.options.map((option, i) => (
            <label class={`ec-choice${answers[q.id] === i ? ' ec-selected' : ''}`} key={option.text}>
              <input
                type="radio"
                name={`${examId}-route-${q.id}`}
                checked={answers[q.id] === i}
                onChange={() => handleSelect(q.id, i)}
              />
              <span>{option.text}</span>
            </label>
          ))}
        </fieldset>
      ))}

      <div class="ec-summary" aria-live="polite">
        {route ? (
          <>
            <p class="ec-score">あなたの次の一歩: {routes[route].name}</p>
            <p>{routes[route].reason}</p>
            <div class="ec-next">
              <a href={routes[route].href} onClick={handleClick}>
                {routes[route].label}
              </a>
            </div>
            <div class="ec-others">
              <p>ほかの進み方を選ぶなら</p>
              <ul>
                {data.order
                  .filter((key) => key !== route)
                  .map((key) => (
                    <li key={key}>
                      <a href={routes[key].href} onClick={handleClick}>
                        {routes[key].name}
                      </a>
                      : {routes[key].fit}
                    </li>
                  ))}
              </ul>
            </div>
          </>
        ) : (
          <p class="ec-score">あと{remaining}問選ぶと、次の一歩が出ます</p>
        )}
        <p class="ec-note">{data.note}</p>
      </div>

      <style>{entryStyles}</style>
    </div>
  );
}
