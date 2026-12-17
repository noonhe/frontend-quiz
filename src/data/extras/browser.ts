import type { Question } from '../../lib/types';

/** Browser APIs and Web Platform interview scenarios. */
export const browserQuestions: Question[] = [
  {
    id: 'br-event-loop',
    track: 'browser',
    difficulty: 'junior',
    topics: ['event-loop'],
    scenario:
      'After the current call stack clears, what runs before the next macrotask?',
    choices: [
      'Microtasks (Promises, queueMicrotask) drain fully before the next timer/message macrotask',
      'Only `setTimeout(0)` callbacks',
      'Only rendering — never microtasks',
      'WebSocket frames exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Microtasks run after the stack and before the next macrotask; long microtask chains delay rendering.',
  },
  {
    id: 'br-macrotask-examples',
    track: 'browser',
    difficulty: 'mid',
    topics: ['event-loop'],
    scenario:
      'Which are typically macrotasks (task queue)?',
    choices: [
      '`setTimeout` / `setInterval`, I/O, UI events (broadly task-queue work)',
      'Only `Promise.then`',
      'Only `queueMicrotask`',
      'Only CSS animations',
    ],
    correctIndex: 0,
    explanation:
      'Timers and many host callbacks are tasks; Promise reactions are microtasks.',
  },
  {
    id: 'br-raf',
    track: 'browser',
    difficulty: 'senior',
    topics: ['rendering', 'raf'],
    scenario:
      '`requestAnimationFrame` is best used for…',
    choices: [
      'Visual updates synchronized with the display refresh',
      'Guaranteed 1ms precision timers',
      'Replacing WebSockets',
      'Blocking the event loop intentionally',
    ],
    correctIndex: 0,
    explanation:
      'rAF aligns work with frames; don’t use it as a general-purpose timer substitute blindly.',
  },
  {
    id: 'br-critical-path',
    track: 'browser',
    difficulty: 'junior',
    topics: ['rendering-path'],
    scenario:
      'Critical rendering path roughly includes…',
    choices: [
      'Bytes → DOM/CSSOM → render tree → layout → paint → composite',
      'Only TCP handshake',
      'Only Service Worker install',
      'Only IndexedDB open',
    ],
    correctIndex: 0,
    explanation:
      'Understanding CRP explains why CSS/JS blocking and layout thrash matter.',
  },
  {
    id: 'br-reflow',
    track: 'browser',
    difficulty: 'mid',
    topics: ['layout'],
    scenario:
      'Reading `offsetHeight` in a loop between style writes often causes…',
    choices: [
      'Forced synchronous layout / layout thrashing',
      'Faster paints always',
      'Automatic CSS containment',
      'CORS failures',
    ],
    correctIndex: 0,
    explanation:
      'Interleaved reads/writes force the browser to recompute layout repeatedly.',
  },
  {
    id: 'br-composite',
    track: 'browser',
    difficulty: 'senior',
    topics: ['rendering-path'],
    scenario:
      'Transform/opacity animations are often cheaper because…',
    choices: [
      'They can often run on the compositor without layout/paint of the whole page',
      'They disable the event loop',
      'They skip HTTPS',
      'They replace DOM with canvas automatically',
    ],
    correctIndex: 0,
    explanation:
      'Compositor-friendly properties reduce main-thread layout work.',
  },
  {
    id: 'br-script-defer',
    track: 'browser',
    difficulty: 'junior',
    topics: ['scripts', 'html'],
    scenario:
      'A classic script with `defer`…',
    choices: [
      'Downloads in parallel and runs after document parse, in order',
      'Runs immediately before HTML parsing continues (parser-blocking like classic sync)',
      'Never runs',
      'Only runs in Workers',
    ],
    correctIndex: 0,
    explanation:
      '`defer` preserves order after parse; `async` runs when ready (order not guaranteed).',
  },
  {
    id: 'br-script-async',
    track: 'browser',
    difficulty: 'junior',
    topics: ['scripts'],
    scenario:
      '`async` on a classic script means…',
    choices: [
      'Execute as soon as fetched — may complete out of document order',
      'Same as `type="module"` always',
      'Blocks parsing until fully downloaded and run like sync scripts without async',
      'Disables networking',
    ],
    correctIndex: 0,
    explanation:
      '`async` is great for independent scripts; bad when order matters.',
  },
  {
    id: 'br-module-defer',
    track: 'browser',
    difficulty: 'mid',
    topics: ['modules', 'scripts'],
    scenario:
      'ES modules in browsers (`type="module"`) by default…',
    choices: [
      'Defer-like: fetch dependency graph, run after parse, strict mode, unique module map',
      'Are parser-blocking like old sync scripts with no defer semantics',
      'Cannot import other modules',
      'Share a non-strict global scope with inline scripts always',
    ],
    correctIndex: 0,
    explanation:
      'Modules are deferred, strict, and cached by URL in the module map.',
  },
  {
    id: 'br-event-bubbling',
    track: 'browser',
    difficulty: 'senior',
    topics: ['dom-events'],
    scenario:
      'Click on a button inside a div: default propagation?',
    choices: [
      'Target phase then bubbling up ancestors (unless stopped); capture runs down first if listeners use capture',
      'Only capture, never bubble',
      'Events skip the target',
      'Bubbling is removed from the platform',
    ],
    correctIndex: 0,
    explanation:
      'Capture → target → bubble is the DOM event flow.',
  },
  {
    id: 'br-delegation',
    track: 'browser',
    difficulty: 'senior',
    topics: ['dom-events'],
    scenario:
      'Event delegation attaches a listener higher in the tree to…',
    choices: [
      'Handle many child interactions efficiently via bubbling and `event.target`',
      'Prevent all events',
      'Replace `addEventListener` with polling',
      'Only work with capture:true mandatory',
    ],
    correctIndex: 0,
    explanation:
      'Delegation scales dynamic lists without per-node listeners.',
  },
  {
    id: 'br-prevent-default',
    track: 'browser',
    difficulty: 'senior',
    topics: ['dom-events'],
    scenario:
      '`event.preventDefault()`…',
    choices: [
      'Cancels the browser’s default action if cancelable (e.g. link navigation, form submit)',
      'Removes all listeners',
      'Stops React forever',
      'Unregisters Service Workers',
    ],
    correctIndex: 0,
    explanation:
      'Different from `stopPropagation`, which affects dispatch to other nodes.',
  },
  {
    id: 'br-history-push',
    track: 'browser',
    difficulty: 'mid',
    topics: ['history'],
    scenario:
      '`history.pushState` in an SPA…',
    choices: [
      'Updates the URL and session history without a full document load',
      'Always triggers a server round-trip HTML navigation',
      'Clears IndexedDB',
      'Only works with hash URLs',
    ],
    correctIndex: 0,
    explanation:
      'History API enables client-side routing; `popstate` handles back/forward.',
  },
  {
    id: 'br-popstate',
    track: 'browser',
    difficulty: 'junior',
    topics: ['history'],
    scenario:
      'User hits Back after `pushState`. What fires?',
    choices: [
      '`popstate` (and the URL updates) — app should restore view state',
      'Only `unload`',
      'Only `DOMContentLoaded` again always',
      'Nothing — History API cannot go back',
    ],
    correctIndex: 0,
    explanation:
      'SPAs must sync UI on `popstate` / navigation API events.',
  },
  {
    id: 'br-localstorage',
    track: 'browser',
    difficulty: 'senior',
    topics: ['storage'],
    scenario:
      '`localStorage` characteristics?',
    choices: [
      'Synchronous string key/value, origin-scoped, persists across sessions',
      'Async only, binary blobs preferred',
      'Shared automatically across all sites',
      'Expires every 60 seconds by spec',
    ],
    correctIndex: 0,
    explanation:
      'Simple persistence; not for large/structured/high-throughput data.',
  },
  {
    id: 'br-sessionstorage',
    track: 'browser',
    difficulty: 'senior',
    topics: ['storage'],
    scenario:
      '`sessionStorage` differs from `localStorage` mainly by…',
    choices: [
      'Per-tab/session lifetime — not shared across tabs the same way; cleared when the session ends',
      'Being readable by other origins',
      'Supporting SQL queries',
      'Requiring Service Workers',
    ],
    correctIndex: 0,
    explanation:
      'sessionStorage isolates by browsing session/tab semantics.',
  },
  {
    id: 'br-indexeddb',
    track: 'browser',
    difficulty: 'senior',
    topics: ['storage'],
    scenario:
      'Prefer IndexedDB when…',
    choices: [
      'You need async large structured/binary data with indexes in the origin',
      'You only store one boolean flag',
      'You need synchronous reads on the main thread always',
      'You want cross-origin shared passwords',
    ],
    correctIndex: 0,
    explanation:
      'IDB is the browser’s serious client DB; wrap with libraries if desired.',
  },
  {
    id: 'br-cookies-vs-webstorage',
    track: 'browser',
    difficulty: 'mid',
    topics: ['storage', 'cookies'],
    scenario:
      'Cookies vs `localStorage` for client data?',
    choices: [
      'Cookies are sent with matching HTTP requests (size/scope limits); Web Storage stays in the browser unless you copy it',
      'localStorage is always attached to every HTTP request',
      'Cookies cannot be HttpOnly',
      'Both are unlimited size',
    ],
    correctIndex: 0,
    explanation:
      'Cookies participate in HTTP; storage APIs do not auto-send.',
  },
  {
    id: 'br-worker',
    track: 'browser',
    difficulty: 'junior',
    topics: ['workers'],
    scenario:
      'Dedicated Web Workers help by…',
    choices: [
      'Running JS off the main thread so heavy CPU work doesn’t freeze UI',
      'Accessing the DOM directly from the worker',
      'Replacing CSS layout',
      'Sharing the same call stack with the page',
    ],
    correctIndex: 0,
    explanation:
      'Workers have no DOM; communicate via `postMessage` / transferable objects.',
  },
  {
    id: 'br-worker-dom',
    track: 'browser',
    difficulty: 'mid',
    topics: ['workers'],
    scenario:
      'Can a classic Worker call `document.querySelector`?',
    choices: [
      'No — no DOM; pass data back for the main thread to update UI',
      'Yes — full DOM access',
      'Only for `<canvas>`',
      'Only inside `defer` scripts',
    ],
    correctIndex: 0,
    explanation:
      'DOM stays on the main thread; workers are for computation/IO-ish JS.',
  },
  {
    id: 'br-shared-worker',
    track: 'browser',
    difficulty: 'senior',
    topics: ['workers'],
    scenario:
      'Shared Workers are designed to…',
    choices: [
      'Be shared by multiple browsing contexts of the same origin',
      'Replace Service Workers for offline',
      'Run in other origins freely',
      'Paint pixels to the screen',
    ],
    correctIndex: 0,
    explanation:
      'SharedWorker connects several tabs/windows to one worker script.',
  },
  {
    id: 'br-service-worker',
    track: 'browser',
    difficulty: 'mid',
    topics: ['service-worker', 'pwa'],
    scenario:
      'Service Workers primarily enable…',
    choices: [
      'Programmable network proxy for an origin (caching, offline, push) over HTTPS',
      'Direct SQL against Postgres',
      'Editing CSSOM from another site',
      'Bypassing TLS',
    ],
    correctIndex: 0,
    explanation:
      'SWs intercept fetches within scope; require secure context.',
  },
  {
    id: 'br-sw-lifecycle',
    track: 'browser',
    difficulty: 'mid',
    topics: ['service-worker'],
    scenario:
      'After install, a new SW often waits until…',
    choices: [
      'Activation (and often controlled clients refresh) — `skipWaiting`/`clients.claim` change that policy',
      'It paints the first frame',
      'IndexedDB deletes itself',
      'CORS preflight succeeds once',
    ],
    correctIndex: 0,
    explanation:
      'Understanding waiting/activate avoids “old SW forever” surprises.',
  },
  {
    id: 'br-intersection-observer',
    track: 'browser',
    difficulty: 'mid',
    topics: ['observers'],
    scenario:
      'IntersectionObserver is commonly used for…',
    choices: [
      'Lazy-loading / infinite scroll / visibility without scroll listener spam',
      'Measuring TCP RTT',
      'Encrypting cookies',
      'Parsing HTML on the server',
    ],
    correctIndex: 0,
    explanation:
      'Async visibility callbacks beat noisy scroll handlers.',
  },
  {
    id: 'br-resize-observer',
    track: 'browser',
    difficulty: 'mid',
    topics: ['observers'],
    scenario:
      'ResizeObserver notifies when…',
    choices: [
      'An Element’s size changes',
      'The JWT expires',
      'DNS updates',
      'Only the window scrolls',
    ],
    correctIndex: 0,
    explanation:
      'Element-level resize observation for responsive components.',
  },
  {
    id: 'br-mutation-observer',
    track: 'browser',
    difficulty: 'senior',
    topics: ['observers'],
    scenario:
      'MutationObserver watches…',
    choices: [
      'DOM tree changes (childList, attributes, characterData) asynchronously',
      'Only CSS variable changes in computed style always',
      'Network waterfalls',
      'IndexedDB transactions exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Efficient alternative to deprecated mutation events.',
  },
  {
    id: 'br-broadcast-channel',
    track: 'browser',
    difficulty: 'junior',
    topics: ['comms'],
    scenario:
      '`BroadcastChannel` lets same-origin contexts…',
    choices: [
      'Pub/sub simple messages across tabs/workers that join the channel name',
      'Talk to arbitrary other websites',
      'Bypass Same-Origin Policy',
      'Open raw TCP sockets',
    ],
    correctIndex: 0,
    explanation:
      'Easy cross-tab messaging within an origin.',
  },
  {
    id: 'br-matchmedia',
    track: 'browser',
    difficulty: 'senior',
    topics: ['cssom'],
    scenario:
      '`window.matchMedia("(prefers-color-scheme: dark)")` is for…',
    choices: [
      'JS-side media query evaluation and change listeners',
      'Forcing dark mode in OS settings',
      'Replacing CSS entirely',
      'Service Worker caching only',
    ],
    correctIndex: 0,
    explanation:
      'Mirror CSS media queries in script when behavior must adapt.',
  },
  {
    id: 'br-custom-elements',
    track: 'browser',
    difficulty: 'mid',
    topics: ['web-components'],
    scenario:
      'Custom Elements API lets you…',
    choices: [
      'Define new HTML tags with a JS class lifecycle (`connectedCallback`, etc.)',
      'Invent new HTTP methods',
      'Override `Array.prototype` safely for all sites',
      'Disable the parser',
    ],
    correctIndex: 0,
    explanation:
      'Custom elements are the behavior half of Web Components.',
  },
  {
    id: 'br-shadow-dom',
    track: 'browser',
    difficulty: 'mid',
    topics: ['web-components', 'shadow-dom'],
    scenario:
      'Shadow DOM provides…',
    choices: [
      'Encapsulated DOM/CSS tree attached to a host element',
      'Cross-origin cookie sharing',
      'A replacement for TLS',
      'Main-thread-free DOM from Workers',
    ],
    correctIndex: 0,
    explanation:
      'Shadow roots isolate styling/markup for components.',
  },
  {
    id: 'br-slots',
    track: 'browser',
    difficulty: 'senior',
    topics: ['web-components'],
    scenario:
      '`<slot>` in shadow trees enables…',
    choices: [
      'Light-DOM children to project into designated places in the shadow tree',
      'HTTP streaming',
      'Automatic SSR',
      'IndexedDB schemas',
    ],
    correctIndex: 0,
    explanation:
      'Composition via slots is core Web Component design.',
  },
  {
    id: 'br-clipboard',
    track: 'browser',
    difficulty: 'senior',
    topics: ['permissions', 'clipboard'],
    scenario:
      'Reading the clipboard via modern APIs usually requires…',
    choices: [
      'Secure context and permission / user gesture depending on the API',
      'No permissions ever',
      'FTP access',
      'Disabling HTTPS',
    ],
    correctIndex: 0,
    explanation:
      'Clipboard access is gated for privacy.',
  },
  {
    id: 'br-permissions-api',
    track: 'browser',
    difficulty: 'senior',
    topics: ['permissions'],
    scenario:
      'Permissions API helps apps…',
    choices: [
      'Query permission state for features (notifications, clipboard, etc.) before prompting awkwardly',
      'Grant themselves camera access silently always',
      'Override CSP',
      'Edit `/etc/passwd`',
    ],
    correctIndex: 0,
    explanation:
      'Querying avoids pointless prompts; granting still needs user control.',
  },
  {
    id: 'br-bfcache',
    track: 'browser',
    difficulty: 'mid',
    topics: ['lifecycle'],
    scenario:
      'Back/forward cache (bfcache) can restore a page instantly unless…',
    choices: [
      'Certain APIs/handlers (e.g. some unload usage) make the page ineligible',
      'The page used HTTPS',
      'The page had a title',
      'Images had width/height',
    ],
    correctIndex: 0,
    explanation:
      'Avoid patterns that opt pages out of bfcache for better back/forward UX.',
  },
  {
    id: 'br-pagehide-persisted',
    track: 'browser',
    difficulty: 'senior',
    topics: ['lifecycle'],
    scenario:
      '`pagehide` with `event.persisted === true` suggests…',
    choices: [
      'Page may enter bfcache — don’t assume full teardown like a final unload',
      'The disk failed',
      'CORS blocked the next request',
      'Service Worker skipped waiting',
    ],
    correctIndex: 0,
    explanation:
      'Persisted pages can come back; lifecycle listeners should be careful.',
  },
  {
    id: 'br-preconnect',
    track: 'browser',
    difficulty: 'senior',
    topics: ['resource-hints'],
    scenario:
      '`<link rel="preconnect">` helps by…',
    choices: [
      'Warming DNS/TCP/TLS to an origin you’ll soon use',
      'Downloading the entire site offline',
      'Disabling cookies',
      'Inlining all CSS',
    ],
    correctIndex: 0,
    explanation:
      'Connection hints cut latency for critical third-party/API origins.',
  },
  {
    id: 'br-preload',
    track: 'browser',
    difficulty: 'senior',
    topics: ['resource-hints'],
    scenario:
      '`rel="preload"` is for…',
    choices: [
      'High-priority early fetch of a specific resource you’ll need for the current navigation',
      'Prefetching the user’s next three sessions of browsing',
      'Replacing `src` on images forever',
      'Installing Service Workers',
    ],
    correctIndex: 0,
    explanation:
      'Preload = current-page critical resource; prefetch = likely future navigation.',
  },
  {
    id: 'br-prefetch',
    track: 'browser',
    difficulty: 'senior',
    topics: ['resource-hints'],
    scenario:
      '`rel="prefetch"` typically…',
    choices: [
      'Low-priority fetch of something that might be needed for a future navigation',
      'Blocks parsing like a sync script',
      'Forces HTTP/1.0',
      'Grants geolocation',
    ],
    correctIndex: 0,
    explanation:
      'Prefetch is speculative and lower priority than preload.',
  },
  {
    id: 'br-canvas-basic',
    track: 'browser',
    difficulty: 'junior',
    topics: ['canvas'],
    scenario:
      'Canvas 2D is appropriate when…',
    choices: [
      'You need immediate-mode drawing of dynamic bitmap graphics',
      'You want built-in DOM accessibility tree for every shape automatically',
      'You only need styled HTML text paragraphs',
      'You must avoid JavaScript',
    ],
    correctIndex: 0,
    explanation:
      'Canvas is pixels; accessibility/hit-testing are on you unless layered with DOM.',
  },
  {
    id: 'br-webgl-highlevel',
    track: 'browser',
    difficulty: 'mid',
    topics: ['webgl'],
    scenario:
      'WebGL/WebGPU unlock…',
    choices: [
      'GPU-accelerated graphics/compute in the browser beyond typical 2D canvas needs',
      'Editing the OS kernel',
      'Cross-origin localStorage reads',
      'Synchronous DOM from Workers by default',
    ],
    correctIndex: 0,
    explanation:
      'Use when 2D canvas/DOM isn’t enough for graphics workloads.',
  },
  {
    id: 'br-wasm',
    track: 'browser',
    difficulty: 'mid',
    topics: ['wasm'],
    scenario:
      'WebAssembly is mainly for…',
    choices: [
      'Near-native performance modules compiled from other languages, called from JS',
      'Replacing HTML',
      'Styling components',
      'Defining custom elements without JS',
    ],
    correctIndex: 0,
    explanation:
      'Wasm complements JS for CPU-heavy libraries; still needs JS glue for DOM.',
  },
  {
    id: 'br-intl',
    track: 'browser',
    difficulty: 'mid',
    topics: ['intl'],
    scenario:
      '`Intl.DateTimeFormat` / `Intl.NumberFormat` exist to…',
    choices: [
      'Locale-aware formatting using the platform’s ICU data',
      'Replace CSS Grid',
      'Compress images',
      'Open WebSockets',
    ],
    correctIndex: 0,
    explanation:
      'Prefer Intl over hand-rolled locale rules.',
  },
  {
    id: 'br-url-api',
    track: 'browser',
    difficulty: 'junior',
    topics: ['url'],
    scenario:
      '`URL` and `URLSearchParams` help by…',
    choices: [
      'Parsing/building URLs and query strings safely without brittle regex',
      'Encrypting paths',
      'Bypassing CSP',
      'Granting camera permission',
    ],
    correctIndex: 0,
    explanation:
      'Platform URL utilities avoid off-by-one query encoding bugs.',
  },
  {
    id: 'br-formdata',
    track: 'browser',
    difficulty: 'mid',
    topics: ['forms'],
    scenario:
      '`FormData` is commonly used to…',
    choices: [
      'Collect form fields/files for `fetch` bodies (`multipart/form-data`)',
      'Compile TypeScript',
      'Define Custom Elements',
      'Measure FPS',
    ],
    correctIndex: 0,
    explanation:
      'FormData bridges HTML forms and Fetch uploads.',
  },
  {
    id: 'br-abort-signal',
    track: 'browser',
    difficulty: 'junior',
    topics: ['abort'],
    scenario:
      '`AbortSignal` ties together…',
    choices: [
      'Cancellation for fetch and other abortable APIs',
      'CSS transitions only',
      'Cookie SameSite',
      'WebGL shaders',
    ],
    correctIndex: 0,
    explanation:
      'One signal can cancel in-flight async work when UIs navigate away.',
  },
  {
    id: 'br-structured-clone',
    track: 'browser',
    difficulty: 'junior',
    topics: ['comms'],
    scenario:
      '`postMessage` uses structured clone (or transfer) so that…',
    choices: [
      'Complex objects can cross realms without shared references (unless transferred/shared memory)',
      'Functions always clone with closures intact',
      'DOM nodes clone to Workers automatically as live nodes',
      'Prototypes remain shared mutable objects',
    ],
    correctIndex: 0,
    explanation:
      'Structured clone has limitations (no functions); transferables move ownership.',
  },
  {
    id: 'br-transferables',
    track: 'browser',
    difficulty: 'senior',
    topics: ['workers'],
    scenario:
      'Transferring an `ArrayBuffer` to a Worker…',
    choices: [
      'Moves ownership — the sender loses access; avoids copy cost',
      'Deep-copies and keeps both sides writable always',
      'Shares the DOM',
      'Converts buffer to base64 HTML',
    ],
    correctIndex: 0,
    explanation:
      'Transfer lists zero-copy move buffers between realms.',
  },
  {
    id: 'br-passive-listeners',
    track: 'browser',
    difficulty: 'junior',
    topics: ['dom-events', 'performance'],
    scenario:
      '`passive: true` on touch/wheel listeners helps because…',
    choices: [
      'Browser can scroll without waiting to see if you `preventDefault`',
      'It disables the event',
      'It captures automatically',
      'It makes listeners fire only once',
    ],
    correctIndex: 0,
    explanation:
      'Passive listeners improve scroll jank characteristics.',
  },
  {
    id: 'br-content-visibility',
    track: 'browser',
    difficulty: 'senior',
    topics: ['rendering-path', 'css'],
    scenario:
      'CSS `content-visibility: auto` can help large pages by…',
    choices: [
      'Skipping rendering work for off-screen subtrees until needed',
      'Deleting the DOM',
      'Disabling JS',
      'Forcing layout of the entire document eagerly',
    ],
    correctIndex: 0,
    explanation:
      'Platform rendering optimizations reduce work for long documents.',
  },
  {
    id: 'br-virtual-scroll-platform',
    track: 'browser',
    difficulty: 'mid',
    topics: ['performance'],
    scenario:
      'Why do apps virtualize huge lists instead of mounting 50k DOM nodes?',
    choices: [
      'DOM/layout costs scale poorly; virtualization keeps only visible rows mounted',
      'Browsers forbid more than 100 nodes',
      'Workers must own all lists',
      'localStorage cannot store IDs',
    ],
    correctIndex: 0,
    explanation:
      'Platform performance realities drive UI virtualization patterns.',
  },
  {
    id: 'br-secure-context',
    track: 'browser',
    difficulty: 'mid',
    topics: ['secure-context'],
    scenario:
      'Many powerful APIs require a secure context, meaning roughly…',
    choices: [
      'HTTPS (or localhost) — `file:` / plain HTTP often blocked',
      'Any HTTP page on the public internet',
      'Only browser extensions',
      'Only when DevTools is open',
    ],
    correctIndex: 0,
    explanation:
      'SW, geo, clipboard, etc. lean on secure contexts.',
  },
  {
    id: 'br-visibility-api',
    track: 'browser',
    difficulty: 'senior',
    topics: ['lifecycle'],
    scenario:
      'Page Visibility API (`document.visibilityState`) is useful to…',
    choices: [
      'Pause video/polling when the tab is hidden to save CPU/battery',
      'Detect XSS',
      'Rewrite CSP',
      'Force bfcache',
    ],
    correctIndex: 0,
    explanation:
      'Adapt work to whether the user can see the page.',
  },
  {
    id: 'br-online-offline',
    track: 'browser',
    difficulty: 'mid',
    topics: ['network-info'],
    scenario:
      '`window.online` / `offline` events indicate…',
    choices: [
      'Browser’s notion of network connectivity — not a guarantee your API is reachable',
      'TLS certificate validity',
      'CDN cache hit rate',
      'DNSSEC status only',
    ],
    correctIndex: 0,
    explanation:
      'Treat online as a hint; still handle request failures.',
  },
  {
    id: 'br-performance-observer',
    track: 'browser',
    difficulty: 'junior',
    topics: ['performance'],
    scenario:
      '`PerformanceObserver` lets you…',
    choices: [
      'Subscribe to performance timeline entries (LCP, resources, measures) asynchronously',
      'Increase CPU clocks',
      'Disable layout',
      'Grant Permissions-Policy',
    ],
    correctIndex: 0,
    explanation:
      'Observe Web Vitals/resource timing without polling `performance.getEntries`.',
  },
  {
    id: 'br-navigation-timing',
    track: 'browser',
    difficulty: 'junior',
    topics: ['performance'],
    scenario:
      'Navigation Timing / Resource Timing help explain…',
    choices: [
      'Where time went during load (DNS, connect, TTFB, download, DOM events)',
      'Only JS parse errors',
      'Cookie SameSite values',
      'Shadow DOM slot assignment',
    ],
    correctIndex: 0,
    explanation:
      'Platform timing APIs diagnose real bottlenecks.',
  },
  {
    id: 'br-summary',
    track: 'browser',
    difficulty: 'mid',
    topics: ['principles'],
    scenario:
      'A strong Browser/Web Platform interview answer often ties APIs back to…',
    choices: [
      'Main thread vs workers, rendering pipeline, storage/security boundaries, and lifecycle',
      'Only framework prop drilling',
      'Only CSS color theory',
      'Only SQL indexing',
    ],
    correctIndex: 0,
    explanation:
      'Platform fluency is about constraints: thread, render, origin, and lifecycle.',
  },
];
