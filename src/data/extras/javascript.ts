import type { Question } from '../../lib/types';

/** Extra JS scenarios to reach ≥50 on the javascript track. */
export const javascriptExtra: Question[] = [
  {
    id: 'js-queue-microtask',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['event-loop', 'microtasks'],
    scenario:
      'You need to flush DOM reads after the current JS stack but before the next paint/macrotask. Which scheduling primitive is the lightest fit?',
    choices: [
      '`queueMicrotask(() => { ... })` (or `Promise.resolve().then`)',
      '`setTimeout(fn, 0)` — always runs before microtasks',
      '`alert(fn)` to pause the event loop safely',
      '`while(true){}` until `requestAnimationFrame` fires',
    ],
    correctIndex: 0,
    explanation:
      'Microtasks run after the current task and before rendering/macrotasks like timers.',
  },
  {
    id: 'js-mutation-observer',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['dom', 'observers'],
    scenario:
      'A third-party widget injects nodes into a panel and you must react when those nodes appear without polling. Which API fits?',
    choices: [
      '`MutationObserver` on the panel watching childList/subtree',
      '`setInterval` scanning `innerHTML` every 10ms only',
      '`ResizeObserver` — it fires for DOM insertions of any kind',
      '`IntersectionObserver` for all DOM mutations including attributes',
    ],
    correctIndex: 0,
    explanation:
      '`MutationObserver` is designed for DOM change notifications without busy polling.',
  },
  {
    id: 'js-intersection-lazy',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['dom', 'performance'],
    scenario:
      'Below-the-fold images should load only when near the viewport. Native pattern?',
    choices: [
      '`IntersectionObserver` (or `loading="lazy"` on images) to detect visibility',
      'Load all images in `DOMContentLoaded` always',
      '`MutObserver` for scroll position math',
      'CSS `:hover` to trigger network fetches',
    ],
    correctIndex: 0,
    explanation:
      'IntersectionObserver (and native lazy loading) defer work until content is near view.',
  },
  {
    id: 'js-custom-elements',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['web-components', 'dom'],
    scenario:
      'Design system needs a reusable `<app-avatar>` that works across frameworks. Which platform feature?',
    choices: [
      'Custom Elements (`class extends HTMLElement` + `customElements.define`)',
      'Only React components can be reused across stacks',
      'Global CSS classes named like tags',
      '`document.write("<app-avatar>")` polyfills elements',
    ],
    correctIndex: 0,
    explanation:
      'Custom Elements are the web-standard component model for framework-agnostic widgets.',
  },
  {
    id: 'js-shadow-dom',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['web-components', 'css'],
    scenario:
      'A widget’s internal CSS keeps leaking into the host page and vice versa. What encapsulation helps?',
    choices: [
      'Shadow DOM (`attachShadow`) to scope markup/styles',
      'Inline styles on `document.body` only',
      '`!important` on every widget rule',
      'iframes are the only isolation primitive',
    ],
    correctIndex: 0,
    explanation:
      'Shadow DOM provides style and DOM encapsulation for components.',
  },
  {
    id: 'js-formdata-upload',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['fetch', 'forms'],
    scenario:
      'You must POST a file plus fields as `multipart/form-data` without manually building boundaries. Approach?',
    choices: [
      'Build a `FormData`, `append` fields/file, `fetch(url, { method: "POST", body: formData })`',
      'JSON.stringify the File object into the body',
      'Put the file bytes in a query string',
      'Only `<form submit>` can send multipart — fetch cannot',
    ],
    correctIndex: 0,
    explanation:
      '`FormData` lets the browser set the correct multipart body and headers.',
  },
  {
    id: 'js-history-spa',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['routing', 'history'],
    scenario:
      'A client-side router should change the URL on navigate without full reload and handle Back. APIs?',
    choices: [
      '`history.pushState` / `replaceState` plus `popstate` listeners',
      'Only `location.reload()` for every route',
      '`document.cookie` as the router',
      'Hash changes cannot be used for routing at all',
    ],
    correctIndex: 0,
    explanation:
      'The History API is the foundation of SPA routing (libraries wrap it).',
  },
  {
    id: 'js-broadcast-channel',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['messaging', 'tabs'],
    scenario:
      'Logout in one browser tab should notify other tabs of the same origin to clear session UI. Lightweight API?',
    choices: [
      '`BroadcastChannel` (or `storage` events on `localStorage`) for same-origin tab messaging',
      'WebSockets to localhost only',
      'Shared `eval` across tabs',
      'Cookies push events to all tabs automatically with handlers',
    ],
    correctIndex: 0,
    explanation:
      '`BroadcastChannel` is built for same-origin browsing-context messaging.',
  },
  {
    id: 'js-trusted-types',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['security', 'xss'],
    scenario:
      'Security wants to ban assigning unsanitized strings to `innerHTML`. Which browser policy/API direction helps?',
    choices: [
      'Trusted Types (with CSP) requiring typed sinks instead of raw strings',
      'Disabling JavaScript on the site',
      '`escapeHtml` in CSS only',
      'Putting user HTML in `eval` is safer than `innerHTML`',
    ],
    correctIndex: 0,
    explanation:
      'Trusted Types make dangerous DOM sinks reject plain strings unless produced by a policy.',
  },
  {
    id: 'js-modulepreload',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['performance', 'modules'],
    scenario:
      'A critical dynamic import should start downloading earlier than the click that needs it. Hint to the browser?',
    choices: [
      '`<link rel="modulepreload" href="...">` (or prefetch/preload strategies) for likely modules',
      'Inline the module into a CSS file',
      'Only HTTP/1.0 push can help',
      'Duplicate the import in a comment',
    ],
    correctIndex: 0,
    explanation:
      '`modulepreload` warms the module graph before execution needs it.',
  },
];
