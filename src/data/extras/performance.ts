import type { Question } from '../../lib/types';

/** Framework-agnostic web performance scenarios (≥50). */
export const performanceQuestions: Question[] = [
  {
    id: 'perf-lcp',
    track: 'performance',
    difficulty: 'senior',
    topics: ['web-vitals', 'lcp'],
    scenario:
      'A landing page’s Largest Contentful Paint is a hero image that loads late. Which change most directly targets LCP?',
    choices: [
      'Prioritize the hero (preload/`fetchpriority="high"`, proper size/format, CDN) so the largest content paints sooner',
      'Minify a footer CSS file that never blocks the hero',
      'Add more carousels above the fold',
      'Defer the hero until after idle callbacks only',
    ],
    correctIndex: 0,
    explanation:
      'LCP is about when the largest above-the-fold content appears — optimize that element’s discovery and download.',
  },
  {
    id: 'perf-cls',
    track: 'performance',
    difficulty: 'junior',
    topics: ['web-vitals', 'cls'],
    scenario:
      'Ads and late-loading webfonts shove content down after first paint. Which Core Web Vital is hurt?',
    choices: [
      'CLS (Cumulative Layout Shift) — reserve space (width/height/aspect-ratio) and control font swapping',
      'TTFB only',
      'INP exclusively',
      'Cache-Control freshness',
    ],
    correctIndex: 0,
    explanation:
      'CLS measures unexpected layout movement; sizing and font strategies stabilize the page.',
  },
  {
    id: 'perf-inp',
    track: 'performance',
    difficulty: 'junior',
    topics: ['web-vitals', 'inp'],
    scenario:
      'Clicking “Add to cart” feels laggy because a long JS task blocks the main thread before paint. Which metric captures interaction delay?',
    choices: [
      'INP (Interaction to Next Paint) — break up long tasks, defer non-critical work, optimize event handlers',
      'CLS',
      'Only LCP',
      'DNS TTL',
    ],
    correctIndex: 0,
    explanation:
      'INP reflects how quickly the page responds visually to user input.',
  },
  {
    id: 'perf-ttfb',
    track: 'performance',
    difficulty: 'mid',
    topics: ['web-vitals', 'ttfb', 'network'],
    scenario:
      'HTML takes 1.5s to start arriving from the origin on a fast network. First place to investigate?',
    choices: [
      'TTFB — server/edge latency, caching, SSR time, redirects, cold starts',
      'Only client-side React hydration',
      'Image codec choice alone',
      'CSS color scheme',
    ],
    correctIndex: 0,
    explanation:
      'Time to First Byte is dominated by server/network before the browser can parse HTML.',
  },
  {
    id: 'perf-fcp',
    track: 'performance',
    difficulty: 'mid',
    topics: ['web-vitals', 'fcp'],
    scenario:
      'Users see a blank white screen for too long before any text appears. Which early paint metric is that?',
    choices: [
      'FCP (First Contentful Paint) — reduce render-blocking resources and improve critical HTML/CSS delivery',
      'CLS',
      'FID only (deprecated successor context)',
      'Service worker install time exclusively',
    ],
    correctIndex: 0,
    explanation:
      'FCP marks when any content first paints; critical-path optimizations help.',
  },
  {
    id: 'perf-code-split',
    track: 'performance',
    difficulty: 'senior',
    topics: ['javascript', 'bundling'],
    scenario:
      'The initial JS bundle includes admin charts never used on the home route. Best fix?',
    choices: [
      'Route/component-level code splitting / dynamic `import()` so charts load on demand',
      'Inline charts into the critical CSS',
      'Duplicate the bundle per locale without splitting',
      'Disable tree-shaking to keep one big file',
    ],
    correctIndex: 0,
    explanation:
      'Ship less JS on the critical path; load heavy features when needed.',
  },
  {
    id: 'perf-tree-shaking',
    track: 'performance',
    difficulty: 'junior',
    topics: ['bundling', 'javascript'],
    scenario:
      'Importing one icon from a barrel file pulls the entire icon set into the bundle. Likely cause?',
    choices: [
      'Side-effectful / non-ESM barrels that defeat tree-shaking — import concrete modules or use a bundler-friendly entry',
      'HTTP/2 multiplexing always inlines icons',
      'Browsers ignore dead code elimination hints',
      'SVG cannot be tree-shaken ever',
    ],
    correctIndex: 0,
    explanation:
      'Tree-shaking needs static ESM structure without poisoning side effects.',
  },
  {
    id: 'perf-defer-async',
    track: 'performance',
    difficulty: 'senior',
    topics: ['loading', 'javascript'],
    scenario:
      'A classic multi-page app loads analytics with a blocking `<script src>` in `<head>`. Safer default?',
    choices: [
      '`defer` (ordered, after parse) or `async` (unordered) so HTML parsing isn’t blocked unnecessarily',
      'Put larger sync scripts earlier in `<head>`',
      'Use `document.write` for analytics',
      'Inline megabytes of analytics in critical CSS',
    ],
    correctIndex: 0,
    explanation:
      '`defer`/`async` keep scripts off the critical parsing path when appropriate.',
  },
  {
    id: 'perf-critical-css',
    track: 'performance',
    difficulty: 'senior',
    topics: ['css', 'loading'],
    scenario:
      'A huge CSS file blocks first paint though most rules are for rare pages. Strategy?',
    choices: [
      'Inline/critical-path CSS for above-the-fold; defer the rest; split CSS by route',
      'Load all CSS with `@import` chains in the critical file',
      'Put CSS after a 5s `setTimeout`',
      'Replace CSS with inline styles on every node without budgeting',
    ],
    correctIndex: 0,
    explanation:
      'Reduce render-blocking CSS on the critical path; load the remainder non-blocking.',
  },
  {
    id: 'perf-font-display',
    track: 'performance',
    difficulty: 'senior',
    topics: ['fonts', 'cls'],
    scenario:
      'Custom fonts swap late and cause text to jump. Which CSS helps control FOIT/FOUT tradeoffs?',
    choices: [
      '`font-display: swap` (or optional/fallback strategies) plus metric-adjusted fallbacks / size-adjust',
      '`font-display: auto` always eliminates CLS',
      'Load fonts only via JS `eval`',
      'Avoid `preconnect` to font CDNs always',
    ],
    correctIndex: 0,
    explanation:
      '`font-display` and fallback metrics reduce invisible text and layout shift.',
  },
  {
    id: 'perf-preconnect',
    track: 'performance',
    difficulty: 'senior',
    topics: ['resource-hints', 'network'],
    scenario:
      'Hero images and APIs come from `cdn.example.com`. You want to warm connections early. Hint?',
    choices: [
      '`<link rel="preconnect" href="https://cdn.example.com" crossorigin>` (and DNS-prefetch when lighter)',
      '`rel="stylesheet"` to the CDN root',
      '`rel="prefetch"` for TCP only',
      'Meta refresh to the CDN',
    ],
    correctIndex: 0,
    explanation:
      'Preconnect performs early DNS/TCP/TLS to critical origins.',
  },
  {
    id: 'perf-preload-vs-prefetch',
    track: 'performance',
    difficulty: 'mid',
    topics: ['resource-hints'],
    scenario:
      'You know the LCP image URL at HTML time. Which hint has higher priority for the current navigation?',
    choices: [
      '`rel="preload"` (as="image") for current-page critical resources; `prefetch` is for likely next navigation',
      '`prefetch` outranks preload for LCP',
      'They are identical',
      'Only `prerender` can load images',
    ],
    correctIndex: 0,
    explanation:
      'Preload is for the current page critical path; prefetch is speculative/next-page.',
  },
  {
    id: 'perf-images-responsive',
    track: 'performance',
    difficulty: 'senior',
    topics: ['images'],
    scenario:
      'Mobile users download a 4000px desktop hero. Fix?',
    choices: [
      '`srcset`/`sizes` (or `<picture>`) so the browser picks an appropriate resolution',
      'CSS `max-width: 100%` alone prevents downloading large files',
      'Always serve 4K and rely on browser cache',
      'Put the image in localStorage',
    ],
    correctIndex: 0,
    explanation:
      'Responsive images select bytes appropriate to the viewport/DPR.',
  },
  {
    id: 'perf-modern-formats',
    track: 'performance',
    difficulty: 'mid',
    topics: ['images'],
    scenario:
      'Photographic heroes are heavy as JPEG. What usually shrinks bytes with quality parity?',
    choices: [
      'Modern formats (WebP/AVIF) via `<picture>` with JPEG fallback',
      'BMP for the web',
      'Base64 inline for all photos',
      'SVG filters on JPEG without re-encoding',
    ],
    correctIndex: 0,
    explanation:
      'AVIF/WebP often beat JPEG size at similar visual quality.',
  },
  {
    id: 'perf-lazy-images',
    track: 'performance',
    difficulty: 'junior',
    topics: ['images', 'loading'],
    scenario:
      'Below-the-fold product thumbnails compete with the LCP image. Approach?',
    choices: [
      '`loading="lazy"` (and avoid lazy on the LCP image)',
      'Lazy-load the LCP image too for consistency',
      'Fetch all images in `<head>` with preload',
      'Disable HTTP caching for images',
    ],
    correctIndex: 0,
    explanation:
      'Lazy-load offscreen images; never lazy the primary LCP candidate.',
  },
  {
    id: 'perf-layout-thrash',
    track: 'performance',
    difficulty: 'mid',
    topics: ['rendering', 'javascript'],
    scenario:
      'A loop reads `offsetHeight` then writes `style.height` repeatedly, causing jank. What’s wrong?',
    choices: [
      'Layout thrashing — interleaving reads/writes forces repeated reflow; batch reads then writes',
      'Browsers ignore offset reads',
      'Writing styles never triggers layout',
      'Only WebGL can thrash layout',
    ],
    correctIndex: 0,
    explanation:
      'Forced synchronous layout from read/write interleaving is expensive.',
  },
  {
    id: 'perf-composite',
    track: 'performance',
    difficulty: 'mid',
    topics: ['rendering', 'css'],
    scenario:
      'Animating `left`/`top`/`width` causes sticky jank vs transforming. Why prefer `transform`/`opacity`?',
    choices: [
      'They can often run on the compositor without layout/paint of the whole subtree',
      'They always trigger full layout more than `left`',
      'CSS cannot animate transform',
      'Opacity changes recalculate all document tables',
    ],
    correctIndex: 0,
    explanation:
      'Compositor-friendly properties reduce main-thread layout/paint work.',
  },
  {
    id: 'perf-will-change',
    track: 'performance',
    difficulty: 'junior',
    topics: ['rendering', 'css'],
    scenario:
      'A teammate sets `will-change: transform` on hundreds of static cards “for speed.” Risk?',
    choices: [
      'Excessive memory/layer promotion — use `will-change` sparingly and briefly',
      '`will-change` always reduces memory',
      'It disables GPU usage',
      'It is required on all nodes for 60fps',
    ],
    correctIndex: 0,
    explanation:
      '`will-change` is a hint that can cost memory if overused.',
  },
  {
    id: 'perf-long-tasks',
    track: 'performance',
    difficulty: 'senior',
    topics: ['javascript', 'main-thread'],
    scenario:
      'A 400ms synchronous JSON parse blocks clicks. Techniques?',
    choices: [
      'Break work into chunks (`scheduler`/`requestIdleCallback`/async chunks) or move to a Worker',
      'Wrap in `alert` to prioritize',
      'Run it inside `localStorage` setters',
      'Increase bundle size so parse is warmer',
    ],
    correctIndex: 0,
    explanation:
      'Long tasks hurt INP; yield to the browser or offload.',
  },
  {
    id: 'perf-web-worker',
    track: 'performance',
    difficulty: 'mid',
    topics: ['javascript', 'workers'],
    scenario:
      'Client-side CSV parsing freezes scrolling. Where should CPU-heavy pure work go?',
    choices: [
      'A Web Worker — keep the main thread free for input/rendering',
      'More `setInterval(0)` busy loops',
      'CSS animations of the parser',
      'Synchronous XHR on the main thread',
    ],
    correctIndex: 0,
    explanation:
      'Workers parallelize CPU work off the UI thread.',
  },
  {
    id: 'perf-virtualize',
    track: 'performance',
    difficulty: 'junior',
    topics: ['rendering', 'lists'],
    scenario:
      'Rendering 10,000 DOM rows at once makes scroll unusable. Common UI strategy?',
    choices: [
      'Windowing/virtualization — mount only visible rows (plus overscan)',
      'Increase CSS shadows on each row',
      'SSR every row without pagination forever',
      'Disable GPU raster',
    ],
    correctIndex: 0,
    explanation:
      'Virtual lists keep DOM size proportional to the viewport.',
  },
  {
    id: 'perf-debounce-input',
    track: 'performance',
    difficulty: 'mid',
    topics: ['javascript', 'events'],
    scenario:
      'Each keypress triggers a heavy filter over a large in-memory list. UX-friendly optimization?',
    choices: [
      'Debounce/throttle the handler; consider Web Workers for huge datasets',
      'Filter synchronously on every `keydown` without yielding',
      'Reload the page per key',
      'Store the list in cookies and reparse',
    ],
    correctIndex: 0,
    explanation:
      'Rate-limit expensive reactions to high-frequency input.',
  },
  {
    id: 'perf-http-cache',
    track: 'performance',
    difficulty: 'mid',
    topics: ['caching', 'network'],
    scenario:
      'Hashed static assets still revalidate every navigation with 200s. What headers help long-lived caching?',
    choices: [
      '`Cache-Control: public, max-age=..., immutable` for fingerprint-named assets',
      'Disable caching so browsers always stay fresh',
      '`no-store` on all JS',
      'ETag only without any freshness still maximizes CDN offload always',
    ],
    correctIndex: 0,
    explanation:
      'Content-hashed files can be cached aggressively; HTML stays short-cached.',
  },
  {
    id: 'perf-cdn',
    track: 'performance',
    difficulty: 'senior',
    topics: ['network', 'cdn'],
    scenario:
      'Global users wait on a single-region origin for static JS/CSS. Improvement?',
    choices: [
      'Serve static assets via a CDN/edge cache close to users',
      'Force all users through a VPN to the origin',
      'Disable compression on the CDN',
      'Ship assets only over FTP',
    ],
    correctIndex: 0,
    explanation:
      'CDNs cut latency and offload origin for cacheable assets.',
  },
  {
    id: 'perf-compression',
    track: 'performance',
    difficulty: 'mid',
    topics: ['network'],
    scenario:
      'Text assets (HTML/CSS/JS/JSON/SVG) are large on the wire. Server-side win?',
    choices: [
      'Enable Brotli/gzip compression for text responses',
      'Compress already-compressed JPEGs with gzip again for big wins',
      'Disable HTTP/2 to help compression',
      'Only minify without transport compression',
    ],
    correctIndex: 0,
    explanation:
      'Transport compression shrinks text dramatically; images need codec-level optimization.',
  },
  {
    id: 'perf-http2',
    track: 'performance',
    difficulty: 'junior',
    topics: ['network'],
    scenario:
      'HTTP/1.1 forced domain sharding and sprite sheets. Why is that less necessary on HTTP/2/3?',
    choices: [
      'Multiplexing over one connection reduces head-of-line queueing for many small files',
      'HTTP/2 forbids multiple files',
      'Sprites become mandatory on H2',
      'H2 removes the need for caching',
    ],
    correctIndex: 0,
    explanation:
      'Multiplexing changes bundling tradeoffs (though bundling still helps compress/parse).',
  },
  {
    id: 'perf-third-party',
    track: 'performance',
    difficulty: 'mid',
    topics: ['third-party', 'main-thread'],
    scenario:
      'Tag managers and widgets regress INP/LCP in field data. Mitigation?',
    choices: [
      'Audit/remove tags, load late (`async`/`defer`, consent-gated), self-host critical scripts, set performance budgets',
      'Add more tags to parallelize',
      'Put all third parties in `<head>` sync',
      'Third parties never affect Core Web Vitals',
    ],
    correctIndex: 0,
    explanation:
      'Third parties are a top real-world performance risk — minimize and sandbox.',
  },
  {
    id: 'perf-service-worker-cache',
    track: 'performance',
    difficulty: 'senior',
    topics: ['caching', 'pwa'],
    scenario:
      'Repeat visits should show shell UI instantly offline-capable. Technology?',
    choices: [
      'Service Worker caching strategies (precaching shell + runtime caches) with careful update UX',
      '`localStorage` for multi-megabyte JS binaries',
      'Only AppCache (deprecated) is supported',
      'Disable HTTPS to enable SW',
    ],
    correctIndex: 0,
    explanation:
      'Service workers enable controllable caches for performance and offline.',
  },
  {
    id: 'perf-critical-request-chain',
    track: 'performance',
    difficulty: 'mid',
    topics: ['loading', 'network'],
    scenario:
      'HTML discovers CSS, which `@import`s more CSS, which references a font — deep chain. Problem?',
    choices: [
      'Long critical request chains delay first paint — flatten discovery (inline critical, avoid @import, preload fonts)',
      'Longer chains always improve compression',
      'Browsers fetch the whole chain in zero RTT always',
      '@import is faster than `<link>`',
    ],
    correctIndex: 0,
    explanation:
      'Each dependent discovery adds RTTs before render.',
  },
  {
    id: 'perf-preload-font',
    track: 'performance',
    difficulty: 'senior',
    topics: ['fonts', 'resource-hints'],
    scenario:
      'LCP text uses a webfont discovered late from CSS. Helpful hint?',
    choices: [
      '`<link rel="preload" as="font" href="..." crossorigin>` for the critical face',
      'Preload every font weight/style on the site',
      'Fonts cannot be preloaded',
      'Use `prefetch` only for the active face',
    ],
    correctIndex: 0,
    explanation:
      'Preload critical fonts early; don’t over-preload the whole family.',
  },
  {
    id: 'perf-measure-api',
    track: 'performance',
    difficulty: 'senior',
    topics: ['measurement'],
    scenario:
      'You want custom marks around cart checkout in production RUM. Browser API?',
    choices: [
      '`performance.mark` / `measure` and PerformanceObserver / web-vitals library',
      'Only `console.time` ships to analytics automatically',
      '`alert` timestamps',
      'CSS animations measure JS',
    ],
    correctIndex: 0,
    explanation:
      'User Timing + observers power real-user measurement.',
  },
  {
    id: 'perf-lighthouse-lab',
    track: 'performance',
    difficulty: 'mid',
    topics: ['measurement'],
    scenario:
      'Lighthouse looks great but field CrUX INP is poor. Lesson?',
    choices: [
      'Lab ≠ field — real devices, extensions, third parties, and input patterns differ; use RUM/CrUX',
      'Lab scores always match field',
      'Field data is fictional',
      'Only Lighthouse matters for SEO forever',
    ],
    correctIndex: 0,
    explanation:
      'Optimize with both lab debugging and field truth.',
  },
  {
    id: 'perf-bundle-budget',
    track: 'performance',
    difficulty: 'junior',
    topics: ['bundling', 'process'],
    scenario:
      'Perf keeps regressing each sprint. Process control?',
    choices: [
      'Performance budgets in CI (JS bytes, LCP, etc.) that fail builds on regressions',
      'Manual vibes review only',
      'Ban profiling tools',
      'Ship weekly without metrics',
    ],
    correctIndex: 0,
    explanation:
      'Budgets make performance a merge gate, not an afterthought.',
  },
  {
    id: 'perf-hydration',
    track: 'performance',
    difficulty: 'junior',
    topics: ['javascript', 'ssr'],
    scenario:
      'SSR HTML appears quickly then the page janks during client hydration of a huge tree. Directions?',
    choices: [
      'Reduce hydrated JS (islands/partial hydration/resumability), defer non-critical interactivity',
      'Hydrate larger trees eagerly for speed',
      'Remove SSR so hydration is faster',
      'Hydration cost is always zero',
    ],
    correctIndex: 0,
    explanation:
      'Hydration CPU can dominate INP after SSR; ship less interactive JS up front.',
  },
  {
    id: 'perf-css-contain',
    track: 'performance',
    difficulty: 'mid',
    topics: ['css', 'rendering'],
    scenario:
      'Independent widgets invalidate layout of the whole document. CSS feature to isolate?',
    choices: [
      '`contain` / `content-visibility` to limit layout/paint/style scope',
      '`position: fixed` on everything',
      '`z-index: 999999`',
      '`display: none` on the body',
    ],
    correctIndex: 0,
    explanation:
      'Containment tells the browser subtrees are independent for rendering work.',
  },
  {
    id: 'perf-content-visibility',
    track: 'performance',
    difficulty: 'junior',
    topics: ['css', 'rendering'],
    scenario:
      'A long article has many offscreen sections. Modern CSS skip-rendering hint?',
    choices: [
      '`content-visibility: auto` (with `contain-intrinsic-size` to limit CLS)',
      'Force layout of all sections on load',
      '`visibility: hidden` still lays out fully the same as skipping',
      'Only canvas can skip work',
    ],
    correctIndex: 0,
    explanation:
      '`content-visibility` can defer rendering of offscreen content.',
  },
  {
    id: 'perf-memory-leaks',
    track: 'performance',
    difficulty: 'mid',
    topics: ['memory', 'javascript'],
    scenario:
      'SPA navigations grow memory until tabs crash; detached nodes remain. Debugging approach?',
    choices: [
      'Heap snapshots / allocation timelines — find detached DOM retained by listeners/closures; clean up on unmount',
      'Disable GC in DevTools permanently',
      'Memory leaks fix themselves on `setState`',
      'Only increase device RAM',
    ],
    correctIndex: 0,
    explanation:
      'Retained detached trees usually mean missing teardown of listeners/observers/caches.',
  },
  {
    id: 'perf-event-delegation',
    track: 'performance',
    difficulty: 'junior',
    topics: ['javascript', 'dom'],
    scenario:
      'Thousands of rows each have their own click listener. Lighter pattern?',
    choices: [
      'Event delegation on a parent with `closest`/`matches`',
      'Capture listeners on every cell plus bubble duplicates',
      'Polling `document.activeElement`',
      'Inline `onclick` attributes megabytes long',
    ],
    correctIndex: 0,
    explanation:
      'Delegation keeps listener count small for dynamic lists.',
  },
  {
    id: 'perf-passive-listeners',
    track: 'performance',
    difficulty: 'senior',
    topics: ['javascript', 'scrolling'],
    scenario:
      'Touch/wheel handlers call `preventDefault` optionally and delay scrolling. Improvement when you won’t cancel?',
    choices: [
      '`addEventListener(..., { passive: true })` so scrolling isn’t blocked waiting on JS',
      'Passive listeners are slower always',
      'Use `alert` in scroll handlers',
      'Sync XHR in scroll',
    ],
    correctIndex: 0,
    explanation:
      'Passive listeners improve scroll performance by not blocking on JS.',
  },
  {
    id: 'perf-request-idle',
    track: 'performance',
    difficulty: 'mid',
    topics: ['scheduling', 'javascript'],
    scenario:
      'Non-critical analytics beacons should wait until the browser is idle. API?',
    choices: [
      '`requestIdleCallback` (with timeout) or modern scheduling APIs',
      'Run on the first line of every module',
      '`while(performance.now())` busy wait',
      'Only `setTimeout(fn, 0)` guarantees idle',
    ],
    correctIndex: 0,
    explanation:
      'Idle callbacks schedule low-priority work without fighting input/render.',
  },
  {
    id: 'perf-priority-hints',
    track: 'performance',
    difficulty: 'junior',
    topics: ['loading', 'images'],
    scenario:
      'The LCP image competes with below-fold images. HTML priority hint?',
    choices: [
      '`fetchpriority="high"` on the LCP image (and low on non-critical)',
      'Fetchpriority on all images high',
      'Priority hints replace `srcset`',
      'Only available for CSS files',
    ],
    correctIndex: 0,
    explanation:
      'Priority hints bias the browser’s network scheduler.',
  },
  {
    id: 'perf-early-hints',
    track: 'performance',
    difficulty: 'senior',
    topics: ['network', 'loading'],
    scenario:
      'Servers can suggest critical CSS/font fetches before HTML finishes. HTTP feature?',
    choices: [
      '103 Early Hints',
      '402 Payment Required',
      '509 Bandwidth Limit',
      'HTTP/0.9 push only',
    ],
    correctIndex: 0,
    explanation:
      'Early Hints start critical subresources during server think-time.',
  },
  {
    id: 'perf-minify',
    track: 'performance',
    difficulty: 'mid',
    topics: ['bundling'],
    scenario:
      'Production still ships pretty-printed JS with comments. Must-have build step?',
    choices: [
      'Minify/uglify and serve compressed assets in production builds',
      'Pretty-print for gzip efficiency',
      'Comments improve parse speed',
      'Minification breaks browsers nowadays',
    ],
    correctIndex: 0,
    explanation:
      'Minify + compress is baseline production hygiene.',
  },
  {
    id: 'perf-module-preload',
    track: 'performance',
    difficulty: 'junior',
    topics: ['javascript', 'resource-hints'],
    scenario:
      'An ES module graph critical to startup should download parallel sooner. Hint?',
    choices: [
      '`<link rel="modulepreload">` for critical modules',
      '`prefetch` only for the entry that must run now',
      'Dynamic `import` in a tight loop',
      'Sync classic scripts always beat modules',
    ],
    correctIndex: 0,
    explanation:
      'Modulepreload warms the module dependency graph early.',
  },
  {
    id: 'perf-cache-partition',
    track: 'performance',
    difficulty: 'junior',
    topics: ['caching', 'privacy'],
    scenario:
      'Shared CDN URLs for libraries no longer guarantee cross-site cache hits like the old days. Why design assuming less sharing?',
    choices: [
      'Browser cache partitioning / privacy changes reduce cross-site cache benefits — still self-host/version for control',
      'Caches are fully shared forever across sites',
      'CDNs stopped working',
      'HTTP caching was removed from browsers',
    ],
    correctIndex: 0,
    explanation:
      'Privacy-minded partitioning changed CDN “free cache” assumptions.',
  },
  {
    id: 'perf-img-dimensions',
    track: 'performance',
    difficulty: 'mid',
    topics: ['images', 'cls'],
    scenario:
      'Images without width/height attributes cause layout jumps when they load. Fix?',
    choices: [
      'Set width/height or CSS `aspect-ratio` so space is reserved',
      'Omit dimensions for flexibility always',
      'Only absolute positioning avoids CLS',
      'CLS ignores images',
    ],
    correctIndex: 0,
    explanation:
      'Reserved space prevents layout shift when media loads.',
  },
  {
    id: 'perf-connection-aware',
    track: 'performance',
    difficulty: 'junior',
    topics: ['network', 'adaptive'],
    scenario:
      'On slow networks you want fewer autoplaying videos. Browser signal?',
    choices: [
      '`navigator.connection` (Save-Data / effectiveType) with progressive enhancement — not universally available',
      'Assume every user has gigabit',
      'Only server RTT is knowable',
      'Disable all media forever',
    ],
    correctIndex: 0,
    explanation:
      'Network Information API enables adaptive serving when present.',
  },
  {
    id: 'perf-bfcache',
    track: 'performance',
    difficulty: 'senior',
    topics: ['navigation', 'caching'],
    scenario:
      'Back/forward navigations are slow because the page is ineligible for back-forward cache. Common disqualifiers?',
    choices: [
      'Unload handlers, certain sticky connections, `Cache-Control: no-store` — avoid patterns that opt out of bfcache',
      'bfcache requires Flash',
      'HTTPS disables bfcache',
      'Service workers always forbid bfcache',
    ],
    correctIndex: 0,
    explanation:
      'bfcache makes back/forward instant; unload and some APIs block it.',
  },
  {
    id: 'perf-preload-response',
    track: 'performance',
    difficulty: 'senior',
    topics: ['loading'],
    scenario:
      'You preload a resource with wrong `as` type. Risk?',
    choices: [
      'The browser may download twice or ignore the preload — match `as`/type/crossorigin correctly',
      'Wrong `as` always still applies perfectly',
      'Preload ignores MIME entirely without cost',
      '`as` is optional and meaningless',
    ],
    correctIndex: 0,
    explanation:
      'Incorrect preload declarations waste bandwidth or fail to prioritize.',
  },
  {
    id: 'perf-main-thread-css',
    track: 'performance',
    difficulty: 'mid',
    topics: ['css', 'javascript'],
    scenario:
      'Complex selectors + large DOM make style recalculation show up in profiles after JS toggles one class. Direction?',
    choices: [
      'Simplify selectors, reduce DOM size, avoid forced reflows, batch class changes',
      'Add more universal selectors `* * *`',
      'Toggle classes per frame in a tight loop',
      'Inline style on every node each keystroke',
    ],
    correctIndex: 0,
    explanation:
      'Style/layout costs scale with DOM and selector complexity.',
  },
  {
    id: 'perf-split-heavy-route',
    track: 'performance',
    difficulty: 'mid',
    topics: ['bundling', 'loading'],
    scenario:
      'A WYSIWYG editor is needed on one settings route but shipped to every visitor. Fix?',
    choices: [
      'Dynamically import the editor only on that route',
      'Prefetch the editor for all anonymous landing traffic necessarily',
      'Inline the editor into the critical CSS',
      'Put the editor in a blocking head script',
    ],
    correctIndex: 0,
    explanation:
      'Feature-based splitting keeps rare heavy tools off the default path.',
  },
  {
    id: 'perf-compression-brotli',
    track: 'performance',
    difficulty: 'mid',
    topics: ['network'],
    scenario:
      'Your CDN offers gzip and Brotli for static assets. Typical choice for modern browsers?',
    choices: [
      'Prefer Brotli for static text assets when supported; fall back to gzip',
      'Gzip always beats Brotli for text',
      'Brotli only for images',
      'Never compress HTML',
    ],
    correctIndex: 0,
    explanation:
      'Brotli often yields smaller text payloads than gzip at similar quality levels.',
  },
  {
    id: 'perf-accessibility-perf',
    track: 'performance',
    difficulty: 'senior',
    topics: ['main-thread', 'a11y'],
    scenario:
      'A page with poor INP also frustrates keyboard/screen-reader users waiting on focus changes. Relationship?',
    choices: [
      'Main-thread responsiveness affects all users — performance is an accessibility concern too',
      'Performance never intersects a11y',
      'Only CLS matters for a11y',
      'INP ignores keyboard input by definition in all specs',
    ],
    correctIndex: 0,
    explanation:
      'Slow interactions harm assistive and mainstream users alike.',
  },
];
