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
  css: 'CSS',
};

export interface Question {
  id: string;
  track: Track;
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

/** Persistent per-topic miss tracking across quizzes. */
export interface WeakSpotEntry {
  topic: string;
  missCount: number;
  lastMissedAt: string;
}
