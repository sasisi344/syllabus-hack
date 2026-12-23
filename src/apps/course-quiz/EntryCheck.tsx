import { useEffect, useMemo, useState } from 'preact/hooks';
import { entryStyles } from './entryStyles';
import type { Choice } from './types';
import { trackEvent } from '~/utils/ga';

/** 次の一歩。courseId は計測用（コースは ip など、記事はその資格の examId） */
export interface EntryNext {
  href: string;
  label: string;
  text: string;
  courseId: string;
  /** あわせて読む記事（当サイトの記事だけ） */
  related?: { href: string; label: string }[];
}

export interface EntryQuestion {
  id: string;
  group?: string;
  topic: string;
  text: string;
  choices: Choice[];
  correctLabel: string;
  explanation: string;
  /** 記事内の詳しい解説（#見出し） */
  detailHref?: string;
  /** 小さいほど先に案内する */
  priority: number;
  next: EntryNext;
}

export interface EntryCheckData {
  examId: string;
  questions: EntryQuestion[];
  verdicts: { correct: string; can: string; hard: string };
  /** 「できそう」がなく「まだ難しい」だけのとき */
  hardNext: EntryNext;
  allCorrectNext: EntryNext;
  /**
   * 指定すると、自己評価を聞かずに正解数だけで行き先を決める。
   * 全問正解は allCorrectNext、この数以上は間違えた問題の節（priority 順）、未満は hardNext
   */
  sectionMinCorrect?: number;
  note: string;
}

const UNKNOWN = 'unknown';
type SelfCheck = 'can' | 'hard';

