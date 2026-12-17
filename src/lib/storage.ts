import type { AttemptSummary, QuizResult, WeakSpotEntry } from './types';

const ATTEMPTS_KEY = 'js-ts-interview-quiz.attempts';
const WEAK_SPOTS_KEY = 'js-ts-interview-quiz.weak-spots';
const MAX_ATTEMPTS = 8;

function isBrowser(): boolean {
  return typeof localStorage !== 'undefined';
}

export function loadAttempts(): AttemptSummary[] {
  if (!isBrowser()) {
    return [];
  }

  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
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
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(next));
  }

  return next;
}

export function clearAttempts(): void {
  if (isBrowser()) {
    localStorage.removeItem(ATTEMPTS_KEY);
  }
}

export function loadWeakSpots(): WeakSpotEntry[] {
  if (!isBrowser()) {
    return [];
  }

  try {
    const raw = localStorage.getItem(WEAK_SPOTS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as WeakSpotEntry[];
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter(
        (entry) =>
          entry &&
          typeof entry.topic === 'string' &&
          typeof entry.missCount === 'number' &&
          entry.missCount > 0,
      )
      .sort(
        (a, b) =>
          b.missCount - a.missCount ||
          b.lastMissedAt.localeCompare(a.lastMissedAt),
      );
  } catch {
    return [];
  }
}

function persistWeakSpots(entries: WeakSpotEntry[]): WeakSpotEntry[] {
  const sorted = [...entries].sort(
    (a, b) =>
      b.missCount - a.missCount || b.lastMissedAt.localeCompare(a.lastMissedAt),
  );
  if (isBrowser()) {
    localStorage.setItem(WEAK_SPOTS_KEY, JSON.stringify(sorted));
  }
  return sorted;
}

/** Record subjects from an incorrect answer into the persistent weak-spot list. */
export function recordWrongTopics(topics: string[]): WeakSpotEntry[] {
  if (topics.length === 0) {
    return loadWeakSpots();
  }

  const now = new Date().toISOString();
  const byTopic = new Map(
    loadWeakSpots().map((entry) => [entry.topic, entry] as const),
  );

  for (const topic of topics) {
    const existing = byTopic.get(topic);
    if (existing) {
      byTopic.set(topic, {
        topic,
        missCount: existing.missCount + 1,
        lastMissedAt: now,
      });
    } else {
      byTopic.set(topic, {
        topic,
        missCount: 1,
        lastMissedAt: now,
      });
    }
  }

  return persistWeakSpots([...byTopic.values()]);
}

export function removeWeakSpot(topic: string): WeakSpotEntry[] {
  return persistWeakSpots(
    loadWeakSpots().filter((entry) => entry.topic !== topic),
  );
}

export function clearWeakSpots(): WeakSpotEntry[] {
  if (isBrowser()) {
    localStorage.removeItem(WEAK_SPOTS_KEY);
  }
  return [];
}
