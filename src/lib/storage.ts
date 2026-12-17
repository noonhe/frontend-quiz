import type { AttemptSummary, QuizResult, WeakSpotEntry } from './types';

const ATTEMPTS_KEY = 'js-ts-interview-quiz.attempts';
const WEAK_SPOTS_KEY = 'js-ts-interview-quiz.weak-spots';
const MAX_ATTEMPTS = 8;
const DEFAULT_EASE = 2.5;
const MIN_EASE = 1.3;
/** Graduate (drop) a topic after this many successful spaced reviews. */
const GRADUATE_STREAK = 3;

function isBrowser(): boolean {
  return typeof localStorage !== 'undefined';
}

function nowIso(at: Date = new Date()): string {
  return at.toISOString();
}

function addDays(from: Date, days: number): string {
  const next = new Date(from.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString();
}

function normalizeEntry(
  raw: Partial<WeakSpotEntry> & { topic?: unknown; missCount?: unknown },
): WeakSpotEntry | null {
  if (
    !raw ||
    typeof raw.topic !== 'string' ||
    typeof raw.missCount !== 'number' ||
    raw.missCount <= 0
  ) {
    return null;
  }

  const lastMissedAt =
    typeof raw.lastMissedAt === 'string' && raw.lastMissedAt
      ? raw.lastMissedAt
      : nowIso();
  const intervalDays =
    typeof raw.intervalDays === 'number' && raw.intervalDays >= 0
      ? raw.intervalDays
      : 0;
  const easeFactor =
    typeof raw.easeFactor === 'number' && raw.easeFactor >= MIN_EASE
      ? raw.easeFactor
      : DEFAULT_EASE;
  const dueAt =
    typeof raw.dueAt === 'string' && raw.dueAt ? raw.dueAt : lastMissedAt;
  const correctStreak =
    typeof raw.correctStreak === 'number' && raw.correctStreak >= 0
      ? raw.correctStreak
      : 0;

  return {
    topic: raw.topic,
    missCount: raw.missCount,
    lastMissedAt,
    intervalDays,
    easeFactor,
    dueAt,
    correctStreak,
  };
}

function sortWeakSpots(entries: WeakSpotEntry[], at: Date = new Date()): WeakSpotEntry[] {
  const now = at.getTime();
  return [...entries].sort((a, b) => {
    const aDue = new Date(a.dueAt).getTime() <= now;
    const bDue = new Date(b.dueAt).getTime() <= now;
    if (aDue !== bDue) {
      return aDue ? -1 : 1;
    }
    const dueCmp = a.dueAt.localeCompare(b.dueAt);
    if (dueCmp !== 0) {
      return dueCmp;
    }
    return (
      b.missCount - a.missCount || b.lastMissedAt.localeCompare(a.lastMissedAt)
    );
  });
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
    const parsed = JSON.parse(raw) as Partial<WeakSpotEntry>[];
    if (!Array.isArray(parsed)) {
      return [];
    }
    const normalized = parsed
      .map((entry) => normalizeEntry(entry))
      .filter((entry): entry is WeakSpotEntry => entry !== null);
    return sortWeakSpots(normalized);
  } catch {
    return [];
  }
}

function persistWeakSpots(entries: WeakSpotEntry[]): WeakSpotEntry[] {
  const sorted = sortWeakSpots(entries);
  if (isBrowser()) {
    localStorage.setItem(WEAK_SPOTS_KEY, JSON.stringify(sorted));
  }
  return sorted;
}

export function isWeakSpotDue(
  entry: WeakSpotEntry,
  at: Date = new Date(),
): boolean {
  return new Date(entry.dueAt).getTime() <= at.getTime();
}

export function getDueWeakSpots(
  entries: WeakSpotEntry[] = loadWeakSpots(),
  at: Date = new Date(),
): WeakSpotEntry[] {
  return entries.filter((entry) => isWeakSpotDue(entry, at));
}

export function nextIntervalDays(entry: WeakSpotEntry): number {
  if (entry.intervalDays <= 0) {
    return 1;
  }
  if (entry.intervalDays === 1) {
    return 3;
  }
  return Math.max(4, Math.round(entry.intervalDays * entry.easeFactor));
}

/** Human-readable due label for the home list. */
export function formatWeakSpotDueLabel(
  entry: WeakSpotEntry,
  at: Date = new Date(),
): string {
  const dueMs = new Date(entry.dueAt).getTime();
  const diffMs = dueMs - at.getTime();
  if (diffMs <= 0) {
    const overdueDays = Math.floor(-diffMs / (24 * 60 * 60 * 1000));
    if (overdueDays <= 0) {
      return 'Due now';
    }
    return overdueDays === 1 ? '1 day overdue' : `${overdueDays} days overdue`;
  }

  const hours = Math.ceil(diffMs / (60 * 60 * 1000));
  if (hours < 24) {
    return hours <= 1 ? 'Due in ~1h' : `Due in ~${hours}h`;
  }
  const days = Math.ceil(diffMs / (24 * 60 * 60 * 1000));
  if (days === 1) {
    return 'Due tomorrow';
  }
  return `Due in ${days}d`;
}

/** Record subjects from an incorrect answer — due immediately, streak reset. */
export function recordWrongTopics(topics: string[]): WeakSpotEntry[] {
  if (topics.length === 0) {
    return loadWeakSpots();
  }

  const now = new Date();
  const stamp = nowIso(now);
  const byTopic = new Map(
    loadWeakSpots().map((entry) => [entry.topic, entry] as const),
  );

  for (const topic of topics) {
    const existing = byTopic.get(topic);
    if (existing) {
      byTopic.set(topic, {
        ...existing,
        missCount: existing.missCount + 1,
        lastMissedAt: stamp,
        intervalDays: 0,
        easeFactor: Math.max(MIN_EASE, existing.easeFactor - 0.2),
        dueAt: stamp,
        correctStreak: 0,
      });
    } else {
      byTopic.set(topic, {
        topic,
        missCount: 1,
        lastMissedAt: stamp,
        intervalDays: 0,
        easeFactor: DEFAULT_EASE,
        dueAt: stamp,
        correctStreak: 0,
      });
    }
  }

  return persistWeakSpots([...byTopic.values()]);
}

/**
 * Successful review of weak-spot subjects: push due date out.
 * Topics not already tracked are ignored. Graduates after enough streak.
 */
export function recordCorrectTopics(topics: string[]): WeakSpotEntry[] {
  if (topics.length === 0) {
    return loadWeakSpots();
  }

  const now = new Date();
  const byTopic = new Map(
    loadWeakSpots().map((entry) => [entry.topic, entry] as const),
  );
  const topicSet = new Set(topics);

  for (const topic of topicSet) {
    const existing = byTopic.get(topic);
    if (!existing) {
      continue;
    }

    const intervalDays = nextIntervalDays(existing);
    const correctStreak = existing.correctStreak + 1;
    if (correctStreak >= GRADUATE_STREAK) {
      byTopic.delete(topic);
      continue;
    }

    byTopic.set(topic, {
      ...existing,
      intervalDays,
      easeFactor: existing.easeFactor + 0.1,
      dueAt: addDays(now, intervalDays),
      correctStreak,
    });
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
