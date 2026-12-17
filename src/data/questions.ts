import type { Question } from '../lib/types';
import { angularEcosystemQuestions } from './angular-ecosystem-questions';
import { accessibilityQuestions } from './extras/accessibility';
import { angularExtra } from './extras/angular';
import { browserQuestions } from './extras/browser';
import { cssQuestions } from './extras/css';
import { designTokensQuestions } from './extras/design-tokens';
import { frontendDddQuestions } from './extras/frontend-ddd';
import { frontendSystemDesignQuestions } from './extras/frontend-system-design';
import { gitQuestions } from './extras/git';
import { htmlSemanticsQuestions } from './extras/html-semantics';
import { javascriptExtra } from './extras/javascript';
import { networkingQuestions } from './extras/networking';
import { ngrxExtra } from './extras/ngrx';
import { performanceQuestions } from './extras/performance';
import { renderingQuestions } from './extras/rendering';
import { rxjsExtra } from './extras/rxjs';
import { securityQuestions } from './extras/security';
import { testingQuestions } from './extras/testing';
import { typescriptExtra } from './extras/typescript';

const jsTsQuestions: Question[] = [
  {
    id: 'js-closure-cart',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['closures', 'scope'],
    scenario:
      'You build a shopping-cart helper. Each “Add” button should remember its own product id when clicked later. After the loop finishes, every button logs the last product id. What is the root cause?',
    code: `const products = ['sku-1', 'sku-2', 'sku-3'];
const buttons = [];

for (var i = 0; i < products.length; i++) {
  const btn = document.createElement('button');
  btn.onclick = function () {
    console.log(products[i]);
  };
  buttons.push(btn);
}

buttons[0].onclick(); // expected 'sku-1'`,
    choices: [
      'The click handlers close over the shared loop variable `i`, which is `3` after the loop',
      '`products` is mutated after the loop, so every handler sees the last item',
      '`onclick` cannot capture values from a `for` loop in modern browsers',
      'Creating buttons in a loop is illegal; handlers only work with event delegation',
    ],
    correctIndex: 0,
    explanation:
      '`var i` is function-scoped, so every handler shares one `i`. After the loop, `i === 3` and `products[3]` is `undefined`. Use `let`, or capture `products[i]` in a per-iteration binding / factory.',
  },
  {
    id: 'js-this-dashboard',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['this', 'binding'],
    scenario:
      'A dashboard class refreshes metrics on an interval. After wiring `setInterval(this.refresh, 5000)`, `this.metrics` throws inside `refresh`. Why?',
    code: `class Dashboard {
  metrics = [];
  refresh() {
    console.log(this.metrics.length);
  }
  start() {
    setInterval(this.refresh, 5000);
  }
}`,
    choices: [
      '`setInterval` calls `refresh` as a bare function, so `this` is no longer the Dashboard instance',
      'Class fields like `metrics` are not visible inside methods',
      '`setInterval` always runs in a Worker where `this` is undefined',
      'You must use `setTimeout` instead of `setInterval` with class methods',
    ],
    correctIndex: 0,
    explanation:
      'Passing `this.refresh` detaches the method. Prefer `setInterval(() => this.refresh(), 5000)` or `this.refresh.bind(this)`.',
  },
  {
    id: 'js-async-race',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['async', 'promises'],
    scenario:
      'A search box fires a request on every keystroke. Slow responses sometimes overwrite newer results. Which approach best fixes the race without a library?',
    code: `let latestQuery = '';

async function onSearch(query) {
  latestQuery = query;
  const results = await fetchResults(query);
  render(results); // can show stale data
}`,
    choices: [
      'Ignore the response unless `query === latestQuery` when it resolves (or abort with AbortController)',
      'Always `await` inside a `for` loop so requests run strictly one after another',
      'Wrap `fetchResults` in `Promise.all` so older requests finish first',
      'Convert `onSearch` to a generator; that automatically cancels previous yields',
    ],
    correctIndex: 0,
    explanation:
      'Out-of-order completions are normal with concurrent fetches. Gate rendering on the latest query (or abort prior requests with `AbortController`).',
  },
  {
    id: 'js-promise-error-ui',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['async', 'promises', 'error-handling'],
    scenario:
      'Your profile page loads user data then preferences. If preferences fail, the whole screen goes blank even though user data succeeded. Looking at the code, what happens?',
    code: `async function loadProfile(id) {
  const user = await api.getUser(id);
  const prefs = await api.getPrefs(id);
  return { user, prefs };
}

loadProfile(42).then(renderProfile);`,
    choices: [
      'A rejection from `getPrefs` rejects the whole async function, so `.then(renderProfile)` never runs and there is no `.catch`',
      '`await` swallows errors, so `prefs` becomes `undefined` and `renderProfile` crashes later',
      '`getUser` and `getPrefs` run in parallel, and the first failure cancels both',
      'Returning an object from an async function always converts properties into promises',
    ],
    correctIndex: 0,
    explanation:
      'Unhandled rejections skip the success path. Catch preference failures (or use `Promise.allSettled`) and still render the user with a fallback.',
  },
  {
    id: 'js-event-delegation',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['dom', 'events'],
    scenario:
      'A infinite-scroll feed appends hundreds of “Like” buttons. Attaching a listener to each button makes scrolling janky and leaks memory when rows are removed. What is the better pattern?',
    choices: [
      'Attach one listener on a stable parent and use `event.target` / `closest` to handle likes (event delegation)',
      'Use `onclick` HTML attributes generated as strings for each new button',
      'Disable event listeners and poll the DOM every 100ms for clicked buttons',
      'Wrap every button in an iframe so listeners are isolated and cheaper',
    ],
    correctIndex: 0,
    explanation:
      'Delegation keeps a constant number of listeners on a long-lived ancestor and works for dynamically added rows.',
  },
  {
    id: 'js-prototype-extend',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['prototypes', 'classes'],
    scenario:
      'A legacy analytics SDK monkey-patches `Array.prototype.includes` for old browsers. After your app bundles a modern polyfill, some feature checks behave oddly. What risk does mutating built-in prototypes introduce in a real codebase?',
    choices: [
      'Other code (or polyfills) may depend on the native behavior; conflicting patches create hard-to-debug, environment-specific bugs',
      'Prototype mutations are rolled back after each module evaluates, so they never affect production',
      'Browsers forbid changing `Array.prototype`, so the patch is a no-op',
      'Only TypeScript compiles care about prototypes; runtime JavaScript ignores them',
    ],
    correctIndex: 0,
    explanation:
      'Shared globals are part of your public contract with every dependency. Prefer local helpers or well-known polyfills instead of ad-hoc prototype patches.',
  },
  {
    id: 'js-closure-private',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['closures', 'modules'],
    scenario:
      'You need a rate limiter that keeps an internal counter callers cannot reset. Without classes or `#private` fields, which approach correctly encapsulates the counter?',
    code: `// Goal: createLimiter(3).try() succeeds 3 times, then false`,
    choices: [
      'Return methods from a factory that close over a `let count` in the outer function scope',
      'Hang `count` on `window.__rateLimitCount` so every module shares one counter',
      'Store the counter as a property on the returned object and document “please do not touch”',
      'Serialize the counter into `localStorage` on every call so it cannot be mutated in memory',
    ],
    correctIndex: 0,
    explanation:
      'A factory closure keeps `count` truly private to the returned API. Putting it on the returned object or globals still allows mutation.',
  },
  {
    id: 'js-this-extract',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['this', 'binding'],
    scenario:
      'In a React-like UI (or vanilla), you extract `const { save } = formController` and call `save()` from a submit handler. Inside `save`, `this.model` is wrong. What went wrong?',
    code: `const formController = {
  model: { dirty: true },
  save() {
    return api.post(this.model);
  },
};

const { save } = formController;
save();`,
    choices: [
      'Destructuring copies the function without its receiver, so `this` is no longer `formController`',
      'Object methods cannot be called outside the object literal where they were defined',
      '`api.post` rebinds `this` of the caller automatically',
      'Only arrow functions may be destructured from objects',
    ],
    correctIndex: 0,
    explanation:
      'Method extraction loses the implicit `this` binding. Use `formController.save()`, an arrow that closes over the object, or `.bind`.',
  },
  {
    id: 'js-microtask-order',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['async', 'event-loop'],
    scenario:
      'A payment form must show “Processing…” before awaiting the charge API, then show success. A teammate logs unexpected order. What does this print?',
    code: `console.log('A');
Promise.resolve().then(() => console.log('B'));
setTimeout(() => console.log('C'), 0);
console.log('D');`,
    choices: [
      'A, D, B, C — microtasks run before the next macrotask timer',
      'A, B, D, C — promises always run before the next line of sync code',
      'A, D, C, B — timers beat microtasks',
      'B, A, D, C — scheduling a promise runs it immediately',
    ],
    correctIndex: 0,
    explanation:
      'Synchronous code finishes first (`A`, `D`), then the promise microtask (`B`), then the timeout macrotask (`C`).',
  },
  {
    id: 'js-dom-batch',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['dom', 'performance'],
    scenario:
      'A report page inserts 2,000 table rows one by one with `table.appendChild(row)` in a loop and the UI freezes. What is the most practical first fix?',
    choices: [
      'Build rows in a `DocumentFragment` (or batch HTML) and append once to minimize layout thrashing',
      'Wrap each `appendChild` in its own `setTimeout(fn, 0)` so the browser can paint between rows',
      'Replace `<table>` with nested `<div>`s; tables cannot be updated efficiently',
      'Disable CSS while inserting; style recalculation is the only cost',
    ],
    correctIndex: 0,
    explanation:
      'Repeated live-DOM inserts force layout/paint work. Fragment (or virtualization) batches mutations.',
  },
  {
    id: 'js-equality-api',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['coercion', 'equality'],
    scenario:
      'An API returns numeric ids as strings. A filter uses `userId == selectedId` and sometimes matches the wrong row when `selectedId` is `0` or empty. What is the safer production approach?',
    choices: [
      'Normalize types explicitly (e.g. `String(a) === String(b)` or compare numbers after `Number(...)`) and avoid `==`',
      'Always use `==` because it “just works” across JSON boundaries',
      'Compare with `Object.is` only; it coerces strings to numbers for you',
      'Rely on `===` without normalizing — JSON numbers and strings are identical at runtime',
    ],
    correctIndex: 0,
    explanation:
      '`==` coercion is a footgun at API boundaries. Normalize to one type, then use strict equality.',
  },
  {
    id: 'js-module-state',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['modules', 'state'],
    scenario:
      'Two feature modules both `import { cache } from "./sessionCache.js"`. Module A clears the cache on logout; Module B still sees stale entries until refresh. Why can that happen with ES modules?',
    choices: [
      'ES modules are singletons — both imports share the same live bindings / exported object, so unexpected shared mutable state is easy',
      'Each import gets a deep clone of exports, so A clearing cache cannot affect B; the bug must be elsewhere',
      'Browsers isolate module state per `<script type="module">` tag only, never per URL',
      'Named exports are copied by value on import, so mutating `cache` in A never reaches B',
    ],
    correctIndex: 0,
    explanation:
      'Module instances are cached by URL. Exported mutable objects are shared application state — design explicit APIs for reset.',
  },
  {
    id: 'js-class-super',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['classes', 'prototypes'],
    scenario:
      'You extend a base `HttpClient` and override `request`. In the subclass constructor you read `this.baseUrl` before `super(...)`. What happens?',
    code: `class SecureClient extends HttpClient {
  constructor(baseUrl) {
    this.apiKey = 'x';
    super(baseUrl);
  }
}`,
    choices: [
      'It throws — you must call `super` before using `this` in a derived constructor',
      'It works; `this` is always available in constructors',
      'It silently ignores `this.apiKey` until after `super`',
      'Only arrow constructors have this restriction',
    ],
    correctIndex: 0,
    explanation:
      'Derived constructors cannot access `this` until `super(...)` finishes initializing the parent instance.',
  },
  {
    id: 'js-debounce-search',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['async', 'closures'],
    scenario:
      'Product search should wait until the user pauses typing for 300ms. A naive `setTimeout` on every keypress still fires many requests. What is missing?',
    choices: [
      'Clear the previous timeout id (stored in a closed-over variable) before scheduling a new one — classic debounce',
      'Use `async/await` instead of `setTimeout`; awaits automatically coalesce',
      'Increase the delay to 3000ms so overlaps become unlikely',
      'Call `fetch` with `cache: "force-cache"` so duplicate queries are free',
    ],
    correctIndex: 0,
    explanation:
      'Debounce needs to cancel the pending timer on each new event; otherwise every keypress still schedules work.',
  },
  {
    id: 'ts-narrow-api',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['narrowing', 'unions'],
    scenario:
      'A webhook payload is `Success | Failure`. Inside `if (payload.status === "ok")` you still get a type error reading `payload.data`. The types look correct. What is the usual cause?',
    code: `type Success = { status: string; data: User };
type Failure = { status: string; error: string };

function handle(payload: Success | Failure) {
  if (payload.status === 'ok') {
    return payload.data; // error?
  }
}`,
    choices: [
      '`status` is typed as plain `string`, so `"ok"` does not narrow the union — use string literal types (`"ok" | "error"`)',
      'TypeScript never narrows on property checks; you must use `instanceof`',
      'Union members must not share property names or narrowing is disabled',
      'You need `payload is Success` even when discriminant fields are literal types',
    ],
    correctIndex: 0,
    explanation:
      'Discriminated unions need literal discriminants. Widening to `string` prevents control-flow narrowing.',
  },
  {
    id: 'ts-unknown-json',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['unknown', 'any', 'narrowing'],
    scenario:
      'You parse untrusted JSON from localStorage for feature flags. A teammate types it as `any` so the app compiles. What is the safer TypeScript approach?',
    choices: [
      'Type the value as `unknown`, then narrow / validate (type guards or a schema) before use',
      'Keep `any` — it is the idiomatic type for JSON',
      'Cast with `as FeatureFlags` immediately; casts validate at runtime',
      'Use `Object` as the type; it provides the same safety as `unknown`',
    ],
    correctIndex: 0,
    explanation:
      '`unknown` forces validation. `as` casts and `any` both skip checking and can hide corrupt data.',
  },
  {
    id: 'ts-generics-repo',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['generics'],
    scenario:
      'You write a repository helper `getById(id)` used for `User`, `Order`, and `Product`. Returning `any` loses autocomplete. What is the right generic design?',
    code: `// Want: getById<User>(...) returns Promise<User | null>`,
    choices: [
      'Parameterize the function: `function getById<T>(id: string): Promise<T | null>` (or bind `T` on a `Repo<T>` class)',
      'Overload three separate functions only — generics cannot express this',
      'Return `Promise<object | null>` and cast at each call site',
      'Use `Function` as the return type so callers decide',
    ],
    correctIndex: 0,
    explanation:
      'Generics keep one implementation while preserving the caller’s element type through the API.',
  },
  {
    id: 'ts-utility-partial',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['utility-types'],
    scenario:
      'A settings form submits only changed fields to `PATCH /settings`. The full `Settings` type requires every key. Which utility type models the request body?',
    choices: [
      '`Partial<Settings>` — all properties optional',
      '`Required<Settings>` — makes sense for PATCH bodies',
      '`Readonly<Settings>` — allows omitting keys at compile time',
      '`Record<string, Settings>` — maps each field to the whole settings object',
    ],
    correctIndex: 0,
    explanation:
      '`Partial<T>` is the standard model for sparse update payloads. Pair it with runtime validation as needed.',
  },
  {
    id: 'ts-utility-pick',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['utility-types'],
    scenario:
      'A public user card UI should only receive `id`, `name`, and `avatarUrl` from `User`, which also contains email and tokens. Best type for the props?',
    choices: [
      '`Pick<User, "id" | "name" | "avatarUrl">`',
      '`Omit` is impossible here; copy-paste a new interface always',
      '`Partial<User>` so tokens can be undefined but still present on the type',
      '`User[]` because cards are always rendered in lists',
    ],
    correctIndex: 0,
    explanation:
      '`Pick` creates a focused view type so secrets on `User` cannot be passed accidentally to presentational components.',
  },
  {
    id: 'ts-excess-props',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['object-types', 'excess-property'],
    scenario:
      'A chart component accepts `Options`. Passing an object literal with a typo’d option is a TypeScript error, but the same object assigned to a variable first is allowed. Why does this matter in UI code?',
    code: `type Options = { responsive: boolean };
const opts = { responsive: true, animaion: true };
renderChart(opts); // often OK
renderChart({ responsive: true, animaion: true }); // error`,
    choices: [
      'Excess property checks mainly apply to fresh object literals; variables are checked structurally and may hide typos',
      'TypeScript only type-checks JSX, not object literals in `.ts` files',
      'Once a variable exists, all extra keys are stripped at compile time',
      '`animaion` is a reserved chart option, so literals are rejected for security',
    ],
    correctIndex: 0,
    explanation:
      'Freshness checks catch typos in literals. Intermediate variables rely on structural typing — prefer `satisfies Options` or annotate the variable.',
  },
  {
    id: 'ts-readonly-mutation',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['utility-types', 'immutability'],
    scenario:
      'A shared feature-flag config is typed `Readonly<Flags>` but a function still mutates `flags.beta = true` at runtime and other pages flicker. What did TypeScript not guarantee?',
    choices: [
      '`Readonly` is a compile-time constraint only — runtime mutation is still possible unless you also avoid mutating / use immutable updates',
      '`Readonly` freezes the object with `Object.freeze` automatically',
      'Mutations on readonly types throw TypeErrors in every JS engine',
      'Readonly types are erased to `const` enums that cannot change',
    ],
    correctIndex: 0,
    explanation:
      'TypeScript types are erased. Immutability needs coding discipline (and optionally `Object.freeze` or immutable libraries).',
  },
  {
    id: 'ts-module-types',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['modules', 'types'],
    scenario:
      'You need a type-only import of `User` for annotations, but the bundler still includes a runtime import and pulls a heavy module into the client. What should you do?',
    choices: [
      'Use `import type { User } from "..."` (or `import { type User }`) so it is erased and not emitted as a runtime import',
      'Always import values; TypeScript tree-shakes type-only names automatically in all configs',
      'Put types in `.json` files so bundlers ignore them',
      'Duplicate the `User` interface in every file to avoid imports',
    ],
    correctIndex: 0,
    explanation:
      '`import type` makes the intent clear and ensures elision even when `isolatedModules` / bundlers are picky.',
  },
  {
    id: 'ts-generic-constraints',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['generics'],
    scenario:
      'You write `function pluck<T>(items: T[], key: string)` but callers can pass keys that do not exist on `T`. How do you tighten it?',
    choices: [
      'Constrain the key: `function pluck<T, K extends keyof T>(items: T[], key: K): T[K][]`',
      'Change `key` to `any` so TypeScript stops checking',
      'Return `unknown[]` and cast inside the caller',
      'Use `Object.keys` return type — it is already `keyof T`',
    ],
    correctIndex: 0,
    explanation:
      '`K extends keyof T` ties the key to real properties and preserves the value type in the return position.',
  },
  {
    id: 'ts-narrow-in',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['narrowing'],
    scenario:
      'A node in a UI tree is `TextNode | ElementNode`. You need to read `children` only on elements. Which narrowing is idiomatic?',
    code: `type TextNode = { type: 'text'; value: string };
type ElementNode = { type: 'element'; children: Node[] };`,
    choices: [
      'Check the discriminant: `if (node.type === "element")` then use `node.children`',
      'Use `node.children!` non-null assertion without a check',
      'Cast `node as any` whenever you need children',
      'Prefer `typeof node === "object"` — that narrows to `ElementNode`',
    ],
    correctIndex: 0,
    explanation:
      'Discriminated unions with a literal `type` field are the standard, readable narrowing pattern for ASTs and UI trees.',
  },
  {
    id: 'ts-any-escape',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['any', 'unknown'],
    scenario:
      'A legacy `// @ts-nocheck` module exports helpers typed as `any`. After importing one into a strict file, your careful types start failing quietly. Why is `any` contagious?',
    choices: [
      'Values typed `any` disable type checking through assignments and calls, poisoning otherwise strict code',
      '`any` is identical to `unknown` under `strict` mode',
      '`any` only affects the declaring file; imports re-infer concrete types',
      'TypeScript converts `any` to `never` at module boundaries',
    ],
    correctIndex: 0,
    explanation:
      '`any` opts out of the type system. Wrap legacy APIs with typed façades or `unknown` + validators at the boundary.',
  },
  {
    id: 'ts-satisfies',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['object-types', 'inference'],
    scenario:
      'You configure routes as a const object and want both key autocomplete and literal value types, without widening to `string`. Which pattern helps?',
    code: `const routes = {
  home: '/',
  user: '/users/:id',
};`,
    choices: [
      'Use `as const` and/or `satisfies Record<string, string>` so values stay literal while still checking the shape',
      'Annotate as `Record<string, string>` only — that preserves `"/"` as a string literal type',
      'Avoid typing; JavaScript objects keep literal types forever',
      'Convert the object to a `Map` — Maps preserve literal keys in TypeScript automatically',
    ],
    correctIndex: 0,
    explanation:
      '`as const` keeps literal types; `satisfies` validates against a shape without widening inference the way a wide annotation would.',
  },
  {
    id: 'js-optional-chain',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['nullish', 'api-boundaries'],
    scenario:
      'A checkout summary reads `order.customer.address.city`. Sometimes `customer` is missing for guest carts and the page crashes. Which expression is the safest defaulting approach?',
    choices: [
      '`order.customer?.address?.city ?? "Unknown"` — optional chaining plus nullish coalescing',
      '`order.customer.address.city || "Unknown"` — never throws if customer is missing',
      '`order.customer.address.city ?? "Unknown"` — `??` also guards missing parents',
      '`order!.customer!.address!.city` — non-null assertions add runtime checks',
    ],
    correctIndex: 0,
    explanation:
      'Optional chaining short-circuits on nullish parents; `??` supplies a default only for `null`/`undefined`.',
  },
  {
    id: 'js-array-mutation',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['immutability', 'state'],
    scenario:
      'In a UI state update you do `state.items.push(newItem)` and wonder why memoized child lists do not update. What is the issue?',
    choices: [
      'Mutating the same array keeps the same reference, so reference-based change detection / memoization may skip re-renders',
      '`push` is asynchronous and applies after paint',
      'Arrays are value types, so mutation always creates a new reference',
      'Memoization only cares about deep equality, never references',
    ],
    correctIndex: 0,
    explanation:
      'Immutable updates (`[...items, newItem]`) produce a new reference that reactive UIs can detect.',
  },
  {
    id: 'js-map-vs-object',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['collections', 'data-structures'],
    scenario:
      'You cache API responses keyed by arbitrary user-entered strings, including keys like `"__proto__"`. Using a plain object caused surprising prototype pollution symptoms. What should you use instead?',
    choices: [
      '`Map` (or `Object.create(null)`) so keys are not mixed with inherited object properties',
      'Always `JSON.stringify` the key and store on `window`',
      'A sparse array indexed by `key.length`',
      '`WeakSet` of response bodies keyed by string',
    ],
    correctIndex: 0,
    explanation:
      '`Map` treats keys as map entries, not object properties, avoiding prototype key collisions.',
  },
  {
    id: 'js-weakmap-cache',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['collections', 'memory'],
    scenario:
      'You attach per-DOM-node metadata without preventing garbage collection when nodes are removed. Which structure fits?',
    choices: [
      '`WeakMap` with the element as key — entries can be collected when the node is unreachable',
      '`Map` from element to metadata — it never retains elements',
      'A global array of `{ node, meta }` pairs — GC ignores array references',
      '`localStorage` keyed by a CSS selector string',
    ],
    correctIndex: 0,
    explanation:
      '`WeakMap` holds keys weakly. Regular `Map` keeps nodes alive and can leak in long-lived SPAs.',
  },
  {
    id: 'js-structured-clone',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['cloning', 'data'],
    scenario:
      'You need a deep copy of a state tree that includes `Date`, `Map`, and nested objects before an undo snapshot. `JSON.parse(JSON.stringify(state))` drops or breaks some values. Better built-in?',
    choices: [
      '`structuredClone(state)` — supports many built-ins that JSON cannot round-trip',
      '`Object.assign({}, state)` — deep-clones nested objects',
      '`state.slice()` — works for plain objects',
      'Spread `{ ...state }` — recursively clones all levels',
    ],
    correctIndex: 0,
    explanation:
      'JSON loses `Date`/`Map`/etc. `structuredClone` is the modern deep-clone for structured-cloneable data (not functions).',
  },
  {
    id: 'js-abort-fetch',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['async', 'fetch', 'abort'],
    scenario:
      'A route change should cancel an in-flight product detail request. You already gate on `latestId`, but the network work still completes. What API cancels the request itself?',
    code: `const controller = new AbortController();
fetch(url, { signal: controller.signal });
// on navigate:
controller.abort();`,
    choices: [
      'Pass an `AbortSignal` to `fetch` and call `abort()` when the route changes',
      'Throw inside `.then` — that cancels the HTTP request on the wire',
      'Delete the `fetch` function from `window` mid-flight',
      'Only `XMLHttpRequest` supports cancellation; `fetch` cannot abort',
    ],
    correctIndex: 0,
    explanation:
      '`AbortController`/`AbortSignal` is the standard way to cancel `fetch` and many other async APIs.',
  },
  {
    id: 'js-dynamic-import',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['modules', 'performance'],
    scenario:
      'An admin settings panel is rarely opened. Shipping its chart library on first paint hurts LCP. What module pattern loads it on demand?',
    choices: [
      '`await import("./admin-charts.js")` inside the open-panel handler (dynamic import / code splitting)',
      'Put a second blocking `<script src>` at the top of `<head>`',
      'Use `eval` on a string of the chart library',
      'Duplicate the chart code into every route file so the bundler inlines it',
    ],
    correctIndex: 0,
    explanation:
      'Dynamic `import()` creates a split point so heavy code loads only when needed.',
  },
  {
    id: 'js-top-level-await',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['modules', 'async'],
    scenario:
      'A config module does `export const config = await loadConfig()`. Consumers that static-import it notice startup order changes. What is a real implication of top-level await?',
    choices: [
      'Importing modules wait for the async work; it can delay module evaluation graphs and should be used deliberately',
      'Top-level await runs in a separate thread and never blocks importers',
      'Browsers ignore top-level await outside Workers',
      'It converts the file into CommonJS automatically',
    ],
    correctIndex: 0,
    explanation:
      'Top-level await makes module evaluation asynchronous; dependent modules wait. Fine for boot config, risky if overused on critical path.',
  },
  {
    id: 'js-generator-lazy',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['generators', 'iteration'],
    scenario:
      'You process a huge log file line-by-line without loading everything into an array. Which approach fits best?',
    choices: [
      'An async generator / iterator that yields lines as they are read',
      '`fs.readFile` into one string then `.split("\\n")` only — always memory-cheap',
      'Recursively call `JSON.parse` on each byte',
      'Store every line on `window` for O(1) access',
    ],
    correctIndex: 0,
    explanation:
      'Generators/async iterators enable lazy pipelines so memory stays bounded.',
  },
  {
    id: 'js-proxy-validation',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['proxy', 'metaprogramming'],
    scenario:
      'A form model should throw if code assigns a negative `quantity`. Without rewriting every setter, which feature can intercept assignments?',
    choices: [
      '`Proxy` with a `set` trap that validates before forwarding to the target',
      '`Object.freeze` — it allows conditional writes based on value',
      '`with` statements wrapping the model',
      'Only TypeScript types can enforce this at runtime',
    ],
    correctIndex: 0,
    explanation:
      '`Proxy` intercepts operations. Types erase at runtime; freeze blocks all writes, not conditional validation.',
  },
  {
    id: 'js-event-loop-raf',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['event-loop', 'rendering'],
    scenario:
      'You animate a progress bar. Using `setTimeout(fn, 16)` drifts and looks janky versus the display refresh. What is the better browser API for visual frames?',
    choices: [
      '`requestAnimationFrame` — schedules work before the next paint, aligned with the refresh cycle',
      '`queueMicrotask` — runs once per frame automatically',
      '`alert()` in a loop to pace painting',
      '`document.write` on an interval',
    ],
    correctIndex: 0,
    explanation:
      '`requestAnimationFrame` is designed for animation callbacks tied to rendering.',
  },
  {
    id: 'js-json-stringify-undefined',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['json', 'serialization'],
    scenario:
      'You POST a settings object; optional fields set to `undefined` disappear from the JSON body, but `null` fields remain. Why?',
    code: `JSON.stringify({ a: 1, b: undefined, c: null });
// '{"a":1,"c":null}'`,
    choices: [
      '`JSON.stringify` omits object properties whose values are `undefined` (and drops `undefined` array elements differently), while `null` is preserved',
      '`undefined` and `null` are identical in JSON',
      'The HTTP layer strips all nullish values after stringify',
      'Only arrays keep `undefined` keys in JSON objects',
    ],
    correctIndex: 0,
    explanation:
      'JSON has `null` but not `undefined`. Know this when designing PATCH payloads vs “clear field” semantics.',
  },
  {
    id: 'js-number-precision',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['numbers', 'money'],
    scenario:
      'A cart totals money with `0.1 + 0.2` and shows `0.30000000000000004`. What is the practical fix for currency?',
    choices: [
      'Work in integer minor units (cents) or a decimal/money library — do not rely on binary floats for cash',
      'Always `Math.floor` prices so floats become safe',
      'Multiply by `Math.PI` to stabilize IEEE rounding',
      'Store money only as `BigInt` of dollars with no scale',
    ],
    correctIndex: 0,
    explanation:
      'IEEE-754 floats are binary approximations. Money needs integer cents or decimal arithmetic.',
  },
  {
    id: 'js-bigint-id',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['numbers', 'bigint'],
    scenario:
      'Snowflake IDs from an API exceed `Number.MAX_SAFE_INTEGER`. Parsing them with `JSON.parse` then using as numbers corrupts ids. What should you do?',
    choices: [
      'Keep them as strings (or parse with a reviver to `BigInt`) end-to-end — never coerce to Number',
      'Use `parseInt` — it preserves all integer bits beyond 2^53',
      'Cast with `Number(id)` twice to restore precision',
      'Store them in `Float32Array` for exact integers',
    ],
    correctIndex: 0,
    explanation:
      'Safe integers stop at 2^53-1. Large ids should stay strings/`BigInt` through the stack.',
  },
  {
    id: 'js-set-unique',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['collections'],
    scenario:
      'You need unique tags from a user input list while preserving first-seen order. Which one-liner-level approach is idiomatic?',
    choices: [
      '`[...new Set(tags)]` — `Set` keeps insertion order for primitives',
      '`tags.filter((t, i) => tags.lastIndexOf(t) === i)` only — `Set` cannot do uniqueness',
      '`Object.keys(tags)` — arrays do not work with Set',
      'Sort then dedupe only — order of first occurrence cannot be kept otherwise',
    ],
    correctIndex: 0,
    explanation:
      '`Set` iterates in insertion order, making unique-with-stable-order straightforward for primitives.',
  },
  {
    id: 'js-error-cause',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['error-handling'],
    scenario:
      'A service wrapper catches a low-level network error and throws `new Error("Checkout failed")`, losing the original stack/context. What modern pattern preserves the underlying error?',
    choices: [
      'Pass `{ cause: originalError }` into the `Error` constructor (and log/inspect `error.cause`)',
      'Overwrite `Error.prototype` globally with the original message',
      'Only stringify the original error into `localStorage`',
      'Errors cannot wrap other errors in JavaScript',
    ],
    correctIndex: 0,
    explanation:
      '`Error` `cause` chains failures without inventing ad-hoc `.original` fields.',
  },
  {
    id: 'js-private-fields',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['classes', 'encapsulation'],
    scenario:
      'A payment client must hide an API key from casual inspection of instances. You tried `this._apiKey` but callers still read it. What language feature enforces harder privacy?',
    code: `class Client {
  #apiKey;
  constructor(key) { this.#apiKey = key; }
}`,
    choices: [
      'True private fields (`#apiKey`) — they are not accessible outside the class body',
      'Prefixing with `_` — enforced by the JS engine at runtime',
      'Symbol keys — impossible to enumerate or access outside the module',
      '`Object.seal` — hides properties from `console.log`',
    ],
    correctIndex: 0,
    explanation:
      '`#private` fields are scope-enforced. `_` is convention only; Symbols can still leak if shared.',
  },
  {
    id: 'js-url-search-params',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['url', 'web-apis'],
    scenario:
      'You need to update `?page=` in the current URL without manual string hacks or breaking other query params. Best API?',
    choices: [
      '`URL` + `URLSearchParams` (`url.searchParams.set("page", "2")`) then `history.replaceState`',
      'Regex replace on `location.href` only',
      '`decodeURIComponent(location.hash)` for query strings',
      'Store paging only in `document.title`',
    ],
    correctIndex: 0,
    explanation:
      '`URL`/`URLSearchParams` correctly encode/decode and preserve unrelated params.',
  },
  {
    id: 'js-cors-cred',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['fetch', 'security', 'cors'],
    scenario:
      'Your SPA on `app.example.com` calls `api.example.com` with cookies. Requests work without cookies but authenticated calls fail in the browser. What is commonly missing?',
    choices: [
      'Credentialed CORS: `fetch(..., { credentials: "include" })` and server `Access-Control-Allow-Credentials` with an explicit allowed origin (not `*`)',
      'Switching the API to HTTP instead of HTTPS',
      'Putting the access token in a query string only',
      'Disabling JavaScript module type on the SPA',
    ],
    correctIndex: 0,
    explanation:
      'Cross-origin cookies need both client `credentials` and a carefully configured CORS response.',
  },
  {
    id: 'js-debounce-throttle',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['performance', 'events'],
    scenario:
      'A window `resize` handler redraws a canvas. Debouncing waits until resizing stops (feels laggy). What related pattern updates during the gesture at a limited rate?',
    choices: [
      'Throttle — invoke at most once per interval while events keep firing',
      'Only microtasks — they automatically frame-limit DOM events',
      'Busy-wait in a `while` loop until `innerWidth` stabilizes',
      'Remove the listener and use CSS alone for canvas redraws',
    ],
    correctIndex: 0,
    explanation:
      'Debounce: after quiet period. Throttle: steady cadence during continuous input.',
  },
  {
    id: 'js-array-holes',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['arrays'],
    scenario:
      'A teammate uses `Array(3).map(() => 0)` expecting `[0,0,0]` but gets empty holes and a broken UI list. Why?',
    choices: [
      '`Array(3)` creates a sparse array; `map` skips holes, so the callback never runs',
      '`map` is asynchronous and returns promises of zeros',
      '`Array(3)` is illegal and becomes `undefined`',
      'Engines cap `map` at length 2 for performance',
    ],
    correctIndex: 0,
    explanation:
      'Prefer `Array.from({ length: 3 }, () => 0)` or `fill` after allocation for dense arrays.',
  },
  {
    id: 'js-object-freeze',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['immutability'],
    scenario:
      'You `Object.freeze(config)` but nested `config.featureFlags.beta = true` still works. What limitation did you hit?',
    choices: [
      '`freeze` is shallow — nested objects remain mutable unless frozen recursively',
      '`freeze` only works in TypeScript emit',
      'Frozen objects thaw after the first microtask',
      'Nested assignment silently no-ops but still “works” in the console only',
    ],
    correctIndex: 0,
    explanation:
      'Shallow freeze protects one level. Deep freeze must walk the graph (or use immutable structures).',
  },
  {
    id: 'js-module-circular',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['modules'],
    scenario:
      'Two ES modules import each other. One export is `undefined` during initialization and a feature crashes on boot. What is going on?',
    choices: [
      'Circular dependencies can read live bindings before initialization finishes — refactor to break the cycle or defer access',
      'ES modules forbid cycles and refuse to parse',
      'Circular imports clone exports so values are always defined',
      'Only CommonJS has live bindings; ESM is immune',
    ],
    correctIndex: 0,
    explanation:
      'Circular ESM graphs exist but are fragile during evaluation. Prefer clear dependency direction.',
  },
  {
    id: 'js-typeof-null',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['types', 'quirks'],
    scenario:
      'A null-check helper uses `typeof value === "object"` to mean “plain object”, and null user profiles slip through as objects. Why?',
    choices: [
      'Historically `typeof null === "object"` — you must special-case `null`',
      '`typeof null` is `"null"` in all modern engines',
      '`null` is a function type',
      'Only `document.all` has this quirk',
    ],
    correctIndex: 0,
    explanation:
      'Classic JS quirk. Use `value !== null && typeof value === "object"` or clearer guards.',
  },
  {
    id: 'js-float-sort',
    track: 'javascript',
    difficulty: 'junior',
    topics: ['arrays', 'numbers'],
    scenario:
      'Sorting prices with `prices.sort()` puts `10` before `2`. What did you forget?',
    choices: [
      'Default sort converts to strings; provide a numeric comparator `(a, b) => a - b`',
      'Sort is unstable and always randomizes equals',
      'Numbers must be sorted with `localeCompare`',
      '`sort` only works on typed arrays',
    ],
    correctIndex: 0,
    explanation:
      'Default lexicographic sort surprises with numbers. Always pass a comparator for numeric order.',
  },
  {
    id: 'js-closure-loop-let',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['closures', 'scope'],
    scenario:
      'Replacing `var i` with `let i` in a button-wiring loop fixed wrong index bugs. What language rule made that work?',
    choices: [
      '`let` is block-scoped per iteration in `for` loops, so each handler closes over a different binding',
      '`let` hoists to the global object like `var`',
      '`let` disables closures entirely',
      '`let` freezes `i` with `Object.freeze`',
    ],
    correctIndex: 0,
    explanation:
      'Per-iteration bindings are why `let` in `for` plays nicely with closures.',
  },
  {
    id: 'js-promise-all-fail',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['promises', 'async'],
    scenario:
      'A dashboard loads widgets with `Promise.all`. One widget 404s and the whole page errors even though others succeeded. What alternative fits “show what you can”?',
    choices: [
      '`Promise.allSettled` — wait for all, then inspect fulfilled vs rejected per widget',
      '`Promise.race` — keeps all successful results',
      '`Promise.any` — returns every fulfilled value as an array',
      'Nested `await` in sequence automatically ignores failures',
    ],
    correctIndex: 0,
    explanation:
      '`all` fail-fasts. `allSettled` is for partial success UIs.',
  },
  {
    id: 'js-optional-catch',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['error-handling'],
    scenario:
      'You must swallow a non-critical analytics failure without using the error value. Which syntax is valid modern JS?',
    choices: [
      '`try { await send(); } catch { /* ignore */ }` — optional catch binding',
      '`try { await send(); } catch () {}` — empty parens are required',
      '`try { await send(); } finally (e) {}` — bind errors on finally',
      'Only `window.onerror` can ignore async failures',
    ],
    correctIndex: 0,
    explanation:
      'Optional `catch` binding avoids unused-variable lint when the error is intentionally ignored.',
  },
  {
    id: 'js-nullish-assign',
    track: 'javascript',
    difficulty: 'mid',
    topics: ['nullish'],
    scenario:
      'You want to default `options.timeout` only when it is `null` or `undefined`, but keep `0` as a valid timeout. Which operator?',
    code: `options.timeout ??= 3000;`,
    choices: [
      'Nullish coalescing assignment `??=` — does not treat `0` or `""` as missing',
      'Logical `||=` — also correct for preserving `0`',
      '`+=` — assigns when the left side is nullish',
      '`options.timeout ||= 3000` preserves zero because `0` is truthy',
    ],
    correctIndex: 0,
    explanation:
      '`||=` would overwrite `0`. `??=` only fills nullish values.',
  },
  {
    id: 'js-intl-dates',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['intl', 'i18n'],
    scenario:
      'Users in different locales report dates showing in the wrong format. Manual string pads are brittle. What built-in helps?',
    choices: [
      '`Intl.DateTimeFormat` (and related Intl APIs) for locale-aware formatting',
      'Always force `MM/DD/YYYY` for every locale',
      '`Date.prototype.toGMTString` alone for UI locale formatting',
      'Concatenate `getMonth()` without offsets — months are already 1-based',
    ],
    correctIndex: 0,
    explanation:
      '`Intl` is the standard localization toolkit for dates, numbers, and lists.',
  },
  {
    id: 'js-worker-offload',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['workers', 'performance'],
    scenario:
      'A CPU-heavy client-side CSV parse freezes UI interactions. Where should that work move?',
    choices: [
      'A Web Worker — heavy JS off the main thread, communicate via messages',
      'More `setTimeout(0)` chunks only — always enough for multi-second CPU work',
      'CSS `@media` queries',
      'Synchronous `alert` to pause parsing',
    ],
    correctIndex: 0,
    explanation:
      'Workers keep the main thread responsive for input and rendering.',
  },
  {
    id: 'js-clipboard',
    track: 'javascript',
    difficulty: 'senior',
    topics: ['web-apis', 'security'],
    scenario:
      'A “Copy invite link” button must work in modern browsers with a user gesture. Which API is appropriate?',
    choices: [
      '`navigator.clipboard.writeText(url)` in a click handler (secure context / permissions as required)',
      '`document.execCommand("copy")` polyfill via `eval` of the URL',
      'Write the URL into `document.cookie` and ask users to read it',
      'Only Flash clipboard bridges are supported',
    ],
    correctIndex: 0,
    explanation:
      'Async Clipboard API is the modern approach; still requires careful UX around permissions and HTTPS.',
  },
  {
    id: 'ts-exhaustive-switch',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['never', 'unions', 'narrowing'],
    scenario:
      'You switch on a union of route kinds. When a new kind is added, you want compile errors in the `default` branch. What pattern uses `never`?',
    code: `function assertNever(x: never): never {
  throw new Error("Unexpected: " + x);
}`,
    choices: [
      'In `default`, call `assertNever(kind)` so unhandled variants fail typechecking',
      'Type the switch expression as `any` to force exhaustiveness',
      'Omit `default` — TypeScript inserts runtime checks',
      'Use `enum` only — unions cannot be exhaustive',
    ],
    correctIndex: 0,
    explanation:
      'The `never` check makes unfinished switches a compile-time error when unions grow.',
  },
  {
    id: 'ts-conditional-types',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['conditional-types', 'generics'],
    scenario:
      'You need a type that unwraps `Promise<T>` to `T` but leaves non-promises alone. Which feature expresses that?',
    choices: [
      'A conditional type (e.g. `T extends Promise<infer U> ? U : T`) or the built-in `Awaited<T>`',
      'Only runtime `await` can unwrap types',
      '`keyof Promise<T>` yields the resolved type',
      '`Partial<Promise<T>>` unwraps automatically',
    ],
    correctIndex: 0,
    explanation:
      'Conditional types + `infer` (and `Awaited`) model async unwrapping in the type system.',
  },
  {
    id: 'ts-infer-return',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['conditional-types', 'infer'],
    scenario:
      'A library exports many functions. You want the return type of `createStore` without importing a separate type. Best tool?',
    choices: [
      '`ReturnType<typeof createStore>`',
      '`instanceof createStore`',
      '`Parameters<typeof createStore>` for the return value',
      '`keyof typeof createStore`',
    ],
    correctIndex: 0,
    explanation:
      '`ReturnType` extracts a function’s return type from its typeof signature.',
  },
  {
    id: 'ts-mapped-readonly',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['mapped-types', 'immutability'],
    scenario:
      'You need a recursive readonly view of a nested state type for a selector API. What approach is common?',
    choices: [
      'A mapped/recursive type (often called `DeepReadonly<T>`) that marks each property readonly',
      '`Readonly<T>` alone always deep-freezes nested objects in the type system',
      '`const` assertions on the type alias name',
      'Convert the type to `any` and document immutability',
    ],
    correctIndex: 0,
    explanation:
      '`Readonly<T>` is one level deep; nested immutability needs a recursive mapped type.',
  },
  {
    id: 'ts-template-literal',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['template-literal-types'],
    scenario:
      'Event names must look like `user:created` | `user:updated` | `order:created` | … from unions of entities and actions. How can TS express that?',
    choices: [
      'Template literal types: `` `${Entity}:${Action}` ``',
      'Only runtime regex; types cannot combine string unions',
      '`String.prototype.concat` types',
      '`enum` concatenation operators',
    ],
    correctIndex: 0,
    explanation:
      'Template literal types compute string-pattern unions at compile time.',
  },
  {
    id: 'ts-branded-ids',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['branded-types'],
    scenario:
      'Functions accidentally accept `OrderId` where `UserId` was required because both are aliases of `string`. How do you make them incompatible?',
    choices: [
      'Branded/nominal types (e.g. `string & { readonly __brand: "UserId" }`) so aliases are not interchangeable',
      'Rename variables — TypeScript compares names, not structure',
      'Use `any` for all ids',
      'Wrap ids in `Number`',
    ],
    correctIndex: 0,
    explanation:
      'TypeScript is structural; branding adds a unique phantom property for nominal identity.',
  },
  {
    id: 'ts-assertion-fn',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['narrowing', 'assertions'],
    scenario:
      'A shared `assert(condition, msg)` helper should narrow types after the call like Node’s assert. What signature enables that?',
    choices: [
      'An assertion function: `function assert(cond: unknown, msg?: string): asserts cond`',
      'Returning `boolean` is enough for control-flow narrowing in all callers',
      'Throwing without `asserts` still narrows the condition parameter types',
      'Only `as` casts inside the helper narrow caller scopes',
    ],
    correctIndex: 0,
    explanation:
      '`asserts cond` tells the checker that the condition is true after the call returns.',
  },
  {
    id: 'ts-overloads-api',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['overloads', 'functions'],
    scenario:
      '`get(id: string)` returns `User`, but `get(id: string, opts: { raw: true })` should return `RawUser`. One implementation body exists. How do you type this?',
    choices: [
      'Declare multiple call signatures (overloads), then one compatible implementation signature',
      'Use union return only — overloads are deprecated',
      'Duplicate the function under two names only',
      'TypeScript cannot express arity-dependent returns',
    ],
    correctIndex: 0,
    explanation:
      'Overload signatures describe distinct call shapes; the implementation must accept all of them.',
  },
  {
    id: 'ts-enum-vs-union',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['enums', 'unions'],
    scenario:
      'A public library ships a string `enum` for status codes and bundlers struggle with extra runtime objects / tree-shaking. What alternative do many TS style guides prefer?',
    choices: [
      'String literal unions (optionally with `as const` objects) instead of open-ended enums',
      'Numeric enums only — they erase completely',
      '`any` aliases for each status',
      'Ambient `var` declarations per status',
    ],
    correctIndex: 0,
    explanation:
      'Literal unions stay erasable and explicit. Enums emit runtime objects (unless `const enum`, which has its own caveats).',
  },
  {
    id: 'ts-extract-exclude',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['utility-types'],
    scenario:
      'From `type Event = "click" | "scroll" | "mousemove"`, you need only pointerish events for a handler map. Which utilities help?',
    choices: [
      '`Extract<Event, "click" | "mousemove">` (or `Exclude` the ones you do not want)',
      '`Omit<Event, "scroll">` — works on string unions the same as objects',
      '`Partial<Event>`',
      '`Record<Event, never>`',
    ],
    correctIndex: 0,
    explanation:
      '`Extract`/`Exclude` filter unions. `Omit` is for object keys.',
  },
  {
    id: 'ts-params-utility',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['utility-types'],
    scenario:
      'You wrap `fetchUser` and want the wrapper’s args to stay in sync if the original signature changes. Which type?',
    choices: [
      '`Parameters<typeof fetchUser>` for the argument tuple',
      '`ArgumentTypes<fetchUser>` built into JS',
      '`ConstructorParameters` on a plain function',
      '`ThisParameterType` for the args list',
    ],
    correctIndex: 0,
    explanation:
      '`Parameters<T>` yields a tuple type of the function’s parameters.',
  },
  {
    id: 'ts-nonnullable',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['utility-types', 'nullish'],
    scenario:
      'After validation, an array is `(User | null)[]` but you want `User[]` for the next function. Idiomatic type-level helper?',
    choices: [
      'Map/filter at runtime and type with `NonNullable` / a type predicate so nulls are removed in both worlds',
      'Cast with `as User[]` without filtering — runtime-safe',
      '`Required<User | null>` turns null into User',
      '`ReadonlyArray` removes null members',
    ],
    correctIndex: 0,
    explanation:
      'Combine runtime filtering with predicates/`NonNullable` — casts alone lie.',
  },
  {
    id: 'ts-strict-null',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['strict', 'nullish'],
    scenario:
      'With `strictNullChecks`, `element` from `document.getElementById` cannot be used as `HTMLElement` directly. Why is that valuable?',
    choices: [
      'The API really returns `HTMLElement | null` — forcing a null check prevents crashes when the node is missing',
      'DOM APIs never return null in browsers',
      'TypeScript inserts automatic null returns at runtime',
      '`getElementById` returns `never` under strict mode',
    ],
    correctIndex: 0,
    explanation:
      'Strict null checking mirrors real DOM uncertainty and pushes explicit handling.',
  },
  {
    id: 'ts-this-parameter',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['this', 'functions'],
    scenario:
      'You type a callback that must run as a method of `FormView`. How do you declare the expected `this`?',
    choices: [
      'A fake `this` parameter: `function onSubmit(this: FormView, event: Event)`',
      '`this` types are only allowed inside classes, never on functions',
      'Annotate `event: this`',
      'Use `declare var this: FormView` in the module',
    ],
    correctIndex: 0,
    explanation:
      'The `this` parameter is erased at emit but checked at call sites for correct receivers.',
  },
  {
    id: 'ts-declaration-merging',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['modules', 'declarations'],
    scenario:
      'You extend Express’s `Request` with `user?: AuthUser` via a `.d.ts` interface merge. What concept enables that?',
    choices: [
      'Declaration merging — compatible interface declarations with the same name combine',
      'Runtime prototype patching only — types cannot merge',
      '`any` augmentation macros',
      'Replacing `@types/express` entirely is required for one field',
    ],
    correctIndex: 0,
    explanation:
      'Interface merging (and module augmentation) is how libs get typed extensions.',
  },
  {
    id: 'ts-satisfies-config',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['satisfies', 'inference'],
    scenario:
      'A theme map must match `Record<string, Color>` but you still want literal key autocomplete from `theme.primary`. Which keyword helps?',
    choices: [
      '`const theme = { primary: "..." } satisfies Record<string, Color>` — checks the shape without widening inference like a annotation would',
      'Annotate `const theme: Record<string, Color> = ...` — preserves `"primary"` as a literal key type the same way',
      '`theme as const satisfies any`',
      'Only `enum` themes keep literal keys',
    ],
    correctIndex: 0,
    explanation:
      '`satisfies` validates against a type while keeping the more specific inferred type.',
  },
  {
    id: 'ts-unknown-error',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['unknown', 'error-handling'],
    scenario:
      'In `catch (err)`, under `useUnknownInCatchVariables`, `err` is `unknown`. What should you do before using `.message`?',
    choices: [
      'Narrow with `instanceof Error` (or a type guard) before reading properties',
      'Assume every thrown value is `Error` without checks',
      'Cast to `string` immediately',
      'Disable try/catch in TypeScript projects',
    ],
    correctIndex: 0,
    explanation:
      'Anything can be thrown. Narrow `unknown` before property access.',
  },
  {
    id: 'ts-const-type-params',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['generics', 'inference'],
    scenario:
      'A `tuple` helper should infer `["a","b"]` as that literal tuple, not `string[]`. What TS feature improves this?',
    choices: [
      '`const` type parameters (e.g. `function tuple<const T extends readonly unknown[]>(...)`) or careful `as const` at call sites',
      'Always annotate returns as `any[]`',
      'Use `Object.freeze` for type inference',
      'Literal inference is impossible for generics',
    ],
    correctIndex: 0,
    explanation:
      '`const` type parameters preserve literal/tuple inference through generic helpers.',
  },
  {
    id: 'ts-variance-readonly',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['variance', 'arrays'],
    scenario:
      'Why does TypeScript allow `string[]` where `readonly string[]` is expected, but not the reverse for mutable arrays with object types in some APIs?',
    choices: [
      'Readonly arrays are covariant for reading; mutable arrays are invariant because writes would be unsafe',
      'All array types are fully interchangeable under `strict`',
      'Mutable arrays are subtypes of readonly arrays both ways always',
      'Variance only applies to `enum` types',
    ],
    correctIndex: 0,
    explanation:
      'Mutability affects safe variance. Prefer `readonly T[]` in function inputs when you only read.',
  },
  {
    id: 'ts-discriminated-forms',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['unions', 'narrowing'],
    scenario:
      'A form state is `{ status: "idle" } | { status: "error"; message: string } | { status: "ok"; data: Result }`. Reading `state.message` without a check fails. What should you do?',
    choices: [
      'Narrow on `state.status` before accessing status-specific fields',
      'Add `message?` to every variant so narrowing is unnecessary',
      'Use optional chaining only — it narrows discriminated unions automatically in all TS versions',
      'Convert to `any` inside the component',
    ],
    correctIndex: 0,
    explanation:
      'Discriminated unions encode valid field combinations; narrowing unlocks the right props.',
  },
  {
    id: 'ts-module-resolution',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['modules', 'tooling'],
    scenario:
      'Path alias `@/utils` works in Vite but `tsc` fails to resolve it in CI. What is usually missing?',
    choices: [
      'Align TypeScript `compilerOptions.paths` (and baseUrl) with the bundler alias config',
      'Aliases are illegal in TypeScript — remove them from Vite',
      'CI must run only Babel, never `tsc`',
      'Replace aliases with ambient `declare module "*"` only',
    ],
    correctIndex: 0,
    explanation:
      'Bundler and `tsc` each need matching path mapping (or a shared tool like `vite-tsconfig-paths`).',
  },
  {
    id: 'ts-exact-optional',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['object-types', 'optional'],
    scenario:
      'You want to distinguish “property missing” from “property present as undefined” for a precise API type. Which compiler option tightens optional properties?',
    choices: [
      '`exactOptionalPropertyTypes` — optional props cannot be explicitly set to `undefined` unless included in the type',
      '`noImplicitAny` alone',
      '`allowJs`',
      '`forceConsistentCasingInFileNames`',
    ],
    correctIndex: 0,
    explanation:
      '`exactOptionalPropertyTypes` makes optional vs `undefined` differences visible in the type system.',
  },
  {
    id: 'ts-json-module',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['modules', 'json'],
    scenario:
      'You `import config from "./config.json"` and want typed keys. What enables JSON modules?',
    choices: [
      '`resolveJsonModule` (and appropriate module settings) so JSON imports type-check',
      'JSON imports always type as `any` with no flag',
      'Only webpack can import JSON, not `tsc`',
      '`allowArbitraryExtensions` alone is enough historically',
    ],
    correctIndex: 0,
    explanation:
      '`resolveJsonModule` lets TypeScript understand JSON imports.',
  },
  {
    id: 'ts-omit-vs-exclude',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['utility-types'],
    scenario:
      'You need a `User` type without `passwordHash` for API responses. Correct utility?',
    choices: [
      '`Omit<User, "passwordHash">`',
      '`Exclude<User, "passwordHash">` — Exclude is for object keys',
      '`Pick<User, "passwordHash">` removes that key',
      '`NonNullable<User["passwordHash"]>` drops the property from User',
    ],
    correctIndex: 0,
    explanation:
      '`Omit` removes keys from object types; `Exclude` filters union members.',
  },
];

export const questions: Question[] = [
  ...jsTsQuestions,
  ...javascriptExtra,
  ...typescriptExtra,
  ...angularEcosystemQuestions,
  ...angularExtra,
  ...rxjsExtra,
  ...ngrxExtra,
  ...performanceQuestions,
  ...gitQuestions,
  ...accessibilityQuestions,
  ...frontendSystemDesignQuestions,
  ...frontendDddQuestions,
  ...networkingQuestions,
  ...renderingQuestions,
  ...securityQuestions,
  ...browserQuestions,
  ...designTokensQuestions,
  ...testingQuestions,
  ...htmlSemanticsQuestions,
  ...cssQuestions,
];
