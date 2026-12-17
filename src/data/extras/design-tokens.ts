import type { Question } from '../../lib/types';

/** Design tokens, theming, and design-system foundation scenarios. */
export const designTokensQuestions: Question[] = [
  {
    id: 'dt-what-are-tokens',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['basics'],
    scenario:
      'What are design tokens in a design system?',
    choices: [
      'Named, reusable design decisions (color, space, type, elevation…) stored as data and consumed by products',
      'Only Figma layer names with no code mapping',
      'Random hex values pasted into components',
      'Browser cookies that store themes',
    ],
    correctIndex: 0,
    explanation:
      'Tokens are the single source of truth for visual decisions across platforms.',
  },
  {
    id: 'dt-why-tokens',
    track: 'design-tokens',
    difficulty: 'senior',
    topics: ['basics'],
    scenario:
      'Primary benefit of tokens over hard-coded values in components?',
    choices: [
      'Centralized change, consistent UI, and multi-brand/theme swaps without rewriting components',
      'Faster TLS handshakes',
      'Automatic TypeScript inference of business logic',
      'Removing the need for CSS',
    ],
    correctIndex: 0,
    explanation:
      'Tokens decouple “what it looks like” from “how the component works.”',
  },
  {
    id: 'dt-primitive-vs-semantic',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['tiers'],
    scenario:
      '`color.blue.600` vs `color.text.primary` — best labels?',
    choices: [
      'Primitive (raw) vs semantic (purpose) tokens',
      'Both must be primitives only',
      'Semantic tokens cannot reference primitives',
      'Primitives are only for animation duration',
    ],
    correctIndex: 0,
    explanation:
      'Primitives hold raw values; semantic tokens name intent and alias primitives.',
  },
  {
    id: 'dt-component-tokens',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['tiers'],
    scenario:
      '`button.bg.primary` that aliases `color.action.primary` is typically a…',
    choices: [
      'Component-level token — scoped to a component’s contract',
      'Primitive paint chip only',
      'HTTP cache header',
      'Git commit message',
    ],
    correctIndex: 0,
    explanation:
      'Component tokens sit above semantic tokens for component-specific theming.',
  },
  {
    id: 'dt-aliasing',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['aliasing'],
    scenario:
      'Why alias semantic tokens to primitives instead of duplicating hex values?',
    choices: [
      'One primitive change updates all intents that reference it; reduces drift',
      'Browsers forbid duplicate hex codes',
      'Aliases disable dark mode',
      'Figma cannot store hex twice',
    ],
    correctIndex: 0,
    explanation:
      'Alias chains keep the system DRY and coherent.',
  },
  {
    id: 'dt-css-variables',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['css'],
    scenario:
      'Common web delivery format for tokens at runtime?',
    choices: [
      'CSS custom properties (`--color-text-primary`) on `:root` / theme scopes',
      'Only inline `style="color:#…"` everywhere',
      'Only `localStorage` without CSS',
      'Only `<font color>`',
    ],
    correctIndex: 0,
    explanation:
      'Custom properties make theme switches cheap and cascade naturally.',
  },
  {
    id: 'dt-theme-scope',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['theming'],
    scenario:
      'How do you theme a subtree differently from the page?',
    choices: [
      'Set a theme class/data-attribute on a container that redefines the CSS variables for descendants',
      'Restart the browser',
      'Change the domain name',
      'Disable the cascade',
    ],
    correctIndex: 0,
    explanation:
      'Scoped custom properties enable nested themes (e.g. inverse cards).',
  },
  {
    id: 'dt-dark-mode',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['theming', 'modes'],
    scenario:
      'Sensible dark-mode token strategy?',
    choices: [
      'Keep semantic names stable; swap the primitive (or semantic) values under a dark theme layer',
      'Rename every token to `dark-*` inside components',
      'Hard-code `#000` in each component with `if (dark)`',
      'Ship two completely forked component libraries forever',
    ],
    correctIndex: 0,
    explanation:
      'Modes change values, not the semantic API components consume.',
  },
  {
    id: 'dt-prefers-color-scheme',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['theming', 'a11y'],
    scenario:
      '`prefers-color-scheme` is useful to…',
    choices: [
      'Respect OS light/dark preference as a default theme signal',
      'Replace contrast requirements',
      'Encrypt color tokens',
      'Force high density mode',
    ],
    correctIndex: 0,
    explanation:
      'System preference is a strong default; still offer an explicit user override.',
  },
  {
    id: 'dt-multi-brand',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['theming', 'brands'],
    scenario:
      'Multi-brand white-label UI with one component set works when…',
    choices: [
      'Components consume semantic tokens; each brand supplies a token theme pack',
      'Each brand forks every component file',
      'Brand colors are only in marketing PDFs',
      'You avoid CSS variables for portability',
    ],
    correctIndex: 0,
    explanation:
      'Brand packs swap themes; components stay brand-agnostic.',
  },
  {
    id: 'dt-dtcg',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['format', 'tooling'],
    scenario:
      'Design Tokens Community Group (DTCG) format aims to…',
    choices: [
      'Standardize token interchange (JSON) across tools and platforms',
      'Replace CSS with JSON in browsers natively without build steps',
      'Define HTTP status codes',
      'Ban semantic tokens',
    ],
    correctIndex: 0,
    explanation:
      'A shared schema helps design ↔ eng pipelines stay aligned.',
  },
  {
    id: 'dt-style-dictionary',
    track: 'design-tokens',
    difficulty: 'senior',
    topics: ['tooling'],
    scenario:
      'Style Dictionary (and similar) typically…',
    choices: [
      'Transform token source files into platform outputs (CSS, iOS, Android, JS…)',
      'Render React components in Figma',
      'Replace ESLint',
      'Manage Kubernetes themes',
    ],
    correctIndex: 0,
    explanation:
      'Build-time transforms keep one source, many targets.',
  },
  {
    id: 'dt-spacing-scale',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['spacing'],
    scenario:
      'A spacing scale like 4/8/12/16… exists to…',
    choices: [
      'Constrain layout rhythm and reduce one-off magic numbers',
      'Maximize unique pixel values for every margin',
      'Replace flexbox',
      'Encode z-index only',
    ],
    correctIndex: 0,
    explanation:
      'Scales create consistency and faster design/dev decisions.',
  },
  {
    id: 'dt-type-tokens',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['typography'],
    scenario:
      'Typography tokens often include…',
    choices: [
      'Font family, size, line-height, weight, letter-spacing (sometimes as composite text styles)',
      'Only hex colors',
      'Only border-radius',
      'Only animation easing',
    ],
    correctIndex: 0,
    explanation:
      'Type systems are tokenized as scales and/or composite styles.',
  },
  {
    id: 'dt-elevation',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['elevation'],
    scenario:
      'Elevation/shadow tokens help theming because…',
    choices: [
      'Surfaces can raise consistently; dark themes often need different shadow strategies',
      'Shadows are illegal in dark mode',
      'Elevation replaces semantic color',
      'z-index must equal blur radius',
    ],
    correctIndex: 0,
    explanation:
      'Light/dark and density modes may remap elevation differently.',
  },
  {
    id: 'dt-radius-motion',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['shape', 'motion'],
    scenario:
      'Besides color/space/type, mature token sets often include…',
    choices: [
      'Radius, border width, motion duration/easing, opacity, z-index scales',
      'Only company logos as base64',
      'Only breakpoint names with no values',
      'Only npm versions',
    ],
    correctIndex: 0,
    explanation:
      'Visual language spans shape and motion, not only color.',
  },
  {
    id: 'dt-contrast',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['a11y'],
    scenario:
      'Theming pitfall with brand colors?',
    choices: [
      'Semantic text/background pairs fail WCAG contrast in some modes',
      'Contrast never matters for UI text',
      'Tokens automatically guarantee AAA always',
      'Dark mode removes contrast requirements',
    ],
    correctIndex: 0,
    explanation:
      'Validate token pairs per theme; don’t assume brand hex is accessible on every surface.',
  },
  {
    id: 'dt-oklch',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['color'],
    scenario:
      'Why teams move brand ramps toward `oklch()` (or similar)?',
    choices: [
      'More predictable perceptual lightness/chroma when generating themes and ramps',
      'It disables CSS variables',
      'It is required for CSS Grid',
      'Browsers reject hex forever',
    ],
    correctIndex: 0,
    explanation:
      'Perceptual spaces improve ramp generation and theme math versus naive RGB tweaks.',
  },
  {
    id: 'dt-color-mix',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['color', 'css'],
    scenario:
      '`color-mix(in oklch, var(--brand) 80%, white)` is useful to…',
    choices: [
      'Derive hover/surface tints from tokens without hand-maintaining every shade',
      'Mix HTTP headers',
      'Compile TypeScript',
      'Create Service Workers',
    ],
    correctIndex: 0,
    explanation:
      'CSS color functions can extend token systems at use-site carefully.',
  },
  {
    id: 'dt-hardcode-smell',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['process'],
    scenario:
      'A PR hard-codes `#3B82F6` inside a Button. Review feedback?',
    choices: [
      'Use semantic/component tokens (e.g. `--button-bg-primary`) instead of raw paint',
      'Hard-coding is preferred for tree-shaking colors',
      'Hex in components improves a11y automatically',
      'Tokens are only for Figma, never code',
    ],
    correctIndex: 0,
    explanation:
      'Raw values in components bypass the system and break themes.',
  },
  {
    id: 'dt-breaking-semantic',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['api-design'],
    scenario:
      'Renaming `color.text.primary` → `color.text.main` across a DS is…',
    choices: [
      'A breaking token API change for all consumers — needs migration/versioning',
      'Always safe with no communication',
      'Impossible if using CSS variables',
      'Only a Figma concern',
    ],
    correctIndex: 0,
    explanation:
      'Token names are a public contract like any API.',
  },
  {
    id: 'dt-density',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['density'],
    scenario:
      'Compact/comfortable density modes usually remap…',
    choices: [
      'Spacing, control heights, and sometimes type — via a density theme layer',
      'Only the domain name',
      'Only HTTP status colors',
      'JavaScript bundle names',
    ],
    correctIndex: 0,
    explanation:
      'Density is another axis of theming, parallel to color mode.',
  },
  {
    id: 'dt-core-vs-alias-files',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['architecture'],
    scenario:
      'Sensible file split in token source?',
    choices: [
      'Primitives / semantic / component (and themes/modes) as separate layers',
      'One 10k-line component with all hex inline',
      'Tokens only inside each feature folder duplicated',
      'No JSON/YAML — only screenshots',
    ],
    correctIndex: 0,
    explanation:
      'Layered sources mirror the token taxonomy and keep themes maintainable.',
  },
  {
    id: 'dt-runtime-vs-build',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['delivery'],
    scenario:
      'Build-time token CSS vs runtime JS theme objects — trade-off?',
    choices: [
      'CSS variables: cascade + cheap switches; JS objects: easier programmatic access, more wiring',
      'JS objects cannot theme SPAs',
      'CSS variables cannot do dark mode',
      'Build-time CSS forbids multi-brand',
    ],
    correctIndex: 0,
    explanation:
      'Many systems use both: generated CSS vars + typed JS maps.',
  },
  {
    id: 'dt-typed-tokens',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['typescript'],
    scenario:
      'Generating TypeScript types from token names helps…',
    choices: [
      'Catch invalid token references at compile time in styled code',
      'Encrypt tokens',
      'Replace ESLint a11y rules',
      'Remove the need for CSS',
    ],
    correctIndex: 0,
    explanation:
      'Typed token keys turn theme misuse into build errors.',
  },
  {
    id: 'dt-figma-sync',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['design-ops'],
    scenario:
      'Design ↔ code drift is reduced when…',
    choices: [
      'Tokens are the shared contract exported/synced from a single source (or bidirectional pipeline)',
      'Designers only use screenshots as the source of truth forever',
      'Engineers invent new blues weekly without docs',
      'Figma variables are never published',
    ],
    correctIndex: 0,
    explanation:
      'Ops discipline matters as much as the token schema.',
  },
  {
    id: 'dt-semantic-not-component',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['tiers'],
    scenario:
      'When should you avoid jumping straight to component tokens?',
    choices: [
      'When a decision is shared across many components — prefer semantic tokens first',
      'Never use semantic tokens',
      'Component tokens must always duplicate primitives 1:1 without aliases',
      'Only use component tokens for spacing',
    ],
    correctIndex: 0,
    explanation:
      'Promote to component tokens when components need independent theming levers.',
  },
  {
    id: 'dt-state-tokens',
    track: 'design-tokens',
    difficulty: 'senior',
    topics: ['states'],
    scenario:
      'Hover/focus/disabled colors are best expressed as…',
    choices: [
      'State-aware semantic or component tokens (`color.action.primary.hover`)',
      'Random opacity in each component with no names',
      'Only browser defaults forever',
      'Inline comments in Figma',
    ],
    correctIndex: 0,
    explanation:
      'States are part of the token contract for interactive UI.',
  },
  {
    id: 'dt-focus-ring',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['a11y', 'states'],
    scenario:
      'Focus rings in a token system should…',
    choices: [
      'Be explicit tokens that meet contrast/visibility — not removed in themes for aesthetics',
      'Be disabled in dark mode for minimalism',
      'Use `outline: none` globally without replacement',
      'Only appear on mouse hover',
    ],
    correctIndex: 0,
    explanation:
      'Accessible focus is a theming requirement, not optional decoration.',
  },
  {
    id: 'dt-z-index-scale',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['z-index'],
    scenario:
      'A z-index token scale prevents…',
    choices: [
      '`z-index: 9999` wars — layers get named roles (dropdown, modal, toast)',
      'All stacking context bugs forever automatically',
      'The need for positioning',
      'CSS cascade',
    ],
    correctIndex: 0,
    explanation:
      'Named layers beat magic numbers fighting each other.',
  },
  {
    id: 'dt-breakpoint-tokens',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['layout'],
    scenario:
      'Breakpoint tokens are valuable when…',
    choices: [
      'Layout tools/CSS share the same named widths instead of drifting media queries',
      'You only ever support one phone width',
      'Breakpoints belong only in JS and never CSS',
      'Tokens cannot express dimensions',
    ],
    correctIndex: 0,
    explanation:
      'Shared breakpoint names keep responsive behavior aligned.',
  },
  {
    id: 'dt-theme-toggle-flash',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['theming', 'ux'],
    scenario:
      'Avoiding light-mode flash before dark theme applies usually needs…',
    choices: [
      'Early theme application (inline script/class on `html` before paint) reading stored preference',
      'Setting theme only after a 3s timeout',
      'Disabling CSS',
      'Using `document.write` in a loop',
    ],
    correctIndex: 0,
    explanation:
      'Apply theme class/vars before first paint to prevent FOUC of the wrong mode.',
  },
  {
    id: 'dt-css-layers-tokens',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['css'],
    scenario:
      'In modern CSS architecture, token files often sit in a low cascade layer so…',
    choices: [
      'Components can override intentionally while defaults remain predictable',
      'Tokens always win over everything including `!important` user styles illegally',
      'Layers delete custom properties',
      'Theming becomes impossible',
    ],
    correctIndex: 0,
    explanation:
      'Cascade layers + tokens clarify priority between reset, tokens, and components.',
  },
  {
    id: 'dt-shadow-dom-tokens',
    track: 'design-tokens',
    difficulty: 'senior',
    topics: ['web-components'],
    scenario:
      'Theming Web Components with Shadow DOM typically uses…',
    choices: [
      'CSS custom properties that pierce into shadow trees as inheritable values',
      'Global element selectors from the parent that always pierce closed shadows',
      'Only `::part` with no variables ever',
      'Tokens cannot theme shadow DOM',
    ],
    correctIndex: 0,
    explanation:
      'Custom properties are the standard theming bridge into shadow roots; `::part` exposes surfaces.',
  },
  {
    id: 'dt-part-theme',
    track: 'design-tokens',
    difficulty: 'senior',
    topics: ['web-components'],
    scenario:
      '`::part` complements tokens by…',
    choices: [
      'Exposing named internals for styled hooks while tokens still supply values',
      'Replacing accessibility roles',
      'Disabling encapsulation entirely',
      'Compiling JSON tokens at runtime in the browser GPU',
    ],
    correctIndex: 0,
    explanation:
      'Parts are styling hooks; tokens remain the value system.',
  },
  {
    id: 'dt-semantic-feedback',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['semantics'],
    scenario:
      '`color.feedback.danger` should mean…',
    choices: [
      'Danger/error intent — mapped per theme, not “whatever red marketing likes today” inlined',
      'A random accent unrelated to meaning',
      'Only charts',
      'HTTP 500 pages exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Semantic feedback colors keep meaning stable across brands/modes.',
  },
  {
    id: 'dt-chart-tokens',
    track: 'design-tokens',
    difficulty: 'senior',
    topics: ['data-viz'],
    scenario:
      'Data-viz palettes in token systems should consider…',
    choices: [
      'Colorblind-safe sequential/diverging sets separate from brand UI accents',
      'Using only pure red/green for all series always',
      'Animating every point with `alert()`',
      'No tokens — hard-code per chart',
    ],
    correctIndex: 0,
    explanation:
      'Chart tokens are their own accessibility-sensitive vocabulary.',
  },
  {
    id: 'dt-motion-reduce',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['motion', 'a11y'],
    scenario:
      '`prefers-reduced-motion` should connect to tokens by…',
    choices: [
      'Short-circuiting motion duration tokens to near-zero / disabling non-essential motion',
      'Ignoring user preference for brand flair',
      'Replacing all color tokens',
      'Removing focus rings',
    ],
    correctIndex: 0,
    explanation:
      'Motion tokens need an accessibility mode, just like color modes.',
  },
  {
    id: 'dt-theme-contract-test',
    track: 'design-tokens',
    difficulty: 'senior',
    topics: ['testing'],
    scenario:
      'How do teams regression-test themes?',
    choices: [
      'Contrast checks, visual snapshots per theme, and lint rules banning raw values',
      'Only manual vibes on one laptop',
      'Never test dark mode',
      'Delete Storybook',
    ],
    correctIndex: 0,
    explanation:
      'Automated guards keep token discipline from rotting.',
  },
  {
    id: 'dt-token-lint',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['process'],
    scenario:
      'Stylelint rules that forbid hex in component CSS exist to…',
    choices: [
      'Push authors toward token variables and catch accidental hard-coding',
      'Make CSS illegal',
      'Improve gzip of HTML',
      'Replace design critique',
    ],
    correctIndex: 0,
    explanation:
      'Linting encodes design-system law in CI.',
  },
  {
    id: 'dt-fallback-vars',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['css'],
    scenario:
      '`color: var(--text-primary, #111)` provides…',
    choices: [
      'A fallback if the custom property is missing — useful for resilience, not a substitute for shipping tokens',
      'A way to bypass CSP',
      'Automatic dark mode',
      'Higher specificity than `!important`',
    ],
    correctIndex: 0,
    explanation:
      'Fallbacks help; the real theme should still define the variable.',
  },
  {
    id: 'dt-relative-color',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['color', 'css'],
    scenario:
      'Relative color syntax can help token systems by…',
    choices: [
      'Deriving variants from a base token color in CSS when supported',
      'Replacing semantic naming',
      'Working only in Internet Explorer',
      'Storing tokens in `localStorage` automatically',
    ],
    correctIndex: 0,
    explanation:
      'Modern CSS can compute theme derivatives — with progressive enhancement.',
  },
  {
    id: 'dt-brand-on-semantic',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['brands'],
    scenario:
      'Partner brand needs a different primary action color. Correct layer to change?',
    choices: [
      'Brand theme’s mapping for `color.action.primary` (and dependents) — not Button internals',
      'Fork Button and hard-code hex',
      'Change primitive `blue.600` globally without review',
      'Edit production DB rows for CSS',
    ],
    correctIndex: 0,
    explanation:
      'Theme packs remap semantics; components keep consuming stable names.',
  },
  {
    id: 'dt-primitive-refactor',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['primitives'],
    scenario:
      'Changing a primitive used by many semantics requires…',
    choices: [
      'Impact analysis across themes — primitives are high-leverage, high-blast-radius',
      'No review because primitives are private forever',
      'Only a Figma comment',
      'Changing the primitive name in one component',
    ],
    correctIndex: 0,
    explanation:
      'Primitives sit at the bottom of the alias graph — edit carefully.',
  },
  {
    id: 'dt-surface-hierarchy',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['semantics'],
    scenario:
      '`surface.default`, `surface.subtle`, `surface.raised` encode…',
    choices: [
      'Background hierarchy for layout chrome — themes map them to concrete colors',
      'HTTP cache layers',
      'Worker thread priorities',
      'Git branch names',
    ],
    correctIndex: 0,
    explanation:
      'Surface tokens structure UI depth independent of exact paints.',
  },
  {
    id: 'dt-border-subtle',
    track: 'design-tokens',
    difficulty: 'senior',
    topics: ['semantics'],
    scenario:
      'Why have `border.subtle` instead of reusing `text.muted` for borders?',
    choices: [
      'Borders and text have different contrast needs; separate semantics avoid muddy coupling',
      'One token must style everything',
      'Borders cannot use custom properties',
      'Text tokens cannot be colors',
    ],
    correctIndex: 0,
    explanation:
      'Separate intents prevent accidental a11y and visual regressions.',
  },
  {
    id: 'dt-theme-provider',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['react', 'architecture'],
    scenario:
      'In React-like trees, a ThemeProvider usually…',
    choices: [
      'Supplies theme context and/or sets DOM theme attributes/CSS variables for descendants',
      'Compiles CSS in the GPU',
      'Replaces routing',
      'Disables hooks',
    ],
    correctIndex: 0,
    explanation:
      'Providers bridge JS theme state and CSS variable scopes.',
  },
  {
    id: 'dt-angular-theme',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['angular'],
    scenario:
      'Angular Material theming historically emphasized…',
    choices: [
      'Palettes/typography/density consumed by components — align custom tokens with the same ideas',
      'No theming APIs at all',
      'Only inline styles in AppComponent',
      'Themes stored exclusively in NgRx without CSS',
    ],
    correctIndex: 0,
    explanation:
      'Framework libraries encode token-like theming; map your DS to those seams.',
  },
  {
    id: 'dt-documentation',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['design-ops'],
    scenario:
      'Token docs should show…',
    choices: [
      'Name, value per theme, aliases, and usage guidance/do-donts',
      'Only hex lists without names',
      'Only internal Slack jokes',
      'Nothing — discover via grep',
    ],
    correctIndex: 0,
    explanation:
      'Discoverability keeps tokens used correctly.',
  },
  {
    id: 'dt-deprecation',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['api-design'],
    scenario:
      'Deprecating a token cleanly involves…',
    choices: [
      'Mark deprecated, provide alias to the replacement, communicate, then remove in a major',
      'Delete overnight with no alias',
      'Reuse the name for an unrelated concept immediately',
      'Hide the token but keep silent breakages',
    ],
    correctIndex: 0,
    explanation:
      'Token churn needs the same care as public APIs.',
  },
  {
    id: 'dt-rtl-spacing',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['i18n'],
    scenario:
      'Logical properties (`margin-inline-start`) relate to tokens how?',
    choices: [
      'Spacing tokens map cleanly to logical sides so themes work in LTR/RTL',
      'Tokens forbid RTL',
      'Physical `margin-left` tokens are required for i18n',
      'RTL only affects font files',
    ],
    correctIndex: 0,
    explanation:
      'Pair tokens with logical CSS for international layouts.',
  },
  {
    id: 'dt-high-contrast',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['a11y', 'modes'],
    scenario:
      'Forced colors / high-contrast modes imply…',
    choices: [
      'Themes should not rely only on delicate low-contrast chrome; test system contrast modes',
      'You can ignore OS accessibility color settings',
      'Tokens are disabled by the OS always',
      'Only SVG is affected',
    ],
    correctIndex: 0,
    explanation:
      'Real user environments include forced-colors — design tokens must cope.',
  },
  {
    id: 'dt-performance',
    track: 'design-tokens',
    difficulty: 'mid',
    topics: ['performance'],
    scenario:
      'Huge inline theme objects mutated every render can…',
    choices: [
      'Cause unnecessary style recalculation — prefer stable CSS variables / memoized theme refs',
      'Speed up LCP always',
      'Eliminate layout',
      'Be free at any scale',
    ],
    correctIndex: 0,
    explanation:
      'Theme application should be cheap and infrequent.',
  },
  {
    id: 'dt-ssr-theme',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['ssr', 'theming'],
    scenario:
      'SSR + user theme preference requires care to…',
    choices: [
      'Emit the correct theme class/vars on the server HTML to match the client and avoid mismatch/flash',
      'Only theme after hydration with no server hint',
      'Ban SSG for all marketing sites',
      'Store theme exclusively in `sessionStorage` without SSR reads',
    ],
    correctIndex: 0,
    explanation:
      'Theme is part of first paint — align server and client.',
  },
  {
    id: 'dt-summary',
    track: 'design-tokens',
    difficulty: 'junior',
    topics: ['principles'],
    scenario:
      'Best one-line summary of tokens + theming?',
    choices: [
      'Name intents, alias values by theme, consume tokens in UI — never scatter raw design values',
      'Put hex in every component for clarity',
      'Themes are only dark mode toggles with no system',
      'Design systems cannot ship on the web',
    ],
    correctIndex: 0,
    explanation:
      'Intent → theme values → components is the core loop.',
  },
];
