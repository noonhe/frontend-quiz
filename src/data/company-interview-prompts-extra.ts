import type { CompanyInterviewPrompt } from '../lib/company-types';

/** Additional representative company interview prompts. */
export const companyInterviewPromptsExtra: CompanyInterviewPrompt[] = [
  // More for existing companies
  {
    id: 'goog-coding-lru',
    company: 'google',
    topic: 'coding',
    role: 'Frontend / General',
    prompt:
      'Implement an LRU cache. Discuss time complexity and how you would adapt it for a client-side resource cache.',
    focus: 'Classic coding + frontend application',
  },
  {
    id: 'goog-js-deep-clone',
    company: 'google',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Implement a deep clone that handles cycles, Maps/Sets, and Dates. When would structuredClone be enough?',
    focus: 'Data structure edge cases',
  },
  {
    id: 'goog-sd-photos',
    company: 'google',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a photo gallery web client: uploads, progressive images, albums, and sharing permissions UX.',
    focus: 'Media-heavy product design',
  },
  {
    id: 'goog-arch-monorepo',
    company: 'google',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How would you organize a large frontend monorepo (ownership, CI, shared UI, release trains)?',
    focus: 'Org-scale frontend platform',
  },
  {
    id: 'goog-css-a11y-contrast',
    company: 'google',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Build a theming system that supports light/dark and forced-colors while meeting contrast requirements.',
    focus: 'Theming + a11y',
  },
  {
    id: 'meta-coding-hooks',
    company: 'meta',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a simplified `useState`/`useEffect` mental model. What breaks if dependencies are wrong?',
    focus: 'Hooks mental model',
  },
  {
    id: 'meta-js-batching',
    company: 'meta',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Explain event batching and scheduling in a modern UI runtime. How does that affect measuring INP?',
    focus: 'Scheduling / responsiveness',
  },
  {
    id: 'meta-sd-ads',
    company: 'meta',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a client for an ads manager table with bulk edits, undo, and conflict detection.',
    focus: 'Heavy enterprise UI',
  },
  {
    id: 'meta-ts-graphql',
    company: 'meta',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'How do Relay-style fragments / colocated data requirements change TypeScript modeling versus REST DTOs?',
    focus: 'Data-driven UI typing',
  },
  {
    id: 'meta-behavior-ambiguous',
    company: 'meta',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time requirements were ambiguous. How did you create clarity and ship?',
    focus: 'Ambiguity / drive',
  },
  {
    id: 'amz-coding-debounce-throttle',
    company: 'amazon',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement debounce and throttle from scratch. Where would each appear on a retail site?',
    focus: 'Utilities with product context',
  },
  {
    id: 'amz-js-event-delegation',
    company: 'amazon',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Optimize a large results list of clickable items. Implement event delegation and discuss memory.',
    focus: 'DOM performance patterns',
  },
  {
    id: 'amz-sd-recommendations',
    company: 'amazon',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a personalized homepage module system: skeletons, partial failures, and experiment variants.',
    focus: 'Composable storefront modules',
  },
  {
    id: 'amz-behavior-bias-for-action',
    company: 'amazon',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time you made a decision with incomplete data. What did you measure afterward?',
    focus: 'Bias for Action',
  },
  {
    id: 'amz-behavior-frugality',
    company: 'amazon',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe how you reduced cost or complexity in a frontend stack without hurting customers.',
    focus: 'Frugality / simplification',
  },
  {
    id: 'apl-coding-gesture',
    company: 'apple',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a scrubbable progress gesture with pointer capture and reduced-motion fallbacks.',
    focus: 'Pointer / motion craft',
  },
  {
    id: 'apl-sd-store',
    company: 'apple',
    topic: 'system-design',
    role: 'Web',
    prompt:
      'Design a product launch landing stack: localization, media, accessibility, and traffic spikes.',
    focus: 'Launch-day web systems',
  },
  {
    id: 'apl-ts-strict',
    company: 'apple',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Migrate a large JS module to strict TypeScript. What order of enabling flags minimizes churn?',
    focus: 'Incremental strictness',
  },
  {
    id: 'apl-arch-native-web',
    company: 'apple',
    topic: 'frontend-architecture',
    role: 'Web',
    prompt:
      'When should a feature be web vs native wrapper? Discuss capabilities, discovery, and maintenance.',
    focus: 'Platform choice',
  },
  {
    id: 'ms-coding-autocomplete-ts',
    company: 'microsoft',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Build a command palette (fuzzy search, recent items, keyboard-first) for a productivity web app.',
    focus: 'Power-user UI',
  },
  {
    id: 'ms-sd-teams-like',
    company: 'microsoft',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design client sync for a channel chat with mentions, reactions, and large attachment previews.',
    focus: 'Collaboration clients',
  },
  {
    id: 'ms-js-web-workers',
    company: 'microsoft',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Offload syntax highlighting or diffing to workers. How do you design the message protocol?',
    focus: 'Worker architecture',
  },
  {
    id: 'ms-css-fluent',
    company: 'microsoft',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Implement focus-visible styles and high-contrast mode support for a dense toolbar.',
    focus: 'Enterprise a11y styling',
  },
  {
    id: 'nflx-coding-seekbar',
    company: 'netflix',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a video seek bar with preview thumbnails, keyboard scrubbing, and live region updates.',
    focus: 'Media controls UX',
  },
  {
    id: 'nflx-ts-state-machine',
    company: 'netflix',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Model a playback state machine in TypeScript so illegal transitions do not compile.',
    focus: 'Typed state machines',
  },
  {
    id: 'nflx-css-tv',
    company: 'netflix',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Discuss overscan, 10-foot UI typography, and focus rings for living-room browsers.',
    focus: 'TV web UI constraints',
  },
  {
    id: 'stripe-coding-money',
    company: 'stripe',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Format and parse money inputs safely across locales without floating-point bugs.',
    focus: 'Money correctness',
  },
  {
    id: 'stripe-perf-checkout',
    company: 'stripe',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Checkout conversion is sensitive to load time. How do you budget third-party scripts and fonts?',
    focus: 'Conversion-critical perf',
  },
  {
    id: 'stripe-behavior-api',
    company: 'stripe',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about improving an API/UI that other developers consume. How did you gather feedback?',
    focus: 'Developer empathy',
  },
  {
    id: 'uber-coding-map-pins',
    company: 'uber',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Cluster thousands of map pins efficiently as the user zooms. Discuss data structures and render strategy.',
    focus: 'Geospatial UI coding',
  },
  {
    id: 'uber-ts-realtime',
    company: 'uber',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Type a websocket event protocol with versioning and exhaustive handler switches.',
    focus: 'Realtime protocol typing',
  },
  {
    id: 'uber-css-motion',
    company: 'uber',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Animate a driver marker along a path without layout thrash. CSS vs canvas tradeoffs?',
    focus: 'Motion on maps',
  },
  {
    id: 'airbnb-coding-filters',
    company: 'airbnb',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a multi-select filter panel that syncs to the URL and supports back/forward.',
    focus: 'URL as state',
  },
  {
    id: 'airbnb-ts-forms',
    company: 'airbnb',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Type a host listing wizard with conditional fields that appear based on prior answers.',
    focus: 'Conditional form typing',
  },
  {
    id: 'airbnb-behavior-feedback',
    company: 'airbnb',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe receiving critical design/engineering feedback. How did you respond and what changed?',
    focus: 'Growth mindset',
  },
  {
    id: 'spotify-coding-equalizer',
    company: 'spotify',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Build an accessible equalizer control set (sliders) with keyboard and screen reader support.',
    focus: 'Audio UI a11y',
  },
  {
    id: 'spotify-js-audio-graph',
    company: 'spotify',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Explain Web Audio API basics for visualizations. How do you keep analysis off the main thread?',
    focus: 'Audio + perf',
  },
  {
    id: 'spotify-behavior-experiment',
    company: 'spotify',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about an experiment that failed. What did you learn and shut down?',
    focus: 'Experimentation humility',
  },
  {
    id: 'shop-coding-inventory',
    company: 'shopify',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Build an inventory editor with inline edit, bulk select, and conflict banners when stock changes server-side.',
    focus: 'Admin CRUD UX',
  },
  {
    id: 'shop-sd-pos',
    company: 'shopify',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a POS web client that must work with flaky in-store networks and receipt printers.',
    focus: 'Offline-tolerant retail UI',
  },
  {
    id: 'shop-css-themes',
    company: 'shopify',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'How do CSS variables and theme sections enable merchant customization without breaking accessibility?',
    focus: 'Theme customization',
  },
  {
    id: 'li-coding-endorsements',
    company: 'linkedin',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a skills endorsement widget with optimistic updates and rate limiting.',
    focus: 'Social graph UI',
  },
  {
    id: 'li-js-visibility',
    company: 'linkedin',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Track feed impressions efficiently with IntersectionObserver without killing scroll performance.',
    focus: 'Instrumentation at scale',
  },
  {
    id: 'li-behavior-conflict',
    company: 'linkedin',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about navigating a conflict between product urgency and engineering quality.',
    focus: 'Tradeoff communication',
  },

  // New companies
  {
    id: 'gh-coding-diff',
    company: 'github',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Render a large code diff efficiently with syntax highlighting and collapsible files.',
    focus: 'Developer tool UI',
  },
  {
    id: 'gh-sd-pr',
    company: 'github',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design the PR review page: files, comments threads, suggestions, and realtime presence.',
    focus: 'Collaboration on code',
  },
  {
    id: 'gh-perf-blame',
    company: 'github',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Blame view on a huge file is slow. How do you virtualize and stream data?',
    focus: 'Large-file rendering',
  },
  {
    id: 'gh-ts-actions',
    company: 'github',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Type a workflow YAML editor’s schema-driven form so invalid actions fail typechecking where possible.',
    focus: 'Schema-driven UI typing',
  },
  {
    id: 'gh-arch-extensibility',
    company: 'github',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How should marketplace apps extend the PR UI without compromising security and performance?',
    focus: 'Safe extensibility',
  },
  {
    id: 'gh-behavior-oss',
    company: 'github',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe contributing to or maintaining an open-source project under conflicting stakeholder needs.',
    focus: 'OSS collaboration',
  },
  {
    id: 'atl-coding-board',
    company: 'atlassian',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a Kanban board with drag-and-drop, swimlanes, and keyboard reordering.',
    focus: 'Boards / DnD',
  },
  {
    id: 'atl-sd-jira',
    company: 'atlassian',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design an issue tracker client with saved views, JQL-like filters, and bulk operations.',
    focus: 'Work management UI',
  },
  {
    id: 'atl-a11y-tables',
    company: 'atlassian',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Make a dense issue table usable with screen readers and sticky columns.',
    focus: 'Complex table a11y',
  },
  {
    id: 'atl-perf-board',
    company: 'atlassian',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'A board with thousands of issues janks while dragging. Profiling and mitigation plan?',
    focus: 'Interaction performance',
  },
  {
    id: 'atl-ts-plugin',
    company: 'atlassian',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Design TypeScript types for a forge/plugin UI API that evolves without breaking apps.',
    focus: 'Plugin API typing',
  },
  {
    id: 'atl-behavior-enterprise',
    company: 'atlassian',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about shipping for enterprise customers with strict compliance constraints.',
    focus: 'Enterprise delivery',
  },
  {
    id: 'adobe-coding-canvas',
    company: 'adobe',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement selection handles for rectangles on a canvas with snap-to-grid and undo.',
    focus: 'Creative tool interactions',
  },
  {
    id: 'adobe-sd-editor',
    company: 'adobe',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a browser design editor: layers, assets, collaboration cursors, and export.',
    focus: 'Creative suite web design',
  },
  {
    id: 'adobe-perf-gpu',
    company: 'adobe',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'When do you choose Canvas 2D vs WebGL vs DOM for a creative surface? Perf tradeoffs?',
    focus: 'Rendering technology choice',
  },
  {
    id: 'adobe-js-color',
    company: 'adobe',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Discuss color management pitfalls on the web (gamut, HDR, ICC) for a photo editor UI.',
    focus: 'Color science on web',
  },
  {
    id: 'adobe-arch-plugins',
    company: 'adobe',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How would you sandbox third-party creative plugins running beside a document model?',
    focus: 'Plugin isolation',
  },
  {
    id: 'adobe-behavior-craft',
    company: 'adobe',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe raising the quality bar on a creative workflow used by professionals daily.',
    focus: 'Craft for pros',
  },
  {
    id: 'sfdc-coding-datatable',
    company: 'salesforce',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Build an editable data table with validation, inline edit, and keyboard Excel-like navigation.',
    focus: 'Enterprise data grids',
  },
  {
    id: 'sfdc-sd-console',
    company: 'salesforce',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a multi-tab service console with pinned records and cross-tab notifications.',
    focus: 'Agent console UX',
  },
  {
    id: 'sfdc-arch-lwc',
    company: 'salesforce',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'Compare Web Components / LWC-style encapsulation vs a SPA framework for enterprise extensions.',
    focus: 'Component model choice',
  },
  {
    id: 'sfdc-a11y-forms',
    company: 'salesforce',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'How do you make dynamic, admin-configured forms accessible when field layouts change at runtime?',
    focus: 'Dynamic forms a11y',
  },
  {
    id: 'sfdc-ts-metadata',
    company: 'salesforce',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Type UI driven by metadata (fields, types, visibility rules) without falling back to `any`.',
    focus: 'Metadata-driven typing',
  },
  {
    id: 'sfdc-behavior-scale',
    company: 'salesforce',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about delivering a feature across many customer orgs with divergent configurations.',
    focus: 'Configurability challenges',
  },
  {
    id: 'cf-coding-dashboard',
    company: 'cloudflare',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a realtime traffic chart with downsampling so zooming stays smooth.',
    focus: 'Observability UI',
  },
  {
    id: 'cf-sd-dns',
    company: 'cloudflare',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a DNS records editor UX that prevents dangerous changes and supports bulk import.',
    focus: 'High-stakes config UX',
  },
  {
    id: 'cf-perf-edge',
    company: 'cloudflare',
    topic: 'performance',
    role: 'Frontend / Full-stack',
    prompt:
      'How do edge rendering / Workers change frontend performance strategy versus classic origin SSR?',
    focus: 'Edge-aware performance',
  },
  {
    id: 'cf-js-streams',
    company: 'cloudflare',
    topic: 'javascript',
    role: 'Frontend / Full-stack',
    prompt:
      'Explain ReadableStream usage for large downloads in the browser and backpressure basics.',
    focus: 'Streams API',
  },
  {
    id: 'cf-ts-bindings',
    company: 'cloudflare',
    topic: 'typescript',
    role: 'Full-stack',
    prompt:
      'How do you type environment bindings (KV, R2, secrets) safely across local and production?',
    focus: 'Typed platform bindings',
  },
  {
    id: 'cf-behavior-incident',
    company: 'cloudflare',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe communicating during a customer-facing incident involving the dashboard or APIs.',
    focus: 'Incident communication',
  },
  {
    id: 'figma-coding-multiplayer',
    company: 'figma',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement presence cursors and selection highlights for multiple collaborators on a canvas.',
    focus: 'Multiplayer UX',
  },
  {
    id: 'figma-sd-canvas',
    company: 'figma',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a multiplayer design canvas client: CRDT/OT at a high level, layers, and offline.',
    focus: 'Realtime design systems',
  },
  {
    id: 'figma-perf-layers',
    company: 'figma',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'A file with huge layer trees is sluggish. How do you profile scene-graph vs network vs GPU costs?',
    focus: 'Creative app performance',
  },
  {
    id: 'figma-arch-plugins',
    company: 'figma',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'How should plugins run relative to the document model for security and stability?',
    focus: 'Plugin host architecture',
  },
  {
    id: 'figma-js-wasm',
    company: 'figma',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'When would you move geometry or text layout to WebAssembly? Integration costs?',
    focus: 'Wasm in creative tools',
  },
  {
    id: 'figma-behavior-design-eng',
    company: 'figma',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about partnering closely with designers on a highly interactive prototype-to-prod path.',
    focus: 'Design-eng collaboration',
  },
  {
    id: 'notion-coding-editor',
    company: 'notion',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement slash-commands in a block editor with IME-friendly input handling.',
    focus: 'Editor input edge cases',
  },
  {
    id: 'notion-sd-blocks',
    company: 'notion',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a block-based doc editor client: nested blocks, permissions, and comments.',
    focus: 'Doc editor architecture',
  },
  {
    id: 'notion-perf-pages',
    company: 'notion',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Long pages with embeds lag. How do you lazy-mount blocks and manage memory?',
    focus: 'Long-document performance',
  },
  {
    id: 'notion-ts-schema',
    company: 'notion',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Model a block schema that allows custom properties while remaining exhaustively matchable.',
    focus: 'Extensible document types',
  },
  {
    id: 'notion-arch-offline',
    company: 'notion',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'Outline offline-first sync for personal vs shared workspaces and conflict UX.',
    focus: 'Offline-first clients',
  },
  {
    id: 'notion-behavior-simplicity',
    company: 'notion',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe simplifying a powerful feature so non-experts could use it without removing power-user paths.',
    focus: 'Product simplicity',
  },
  {
    id: 'discord-coding-virtual-list',
    company: 'discord',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Virtualize a chat message list that supports images, reactions, and jump-to-message.',
    focus: 'Chat virtualization',
  },
  {
    id: 'discord-sd-chat',
    company: 'discord',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a chat client for servers/channels: gateway events, caching, and unread state.',
    focus: 'Realtime chat clients',
  },
  {
    id: 'discord-perf-rtc',
    company: 'discord',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Voice/video overlays jank the UI. How do you isolate media work from text chat rendering?',
    focus: 'RTC + UI isolation',
  },
  {
    id: 'discord-js-gateway',
    company: 'discord',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Handle websocket resume/reconnect without duplicating messages or dropping reactions.',
    focus: 'Gateway correctness',
  },
  {
    id: 'discord-a11y-chat',
    company: 'discord',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Make chat notifications and message actions accessible without overwhelming screen reader users.',
    focus: 'Noisy UI a11y',
  },
  {
    id: 'discord-behavior-community',
    company: 'discord',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about balancing power-user features with safety/moderation UX needs.',
    focus: 'Community product sense',
  },
  {
    id: 'dbx-coding-uploader',
    company: 'dropbox',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a resumable multi-file uploader with pause/cancel and per-file progress.',
    focus: 'Upload reliability UX',
  },
  {
    id: 'dbx-sd-files',
    company: 'dropbox',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a file browser with previews, sharing dialogs, and conflict copies UX.',
    focus: 'File management clients',
  },
  {
    id: 'dbx-perf-previews',
    company: 'dropbox',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Thumbnail grids thrash on scroll. How do you decode/cache images responsibly?',
    focus: 'Image grid performance',
  },
  {
    id: 'dbx-ts-sync',
    company: 'dropbox',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Type sync events (create/update/delete/move) so reducers stay exhaustive as the protocol grows.',
    focus: 'Sync event typing',
  },
  {
    id: 'dbx-arch-desktop-web',
    company: 'dropbox',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'Share UI logic between web and desktop shells without leaking platform APIs everywhere.',
    focus: 'Cross-shell architecture',
  },
  {
    id: 'dbx-behavior-reliability',
    company: 'dropbox',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe improving trust in a system where users fear losing files.',
    focus: 'Trust / reliability',
  },
  {
    id: 'bbg-coding-grid',
    company: 'bloomberg',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Build a high-density market data grid with rapid updates without starving input.',
    focus: 'High-frequency UI updates',
  },
  {
    id: 'bbg-sd-terminal',
    company: 'bloomberg',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a multi-panel terminal-like web workspace with saved layouts and hotkeys.',
    focus: 'Pro workstation UX',
  },
  {
    id: 'bbg-perf-charts',
    company: 'bloomberg',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Realtime charts drop frames under bursty ticks. Downsampling and rendering strategy?',
    focus: 'Realtime visualization perf',
  },
  {
    id: 'bbg-js-numbers',
    company: 'bloomberg',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Discuss numeric precision issues when displaying prices and risk metrics in JS.',
    focus: 'Numeric correctness',
  },
  {
    id: 'bbg-ts-feeds',
    company: 'bloomberg',
    topic: 'typescript',
    role: 'Frontend',
    prompt:
      'Type heterogeneous market data messages arriving on a single socket multiplex.',
    focus: 'Discriminated message unions',
  },
  {
    id: 'bbg-behavior-accuracy',
    company: 'bloomberg',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about a time accuracy mattered more than speed in a user-facing feature.',
    focus: 'Accuracy under pressure',
  },
  {
    id: 'x-coding-composer',
    company: 'x',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a post composer with character limits, media attachments, and draft autosave.',
    focus: 'Composer UX',
  },
  {
    id: 'x-sd-timeline',
    company: 'x',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design a home timeline client: ranking placeholders, ads slots, and soft realtime inserts.',
    focus: 'Social timeline clients',
  },
  {
    id: 'x-perf-media',
    company: 'x',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Autoplay videos in timeline destroy performance. Policies and technical mitigations?',
    focus: 'Media in feeds',
  },
  {
    id: 'x-js-abuse',
    company: 'x',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'How do you design client-side rate limiting and spam-resistant interactions without harming legit users?',
    focus: 'Client abuse resistance',
  },
  {
    id: 'x-arch-experiments',
    company: 'x',
    topic: 'frontend-architecture',
    role: 'Frontend',
    prompt:
      'Run many UI experiments safely: isolation, metrics, and cleanup of losing variants.',
    focus: 'Experimentation platform',
  },
  {
    id: 'x-behavior-crisis',
    company: 'x',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Describe shipping under extreme time pressure while keeping the product usable.',
    focus: 'Pace vs quality',
  },
  {
    id: 'tt-coding-feed',
    company: 'tiktok',
    topic: 'coding',
    role: 'Frontend',
    prompt:
      'Implement a vertical swipe video feed with preloading neighbors and muted autoplay rules.',
    focus: 'Short-video feed UX',
  },
  {
    id: 'tt-sd-fyp',
    company: 'tiktok',
    topic: 'system-design',
    role: 'Frontend',
    prompt:
      'Design For You feed client interactions: prefetch, watch-time signals, and low-end device modes.',
    focus: 'Feed + signals',
  },
  {
    id: 'tt-perf-mobile',
    company: 'tiktok',
    topic: 'performance',
    role: 'Frontend',
    prompt:
      'Mobile web video feed must stay smooth on mid-tier Androids. What do you measure and cut?',
    focus: 'Mobile video performance',
  },
  {
    id: 'tt-css-safe-areas',
    company: 'tiktok',
    topic: 'css-html',
    role: 'Frontend',
    prompt:
      'Handle notches, safe areas, and overlay UI chrome for immersive full-screen video.',
    focus: 'Mobile viewport chrome',
  },
  {
    id: 'tt-js-gesture',
    company: 'tiktok',
    topic: 'javascript',
    role: 'Frontend',
    prompt:
      'Distinguish vertical swipe vs horizontal profile gestures without breaking scroll.',
    focus: 'Gesture arbitration',
  },
  {
    id: 'tt-behavior-global',
    company: 'tiktok',
    topic: 'behavioral',
    role: 'All',
    prompt:
      'Tell me about building for a global audience with diverse devices, languages, and networks.',
    focus: 'Global product thinking',
  },
];
