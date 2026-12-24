import type { UserProgress, ExamResult, ExamFormat } from './types';

const STORAGE_KEY_PREFIX = 'sh_quiz_';
const storageKey = (examId: string, format: ExamFormat): string =>
  `${STORAGE_KEY_PREFIX}${examId}${format === 'full' ? '_100' : ''}`;

const createDefaultProgress = (): UserProgress => ({
  attempts: [],
  bestScore: 0,
  lastUpdated: Date.now(),
});

export const loadProgress = (examId: string, format: ExamFormat): UserProgress => {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = localStorage.getItem(storageKey(examId, format));
    if (!raw) return createDefaultProgress();
    return JSON.parse(raw) as UserProgress;
  } catch {
    return createDefaultProgress();
  }
};

const saveProgress = (examId: string, format: ExamFormat, progress: UserProgress): void => {
  if (typeof window === 'undefined') return;
  try {
    progress.lastUpdated = Date.now();
    localStorage.setItem(storageKey(examId, format), JSON.stringify(progress));
  } catch {
    // Storage full — ignore silently
  }
};

export const recordAttempt = (examId: string, format: ExamFormat, result: ExamResult): UserProgress => {
  const progress = loadProgress(examId, format);
  // 直近 100 件のみ保持（超過分は切り捨て）
  progress.attempts = [result, ...progress.attempts].slice(0, 100);
  progress.bestScore = Math.max(progress.bestScore, result.score);
  saveProgress(examId, format, progress);
  return progress;
};
