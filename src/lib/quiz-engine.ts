import { questions } from '../data/questions';
import type {
  MissedQuestion,
  Question,
  QuizConfig,
  QuizResult,
  QuizTrack,
  TopicScore,
} from './types';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function filterQuestions(track: QuizTrack): Question[] {
  if (track === 'mixed') {
    return [...questions];
  }
  return questions.filter((q) => q.track === track);
}

export function availableCount(track: QuizTrack): number {
  return filterQuestions(track).length;
}

export function buildQuiz(config: QuizConfig): Question[] {
  const pool = filterQuestions(config.track);
  const shuffled = shuffle(pool);
  const length =
    config.length === 'all'
      ? shuffled.length
      : Math.min(config.length, shuffled.length);
  return shuffled.slice(0, length);
}

/** Questions that touch any of the given subject tags (weak-spot drill). */
export function questionsForTopics(topics: string[]): Question[] {
  const topicSet = new Set(topics);
  if (topicSet.size === 0) {
    return [];
  }
  return questions.filter((q) => q.topics.some((topic) => topicSet.has(topic)));
}

export function availableWeakSpotCount(topics: string[]): number {
  return questionsForTopics(topics).length;
}

export function buildWeakSpotQuiz(
  topics: string[],
  length: QuizConfig['length'] = 'all',
): Question[] {
  const shuffled = shuffle(questionsForTopics(topics));
  const size =
    length === 'all' ? shuffled.length : Math.min(length, shuffled.length);
  return shuffled.slice(0, size);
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
