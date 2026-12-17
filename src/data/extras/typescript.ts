import type { Question } from '../../lib/types';

/** Extra TS scenarios to reach ≥50 on the typescript track. */
export const typescriptExtra: Question[] = [
  {
    id: 'ts-keyof-typeof',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['keyof', 'typeof'],
    scenario:
      'You have `const roles = { admin: 1, user: 2 } as const` and need a type of the keys `"admin" | "user"`. Idiomatic form?',
    choices: [
      '`keyof typeof roles`',
      '`typeof keyof roles`',
      '`Object.keys(roles)` as a type',
      '`enum typeof roles`',
    ],
    correctIndex: 0,
    explanation:
      '`typeof` gets the value’s type; `keyof` reads its keys — often combined for const objects.',
  },
  {
    id: 'ts-as-const-tuple',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['const-assertions', 'tuples'],
    scenario:
      '`const point = [10, 20]` infers `number[]`, but you need the tuple `[number, number]` or literals. Fix?',
    choices: [
      'Add `as const` (or annotate as a tuple type)',
      'Use `Array.isArray` to narrow to tuples',
      'Wrap in `Number()`',
      'Tuples require `enum`',
    ],
    correctIndex: 0,
    explanation:
      '`as const` infers readonly literal tuples instead of widening to `number[]`.',
  },
  {
    id: 'ts-discriminated-optional',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['unions', 'narrowing'],
    scenario:
      'State is `{mode:"view"} | {mode:"edit"; draft: string}`. Accessing `state.draft` without a check errors. Correct approach?',
    choices: [
      'Narrow with `if (state.mode === "edit")` before reading `draft`',
      'Optional chain `state.draft?.` always narrows the union permanently',
      'Cast to `any` in the type alias',
      'Make `draft` required on both variants',
    ],
    correctIndex: 0,
    explanation:
      'Discriminants unlock variant-specific fields safely.',
  },
  {
    id: 'ts-record-dict',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['utility-types', 'index-signatures'],
    scenario:
      'You need a dictionary from locale codes to messages with known string values. Concise type?',
    choices: [
      '`Record<string, string>` (or `Record<Locale, string>` for tighter keys)',
      '`Map` type-only without generics',
      '`object` — same autocomplete as Record',
      '`String[]` keyed by locale',
    ],
    correctIndex: 0,
    explanation:
      '`Record<K,V>` is the standard mapped dictionary helper.',
  },
  {
    id: 'ts-partial-deep-pitfall',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['utility-types'],
    scenario:
      '`Partial<Settings>` makes top-level keys optional, but nested `Settings.theme.colors` stays required. What does that imply?',
    choices: [
      '`Partial` is shallow — nested objects need a custom `DeepPartial` mapped type if desired',
      '`Partial` always recurses through every nested object',
      '`Partial` deletes nested keys',
      'Nested fields become `any`',
    ],
    correctIndex: 0,
    explanation:
      'Built-in `Partial` only maps one level of properties.',
  },
  {
    id: 'ts-function-overload-impl',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['overloads'],
    scenario:
      'You declared two overload signatures but the implementation args are too narrow and fail to compile. Rule of thumb?',
    choices: [
      'Implementation signature must be compatible with all overloads (often a wider union) and is not callable directly',
      'Implementation must duplicate every overload name',
      'Overloads emit multiple JS functions',
      'Only the implementation is visible to callers',
    ],
    correctIndex: 0,
    explanation:
      'Callers see overloads; the impl must accept any overload’s arguments.',
  },
  {
    id: 'ts-noimplicitany',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['strict', 'tooling'],
    scenario:
      'CI enables `noImplicitAny` and a callback parameter without a type breaks the build. Why is that useful?',
    choices: [
      'It forces explicit types (or inference) instead of silent `any` parameters that disable checking',
      'It bans `any` in comments',
      'It converts all numbers to strings',
      'It only affects `.js` files',
    ],
    correctIndex: 0,
    explanation:
      '`noImplicitAny` surfaces under-typed APIs early.',
  },
  {
    id: 'ts-strict-function-types',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['variance', 'functions'],
    scenario:
      'Under `strictFunctionTypes`, a function accepting `Animal` is not assignable where `Dog => void` is required for callbacks in many positions. Why?',
    choices: [
      'Parameters are checked contravariantly for function types — accepting a wider param can be unsafe for callers who pass Dogs',
      'TypeScript treats all functions as `any`',
      'Return types are ignored under strictFunctionTypes',
      'Only arrow functions have variance rules',
    ],
    correctIndex: 0,
    explanation:
      'Callback safety needs contravariant parameter checking.',
  },
  {
    id: 'ts-interface-vs-type',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['interfaces', 'types'],
    scenario:
      'You need declaration merging for a library’s extensible options object. Prefer?',
    choices: [
      '`interface` — supports declaration merging; unions/mapped compositions often use `type`',
      '`type` aliases merge identically to interfaces',
      'Only `class` can be extended by consumers',
      '`enum` for options objects',
    ],
    correctIndex: 0,
    explanation:
      'Interfaces merge; type aliases do not. Both are useful for different shapes.',
  },
  {
    id: 'ts-index-access',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['indexed-access'],
    scenario:
      '`type User = { id: string; profile: { email: string } }` — type of email alone?',
    choices: [
      '`User["profile"]["email"]` (indexed access types)',
      '`User.profile.email` as a type query syntax',
      '`typeof User.email`',
      '`keyof User.profile.email`',
    ],
    correctIndex: 0,
    explanation:
      'Indexed access types dig into property types without values.',
  },
  {
    id: 'ts-awaited-helper',
    track: 'typescript',
    difficulty: 'junior',
    topics: ['utility-types', 'async'],
    scenario:
      '`fetchUser` returns `Promise<User>`. You need the `User` type for a variable after await. Helper?',
    choices: [
      '`Awaited<ReturnType<typeof fetchUser>>`',
      '`Promise<ReturnType<typeof fetchUser>>`',
      '`keyof typeof fetchUser`',
      '`InstanceType<typeof fetchUser>`',
    ],
    correctIndex: 0,
    explanation:
      '`Awaited` unwraps Promise-like types; combine with `ReturnType`.',
  },
  {
    id: 'ts-satisfies-vs-annotation',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['satisfies', 'inference'],
    scenario:
      'Annotating `const routes: Record<string, string> = { home: "/" }` widens keys. You want checking + literal keys. Better?',
    choices: [
      '`const routes = { home: "/" } satisfies Record<string, string>`',
      'Keep the wide annotation — keys stay `"home"` literals anyway',
      '`as any satisfies`',
      'Convert to `Map` for literal keys',
    ],
    correctIndex: 0,
    explanation:
      '`satisfies` validates without erasing the inferred literal type.',
  },
  {
    id: 'ts-never-empty',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['never', 'unions'],
    scenario:
      'Intersecting `"a" | "b"` with `"c"` yields `never` for a variable. What does `never` mean here?',
    choices: [
      'No value can exist — the intersection is empty; useful for exhaustiveness and filters',
      '`never` means `any` at runtime',
      '`never` is the same as `unknown`',
      '`never` only appears in `catch` clauses',
    ],
    correctIndex: 0,
    explanation:
      '`never` is the bottom type: an empty set of values.',
  },
  {
    id: 'ts-unknown-json-parse',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['unknown', 'narrowing'],
    scenario:
      '`JSON.parse` returns `any` historically; you want safer handling in new code. Pattern?',
    choices: [
      'Treat as `unknown` and validate/narrow (zod/io-ts/custom guards) before use',
      'Cast to the domain type with `as` — validates JSON shape',
      'Assume `JSON.parse` returns `Object` with correct fields',
      'Disable `strict` for JSON modules',
    ],
    correctIndex: 0,
    explanation:
      'Parsing yields untrusted data — validate instead of trusting casts.',
  },
  {
    id: 'ts-this-type-fluent',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['polymorphic-this', 'classes'],
    scenario:
      'A base builder’s methods should return the subclass type for fluent chaining. Feature?',
    choices: [
      'Polymorphic `this` return types on methods',
      'Always return `any` from builders',
      'Only static methods can chain',
      '`typeof this` values in annotations without `this` type',
    ],
    correctIndex: 0,
    explanation:
      'Returning `this` preserves the derived class type through chains.',
  },
  {
    id: 'ts-template-exclude',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['template-literal-types', 'utility-types'],
    scenario:
      'From event names `` `on${string}` `` you want to remove `onClick` specifically from a union of handlers. Approach?',
    choices: [
      '`Exclude<Handlers, "onClick">` (and template literals to build the union)',
      '`Omit` on the string union the same as object omit without care',
      '`Pick` deletes members from unions',
      '`NonNullable` removes specific string literals',
    ],
    correctIndex: 0,
    explanation:
      '`Exclude` filters union members; pair with template literal unions for event maps.',
  },
  {
    id: 'ts-assert-predicate',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['type-predicates', 'narrowing'],
    scenario:
      '`arr.filter(x => x != null)` still types as `(T | null)[]`. How do you get `T[]`?',
    choices: [
      'Use a type predicate: `filter((x): x is T => x != null)`',
      '`filter` always infers predicates automatically for `!= null`',
      'Cast the array before filter only',
      '`compact()` is built into TypeScript',
    ],
    correctIndex: 0,
    explanation:
      'User-defined type guards tell the checker what was removed.',
  },
  {
    id: 'ts-module-augmentation-jquery',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['modules', 'augmentation'],
    scenario:
      'You add a plugin method on a third-party type (e.g. Express Request). Mechanism?',
    choices: [
      'Module augmentation / interface merging in a `.d.ts` matching the module name',
      'Edit `node_modules` types in git',
      '`any` cast at every call site only — required',
      'Fork TypeScript compiler',
    ],
    correctIndex: 0,
    explanation:
      'Augmentation extends published types without forking packages.',
  },
  {
    id: 'ts-import-type-elision',
    track: 'typescript',
    difficulty: 'senior',
    topics: ['modules', 'imports'],
    scenario:
      'A value import of a class used only as a type still remains in emit and breaks a type-only package boundary. Fix?',
    choices: [
      '`import type` / `import { type X }` so it is erased under `verbatimModuleSyntax` / isolated modules',
      'Always import values — bundlers delete all unused imports including side-effecting ones',
      'Rename the file to `.tsx`',
      'Use `require` for types',
    ],
    correctIndex: 0,
    explanation:
      'Type-only imports make erasure explicit and bundler-safe.',
  },
  {
    id: 'ts-const-enum-pitfall',
    track: 'typescript',
    difficulty: 'mid',
    topics: ['enums', 'tooling'],
    scenario:
      '`const enum` values inlined across packages sometimes break with isolated modules / bundlers. Safer default for libraries?',
    choices: [
      'Prefer string unions or regular enums/`as const` objects over `const enum` for public APIs',
      '`const enum` is always safest for npm libraries',
      'Enums cannot be published',
      'Only numeric `const enum` inlines incorrectly',
    ],
    correctIndex: 0,
    explanation:
      '`const enum` inlining conflicts with many modern compilation pipelines.',
  },
];
