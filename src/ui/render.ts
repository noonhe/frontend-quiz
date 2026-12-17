import {
  companyInterviewPromptTotalEstimate,
  companyInterviewPromptsCore,
  loadAllCompanyInterviewPrompts,
} from '../data/company-interview-prompts';
import type {
  CompanyId,
  CompanyInterviewPrompt,
  CompanyPromptTopic,
} from '../lib/company-types';
import {
  COMPANY_LABELS,
  COMPANY_TOPIC_LABELS,
} from '../lib/company-types';
import {
  availableCount,
  buildQuiz,
  formatPercent,
  formatTopicLabel,
  scoreQuiz,
} from '../lib/quiz-engine';
import { clearAttempts, loadAttempts, saveAttempt } from '../lib/storage';
import type {
  AttemptSummary,
  Question,
  QuizConfig,
  QuizLength,
  QuizResult,
  QuizTrack,
} from '../lib/types';
import { TRACK_LABELS, TRACK_SHORT } from '../lib/types';

type Screen = 'home' | 'quiz' | 'results' | 'company-list';

interface AppState {
  screen: Screen;
  config: QuizConfig;
  quiz: Question[];
  answers: Array<number | null>;
  currentIndex: number;
  result: QuizResult | null;
  attempts: AttemptSummary[];
  companyFilter: CompanyId | 'all';
  companyTopicFilter: CompanyPromptTopic | 'all';
  companySearch: string;
  companyPrompts: CompanyInterviewPrompt[];
  companyPromptsLoading: boolean;
}

const state: AppState = {
  screen: 'home',
  config: { track: 'mixed', length: 40 },
  quiz: [],
  answers: [],
  currentIndex: 0,
  result: null,
  attempts: loadAttempts(),
  companyFilter: 'all',
  companyTopicFilter: 'all',
  companySearch: '',
  companyPrompts: companyInterviewPromptsCore,
  companyPromptsLoading: false,
};

function parseLength(raw: FormDataEntryValue | null): QuizLength {
  if (raw === 'all') {
    return 'all';
  }
  const value = Number(raw);
  if (value === 20 || value === 40 || value === 60) {
    return value;
  }
  return 40;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function trackLabel(track: QuizTrack): string {
  return TRACK_LABELS[track];
}

function renderHome(root: HTMLElement): void {
  const attempts = state.attempts;
  const bankSize = availableCount(state.config.track);

  root.innerHTML = `
    <div class="shell">
      <header class="hero">
        <h1 class="brand">JS/TS Interview Prep</h1>
        <p class="lede">
          Scenario quizzes and company prompts that surface weak spots before
          the real interview loop.
        </p>
      </header>

      <form class="setup" id="setup-form">
        <fieldset>
          <legend>Track</legend>
          <div class="option-row">
            ${(
              [
                'javascript',
                'typescript',
                'angular',
                'rxjs',
                'ngrx',
                'performance',
                'git',
                'accessibility',
                'frontend-system-design',
                'frontend-ddd',
                'networking',
                'rendering',
                'security',
                'browser',
                'css',
                'mixed',
              ] as QuizTrack[]
            )
              .map(
                (track) => `
            <label class="chip">
              <input type="radio" name="track" value="${track}" ${
                state.config.track === track ? 'checked' : ''
              } />
              <span>${TRACK_LABELS[track]}</span>
            </label>`,
              )
              .join('')}
          </div>
        </fieldset>

        <fieldset>
          <legend>Length</legend>
          <p class="muted small length-hint">
            Bank size for this track: <strong id="bank-size">${bankSize}</strong> questions
          </p>
          <div class="option-row">
            <label class="chip">
              <input type="radio" name="length" value="20" ${
                state.config.length === 20 ? 'checked' : ''
              } />
              <span>20</span>
            </label>
            <label class="chip">
              <input type="radio" name="length" value="40" ${
                state.config.length === 40 ? 'checked' : ''
              } />
              <span>40</span>
            </label>
            <label class="chip">
              <input type="radio" name="length" value="60" ${
                state.config.length === 60 ? 'checked' : ''
              } />
              <span>60</span>
            </label>
            <label class="chip">
              <input type="radio" name="length" value="all" ${
                state.config.length === 'all' ? 'checked' : ''
              } />
              <span>All in bank</span>
            </label>
          </div>
        </fieldset>

        <button type="submit" class="btn primary">Start quiz</button>
      </form>

      <section class="section company-teaser">
        <div class="section-head">
          <h2>Company interview prompts</h2>
        </div>
        <p class="muted">
          ${companyInterviewPromptTotalEstimate.toLocaleString()}+ practice prompts
          across ${Object.keys(COMPANY_LABELS).length} companies. Browse and filter —
          not a scored quiz.
        </p>
        <button type="button" class="btn ghost" id="open-company-list">
          Browse company questions
        </button>
      </section>

      <section class="section history">
        <div class="section-head">
          <h2>Recent attempts</h2>
          ${
            attempts.length > 0
              ? '<button type="button" class="btn ghost" id="clear-history">Clear</button>'
              : ''
          }
        </div>
        ${
          attempts.length === 0
            ? '<p class="muted">No attempts yet. Finish a quiz to track weak spots over time.</p>'
            : `<ul class="attempt-list">
                ${attempts
                  .map(
                    (a) => `
                  <li>
                    <div>
                      <strong>${a.correctCount}/${a.total}</strong>
                      <span class="muted"> · ${trackLabel(a.track)}</span>
                    </div>
                    <div class="muted small">
                      Weak: ${
                        a.weakTopics.length
                          ? a.weakTopics.map(formatTopicLabel).join(', ')
                          : 'none flagged'
                      }
                    </div>
                    <div class="muted small">${new Date(a.finishedAt).toLocaleString()}</div>
                  </li>`,
                  )
                  .join('')}
              </ul>`
        }
      </section>
    </div>
  `;

  const form = root.querySelector('#setup-form');
  form?.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.name === 'track') {
      state.config.track = (target.value as QuizTrack) || 'mixed';
      const sizeEl = root.querySelector('#bank-size');
      if (sizeEl) {
        sizeEl.textContent = String(availableCount(state.config.track));
      }
    }
    if (target.name === 'length') {
      state.config.length = parseLength(target.value);
    }
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const track = (data.get('track') as QuizTrack) || 'mixed';
    const length = parseLength(data.get('length'));

    state.config = { track, length };
    state.quiz = buildQuiz(state.config);
    state.answers = state.quiz.map(() => null);
    state.currentIndex = 0;
    state.result = null;
    state.screen = 'quiz';
    render(root);
  });

  root.querySelector('#clear-history')?.addEventListener('click', () => {
    clearAttempts();
    state.attempts = [];
    render(root);
  });

  root.querySelector('#open-company-list')?.addEventListener('click', () => {
    void openCompanyList(root);
  });
}

