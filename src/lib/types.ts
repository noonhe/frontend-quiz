export type Track =
  | 'javascript'
  | 'typescript'
  | 'angular'
  | 'rxjs'
  | 'ngrx'
  | 'performance'
  | 'git'
  | 'accessibility'
  | 'frontend-system-design'
  | 'frontend-ddd'
  | 'networking'
  | 'rendering'
  | 'security'
  | 'browser'
  | 'design-tokens'
  | 'testing'
  | 'html-semantics'
  | 'css';

export type QuizTrack = Track | 'mixed';

export const TRACK_LABELS: Record<QuizTrack, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  angular: 'Angular',
  rxjs: 'RxJS',
  ngrx: 'NgRx',
  performance: 'Performance',
  git: 'Git',
  accessibility: 'Accessibility',
  'frontend-system-design': 'Frontend system design',
  'frontend-ddd': 'Frontend DDD',
  networking: 'Networking / HTTP & APIs',
  rendering: 'Rendering strategies',
  security: 'Frontend security',
  browser: 'Browser / Web Platform',
  'design-tokens': 'Design tokens / theming',
  testing: 'Testing',
  'html-semantics': 'HTML semantics',
  css: 'CSS',
  mixed: 'Mixed',
};

export const TRACK_SHORT: Record<Track, string> = {
  javascript: 'JS',
  typescript: 'TS',
  angular: 'NG',
  rxjs: 'Rx',
  ngrx: 'NgRx',
  performance: 'Perf',
  git: 'Git',
  accessibility: 'A11y',
  'frontend-system-design': 'FSD',
  'frontend-ddd': 'DDD',
  networking: 'HTTP',
  rendering: 'Render',
  security: 'Sec',
  browser: 'Browser',
  'design-tokens': 'Tokens',
  testing: 'Test',
  'html-semantics': 'HTML',
  css: 'CSS',
};

export type Difficulty = 'junior' | 'mid' | 'senior';

export type DifficultyFilter = Difficulty | 'all';

export const DIFFICULTY_LABELS: Record<DifficultyFilter, string> = {
  all: 'All levels',
  junior: 'Junior',
  mid: 'Mid',
  senior: 'Senior',
};

export interface Question {
  id: string;
  track: Track;
  difficulty: Difficulty;
  topics: string[];
  scenario: string;
  code?: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export type QuizLength = 20 | 40 | 60 | 'all';

export interface QuizConfig {
  track: QuizTrack;
  length: QuizLength;
  difficulty: DifficultyFilter;
}

export interface TopicScore {
  topic: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface MissedQuestion {
  question: Question;
  selectedIndex: number;
}

export interface QuizResult {
  track: QuizTrack;
  length: number;
  correctCount: number;
  total: number;
  topicScores: TopicScore[];
  weakTopics: TopicScore[];
  missed: MissedQuestion[];
  finishedAt: string;
}

export interface AttemptSummary {
  id: string;
  track: QuizTrack;
  correctCount: number;
  total: number;
  weakTopics: string[];
  finishedAt: string;
}

/** Persistent per-topic miss tracking with spaced-repetition schedule. */
export interface WeakSpotEntry {
  topic: string;
  missCount: number;
  lastMissedAt: string;
  /** Days until the next review after a successful answer. */
  intervalDays: number;
  /** SM-2-style ease (≥ 1.3). Higher → longer gaps after correct reviews. */
  easeFactor: number;
  /** ISO timestamp when this topic is due for practice. */
  dueAt: string;
  /** Consecutive correct reviews; resets on a miss. */
  correctStreak: number;
}
