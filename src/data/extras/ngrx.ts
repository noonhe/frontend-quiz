import type { Question } from '../../lib/types';

/** Extra NgRx scenarios to reach ≥50 on the ngrx track. */
export const ngrxExtra: Question[] = [
  {
    id: 'ngrx-store-select',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['store', 'selectors'],
    scenario:
      'A component needs a slice of state reactively. Idiomatic read API?',
    choices: [
      '`store.select(selector)` / `store.selectSignal(selector)` depending on version',
      '`store.getState()` in the template every CD',
      'Read from `localStorage` inside the reducer',
      'Only effects can select',
    ],
    correctIndex: 0,
    explanation:
      'Select/selectSignal are the supported reactive read paths.',
  },
  {
    id: 'ngrx-dispatch-component',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['actions', 'components'],
    scenario:
      'User clicks Refresh. Who should create and dispatch the action?',
    choices: [
      'The component/facade dispatches; reducers/effects react',
      'The reducer dispatches HTTP',
      'The selector dispatches',
      'DevTools must dispatch for production apps',
    ],
    correctIndex: 0,
    explanation:
      'UI dispatches intents; store pipeline handles the rest.',
  },
  {
    id: 'ngrx-reducer-map',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['reducers'],
    scenario:
      'Modern reducers use `createReducer` + `on(action, (state, props) => ...)`. Why prefer that over switch statements?',
    choices: [
      'Better typing per action, less boilerplate, harder to forget returns',
      'Switch statements cannot update state',
      '`on` runs HTTP',
      '`createReducer` is optional sugar with no type benefits',
    ],
    correctIndex: 0,
    explanation:
      '`createReducer`/`on` are the typed, composable style.',
  },
  {
    id: 'ngrx-action-group',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['actions'],
    scenario:
      'A feature has many related actions sharing a source category. Helper?',
    choices: [
      '`createActionGroup({ source, events: { ... } })`',
      'One action type string for all events',
      'Groups only exist in Redux Toolkit',
      'Action groups replace reducers',
    ],
    correctIndex: 0,
    explanation:
      'Action groups organize namespaced creators cleanly.',
  },
  {
    id: 'ngrx-effect-of-type',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['effects'],
    scenario:
      'An effect should handle only `loadProducts` actions from `actions$`. Operator?',
    choices: [
      '`ofType(loadProducts)` (from `@ngrx/effects`)',
      '`filter` by string without types only — required',
      '`select(loadProducts)`',
      '`map` to action types',
    ],
    correctIndex: 0,
    explanation:
      '`ofType` filters and narrows action unions in effects.',
  },
  {
    id: 'ngrx-effect-concatlatest',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['effects', 'rxjs'],
    scenario:
      'An effect needs the latest token from the store when an action arrives. Pattern?',
    choices: [
      '`concatLatestFrom(() => store.select(selectToken))` / `withLatestFrom` carefully',
      'Read token from a global variable in the reducer',
      'Put tokens in the action always from HTTP',
      'Selectors inject into reducers',
    ],
    correctIndex: 0,
    explanation:
      '`concatLatestFrom` is the NgRx-friendly way to sample store state in effects.',
  },
  {
    id: 'ngrx-provide-effects',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['effects', 'di'],
    scenario:
      'Standalone app registers feature effects. API?',
    choices: [
      '`provideEffects(ProductsEffects)` (and `provideState` for reducers)',
      'Only `EffectsModule.forRoot` inside each component',
      'Effects auto-register from filenames',
      'Effects require Zone-less mode',
    ],
    correctIndex: 0,
    explanation:
      'Functional providers wire effects in standalone bootstrap/routes.',
  },
  {
    id: 'ngrx-entity-selectors',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['entity', 'selectors'],
    scenario:
      'After `createEntityAdapter`, you want `selectAll` and `selectEntities`. Source?',
    choices: [
      '`adapter.getSelectors(selectFeatureState)`',
      'Write SQL in the selector',
      'Entities cannot be selected',
      'Only `Object.values` in components',
    ],
    correctIndex: 0,
    explanation:
      'Adapters expose memoized collection selectors.',
  },
  {
    id: 'ngrx-entity-upsert',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['entity'],
    scenario:
      'HTTP returns products that may be new or existing. Adapter method?',
    choices: [
      '`adapter.upsertMany(products, state)` (or upsertOne)',
      '`addAll` only appends duplicates forever',
      '`removeOne` inserts',
      '`setLoading` on adapter',
    ],
    correctIndex: 0,
    explanation:
      'Upsert inserts or replaces by id without duplicate rows.',
  },
  {
    id: 'ngrx-router-store',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['router-store'],
    scenario:
      'You want navigation actions/state in the Store for serialization and effects. Package?',
    choices: [
      '`@ngrx/router-store` binding the Angular Router to the Store',
      'Custom `window.location` reducers only',
      'Router-store replaces `@angular/router`',
      'Effects cannot see navigations without it and cannot use Router events',
    ],
    correctIndex: 0,
    explanation:
      'Router-store mirrors router state into NgRx when you need that integration.',
  },
  {
    id: 'ngrx-component-store',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['component-store'],
    scenario:
      'A complex widget needs local reactive state with effects but not global Store. Option?',
    choices: [
      '`@ngrx/component-store` (or SignalStore) scoped to the component/feature',
      'Only global `StoreModule.forRoot` can hold widget state',
      'ComponentStore requires Redux DevTools always',
      'Local state forbids RxJS',
    ],
    correctIndex: 0,
    explanation:
      'ComponentStore/SignalStore target localized stores.',
  },
  {
    id: 'ngrx-component-store-updater',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['component-store'],
    scenario:
      'In ComponentStore, immutable updates are typically done via?',
    choices: [
      '`updater` functions producing new state',
      'Direct `this.state.foo =` mutations',
      'Global reducers only',
      '`patchState` is illegal in ComponentStore',
    ],
    correctIndex: 0,
    explanation:
      'Updaters/`patchState` keep ComponentStore updates consistent.',
  },
  {
    id: 'ngrx-signal-store-with-state',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['signal-store'],
    scenario:
      'SignalStore feature state declaration helper?',
    choices: [
      '`withState({ ... })` (plus `withMethods` / `withComputed`)',
      '`withReduxOnly`',
      '`createReducer` inside SignalStore mandatory',
      '`withState` is for NgModules',
    ],
    correctIndex: 0,
    explanation:
      'SignalStore composes state/methods/computed via `with*` features.',
  },
  {
    id: 'ngrx-signal-store-rx-method',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['signal-store', 'rxjs'],
    scenario:
      'SignalStore needs to react to a stream of search terms with switchMap HTTP. API style?',
    choices: [
      '`rxMethod` bridging signals/observables for side-effectful pipelines',
      'Only classic Effects classes work with SignalStore',
      '`rxMethod` replaces HttpClient',
      'SignalStore cannot call APIs',
    ],
    correctIndex: 0,
    explanation:
      '`rxMethod` is the Rx interop for SignalStore commands.',
  },
  {
    id: 'ngrx-meta-reducers',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['meta-reducers'],
    scenario:
      'You want a cross-cutting logger around every action/state transition. Mechanism?',
    choices: [
      'Meta-reducers wrapping the root reducer',
      'Put `console.log` in every selector',
      'Meta-reducers replace effects',
      'Only DevTools can log',
    ],
    correctIndex: 0,
    explanation:
      'Meta-reducers provide global reduce wrappers (hydrate, log, etc.).',
  },
  {
    id: 'ngrx-runtime-checks',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['immutability', 'tooling'],
    scenario:
      'Dev builds freeze state/actions to catch mutations early. Feature?',
    choices: [
      'Store runtime checks (`strictStateImmutability`, `strictActionImmutability`, …)',
      'Runtime checks only exist in React Redux',
      'Immutability checks run exclusively in production',
      'Selectors enforce freezes',
    ],
    correctIndex: 0,
    explanation:
      'Runtime checks help catch accidental mutations during development.',
  },
  {
    id: 'ngrx-select-signal',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['signals', 'store'],
    scenario:
      'You prefer signals in the template over async pipe for a store slice. API?',
    choices: [
      '`store.selectSignal(selector)`',
      '`toSignal` is illegal with Store',
      'Signals cannot read Store',
      'Use `BehaviorSubject` only',
    ],
    correctIndex: 0,
    explanation:
      '`selectSignal` integrates Store with Angular signals.',
  },
  {
    id: 'ngrx-eager-vs-lazy-state',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['features'],
    scenario:
      'Feature state should load with a lazy route, not at app start. Approach?',
    choices: [
      '`provideState` on the lazy route / feature providers',
      'Register every feature in `forRoot` always',
      'Lazy state is impossible',
      'Put feature reducers in `main.ts` only',
    ],
    correctIndex: 0,
    explanation:
      'Route-level `provideState` scopes registration to lazy loads.',
  },
  {
    id: 'ngrx-action-creators-props',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['actions', 'typing'],
    scenario:
      'An action carries `error: unknown`. How to type the payload?',
    choices: [
      '`props<{ error: unknown }>()` on `createAction`',
      'Props are always `any`',
      'Payloads must be classes',
      'Use `emptyProps()` with a payload object',
    ],
    correctIndex: 0,
    explanation:
      '`props<T>()` types action payloads precisely.',
  },
  {
    id: 'ngrx-empty-props',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['actions'],
    scenario:
      'A logout action has no payload. Creator helper?',
    choices: [
      '`createAction("[Auth] Logout")` or `emptyProps()` in action groups',
      'Payload `null` required',
      'Actions without props are invalid',
      'Use `props<void>()` only',
    ],
    correctIndex: 0,
    explanation:
      'Payload-free actions are first-class.',
  },
  {
    id: 'ngrx-effect-error-handling',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['effects', 'error-handling'],
    scenario:
      'Inner HTTP fails and the effect dies forever after one error. Fix?',
    choices: [
      '`catchError` on the inner observable and return a failure action / `of(...)` so outer `actions$` stays alive',
      'Catch in the reducer',
      'Ignore — effects auto-restart',
      'Use `shareReplay` on actions$',
    ],
    correctIndex: 0,
    explanation:
      'Uncaught inner errors complete the effect subscription; handle per request.',
  },
  {
    id: 'ngrx-optimistic-update',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['architecture', 'ux'],
    scenario:
      'UI updates the list before the server confirms, then reverts on failure. Pattern name?',
    choices: [
      'Optimistic update — dispatch success-shaped state early, compensate on failure actions',
      'Pessimistic-only is required by NgRx',
      'Reducers cannot represent temporary state',
      'Only ComponentStore allows optimism',
    ],
    correctIndex: 0,
    explanation:
      'Optimistic flows need clear success/failure actions and rollback reducers.',
  },
  {
    id: 'ngrx-normalization',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['entity', 'architecture'],
    scenario:
      'Nested API `{users:[{id, posts:[{id,...}]}]}` duplicates posts in state. Prefer?',
    choices: [
      'Normalize into entity collections keyed by id (users/posts) with reference ids',
      'Deep clone trees into every feature slice',
      'Store the HTTP string only',
      'Normalization is only for SQL databases',
    ],
    correctIndex: 0,
    explanation:
      'Normalized entities avoid duplication and simplify updates.',
  },
  {
    id: 'ngrx-selector-composition',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['selectors'],
    scenario:
      '`selectVisibleTodos` depends on `selectTodos` and `selectFilter`. How?',
    choices: [
      '`createSelector(selectTodos, selectFilter, (todos, filter) => ...)`',
      'Nest `store.select` calls inside reducers',
      'Compose with `mergeMap` in components only',
      'Selectors cannot take multiple inputs',
    ],
    correctIndex: 0,
    explanation:
      '`createSelector` memoizes multi-input derivations.',
  },
  {
    id: 'ngrx-devtools-instrument',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['devtools'],
    scenario:
      'Time-travel debugging stopped working after production config reused in local. Likely cause?',
    choices: [
      '`provideStoreDevtools` disabled/`maxAge` 0 / instrumentation gated out of the build',
      'Reducers became pure',
      'Selectors memoize too well',
      'DevTools require NgModules forever',
    ],
    correctIndex: 0,
    explanation:
      'Devtools must be enabled in the environment you debug.',
  },
  {
    id: 'ngrx-action-sanity',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['actions', 'architecture'],
    scenario:
      'An action is named `SetState` with the entire store snapshot as payload from a component. Why is that a smell?',
    choices: [
      'Actions should describe events/intents; dumping whole state bypasses reducers’ clarity and invites tight coupling',
      'Payloads cannot contain objects',
      'Components may not dispatch',
      'Only effects may set state',
    ],
    correctIndex: 0,
    explanation:
      'Event-oriented actions keep flows understandable and reducers authoritative.',
  },
  {
    id: 'ngrx-feature-selector',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['selectors'],
    scenario:
      'You need a typed selector for the `products` feature slice root. Helper?',
    choices: [
      '`createFeatureSelector<ProductsState>("products")` (or selectors from `createFeature`)',
      '`createAction` for slices',
      '`provideEffects` returns selectors',
      'Feature selectors are runtime only strings without types',
    ],
    correctIndex: 0,
    explanation:
      'Feature selectors anchor memoized selector trees.',
  },
  {
    id: 'ngrx-onload-dispatch',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['components', 'lifecycle'],
    scenario:
      'Where should `loadProducts` be dispatched when opening a page?',
    choices: [
      'Route resolver/guard, component init, or a facade `enter()` called by the page — consistently once',
      'Inside the reducer constructor',
      'In a selector compute function',
      'Only via DevTools',
    ],
    correctIndex: 0,
    explanation:
      'Pick one enter mechanism to avoid duplicate loads.',
  },
  {
    id: 'ngrx-testing-mockstore',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['testing'],
    scenario:
      'Unit testing a component that selects from Store. Common utility?',
    choices: [
      '`provideMockStore({ selectors: [...] })` from `@ngrx/store/testing`',
      'Always hit production APIs in unit tests',
      'MockStore is only for effects',
      'Disable TestBed',
    ],
    correctIndex: 0,
    explanation:
      'MockStore supplies selector values without full reducer trees.',
  },
  {
    id: 'ngrx-testing-effects',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['testing', 'effects'],
    scenario:
      'Effect unit tests often use marble diagrams / `provideMockActions`. Why?',
    choices: [
      'To control `actions$` emissions deterministically and assert output actions',
      'Effects cannot be unit tested',
      'Marble tests replace e2e only',
      'MockActions dispatch to the real store only',
    ],
    correctIndex: 0,
    explanation:
      'Mock actions + RxJS testing tools isolate effect pipelines.',
  },
  {
    id: 'ngrx-live-vs-snapshot',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['store'],
    scenario:
      'You need a one-time snapshot of state in a guard vs ongoing updates in a container. APIs?',
    choices: [
      '`store.select` for streams; sometimes `firstValueFrom(store.select(...))` for one-shot — avoid rampant snapshots',
      'Always `getState()` in templates',
      'Guards cannot read Store',
      'Snapshots are the only supported read model',
    ],
    correctIndex: 0,
    explanation:
      'Prefer reactive selects; one-shot reads carefully when sync control flow needs it.',
  },
  {
    id: 'ngrx-slice-ownership',
    track: 'ngrx',
    difficulty: 'mid',
    topics: ['architecture'],
    scenario:
      'Two features keep rewriting the same `user` slice ad hoc. Design guidance?',
    choices: [
      'Clear ownership — one auth/user feature owns the slice; others read via selectors/facades',
      'Every feature duplicates user entities',
      'Put user in component fields only',
      'Avoid selectors across features',
    ],
    correctIndex: 0,
    explanation:
      'Single ownership prevents conflicting writers and divergent shapes.',
  },
  {
    id: 'ngrx-effect-non-dispatch',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['effects'],
    scenario:
      'Analytics effect should run on every `pageView` without returning actions. Config?',
    choices: [
      '`createEffect(() => ..., { dispatch: false })`',
      '`dispatch: true` with `void` actions required',
      'Analytics belong in reducers',
      'Non-dispatching effects are invalid',
    ],
    correctIndex: 0,
    explanation:
      '`dispatch: false` is for pure side effects.',
  },
  {
    id: 'ngrx-serializer',
    track: 'ngrx',
    difficulty: 'junior',
    topics: ['router-store'],
    scenario:
      'Router-store dumps huge route objects into state. What helps keep state serializable/small?',
    choices: [
      'A custom `RouterStateSerializer` selecting needed snapshot fields',
      'Store the entire `Router` service class',
      'Disable memoization',
      'Serializers only work with ComponentStore',
    ],
    correctIndex: 0,
    explanation:
      'Custom serializers keep router state minimal and serializable.',
  },
  {
    id: 'ngrx-seed-initial',
    track: 'ngrx',
    difficulty: 'senior',
    topics: ['reducers'],
    scenario:
      'Feature reducer needs a typed initial state. Where is it defined?',
    choices: [
      'As the initial argument to `createReducer(initialState, ...)` / feature config',
      'Only inside components',
      'Initial state must be `undefined` always',
      'Effects set initial state before reducers exist',
    ],
    correctIndex: 0,
    explanation:
      'Reducers declare complete initial state explicitly.',
  },
];
