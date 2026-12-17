import type { Question } from '../lib/types';

export const angularEcosystemQuestions: Question[] = [
  // —— Angular ——
  {
    id: 'ng-inject-fn',
    track: 'angular',
    difficulty: 'senior',
    topics: ['dependency-injection', 'inject'],
    scenario:
      'A standalone component needs `HttpClient` and a custom `AuthService`. The team prefers less constructor boilerplate. What is the modern Angular approach?',
    choices: [
      'Call `inject(HttpClient)` / `inject(AuthService)` in the field initializer or factory context',
      'Read services from `window.ng` at runtime',
      'Only `providedIn: "root"` services can be used; others require NgModules forever',
      'Use `new AuthService()` inside the component',
    ],
    correctIndex: 0,
    explanation:
      '`inject()` works in an injection context (component/directive/service construction, field initializers) and replaces much constructor DI noise.',
  },
  {
    id: 'ng-signals-state',
    track: 'angular',
    difficulty: 'mid',
    topics: ['signals', 'change-detection'],
    scenario:
      'A filter panel updates often. Using a mutable class field + `markForCheck` feels noisy. How do signals help the template stay in sync efficiently?',
    code: `readonly query = signal('');
readonly results = computed(() => this.search(this.query()));`,
    choices: [
      'Signals notify dependents when values change, so templates/computeds update without manually wiring every setter',
      'Signals run exclusively in Web Workers and never update the DOM',
      'You must call `detectChanges()` after every `signal.set`',
      'Signals replace HTTP entirely',
    ],
    correctIndex: 0,
    explanation:
      'Writable signals + `computed` model reactive local state with fine-grained updates.',
  },
  {
    id: 'ng-onchange-vs-signal',
    track: 'angular',
    difficulty: 'junior',
    topics: ['inputs', 'lifecycle'],
    scenario:
      'A presentational component reacts to `@Input() userId` changes by refetching. `ngOnChanges` is verbose. What newer input style simplifies this?',
    choices: [
      'Signal inputs (`input()`) composed with `computed` / `effect` (or `toObservable` when you need RxJS)',
      'Put the fetch in the constructor using the input before it exists',
      'Only `ngDoCheck` can see input changes',
      'Inputs cannot participate in reactivity without NgRx',
    ],
    correctIndex: 0,
    explanation:
      'Signal-based `input()` integrates with the signal graph and reduces `ngOnChanges` ceremony.',
  },
  {
    id: 'ng-onpush-mutation',
    track: 'angular',
    difficulty: 'mid',
    topics: ['change-detection', 'onpush'],
    scenario:
      'A list uses `ChangeDetectionStrategy.OnPush`. The parent does `this.items.push(newItem)` and the view does not update. Why?',
    choices: [
      'OnPush checks when inputs get a new reference (or events/async marks); mutating the same array keeps the old reference',
      'OnPush disables all template updates permanently',
      '`push` is forbidden in TypeScript under OnPush',
      'OnPush only works with NgModules',
    ],
    correctIndex: 0,
    explanation:
      'Treat inputs as immutable: create a new array/object reference when data changes.',
  },
  {
    id: 'ng-async-pipe',
    track: 'angular',
    difficulty: 'junior',
    topics: ['rxjs', 'templates', 'memory'],
    scenario:
      'A component subscribes to `user$` in `ngOnInit` and forgets to unsubscribe; navigating away leaks. What template approach manages the subscription for you?',
    choices: [
      'Use the `async` pipe (`user$ | async`) so Angular subscribes/unsubscribes with the view',
      'Call `subscribe` in the template string',
      'Only `take(1)` in the service constructor is allowed',
      'Memory leaks are impossible in SPAs',
    ],
    correctIndex: 0,
    explanation:
      '`async` pipe ties subscription lifetime to the view. Alternatives: `takeUntilDestroyed()`, explicit teardown.',
  },
  {
    id: 'ng-trackby',
    track: 'angular',
    difficulty: 'junior',
    topics: ['performance', 'lists'],
    scenario:
      'An `@for` / `*ngFor` list re-renders painfully when the array is replaced with equivalent items. What reduces DOM churn?',
    choices: [
      'Provide a stable identity (`track` / `trackBy` by id) so Angular reconciles rows correctly',
      'Remove all CSS from list items',
      'Wrap every row in `NgZone.runOutsideAngular` permanently',
      'Disable change detection for the entire app',
    ],
    correctIndex: 0,
    explanation:
      'Tracking by identity avoids destroying/recreating DOM nodes when references change but ids match.',
  },
  {
    id: 'ng-standalone-route',
    track: 'angular',
    difficulty: 'senior',
    topics: ['routing', 'standalone'],
    scenario:
      'You add a lazy route for a settings page in a standalone app. Which route config pattern loads the feature without an NgModule?',
    choices: [
      '`loadComponent: () => import(...).then(m => m.SettingsPage)` (or `loadChildren` returning routes)',
      '`loadChildren` pointing at a `.css` file',
      'Only `RouterModule.forRoot` inside the component file',
      'Eagerly import every page in `main.ts`',
    ],
    correctIndex: 0,
    explanation:
      'Standalone apps lazy-load components/routes directly via dynamic import APIs.',
  },
  {
    id: 'ng-functional-interceptor',
    track: 'angular',
    difficulty: 'senior',
    topics: ['http', 'interceptors'],
    scenario:
      'Every API call must attach a Bearer token. In a modern standalone bootstrap, what is the preferred registration style?',
    choices: [
      'A functional interceptor with `provideHttpClient(withInterceptors([authInterceptor]))`',
      'Monkey-patch `window.fetch` only — HttpClient ignores tokens otherwise',
      'Put tokens in the template with `{{token}}` on each request URL',
      'Interceptors require Platform Server exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Functional interceptors + `provideHttpClient` are the current DI-friendly pattern.',
  },
  {
    id: 'ng-reactive-forms',
    track: 'angular',
    difficulty: 'senior',
    topics: ['forms', 'validation'],
    scenario:
      'A multi-field checkout form needs cross-field validation (expiry vs today) and typed values. Which forms API fits better than a nest of template refs?',
    choices: [
      'Reactive forms (`FormGroup` / `FormControl`, optionally typed) with validators on the group',
      'Only `[(ngModel)]` without a form model can express cross-field rules cleanly',
      'Validate exclusively in CSS `:invalid`',
      'Store each keystroke in NgRx without a form model',
    ],
    correctIndex: 0,
    explanation:
      'Reactive forms centralize structure, sync validation, and testing for complex flows.',
  },
  {
    id: 'ng-defer',
    track: 'angular',
    difficulty: 'senior',
    topics: ['defer', 'performance'],
    scenario:
      'Below-the-fold charts slow first contentful paint. Angular 17+ offers what template feature to delay that block?',
    choices: [
      '`@defer` (optionally with triggers like `on viewport`) to lazy-render heavy subtrees',
      '`*ngIf="false"` forever',
      'Only moving charts to the server can help',
      '`ng-template` without defer always code-splits',
    ],
    correctIndex: 0,
    explanation:
      'Deferrable views delay creation/download of heavy template sections until a trigger.',
  },
  {
    id: 'ng-optimized-image',
    track: 'angular',
    difficulty: 'mid',
    topics: ['images', 'performance'],
    scenario:
      'Marketing heroes cause layout shift and oversized downloads. Which Angular directive helps with sizing/priority/ngSrc?',
    choices: [
      '`NgOptimizedImage` (`ngSrc`) with width/height or fill and priority for LCP images',
      'Inline 4K base64 for every asset',
      '`background-image` only — Angular forbids `<img>`',
      '`*ngFor` over pixels',
    ],
    correctIndex: 0,
    explanation:
      '`NgOptimizedImage` encourages CLS-safe dimensions and smarter loading hints.',
  },
  {
    id: 'ng-providedin-vs-providers',
    track: 'angular',
    difficulty: 'mid',
    topics: ['dependency-injection', 'scope'],
    scenario:
      'A wizard should get a fresh `WizardStateService` per wizard instance, not a singleton for the whole app. Where do you provide it?',
    choices: [
      'On the wizard component/route `providers` array so each subtree gets its own instance',
      '`providedIn: "root"` always — scope cannot be limited',
      'As a global variable on `window`',
      'Only in `AppModule` imports',
    ],
    correctIndex: 0,
    explanation:
      'Component/route-level `providers` create a local injector scope for feature state.',
  },
  {
    id: 'ng-content-projection',
    track: 'angular',
    difficulty: 'mid',
    topics: ['components', 'content-projection'],
    scenario:
      'A card shell must render caller-provided header/body markup. What API projects that content?',
    choices: [
      'Content projection with `<ng-content>` (optionally `select` for multiple slots)',
      'Only `@Input() template: string` with `innerHTML`',
      'Services returning HTML strings',
      'CSS `::part` without Angular APIs',
    ],
    correctIndex: 0,
    explanation:
      '`<ng-content>` is the standard composition mechanism for reusable shells.',
  },
  {
    id: 'ng-host-binding',
    track: 'angular',
    difficulty: 'senior',
    topics: ['directives', 'host'],
    scenario:
      'A directive should toggle a class on the host when an input is true. Preferable modern approach?',
    choices: [
      '`host: { "[class.active]": "isActive()" }` in the `@Directive`/`@Component` decorator (or `hostDirectives`)',
      'Document.querySelector in `setInterval`',
      'Require consumers to copy-paste the class manually forever',
      'Only global stylesheets can style hosts',
    ],
    correctIndex: 0,
    explanation:
      'Host bindings keep host class/style/attribute sync declarative and testable.',
  },
  {
    id: 'ng-resolver-guard',
    track: 'angular',
    difficulty: 'mid',
    topics: ['routing', 'guards'],
    scenario:
      'Users open `/orders/:id` before data exists; the page flickers empty. Besides resolving in the component, what router feature can block activation until data is ready?',
    choices: [
      'A functional `ResolveFn` / guard that loads data (or redirects) before activation',
      'Putting `alert("wait")` in the constructor',
      'Disabling the router entirely',
      'Only SSR can prefetch route data',
    ],
    correctIndex: 0,
    explanation:
      'Resolvers/guards coordinate navigation with async prerequisites.',
  },
  {
    id: 'ng-destroy-ref',
    track: 'angular',
    difficulty: 'junior',
    topics: ['lifecycle', 'rxjs'],
    scenario:
      'You subscribe to a non-`async`-piped observable in a component. What Angular 16+ helper ties teardown to destroy without a `Subject` boilerplate?',
    choices: [
      '`takeUntilDestroyed()` (optionally with injected `DestroyRef`)',
      '`subscribe` forever — GC always unsubscribes',
      'Only `ngOnDestroy` empty methods unsubscribe automatically',
      '`shareReplay` cancels upstream on component destroy by default',
    ],
    correctIndex: 0,
    explanation:
      '`takeUntilDestroyed` integrates RxJS completion with the component/directive lifecycle.',
  },
  {
    id: 'ng-zone-perf',
    track: 'angular',
    difficulty: 'senior',
    topics: ['zone', 'performance'],
    scenario:
      'A high-frequency mousemove listener runs inside Angular and causes constant change detection. How do you listen without triggering CD every event?',
    choices: [
      'Run the listener outside Angular with `NgZone.runOutsideAngular`, re-enter with `run` only when UI must update',
      'Delete Zone.js and hope events stop',
      'Use `setInterval` instead of events',
      'Mark the whole app `OnPush` — Zone ignores events then',
    ],
    correctIndex: 0,
    explanation:
      'Zone patches async APIs; escaping the zone avoids needless CD for noisy events.',
  },
  {
    id: 'ng-viewchild-signal',
    track: 'angular',
    difficulty: 'senior',
    topics: ['queries', 'signals'],
    scenario:
      'You need a reference to a child canvas component after render. What is the newer query style alongside classic `@ViewChild`?',
    choices: [
      'Signal queries such as `viewChild` / `viewChildren` that update as a signal',
      'Only `document.getElementById` is supported in v17+',
      '`@Input` on the child replaces all queries',
      'View queries require NgModules',
    ],
    correctIndex: 0,
    explanation:
      'Signal-based queries align with the reactivity model and reduce timing pitfalls.',
  },

  // —— RxJS ——
  {
    id: 'rx-switchmap-search',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators', 'switchMap', 'http'],
    scenario:
      'Typeahead search fires overlapping HTTP calls; slower old responses overwrite new UI state. Which flattening operator cancels the previous inner observable when a new term arrives?',
    choices: [
      '`switchMap` — unsubscribe the previous inner subscription (aborting in-flight work if wired with AbortSignal/HttpClient)',
      '`mergeMap` — cancels previous automatically',
      '`concatMap` — drops new terms while one request runs',
      '`exhaustMap` — always prefers the newest term by canceling old ones',
    ],
    correctIndex: 0,
    explanation:
      '`switchMap` is the go-to for search/autocomplete race handling. `exhaustMap` ignores new while busy; `mergeMap` runs all.',
  },
  {
    id: 'rx-exhaustmap-submit',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'exhaustMap'],
    scenario:
      'A Pay button can be double-clicked, causing duplicate charges. Which operator ignores new clicks while a payment request is in flight?',
    choices: [
      '`exhaustMap` — ignore source values until the inner observable completes',
      '`switchMap` — cancels the first payment when the second click happens',
      '`mergeMap` — serializes payments one-by-one without overlap control',
      '`debounceTime` alone guarantees single submission under all timings',
    ],
    correctIndex: 0,
    explanation:
      '`exhaustMap` is ideal for submit buttons: first request wins until done.',
  },
  {
    id: 'rx-concatmap-order',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'concatMap'],
    scenario:
      'You must upload files one after another, preserving order, never parallel. Which operator?',
    choices: [
      '`concatMap` — queue inner observables sequentially',
      '`mergeMap` with default concurrency — preserves strict sequence always',
      '`switchMap` — waits for all previous uploads',
      '`forkJoin` on the click stream',
    ],
    correctIndex: 0,
    explanation:
      '`concatMap` waits for each inner to finish before starting the next.',
  },
  {
    id: 'rx-mergemap-parallel',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators', 'mergeMap'],
    scenario:
      'Hydrating 20 avatar URLs can run in parallel with a concurrency limit of 4. Which pattern fits?',
    choices: [
      '`mergeMap(loadAvatar, 4)` — parallel with capped concurrency',
      '`concatMap` with concurrency 4 option',
      '`switchMap` for all ids at once',
      'Only `Promise.all` works; RxJS cannot limit concurrency',
    ],
    correctIndex: 0,
    explanation:
      '`mergeMap`’s concurrency argument (or `mergeAll`) controls parallel work.',
  },
  {
    id: 'rx-sharereplay',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['multicasting', 'shareReplay'],
    scenario:
      'Multiple components subscribe to `currentUser$` and each triggers a duplicate `/me` HTTP call. How do you multicast the cold HTTP observable?',
    choices: [
      '`shareReplay({ bufferSize: 1, refCount: true })` (or carefully tuned share) so late subscribers get the last value without refetching every time',
      'Add more `subscribe` calls to warm the cache',
      'Convert to `Promise` in the service field once — never use observables again',
      '`shareReplay` without thinking about `refCount` never risks leaks or stale shares — always fine forever',
    ],
    correctIndex: 0,
    explanation:
      'Sharing turns cold producers into a multicast stream; configure `refCount` intentionally.',
  },
  {
    id: 'rx-behaviorsubject',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['subjects', 'state'],
    scenario:
      'A service holds the latest sidebar open/closed flag; late subscribers must get the current value immediately. Which subject variant?',
    choices: [
      '`BehaviorSubject` — requires an initial value and replays the latest to new subscribers',
      '`Subject` — replays the last value automatically',
      '`AsyncSubject` — emits every intermediate value live',
      '`ReplaySubject(0)` — same as BehaviorSubject with initial sync value semantics',
    ],
    correctIndex: 0,
    explanation:
      '`BehaviorSubject` is the classic “current value” bridge for imperative state → stream.',
  },
  {
    id: 'rx-replaysubject',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['subjects'],
    scenario:
      'A debug panel needs the last 50 WebSocket messages when it opens. Which subject?',
    choices: [
      '`ReplaySubject(50)` — buffers N values for future subscribers',
      '`BehaviorSubject` — buffers 50 automatically',
      '`Subject` — stores history until GC',
      '`AsyncSubject` — emits the first value only',
    ],
    correctIndex: 0,
    explanation:
      '`ReplaySubject` is for multi-value history; `BehaviorSubject` keeps one current value.',
  },
  {
    id: 'rx-combinelatest',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['operators', 'combineLatest'],
    scenario:
      'A price label depends on both `selectedSku$` and `currency$`. Emit whenever either changes, using the latest of each. Operator?',
    choices: [
      '`combineLatest([selectedSku$, currency$])` — emits after each source has emitted at least once, then on any change',
      '`forkJoin` — keeps emitting on every source tick indefinitely',
      '`zip` — emits when either source emits using the latest of the other',
      '`withLatestFrom` on an interval alone without a primary trigger',
    ],
    correctIndex: 0,
    explanation:
      '`combineLatest` tracks latest values across streams; note it waits for all to emit first.',
  },
  {
    id: 'rx-withlatestfrom',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators', 'withLatestFrom'],
    scenario:
      'On each “Save” click you need the latest form value, but you should not save when the form value stream emits. Pattern?',
    choices: [
      '`clicks$.pipe(withLatestFrom(formValue$))` — primary stream gates emissions',
      '`combineLatest(clicks$, formValue$)` — identical gating semantics to withLatestFrom',
      '`formValue$.pipe(sample(clicks$))` is illegal in RxJS',
      'Only nested `subscribe` is correct',
    ],
    correctIndex: 0,
    explanation:
      '`withLatestFrom` (or `sample`) uses one stream as the trigger and peeks others.',
  },
  {
    id: 'rx-catcherror',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['error-handling', 'operators'],
    scenario:
      'An HTTP stream errors once and kills a long-lived UI subscription. How do you recover and keep listening for future actions?',
    code: `actions$.pipe(
  switchMap(() => this.api.load().pipe(
    catchError(err => of(fallback(err)))
  ))
)`,
    choices: [
      'Handle errors on the inner observable with `catchError` so the outer stream stays alive',
      'Catch only on the outer pipe — inner failures never reach it anyway',
      'Ignore errors; HTTP observables cannot error',
      'Use `retry(Infinity)` without backoff in all UIs',
    ],
    correctIndex: 0,
    explanation:
      'Errors complete the stream. Inner `catchError` (common in effects) preserves the outer listener.',
  },
  {
    id: 'rx-debounce-distinct',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'debounceTime'],
    scenario:
      'Search input emits on every keypress. You want 300ms quiet time and skip duplicate terms. Pipeline?',
    choices: [
      '`debounceTime(300)` then `distinctUntilChanged()` before the HTTP `switchMap`',
      '`delay(300)` — drops intermediate keypresses the same way',
      '`auditTime` then `switchMap` without distinct — duplicate terms never refetch anyway',
      '`throttleTime(300)` guarantees identical UX to debounce for search boxes',
    ],
    correctIndex: 0,
    explanation:
      'Debounce waits for pause; `distinctUntilChanged` avoids redundant identical queries.',
  },
  {
    id: 'rx-cold-vs-hot',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['cold-hot', 'fundamentals'],
    scenario:
      'Two subscribers to `http.get` each cause a network call. Why?',
    choices: [
      'HTTP observables are cold — each subscription starts a new producer execution',
      'HTTP observables are hot by default and share one in-flight request automatically',
      'Browsers forbid sharing HTTP',
      'Cold means the request already happened before subscribe',
    ],
    correctIndex: 0,
    explanation:
      'Cold: per-subscription execution. Share/multicast when you want one producer.',
  },
  {
    id: 'rx-forkjoin',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'forkJoin'],
    scenario:
      'A page needs user, permissions, and feature flags; render once when all three HTTP calls complete. Operator?',
    choices: [
      '`forkJoin({ user, permissions, flags })` — emits one combined result when all complete',
      '`combineLatest` — emits only once ever and then completes automatically like forkJoin',
      '`race` — waits for all sources',
      '`concat` — runs in parallel and emits a tuple once',
    ],
    correctIndex: 0,
    explanation:
      '`forkJoin` is Promise.all-like for observables that complete (typical HTTP).',
  },
  {
    id: 'rx-startwith',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators'],
    scenario:
      'A loading flag should be `true` immediately when a refresh starts, before the HTTP response. Handy operator?',
    choices: [
      '`startWith(true)` on a loading stream (or map response to false after)',
      '`endWith(true)` before the request',
      '`count()` to force an initial emission',
      '`isEmpty()` toggles loading UI',
    ],
    correctIndex: 0,
    explanation:
      '`startWith` seeds synchronous initial state for nicer UI timing.',
  },
  {
    id: 'rx-takeuntil-destroyed',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['subscription', 'memory'],
    scenario:
      'In Angular, you must stop a WebSocket stream when the component is destroyed. Idiomatic RxJS+Angular approach?',
    choices: [
      '`pipe(takeUntilDestroyed())` or `takeUntil(this.destroy$)` pattern',
      'Leave it subscribed; WebSockets auto-close on route change in all browsers',
      '`share()` unsubscribes hosts automatically',
      'Only `firstValueFrom` belongs in components',
    ],
    correctIndex: 0,
    explanation:
      'Always complete/unsubscribe long-lived streams with lifecycle-aware operators.',
  },

  // —— NgRx ——
  {
    id: 'ngrx-action-reducer',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['store', 'reducers'],
    scenario:
      'A “Add to cart” click must update cart state predictably for time-travel debugging. Where should the pure state transition live?',
    choices: [
      'In a reducer (or `on(...)` handlers) responding to a dispatched action — pure, immutable updates',
      'Directly mutate the store service fields from the component',
      'Inside the template with `{{ cart.push(item) }}`',
      'Only in localStorage middleware',
    ],
    correctIndex: 0,
    explanation:
      'Reducers are pure functions of `(state, action) => state`, enabling predictability and tooling.',
  },
  {
    id: 'ngrx-effects-http',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['effects', 'side-effects'],
    scenario:
      'After `ProductsPageOpened`, you need to call an API and then dispatch success/failure. Where do side effects belong in NgRx?',
    choices: [
      'In an Effect that listens for actions, performs HTTP/async work, and dispatches new actions',
      'Inside the reducer with `http.get` — reducers may be async',
      'Only in selectors',
      'Components must be the only place for HTTP when using NgRx',
    ],
    correctIndex: 0,
    explanation:
      'Effects isolate side effects; reducers stay synchronous and pure.',
  },
  {
    id: 'ngrx-selectors',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['selectors', 'performance'],
    scenario:
      'Many components need the filtered, sorted list derived from store entities + UI filter state. What avoids repeating that logic and recomputing carelessly?',
    choices: [
      'Memoized selectors (`createSelector`) composed from feature selectors',
      'Reimplement filter/sort in every component `ngOnInit`',
      'Put derived arrays onto the action forever',
      'Selectors cannot combine multiple slices',
    ],
    correctIndex: 0,
    explanation:
      'Selectors centralize derivation and memoize until inputs change.',
  },
  {
    id: 'ngrx-entity-adapter',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['entity', 'collections'],
    scenario:
      'You store thousands of products keyed by id and need efficient upsert/remove. What NgRx helper models normalized collections?',
    choices: [
      '`@ngrx/entity` adapter (`EntityState`, `createEntityAdapter`) for ids + entities maps',
      'A single nested array only — adapters are for forms',
      'Put products on `window.products`',
      'Effects replace the need for state shape design',
    ],
    correctIndex: 0,
    explanation:
      'Entity adapters standardize normalized collection operations and selectors.',
  },
  {
    id: 'ngrx-facade',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['architecture', 'facade'],
    scenario:
      'Smart components are littered with `store.dispatch` and `store.select` details, hard to refactor. Common Angular pattern?',
    choices: [
      'A facade service that exposes intents/observables and hides store wiring',
      'Delete the store and use only `any`',
      'Move dispatch into reducers',
      'Use one global component as the store',
    ],
    correctIndex: 0,
    explanation:
      'Facades give features a stable API while store internals evolve.',
  },
  {
    id: 'ngrx-createaction',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['actions'],
    scenario:
      'You want typed actions with a consistent `[Source] Event` style name. Modern NgRx creator?',
    code: `export const loadProducts = createAction(
  '[Products Page] Load',
  props<{ categoryId: string }>()
);`,
    choices: [
      '`createAction` / `createActionGroup` with `props<>` for payloads',
      'Plain string constants without creators — required in NgRx 15+',
      'Actions must be classes extending `Error`',
      'Only effects can define action type strings',
    ],
    correctIndex: 0,
    explanation:
      'Action creators give type-safe payloads and consistent cataloguing.',
  },
  {
    id: 'ngrx-effect-dispatch-false',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['effects'],
    scenario:
      'An effect should navigate via the Router after login success and should not dispatch another action. How?',
    choices: [
      'Configure the effect with `{ dispatch: false }` and perform navigation as the side effect',
      'Return `EMPTY` from a reducer',
      'Selectors navigate when read',
      'Navigation must always dispatch `ROUTER_NAVIGATION` manually from components only',
    ],
    correctIndex: 0,
    explanation:
      '`dispatch: false` is for fire-and-forget side effects like analytics or imperative router calls.',
  },
  {
    id: 'ngrx-signal-store',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['signal-store', 'state'],
    scenario:
      'A localized feature needs lighter state than a full global StoreModule setup, with signals-first APIs. Which NgRx direction fits?',
    choices: [
      '`@ngrx/signals` SignalStore for feature-local reactive state with less boilerplate',
      'Only classic `Store` can hold feature state',
      'SignalStore replaces Zone.js',
      'SignalStore forbids async methods',
    ],
    correctIndex: 0,
    explanation:
      'SignalStore is the modern lightweight option for many feature cases; global Store still fits app-wide event architecture.',
  },
  {
    id: 'ngrx-when-not',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['architecture'],
    scenario:
      'A presentational toggle with purely local UI state is being forced through global NgRx, adding noise. What is the sensible guideline?',
    choices: [
      'Keep truly local UI state in the component (signals/fields); use Store for shared, cross-route, or complex multi-source state',
      'Everything including button hover must be in NgRx for consistency',
      'NgRx cannot coexist with component signals',
      'Local state is banned in Angular style guides',
    ],
    correctIndex: 0,
    explanation:
      'Overusing global store hurts velocity. Share state when multiple features care or lifecycle is wider than one view.',
  },
  {
    id: 'ngrx-reducer-immutability',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['reducers', 'immutability'],
    scenario:
      'A reducer does `state.items.push(action.item); return state;` and the UI misses updates / DevTools break. What went wrong?',
    choices: [
      'State was mutated in place — reducers must return new state references (spread/adapter methods)',
      'NgRx requires mutating state for OnPush',
      '`push` is the documented entity pattern',
      'DevTools only work with mutations',
    ],
    correctIndex: 0,
    explanation:
      'Immutability is required for change detection assumptions and time-travel tooling.',
  },
  {
    id: 'ngrx-createfeature',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['store', 'features'],
    scenario:
      'You register a lazy products feature with reducers/selectors in one cohesive API. Modern helper?',
    choices: [
      '`createFeature` / `provideState` for feature slices in standalone apps',
      'Only `StoreModule.forRoot` inside the lazy component file',
      'Features cannot be lazy with NgRx',
      'Put all feature reducers on `window`',
    ],
    correctIndex: 0,
    explanation:
      '`createFeature` bundles namespaced reducers and selectors; `provideState` registers them in modern DI/bootstrap.',
  },
  {
    id: 'ngrx-effect-race',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['effects', 'rxjs'],
    scenario:
      'A search effect uses `mergeMap` to HTTP and shows stale results. Which RxJS fix inside the effect is typical?',
    choices: [
      'Use `switchMap` (or cancel pattern) so a new search action aborts/ignores outdated requests',
      'Move HTTP into the reducer',
      'Remove `catchError` so races cannot happen',
      '`concatMap` always cancels previous HTTP in flight',
    ],
    correctIndex: 0,
    explanation:
      'Effects are RxJS pipelines — the same flattening rules as components apply.',
  },
  {
    id: 'ngrx-meta-devtools',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['devtools', 'tooling'],
    scenario:
      'During debugging you want to inspect action order and state diffs. What do teams typically enable in non-prod?',
    choices: [
      'Redux/NgRx DevTools instrumentation (`provideStoreDevtools`) gated to development',
      'Logging passwords from reducers in production always',
      'Disabling selectors in prod builds only',
      'DevTools replace unit tests',
    ],
    correctIndex: 0,
    explanation:
      'Store DevTools are invaluable in dev and should be disabled or carefully configured for production.',
  },
  {
    id: 'ngrx-selector-props',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['selectors'],
    scenario:
      'You need `selectProduct(id)` for many ids without creating infinite selector factories carelessly. Common approach?',
    choices: [
      'Factory selectors (`selectProduct(id)`) or `@ngrx/entity` selectors by id, memoized carefully',
      'One giant selector returning `Map` mutated each call',
      'Read `store.getState()` in templates',
      'Selectors cannot take parameters',
    ],
    correctIndex: 0,
    explanation:
      'Parameterized/factory selectors are supported; entity adapters already expose `selectEntities`.',
  },
  {
    id: 'ngrx-action-hygiene',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['actions', 'architecture'],
    scenario:
      'Components dispatch `setUser(user)` deep into unrelated features, making flows hard to follow. What action design is preferred?',
    choices: [
      'Express events/intents from a source (`[Users API] Load Success`) rather than setter-style commands from everywhere',
      'One mega-action with optional bags of all app fields',
      'Skip actions and call reducers as functions from components',
      'Name every action `update`',
    ],
    correctIndex: 0,
    explanation:
      'Good action hygiene captures what happened, enabling effects/reducers to react without tight coupling.',
  },
];
