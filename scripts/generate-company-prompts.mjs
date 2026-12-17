import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const companies = [
  'google',
  'meta',
  'amazon',
  'apple',
  'microsoft',
  'netflix',
  'stripe',
  'uber',
  'airbnb',
  'spotify',
  'shopify',
  'linkedin',
  'github',
  'atlassian',
  'adobe',
  'salesforce',
  'cloudflare',
  'figma',
  'notion',
  'discord',
  'dropbox',
  'bloomberg',
  'x',
  'tiktok',
  'paypal',
  'intuit',
  'ibm',
  'oracle',
  'sap',
  'cisco',
  'twilio',
  'datadog',
  'mongodb',
  'elastic',
  'zoom',
  'reddit',
  'pinterest',
  'snap',
  'block',
  'coinbase',
];

/** @type {{ topic: string, role: string, prompt: string, focus: string }[]} */
const scenarios = [
  // Angular
  {
    topic: 'frontend-architecture',
    role: 'Angular',
    prompt:
      'How would you structure a large Angular workspace (apps/libs) for multiple product teams sharing a design system?',
    focus: 'Nx-style Angular architecture',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular',
    prompt:
      'When do you choose standalone APIs vs NgModules in a brownfield Angular upgrade? Migration risks?',
    focus: 'Standalone migration',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular',
    prompt:
      'Design a micro-frontend approach with Angular and Native Federation. What breaks for shared state and styling?',
    focus: 'Angular micro-frontends',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular',
    prompt:
      'Explain your approach to feature boundaries in Angular: routes, lazy loading, and library public APIs.',
    focus: 'Feature modularity',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Implement an Angular autocomplete with signals, keyboard support, and cancellable HTTP via switchMap.',
    focus: 'Angular UI coding',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Build a paginated Angular data table with sorting, trackBy/track, and OnPush-friendly updates.',
    focus: 'Angular tables',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Create a reusable Angular modal with focus trap, ARIA, and content projection slots.',
    focus: 'Accessible Angular components',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Implement a wizard form in Angular Reactive Forms with cross-step validation and draft persistence.',
    focus: 'Complex Angular forms',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Write an Angular directive that lazy-renders heavy content when it enters the viewport.',
    focus: 'Custom structural behavior',
  },
  {
    topic: 'javascript',
    role: 'Angular',
    prompt:
      'Zone.js patches async APIs. How does that interact with third-party charts, and when do you run outside Angular?',
    focus: 'Zone + third parties',
  },
  {
    topic: 'javascript',
    role: 'Angular',
    prompt:
      'Compare change detection strategies in Angular and how JS mutability bugs surface under OnPush.',
    focus: 'CD + immutability',
  },
  {
    topic: 'typescript',
    role: 'Angular',
    prompt:
      'Type an Angular form model so optional controls and disabled states remain accurate with StrictlyTyped forms.',
    focus: 'Typed reactive forms',
  },
  {
    topic: 'typescript',
    role: 'Angular',
    prompt:
      'How do you type route data, resolvers, and functional guards so params are not stringly typed everywhere?',
    focus: 'Typed routing',
  },
  {
    topic: 'typescript',
    role: 'Angular',
    prompt:
      'Design TypeScript types for an Angular design-system component with polymorphic variants and a11y props.',
    focus: 'Component API typing',
  },
  {
    topic: 'performance',
    role: 'Angular',
    prompt:
      'An Angular app fails INP on low-end mobiles. How do you use profiling, defer blocks, and CD strategy together?',
    focus: 'Angular INP',
  },
  {
    topic: 'performance',
    role: 'Angular',
    prompt:
      'How do @defer, lazy routes, and NgOptimizedImage change your Angular performance playbook?',
    focus: 'Modern Angular loading',
  },
  {
    topic: 'performance',
    role: 'Angular',
    prompt:
      'SSR + hydration in Angular still janks. What do you measure and how do you reduce hydrated JS?',
    focus: 'Angular SSR performance',
  },
  {
    topic: 'css-html',
    role: 'Angular',
    prompt:
      'Discuss Angular view encapsulation modes and how you share tokens without leaking styles across MFE teams.',
    focus: 'Style encapsulation at scale',
  },
  {
    topic: 'css-html',
    role: 'Angular',
    prompt:
      'Implement a theme switcher in Angular using CSS variables, prefers-color-scheme, and no FOUC.',
    focus: 'Theming in Angular',
  },
  {
    topic: 'system-design',
    role: 'Angular',
    prompt:
      'Design an Angular admin console for entitlements, audit logs, and role-based UI hiding.',
    focus: 'Enterprise Angular products',
  },
  {
    topic: 'system-design',
    role: 'Angular',
    prompt:
      'Design a multi-tenant Angular SaaS frontend: theming, feature flags, and tenant-scoped caching.',
    focus: 'Multi-tenant Angular',
  },
  {
    topic: 'system-design',
    role: 'Angular',
    prompt:
      'Architect an Angular client for realtime ops dashboards (websockets, fallback polling, stale-while-revalidate).',
    focus: 'Realtime Angular clients',
  },
  {
    topic: 'behavioral',
    role: 'Angular',
    prompt:
      'Tell me about leading an Angular major-version upgrade across multiple product teams.',
    focus: 'Upgrade leadership',
  },
  {
    topic: 'behavioral',
    role: 'Angular',
    prompt:
      'Describe mentoring engineers new to Angular signals/RxJS without blocking delivery.',
    focus: 'Mentorship on Angular stack',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular',
    prompt:
      'Where should state live in Angular: component signals, services, NgRx, or SignalStore? Decision framework?',
    focus: 'State management choice',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular',
    prompt:
      'How do you enforce linting, schematics, and code ownership so Angular libs stay healthy?',
    focus: 'Platform governance',
  },

  // RxJS
  {
    topic: 'coding',
    role: 'Angular / RxJS',
    prompt:
      'Implement search-as-you-type with debounceTime, distinctUntilChanged, and switchMap — explain why not mergeMap.',
    focus: 'RxJS flattening choice',
  },
  {
    topic: 'coding',
    role: 'Angular / RxJS',
    prompt:
      'Build a polling indicator that stops on leave page using takeUntilDestroyed and exponential backoff.',
    focus: 'Lifecycle-safe RxJS',
  },
  {
    topic: 'javascript',
    role: 'Angular / RxJS',
    prompt:
      'Cold vs hot observables: how does that show up when multiple Angular components subscribe to HttpClient?',
    focus: 'Multicast / shareReplay',
  },
  {
    topic: 'javascript',
    role: 'Angular / RxJS',
    prompt:
      'Explain combineLatest vs withLatestFrom vs forkJoin with Angular UI examples.',
    focus: 'Combination operators',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular / RxJS',
    prompt:
      'How do you avoid nested subscriptions in Angular services? Patterns you require in code review?',
    focus: 'RxJS code quality',
  },
  {
    topic: 'performance',
    role: 'Angular / RxJS',
    prompt:
      'High-frequency websocket events flood the UI. How do you auditTime/sample/throttle while keeping latest state?',
    focus: 'RxJS rate limiting',
  },
  {
    topic: 'typescript',
    role: 'Angular / RxJS',
    prompt:
      'Type an RxJS operator pipeline that maps API DTOs to view models without leaking `any`.',
    focus: 'Typed operator pipelines',
  },
  {
    topic: 'system-design',
    role: 'Angular / RxJS',
    prompt:
      'Design a notification center stream: merge push + pull, dedupe, and unread counts.',
    focus: 'Event-driven UI streams',
  },
  {
    topic: 'behavioral',
    role: 'Angular / RxJS',
    prompt:
      'Tell me about debugging a production race that only appeared under slow 3G with RxJS HTTP.',
    focus: 'Async debugging stories',
  },
  {
    topic: 'coding',
    role: 'Angular / RxJS',
    prompt:
      'Implement exhaustMap for a pay button and show how double-submit is prevented.',
    focus: 'Submit races',
  },
  {
    topic: 'coding',
    role: 'Angular / RxJS',
    prompt:
      'Use concatMap to upload files sequentially with progress aggregation in Angular.',
    focus: 'Sequential async flows',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular / RxJS',
    prompt:
      'Facade services returning Observables vs signals: how do you migrate gradually?',
    focus: 'Interop Observables/signals',
  },

  // NgRx
  {
    topic: 'frontend-architecture',
    role: 'Angular / NgRx',
    prompt:
      'When is NgRx Store justified versus ComponentStore/SignalStore for an Angular feature?',
    focus: 'NgRx selection criteria',
  },
  {
    topic: 'coding',
    role: 'Angular / NgRx',
    prompt:
      'Implement load/success/failure actions + effect + selectors for a products page.',
    focus: 'NgRx feature slice',
  },
  {
    topic: 'coding',
    role: 'Angular / NgRx',
    prompt:
      'Use entity adapter to upsert a large catalog and select by id efficiently.',
    focus: 'NgRx entity patterns',
  },
  {
    topic: 'typescript',
    role: 'Angular / NgRx',
    prompt:
      'Type createActionGroup events and ensure reducers stay exhaustive as actions grow.',
    focus: 'Typed NgRx actions',
  },
  {
    topic: 'performance',
    role: 'Angular / NgRx',
    prompt:
      'Selectors recompute too often. How do you memoize, split features, and avoid returning new references casually?',
    focus: 'Selector performance',
  },
  {
    topic: 'system-design',
    role: 'Angular / NgRx',
    prompt:
      'Design NgRx state for a multi-step checkout with optimistic updates and payment failure rollback.',
    focus: 'Complex NgRx flows',
  },
  {
    topic: 'javascript',
    role: 'Angular / NgRx',
    prompt:
      'An effect uses mergeMap and shows stale search results. What RxJS fix and why?',
    focus: 'Effects + flattening',
  },
  {
    topic: 'behavioral',
    role: 'Angular / NgRx',
    prompt:
      'Describe introducing NgRx to a team that overused it for local UI state — how did you course-correct?',
    focus: 'Pragmatic state leadership',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular / NgRx',
    prompt:
      'How do facades improve Angular component testability when using NgRx?',
    focus: 'Facade pattern',
  },
  {
    topic: 'coding',
    role: 'Angular / NgRx',
    prompt:
      'Write a non-dispatching effect for analytics and explain risks of doing side effects in reducers.',
    focus: 'Effects purity boundaries',
  },
  {
    topic: 'coding',
    role: 'Angular / NgRx',
    prompt:
      'Implement router-store integration for reading query params in selectors.',
    focus: 'Router-store',
  },
  {
    topic: 'typescript',
    role: 'Angular / NgRx',
    prompt:
      'Model SignalStore state and rxMethods for a search feature in TypeScript.',
    focus: 'SignalStore typing',
  },

  // Broader frontend still relevant to Angular engineers
  {
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Walk through improving LCP/INP/CLS on a content-heavy marketing site with a SPA shell.',
    focus: 'Core Web Vitals',
  },
  {
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'How do you set performance budgets in CI for JS bytes and LCP?',
    focus: 'Perf culture',
  },
  {
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Explain event loop implications for Angular apps that schedule heavy work after interactions.',
    focus: 'Main-thread scheduling',
  },
  {
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Deep equality vs reference equality in UI state — bugs you have seen and how you prevent them.',
    focus: 'Equality & rendering',
  },
  {
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'How do you keep API DTO types and UI models separate without runaway mapping boilerplate?',
    focus: 'Boundary typing',
  },
  {
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Use discriminated unions for async UI state (idle/loading/success/error). Why over booleans?',
    focus: 'UI state machines',
  },
  {
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Build an accessible tabs component: roles, keyboard, and focus management.',
    focus: 'ARIA patterns',
  },
  {
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Responsive layout without JS: container queries, fluid type, and intrinsic sizing.',
    focus: 'Modern CSS layout',
  },
  {
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement infinite scroll with IntersectionObserver, dedupe, and retry.',
    focus: 'Feed coding',
  },
  {
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement undo/redo for a form editor using a command stack.',
    focus: 'Editor interactions',
  },
  {
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a design-system delivery pipeline used by many Angular apps.',
    focus: 'Design system platform',
  },
  {
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design client-side feature flag evaluation with kill switches and experiment exposure logging.',
    focus: 'Feature flags',
  },
  {
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a production incident on the frontend. Detection, mitigation, prevention?',
    focus: 'Incident response',
  },
  {
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe a technical disagreement you influenced without authority.',
    focus: 'Influence',
  },
  {
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about delivering under a hard deadline without creating unsustainable tech debt.',
    focus: 'Delivery judgment',
  },
  {
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How do you approach testing strategy for Angular: unit, component harnesses, e2e — what belongs where?',
    focus: 'Test pyramid',
  },
  {
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'Security for SPAs: XSS, CSRF, token storage. What do you require in Angular apps?',
    focus: 'Web security basics',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Implement an Angular interceptor that adds auth headers and handles 401 refresh single-flight.',
    focus: 'HTTP interceptors',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Build a virtual scroll list in Angular for 10k rows with stable identities.',
    focus: 'CDK virtual scroll',
  },
  {
    topic: 'system-design',
    role: 'Angular',
    prompt:
      'Design an Angular BFF-aware client: aggregation endpoints, caching, and error partials.',
    focus: 'BFF client design',
  },
  {
    topic: 'performance',
    role: 'Angular',
    prompt:
      'Too many async pipes recreate subscriptions. How do you diagnose and restructure streams?',
    focus: 'Async pipe pitfalls',
  },
  {
    topic: 'javascript',
    role: 'Angular',
    prompt:
      'Memory leaks from uncleared intervals/listeners in Angular — how do you find and prevent them?',
    focus: 'Leak prevention',
  },
  {
    topic: 'typescript',
    role: 'Angular',
    prompt:
      'Strict template type checking fails after upgrade. How do you triage without disabling strictness?',
    focus: 'Strict templates',
  },
  {
    topic: 'css-html',
    role: 'Angular',
    prompt:
      'Content projection with multiple slots and conditional fallbacks — accessibility considerations?',
    focus: 'Projection a11y',
  },
  {
    topic: 'coding',
    role: 'Angular / RxJS',
    prompt:
      'Synchronize two form controls with valueChanges without feedback loops.',
    focus: 'RxJS form sync',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular / NgRx',
    prompt:
      'Lazy-loaded NgRx feature states: registration order, providers, and testing.',
    focus: 'Lazy NgRx features',
  },
  {
    topic: 'system-design',
    role: 'Angular / NgRx',
    prompt:
      'Normalize nested API resources into entity caches for an Angular CRM UI.',
    focus: 'Normalization',
  },
  {
    topic: 'performance',
    role: 'Angular / NgRx',
    prompt:
      'DevTools slowdowns in large stores — how do you keep instrumentation useful in prod-like envs?',
    focus: 'NgRx tooling at scale',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Implement route-level preloading strategy that only preloads likely next steps.',
    focus: 'Smart preloading',
  },
  {
    topic: 'coding',
    role: 'Angular',
    prompt:
      'Create a custom ControlValueAccessor datepicker integrated with reactive forms.',
    focus: 'CVA components',
  },
  {
    topic: 'behavioral',
    role: 'Angular',
    prompt:
      'Tell me about replacing a legacy jQuery UI island with Angular incrementally.',
    focus: 'Incremental migration',
  },
  {
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design internationalization for an Angular app: runtime vs build-time, ICU, and RTL.',
    focus: 'i18n systems',
  },
  {
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Third-party tags regress Core Web Vitals. Governance model + technical controls?',
    focus: 'Third-party governance',
  },
  {
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'AbortController usage across fetch and Angular HttpClient — patterns for navigation cancels.',
    focus: 'Request cancellation',
  },
  {
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Branded IDs for UserId vs OrderId in an Angular domain layer — worth it? How?',
    focus: 'Nominal typing',
  },
  {
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a client-side rate limiter / queue for bursty user actions.',
    focus: 'Client concurrency control',
  },
  {
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Skeleton loading patterns that do not harm CLS — how do you reserve space?',
    focus: 'Loading UI + CLS',
  },
  {
    topic: 'frontend-architecture',
    role: 'Angular',
    prompt:
      'Observability in Angular: error handlers, RUM, correlation IDs — what is your baseline?',
    focus: 'Client observability',
  },
  {
    topic: 'system-design',
    role: 'Angular',
    prompt:
      'Design offline-tolerant field-sales Angular app with sync conflicts.',
    focus: 'Offline Angular',
  },
  {
    topic: 'coding',
    role: 'Angular / NgRx',
    prompt:
      'Implement optimistic add-to-cart with compensation actions on failure.',
    focus: 'Optimistic NgRx',
  },
  {
    topic: 'coding',
    role: 'Angular / RxJS',
    prompt:
      'Use race() between cached and network sources with a clear UX for which won.',
    focus: 'Race patterns',
  },
];