async function openCompanyList(root: HTMLElement): Promise<void> {
  state.screen = 'company-list';
  state.companyPromptsLoading = true;
  render(root);

  try {
    state.companyPrompts = await loadAllCompanyInterviewPrompts();
  } finally {
    state.companyPromptsLoading = false;
    render(root);
  }
}

function filteredCompanyPrompts() {
  const query = state.companySearch.trim().toLowerCase();
  return state.companyPrompts.filter((item) => {
    const companyOk =
      state.companyFilter === 'all' || item.company === state.companyFilter;
    const topicOk =
      state.companyTopicFilter === 'all' ||
      item.topic === state.companyTopicFilter;
    if (!companyOk || !topicOk) {
      return false;
    }
    if (!query) {
      return true;
    }
    return (
      item.prompt.toLowerCase().includes(query) ||
      item.focus.toLowerCase().includes(query) ||
      item.role.toLowerCase().includes(query) ||
      COMPANY_LABELS[item.company].toLowerCase().includes(query)
    );
  });
}

function renderCompanyList(root: HTMLElement): void {
  const companies = Object.keys(COMPANY_LABELS) as CompanyId[];
  const topics = Object.keys(COMPANY_TOPIC_LABELS) as CompanyPromptTopic[];
  const items = filteredCompanyPrompts();
  const visible = items.slice(0, 100);

  root.innerHTML = `
    <div class="shell">
      <header class="hero compact">
        <p class="eyebrow">Company prompts</p>
        <h1>Interview questions from top companies</h1>
        <p class="lede">
          Frontend-weighted practice prompts with company-flavored themes for
          loops at large tech employers. Not official confidential question banks.
        </p>
      </header>

      <div class="panel filters">
        <div class="section-head">
          <h2>Filters</h2>
          <button type="button" class="btn ghost" id="back-home-company">Back home</button>
        </div>
        <label class="search-field">
          <span class="muted small">Search</span>
          <input
            type="search"
            id="company-search"
            placeholder="signals, NgRx, interceptor, LCP…"
            value="${escapeHtml(state.companySearch)}"
          />
        </label>
        <fieldset>
          <legend>Company</legend>
          <div class="option-row" id="company-filters">
            <label class="chip">
              <input type="radio" name="company" value="all" ${
                state.companyFilter === 'all' ? 'checked' : ''
              } />
              <span>All</span>
            </label>
            ${companies
              .map(
                (id) => `
              <label class="chip">
                <input type="radio" name="company" value="${id}" ${
                  state.companyFilter === id ? 'checked' : ''
                } />
                <span>${COMPANY_LABELS[id]}</span>
              </label>`,
              )
              .join('')}
          </div>
        </fieldset>
        <fieldset>
          <legend>Topic</legend>
          <div class="option-row" id="topic-filters">
            <label class="chip">
              <input type="radio" name="company-topic" value="all" ${
                state.companyTopicFilter === 'all' ? 'checked' : ''
              } />
              <span>All</span>
            </label>
            ${topics
              .map(
                (id) => `
              <label class="chip">
                <input type="radio" name="company-topic" value="${id}" ${
                  state.companyTopicFilter === id ? 'checked' : ''
                } />
                <span>${COMPANY_TOPIC_LABELS[id]}</span>
              </label>`,
              )
              .join('')}
          </div>
        </fieldset>
        <p class="muted small">
          ${
            state.companyPromptsLoading
              ? 'Loading full company bank…'
              : `Showing ${visible.length.toLocaleString()} of ${items.length.toLocaleString()} matches (${state.companyPrompts.length.toLocaleString()} loaded)`
          }
        </p>
      </div>

      <section class="company-prompt-list">
        ${
          state.companyPromptsLoading
            ? '<p class="panel muted">Loading thousands of company prompts…</p>'
            : visible.length === 0
              ? '<p class="panel muted">No prompts match these filters.</p>'
              : visible
                  .map(
                    (item) => `
            <article class="panel company-prompt">
              <div class="topic-row">
                <span class="tag track">${COMPANY_LABELS[item.company]}</span>
                <span class="tag">${COMPANY_TOPIC_LABELS[item.topic]}</span>
                <span class="tag">${escapeHtml(item.role)}</span>
              </div>
              <p class="scenario">${escapeHtml(item.prompt)}</p>
              <p class="muted small"><strong>Focus:</strong> ${escapeHtml(item.focus)}</p>
            </article>`,
                  )
                  .join('')
        }
      </section>
    </div>
  `;

  root.querySelector('#back-home-company')?.addEventListener('click', () => {
    state.screen = 'home';
    render(root);
  });

  const search = root.querySelector('#company-search') as HTMLInputElement | null;
  search?.addEventListener('input', () => {
    state.companySearch = search.value;
    render(root);
    const next = root.querySelector('#company-search') as HTMLInputElement | null;
    if (next) {
      next.focus();
      const end = next.value.length;
      next.setSelectionRange(end, end);
    }
  });

  root.querySelectorAll('input[name="company"]').forEach((input) => {
    input.addEventListener('change', (event) => {
      const value = (event.target as HTMLInputElement).value;
      state.companyFilter = value === 'all' ? 'all' : (value as CompanyId);
      render(root);
    });
  });

  root.querySelectorAll('input[name="company-topic"]').forEach((input) => {
    input.addEventListener('change', (event) => {
      const value = (event.target as HTMLInputElement).value;
      state.companyTopicFilter =
        value === 'all' ? 'all' : (value as CompanyPromptTopic);
      render(root);
    });
  });
}

