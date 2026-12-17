import { questions } from '../data/questions';
import type {
  Difficulty,
  DifficultyFilter,
  MissedQuestion,
  Question,
  QuizConfig,
  QuizResult,
  QuizTrack,
  TopicScore,
} from './types';
import { DIFFICULTY_LABELS } from './types';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Question banks keep the correct choice at index 0 for authoring ease.
 * Shuffle per quiz attempt so the answer letter is not predictable.
 */
export function shuffleQuestionChoices(question: Question): Question {
  const indexed = question.choices.map((choice, index) => ({ choice, index }));
  const shuffled = shuffle(indexed);
  const correctIndex = shuffled.findIndex(
    (item) => item.index === question.correctIndex,
  );
  return {
    ...question,
    choices: shuffled.map((item) => item.choice),
    correctIndex: correctIndex < 0 ? 0 : correctIndex,
  };
}

function prepareQuizQuestions(pool: Question[]): Question[] {
  return pool.map(shuffleQuestionChoices);
}

export function filterQuestions(
  track: QuizTrack,
  difficulty: DifficultyFilter = 'all',
): Question[] {
  let pool =
    track === 'mixed' ? [...questions] : questions.filter((q) => q.track === track);
  if (difficulty !== 'all') {
    pool = pool.filter((q) => q.difficulty === difficulty);
  }
  return pool;
}

export function availableCount(
  track: QuizTrack,
  difficulty: DifficultyFilter = 'all',
): number {
  return filterQuestions(track, difficulty).length;
}

/** Prefer a balanced junior/mid/senior mix when difficulty filter is "all". */
function takeBalanced(pool: Question[], size: number): Question[] {
  if (size >= pool.length) {
    return shuffle(pool);
  }

  const buckets: Record<Difficulty, Question[]> = {
    junior: shuffle(pool.filter((q) => q.difficulty === 'junior')),
    mid: shuffle(pool.filter((q) => q.difficulty === 'mid')),
    senior: shuffle(pool.filter((q) => q.difficulty === 'senior')),
  };

  const order: Difficulty[] = ['junior', 'mid', 'senior'];
  const picked: Question[] = [];
  const indexes: Record<Difficulty, number> = {
    junior: 0,
    mid: 0,
    senior: 0,
  };

  let guard = 0;
  while (picked.length < size && guard < size * 4) {
    guard += 1;
    let progressed = false;
    for (const level of order) {
      if (picked.length >= size) {
        break;
      }
      const bucket = buckets[level];
      const i = indexes[level];
      if (i < bucket.length) {
        picked.push(bucket[i]);
        indexes[level] = i + 1;
        progressed = true;
      }
    }
    if (!progressed) {
      break;
    }
  }

  if (picked.length < size) {
    const used = new Set(picked.map((q) => q.id));
    for (const question of shuffle(pool)) {
      if (picked.length >= size) {
        break;
      }
      if (!used.has(question.id)) {
        picked.push(question);
      }
    }
  }

  return shuffle(picked);
}

export function buildQuiz(config: QuizConfig): Question[] {
  const pool = filterQuestions(config.track, config.difficulty);
  const length =
    config.length === 'all'
      ? pool.length
      : Math.min(config.length, pool.length);

  const selected =
    config.difficulty === 'all'
      ? takeBalanced(pool, length)
      : shuffle(pool).slice(0, length);
  return prepareQuizQuestions(selected);
}

/** Questions that touch any of the given subject tags (weak-spot drill). */
export function questionsForTopics(
  topics: string[],
  difficulty: DifficultyFilter = 'all',
): Question[] {
  const topicSet = new Set(topics);
  if (topicSet.size === 0) {
    return [];
  }
  return questions.filter((q) => {
    if (!q.topics.some((topic) => topicSet.has(topic))) {
      return false;
    }
    return difficulty === 'all' || q.difficulty === difficulty;
  });
}

export function availableWeakSpotCount(
  topics: string[],
  difficulty: DifficultyFilter = 'all',
): number {
  return questionsForTopics(topics, difficulty).length;
}

export function buildWeakSpotQuiz(
  topics: string[],
  length: QuizConfig['length'] = 'all',
  difficulty: DifficultyFilter = 'all',
): Question[] {
  const pool = questionsForTopics(topics, difficulty);
  const size =
    length === 'all' ? pool.length : Math.min(length, pool.length);
  const selected =
    difficulty === 'all'
      ? takeBalanced(pool, size)
      : shuffle(pool).slice(0, size);
  return prepareQuizQuestions(selected);
}

export function scoreQuiz(
  quizQuestions: Question[],
  answers: Array<number | null>,
  track: QuizTrack,
): QuizResult {
  const topicMap = new Map<string, { correct: number; total: number }>();
  const missed: MissedQuestion[] = [];
  let correctCount = 0;

  quizQuestions.forEach((question, index) => {
    const selectedIndex = answers[index];
    const isCorrect = selectedIndex === question.correctIndex;
    if (isCorrect) {
      correctCount += 1;
    } else if (selectedIndex !== null && selectedIndex !== undefined) {
      missed.push({ question, selectedIndex });
    } else {
      missed.push({ question, selectedIndex: -1 });
    }

    for (const topic of question.topics) {
      const current = topicMap.get(topic) ?? { correct: 0, total: 0 };
      current.total += 1;
      if (isCorrect) {
        current.correct += 1;
      }
      topicMap.set(topic, current);
    }
  });

  const topicScores: TopicScore[] = [...topicMap.entries()]
    .map(([topic, { correct, total }]) => ({
      topic,
      correct,
      total,
      accuracy: total === 0 ? 0 : correct / total,
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);

  const weakTopics = topicScores.filter((t) => t.accuracy < 0.7);

  return {
    track,
    length: quizQuestions.length,
    correctCount,
    total: quizQuestions.length,
    topicScores,
    weakTopics: weakTopics.length > 0 ? weakTopics : topicScores.slice(0, 3),
    missed,
    finishedAt: new Date().toISOString(),
  };
}

export function formatPercent(accuracy: number): string {
  return `${Math.round(accuracy * 100)}%`;
}

export function formatTopicLabel(topic: string): string {
  return topic
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function formatDifficultyLabel(difficulty: Difficulty): string {
  return DIFFICULTY_LABELS[difficulty];
}
