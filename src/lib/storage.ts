import type { AttemptSummary, QuizResult } from './types';

const STORAGE_KEY = 'js-ts-interview-quiz.attempts';
const MAX_ATTEMPTS = 8;

function isBrowser(): boolean {
  return typeof localStorage !== 'undefined';
}

export function loadAttempts(): AttemptSummary[] {
  if (!isBrowser()) {
    return [];
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as AttemptSummary[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttempt(result: QuizResult): AttemptSummary[] {
  const summary: AttemptSummary = {
    id: crypto.randomUUID(),
    track: result.track,
    correctCount: result.correctCount,
    total: result.total,
    weakTopics: result.weakTopics.slice(0, 3).map((t) => t.topic),
    finishedAt: result.finishedAt,
  };

  const next = [summary, ...loadAttempts()].slice(0, MAX_ATTEMPTS);

  if (isBrowser()) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  return next;
}

export function clearAttempts(): void {
  if (isBrowser()) {
    localStorage.removeItem(STORAGE_KEY);
  }
}