function renderQuiz(root: HTMLElement): void {
  const question = state.quiz[state.currentIndex];
  const total = state.quiz.length;
  const progress = ((state.currentIndex + 1) / total) * 100;
  const selected = state.answers[state.currentIndex];

  root.innerHTML = `
    <div class="shell quiz-shell">
      <div class="quiz-top">
        <button type="button" class="btn ghost" id="quit-quiz">Exit</button>
        <div class="progress-meta">
          <span>Question ${state.currentIndex + 1} of ${total}</span>
          <span class="muted">${trackLabel(state.config.track)}</span>
        </div>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>

      <article class="panel question">
        <div class="topic-row">
          ${question.topics
            .map((t) => `<span class="tag">${escapeHtml(formatTopicLabel(t))}</span>`)
            .join('')}
          <span class="tag track">${TRACK_SHORT[question.track]}</span>
        </div>
        <p class="scenario">${escapeHtml(question.scenario)}</p>
        ${
          question.code
            ? `<pre class="code"><code>${escapeHtml(question.code)}</code></pre>`
            : ''
        }
        <div class="choices" role="listbox" aria-label="Answer choices">
          ${question.choices
            .map(
              (choice, index) => `
            <button
              type="button"
              class="choice ${selected === index ? 'selected' : ''}"
              data-index="${index}"
            >
              <span class="choice-index">${String.fromCharCode(65 + index)}</span>
              <span>${escapeHtml(choice)}</span>
            </button>`,
            )
            .join('')}
        </div>
      </article>

      <div class="quiz-nav">
        <button
          type="button"
          class="btn ghost"
          id="prev-btn"
          ${state.currentIndex === 0 ? 'disabled' : ''}
        >
          Previous
        </button>
        <button
          type="button"
          class="btn primary"
          id="next-btn"
          ${selected === null ? 'disabled' : ''}
        >
          ${state.currentIndex === total - 1 ? 'See results' : 'Next'}
        </button>
      </div>
    </div>
  `;

  root.querySelector('#quit-quiz')?.addEventListener('click', () => {
    state.screen = 'home';
    render(root);
  });

  root.querySelectorAll('.choice').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number((btn as HTMLElement).dataset.index);
      state.answers[state.currentIndex] = index;
      render(root);
    });
  });

  root.querySelector('#prev-btn')?.addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      render(root);
    }
  });

  root.querySelector('#next-btn')?.addEventListener('click', () => {
    if (state.answers[state.currentIndex] === null) {
      return;
    }
    if (state.currentIndex < state.quiz.length - 1) {
      state.currentIndex += 1;
      render(root);
      return;
    }

    state.result = scoreQuiz(state.quiz, state.answers, state.config.track);
    state.attempts = saveAttempt(state.result);
    state.screen = 'results';
    render(root);
  });
}