/** 入口の記事に置く確認問題。採点のあと、次の一歩を1つだけ案内する */
export default function EntryCheck({ data }: { data: EntryCheckData }) {
  const { examId, questions, verdicts, sectionMinCorrect } = data;
  const byScore = sectionMinCorrect !== undefined;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selfChecks, setSelfChecks] = useState<Record<string, SelfCheck>>({});
  const [graded, setGraded] = useState(false);
  const params = { course_id: examId, quiz_mode: 'entry' };

  // client:visible で読み込むので、マウント＝画面に入ったとき
  useEffect(() => {
    trackEvent('entry_view', params);
  }, []);

  const isCorrect = (q: EntryQuestion) => answers[q.id] === q.correctLabel;
  const answeredCount = Object.keys(answers).length;
  const missed = questions.filter((q) => !isCorrect(q));
  const correctCount = questions.length - missed.length;
  const remaining = byScore ? 0 : missed.filter((q) => !selfChecks[q.id]).length;

  const groups = useMemo(() => [...new Set(questions.flatMap((q) => (q.group ? [q.group] : [])))], [questions]);

  const handleSelect = (id: string, label: string) => {
    if (graded) return;
    if (answeredCount === 0) trackEvent('quiz_start', params);
    setAnswers((prev) => ({ ...prev, [id]: label }));
  };

  const handleGrade = () => {
    if (graded || answeredCount < questions.length) return;
    setGraded(true);
    trackEvent('quiz_complete', {
      ...params,
      correct_count: correctCount,
      total_count: questions.length,
    });
  };

  const getNext = (): EntryNext => {
    if (missed.length === 0) return data.allCorrectNext;
    const candidates = byScore
      ? correctCount >= sectionMinCorrect
        ? missed
        : []
      : missed.filter((q) => selfChecks[q.id] === 'can');
    const can = [...candidates].sort((a, b) => a.priority - b.priority);
    return can.length > 0 ? can[0].next : data.hardNext;
  };
  const next = graded && remaining === 0 ? getNext() : null;

  return (
    <div class="ec-root not-prose">
      {questions.map((q, idx) => {
        const correct = isCorrect(q);
        const unknown = answers[q.id] === UNKNOWN;
        const self = selfChecks[q.id];
        return (
          <div key={q.id}>
            {q.group && q.group !== questions[idx - 1]?.group && <p class="ec-group">{q.group}</p>}
            <fieldset class="ec-question">
              <legend class="ec-text">
                <span class="ec-num">問{idx + 1}</span> {q.text}
              </legend>
              {[...q.choices, { label: UNKNOWN, text: 'わからない' }].map((c) => {
                const selected = answers[q.id] === c.label;
                const state = !graded
                  ? ''
                  : c.label === q.correctLabel
                    ? ' ec-ok'
                    : selected && !unknown
                      ? ' ec-ng'
                      : '';
                return (
                  <label class={`ec-choice${selected ? ' ec-selected' : ''}${state}`} key={c.label}>
                    <input
                      type="radio"
                      name={`${examId}-${q.id}`}
                      checked={selected}
                      disabled={graded}
                      onChange={() => handleSelect(q.id, c.label)}
                    />
                    <span>
                      {c.label !== UNKNOWN && <span class="ec-label">{c.label}</span>}
                      {c.text}
                    </span>
                  </label>
                );
              })}
              {graded && (
                <div class="ec-feedback">
                  <p class={correct ? 'ec-result-ok' : 'ec-result-ng'}>
                    {correct
                      ? '○ 正解'
                      : unknown
                        ? `未確認（正解: ${q.correctLabel}）`
                        : `✕ 不正解（正解: ${q.correctLabel}）`}
                  </p>
                  <p>
                    {q.explanation} {q.detailHref && <a href={q.detailHref}>くわしい解説</a>}
                  </p>
                  {correct ? (
                    <p class="ec-verdict">{verdicts.correct}</p>
                  ) : byScore ? null : (
                    <>
                      <p id={`${examId}-${q.id}-self`}>この解説で、自分でも説明できそうですか。</p>
                      <div class="ec-self" role="group" aria-labelledby={`${examId}-${q.id}-self`}>
                        {(['can', 'hard'] as const).map((value) => (
                          <button
                            type="button"
                            key={value}
                            aria-pressed={self === value}
                            onClick={() =>
                              setSelfChecks((prev) => ({
                                ...prev,
                                [q.id]: value,
                              }))
                            }
                          >
                            {value === 'can' ? 'できそう' : 'まだ難しい'}
                          </button>
                        ))}
                      </div>
                      {self && <p class="ec-verdict">{verdicts[self]}</p>}
                    </>
                  )}
                </div>
              )}
            </fieldset>
          </div>
        );
      })}

      {!graded && (
        <button type="button" class="ec-grade" disabled={answeredCount < questions.length} onClick={handleGrade}>
          {answeredCount < questions.length ? `あと${questions.length - answeredCount}問で答え合わせ` : '答え合わせ'}
        </button>
      )}

      <div aria-live="polite">
        {graded && (
          <div class="ec-summary">
            <p class="ec-score">
              {questions.length}問中{correctCount}問正解
              {byScore && `（正答率${Math.round((correctCount / questions.length) * 100)}%）`}
            </p>
            {groups.length > 1 && (
              <ul>
                {groups.map((g) => {
                  const inGroup = questions.filter((q) => q.group === g);
                  return (
                    <li key={g}>
                      {g}: {inGroup.length}問中
                      {inGroup.filter(isCorrect).length}問
                    </li>
                  );
                })}
              </ul>
            )}
            {next ? (
              <div class="ec-next">
                <p class="ec-next-title">次の一歩</p>
                <p>{next.text}</p>
                <a
                  href={next.href}
                  {...(/^https?:/.test(next.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  onClick={() =>
                    trackEvent('entry_next_click', {
                      course_id: next.courseId,
                      quiz_mode: 'entry',
                    })
                  }
                >
                  {next.label}
                </a>
                {next.related && (
                  <div class="ec-others">
                    <p>あわせて読む</p>
                    <ul>
                      {next.related.map((r) => (
                        <li key={r.href}>
                          <a
                            href={r.href}
                            onClick={() =>
                              trackEvent('entry_related_click', {
                                course_id: next.courseId,
                                quiz_mode: 'entry',
                                link_url: r.href,
                              })
                            }
                          >
                            {r.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <p>
                上の解説を読んで、あと{remaining}
                問の「できそう／まだ難しい」を選ぶと、次の一歩を1つ案内します。
              </p>
            )}
            <p class="ec-note">{data.note}</p>
          </div>
        )}
      </div>

      <style>{entryStyles}</style>
    </div>
  );
}
