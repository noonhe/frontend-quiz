import type { Question } from '../../lib/types';

/** CSR / SSR / SSG / hydration and related rendering strategy scenarios. */
export const renderingQuestions: Question[] = [
  {
    id: 'rend-csr-def',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['csr'],
    scenario:
      'What is Client-Side Rendering (CSR) in a typical SPA?',
    choices: [
      'Server sends a thin HTML shell; the browser downloads JS and builds the UI in the client',
      'Server always returns fully interactive HTML with zero JavaScript',
      'HTML is generated only at CI time and never updates',
      'Rendering happens only inside WebWorkers with no DOM',
    ],
    correctIndex: 0,
    explanation:
      'CSR shifts UI construction to the browser after JS loads and executes.',
  },
  {
    id: 'rend-ssr-def',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['ssr'],
    scenario:
      'What is Server-Side Rendering (SSR) for a web app?',
    choices: [
      'HTML for a request is generated on the server at request time, then sent to the browser',
      'Only CSS is computed on the server',
      'The CDN stores JPEG screenshots of pages',
      'Browsers render HTML on the origin server’s GPU',
    ],
    correctIndex: 0,
    explanation:
      'SSR produces HTML per request (or per render pass) on the server before hydration/enhancement.',
  },
  {
    id: 'rend-ssg-def',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['ssg'],
    scenario:
      'Static Site Generation (SSG) means…',
    choices: [
      'HTML is pre-rendered at build time and served as static files',
      'HTML is rendered only after every click on the client',
      'The database renders React components',
      'Service Workers invent HTML without a build',
    ],
    correctIndex: 0,
    explanation:
      'SSG shifts rendering to build/CI; great for mostly static content.',
  },
  {
    id: 'rend-csr-pros',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['csr', 'tradeoffs'],
    scenario:
      'When is CSR often a good fit?',
    choices: [
      'Highly interactive authenticated apps where SEO of every view is secondary and a shell + API is acceptable',
      'Marketing pages that must rank without any JS',
      'When TTFB must include full content HTML always',
      'When you cannot ship any JavaScript ever',
    ],
    correctIndex: 0,
    explanation:
      'CSR shines for app-like UIs; weaker for content SEO and first-content without JS.',
  },
  {
    id: 'rend-ssr-seo',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['ssr', 'seo'],
    scenario:
      'Why do content sites often choose SSR or SSG over pure CSR?',
    choices: [
      'Crawlers and users receive meaningful HTML sooner without waiting for a large JS boot',
      'SSR disables all client interactivity forever',
      'CSR cannot use HTTPS',
      'SSG forbids caching',
    ],
    correctIndex: 0,
    explanation:
      'Precomputed or server HTML improves discoverability and first paint of content.',
  },
  {
    id: 'rend-ttfb-ssr',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['ssr', 'performance'],
    scenario:
      'A downside risk of naive SSR?',
    choices: [
      'Higher TTFB if the server does heavy work before sending HTML',
      'Browsers cannot parse HTML from SSR',
      'SSR always worsens SEO',
      'SSR makes hydration unnecessary and free',
    ],
    correctIndex: 0,
    explanation:
      'SSR can help LCP/content visibility but may hurt TTFB if rendering is slow.',
  },
  {
    id: 'rend-hydration',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['hydration'],
    scenario:
      'What is hydration?',
    choices: [
      'Client JS attaches event handlers and app state to server/prerendered HTML so it becomes interactive',
      'Downloading fonts only',
      'Converting CSS to inline styles at CDN edge',
      'Gzip compression of HTML',
    ],
    correctIndex: 0,
    explanation:
      'Hydration connects the static HTML snapshot to the client framework runtime.',
  },
  {
    id: 'rend-hydration-mismatch',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['hydration', 'bugs'],
    scenario:
      'Server HTML says “Good morning” but the client first render says “Good evening” (timezone). Risk?',
    choices: [
      'Hydration mismatch — framework may warn/replace DOM; UI can flicker or break',
      'Automatic SEO boost',
      'CORS failure',
      'HTTP/2 multiplexing error',
    ],
    correctIndex: 0,
    explanation:
      'SSR and client first paint must agree; nondeterministic values need care (suppressHydrationWarning patterns, defer to client, etc.).',
  },
  {
    id: 'rend-ssg-vs-ssr',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['ssg', 'ssr'],
    scenario:
      'Product pages change rarely; blog posts are editorial. Prefer SSG when…',
    choices: [
      'Content can be produced at build time and invalidation/rebuild is acceptable',
      'Every response must include per-request personalized HTML with zero cache',
      'You need post-login dashboards only',
      'You cannot run a build pipeline',
    ],
    correctIndex: 0,
    explanation:
      'SSG fits stable content; SSR fits request-time data/personalization needs.',
  },
  {
    id: 'rend-isr',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['isr', 'ssg'],
    scenario:
      'Incremental Static Regeneration / on-demand revalidation is about…',
    choices: [
      'Serving static pages while refreshing them in the background after a TTL or event — without a full site rebuild',
      'Recompiling the browser each night',
      'Only CSR with localStorage',
      'Disabling CDN caches forever',
    ],
    correctIndex: 0,
    explanation:
      'ISR-style strategies blend static speed with periodic freshness.',
  },
  {
    id: 'rend-streaming-ssr',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['streaming', 'ssr'],
    scenario:
      'Streaming SSR helps by…',
    choices: [
      'Flushing HTML early (shell/chunks) so the browser can start parsing before the whole tree finishes',
      'Sending only WebSocket frames instead of HTML',
      'Removing the need for HTTP',
      'Blocking the response until every API returns',
    ],
    correctIndex: 0,
    explanation:
      'Streams improve time-to-first-byte of useful markup versus waiting for a full render.',
  },
  {
    id: 'rend-islands',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['islands', 'partial-hydration'],
    scenario:
      'Islands architecture / partial hydration means…',
    choices: [
      'Most of the page is static HTML; small interactive “islands” hydrate independently',
      'Every node hydrates twice',
      'Only Web Components are allowed',
      'SSR is forbidden',
    ],
    correctIndex: 0,
    explanation:
      'Islands reduce JS cost by hydrating only interactive regions.',
  },
  {
    id: 'rend-resumability',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['resumability'],
    scenario:
      'Resumability (e.g. Qwik-style) aims to…',
    choices: [
      'Avoid eager hydration by serializing app state/listeners so the client can resume with less upfront JS work',
      'Re-download the entire framework on every click',
      'Replace HTML with canvas only',
      'Ban static hosting',
    ],
    correctIndex: 0,
    explanation:
      'Resumability targets interactivity without classic full-tree hydration cost.',
  },
  {
    id: 'rend-prerender',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['prerender', 'ssg'],
    scenario:
      'Prerendering a SPA route at build time is closest to…',
    choices: [
      'SSG for selected routes — HTML snapshot exists before the first visit',
      'Only CSR with no HTML',
      'WebRTC screen share',
      'HTTP CONNECT tunnels',
    ],
    correctIndex: 0,
    explanation:
      'Prerender produces static HTML for known routes up front.',
  },
  {
    id: 'rend-angular-universal',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['angular', 'ssr'],
    scenario:
      'Angular Universal / Angular SSR primarily provides…',
    choices: [
      'Server rendering of Angular apps for faster first content and better crawlers, then client bootstrap/hydration',
      'A replacement for RxJS',
      'Only CSS inlining',
      'Offline Service Workers exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Angular’s SSR story is server render + client rehydration/bootstrap.',
  },
  {
    id: 'rend-transfer-state',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['ssr', 'data'],
    scenario:
      'Why do SSR apps use transfer state / dehydrated data?',
    choices: [
      'Avoid refetching the same server data immediately on the client after HTML arrives',
      'Encrypt cookies with AES in CSS',
      'Disable hydration',
      'Force a second full SSR in the browser',
    ],
    correctIndex: 0,
    explanation:
      'Serialized server state prevents duplicate waterfalls right after load.',
  },
  {
    id: 'rend-personalization',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['ssr', 'caching'],
    scenario:
      'Highly personalized homepage per user — caching static HTML at the CDN is hard because…',
    choices: [
      'Shared caches may serve the wrong user’s HTML; personalize after shell or vary carefully',
      'HTML cannot include names',
      'CDNs cannot store bytes',
      'SSR forbids cookies',
    ],
    correctIndex: 0,
    explanation:
      'Personalization and shared caching conflict; common pattern is static shell + client/edge personalization.',
  },
  {
    id: 'rend-edge-render',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['edge', 'ssr'],
    scenario:
      'Edge rendering means…',
    choices: [
      'Running render logic on CDN/edge nodes closer to users for lower latency',
      'Rendering only inside the user’s GPU drivers',
      'Emailing HTML to users',
      'Building pages exclusively in Jenkins without HTTP',
    ],
    correctIndex: 0,
    explanation:
      'Edge SSR/SSG blends geographic proximity with dynamic capability constraints.',
  },
  {
    id: 'rend-mixed-strategy',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['strategy'],
    scenario:
      'Marketing site + authenticated app in one product. Sensible split?',
    choices: [
      'SSG/SSR for public content; CSR (or hydrated app) for logged-in interactive areas',
      'CSR-only for all SEO landing pages',
      'SSR every keystroke in the editor',
      'Disable JavaScript site-wide',
    ],
    correctIndex: 0,
    explanation:
      'Match strategy to SEO/interactivity needs per surface — not one mode for everything.',
  },
  {
    id: 'rend-lcp-js',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['performance', 'csr'],
    scenario:
      'Pure CSR often hurts LCP when…',
    choices: [
      'Hero content depends on JS execution and data fetching before paint',
      'HTML already contains the hero text/image from SSR/SSG',
      'Images use priority hints correctly on static HTML',
      'Fonts are optional',
    ],
    correctIndex: 0,
    explanation:
      'If LCP element waits on JS+API, CSR delays it versus HTML-first strategies.',
  },
  {
    id: 'rend-progressive-enhancement',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['progressive-enhancement'],
    scenario:
      'Progressive enhancement mindset for rendering?',
    choices: [
      'Core content/actions work with HTML first; JS upgrades experience when available',
      'Ship blank pages until JS loads',
      'Require WebGL for text articles',
      'Block crawlers intentionally',
    ],
    correctIndex: 0,
    explanation:
      'HTML-first resilience pairs well with SSR/SSG and careful hydration.',
  },
  {
    id: 'rend-spa-seo-workarounds',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['csr', 'seo'],
    scenario:
      'CSR-only SPAs historically struggled with SEO because…',
    choices: [
      'Early crawlers saw empty shells; even modern crawlers prefer fast meaningful HTML',
      'Google cannot run any JavaScript ever today',
      'robots.txt forbids SPA frameworks',
      'JSON-LD is illegal in SPAs',
    ],
    correctIndex: 0,
    explanation:
      'Relying on client render for critical content is fragile for discovery and performance.',
  },
  {
    id: 'rend-on-demand-isr',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['isr'],
    scenario:
      'Editor publishes a CMS update. On-demand revalidation should…',
    choices: [
      'Invalidate/regenerate the affected static paths promptly',
      'Rebuild the entire monorepo for a typo',
      'Clear all user cookies',
      'Force every client into CSR mode permanently',
    ],
    correctIndex: 0,
    explanation:
      'Targeted invalidation keeps static hosting fresh without full rebuilds.',
  },
  {
    id: 'rend-partial-prerender',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['ppr', 'streaming'],
    scenario:
      'Partial Prerendering / static shell + dynamic holes aims to…',
    choices: [
      'Serve a fast static shell while streaming or filling personalized/dynamic regions later',
      'Remove all dynamic data forever',
      'Hydrate only the `<html>` tag',
      'Replace HTTP with FTP',
    ],
    correctIndex: 0,
    explanation:
      'Hybrid models combine static speed with dynamic slots.',
  },
  {
    id: 'rend-rsc-high-level',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['rsc', 'react'],
    scenario:
      'At a high level, React Server Components emphasize…',
    choices: [
      'Keeping some component work and data access on the server to reduce client JS for non-interactive UI',
      'Running all React only in Service Workers',
      'Banning client components entirely in every app',
      'Replacing HTML with PDF',
    ],
    correctIndex: 0,
    explanation:
      'RSCs shift non-interactive UI/data fetching server-side; client components stay for interactivity.',
  },
  {
    id: 'rend-client-bundle',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['performance', 'hydration'],
    scenario:
      'Why can SSR still feel slow after first paint?',
    choices: [
      'Large hydration JS and main-thread work delay Time to Interactive / INP',
      'HTML cannot display text',
      'SSR disables compression',
      'Browsers ignore CSS on SSR pages',
    ],
    correctIndex: 0,
    explanation:
      'SSR helps content visibility; interactivity still depends on JS cost.',
  },
  {
    id: 'rend-selectives-hydration',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['hydration', 'priority'],
    scenario:
      'Selective / prioritized hydration helps by…',
    choices: [
      'Hydrating higher-priority interactive parts first (e.g. user-driven) instead of blocking on the whole tree',
      'Hydrating offline only',
      'Skipping JavaScript forever',
      'Rendering only in iframes',
    ],
    correctIndex: 0,
    explanation:
      'Prioritizing hydration improves perceived interactivity under load.',
  },
  {
    id: 'rend-ssr-caching',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['ssr', 'caching'],
    scenario:
      'Full SSR HTML for a mostly public product page can still be cached if…',
    choices: [
      'Output is identical across users and cache keys/headers allow shared caching',
      'It contains per-user secrets in the HTML always',
      'Cache-Control is always no-store',
      'The method is POST',
    ],
    correctIndex: 0,
    explanation:
      'Cacheable SSR/SSG HTML needs uniform responses and correct cache metadata.',
  },
  {
    id: 'rend-bot-vs-user',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['ssr', 'seo'],
    scenario:
      'Dynamic rendering (bot-only SSR) is controversial because…',
    choices: [
      'Serving different content to bots vs users can look like cloaking and is fragile',
      'Bots never request HTML',
      'It is required by HTTP/3',
      'It improves INP automatically',
    ],
    correctIndex: 0,
    explanation:
      'Prefer consistent HTML strategies over user-agent forks when possible.',
  },
  {
    id: 'rend-meta-tags',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['seo', 'ssr'],
    scenario:
      'Open Graph / Twitter cards for link previews work best when…',
    choices: [
      'Meta tags exist in the initial HTML (SSR/SSG), not only after client JS',
      'Tags are injected 10s after hydrate',
      'Only JSON APIs include titles',
      'Meta lives exclusively in localStorage',
    ],
    correctIndex: 0,
    explanation:
      'Many crawlers/preview bots read raw HTML without executing your SPA.',
  },
  {
    id: 'rend-auth-ssr',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['ssr', 'auth'],
    scenario:
      'SSR of private dashboards requires care because…',
    choices: [
      'Auth cookies/headers must be handled on the server without leaking data across users/caches',
      'SSR cannot read cookies ever',
      'Private pages must be SSG into a public CDN folder',
      'Hydration disables auth',
    ],
    correctIndex: 0,
    explanation:
      'Authenticated SSR needs correct session forwarding and cache isolation.',
  },
  {
    id: 'rend-cdn-ssg',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['ssg', 'cdn'],
    scenario:
      'SSG + CDN is powerful because…',
    choices: [
      'Prebuilt HTML/assets are served from edge with minimal origin compute',
      'The origin must SSR every byte',
      'Browsers skip TLS',
      'You cannot use cache headers',
    ],
    correctIndex: 0,
    explanation:
      'Static output maximizes CDN hit rates and scalability.',
  },
  {
    id: 'rend-build-time-data',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['ssg'],
    scenario:
      'SSG that fetches CMS data at build time goes stale when…',
    choices: [
      'Content changes after the last build without revalidation/rebuild',
      'Users open DevTools',
      'HTTP/2 is enabled',
      'Images use width/height attributes',
    ],
    correctIndex: 0,
    explanation:
      'Build-time data needs a freshness strategy (rebuild, ISR, webhooks).',
  },
  {
    id: 'rend-client-only',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['csr', 'ssr'],
    scenario:
      'A chart library crashes under SSR (no `window`). Practical approach?',
    choices: [
      'Render that widget client-only (dynamic import / guards) while SSR the rest',
      'Polyfill `window` with `null` and hope',
      'Disable SSR for the entire company site forever',
      'Move the chart into `<meta>` tags',
    ],
    correctIndex: 0,
    explanation:
      'Hybrid apps isolate browser-only code paths from server render.',
  },
  {
    id: 'rend-mpa-vs-spa',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['mpa', 'spa'],
    scenario:
      'Traditional MPA multi-page apps vs SPA rendering?',
    choices: [
      'MPA navigations load new documents from the server; SPAs update the DOM client-side after the first load',
      'MPAs cannot use CSS',
      'SPAs cannot call APIs',
      'They are identical acronyms',
    ],
    correctIndex: 0,
    explanation:
      'Navigation and rendering ownership differ; modern stacks often hybridize.',
  },
  {
    id: 'rend-soft-nav',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['spa', 'ssr'],
    scenario:
      'After SSR first load, client-side routers often…',
    choices: [
      'Take over subsequent navigations via soft navigation without full document reloads',
      'Must hard-reload every route from the origin always',
      'Delete the DOM on each click',
      'Disable the History API',
    ],
    correctIndex: 0,
    explanation:
      'SSR lands the first view; CSR routing handles in-app transitions afterward.',
  },
  {
    id: 'rend-critical-css',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['ssr', 'css'],
    scenario:
      'SSR/SSG pages still care about critical CSS because…',
    choices: [
      'Large CSS blocking render delays first paint even when HTML exists',
      'HTML ignores CSS by spec',
      'Critical CSS only applies to WebSockets',
      'SSR inlines all images as CSS',
    ],
    correctIndex: 0,
    explanation:
      'Rendering strategy ≠ automatic CSS performance; still optimize critical path.',
  },
  {
    id: 'rend-streaming-suspense',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['streaming', 'suspense'],
    scenario:
      'Suspense boundaries with streaming SSR let you…',
    choices: [
      'Show fallback HTML for slow subtrees while sending ready parts immediately',
      'Block the TCP connection until idle forever',
      'Skip HTTP status codes',
      'Hydrate without JavaScript',
    ],
    correctIndex: 0,
    explanation:
      'Streaming + Suspense progressive HTML improves perceived load.',
  },
  {
    id: 'rend-workers-ssr',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['ssr', 'runtime'],
    scenario:
      'SSR in serverless/edge runtimes often constrains you to…',
    choices: [
      'Shorter CPU limits, limited Node APIs, and careful bundle sizes for the renderer',
      'Unlimited filesystem and native addons everywhere',
      'Only CSS rendering',
      'Mandatory WebGL on the server',
    ],
    correctIndex: 0,
    explanation:
      'Where you render (Node server vs edge) shapes what’s feasible.',
  },
  {
    id: 'rend-i18n-ssg',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['ssg', 'i18n'],
    scenario:
      'SSG for many locales typically…',
    choices: [
      'Prebuilds per-locale routes/pages (or defers some to SSR) trading build size/time',
      'Uses one HTML file that magically translates without variants',
      'Forbids `lang` attributes',
      'Requires CSR for all text',
    ],
    correctIndex: 0,
    explanation:
      'Locale fan-out multiplies static output or pushes some paths dynamic.',
  },
  {
    id: 'rend-a11y-first-html',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['a11y', 'ssr'],
    scenario:
      'SSR/SSG help accessibility when…',
    choices: [
      'Meaningful structure and content exist in HTML before JS, aiding AT and no-JS scenarios',
      'They remove all semantics',
      'They replace buttons with canvas',
      'They delay focus until full hydrate only',
    ],
    correctIndex: 0,
    explanation:
      'Semantic HTML upfront is friendlier than empty divs waiting on JS.',
  },
  {
    id: 'rend-cost-model',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['tradeoffs'],
    scenario:
      'Choosing SSR vs SSG vs CSR should weigh…',
    choices: [
      'SEO, TTFB/LCP/TBT, personalization, infra cost, and caching complexity',
      'Only the framework logo colors',
      'Only the number of npm dependents',
      'Only whether the CEO likes SPAs',
    ],
    correctIndex: 0,
    explanation:
      'Rendering is an engineering trade-off space, not a single best mode.',
  },
  {
    id: 'rend-double-data',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['ssr', 'data'],
    scenario:
      'SSR fetches products; client fetches them again on mount. Smell?',
    choices: [
      'Missing transfer/dehydration or shared cache — duplicate work and possible flicker',
      'Required by HTTP',
      'Improves ETag automatically',
      'Prevents hydration mismatches always',
    ],
    correctIndex: 0,
    explanation:
      'Pass server-loaded data to the client or align your data layer across environments.',
  },
  {
    id: 'rend-static-export',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['ssg'],
    scenario:
      '`output: export` / static export modes usually imply…',
    choices: [
      'No Node server at runtime — pure static files (limits SSR features)',
      'Full SSR on every request automatically',
      'WebSocket hosts included',
      'Database embedded in HTML comments',
    ],
    correctIndex: 0,
    explanation:
      'Static export trades dynamic server features for simple hosting.',
  },
  {
    id: 'rend-amp-contrast',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['strategy'],
    scenario:
      'Compared to AMP-era “special HTML,” modern SSR/SSG strategies usually…',
    choices: [
      'Use your normal components/framework with server/static pipelines instead of a separate restricted dialect',
      'Require abandoning your design system',
      'Forbid meta tags',
      'Only work offline',
    ],
    correctIndex: 0,
    explanation:
      'Today’s stacks prefer first-class SSR/SSG in the main framework.',
  },
  {
    id: 'rend-bfcache',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['performance', 'spa'],
    scenario:
      'Heavy SPAs can break bfcache restoration when…',
    choices: [
      'Unload handlers / certain side effects make pages ineligible — hurting back/forward UX',
      'HTML has a `<title>`',
      'SSR was used once',
      'Images have alt text',
    ],
    correctIndex: 0,
    explanation:
      'Rendering and lifecycle choices affect whether browsers can restore pages instantly.',
  },
  {
    id: 'rend-og-ssg',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['ssg', 'seo'],
    scenario:
      'Thousands of product URLs for SSG — concern?',
    choices: [
      'Build time/output size explosion; may need ISR, SSR, or partitioned generation',
      'CDNs cannot host many files',
      'HTML has a 10-file limit',
      'SSG forbids query params in any form',
    ],
    correctIndex: 0,
    explanation:
      'Large catalogs stress pure SSG; hybrid generation is common.',
  },
  {
    id: 'rend-hydrate-root',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['hydration'],
    scenario:
      'Hydrating the full document vs hydrating a subtree…',
    choices: [
      'Subtree/island hydration can reduce JS work versus attaching to the entire page tree',
      'Full-document hydration always uses less JS',
      'Subtree hydration is illegal in browsers',
      'Only CSR can hydrate subtrees',
    ],
    correctIndex: 0,
    explanation:
      'Smaller hydration roots cut main-thread cost.',
  },
  {
    id: 'rend-server-actions-concept',
    track: 'rendering',
    difficulty: 'senior',
    topics: ['mutations', 'ssr'],
    scenario:
      'Server Actions / RPC-from-component patterns exist to…',
    choices: [
      'Run mutations on the server with tighter data access while keeping UI declarative — distinct from classic public REST-only CSR',
      'Replace SQL with CSS',
      'Disable forms',
      'Force all writes through localStorage',
    ],
    correctIndex: 0,
    explanation:
      'Modern SSR-centric stacks often co-locate server mutations with components carefully.',
  },
  {
    id: 'rend-csr-deep-link',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['csr'],
    scenario:
      'CSR deep links must ensure…',
    choices: [
      'The server returns the app shell for unknown paths (fallback) so the client router can render the route',
      'Every deep link 404s at the CDN',
      'Hash routes are illegal',
      'History API cannot change URLs',
    ],
    correctIndex: 0,
    explanation:
      'Host configuration (SPA fallback) is part of the CSR deployment story.',
  },
  {
    id: 'rend-ttfb-vs-lcp',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['metrics'],
    scenario:
      'SSR can improve LCP yet still show poor TTFB when…',
    choices: [
      'The server waits a long time before the first byte, even if HTML then paints a good LCP element',
      'LCP and TTFB are the same metric',
      'Browsers ignore TTFB on HTTPS',
      'SSR zeroes all metrics',
    ],
    correctIndex: 0,
    explanation:
      'Understand each metric: SSR isn’t automatically “fast end-to-end.”',
  },
  {
    id: 'rend-framework-agnostic',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['strategy'],
    scenario:
      'CSR/SSR/SSG are…',
    choices: [
      'Deployment/rendering strategies applicable across React, Angular, Vue, Svelte, etc.',
      'Proprietary only to one framework forever',
      'Only relevant to mobile native apps',
      'Synonyms for TCP congestion control',
    ],
    correctIndex: 0,
    explanation:
      'Concepts transfer; frameworks differ in APIs and defaults.',
  },
  {
    id: 'rend-when-csr-enough',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['csr', 'strategy'],
    scenario:
      'Internal admin tool behind login, no SEO — simplest justified choice often?',
    choices: [
      'CSR SPA with a solid API — SSR complexity may not pay off',
      'Full ISR for every button state',
      'Edge SSR for each table sort',
      'SSG of per-user private grids into a public bucket',
    ],
    correctIndex: 0,
    explanation:
      'Don’t pay SSR/SSG complexity without SEO/perf requirements that need them.',
  },
  {
    id: 'rend-html-first-ads',
    track: 'rendering',
    difficulty: 'junior',
    topics: ['tradeoffs'],
    scenario:
      'Heavy third-party scripts on an SSR page can still…',
    choices: [
      'Destroy INP/TBT after hydration — rendering mode doesn’t remove third-party cost',
      'Be free for Core Web Vitals',
      'Only affect FTP',
      'Disable HTML parsing',
    ],
    correctIndex: 0,
    explanation:
      'Choose rendering wisely, but still budget third-party JS.',
  },
  {
    id: 'rend-summary-matrix',
    track: 'rendering',
    difficulty: 'mid',
    topics: ['strategy'],
    scenario:
      'Quick match: build-time HTML, request-time HTML, browser-built UI?',
    choices: [
      'SSG, SSR, CSR respectively',
      'CSR, SSG, SSR',
      'SSR, CSR, SSG',
      'ISR, CSR, FTP',
    ],
    correctIndex: 0,
    explanation:
      'SSG at build, SSR on request, CSR in the browser — hybrids combine them.',
  },
];
