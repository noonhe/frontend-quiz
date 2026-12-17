import type { Question } from '../../lib/types';

/** Extra RxJS scenarios to reach ≥50 on the rxjs track. */
export const rxjsExtra: Question[] = [
  {
    id: 'rx-map-vs-switchmap',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['operators', 'map'],
    scenario:
      'You transform emission values synchronously from `n` to `n * 2` without inner subscriptions. Operator?',
    choices: [
      '`map` — pure projection of values',
      '`switchMap` — required for any projection',
      '`pluck` only for numbers',
      '`reduce` emits each doubled value live',
    ],
    correctIndex: 0,
    explanation:
      '`map` projects values; flattening operators deal with inner observables.',
  },
  {
    id: 'rx-filter-guard',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'filter'],
    scenario:
      'A stream of form events should ignore empty queries before HTTP. Operator?',
    choices: [
      '`filter(q => q.trim().length > 0)`',
      '`take(0)` keeps non-empty only',
      '`skipWhile` always completes the stream',
      '`map` to boolean cancels HTTP',
    ],
    correctIndex: 0,
    explanation:
      '`filter` drops values that fail the predicate.',
  },
  {
    id: 'rx-tap-debug',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['operators', 'tap'],
    scenario:
      'You need to log emissions for debugging without changing values. Operator?',
    choices: [
      '`tap` for side effects (log/metrics) inline',
      '`map` that returns the same value is the only way',
      '`finalize` runs per emission',
      '`audit` logs values',
    ],
    correctIndex: 0,
    explanation:
      '`tap` is the side-effect operator; keep logic free of logging elsewhere.',
  },
  {
    id: 'rx-finalize',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['operators', 'finalize'],
    scenario:
      'A loading spinner must stop on success, error, or unsubscribe. Operator?',
    choices: [
      '`finalize(() => hideSpinner())`',
      '`tap` only on next',
      '`finally` keyword inside pipe',
      '`complete` operator that swallows errors',
    ],
    correctIndex: 0,
    explanation:
      '`finalize` runs on teardown regardless of completion reason.',
  },
  {
    id: 'rx-retry-backoff',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'retry'],
    scenario:
      'Transient HTTP 503s should retry a few times with backoff. Typical approach?',
    choices: [
      '`retry` / `retryWhen` (or `retry({ delay })`) with careful caps',
      'Infinite `repeat` without delay',
      'Reducers retry HTTP',
      '`shareReplay` retries failed HTTP automatically',
    ],
    correctIndex: 0,
    explanation:
      'Retry operators re-subscribe to the source after errors with policy control.',
  },
  {
    id: 'rx-timeout',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'timeout'],
    scenario:
      'If an API does not respond within 5s, fail the stream. Operator?',
    choices: [
      '`timeout({ first: 5000 })` / `timeout(5000)`',
      '`delay(5000)` fails the request',
      '`auditTime(5000)` errors',
      '`debounceTime(5000)` cancels HTTP',
    ],
    correctIndex: 0,
    explanation:
      '`timeout` errors when emissions are too slow.',
  },
  {
    id: 'rx-race',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'race'],
    scenario:
      'You query two redundant endpoints and want whichever responds first. Operator?',
    choices: [
      '`race(a$, b$)` — mirrors the first to emit',
      '`forkJoin` — emits first only',
      '`combineLatest` completes on first',
      '`zip` cancels the slower source automatically always',
    ],
    correctIndex: 0,
    explanation:
      '`race` subscribes to all and mirrors the winner (others unsubscribed).',
  },
  {
    id: 'rx-zip',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'zip'],
    scenario:
      'Pair clicks with index positions pairwise waiting for both sides. Operator?',
    choices: [
      '`zip(clicks$, positions$)` — pairs by index',
      '`combineLatest` pairs by index only',
      '`withLatestFrom` waits for equal counts',
      '`merge` pairs values',
    ],
    correctIndex: 0,
    explanation:
      '`zip` pairs nth emissions; slower source gates the pair.',
  },
  {
    id: 'rx-iif',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators', 'conditional'],
    scenario:
      'At subscription time, choose cached$ vs network$ based on a flag. Helper?',
    choices: [
      '`iif(() => useCache, cached$, network$)`',
      '`switchMap` without a source',
      '`of(iif)`',
      '`partition` replaces iif for one-shot choice',
    ],
    correctIndex: 0,
    explanation:
      '`iif` defers choosing a source until subscribe.',
  },
  {
    id: 'rx-partition',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators'],
    scenario:
      'Split a number stream into even$ and odd$ without duplicating side-effectful upstream work carelessly. Approach?',
    choices: [
      '`partition(source$, predicate)` (mind multicasting if upstream is cold/expensive)',
      '`filter` twice on the same cold HTTP without share — always free',
      '`race` even vs odd',
      '`reduce` splits streams',
    ],
    correctIndex: 0,
    explanation:
      '`partition` returns two filtered observables; share upstream if needed.',
  },
  {
    id: 'rx-scan',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'scan'],
    scenario:
      'You accumulate cart totals over a stream of add/remove events, emitting after each. Operator?',
    choices: [
      '`scan((acc, event) => nextAcc, initial)`',
      '`reduce` emits intermediate values each time identically to scan',
      '`count` accumulates money',
      '`max` tracks running totals of objects',
    ],
    correctIndex: 0,
    explanation:
      '`scan` is running reduce; `reduce` waits until complete.',
  },
  {
    id: 'rx-reduce',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['operators', 'reduce'],
    scenario:
      'Sum all numbers and emit once when the source completes. Operator?',
    choices: [
      '`reduce((a, b) => a + b, 0)`',
      '`scan` only emits once at complete by default',
      '`count` returns the sum of values',
      '`max` with strings sums numbers',
    ],
    correctIndex: 0,
    explanation:
      '`reduce` emits the final accumulated value on completion.',
  },
  {
    id: 'rx-buffer-time',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['operators', 'buffering'],
    scenario:
      'Batch analytics events every 2 seconds into arrays. Operator family?',
    choices: [
      '`bufferTime(2000)` (or `buffer`/`bufferCount` variants)',
      '`debounceTime` batches into arrays',
      '`windowTime` always emits arrays not observables',
      '`sampleTime` aggregates lists',
    ],
    correctIndex: 0,
    explanation:
      'Buffer operators collect emissions into arrays by time/count/boundary.',
  },
  {
    id: 'rx-window-toggle',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators', 'window'],
    scenario:
      'You need nested observables of events between open/close signals rather than arrays. Family?',
    choices: [
      '`window` / `windowToggle` / `windowTime` producing higher-order observables',
      '`buffer` produces inner observables',
      '`mergeAll` creates windows',
      '`concatAll` on numbers',
    ],
    correctIndex: 0,
    explanation:
      'Window operators emit Observables of Observables; buffer emits arrays.',
  },
  {
    id: 'rx-group-by',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'groupBy'],
    scenario:
      'Partition a stream of orders by `customerId` into per-customer streams. Operator?',
    choices: [
      '`groupBy(o => o.customerId)` then flatten as needed',
      '`partition` by arbitrary key sets dynamically',
      '`reduce` to multiple streams',
      '`zip` by customerId',
    ],
    correctIndex: 0,
    explanation:
      '`groupBy` creates a `GroupedObservable` per key.',
  },
  {
    id: 'rx-pluck-deprecated',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators', 'map'],
    scenario:
      'Older code uses `pluck("user", "id")`. Modern replacement?',
    choices: [
      '`map(u => u.user.id)` (optional chaining as needed)',
      '`tap` for property access',
      '`reduce` to pick keys',
      '`pluck` is the only supported way in RxJS 8+',
    ],
    correctIndex: 0,
    explanation:
      '`pluck` was deprecated in favor of `map`.',
  },
  {
    id: 'rx-first-value-from',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['interop', 'promises'],
    scenario:
      'In an async function you need the first emission as a Promise. Helper?',
    choices: [
      '`firstValueFrom(obs$)` (or `lastValueFrom`)',
      '`.toPromise()` is the long-term recommended API',
      '`obs$.then()`',
      '`Promise.resolve(obs$)` unwraps emissions',
    ],
    correctIndex: 0,
    explanation:
      '`firstValueFrom`/`lastValueFrom` replaced `toPromise()`.',
  },
  {
    id: 'rx-from-event',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['creation', 'dom'],
    scenario:
      'Turn button clicks into a stream with automatic teardown on unsubscribe. Creation fn?',
    choices: [
      '`fromEvent(button, "click")`',
      '`of(button.onclick)`',
      '`new Subject()` assigned from HTML attributes only',
      '`defer(() => clicks)` without binding',
    ],
    correctIndex: 0,
    explanation:
      '`fromEvent` adds/removes listeners with subscription lifecycle.',
  },
  {
    id: 'rx-defer',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['creation', 'defer'],
    scenario:
      'Each subscription should call `Date.now()` fresh for a timestamp cold stream. Why `defer`?',
    choices: [
      '`defer(() => of(Date.now()))` runs the factory per subscriber',
      '`of(Date.now())` already defers until subscribe',
      '`defer` multicasts by default',
      '`interval` is required for timestamps',
    ],
    correctIndex: 0,
    explanation:
      '`of(Date.now())` captures now at creation; `defer` delays execution.',
  },
  {
    id: 'rx-interval-timer',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['creation', 'time'],
    scenario:
      'Emit 0,1,2… every second until unsubscribed. Creation?',
    choices: [
      '`interval(1000)` (or `timer(0, 1000)`)',
      '`delay(1000)` alone as a source',
      '`animateFrame` in RxJS core',
      '`range(Infinity)` timed',
    ],
    correctIndex: 0,
    explanation:
      '`interval`/`timer` are the standard periodic sources.',
  },
  {
    id: 'rx-ajax-vs-fetch',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['http', 'creation'],
    scenario:
      'In Angular apps, which HTTP approach is idiomatic vs raw RxJS ajax?',
    choices: [
      'Prefer Angular `HttpClient` (returns observables); `ajax` from rxjs/ajax is alternative outside Angular',
      'Only `ajax` works inside Angular',
      '`fetch` returns observables natively',
      'HttpClient returns Promises only',
    ],
    correctIndex: 0,
    explanation:
      'HttpClient integrates DI, interceptors, and typing; it’s the Angular default.',
  },
  {
    id: 'rx-subject-asobservable',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['subjects', 'encapsulation'],
    scenario:
      'A service exposes a stream but must prevent consumers from `.next`ing. Pattern?',
    choices: [
      'Keep a private `Subject`/`BehaviorSubject` and expose `asObservable()`',
      'Export the Subject publicly for convenience',
      'Use `shareReplay` instead of hiding next',
      'Consumers should call `subject.error` to emit',
    ],
    correctIndex: 0,
    explanation:
      '`asObservable()` hides the observer API from consumers.',
  },
  {
    id: 'rx-asyncsubject',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['subjects'],
    scenario:
      'You only care about the final result of a computation when it completes. Subject kind?',
    choices: [
      '`AsyncSubject` — emits last value on complete',
      '`BehaviorSubject` without initial value',
      '`ReplaySubject(0)` emits last on complete only',
      '`VoidSubject`',
    ],
    correctIndex: 0,
    explanation:
      '`AsyncSubject` is last-value-on-complete semantics.',
  },
  {
    id: 'rx-multicast-connect',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['multicasting'],
    scenario:
      'Older code uses `multicast(() => new Subject())` + `connect()`. Modern preference?',
    choices: [
      '`share` / `shareReplay` factories instead of manual connectables in most apps',
      'Always manual `ConnectableObservable`',
      'Multicasting is removed from RxJS',
      '`publish` without refCount is required',
    ],
    correctIndex: 0,
    explanation:
      '`share` operators cover common multicast use cases with less boilerplate.',
  },
  {
    id: 'rx-share-config',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['multicasting', 'share'],
    scenario:
      'You need share that resets when subscribers drop to zero and errors are not sticky forever. Think about?',
    choices: [
      '`share({ resetOnError, resetOnComplete, resetOnRefCountZero })` configuration',
      '`share` has no configuration object ever',
      'Only `shareReplay` can reset',
      'Resetting is done with `map`',
    ],
    correctIndex: 0,
    explanation:
      'Modern `share` accepts reset semantics for teardown/error behavior.',
  },
  {
    id: 'rx-catch-rethrow',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['error-handling'],
    scenario:
      'You log an error then let it continue failing downstream. Pattern?',
    choices: [
      '`catchError(err => { log(err); return throwError(() => err); })`',
      '`tap` can replace catchError for recovery',
      '`retry(0)` rethrows after logging automatically',
      'Return `EMPTY` to rethrow',
    ],
    correctIndex: 0,
    explanation:
      'Recover by returning a new observable; rethrow with `throwError` if needed.',
  },
  {
    id: 'rx-empty-never-of',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['creation'],
    scenario:
      'Which source completes immediately without emissions vs never emits/completes?',
    choices: [
      '`EMPTY` completes sync with no values; `NEVER` neither emits nor completes',
      '`of()` never completes',
      '`NEVER` completes immediately',
      '`EMPTY` emits `undefined`',
    ],
    correctIndex: 0,
    explanation:
      '`EMPTY` vs `NEVER` are fundamental completion semantics.',
  },
  {
    id: 'rx-defaultifempty',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['operators'],
    scenario:
      'A search may complete with no results; UI should get a fallback value. Operator?',
    choices: [
      '`defaultIfEmpty(fallback)`',
      '`startWith` after complete',
      '`endWith` only on error',
      '`throwIfEmpty` supplies defaults',
    ],
    correctIndex: 0,
    explanation:
      '`defaultIfEmpty` emits a value if the source completes empty.',
  },
  {
    id: 'rx-throwifempty',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators'],
    scenario:
      'A required lookup completing with no emission should error. Operator?',
    choices: [
      '`throwIfEmpty(() => new NotFoundError())`',
      '`defaultIfEmpty` errors by default',
      '`isEmpty` throws',
      '`count()` throws when zero',
    ],
    correctIndex: 0,
    explanation:
      '`throwIfEmpty` converts empty completion into an error.',
  },
  {
    id: 'rx-pairwise',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators'],
    scenario:
      'Detect whether scroll position increased vs previous emission. Handy operator?',
    choices: [
      '`pairwise()` then compare `[prev, curr]`',
      '`bufferCount(1)`',
      '`single()`',
      '`elementAt(2)` for every pair',
    ],
    correctIndex: 0,
    explanation:
      '`pairwise` emits sliding pairs of consecutive values.',
  },
  {
    id: 'rx-distinct-key',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators', 'distinct'],
    scenario:
      'Skip consecutive duplicate user ids but allow the same id later after others. Operator?',
    choices: [
      '`distinctUntilChanged()` (optionally with comparer)',
      '`distinct()` — same as untilChanged for unbounded memory always better',
      '`unique()` built-in',
      '`filter` without state can compare to previous alone',
    ],
    correctIndex: 0,
    explanation:
      '`distinctUntilChanged` suppresses consecutive duplicates; `distinct` tracks all-seen keys.',
  },
  {
    id: 'rx-sample-time',
    track: 'rxjs',
    difficulty: 'mid',
    topics: ['operators', 'time'],
    scenario:
      'Mousemove is noisy; you want the latest position every 100ms while moving. Operator?',
    choices: [
      '`sampleTime(100)` / `auditTime(100)` style sampling',
      '`debounceTime(100)` emits continuously during movement the same way',
      '`delay(100)` samples',
      '`throttleTime` cannot limit mousemove',
    ],
    correctIndex: 0,
    explanation:
      'Sampling/throttling limits emission rate while tracking latest values.',
  },
  {
    id: 'rx-concat-vs-merge',
    track: 'rxjs',
    difficulty: 'junior',
    topics: ['operators', 'combination'],
    scenario:
      '`concat(a$, b$)` vs `merge(a$, b$)` — key difference?',
    choices: [
      '`concat` waits for each to complete before the next; `merge` interleaves concurrently',
      'They are identical aliases',
      '`merge` always sequential',
      '`concat` races sources',
    ],
    correctIndex: 0,
    explanation:
      'Concat is sequential subscription; merge is concurrent.',
  },
  {
    id: 'rx-startwith-loading',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['operators', 'ux'],
    scenario:
      'UI state stream should emit `{loading:true}` immediately then data. Pattern?',
    choices: [
      '`startWith({loading:true})` before mapping HTTP results',
      '`endWith({loading:true})` at the beginning',
      '`pairLoader` operator built-in',
      'Only Subjects can express loading',
    ],
    correctIndex: 0,
    explanation:
      '`startWith` seeds synchronous initial UI state.',
  },
  {
    id: 'rx-higher-order-flatten',
    track: 'rxjs',
    difficulty: 'senior',
    topics: ['higher-order', 'fundamentals'],
    scenario:
      '`map(() => http.get())` produces `Observable<Observable<T>>`. What do you need?',
    choices: [
      'A flattening operator (`mergeMap`/`switchMap`/…) or `mergeAll`',
      'Another `map` flattens automatically',
      '`subscribe` inside `map` is required by RxJS style guides',
      'Higher-order observables are illegal',
    ],
    correctIndex: 0,
    explanation:
      'Flattening operators subscribe to inners and emit their values.',
  },
];