function renderResults(root: HTMLElement): void {
  const result = state.result;
  if (!result) {
    state.screen = 'home';
    render(root);
    return;
  }

  const scorePct = formatPercent(result.correctCount / result.total);

  root.innerHTML = `
    <div class="shell">
      <header class="hero compact">
        <p class="eyebrow">Results</p>
        <h1>${result.correctCount} / ${result.total} <span class="muted">(${scorePct})</span></h1>
        <p class="lede">
          Review topic accuracy below. Focus study time on the weakest areas first.
        </p>
      </header>

      <section class="panel">
        <h2>Weak spots</h2>
        <ul class="topic-scores">
          ${result.weakTopics
            .map(
              (t) => `
            <li class="weak">
              <div>
                <strong>${escapeHtml(formatTopicLabel(t.topic))}</strong>
                <span class="muted"> · ${t.correct}/${t.total} correct</span>
              </div>
              <div class="bar" aria-hidden="true">
                <span style="width: ${Math.round(t.accuracy * 100)}%"></span>
              </div>
              <span class="pct">${formatPercent(t.accuracy)}</span>
            </li>`,
            )
            .join('')}
        </ul>
      </section>

      <section class="panel">
        <h2>All topics in this quiz</h2>
        <ul class="topic-scores">
          ${result.topicScores
            .map(
              (t) => `
            <li class="${t.accuracy < 0.7 ? 'weak' : ''}">
              <div>
                <strong>${escapeHtml(formatTopicLabel(t.topic))}</strong>
                <span class="muted"> · ${t.correct}/${t.total}</span>
              </div>
              <div class="bar" aria-hidden="true">
                <span style="width: ${Math.round(t.accuracy * 100)}%"></span>
              </div>
              <span class="pct">${formatPercent(t.accuracy)}</span>
            </li>`,
            )
            .join('')}
        </ul>
      </section>

      <section class="panel">
        <h2>Missed questions</h2>
        ${
          result.missed.length === 0
            ? '<p class="muted">Perfect run — nothing missed.</p>'
            : result.missed
                .map(
                  (m) => `
            <article class="missed">
              <p class="scenario">${escapeHtml(m.question.scenario)}</p>
              ${
                m.question.code
                  ? `<pre class="code"><code>${escapeHtml(m.question.code)}</code></pre>`
                  : ''
              }
              <p><span class="label wrong">Your answer</span> ${
                m.selectedIndex >= 0
                  ? escapeHtml(m.question.choices[m.selectedIndex] ?? '—')
                  : 'No answer'
              }</p>
              <p><span class="label right">Correct</span> ${escapeHtml(
                m.question.choices[m.question.correctIndex],
              )}</p>
              <p class="explanation">${escapeHtml(m.question.explanation)}</p>
            </article>`,
                )
                .join('')
        }
      </section>

      <div class="quiz-nav">
        <button type="button" class="btn ghost" id="back-home">Home</button>
        <button type="button" class="btn primary" id="retry">Try again</button>
      </div>
    </div>
  `;

  root.querySelector('#back-home')?.addEventListener('click', () => {
    state.screen = 'home';
    render(root);
  });

  root.querySelector('#retry')?.addEventListener('click', () => {
    state.quiz = buildQuiz(state.config);
    state.answers = state.quiz.map(() => null);
    state.currentIndex = 0;
    state.result = null;
    state.screen = 'quiz';
    render(root);
  });
}

export function render(root: HTMLElement): void {
  if (state.screen === 'home') {
    renderHome(root);
    return;
  }
  if (state.screen === 'company-list') {
    renderCompanyList(root);
    return;
  }
  if (state.screen === 'quiz') {
    renderQuiz(root);
    return;
  }
  renderResults(root);
}
