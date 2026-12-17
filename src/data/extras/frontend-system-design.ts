import type { Question } from '../../lib/types';

/** Scenario-based frontend system design interview questions (≥50). */
export const frontendSystemDesignQuestions: Question[] = [
  {
    id: 'fsd-clarify-scope',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['process', 'requirements'],
    scenario:
      'In a frontend system design interview you are asked to “design Instagram.” Best first move?',
    choices: [
      'Clarify goals, users, platforms, scale, MVP vs out-of-scope before drawing boxes',
      'Immediately pick a CSS framework and start coding components',
      'Only discuss database sharding',
      'Refuse to design anything without production traffic numbers from day one',
    ],
    correctIndex: 0,
    explanation:
      'Good designs start with scoped requirements and constraints, not implementation trivia.',
  },
  {
    id: 'fsd-mvp-feed',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['feeds', 'mvp'],
    scenario:
      'Designing a social feed: which client concern is most central for v1 UX?',
    choices: [
      'Fetching/paginating posts, rendering media efficiently, and handling loading/error/empty states',
      'Building a custom WebGL physics engine for likes',
      'Multi-region active-active CRDTs on day one',
      'Rewriting the browser layout engine',
    ],
    correctIndex: 0,
    explanation:
      'MVP frontend design prioritizes core user journeys and resilient data loading.',
  },
  {
    id: 'fsd-csr-ssr',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['rendering', 'ssr'],
    scenario:
      'A content-heavy marketing site needs SEO and fast first paint; an authenticated app shell is highly interactive. Rendering strategy?',
    choices: [
      'SSR/SSG for public content; CSR or hydrated islands for authenticated interactive app areas as appropriate',
      'CSR-only for all SEO pages always',
      'SSR every authenticated keystroke',
      'Disable JavaScript site-wide',
    ],
    correctIndex: 0,
    explanation:
      'Match rendering mode to SEO, TTFB/LCP, and interactivity needs per surface.',
  },
  {
    id: 'fsd-bff',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['api', 'bff'],
    scenario:
      'The SPA must call 12 microservices to render one screen, causing waterfalls and overfetch. Common frontend-aligned pattern?',
    choices: [
      'A BFF/aggregation layer (or GraphQL) shaped for UI views to reduce chattiness',
      'More sequential awaits in the component tree only',
      'Put service credentials in localStorage and call everything from the browser',
      'Duplicate all microservice DBs in IndexedDB',
    ],
    correctIndex: 0,
    explanation:
      'BFFs tailor APIs to clients and cut waterfall/overfetch pain.',
  },
  {
    id: 'fsd-rest-graphql',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['api'],
    scenario:
      'When is GraphQL often attractive for frontend teams versus REST?',
    choices: [
      'When clients need flexible field selection across evolving views and want to reduce over/under-fetch',
      'When you want zero caching complexity forever',
      'When binary uploads are the only workload',
      'When you must avoid TypeScript',
    ],
    correctIndex: 0,
    explanation:
      'GraphQL helps clients request exactly what views need; it brings its own caching/auth tradeoffs.',
  },
  {
    id: 'fsd-pagination',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['data-loading', 'feeds'],
    scenario:
      'Infinite scroll feed: offset pagination breaks when new items insert at the top. Prefer?',
    choices: [
      'Cursor/keyset pagination (and stable sort keys) for append-only feeds',
      'Always `page=1` forever',
      'Random offsets',
      'Load the entire catalog into memory once',
    ],
    correctIndex: 0,
    explanation:
      'Cursors handle growing lists better than brittle offsets.',
  },
  {
    id: 'fsd-cache-layers',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['caching'],
    scenario:
      'Name client caching layers you might combine in a large SPA.',
    choices: [
      'HTTP cache, in-memory/normalized store, service worker, and selective persistent storage',
      'Only `document.cookie` for JSON APIs',
      'Only CDN HTML with no client state',
      'Disable all caches for correctness always',
    ],
    correctIndex: 0,
    explanation:
      'Layered caching improves perceived performance when invalidation is designed deliberately.',
  },
  {
    id: 'fsd-stale-while-revalidate',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['caching', 'ux'],
    scenario:
      'Profile page should feel instant on repeat visits but still update. UX/data pattern?',
    choices: [
      'Show cached data immediately, revalidate in background, reconcile when fresh data arrives',
      'Block the UI on every visit until network completes',
      'Never refresh after first load',
      'Flash a blank white screen while revalidating',
    ],
    correctIndex: 0,
    explanation:
      'Stale-while-revalidate balances speed and freshness.',
  },
  {
    id: 'fsd-optimistic-ui',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['ux', 'consistency'],
    scenario:
      'Like button should feel instant. Design risk to plan for?',
    choices: [
      'Optimistic updates need rollback/compensation when the server rejects the action',
      'Optimistic UI means skipping auth',
      'Servers must accept every optimistic mutation',
      'Optimistic UI forbids analytics',
    ],
    correctIndex: 0,
    explanation:
      'Optimistic UX requires failure paths and conflict handling.',
  },
  {
    id: 'fsd-realtime',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['realtime'],
    scenario:
      'Collaborative presence and live comments: transport options and a practical default discussion point?',
    choices: [
      'WebSockets/SSE for push; fallback polling; discuss reconnect, backoff, and event ordering',
      'Only full page refresh every second',
      'Email for presence',
      'Realtime requires WebRTC for text comments always',
    ],
    correctIndex: 0,
    explanation:
      'Choose push transport for the job and design reconnect/ordering explicitly.',
  },
  {
    id: 'fsd-offline',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['offline', 'sync'],
    scenario:
      'Field app must create records offline then sync. Core client design pieces?',
    choices: [
      'Local durable queue, idempotent mutations, conflict UX, and sync status indicators',
      'Assume network is always online',
      'Store secrets in the URL',
      'Disable writes offline silently with no messaging',
    ],
    correctIndex: 0,
    explanation:
      'Offline-first needs durable ops, idempotency, and clear conflict handling.',
  },
  {
    id: 'fsd-auth-tokens',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['security', 'auth'],
    scenario:
      'SPA auth token storage debate: localStorage XSS vs cookie CSRF. Balanced approach often discussed?',
    choices: [
      'HttpOnly secure cookies with CSRF protections, or carefully hardened token handling + strict XSS defenses',
      'Put long-lived access tokens in `localStorage` with no XSS concerns',
      'Ship passwords to the client for every API call',
      'Disable HTTPS in production for speed',
    ],
    correctIndex: 0,
    explanation:
      'Token storage is a threat-model tradeoff; XSS/CSRF mitigations must match the choice.',
  },
  {
    id: 'fsd-rbac-ui',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['security', 'authorization'],
    scenario:
      'Admin UI hides buttons via CSS for non-admins. Why is that insufficient?',
    choices: [
      'Authorization must be enforced on the server; UI hiding is UX only',
      'CSS is a security boundary',
      'Clients can never call APIs',
      'RBAC belongs only in CDN config',
    ],
    correctIndex: 0,
    explanation:
      'UI can reflect permissions; the API enforces them.',
  },
  {
    id: 'fsd-feature-flags',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['experimentation', 'release'],
    scenario:
      'How do feature flags change frontend architecture?',
    choices: [
      'Gate risky UI, enable gradual rollout/experiments, and keep kill switches — avoid permanent flag debt',
      'Flags replace code review',
      'Flags must be hard-coded booleans in templates forever',
      'Flags remove the need for monitoring',
    ],
    correctIndex: 0,
    explanation:
      'Flags enable safe delivery but need lifecycle hygiene.',
  },
  {
    id: 'fsd-design-system',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['design-system', 'architecture'],
    scenario:
      'Many product teams share UI. Design-system distribution concerns?',
    choices: [
      'Versioning, accessibility baselines, theming tokens, docs, and adoption/migration strategy',
      'Copy-paste components into each repo forever',
      'One giant global CSS without APIs',
      'Ban shared components',
    ],
    correctIndex: 0,
    explanation:
      'Design systems are products: APIs, versioning, and a11y matter as much as pixels.',
  },
  {
    id: 'fsd-microfrontends',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['architecture', 'mfe'],
    scenario:
      'When might micro-frontends help — and what’s a key risk?',
    choices: [
      'Independent team deployability can help at scale; risks include duplication, perf, and inconsistent UX/auth',
      'MFEs always improve bundle size automatically',
      'MFEs eliminate the need for design systems',
      'MFEs are mandatory for any Angular app',
    ],
    correctIndex: 0,
    explanation:
      'MFEs trade organizational scaling for technical complexity.',
  },
  {
    id: 'fsd-monorepo',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['architecture', 'tooling'],
    scenario:
      'Why do large frontend orgs use monorepos (Nx/Turborepo/etc.)?',
    choices: [
      'Shared libraries, consistent tooling, and atomic cross-package changes with constrained ownership',
      'To avoid TypeScript',
      'Monorepos remove the need for CI',
      'Monorepos forbid code sharing',
    ],
    correctIndex: 0,
    explanation:
      'Monorepos optimize collaboration and reuse when ownership/CI are solid.',
  },
  {
    id: 'fsd-code-splitting',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['performance', 'loading'],
    scenario:
      'Large SPA initial load is slow. Architectural loading technique?',
    choices: [
      'Route/feature code splitting and deferring heavy modules until needed',
      'Inline every vendor into the critical path',
      'Disable compression',
      'Ship source maps to all users as primary JS',
    ],
    correctIndex: 0,
    explanation:
      'Split by route/feature so users download less upfront.',
  },
  {
    id: 'fsd-perf-budgets',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['performance', 'process'],
    scenario:
      'How do you keep frontend performance from regressing across teams?',
    choices: [
      'Define budgets (bytes/LCP/INP), measure in CI/RUM, and make regressions visible/blocking',
      'Only optimize once a year',
      'Ignore field data',
      'Ban images entirely',
    ],
    correctIndex: 0,
    explanation:
      'Budgets + measurement create a sustainable perf culture.',
  },
  {
    id: 'fsd-error-reporting',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['observability'],
    scenario:
      'Production SPA fails silently for some users. What client observability baseline?',
    choices: [
      'Error reporting, RUM web vitals, correlation IDs, and release health dashboards',
      'Only `console.log` in production',
      'No telemetry for privacy reasons without any product analytics alternatives',
      'Email stack traces to all users',
    ],
    correctIndex: 0,
    explanation:
      'You can’t fix what you can’t see — instrument carefully and privately.',
  },
  {
    id: 'fsd-i18n',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['i18n'],
    scenario:
      'Global product: i18n architecture discussion points?',
    choices: [
      'Message catalogs, locale routing, RTL layout, ICU plurals/dates, and translation workflow',
      'Hardcode English strings',
      'Translate via CSS only',
      'Ignore RTL markets',
    ],
    correctIndex: 0,
    explanation:
      'i18n touches formatting, layout, routing, and process—not just string replacement.',
  },
  {
    id: 'fsd-a11y-architecture',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['accessibility', 'architecture'],
    scenario:
      'How does accessibility show up in frontend system design (not just components)?',
    choices: [
      'Focus management on route changes, design-system a11y contracts, and testing gates in CI',
      'A11y is only a QA checkbox after launch',
      'Skip a11y for SPAs',
      'Aria on `<html>` only',
    ],
    correctIndex: 0,
    explanation:
      'Accessibility is an architectural concern across navigation, UI kits, and quality gates.',
  },
  {
    id: 'fsd-image-platform',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['media', 'performance'],
    scenario:
      'Marketplace with millions of images: client/platform design?',
    choices: [
      'Responsive images, CDN transforms, prioritization for LCP, lazy-load offscreen, CLS-safe dimensions',
      'Serve original 10MB PNGs only',
      'Base64 all images into JS bundles',
      'Disable caching for images',
    ],
    correctIndex: 0,
    explanation:
      'Image systems combine CDN tooling with careful client loading behavior.',
  },
  {
    id: 'fsd-search-typeahead',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['search', 'ux'],
    scenario:
      'Design typeahead search at scale. Key client behaviors?',
    choices: [
      'Debounce, cancel in-flight requests, highlight matches, keyboard a11y, and empty/error states',
      'Query on every mouse move without cancellation',
      'Block the main thread parsing 100MB JSON per keystroke',
      'No accessibility for search',
    ],
    correctIndex: 0,
    explanation:
      'Typeahead is a classic exercise in async correctness and UX polish.',
  },
  {
    id: 'fsd-form-wizard',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['forms', 'state'],
    scenario:
      'Multi-step checkout wizard design concerns?',
    choices: [
      'Per-step validation, draft persistence, back/forward URL state, and payment failure recovery',
      'One giant page with no validation',
      'Store card PAN in localStorage forever',
      'Disable the back button permanently',
    ],
    correctIndex: 0,
    explanation:
      'Wizards are state machines with durability and error recovery needs.',
  },
  {
    id: 'fsd-upload',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['uploads', 'reliability'],
    scenario:
      'Large video uploads on flaky mobile networks. Client design?',
    choices: [
      'Chunked/resumable uploads, progress, pause/retry, and integrity checks',
      'Single PUT with no retry',
      'Email the file instead',
      'Upload only on Wi‑Fi by crashing otherwise',
    ],
    correctIndex: 0,
    explanation:
      'Resumable chunked uploads are the standard reliability pattern.',
  },
  {
    id: 'fsd-notifications',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['notifications', 'realtime'],
    scenario:
      'In-app notification center design?',
    choices: [
      'Unread counts, pagination, mark-read semantics, push vs poll, and accessibility live updates',
      'Alert() for every event',
      'Only email, never in-app',
      'Store notifications solely in CSS',
    ],
    correctIndex: 0,
    explanation:
      'Notifications need reliable delivery semantics and careful UX noise control.',
  },
  {
    id: 'fsd-editor',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['editors', 'collaboration'],
    scenario:
      'Design a collaborative document editor client (high level). Topics to cover?',
    choices: [
      'Document model, OT/CRDT choice, presence, offline, selection/cursors, and conflict UX',
      'Only font pickers',
      'Only WebSQL',
      'Avoid mentioning consistency',
    ],
    correctIndex: 0,
    explanation:
      'Editors force hard questions about data models and collaborative consistency.',
  },
  {
    id: 'fsd-dashboard',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['dashboards', 'data'],
    scenario:
      'Ops dashboard with many widgets and partial failures. Architecture approach?',
    choices: [
      'Independent widget data loading, skeletons, isolate failures, and shared filter context carefully',
      'One giant request that fails the whole page if any metric fails',
      'No loading states',
      'Render blocking sync XHR per widget',
    ],
    correctIndex: 0,
    explanation:
      'Composable widgets with isolated failure domains improve resilience.',
  },
  {
    id: 'fsd-map',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['maps', 'performance'],
    scenario:
      'Map with tens of thousands of points. Client strategy?',
    choices: [
      'Clustering/viewport querying, canvas/WebGL as needed, and debounce heavy interactions',
      'One DOM node per point always',
      'Reload the page on pan',
      'Ignore mobile GPUs',
    ],
    correctIndex: 0,
    explanation:
      'Geospatial UIs need aggregation and efficient rendering pipelines.',
  },
  {
    id: 'fsd-chat',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['chat', 'realtime'],
    scenario:
      'Chat app client: message list virtualization matters because?',
    choices: [
      'Long histories are huge; windowing keeps DOM/memory bounded while supporting jump-to-message',
      'Virtualization is only for images',
      'Chat lists are always short',
      'Virtualization removes the need for pagination APIs',
    ],
    correctIndex: 0,
    explanation:
      'Chat UIs combine realtime append with efficient rendering of long histories.',
  },
  {
    id: 'fsd-state-ownership',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['state'],
    scenario:
      'How do you decide local UI state vs global/shared store?',
    choices: [
      'Keep state as local as possible; elevate when shared across routes/features or needs durable sync',
      'Put every hover state in a global store',
      'Never use component state',
      'Global store only for CSS classes',
    ],
    correctIndex: 0,
    explanation:
      'State ownership follows sharing and lifetime needs.',
  },
  {
    id: 'fsd-normalization',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['state', 'data'],
    scenario:
      'Nested API entities duplicate across screens. Client data modeling approach?',
    choices: [
      'Normalize entities by id in a cache and reference relationships',
      'Deep-clone trees into every component prop forever',
      'Store only HTML strings',
      'Avoid ids in APIs',
    ],
    correctIndex: 0,
    explanation:
      'Normalization reduces duplication and simplifies updates.',
  },
  {
    id: 'fsd-idempotency',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['reliability', 'api'],
    scenario:
      'Pay button retries after a timeout — user might be charged twice. Frontend/backend contract?',
    choices: [
      'Idempotency keys on mutating requests so retries are safe',
      'Retry without keys forever',
      'Disable all retries always',
      'Handle idempotency only in CSS',
    ],
    correctIndex: 0,
    explanation:
      'Safe retries require server idempotency and client key continuity.',
  },
  {
    id: 'fsd-rate-limit-ux',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['ux', 'api'],
    scenario:
      'API returns 429. Good client behavior?',
    choices: [
      'Backoff/retry respectfully, surface a clear message, and avoid thundering herds',
      'Spin in a tight retry loop',
      'Ignore 429',
      'Crash the whole SPA',
    ],
    correctIndex: 0,
    explanation:
      'Clients should be good citizens under rate limits.',
  },
  {
    id: 'fsd-multi-tab',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['sync', 'browser'],
    scenario:
      'Logout in one tab should affect others. Mechanism options?',
    choices: [
      'BroadcastChannel/storage events (or shared worker patterns) to sync auth state across tabs',
      'Tabs cannot communicate same-origin',
      'Only service workers can ever sync tabs and only offline',
      'Reload the OS',
    ],
    correctIndex: 0,
    explanation:
      'Cross-tab sync prevents confusing auth/UX splits.',
  },
  {
    id: 'fsd-seo-spa',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['seo', 'ssr'],
    scenario:
      'Public SPA product pages need link previews and SEO. Design lever?',
    choices: [
      'SSR/SSG or prerender critical HTML + meta tags for crawlers/social bots',
      'Client-only render with blank HTML always ranks best',
      'SEO is impossible for SPAs',
      'Put all content in canvas',
    ],
    correctIndex: 0,
    explanation:
      'Crawlers/social previews need real HTML/meta for many scenarios.',
  },
  {
    id: 'fsd-cdn-static',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['delivery', 'caching'],
    scenario:
      'Static assets deploy strategy for global users?',
    choices: [
      'Fingerprinted assets on CDN with long cache TTL; HTML short-cached or negotiated',
      'No CDN, single origin, no hashing',
      'Cache HTML forever with no versioning',
      'Disable gzip/brotli',
    ],
    correctIndex: 0,
    explanation:
      'Hashed assets + CDN is the standard static delivery model.',
  },
  {
    id: 'fsd-env-config',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['config', 'security'],
    scenario:
      'Frontend needs environment-specific API bases. Safe approach?',
    choices: [
      'Build-time/runtime public config for non-secrets; never embed private keys in the client bundle',
      'Put database passwords in the JS bundle',
      'Hardcode prod URLs only in comments',
      'Fetch `/etc/passwd` from the client',
    ],
    correctIndex: 0,
    explanation:
      'Clients only receive public configuration; secrets stay server-side.',
  },
  {
    id: 'fsd-testing-strategy',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['testing', 'architecture'],
    scenario:
      'Test strategy for a large frontend system?',
    choices: [
      'Unit for logic, component tests for UI contracts, e2e for critical journeys, visual/a11y checks where valuable',
      'Only manual testing on Fridays',
      'Only e2e for every CSS tweak',
      'No tests if TypeScript is enabled',
    ],
    correctIndex: 0,
    explanation:
      'Layered testing balances confidence and cost.',
  },
  {
    id: 'fsd-ci-cd',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['delivery'],
    scenario:
      'Frontend delivery pipeline essentials?',
    choices: [
      'Lint/typecheck/test, build, preview deploys, progressive rollout, and quick rollback',
      'FTP from a laptop with no CI',
      'Skip building for production',
      'Deploy by emailing zip files to users',
    ],
    correctIndex: 0,
    explanation:
      'Modern FE delivery emphasizes automation, previews, and safe rollout.',
  },
  {
    id: 'fsd-module-boundaries',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['architecture'],
    scenario:
      'How do you prevent a frontend monolith from rotting?',
    choices: [
      'Clear module/feature boundaries, public APIs for libs, and dependency rules enforced in CI',
      'Allow any file to import any other file always',
      'One 20k-line component',
      'Avoid folders',
    ],
    correctIndex: 0,
    explanation:
      'Boundaries and enforced dependency direction keep large apps maintainable.',
  },
  {
    id: 'fsd-accessibility-nav',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['accessibility', 'spa'],
    scenario:
      'SPA route transitions must be designed for screen reader users. Include what?',
    choices: [
      'Document title updates and focus moved to main content/heading after navigation',
      'No title changes ever',
      'Focus left on the footer always',
      'Disable keyboard',
    ],
    correctIndex: 0,
    explanation:
      'Client routing needs explicit a11y navigation announcements via title/focus.',
  },
  {
    id: 'fsd-degraded-mode',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['resilience', 'ux'],
    scenario:
      'A third-party recommendations widget is down. System design expectation?',
    choices: [
      'Degrade gracefully — page core journey works without that widget',
      'White-screen the entire app',
      'Busy-wait until the vendor recovers',
      'Store user passwords in the widget',
    ],
    correctIndex: 0,
    explanation:
      'Isolate non-critical dependencies so failures are contained.',
  },
  {
    id: 'fsd-ab-testing',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['experimentation'],
    scenario:
      'A/B testing architecture on the client should consider?',
    choices: [
      'Assignment timing (flicker), exposure logging, and cleanup of outdated variants',
      'Ship both variants to everyone without assignment',
      'Experiments without metrics',
      'Permanent if/else flags never removed',
    ],
    correctIndex: 0,
    explanation:
      'Experimentation needs clean assignment, measurement, and removal.',
  },
  {
    id: 'fsd-localization-format',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['i18n'],
    scenario:
      'Currency/date formatting across locales belongs where in the design?',
    choices: [
      'Use locale-aware formatters (Intl) and keep locale in app context/routing',
      'Hardcode `MM/DD/YYYY` globally',
      'Format only on the server as strings that ignore user locale forever',
      'Avoid numbers in UIs',
    ],
    correctIndex: 0,
    explanation:
      'Locale is a first-class piece of frontend application state.',
  },
  {
    id: 'fsd-security-xss',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['security'],
    scenario:
      'Rich text rendering from users: safe design?',
    choices: [
      'Sanitize/policy-based rendering, CSP, and avoid `dangerouslySetInnerHTML` without guarantees',
      'Insert raw HTML from users freely',
      'Disable CSP to make rich text easier',
      'XSS is solved by HTTPS alone',
    ],
    correctIndex: 0,
    explanation:
      'Untrusted HTML is a primary XSS vector — sanitize and constrain.',
  },
  {
    id: 'fsd-performance-mobile',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['performance', 'mobile'],
    scenario:
      'Design for mid-tier Android + flaky networks. What changes in your plan?',
    choices: [
      'Stricter code splitting, adaptive media, fewer long tasks, and resilient retries/offline cues',
      'Assume desktop Chrome only',
      'Ship larger bundles because mobile CPUs are faster',
      'Ignore INP',
    ],
    correctIndex: 0,
    explanation:
      'Real-world constraints force leaner JS and adaptive loading.',
  },
  {
    id: 'fsd-capacity-client',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['scale'],
    scenario:
      '“Scale” in frontend system design often means what (beyond servers)?',
    choices: [
      'Team scale, bundle/perf scale, data volume in UI, and multi-brand/multi-locale complexity',
      'Only Postgres shards',
      'Only Kubernetes pods',
      'Only increasing npm dependencies',
    ],
    correctIndex: 0,
    explanation:
      'Frontend scale includes product/org complexity and client performance under data growth.',
  },
  {
    id: 'fsd-tradeoff-talk',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['process'],
    scenario:
      'Interviewers reward what in frontend system design answers?',
    choices: [
      'Explicit tradeoffs, failure modes, and iterative MVP → scale thinking',
      'Memorizing one “correct” vendor stack with no alternatives',
      'Ignoring requirements',
      'Only drawing logos',
    ],
    correctIndex: 0,
    explanation:
      'Strong answers show judgment under constraints, not dogma.',
  },
  {
    id: 'fsd-edge-rendering',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['rendering', 'edge'],
    scenario:
      'When might edge rendering/SSR help a frontend architecture?',
    choices: [
      'Lower TTFB near users for personalized/public pages while carefully managing caching and data access at the edge',
      'Edge rendering removes the need for authentication forever',
      'Edge means no JavaScript',
      'Edge SSR always replaces CDNs for static assets',
    ],
    correctIndex: 0,
    explanation:
      'Edge can improve latency, but data/cache/auth constraints still apply.',
  },
  {
    id: 'fsd-web-workers',
    track: 'frontend-system-design',
    difficulty: 'mid',
    topics: ['performance', 'architecture'],
    scenario:
      'Heavy client-side parsing blocks UI. Architectural offload?',
    choices: [
      'Move CPU-heavy work to Web Workers and keep the main thread responsive',
      'Do more work in `ngOnInit` synchronously',
      'Use `alert` to pause work',
      'Disable the UI thread permanently',
    ],
    correctIndex: 0,
    explanation:
      'Workers are part of frontend system design for CPU-bound tasks.',
  },
  {
    id: 'fsd-plugin-sandbox',
    track: 'frontend-system-design',
    difficulty: 'junior',
    topics: ['extensibility', 'security'],
    scenario:
      'Third-party plugins render UI inside your product. Design priority?',
    choices: [
      'Sandboxing/isolation, performance budgets, and permissioned APIs',
      'Give plugins full `eval` on your origin',
      'Share auth cookies without review',
      'Allow plugins to block the main thread unbounded',
    ],
    correctIndex: 0,
    explanation:
      'Extensibility without isolation is a security and reliability hazard.',
  },
  {
    id: 'fsd-migration',
    track: 'frontend-system-design',
    difficulty: 'senior',
    topics: ['architecture', 'migration'],
    scenario:
      'Migrating a legacy jQuery app to a modern SPA framework — sensible strategy?',
    choices: [
      'Strangler pattern: incrementally route/embed new islands without a big-bang rewrite',
      'Rewrite everything in secret for 18 months with no shipping',
      'Delete the old app overnight without parity',
      'Forbid incremental migration',
    ],
    correctIndex: 0,
    explanation:
      'Incremental migration manages risk while delivering value continuously.',
  },
];
