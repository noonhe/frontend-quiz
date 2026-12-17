import type { Question } from '../../lib/types';

/** Extra Angular scenarios to reach ≥50 on the angular track. */
export const angularExtra: Question[] = [
  {
    id: 'ng-output-emitter',
    track: 'angular',
    difficulty: 'mid',
    topics: ['outputs', 'components'],
    scenario:
      'A presentational list must notify the parent when a row is selected without coupling to a service. API?',
    choices: [
      '`output()` / `@Output() EventEmitter` for child→parent events',
      'Parent polls child fields every millisecond',
      'Write to `window.selected`',
      'Only NgRx can communicate parent/child',
    ],
    correctIndex: 0,
    explanation:
      'Outputs are the standard child-to-parent notification mechanism.',
  },
  {
    id: 'ng-model-input-pair',
    track: 'angular',
    difficulty: 'senior',
    topics: ['two-way-binding', 'signals'],
    scenario:
      'You want banana-in-a-box `[(value)]` with signal-based APIs. Modern pairing?',
    choices: [
      '`model()` input or classic `@Input` + `@Output` `valueChange` naming convention',
      'Two-way binding requires jQuery',
      'Only `ngModel` on services works',
      'Signals forbid two-way patterns',
    ],
    correctIndex: 0,
    explanation:
      '`model()` or Input/Output `x`/`xChange` enables `[(x)]`.',
  },
  {
    id: 'ng-computed-filter',
    track: 'angular',
    difficulty: 'mid',
    topics: ['signals', 'computed'],
    scenario:
      '`query` and `items` signals drive a filtered list. Where should filtering live for efficiency?',
    choices: [
      'A `computed(() => items().filter(...))` depending on both signals',
      'Filter inside the template with a heavy pure pipe called 60fps manually',
      'Duplicate filtered arrays into `localStorage`',
      'Only effects may derive lists',
    ],
    correctIndex: 0,
    explanation:
      '`computed` memoizes derived state from signal dependencies.',
  },
  {
    id: 'ng-effect-cleanup',
    track: 'angular',
    difficulty: 'mid',
    topics: ['signals', 'effects'],
    scenario:
      'An `effect` registers a DOM listener when a signal changes. How do you avoid leaking listeners?',
    choices: [
      'Use the effect cleanup callback (`onCleanup`) to remove listeners',
      'Effects never re-run, so leaks are impossible',
      'Only `ngOnDestroy` can clean signal effects',
      'Leave listeners; Zone.js removes them',
    ],
    correctIndex: 0,
    explanation:
      'Effect cleanups run before re-execution and on destroy.',
  },
  {
    id: 'ng-route-params-signal',
    track: 'angular',
    difficulty: 'mid',
    topics: ['routing', 'signals'],
    scenario:
      'You need reactive access to `:id` from the route in a modern component. Comfortable approach?',
    choices: [
      '`toSignal(this.route.paramMap)` or router signal APIs / `input` binds from route where configured',
      'Read `window.location` in the constructor only once',
      'Hardcode ids in the template',
      'Route params are not observable',
    ],
    correctIndex: 0,
    explanation:
      'Bridge router observables to signals or use router signal helpers for reactivity.',
  },
  {
    id: 'ng-canactivate-fn',
    track: 'angular',
    difficulty: 'senior',
    topics: ['routing', 'guards'],
    scenario:
      'Only authenticated users may open `/billing`. Preferred modern guard style?',
    choices: [
      'Functional `CanActivateFn` registered on the route',
      'Check auth inside CSS',
      'Class guards are mandatory forever; functions are illegal',
      'Hide the link only — URL access is enough security',
    ],
    correctIndex: 0,
    explanation:
      'Functional guards are the standalone-era default for route protection.',
  },
  {
    id: 'ng-http-resource',
    track: 'angular',
    difficulty: 'senior',
    topics: ['http', 'signals'],
    scenario:
      'You want request state as signals (value/error/loading) with less RxJS boilerplate for a simple GET. Direction in recent Angular?',
    choices: [
      'Experimental/resource-style HTTP signal APIs or still `HttpClient` + `toSignal`/`async` depending on version — avoid reinventing loading flags ad hoc',
      'Only raw `XMLHttpRequest` in components',
      'NgRx is required for every GET',
      'Signals cannot represent async status',
    ],
    correctIndex: 0,
    explanation:
      'Angular is moving toward signal-friendly async primitives while HttpClient remains core.',
  },
  {
    id: 'ng-interceptors-order',
    track: 'angular',
    difficulty: 'senior',
    topics: ['http', 'interceptors'],
    scenario:
      'Auth interceptor must run before a logging interceptor that should see the Authorization header. What matters?',
    choices: [
      'Registration order in `withInterceptors([...])` — earlier interceptors wrap outward/inward consistently as documented',
      'Order never matters for interceptors',
      'Interceptors run in random order each request',
      'Only one interceptor may exist per app',
    ],
    correctIndex: 0,
    explanation:
      'Interceptor order determines request/response pipeline sequencing.',
  },
  {
    id: 'ng-form-array',
    track: 'angular',
    difficulty: 'mid',
    topics: ['forms'],
    scenario:
      'A dynamic “add passenger” form grows fields at runtime. Which reactive forms structure?',
    choices: [
      '`FormArray` of passenger `FormGroup`s',
      'Only template-driven `ngModel` on a string',
      '`FormControl` cannot scale to lists',
      'One `FormGroup` with numbered keys and no array helpers',
    ],
    correctIndex: 0,
    explanation:
      '`FormArray` models variable-length control collections.',
  },
  {
    id: 'ng-validators-async',
    track: 'angular',
    difficulty: 'senior',
    topics: ['forms', 'validation'],
    scenario:
      'Username uniqueness must hit an API while typing. Form feature?',
    choices: [
      'Async validators on the `FormControl` returning Observable/Promise of errors',
      'Only sync validators can run',
      'Validate exclusively in the submit button label',
      'HTTP inside `valueChanges` without marking control errors',
    ],
    correctIndex: 0,
    explanation:
      'Async validators integrate pending/error state into the control status.',
  },
  {
    id: 'ng-pipe-pure',
    track: 'angular',
    difficulty: 'junior',
    topics: ['pipes', 'performance'],
    scenario:
      'A pipe formats large arrays and runs too often. Default pipe purity implication?',
    choices: [
      'Pure pipes re-run when input references change — impure pipes run much more often and need caution',
      'All pipes run every CD cycle always',
      'Pipes cannot be impure',
      'Purity only affects SSR',
    ],
    correctIndex: 0,
    explanation:
      'Prefer pure pipes; impure ones are expensive under change detection.',
  },
  {
    id: 'ng-structural-dir',
    track: 'angular',
    difficulty: 'mid',
    topics: ['directives'],
    scenario:
      'You need a custom `*appUnless` opposite of `*ngIf`. What kind of directive?',
    choices: [
      'A structural directive using `ViewContainerRef` + `TemplateRef`',
      'An attribute directive only changing CSS',
      'A pipe named `unless`',
      'A route guard',
    ],
    correctIndex: 0,
    explanation:
      'Structural directives add/remove views via embedded templates.',
  },
  {
    id: 'ng-host-directives',
    track: 'angular',
    difficulty: 'mid',
    topics: ['directives', 'composition'],
    scenario:
      'Several components share the same host class binding behavior. Angular 15+ composition tool?',
    choices: [
      '`hostDirectives` to attach directive behavior to a component host',
      'Copy-paste host bindings only — no composition API',
      'Inherit components via classical diamond inheritance required',
      'Mixins in CSS modules replace hostDirectives',
    ],
    correctIndex: 0,
    explanation:
      '`hostDirectives` enables directive composition without deep inheritance.',
  },
  {
    id: 'ng-di-optional',
    track: 'angular',
    difficulty: 'senior',
    topics: ['dependency-injection'],
    scenario:
      'A service dependency may be absent in some embeddings. How do you inject optionally?',
    choices: [
      '`inject(Service, { optional: true })` or `@Optional()` — handle `null`',
      'Omit the provider and hope for a crash always',
      '`optional` services are created implicitly',
      'Use `any` instead of DI',
    ],
    correctIndex: 0,
    explanation:
      'Optional injection avoids hard failures when providers are missing.',
  },
  {
    id: 'ng-di-skipself',
    track: 'angular',
    difficulty: 'mid',
    topics: ['dependency-injection'],
    scenario:
      'A component provides `Logger` but a child should use the parent injector’s Logger, not its own. Flag?',
    choices: [
      '`skipSelf: true` on `inject` / `@SkipSelf()`',
      '`@Self()` skips parents',
      '`providedIn: "any"` on the child',
      'Impossible — nearest provider always wins with no modifiers',
    ],
    correctIndex: 0,
    explanation:
      '`SkipSelf` starts resolution from the parent injector.',
  },
  {
    id: 'ng-control-value-accessor',
    track: 'angular',
    difficulty: 'mid',
    topics: ['forms', 'cva'],
    scenario:
      'A custom date picker must work with reactive forms `formControlName`. Interface to implement?',
    choices: [
      '`ControlValueAccessor` bridging writeValue/onChange/onTouched',
      '`AsyncValidator` only',
      '`HttpInterceptor`',
      '`CanDeactivate`',
    ],
    correctIndex: 0,
    explanation:
      'CVAs make custom widgets first-class form controls.',
  },
  {
    id: 'ng-router-outlet',
    track: 'angular',
    difficulty: 'junior',
    topics: ['routing'],
    scenario:
      'Secondary routes should open a side panel without replacing the primary page. Feature?',
    choices: [
      'Named `router-outlet` + auxiliary routes',
      'Two `bootstrapApplication` calls',
      'Only query params can model side panels',
      'iframes inside `router-outlet`',
    ],
    correctIndex: 0,
    explanation:
      'Auxiliary routes target named outlets for parallel UI regions.',
  },
  {
    id: 'ng-preloading',
    track: 'angular',
    difficulty: 'senior',
    topics: ['routing', 'performance'],
    scenario:
      'Lazy routes should download in the background after initial navigation. Router feature?',
    choices: [
      'A preloading strategy (`PreloadAllModules` or custom `PreloadingStrategy`)',
      'Eagerly import all lazy modules in `main.ts`',
      'Disable lazy loading',
      'Service Workers are required for route preloading',
    ],
    correctIndex: 0,
    explanation:
      'Preloading warms lazy bundles without blocking first paint.',
  },
  {
    id: 'ng-title-strategy',
    track: 'angular',
    difficulty: 'junior',
    topics: ['routing'],
    scenario:
      'Each route should set a document title from route data. Modern hook?',
    choices: [
      'Route `title` property / custom `TitleStrategy`',
      'Only manual `document.title` in every component without router support',
      'Titles require NgRx',
      'Meta titles cannot be dynamic in Angular',
    ],
    correctIndex: 0,
    explanation:
      'Router title support centralizes document title updates.',
  },
  {
    id: 'ng-animation-trigger',
    track: 'angular',
    difficulty: 'mid',
    topics: ['animations'],
    scenario:
      'List rows should animate when entering/leaving. Angular approach?',
    choices: [
      '`@angular/animations` triggers bound in the template (`[@flyInOut]`)',
      'Only CSS without any Angular integration can animate structural changes',
      'Animations require Canvas',
      'Zone.js animates automatically',
    ],
    correctIndex: 0,
    explanation:
      'Angular animations integrate with structural UI changes; CSS alone is also fine for many cases.',
  },
  {
    id: 'ng-ssr-hydration',
    track: 'angular',
    difficulty: 'junior',
    topics: ['ssr', 'hydration'],
    scenario:
      'SSR HTML flickers when the client rebuilds the DOM from scratch. What client step reuses server DOM?',
    choices: [
      'Hydration — attach event listeners/state to existing server-rendered DOM',
      'Delete all server HTML on bootstrap always',
      'SSR cannot be hydrated in Angular',
      'Hydration means caching HTTP only',
    ],
    correctIndex: 0,
    explanation:
      'Hydration improves startup by reusing server markup.',
  },
  {
    id: 'ng-transfer-state',
    track: 'angular',
    difficulty: 'mid',
    topics: ['ssr', 'http'],
    scenario:
      'SSR fetched products; the browser refetches the same API on bootstrap. What helps reuse server data?',
    choices: [
      '`TransferState` (HTTP transfer cache) to pass server responses to the client',
      'Disable HttpClient on the server',
      'Only cookies can transfer JSON',
      'Duplicate fetches are required for hydration',
    ],
    correctIndex: 0,
    explanation:
      'TransferState avoids duplicate HTTP waterfalls after SSR.',
  },
  {
    id: 'ng-ng-template-outlet',
    track: 'angular',
    difficulty: 'mid',
    topics: ['templates'],
    scenario:
      'You reuse the same template block in multiple places with different context objects. Directive?',
    choices: [
      '`*ngTemplateOutlet` / `NgTemplateOutlet` with a context',
      '`*ngIf` cloning templates magically',
      '`innerHTML` of the template source',
      'Only components can reuse UI',
    ],
    correctIndex: 0,
    explanation:
      '`ngTemplateOutlet` stamps a `TemplateRef` with optional context.',
  },
  {
    id: 'ng-content-select',
    track: 'angular',
    difficulty: 'senior',
    topics: ['content-projection'],
    scenario:
      'A card projects header and body into different slots. How?',
    choices: [
      'Multiple `<ng-content select="...">` outlets',
      'One `ng-content` only — slots are impossible',
      'Projection requires iframes',
      '`select` works only on outputs',
    ],
    correctIndex: 0,
    explanation:
      'Attribute/element selectors route projected nodes to slots.',
  },
  {
    id: 'ng-view-encapsulation',
    track: 'angular',
    difficulty: 'mid',
    topics: ['styles', 'encapsulation'],
    scenario:
      'Component CSS accidentally styles global tables. Default Angular behavior you may have disabled?',
    choices: [
      'Emulated view encapsulation scopes styles to the component — `ViewEncapsulation.None` removes that',
      'Angular always injects styles globally with no scoping',
      'Only ShadowDom encapsulation exists',
      'CSS modules are mandatory',
    ],
    correctIndex: 0,
    explanation:
      'Default emulated encapsulation adds host attributes to scope selectors.',
  },
  {
    id: 'ng-change-detector-ref',
    track: 'angular',
    difficulty: 'mid',
    topics: ['change-detection'],
    scenario:
      'You run work outside Angular then need one view update. API?',
    choices: [
      '`ChangeDetectorRef.detectChanges()` / `markForCheck()` depending on strategy',
      '`location.reload()`',
      '`NgZone.onStable` permanently detached',
      'Only signals can trigger CD',
    ],
    correctIndex: 0,
    explanation:
      'CDR APIs imperatively synchronize views when Zone does not.',
  },
  {
    id: 'ng-destroy-ref-effect',
    track: 'angular',
    difficulty: 'junior',
    topics: ['lifecycle', 'di'],
    scenario:
      'Outside a component constructor, you still want cleanup on destroy using DI. Token?',
    choices: [
      '`DestroyRef` with `onDestroy` callbacks',
      '`ApplicationRef` only',
      '`APP_BOOTSTRAP_LISTENER` for components',
      'No DI token exists for destroy',
    ],
    correctIndex: 0,
    explanation:
      '`DestroyRef` exposes lifecycle teardown beyond class methods.',
  },
  {
    id: 'ng-provider-use-factory',
    track: 'angular',
    difficulty: 'junior',
    topics: ['dependency-injection'],
    scenario:
      'A config service needs runtime construction from an injected `APP_BASE_HREF` and env token. Provider style?',
    choices: [
      '`{ provide: X, useFactory: (...deps) => ..., deps: [...] }` or `useFactory` with `inject()`',
      'Only `useValue: null` works for runtime',
      '`useClass` cannot take deps',
      'Factories are banned in standalone',
    ],
    correctIndex: 0,
    explanation:
      'Factories create instances with custom wiring.',
  },
  {
    id: 'ng-multi-provider',
    track: 'angular',
    difficulty: 'mid',
    topics: ['dependency-injection'],
    scenario:
      'Several plugins contribute validators to one token. DI feature?',
    choices: [
      '`multi: true` providers injecting an array of contributions',
      'Overwrite the same token repeatedly — all remain',
      'Only strings can be multi',
      'Multi providers require NgModules exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Multi-providers aggregate many implementations under one token.',
  },
  {
    id: 'ng-testing-tesbed',
    track: 'angular',
    difficulty: 'junior',
    topics: ['testing'],
    scenario:
      'Unit testing a standalone component with a mocked service. Typical harness?',
    choices: [
      '`TestBed.configureTestingModule({ imports: [Component], providers: [...] })` then `createComponent`',
      'Open the real app in production for unit tests',
      'Only e2e can test components',
      'TestBed is deprecated without replacement',
    ],
    correctIndex: 0,
    explanation:
      'TestBed configures a testing module/environment for components.',
  },
  {
    id: 'ng-harness-cdk',
    track: 'angular',
    difficulty: 'mid',
    topics: ['testing'],
    scenario:
      'Component DOM tests are brittle with CSS selectors. Angular Material-style approach?',
    choices: [
      'Component harnesses (CDK testing) abstract interactions',
      'Only XPath in unit tests',
      'Disable encapsulation and query globals',
      'Screenshots as unit assertions only',
    ],
    correctIndex: 0,
    explanation:
      'Harnesses provide stable testing APIs over implementation DOM.',
  },
  {
    id: 'ng-localize',
    track: 'angular',
    difficulty: 'mid',
    topics: ['i18n'],
    scenario:
      'You need compile-time i18n message extraction for multiple locales. Angular tooling path?',
    choices: [
      'Angular i18n (`$localize`, `i18n` attributes) with locale builds / runtime localize',
      'Only hardcode English strings',
      'NgRx stores every translation as actions',
      'CSS `content` for all languages',
    ],
    correctIndex: 0,
    explanation:
      'Angular i18n integrates templates/code with localization pipelines.',
  },
  {
    id: 'ng-security-bypass',
    track: 'angular',
    difficulty: 'mid',
    topics: ['security'],
    scenario:
      'Binding user HTML with `[innerHTML]` still sanitizes. You intentionally trust CMS HTML. What must you do carefully?',
    choices: [
      'Use `DomSanitizer.bypassSecurityTrustHtml` only for truly trusted content',
      'Bypass sanitizer for all user input',
      'Sanitizer cannot be bypassed',
      'Put HTML in `eval`',
    ],
    correctIndex: 0,
    explanation:
      'Bypassing security trusts is powerful and dangerous — reserve for trusted sources.',
  },
  {
    id: 'ng-router-link-active',
    track: 'angular',
    difficulty: 'junior',
    topics: ['routing', 'templates'],
    scenario:
      'Nav links should get an `active` class when their route matches. Directive?',
    choices: [
      '`routerLinkActive` (with options for exact matching)',
      'Manual `location.path` string compares in every link',
      'Only CSS `:visited`',
      '`ngClass` with random booleans',
    ],
    correctIndex: 0,
    explanation:
      '`routerLinkActive` toggles classes based on router state.',
  },
  {
    id: 'ng-app-initializer',
    track: 'angular',
    difficulty: 'senior',
    topics: ['bootstrap', 'di'],
    scenario:
      'Feature flags must load before any route renders. Bootstrap hook?',
    choices: [
      '`provideAppInitializer` / `APP_INITIALIZER` factories that return Promise/Observable',
      'Fetch flags in a pipe only',
      'Hardcode flags after first navigation',
      'Initializers cannot be async',
    ],
    correctIndex: 0,
    explanation:
      'App initializers delay bootstrap until async setup completes.',
  },
  {
    id: 'ng-control-flow-if',
    track: 'angular',
    difficulty: 'junior',
    topics: ['templates', 'control-flow'],
    scenario:
      'You need conditional DOM without `*ngIf` and without leaving an empty comment anchor you must manage. Built-in syntax?',
    choices: [
      '`@if (expr) { ... } @else if (...) { ... } @else { ... }`',
      'Only `hidden` attributes forever',
      '`document.write` in the template',
      '`*ngIf` is the only supported conditional',
    ],
    correctIndex: 0,
    explanation:
      'Built-in `@if` / `@else` is the modern control-flow replacement for `*ngIf`.',
  },
  {
    id: 'ng-control-flow-for',
    track: 'angular',
    difficulty: 'junior',
    topics: ['templates', 'control-flow', 'lists'],
    scenario:
      'Rendering a list with built-in control flow — what is required for efficient reconciliation?',
    choices: [
      '`@for (item of items; track item.id) { ... }` with a stable `track` expression',
      '`@for` without `track` is preferred for performance',
      'Only `*ngFor` can track identity',
      '`track` must be a random `Math.random()` each row',
    ],
    correctIndex: 0,
    explanation:
      '`@for` requires `track` so Angular can move/reuse DOM rows by identity.',
  },
  {
    id: 'ng-control-flow-switch',
    track: 'angular',
    difficulty: 'junior',
    topics: ['templates', 'control-flow'],
    scenario:
      'Status enum should render one of several mutually exclusive blocks. Clearest built-in?',
    choices: [
      '`@switch (status) { @case ("ok") { ... } @default { ... } }`',
      'Nested `*ngIf` only — switch is forbidden',
      'One giant string interpolate of HTML',
      '`@for` over a single status value',
    ],
    correctIndex: 0,
    explanation:
      '`@switch` / `@case` / `@default` express exclusive branches cleanly.',
  },
  {
    id: 'ng-template-let',
    track: 'angular',
    difficulty: 'mid',
    topics: ['templates'],
    scenario:
      'You call an expensive getter twice in the template for label and aria. Modern way to alias once per template pass?',
    choices: [
      '`@let value = expensive();` then reuse `value` in the same view',
      'Duplicate the getter call — Angular always caches getters',
      'Only pipes can alias values',
      'Put the result on `window`',
    ],
    correctIndex: 0,
    explanation:
      '`@let` declares a template-local variable evaluated in that template context.',
  },
  {
    id: 'ng-input-required',
    track: 'angular',
    difficulty: 'junior',
    topics: ['inputs', 'signals'],
    scenario:
      'A standalone card must fail fast if the parent forgets `userId`. Signal input API?',
    choices: [
      '`userId = input.required<string>()` (or `@Input({ required: true })`)',
      'Optional `input()` and hope',
      'Required inputs only work on NgModules',
      'Use `@Output` for required data in',
    ],
    correctIndex: 0,
    explanation:
      '`input.required` / `required: true` enforces mandatory bindings at compile/runtime checks.',
  },
  {
    id: 'ng-input-transform',
    track: 'angular',
    difficulty: 'mid',
    topics: ['inputs'],
    scenario:
      'A boolean `@Input` is written as `<widget disabled>` without `=`. How do you coerce empty attributes to `true`?',
    choices: [
      '`input(false, { transform: booleanAttribute })` or `@Input({ transform: booleanAttribute })`',
      'Transforms are illegal on inputs',
      'Only `ngOnChanges` can coerce',
      'Empty attributes always mean `false`',
    ],
    correctIndex: 0,
    explanation:
      '`booleanAttribute` (and `numberAttribute`) normalize template attribute bindings.',
  },
  {
    id: 'ng-output-fn',
    track: 'angular',
    difficulty: 'junior',
    topics: ['outputs', 'signals'],
    scenario:
      'Modern function-based child→parent event without `@Output()` decorator?',
    choices: [
      '`saved = output<Payload>();` then `this.saved.emit(payload)`',
      'Only EventEmitter fields decorated with `@Output` exist',
      '`output()` returns a DOM EventTarget',
      'Outputs must be BehaviorSubjects',
    ],
    correctIndex: 0,
    explanation:
      '`output()` is the signal-era EventEmitter replacement for components/directives.',
  },
  {
    id: 'ng-linked-signal',
    track: 'angular',
    difficulty: 'senior',
    topics: ['signals'],
    scenario:
      'Local editable draft should reset when a `selectedId` input signal changes, but stay writable in between. API?',
    choices: [
      '`linkedSignal` (or pattern deriving writable state tied to a source signal)',
      'Only `computed` — it is writable',
      '`effect` that assigns without care for write timing',
      'Duplicate state in `localStorage` only',
    ],
    correctIndex: 0,
    explanation:
      '`linkedSignal` creates writable state that re-syncs when its source changes.',
  },
  {
    id: 'ng-resource-api',
    track: 'angular',
    difficulty: 'senior',
    topics: ['signals', 'http', 'async'],
    scenario:
      'You want signal-friendly async load state (`value` / `isLoading` / `error`) driven by a request signal. Angular API?',
    choices: [
      '`resource` / `httpResource` (or `rxResource`) keyed off reactive params',
      'Only nested `subscribe` in constructors',
      '`resource` replaces the Router',
      'Async pipe is removed when resources exist',
    ],
    correctIndex: 0,
    explanation:
      'Resource APIs expose reactive async status integrated with signals.',
  },
  {
    id: 'ng-after-next-render',
    track: 'angular',
    difficulty: 'mid',
    topics: ['lifecycle', 'ssr', 'dom'],
    scenario:
      'You must read layout (`getBoundingClientRect`) after DOM updates, safely with SSR. Prefer?',
    choices: [
      '`afterNextRender` / `afterRender` callbacks (browser-only timing)',
      'Call DOM APIs in the constructor during SSR',
      'Only `setTimeout(0)` in `ngOnInit`',
      '`ngOnChanges` guarantees layout',
    ],
    correctIndex: 0,
    explanation:
      'Render hooks run after render on the browser; avoid SSR DOM access in constructors.',
  },
  {
    id: 'ng-zoneless',
    track: 'angular',
    difficulty: 'senior',
    topics: ['change-detection', 'zone', 'performance'],
    scenario:
      'Team enables zoneless change detection. What primarily notifies Angular to refresh UI?',
    choices: [
      'Explicit signals / async pipe / `ChangeDetectorRef` / event bindings — not Zone.js monkey-patching',
      'Zone.js still patches every `setTimeout` mandatorily',
      'The UI never updates without Zone',
      'Only `location.reload` works zoneless',
    ],
    correctIndex: 0,
    explanation:
      'Zoneless apps rely on signal notifications and framework-aware async, not Zone patches.',
  },
  {
    id: 'ng-take-until-destroyed',
    track: 'angular',
    difficulty: 'mid',
    topics: ['rxjs', 'memory'],
    scenario:
      'Observable subscription in a component should auto-unsubscribe on destroy without a `Subject` boilerplate. Operator/helper?',
    choices: [
      '`takeUntilDestroyed()` (optionally with `DestroyRef`)',
      'Never unsubscribe — GC always does',
      'Only `unsubscribe` in `ngOnDestroy` manually forever',
      '`shareReplay` unsubscribes for you',
    ],
    correctIndex: 0,
    explanation:
      '`takeUntilDestroyed` ties completion to the injection context’s destroy lifecycle.',
  },
  {
    id: 'ng-can-match',
    track: 'angular',
    difficulty: 'mid',
    topics: ['routing', 'guards'],
    scenario:
      'Two routes share the same path pattern but only one should enter the config based on feature flags — before activation. Guard kind?',
    choices: [
      '`CanMatch` / `canMatch` — filters whether the route is even considered',
      '`CanDeactivate` only',
      'Resolvers choose which route exists',
      '`CanMatch` only runs after the component constructs',
    ],
    correctIndex: 0,
    explanation:
      '`canMatch` decides if a route definition is eligible; `canActivate` runs after a match.',
  },
  {
    id: 'ng-component-input-binding',
    track: 'angular',
    difficulty: 'mid',
    topics: ['routing', 'inputs'],
    scenario:
      'Route `:id` and resolver data should bind straight to component inputs without `ActivatedRoute` boilerplate. Router feature?',
    choices: [
      '`withComponentInputBinding()` on `provideRouter`',
      'Only manual `route.snapshot` forever',
      'Input binding requires NgModules',
      'Resolvers cannot feed inputs',
    ],
    correctIndex: 0,
    explanation:
      'Component input binding maps route params/data/query params onto `@Input` / `input()`.',
  },
  {
    id: 'ng-functional-routes',
    track: 'angular',
    difficulty: 'junior',
    topics: ['routing', 'standalone'],
    scenario:
      'Lazy feature without an NgModule `loadChildren`. Modern route shape?',
    choices: [
      '`loadComponent` / `loadChildren` returning `Routes` + standalone components',
      'Lazy loading is impossible without NgModules',
      'Only one route per application',
      '`loadChildren` must return a string path to SystemJS',
    ],
    correctIndex: 0,
    explanation:
      'Standalone routing uses `loadComponent` and functional `loadChildren` route configs.',
  },
  {
    id: 'ng-view-transitions',
    track: 'angular',
    difficulty: 'mid',
    topics: ['routing', 'animations'],
    scenario:
      'You want browser View Transitions API polish on navigations. Angular wiring?',
    choices: [
      '`withViewTransitions()` (and optional CSS/`onViewTransitionCreated` hooks)',
      'View transitions require jQuery',
      'Only enable via `*ngIf`',
      'Angular cannot use the View Transitions API',
    ],
    correctIndex: 0,
    explanation:
      'Router view-transition features integrate the browser transitions API with navigations.',
  },
  {
    id: 'ng-defer-triggers',
    track: 'angular',
    difficulty: 'mid',
    topics: ['defer', 'performance'],
    scenario:
      'Heavy chart should load when scrolled into view, not on first paint. `@defer` trigger?',
    choices: [
      '`@defer (on viewport) { ... }` (optionally `placeholder` / `loading` / `error`)',
      '`@defer` only supports `on immediate`',
      'Viewport defer needs a custom Zone.js plugin',
      'Use `*ngIf="false"` forever',
    ],
    correctIndex: 0,
    explanation:
      '`on viewport` / `on interaction` / `on idle` / `when` control when deferred blocks load.',
  },
  {
    id: 'ng-incremental-hydration',
    track: 'angular',
    difficulty: 'senior',
    topics: ['ssr', 'hydration', 'performance'],
    scenario:
      'SSR page is large; you want to hydrate deferred regions on demand rather than the whole app at once. Direction?',
    choices: [
      'Incremental / deferred hydration with `@defer` hydration triggers',
      'Disable hydration and re-render everything client-only only',
      'Hydration always must be fully eager',
      'Incremental hydration is a CSS-only feature',
    ],
    correctIndex: 0,
    explanation:
      'Deferred/incremental hydration can delay client takeover of deferred blocks.',
  },
  {
    id: 'ng-run-in-injection-context',
    track: 'angular',
    difficulty: 'senior',
    topics: ['di', 'inject'],
    scenario:
      '`inject()` fails in a plain async callback outside a constructor. Fix?',
    choices: [
      'Capture deps earlier, or wrap with `runInInjectionContext(injector, ...)`',
      '`inject()` works anywhere anytime globally',
      'Only use `new Service()`',
      'Disable Ivy',
    ],
    correctIndex: 0,
    explanation:
      '`inject()` needs an active injection context; `runInInjectionContext` restores one.',
  },
  {
    id: 'ng-import-providers-from',
    track: 'angular',
    difficulty: 'mid',
    topics: ['bootstrap', 'di', 'standalone'],
    scenario:
      'Bootstrapping standalone but still need providers from an old `NgModule`. Bridge?',
    choices: [
      '`importProvidersFrom(SomeModule)` inside `bootstrapApplication` / `providers`',
      'You must convert every module before any bootstrap',
      'Standalone forbids all NgModule providers',
      'Copy-paste providers manually with no helper',
    ],
    correctIndex: 0,
    explanation:
      '`importProvidersFrom` extracts providers from modules into standalone apps/routes.',
  },
  {
    id: 'ng-provide-http-fetch',
    track: 'angular',
    difficulty: 'mid',
    topics: ['http', 'ssr'],
    scenario:
      'HttpClient should use Fetch behind the scenes (better SSR/streaming alignment). Provider?',
    choices: [
      '`provideHttpClient(withFetch(), ...)`',
      'Fetch mode is automatic and cannot be configured',
      'Only XHR exists in Angular',
      '`withFetch` disables interceptors permanently',
    ],
    correctIndex: 0,
    explanation:
      '`withFetch()` switches HttpClient’s backend to `fetch`.',
  },
  {
    id: 'ng-http-context',
    track: 'angular',
    difficulty: 'mid',
    topics: ['http', 'interceptors'],
    scenario:
      'One request should skip the auth interceptor without a global flag. Mechanism?',
    choices: [
      '`HttpContext` + `HttpContextToken` checked inside the interceptor',
      'Only duplicate HttpClient subclasses',
      'Query params are the only per-request metadata',
      'Interceptors cannot be conditional',
    ],
    correctIndex: 0,
    explanation:
      'HttpContext tokens pass per-request metadata interceptors can read.',
  },
  {
    id: 'ng-mark-for-check',
    track: 'angular',
    difficulty: 'mid',
    topics: ['change-detection', 'onpush'],
    scenario:
      'OnPush component updates from a non-async-pipe subscription. You need CD on the next cycle without forcing the whole tree now. API?',
    choices: [
      '`ChangeDetectorRef.markForCheck()`',
      '`detectChanges()` is identical to `markForCheck` always',
      'OnPush ignores `markForCheck`',
      'Only `location.reload()`',
    ],
    correctIndex: 0,
    explanation:
      '`markForCheck` flags the path for checking; `detectChanges` runs CD immediately from that view.',
  },
  {
    id: 'ng-run-outside-angular',
    track: 'angular',
    difficulty: 'mid',
    topics: ['zone', 'performance'],
    scenario:
      'High-frequency `mousemove` handler should not trigger change detection every event (Zone present). Pattern?',
    choices: [
      '`NgZone.runOutsideAngular(() => ...)` and re-enter with `ngZone.run` when UI must update',
      'Patch Zone to fire more often',
      'Put mousemove in the template with `()` binding only — Zone ignores it',
      'Disable all event bindings',
    ],
    correctIndex: 0,
    explanation:
      'Running outside Angular avoids CD on noisy events; re-enter when state changes.',
  },
  {
    id: 'ng-is-platform-browser',
    track: 'angular',
    difficulty: 'junior',
    topics: ['ssr', 'platform'],
    scenario:
      'Code touches `window` / `localStorage`. SSR-safe check?',
    choices: [
      '`isPlatformBrowser(inject(PLATFORM_ID))` (or after-render hooks) before using browser APIs',
      'Assume `window` exists during SSR',
      'Only `typeof window` hacks are officially required',
      'SSR forbids all conditionals',
    ],
    correctIndex: 0,
    explanation:
      'Platform checks (or render hooks) prevent browser API use during server render.',
  },
  {
    id: 'ng-meta-title',
    track: 'angular',
    difficulty: 'junior',
    topics: ['routing', 'seo'],
    scenario:
      'Each route should set document title (and maybe meta). Built-in services?',
    choices: [
      '`Title` and `Meta` from `@angular/platform-browser` (often from routers/guards/components)',
      'Only raw `document.title` in SSR-unsafe constructors',
      'Titles require a third-party CMS',
      'Angular cannot change titles',
    ],
    correctIndex: 0,
    explanation:
      '`Title` / `Meta` are the supported APIs; can pair with route `title` / resolvers.',
  },
  {
    id: 'ng-content-vs-container',
    track: 'angular',
    difficulty: 'junior',
    topics: ['content-projection', 'templates'],
    scenario:
      '`ng-content` vs `ng-container` — correct distinction?',
    choices: [
      '`ng-content` projects caller DOM; `ng-container` is a no-DOM grouping element for structural directives',
      'They are aliases',
      '`ng-container` projects parent content',
      '`ng-content` always creates a real HTML element named NG-CONTENT',
    ],
    correctIndex: 0,
    explanation:
      'Projection vs grouping: content in, container as logical wrapper without an extra node.',
  },
  {
    id: 'ng-ng-template',
    track: 'angular',
    difficulty: 'junior',
    topics: ['templates'],
    scenario:
      'You need a reusable template chunk rendered on demand via `NgTemplateOutlet`. Element?',
    choices: [
      '`<ng-template #tpl>...</ng-template>` referenced as a `TemplateRef`',
      '`<template>` HTML alone always wires Angular outlets',
      'Only components can be outlets',
      '`ng-template` renders immediately like a `div`',
    ],
    correctIndex: 0,
    explanation:
      '`ng-template` defines a template that does not render until stamped out.',
  },
  {
    id: 'ng-form-status',
    track: 'angular',
    difficulty: 'mid',
    topics: ['forms', 'rxjs'],
    scenario:
      'Disable Save while the control is mid-async-validation. What do you observe?',
    choices: [
      '`control.status` / `statusChanges` — look for `PENDING` then `VALID`/`INVALID`',
      'Async validators never affect status',
      'Only `valueChanges` emits pending',
      'Forms freeze the UI thread until validation ends',
    ],
    correctIndex: 0,
    explanation:
      'Async validators set `PENDING` until the observable/promise completes.',
  },
  {
    id: 'ng-typed-forms',
    track: 'angular',
    difficulty: 'mid',
    topics: ['forms', 'typescript'],
    scenario:
      'Reactive forms should be strongly typed (`FormControl<string | null>` etc.). Approach?',
    choices: [
      'Typed reactive forms (`NonNullable` options, `FormGroup<{ ... }>` generics)',
      'Untyped `any` controls only — typing unsupported',
      'Types work only with template-driven forms',
      'Disable `strict` to use forms',
    ],
    correctIndex: 0,
    explanation:
      'Angular’s typed forms model controls/groups with generics for safer access.',
  },
  {
    id: 'ng-host-object',
    track: 'angular',
    difficulty: 'mid',
    topics: ['host', 'components'],
    scenario:
      'Prefer binding host class/role in the `@Component` decorator instead of `@HostBinding` sprawl. Feature?',
    choices: [
      '`host: { class: "...", role: "..." , "(click)": "onClick()" }` on the decorator',
      'Host bindings are impossible in decorators',
      'Only global CSS can style host',
      '`host` replaces the need for inputs',
    ],
    correctIndex: 0,
    explanation:
      'The `host` object declaratively binds properties/attributes/events on the host element.',
  },
  {
    id: 'ng-self-decorator',
    track: 'angular',
    difficulty: 'senior',
    topics: ['dependency-injection'],
    scenario:
      'A directive must inject a service only from its own element injector, not ancestors. Visibility modifier?',
    choices: [
      '`@Self()` (fails if missing on this node) — contrast `@SkipSelf` / `@Host` / `@Optional`',
      '`@Self` searches the entire app root first',
      'Only `@Optional` limits lookup',
      'Visibility decorators are removed in Ivy',
    ],
    correctIndex: 0,
    explanation:
      '`@Self` restricts lookup to the current injector; useful for host-provided contracts.',
  },
  {
    id: 'ng-pending-tasks',
    track: 'angular',
    difficulty: 'senior',
    topics: ['ssr', 'hydration', 'async'],
    scenario:
      'Custom async work should keep SSR / stability from completing early (zoneless-friendly). API direction?',
    choices: [
      '`PendingTasks` (or equivalent stability APIs) to mark work until finished',
      'SSR always waits on all `setTimeout` forever',
      'Stability cannot track custom async',
      'Only Zone.js tasks count and cannot be replaced',
    ],
    correctIndex: 0,
    explanation:
      'Pending task APIs contribute to application stability for SSR and testing.',
  },
  {
    id: 'ng-signal-queries',
    track: 'angular',
    difficulty: 'mid',
    topics: ['queries', 'signals'],
    scenario:
      'Modern signal-based queries for children / projected content?',
    choices: [
      '`viewChild` / `viewChildren` / `contentChild` / `contentChildren` signal queries',
      'Only decorator `@ViewChild` exists',
      'Queries cannot be signals',
      'Signal queries return Promises only',
    ],
    correctIndex: 0,
    explanation:
      'Signal query functions are the contemporary alternative to decorator queries.',
  },
  {
    id: 'ng-animations-async',
    track: 'angular',
    difficulty: 'junior',
    topics: ['animations', 'bootstrap'],
    scenario:
      'Reduce unused animation code on first load while still allowing Angular animations later. Provider?',
    choices: [
      '`provideAnimationsAsync()` (lazy animation bundle) vs eager `provideAnimations()`',
      'Animations must always be eager',
      'No provider is needed for `@angular/animations`',
      'Async animations disable all transitions forever',
    ],
    correctIndex: 0,
    explanation:
      '`provideAnimationsAsync` defers loading the animation implementation.',
  },
  {
    id: 'ng-router-params-observable',
    track: 'angular',
    difficulty: 'junior',
    topics: ['routing', 'rxjs'],
    scenario:
      'Same component instance reused across `:id` changes — `snapshot.paramMap` stays stale. Fix?',
    choices: [
      'Subscribe to `paramMap` / `params` observables (or signal-based route inputs)',
      'Snapshots always update on reuse',
      'Force full page reload only',
      'Disable `routerLink`',
    ],
    correctIndex: 0,
    explanation:
      'On reuse, read reactive param streams or input bindings — not a one-time snapshot.',
  },
  {
    id: 'ng-functional-guard-inject',
    track: 'angular',
    difficulty: 'mid',
    topics: ['routing', 'guards', 'di'],
    scenario:
      'Functional `canActivate` needs `AuthService`. How do you get it?',
    choices: [
      'Call `inject(AuthService)` inside the guard function (injection context)',
      'Guards cannot use DI',
      'Only constructor injection on classes works — never `inject`',
      'Import a global singleton hardcoded',
    ],
    correctIndex: 0,
    explanation:
      'Functional guards/resolvers/interceptors run in an injection context for `inject()`.',
  },
  {
    id: 'ng-onpush-async-pipe',
    track: 'angular',
    difficulty: 'mid',
    topics: ['onpush', 'rxjs', 'change-detection'],
    scenario:
      'Why is `async` pipe especially helpful with `ChangeDetectionStrategy.OnPush`?',
    choices: [
      'It marks the view dirty when new values emit, fitting OnPush’s dirty-check rules',
      'Async pipe disables OnPush',
      'OnPush ignores async pipe emissions',
      'Async pipe only works with Default strategy',
    ],
    correctIndex: 0,
    explanation:
      '`async` subscribes and notifies change detection when observables/signals emit.',
  },
  {
    id: 'ng-track-by-fn',
    track: 'angular',
    difficulty: 'junior',
    topics: ['lists', 'performance'],
    scenario:
      'Classic `*ngFor` list reshuffles and blinks inputs. Stabilizer?',
    choices: [
      '`trackBy` function returning a stable id (same idea as `@for` `track`)',
      'Remove all `id`s from data',
      'Wrap every row in `*ngIf="true"`',
      'Disable change detection',
    ],
    correctIndex: 0,
    explanation:
      '`trackBy` / `track` preserve DOM state across collection identity changes.',
  },
  {
    id: 'ng-di-factory-deps',
    track: 'angular',
    difficulty: 'mid',
    topics: ['dependency-injection'],
    scenario:
      '`useFactory` needs `HttpClient` and a config token. How are deps declared?',
    choices: [
      '`deps: [HttpClient, CONFIG]` matching factory parameters (or factory closes over `inject`)',
      'Factories cannot take dependencies',
      'Deps are read from `window`',
      'Only `useClass` supports DI',
    ],
    correctIndex: 0,
    explanation:
      'Factory providers list `deps` or call `inject()` inside an injection context.',
  },
  {
    id: 'ng-environment-providers',
    track: 'angular',
    difficulty: 'senior',
    topics: ['di', 'bootstrap'],
    scenario:
      'Library should register router/http providers only in the application environment injector, not per-component. Wrapper?',
    choices: [
      '`makeEnvironmentProviders(...)` for environment-scoped provider sets',
      'Always provide libraries in every component',
      'Environment providers are only for CSS',
      'Use `providedIn: "any"` exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Environment providers package app-level registrations safely for `bootstrapApplication`/routes.',
  },
  {
    id: 'ng-injector-create',
    track: 'angular',
    difficulty: 'senior',
    topics: ['dependency-injection'],
    scenario:
      'Dynamically create an isolated injector for a portal/modal tree. API?',
    choices: [
      '`Injector.create({ providers, parent })` (or `EnvironmentInjector` APIs) for a child scope',
      'Angular forbids custom injectors',
      'Only one injector exists per tab',
      '`new Service()` replaces injectors',
    ],
    correctIndex: 0,
    explanation:
      'Dynamic injectors let portals/modals get scoped providers under a parent.',
  },
  {
    id: 'ng-output-subscribe-leak',
    track: 'angular',
    difficulty: 'mid',
    topics: ['outputs', 'memory'],
    scenario:
      'Parent does `child.output.subscribe(...)` in code instead of `(output)` template binding. Risk?',
    choices: [
      'Manual subscriptions can leak unless tied to destroy — prefer template bindings or `takeUntilDestroyed`',
      'Programmatic subscribe auto-cleans always',
      'Outputs cannot be subscribed in code',
      'Template bindings leak more than code',
    ],
    correctIndex: 0,
    explanation:
      'Template event bindings are cleaned up with the view; manual subs need lifecycle care.',
  },
  {
    id: 'ng-route-redirect',
    track: 'angular',
    difficulty: 'junior',
    topics: ['routing'],
    scenario:
      'Empty path should send users to `/dashboard`. Route config?',
    choices: [
      '`{ path: "", pathMatch: "full", redirectTo: "dashboard" }`',
      'Only imperative `router.navigate` in `main.ts`',
      'Redirects require a component',
      '`redirectTo` cannot be used with `pathMatch`',
    ],
    correctIndex: 0,
    explanation:
      'Redirect routes use `redirectTo` + usually `pathMatch: "full"` for empty paths.',
  },
  {
    id: 'ng-wildcard-route',
    track: 'angular',
    difficulty: 'junior',
    topics: ['routing'],
    scenario:
      'Unknown URLs should show a Not Found page. Route?',
    choices: [
      '`{ path: "**", component: NotFound }` as the last route',
      'Wildcard must be first',
      'Angular has no wildcard',
      '`**` only works with NgModules',
    ],
    correctIndex: 0,
    explanation:
      'The `**` wildcard catches unmatched URLs; order it last.',
  },
  {
    id: 'ng-provider-use-existing',
    track: 'angular',
    difficulty: 'mid',
    topics: ['dependency-injection'],
    scenario:
      'Alias `OldLogger` token to the same instance as `Logger`. Provider?',
    choices: [
      '`{ provide: OldLogger, useExisting: Logger }`',
      '`useExisting` creates a second instance',
      'Only `useValue: null` aliases',
      'Aliasing requires `multi: true`',
    ],
    correctIndex: 0,
    explanation:
      '`useExisting` maps one token onto another’s already-constructed instance.',
  },
  {
    id: 'ng-attribute-decorator',
    track: 'angular',
    difficulty: 'senior',
    topics: ['di', 'directives'],
    scenario:
      'Inject a static host attribute string (e.g. `type`) into a directive constructor. Decorator?',
    choices: [
      '`@Attribute("type") type: string` (static attribute, not a dynamic binding)',
      '`@Attribute` subscribes to live binding updates like `@Input`',
      'Only `@Input` can read attributes',
      '`@Attribute` is for CSS only',
    ],
    correctIndex: 0,
    explanation:
      '`@Attribute` reads a static attribute once at construction — not a reactive input.',
  },
  {
    id: 'ng-pure-pipe-ref',
    track: 'angular',
    difficulty: 'mid',
    topics: ['pipes', 'change-detection'],
    scenario:
      'Pure pipe doesn’t re-run when you mutate an array in place. Why / fix?',
    choices: [
      'Pure pipes check input identity — mutate immutably or mark impure carefully',
      'Pure pipes always deep-diff arrays',
      'Pipes ignore inputs',
      'Impure pipes are forbidden',
    ],
    correctIndex: 0,
    explanation:
      'Pure pipes re-evaluate on reference changes; in-place mutation won’t invalidate them.',
  },
  {
    id: 'ng-standalone-imports',
    track: 'angular',
    difficulty: 'junior',
    topics: ['standalone', 'components'],
    scenario:
      'Standalone component template uses `NgFor`/`RouterLink`/a pipe. Where are they declared?',
    choices: [
      'In the component’s `imports: [...]` array (or imported standalone directives/pipes)',
      'Global availability without imports',
      'Only in `NgModule.declarations` for standalone',
      'In `styles` metadata',
    ],
    correctIndex: 0,
    explanation:
      'Standalone components must import the directives/pipes/components they use.',
  },
  {
    id: 'ng-content-child-timing',
    track: 'angular',
    difficulty: 'mid',
    topics: ['queries', 'lifecycle'],
    scenario:
      'Why is `@ContentChild` often undefined in the constructor / `ngOnChanges` early on?',
    choices: [
      'Projected content isn’t ready until `ngAfterContentInit` (signal queries also resolve after content init)',
      'Content children exist in the constructor always',
      'Queries only work in `main.ts`',
      'Use `setInterval` to poll forever as best practice',
    ],
    correctIndex: 0,
    explanation:
      'Content queries populate after content initialization — not at construction.',
  },
];
