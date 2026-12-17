import type { CompanyInterviewPrompt } from '../lib/company-types';
import { companyInterviewPromptsExtra } from './company-interview-prompts-extra';

/**
 * Representative prompts commonly discussed by frontend candidates
 * interviewing at major companies. Not official or confidential material —
 * use as practice themes, not as a leaked question bank.
 */
const companyInterviewPromptsBase: CompanyInterviewPrompt[] = [
  // Google
  {
    id: 'goog-js-event-loop',
    company: 'google',
    topic: 'javascript',
    role: 'Frontend / Web',
    prompt:
      'Explain the browser event loop. How do microtasks, macrotasks, and rendering interleave? Walk through a snippet with promises, timeouts, and DOM updates.',
    focus: 'Deep JS runtime mental model',
  },
  {
    id: 'goog-coding-autocomplete',
    company: 'google',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Design and implement a typeahead/autocomplete component: debounced input, keyboard navigation, accessibility, and canceling stale requests.',
    focus: 'UI coding + async correctness',
  },
  {
    id: 'goog-perf-vitals',
    company: 'google',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'A page has poor LCP and INP in CrUX. How do you diagnose lab vs field gaps and prioritize fixes?',
    focus: 'Web Vitals + debugging process',
  },
  {
    id: 'goog-sd-docs',
    company: 'google',
    topic: 'system-design',
    role: 'Frontend / Full-stack',
    prompt:
      'Design a collaborative document editor in the browser (presence, offline, conflict handling at a high level). What belongs on the client?',
    focus: 'Client-centric system design',
  },
  {
    id: 'goog-ts-types',
    company: 'google',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Model a strongly typed API client for endpoints with shared error unions. How do you avoid `any` at boundaries?',
    focus: 'Type-safe boundaries',
  },
  {
    id: 'goog-css-layout',
    company: 'google',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Build a responsive dashboard layout without JS for the grid structure. Discuss container queries vs media queries.',
    focus: 'Modern CSS layout',
  },
  {
    id: 'goog-behavior-conflict',
    company: 'google',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time you disagreed with a design or technical decision. How did you handle it and what shipped?',
    focus: 'Collaboration / influence',
  },

  // Meta
  {
    id: 'meta-react-reconcile',
    company: 'meta',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'Explain reconciliation and why keys matter. What goes wrong with index keys in a re-orderable list?',
    focus: 'Rendering model (framework-aware)',
  },
  {
    id: 'meta-coding-feed',
    company: 'meta',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement an infinite-scroll news feed with loading states, error retry, and no duplicate items when pages overlap.',
    focus: 'Product UI coding',
  },
  {
    id: 'meta-js-closures',
    company: 'meta',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Implement a function with partial application / curry. Discuss closures and memory implications.',
    focus: 'JS fundamentals applied',
  },
  {
    id: 'meta-perf-list',
    company: 'meta',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'How would you render tens of thousands of feed items smoothly? Trade off virtualization, windowing, and progressive loading.',
    focus: 'Large-list performance',
  },
  {
    id: 'meta-sd-chat',
    company: 'meta',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design the client architecture for a messaging inbox: caching, optimistic UI, realtime updates, and multi-tab sync.',
    focus: 'Realtime client architecture',
  },
  {
    id: 'meta-a11y',
    company: 'meta',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Make a custom modal accessible: focus trap, Escape, aria attributes, scroll locking, and return focus.',
    focus: 'Accessibility in components',
  },
  {
    id: 'meta-behavior-impact',
    company: 'meta',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe a project where you had significant impact. How did you measure success?',
    focus: 'Impact storytelling',
  },

  // Amazon
  {
    id: 'amz-leadership-customer',
    company: 'amazon',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time you obsessed over a customer problem. What data did you use and what did you change?',
    focus: 'Leadership Principles — Customer Obsession',
  },
  {
    id: 'amz-ownership',
    company: 'amazon',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Give an example when you took ownership of a production frontend incident end-to-end.',
    focus: 'Ownership / Dive Deep',
  },
  {
    id: 'amz-js-marketplace',
    company: 'amazon',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'How does prototypal inheritance differ from class syntax? When does that matter debugging a shared UI library?',
    focus: 'JS object model',
  },
  {
    id: 'amz-coding-cart',
    company: 'amazon',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement cart quantity updates with optimistic UI, rollback on failure, and idempotent requests.',
    focus: 'E-commerce UI correctness',
  },
  {
    id: 'amz-perf-cwv',
    company: 'amazon',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Product detail pages must hit performance budgets on low-end mobile. How do you structure the critical path?',
    focus: 'Perf under constraints',
  },
  {
    id: 'amz-sd-storefront',
    company: 'amazon',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a storefront frontend: SSR/CSR tradeoffs, personalization caching, and A/B experimentation hooks.',
    focus: 'Commerce frontend design',
  },
  {
    id: 'amz-ts-boundaries',
    company: 'amazon',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'How do you type complex form state machines so invalid states are hard to represent?',
    focus: 'Making illegal states unrepresentable',
  },

  // Apple
  {
    id: 'apl-css-precision',
    company: 'apple',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Critique a marketing page for typography, spacing, and motion. How do you implement fluid type and reduced-motion support?',
    focus: 'Visual craft + a11y motion',
  },
  {
    id: 'apl-perf-animation',
    company: 'apple',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'An animation stutters on older iPhones. How do you profile and choose compositor-friendly properties?',
    focus: 'Animation performance',
  },
  {
    id: 'apl-js-privacy',
    company: 'apple',
    topic: 'javascript',
    role: 'Web',
    prompt:
      'Discuss tracking prevention / storage partitioning implications for analytics and auth cookies on the web.',
    focus: 'Platform privacy constraints',
  },
  {
    id: 'apl-coding-carousel',
    company: 'apple',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Build an accessible image carousel with touch gestures, lazy loading, and no layout shift.',
    focus: 'Polished UI component',
  },
  {
    id: 'apl-architecture',
    company: 'apple',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How would you structure a design-system package consumed by many apps while guaranteeing accessibility baselines?',
    focus: 'Design system engineering',
  },
  {
    id: 'apl-behavior-quality',
    company: 'apple',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe a time you pushed back on shipping because quality was not high enough. What happened?',
    focus: 'Quality bar / judgment',
  },

  // Microsoft
  {
    id: 'ms-ts-advanced',
    company: 'microsoft',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Implement a typed `EventEmitter` with per-event payload types. Discuss declaration merging vs generics.',
    focus: 'Advanced TypeScript',
  },
  {
    id: 'ms-a11y-enterprise',
    company: 'microsoft',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'How do you ensure WCAG compliance in an enterprise design system? Testing strategy?',
    focus: 'Enterprise accessibility',
  },
  {
    id: 'ms-coding-grid',
    company: 'microsoft',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a data grid with keyboard navigation, selection, and virtualized rows.',
    focus: 'Complex widget coding',
  },
  {
    id: 'ms-arch-microfrontends',
    company: 'microsoft',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'When would you choose micro-frontends vs a modular monolith SPA? Failure modes?',
    focus: 'Architecture tradeoffs',
  },
  {
    id: 'ms-perf-office',
    company: 'microsoft',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'A large document canvas drops frames while typing. How do you isolate layout/paint/JS costs?',
    focus: 'Editor-like performance',
  },
  {
    id: 'ms-js-memory',
    company: 'microsoft',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Diagnose a memory leak in a long-lived SPA using heap snapshots. What patterns do you look for?',
    focus: 'Memory / tooling',
  },
  {
    id: 'ms-behavior-inclusive',
    company: 'microsoft',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time you made a product more inclusive for users or teammates.',
    focus: 'Inclusive culture / product',
  },

  // Netflix
  {
    id: 'nflx-perf-video',
    company: 'netflix',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'TV UI runs on constrained devices. How do you budget JS, manage focus navigation, and keep animations smooth?',
    focus: 'Perf on low-power clients',
  },
  {
    id: 'nflx-sd-player',
    company: 'netflix',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design the frontend architecture around a video player: state machine, error recovery, and offline downloads (high level).',
    focus: 'Media client design',
  },
  {
    id: 'nflx-js-async',
    company: 'netflix',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Compare Promise orchestration strategies for dependent vs independent startup tasks on the homepage.',
    focus: 'Async architecture',
  },
  {
    id: 'nflx-coding-focus',
    company: 'netflix',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement spatial navigation (up/down/left/right) across a grid of titles for remote control input.',
    focus: 'TV/remote UX coding',
  },
  {
    id: 'nflx-arch-observability',
    company: 'netflix',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How do you add client-side observability (RUM, errors, play failures) without tanking performance?',
    focus: 'Telemetry vs perf',
  },
  {
    id: 'nflx-behavior-scale',
    company: 'netflix',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe a time you improved reliability of a consumer-facing UI under heavy traffic.',
    focus: 'Judgment at scale',
  },

  // Stripe
  {
    id: 'stripe-js-security',
    company: 'stripe',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'How would you integrate a payments UI while minimizing PCI scope? Discuss iframes, tokenization, and XSS risks.',
    focus: 'Security-sensitive UI',
  },
  {
    id: 'stripe-ts-sdk',
    company: 'stripe',
    topic: 'typescript',
    role: 'Frontend / SDK',
    prompt:
      'Design TypeScript types for a versioned REST API SDK with pagination helpers and exhaustive error codes.',
    focus: 'Developer-facing TS design',
  },
  {
    id: 'stripe-coding-elements',
    company: 'stripe',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Build a resilient card form UX: inline validation, accessibility, and network failure recovery.',
    focus: 'Forms + trust UX',
  },
  {
    id: 'stripe-sd-dashboard',
    company: 'stripe',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a merchant dashboard with realtime payouts, role-based UI, and audit-friendly navigation.',
    focus: 'B2B product frontend',
  },
  {
    id: 'stripe-arch-dx',
    company: 'stripe',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How do you keep documentation examples, SDK types, and UI components in sync as APIs evolve?',
    focus: 'DX systems thinking',
  },
  {
    id: 'stripe-behavior-precision',
    company: 'stripe',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time you caught a subtle edge case before it hit production payments.',
    focus: 'Rigor / edge cases',
  },

  // Uber
  {
    id: 'uber-sd-maps',
    company: 'uber',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a rider app map UI: realtime driver positions, battery awareness, and intermittent connectivity.',
    focus: 'Realtime geo UI',
  },
  {
    id: 'uber-perf-mobile-web',
    company: 'uber',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Mobile web on flaky networks: how do you adapt image quality, prefetching, and request concurrency?',
    focus: 'Adaptive loading',
  },
  {
    id: 'uber-coding-eta',
    company: 'uber',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement an ETA display that updates smoothly from a noisy stream without UI thrash.',
    focus: 'Streaming UI smoothing',
  },
  {
    id: 'uber-js-concurrency',
    company: 'uber',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Multiple overlapping location permissions / API calls race. How do you ensure the UI shows the latest authoritative state?',
    focus: 'Race conditions',
  },
  {
    id: 'uber-arch-feature-flags',
    company: 'uber',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How do you roll out a risky UI change with feature flags, kill switches, and experiment analysis?',
    focus: 'Safe rollouts',
  },
  {
    id: 'uber-behavior-bias',
    company: 'uber',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe a time you used data to challenge an assumption about rider/driver behavior in the product.',
    focus: 'Data-informed product sense',
  },

  // Airbnb
  {
    id: 'airbnb-css-design-system',
    company: 'airbnb',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'How do you evolve a design system without breaking hundreds of listing surfaces? Versioning and migration strategy?',
    focus: 'Design system change management',
  },
  {
    id: 'airbnb-coding-datepicker',
    company: 'airbnb',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a date-range picker with blocked dates, timezone awareness, and keyboard support.',
    focus: 'Calendar UX complexity',
  },
  {
    id: 'airbnb-sd-search',
    company: 'airbnb',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design search + map results: synchronized pins/list, URL-serialized filters, and back-button behavior.',
    focus: 'Search UX architecture',
  },
  {
    id: 'airbnb-perf-images',
    company: 'airbnb',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Listing galleries dominate bytes. How do you approach responsive images, priority, and CLS?',
    focus: 'Image-heavy pages',
  },
  {
    id: 'airbnb-js-i18n',
    company: 'airbnb',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Discuss i18n/l10n pitfalls: pluralization, RTL layout, and date/number formatting in the client.',
    focus: 'Internationalization',
  },
  {
    id: 'airbnb-behavior-belong',
    company: 'airbnb',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time you helped a teammate or community feel they belong while delivering under pressure.',
    focus: 'Culture / collaboration',
  },

  // Spotify
  {
    id: 'spotify-sd-player',
    company: 'spotify',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a web music player: queue, cross-device continuity, and offline cache at a high level.',
    focus: 'Playback client design',
  },
  {
    id: 'spotify-perf-startup',
    company: 'spotify',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Time-to-first-track matters. What do you measure and how do you split the startup critical path?',
    focus: 'Startup performance',
  },
  {
    id: 'spotify-coding-playlist',
    company: 'spotify',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement drag-and-drop playlist reordering with optimistic updates and conflict resolution when another device edits.',
    focus: 'Collaborative list editing UX',
  },
  {
    id: 'spotify-arch-platform',
    company: 'spotify',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How should shared player UI be packaged for web, desktop shell, and experiments without forks diverging?',
    focus: 'Multi-surface architecture',
  },
  {
    id: 'spotify-js-audio',
    company: 'spotify',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Explain autoplay policies and how they affect player UX. How do you structure resume/play intents?',
    focus: 'Browser media policies',
  },
  {
    id: 'spotify-behavior-craft',
    company: 'spotify',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe a time you improved a consumer experience in a subtle but meaningful way.',
    focus: 'Product craft',
  },

  // Shopify
  {
    id: 'shop-arch-extensibility',
    company: 'shopify',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'Design an extensible admin UI where third-party apps inject UI safely (sandboxing, performance, UX consistency).',
    focus: 'Extensible platforms',
  },
  {
    id: 'shop-coding-checkout',
    company: 'shopify',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement checkout step navigation with draft persistence and validation that works offline briefly.',
    focus: 'Checkout flows',
  },
  {
    id: 'shop-perf-themes',
    company: 'shopify',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Merchant storefront themes vary wildly. How do you set performance guidance and guardrails for theme developers?',
    focus: 'Perf at ecosystem scale',
  },
  {
    id: 'shop-ts-polaris',
    company: 'shopify',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'How would you type a component library so merchants’ apps get excellent autocomplete without over-constraining variants?',
    focus: 'Library TS UX',
  },
  {
    id: 'shop-js-web-components',
    company: 'shopify',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'When do you choose Web Components vs framework components for embeddable merchant widgets?',
    focus: 'Interop strategy',
  },
  {
    id: 'shop-behavior-merchant',
    company: 'shopify',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time you advocated for merchants (or developers) in a technical tradeoff.',
    focus: 'Customer empathy',
  },

  // LinkedIn
  {
    id: 'li-sd-feed',
    company: 'linkedin',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a professional feed client: ranking placeholders, seen-state, and polite polling vs push.',
    focus: 'Feed systems on the client',
  },
  {
    id: 'li-coding-typeahead-people',
    company: 'linkedin',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement people search typeahead with highlighting, ARIA combobox pattern, and rate-limited API calls.',
    focus: 'Accessible combobox',
  },
  {
    id: 'li-perf-profile',
    company: 'linkedin',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Profile pages include many modules. How do you progressive-render and measure module-level performance?',
    focus: 'Modular page performance',
  },
  {
    id: 'li-ts-graphql',
    company: 'linkedin',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'How do you keep GraphQL operation types, fragments, and UI props coherent as schemas evolve?',
    focus: 'Typed GraphQL clients',
  },
  {
    id: 'li-arch-a11y',
    company: 'linkedin',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'Propose an accessibility strategy for a large SPA: standards, CI checks, and remediation workflow.',
    focus: 'Org-level a11y',
  },
  {
    id: 'li-behavior-career',
    company: 'linkedin',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time you helped someone else grow (mentorship, feedback, or enabling career mobility).',
    focus: 'Leadership / mentorship',
  },
];

/** Curated prompts always available without the large generated pack. */
export const companyInterviewPromptsCore: CompanyInterviewPrompt[] = [
  ...companyInterviewPromptsBase,
  ...companyInterviewPromptsExtra,
];

const GENERATED_COUNT = 3640;

/** Approximate total including lazy-loaded generated pack. */
export const companyInterviewPromptTotalEstimate =
  companyInterviewPromptsCore.length + GENERATED_COUNT;

let cachedAll: CompanyInterviewPrompt[] | null = null;

export async function loadAllCompanyInterviewPrompts(): Promise<
  CompanyInterviewPrompt[]
> {
  if (cachedAll) {
    return cachedAll;
  }

  const { companyInterviewPromptsGenerated } = await import(
    './company-interview-prompts-generated'
  );

  cachedAll = [
    ...companyInterviewPromptsCore,
    ...companyInterviewPromptsGenerated,
  ];
  return cachedAll;
}
