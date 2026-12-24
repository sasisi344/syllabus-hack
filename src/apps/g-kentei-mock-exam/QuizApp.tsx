/** @jsxImportSource preact */
import { useState, useCallback, useMemo, useEffect, useRef } from 'preact/hooks';
import type { ExamFormat, ExamResult, GKenteiField, Question } from './types';
import { FIELD_LABELS } from './types';
import { loadProgress, recordAttempt } from './progress';

type ExamMode = 'menu' | 'exam' | 'result';

const EXAM_FORMATS = {
  short: { label: '30問・20分', timeLimitSec: 1200 },
  full: { label: '100問・69分', timeLimitSec: 4140 },
} satisfies Record<ExamFormat, { label: string; timeLimitSec: number }>;
const FORMAT_OPTIONS: ExamFormat[] = ['short', 'full'];
const SHORT_FIELD_COUNTS = {
  'ai-history': 4,
  'ml-basics': 5,
  'deep-learning': 8,
  'ai-application': 6,
  'ai-ethics-law': 7,
} satisfies Record<GKenteiField, number>;
const EXAM_FIELDS = Object.keys(SHORT_FIELD_COUNTS) as GKenteiField[];

export interface QuizAppProps {
  questions: Question[];
  examId: string;
  examName: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const formatTime = (sec: number): string => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const buildDeepDiveAiPrompt = (examName: string, q: Question, userAnswer: string | null): string => {
  const keywordsText =
    q.keywords && q.keywords.length > 0
      ? `【解答のヒントとなるキーワード】\n${q.keywords.map((k) => `・${k}`).join('\n')}\n\n`
      : '';
  return `以下の${examName}の問題について、なぜ「${q.correctLabel}」が正解なのか、初学者にもわかるように詳しく解説してください。
${keywordsText}【問題】
${q.text}

${q.choices.map((c) => `${c.label}. ${c.text}`).join('\n')}

正解: ${q.correctLabel}
私の回答: ${userAnswer ?? '（未回答）'}`;
};

const buildGeminiDeepDiveUrl = (examName: string, q: Question, userAnswer: string | null): string =>
  `https://gemini.google.com/app?q=${encodeURIComponent(buildDeepDiveAiPrompt(examName, q, userAnswer))}`;

export default function QuizApp({ questions, examId, examName }: QuizAppProps) {
  const [mode, setMode] = useState<ExamMode>('menu');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [remainingSec, setRemainingSec] = useState(EXAM_FORMATS.short.timeLimitSec);
  const [progress, setProgress] = useState(() => ({
    short: loadProgress(examId, 'short'),
    full: loadProgress(examId, 'full'),
  }));
  const [lastResult, setLastResult] = useState<ExamResult | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const examSetRef = useRef<Question[]>([]);
  const formatRef = useRef<ExamFormat>('short');
  const answersRef = useRef<Record<string, string>>({});
  const finishedRef = useRef(true);
  const startedAtRef = useRef<number>(0);
  const deadlineRef = useRef<number>(0);

  const scrollToTop = useCallback(() => {
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const finishExam = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    window.clearInterval(timerRef.current);
    const set = examSetRef.current;
    const submittedAnswers = answersRef.current;
    const format = formatRef.current;
    const completedAt = Date.now();
    const fieldStats: Record<string, { answered: number; correct: number }> = {};
    let score = 0;
    for (const q of set) {
      const userAnswer = submittedAnswers[q.id];
      const isCorrect = userAnswer === q.correctLabel;
      if (isCorrect) score += 1;
      if (!fieldStats[q.field]) fieldStats[q.field] = { answered: 0, correct: 0 };
      if (userAnswer) fieldStats[q.field].answered += 1;
      if (isCorrect) fieldStats[q.field].correct += 1;
    }
    const result: ExamResult = {
      score,
      total: set.length,
      fieldStats,
      durationSec: Math.round((Math.min(completedAt, deadlineRef.current) - startedAtRef.current) / 1000),
      completedAt,
    };
    const updated = recordAttempt(examId, format, result);
    setProgress((prev) => ({ ...prev, [format]: updated }));
    setAnswers(submittedAnswers);
    setLastResult(result);
    setMode('result');
    scrollToTop();
  }, [examId, scrollToTop]);

  useEffect(() => {
    if (mode !== 'exam') return;
    const timer = window.setInterval(() => {
      const secondsLeft = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
      setRemainingSec(secondsLeft);
      if (secondsLeft === 0) finishExam();
    }, 1000);
    timerRef.current = timer;
    return () => window.clearInterval(timer);
  }, [mode, finishExam]);

  const startExam = (format: ExamFormat) => {
    if (!finishedRef.current) return;
    const shuffled = shuffle(questions);
    const selected = format === 'short'
      ? EXAM_FIELDS.flatMap((field) => shuffled.filter((q) => q.field === field).slice(0, SHORT_FIELD_COUNTS[field]))
      : shuffled;
    examSetRef.current = format === 'short' ? shuffle(selected) : selected;
    formatRef.current = format;
    startedAtRef.current = Date.now();
    const { timeLimitSec } = EXAM_FORMATS[format];
    deadlineRef.current = startedAtRef.current + timeLimitSec * 1000;
    answersRef.current = {};
    finishedRef.current = false;
    setAnswers(answersRef.current);
    setCurrentIndex(0);
    setRemainingSec(timeLimitSec);
    setMode('exam');
    scrollToTop();
  };

  const selectAnswer = useCallback((questionId: string, label: string) => {
    if (finishedRef.current) return;
    if (Date.now() >= deadlineRef.current) {
      finishExam();
      return;
    }
    answersRef.current = { ...answersRef.current, [questionId]: label };
    setAnswers(answersRef.current);
  }, [finishExam]);

  const goTo = useCallback(
    (index: number) => {
      const set = examSetRef.current;
      if (index < 0 || index >= set.length) return;
      setCurrentIndex(index);
      scrollToTop();
    },
    [scrollToTop]
  );

  const activeSet = examSetRef.current;
  const activeQuestion = activeSet[currentIndex];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  // ---- MENU ----
  if (mode === 'menu') {
    return (
      <div class="quiz-app ex-app" ref={containerRef}>
        <div class="ex-menu">
          <h2 class="ex-title">{examName}</h2>
          <p class="ex-subtitle">
            受ける形式を選ぶとタイマーが動きます。時間切れになると自動で採点します。
          </p>

          <div class="ex-formats">
            {FORMAT_OPTIONS.map((format) => (
              <div class="ex-format" key={format}>
                <div class="ex-stats">
                  <div class="ex-stat">
                    <span class="ex-stat-num">{progress[format].attempts.length}</span>
                    <span class="ex-stat-label">受験回数</span>
                  </div>
                  <div class="ex-stat">
                    <span class="ex-stat-num">{progress[format].bestScore}</span>
                    <span class="ex-stat-label">自己ベスト正解数</span>
                  </div>
                </div>
                <button class="ex-start-btn" onClick={() => startExam(format)}>
                  {EXAM_FORMATS[format].label}で開始
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---- EXAM ----
  if (mode === 'exam' && activeQuestion) {
    const userAnswer = answers[activeQuestion.id];
    const isLast = currentIndex === activeSet.length - 1;
    const timeWarning = remainingSec <= 60;

    return (
      <div class="quiz-app ex-app" ref={containerRef}>
        <div class="ex-header">
          <div class={`ex-timer ${timeWarning ? 'ex-timer-warn' : ''}`}>⏱ 残り {formatTime(remainingSec)}</div>
          <div class="ex-progress-text">
            {currentIndex + 1} / {activeSet.length}（回答済 {answeredCount}）
          </div>
        </div>
        <div class="ex-progress-bar">
          <div class="ex-progress-fill" style={{ width: `${((currentIndex + 1) / activeSet.length) * 100}%` }} />
        </div>

        <p class="ex-field-badge">{FIELD_LABELS[activeQuestion.field]}</p>
        <p class="ex-question">{activeQuestion.text}</p>

        <div class="ex-choices">
          {activeQuestion.choices.map((choice) => (
            <button
              key={choice.label}
              class={`ex-choice ${userAnswer === choice.label ? 'ex-choice-selected' : ''}`}
              onClick={() => selectAnswer(activeQuestion.id, choice.label)}
            >
              <span class="ex-label">{choice.label}</span>
              <span class="ex-text">{choice.text}</span>
            </button>
          ))}
        </div>

        <div class="ex-nav">
          <button class="ex-nav-btn" onClick={() => goTo(currentIndex - 1)} disabled={currentIndex === 0}>
            ← 前の問題
          </button>
          {isLast ? (
            <button class="ex-submit-btn" onClick={finishExam}>
              採点する
            </button>
          ) : (
            <button class="ex-nav-btn primary" onClick={() => goTo(currentIndex + 1)}>
              次の問題 →
            </button>
          )}
        </div>

        {!isLast && (
          <button class="ex-early-submit" onClick={finishExam}>
            ここまでの回答で採点する
          </button>
        )}
      </div>
    );
  }

  // ---- RESULT ----
  if (mode === 'result' && lastResult) {
    const set = examSetRef.current;
    return (
      <div class="quiz-app ex-app" ref={containerRef}>
        <div class="ex-result">
          <h2 class="ex-result-title">📊 模擬試験結果</h2>
          <div class="ex-result-score">
            <span class="ex-result-num">{lastResult.score}</span>
            <span class="ex-result-denom">/ {lastResult.total}</span>
          </div>
          <p class="ex-result-rate">
            正答率: {Math.round((lastResult.score / lastResult.total) * 100)}% ／ 所要時間:{' '}
            {formatTime(lastResult.durationSec)}
          </p>

          <div class="ex-field-breakdown">
            <h3>分野別正答率</h3>
            {Object.entries(lastResult.fieldStats).map(([field, stats]) => (
              <div key={field} class="ex-field-row">
                <span class="ex-field-row-name">{FIELD_LABELS[field as keyof typeof FIELD_LABELS] ?? field}</span>
                <span class="ex-field-row-score">
                  {stats.correct} / {stats.answered > 0 ? stats.answered : '未回答'}
                </span>
              </div>
            ))}
          </div>

          <div class="ex-wrong-list">
            <h3>間違えた問題・未回答の問題</h3>
            {set
              .filter((q) => answers[q.id] !== q.correctLabel)
              .map((q) => (
                <div key={q.id} class="ex-wrong-item">
                  <p class="ex-wrong-q">{q.text}</p>
                  <p class="ex-wrong-a">
                    あなたの回答: {answers[q.id] ?? '未回答'} → 正解: {q.correctLabel}
                  </p>
                  <p class="ex-wrong-explanation">{q.explanation}</p>
                  <a
                    href={buildGeminiDeepDiveUrl(examName, q, answers[q.id] ?? null)}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ex-ai-link"
                  >
                    🤖 AIで復習
                  </a>
                </div>
              ))}
            {lastResult.score === lastResult.total && <p class="ex-perfect">🏆 全問正解！素晴らしいです！</p>}
          </div>

          <div class="ex-result-actions">
            <button class="ex-start-btn" onClick={() => startExam(formatRef.current)}>
              もう一度挑戦する
            </button>
            <button class="ex-nav-btn" onClick={() => setMode('menu')}>
              メニューに戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
