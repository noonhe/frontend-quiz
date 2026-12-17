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
];