const companyFlavor = {
  google: 'Emphasize scalability, Web Vitals, and clear problem decomposition.',
  meta: 'Emphasize product sense at scale, rendering performance, and ambiguous requirements.',
  amazon: 'Tie answers to customer impact, ownership, and operational excellence.',
  apple: 'Emphasize craft, accessibility, performance on Apple devices, and simplicity.',
  microsoft: 'Emphasize enterprise constraints, accessibility, and platform thinking.',
  netflix: 'Emphasize device constraints, resilience, and consumer-scale reliability.',
  stripe: 'Emphasize correctness, security, and developer experience.',
  uber: 'Emphasize realtime systems, mobile networks, and marketplace dynamics.',
  airbnb: 'Emphasize design systems, i18n, and host/guest product dualities.',
  spotify: 'Emphasize media UX, experimentation, and multi-surface clients.',
  shopify: 'Emphasize merchant workflows, extensibility, and ecosystem performance.',
  linkedin: 'Emphasize feed systems, identity, and professional graph UX.',
  github: 'Emphasize developer workflows, diffs, and collaboration on code.',
  atlassian: 'Emphasize dense productivity UI and enterprise customization.',
  adobe: 'Emphasize creative tooling, canvas performance, and plugin safety.',
  salesforce: 'Emphasize metadata-driven UI and multi-tenant enterprise needs.',
  cloudflare: 'Emphasize edge, reliability, and high-stakes configuration UX.',
  figma: 'Emphasize multiplayer, canvas architecture, and design-eng collaboration.',
  notion: 'Emphasize block editors, offline sync, and approachable power features.',
  discord: 'Emphasize realtime chat, community safety, and performance.',
  dropbox: 'Emphasize file sync trust, upload reliability, and sharing UX.',
  bloomberg: 'Emphasize density, numeric accuracy, and low-latency updates.',
  x: 'Emphasize feeds, media, experimentation, and rapid iteration.',
  tiktok: 'Emphasize short-video UX, mobile performance, and global audiences.',
  paypal: 'Emphasize payments trust, compliance UX, and global finance flows.',
  intuit: 'Emphasize financial accuracy, guided workflows, and seasonal scale.',
  ibm: 'Emphasize enterprise integration, accessibility, and longevity.',
  oracle: 'Emphasize complex data UIs, permissions, and mission-critical ops.',
  sap: 'Emphasize enterprise processes, localization, and configurability.',
  cisco: 'Emphasize networking ops UX, reliability, and secure admin surfaces.',
  twilio: 'Emphasize communications APIs, DX, and realtime status UX.',
  datadog: 'Emphasize observability visualizations and high-cardinality UI.',
  mongodb: 'Emphasize data tooling UX and developer consoles.',
  elastic: 'Emphasize search UX, dashboards, and large result sets.',
  zoom: 'Emphasize media sessions, degraded networks, and meeting UX.',
  reddit: 'Emphasize communities, feeds, and moderation tooling.',
  pinterest: 'Emphasize visual discovery, image performance, and layout.',
  snap: 'Emphasize camera/AR-adjacent web constraints and ephemeral UX.',
  block: 'Emphasize fintech trust, seller tools, and resilient clients.',
  coinbase: 'Emphasize security UX, realtime prices, and precise numbers.',
};

const prompts = [];
let n = 0;
for (const company of companies) {
  for (const [index, scenario] of scenarios.entries()) {
    n += 1;
    const flavor = companyFlavor[company];
    prompts.push({
      id: `gen-${company}-${scenario.topic}-${index}`,
      company,
      topic: scenario.topic,
      role: scenario.role,
      prompt: `${scenario.prompt} (${flavor})`,
      focus: scenario.focus,
    });
  }
}

const outJson = join(
  __dirname,
  '..',
  'src',
  'data',
  'company-interview-prompts-generated.json',
);
const outTs = join(
  __dirname,
  '..',
  'src',
  'data',
  'company-interview-prompts-generated.ts',
);

writeFileSync(outJson, `${JSON.stringify(prompts)}\n`, 'utf8');
writeFileSync(
  outTs,
  `import type { CompanyInterviewPrompt } from '../lib/company-types';
import generated from './company-interview-prompts-generated.json';

/** Auto-generated Angular-weighted company interview prompts. */
export const companyInterviewPromptsGenerated =
  generated as CompanyInterviewPrompt[];
`,
  'utf8',
);
console.log(`Wrote ${prompts.length} prompts to ${outJson}`);
