import type { Question } from '../../lib/types';

/** Frontend testing interview scenarios (unit, integration, e2e, tooling). */
export const testingQuestions: Question[] = [
  {
    id: 'test-pyramid',
    track: 'testing',
    difficulty: 'junior',
    topics: ['strategy', 'pyramid'],
    scenario:
      'What does the classic testing pyramid suggest for most frontend teams?',
    choices: [
      'Many fast unit tests, fewer integration tests, even fewer e2e tests',
      'Only e2e tests because they match production exactly',
      'Only snapshot tests of every CSS file',
      'Skip unit tests if you have TypeScript',
    ],
    correctIndex: 0,
    explanation:
      'Cheaper, faster tests should dominate; e2e catches integration gaps but are costly/flaky if overused.',
  },
  {
    id: 'test-aaa',
    track: 'testing',
    difficulty: 'junior',
    topics: ['style', 'aaa'],
    scenario:
      'Arrange–Act–Assert in a unit test means…',
    choices: [
      'Set up state/mocks, perform the behavior, then verify outcomes',
      'Assert first so the test fails faster always',
      'Only arrange data; never assert',
      'Act in production and assert in staging only',
    ],
    correctIndex: 0,
    explanation:
      'AAA keeps tests readable: inputs → action → expectations.',
  },
  {
    id: 'test-unit-vs-integration',
    track: 'testing',
    difficulty: 'junior',
    topics: ['strategy'],
    scenario:
      'Best description of a unit vs integration test for a UI helper?',
    choices: [
      'Unit: isolate a small module/function; integration: several modules collaborating (sometimes with lighter I/O)',
      'Unit tests must use a real database',
      'Integration tests never touch more than one function',
      'They are identical names for the same thing',
    ],
    correctIndex: 0,
    explanation:
      'Scope and boundaries differ; both are useful at different layers.',
  },
  {
    id: 'test-rtl-queries',
    track: 'testing',
    difficulty: 'mid',
    topics: ['testing-library', 'queries'],
    scenario:
      'Testing Library’s preferred query priority emphasizes…',
    choices: [
      'Queries that reflect how users find UI (roles, labels, text) over test IDs/class names',
      'Only CSS selectors like `.btn-primary-2`',
      'Only XPath',
      'Querying internal state of Redux directly in every test',
    ],
    correctIndex: 0,
    explanation:
      'User-centric queries make tests resilient to markup refactors.',
  },
  {
    id: 'test-get-vs-find',
    track: 'testing',
    difficulty: 'mid',
    topics: ['testing-library'],
    scenario:
      'When should you prefer `findBy*` over `getBy*` in Testing Library?',
    choices: [
      'When the element appears asynchronously and you need to await it',
      'When the element must already be present synchronously — `findBy` fails if it exists',
      'Never — `getBy` always waits',
      'Only for SVG icons',
    ],
    correctIndex: 0,
    explanation:
      '`findBy` returns a promise and retries; `getBy` throws immediately if missing.',
  },
  {
    id: 'test-query-by',
    track: 'testing',
    difficulty: 'mid',
    topics: ['testing-library'],
    scenario:
      '`queryBy*` is useful when…',
    choices: [
      'You assert something is absent — it returns null instead of throwing',
      'You need the longest timeout possible always',
      'You must click the element',
      'It replaces `expect`',
    ],
    correctIndex: 0,
    explanation:
      'Absence checks use `queryBy` + null/`not.toBeInTheDocument()`.',
  },
  {
    id: 'test-user-event',
    track: 'testing',
    difficulty: 'mid',
    topics: ['testing-library', 'events'],
    scenario:
      'Why prefer `@testing-library/user-event` over raw `fireEvent` for many UI tests?',
    choices: [
      'It closer matches real user interactions (pointer/keyboard sequences)',
      'It disables React',
      'It only works in Internet Explorer',
      'It skips accessibility checks intentionally',
    ],
    correctIndex: 0,
    explanation:
      'user-event simulates fuller interaction paths than low-level fireEvent.',
  },
  {
    id: 'test-mock-fetch',
    track: 'testing',
    difficulty: 'mid',
    topics: ['mocking', 'network'],
    scenario:
      'Component fetches `/api/user` on mount. Stable unit/integration approach?',
    choices: [
      'Mock the network (MSW, mocked fetch, or injected client) and assert UI from returned data',
      'Hit the real production API from every developer laptop always',
      'Delete the fetch to make tests pass',
      'Only screenshot the spinner',
    ],
    correctIndex: 0,
    explanation:
      'Deterministic network boundaries keep tests fast and reliable.',
  },
  {
    id: 'test-msw',
    track: 'testing',
    difficulty: 'mid',
    topics: ['msw', 'mocking'],
    scenario:
      'Mock Service Worker (MSW) is popular because…',
    choices: [
      'It intercepts requests at the network level so tests use real client code paths',
      'It replaces Jest entirely',
      'It only mocks CSS modules',
      'It requires a real Service Worker in jsdom always for unit tests',
    ],
    correctIndex: 0,
    explanation:
      'MSW keeps fetch/axios usage real while controlling responses.',
  },
  {
    id: 'test-spy-vs-stub',
    track: 'testing',
    difficulty: 'mid',
    topics: ['mocking'],
    scenario:
      'Spy vs mock/stub — quick distinction?',
    choices: [
      'Spies observe calls (optionally wrapping real impl); stubs/mocks replace behavior with controlled fakes',
      'Spies delete production code',
      'Stubs cannot return values',
      'Mocks are illegal in TypeScript',
    ],
    correctIndex: 0,
    explanation:
      'Language varies by framework, but observation vs replacement is the core idea.',
  },
  {
    id: 'test-jest-vi',
    track: 'testing',
    difficulty: 'junior',
    topics: ['jest', 'vitest'],
    scenario:
      'Vitest is often chosen for Vite apps because…',
    choices: [
      'It integrates tightly with Vite’s transform pipeline and offers a Jest-like API',
      'It cannot run TypeScript',
      'It forbids mocking',
      'It only runs in WebKit',
    ],
    correctIndex: 0,
    explanation:
      'Vitest reuses Vite config/transforms and feels familiar to Jest users.',
  },
  {
    id: 'test-isolate-modules',
    track: 'testing',
    difficulty: 'senior',
    topics: ['jest', 'vitest', 'modules'],
    scenario:
      'A module caches config at import time and tests leak state across files. Mitigation?',
    choices: [
      'Reset modules / isolate module registry between tests, or inject config instead of importing singletons',
      'Never write more than one test file',
      'Use only e2e tests',
      'Disable TypeScript',
    ],
    correctIndex: 0,
    explanation:
      'Module singletons need isolation or dependency injection for clean tests.',
  },
  {
    id: 'test-fake-timers',
    track: 'testing',
    difficulty: 'mid',
    topics: ['timers'],
    scenario:
      'Code uses `setTimeout` for debouncing. Reliable unit test approach?',
    choices: [
      'Use fake timers, advance time explicitly, then assert',
      'Sleep real 5 seconds in every test',
      'Remove debounce in production only',
      'Assert nothing about timing',
    ],
    correctIndex: 0,
    explanation:
      'Fake timers keep async time-based logic deterministic and fast.',
  },
  {
    id: 'test-async-await',
    track: 'testing',
    difficulty: 'junior',
    topics: ['async'],
    scenario:
      'Async test forgot to `await` a findBy query. Likely symptom?',
    choices: [
      'Flaky/false pass or race — assertions run before UI updates',
      'TypeScript refuses to compile the app',
      'CSS stops loading',
      'The test runner upgrades Node automatically',
    ],
    correctIndex: 0,
    explanation:
      'Always await async utilities; return/await promises in the test.',
  },
  {
    id: 'test-snapshot-pitfall',
    track: 'testing',
    difficulty: 'mid',
    topics: ['snapshots'],
    scenario:
      'Giant DOM snapshots updated blindly on every PR mainly cause…',
    choices: [
      'False confidence and noisy diffs — prefer small intentional snapshots or explicit assertions',
      'Perfect accessibility',
      'Faster e2e runs always',
      'Elimination of flaky tests',
    ],
    correctIndex: 0,
    explanation:
      'Snapshots are tools, not a substitute for meaningful assertions.',
  },
  {
    id: 'test-coverage-trap',
    track: 'testing',
    difficulty: 'mid',
    topics: ['coverage'],
    scenario:
      '100% line coverage guarantees…',
    choices: [
      'Nothing about correctness — coverage is a signal, not proof of good tests',
      'Zero production bugs',
      'That e2e is unnecessary',
      'That mocks are perfect',
    ],
    correctIndex: 0,
    explanation:
      'Coverage shows what ran, not whether assertions were valuable.',
  },
  {
    id: 'test-e2e-playwright',
    track: 'testing',
    difficulty: 'mid',
    topics: ['e2e', 'playwright'],
    scenario:
      'Playwright/Cypress-style e2e tests are best used to…',
    choices: [
      'Validate critical user journeys across the real browser stack',
      'Replace all unit tests of pure functions',
      'Lint TypeScript types',
      'Compile CSS',
    ],
    correctIndex: 0,
    explanation:
      'E2E protects high-value flows; keep the suite lean.',
  },
  {
    id: 'test-flake',
    track: 'testing',
    difficulty: 'senior',
    topics: ['e2e', 'reliability'],
    scenario:
      'E2E flakes from animations/timing — first mitigations?',
    choices: [
      'Await conditions/assertions (auto-wait), stabilize test data, avoid hard sleeps, reduce coupling to animations',
      'Retry 100 times with no investigation',
      'Disable CI',
      'Assert only on wall-clock seconds',
    ],
    correctIndex: 0,
    explanation:
      'Determinism and condition-based waits beat arbitrary sleep/retry culture.',
  },
  {
    id: 'test-page-object',
    track: 'testing',
    difficulty: 'mid',
    topics: ['e2e', 'patterns'],
    scenario:
      'Page Object / screen module pattern helps e2e by…',
    choices: [
      'Centralizing selectors and user actions so specs stay readable and refactors localize',
      'Hiding all assertions forever',
      'Running tests in production only',
      'Replacing the browser with jsdom for e2e',
    ],
    correctIndex: 0,
    explanation:
      'Abstraction over UI mechanics reduces duplication and churn.',
  },
  {
    id: 'test-angular-tesbed',
    track: 'testing',
    difficulty: 'mid',
    topics: ['angular', 'testbed'],
    scenario:
      'Angular `TestBed` is used to…',
    choices: [
      'Configure a testing module/environment for components/services with DI',
      'Deploy to Kubernetes',
      'Replace Zone.js in production',
      'Bundle the app for iOS',
    ],
    correctIndex: 0,
    explanation:
      'TestBed wires Angular testing modules, components, and overrides.',
  },
  {
    id: 'test-angular-detect-changes',
    track: 'testing',
    difficulty: 'mid',
    topics: ['angular'],
    scenario:
      'After changing component state in an Angular unit test you often…',
    choices: [
      'Call `fixture.detectChanges()` so bindings/template update',
      'Restart Chrome',
      'Edit `angular.json` each time',
      'Clear localStorage only',
    ],
    correctIndex: 0,
    explanation:
      'Change detection must run for the template to reflect state in tests.',
  },
  {
    id: 'test-angular-harness',
    track: 'testing',
    difficulty: 'senior',
    topics: ['angular', 'cdk'],
    scenario:
      'Component harnesses (e.g. Angular CDK) help by…',
    choices: [
      'Interacting via supported APIs instead of brittle internal DOM selectors',
      'Skipping assertions',
      'Forcing e2e-only testing',
      'Disabling TestBed',
    ],
    correctIndex: 0,
    explanation:
      'Harnesses encapsulate component interaction contracts.',
  },
  {
    id: 'test-react-render',
    track: 'testing',
    difficulty: 'junior',
    topics: ['react', 'testing-library'],
    scenario:
      'In React Testing Library, `render` + `screen` typically…',
    choices: [
      'Mount the component and query the document via screen utilities',
      'Open a real browser window always',
      'Compile native code',
      'Patch Node’s HTTP parser',
    ],
    correctIndex: 0,
    explanation:
      'RTL render puts UI into a test DOM you query through screen.',
  },
  {
    id: 'test-react-hooks',
    track: 'testing',
    difficulty: 'mid',
    topics: ['react', 'hooks'],
    scenario:
      'Testing a custom hook in isolation often uses…',
    choices: [
      '`renderHook` (Testing Library) wrapping the hook in a test harness',
      'Only e2e clicking through the whole app',
      'Copying hook code into the test file manually each run',
      'CSS `@media` tests',
    ],
    correctIndex: 0,
    explanation:
      'renderHook provides a component context for hook unit tests.',
  },
  {
    id: 'test-contract',
    track: 'testing',
    difficulty: 'senior',
    topics: ['contracts', 'api'],
    scenario:
      'Frontend and backend evolve separately. Testing approach that catches breaking API changes early?',
    choices: [
      'Contract/schema tests (OpenAPI/GraphQL consumer-driven contracts) in CI',
      'Only manual clicking on Fridays',
      'Deleting staging',
      'Ignoring status codes',
    ],
    correctIndex: 0,
    explanation:
      'Contracts verify compatibility across team boundaries.',
  },
  {
    id: 'test-a11y-jest-axe',
    track: 'testing',
    difficulty: 'mid',
    topics: ['a11y'],
    scenario:
      '`jest-axe` / `vitest-axe` style checks help by…',
    choices: [
      'Catching some automated accessibility violations in component tests',
      'Replacing manual keyboard testing entirely',
      'Proving WCAG AAA for all dynamic content forever',
      'Measuring LCP',
    ],
    correctIndex: 0,
    explanation:
      'Automated a11y checks are a useful layer, not a full audit.',
  },
  {
    id: 'test-dependency-injection',
    track: 'testing',
    difficulty: 'mid',
    topics: ['design', 'mocking'],
    scenario:
      'Why is injecting a clock/API client easier to test than reading `Date.now()` / global `fetch` deep inside?',
    choices: [
      'Seams let tests substitute fakes without brittle module mocks everywhere',
      'Globals are always better for testing',
      'DI is illegal in frontend',
      'Fakes cannot return data',
    ],
    correctIndex: 0,
    explanation:
      'Testable design provides seams; heavy mocking is a smell when overused.',
  },
  {
    id: 'test-not-implementation',
    track: 'testing',
    difficulty: 'mid',
    topics: ['philosophy'],
    scenario:
      '“Test behavior, not implementation” means…',
    choices: [
      'Assert user-visible outcomes/APIs rather than private internals that refactor often',
      'Never test edge cases',
      'Only snapshot private fields',
      'Avoid assertions entirely',
    ],
    correctIndex: 0,
    explanation:
      'Behavior-focused tests survive refactors better.',
  },
  {
    id: 'test-arrange-data',
    track: 'testing',
    difficulty: 'junior',
    topics: ['data'],
    scenario:
      'Factories/fixtures for test data help because…',
    choices: [
      'They build valid objects quickly and keep tests DRY/clear',
      'They replace the need for assertions',
      'They must call production databases',
      'They slow every unit test by design',
    ],
    correctIndex: 0,
    explanation:
      'Factories reduce noisy setup and encode valid defaults.',
  },
  {
    id: 'test-ci',
    track: 'testing',
    difficulty: 'junior',
    topics: ['ci'],
    scenario:
      'Why run unit tests in CI on every PR?',
    choices: [
      'Catch regressions before merge with consistent environments',
      'Replace code review',
      'Deploy automatically to all users without gates',
      'Generate CSS',
    ],
    correctIndex: 0,
    explanation:
      'CI is the shared safety net for automated checks.',
  },
  {
    id: 'test-parallel',
    track: 'testing',
    difficulty: 'senior',
    topics: ['ci', 'isolation'],
    scenario:
      'Parallel test workers fail when tests share…',
    choices: [
      'Mutable global state, shared files/ports, or non-isolated DB rows',
      'Only pure functions',
      'Immutable fixtures',
      'Separate jsdom instances with no globals',
    ],
    correctIndex: 0,
    explanation:
      'Isolation is required for parallel reliability.',
  },
  {
    id: 'test-visual-regression',
    track: 'testing',
    difficulty: 'mid',
    topics: ['visual'],
    scenario:
      'Visual regression tests compare…',
    choices: [
      'Screenshots/DOM pixels against baselines to catch unintended UI changes',
      'Only TypeScript types',
      'Bundle sizes exclusively',
      'HTTP status codes',
    ],
    correctIndex: 0,
    explanation:
      'Visual tests catch styling/layout regressions unit tests miss.',
  },
  {
    id: 'test-component-vs-hook',
    track: 'testing',
    difficulty: 'mid',
    topics: ['strategy'],
    scenario:
      'Prefer testing a complex custom hook via UI vs `renderHook` when…',
    choices: [
      'The valuable behavior is only meaningful through user-visible interactions',
      'Hooks can never be unit tested',
      'UI tests are always slower so never use them',
      'renderHook is banned by Testing Library',
    ],
    correctIndex: 0,
    explanation:
      'Choose the level where the behavior is expressed most honestly.',
  },
  {
    id: 'test-error-boundary',
    track: 'testing',
    difficulty: 'mid',
    topics: ['react', 'errors'],
    scenario:
      'How do you test that an error boundary shows fallback UI?',
    choices: [
      'Render a child that throws (with console/error boundary test helpers) and assert fallback content',
      'Ignore errors in tests always',
      'Only test boundaries in CSS',
      'Throw from the test file without rendering',
    ],
    correctIndex: 0,
    explanation:
      'Trigger the error path and assert the user-visible fallback.',
  },
  {
    id: 'test-router',
    track: 'testing',
    difficulty: 'mid',
    topics: ['routing'],
    scenario:
      'Component uses the router. Unit/integration approach?',
    choices: [
      'Wrap with a memory/testing router and assert navigation/UI for routes',
      'Always boot the full production server',
      'Mock `window` as `null`',
      'Delete routes in tests',
    ],
    correctIndex: 0,
    explanation:
      'Memory routers give control without full browser navigation.',
  },
  {
    id: 'test-accessibility-role',
    track: 'testing',
    difficulty: 'junior',
    topics: ['testing-library', 'a11y'],
    scenario:
      '`getByRole("button", { name: "Save" })` is powerful because…',
    choices: [
      'It ties to accessible name/role — closer to AT/keyboard users than class selectors',
      'Roles are ignored by browsers',
      'It only works with Bootstrap',
      'It bypasses React',
    ],
    correctIndex: 0,
    explanation:
      'Role queries encode accessibility semantics into tests.',
  },
  {
    id: 'test-waitfor',
    track: 'testing',
    difficulty: 'mid',
    topics: ['testing-library', 'async'],
    scenario:
      '`waitFor` is for…',
    choices: [
      'Retrying assertions until they pass or time out — for non-findBy async conditions',
      'Pausing the GPU',
      'Replacing expect',
      'Only e2e tools',
    ],
    correctIndex: 0,
    explanation:
      'waitFor polls a callback; prefer findBy when querying elements.',
  },
  {
    id: 'test-n-plus-one-asserts',
    track: 'testing',
    difficulty: 'junior',
    topics: ['style'],
    scenario:
      'One assertion per test is…',
    choices: [
      'A guideline, not absolute — related assertions for one behavior can share a test',
      'Mandated by Jest with hard errors',
      'Forbidden in Vitest',
      'Only for e2e',
    ],
    correctIndex: 0,
    explanation:
      'Focus each test on one behavior; multiple asserts can still support that behavior.',
  },
  {
    id: 'test-seed',
    track: 'testing',
    difficulty: 'mid',
    topics: ['e2e', 'data'],
    scenario:
      'E2E needs a known user account. Best practice?',
    choices: [
      'Seed/fixture controlled test data per run; avoid depending on leftover prod-like state',
      'Share one password among all engineers in Slack forever',
      'Use random production customers',
      'Skip login tests',
    ],
    correctIndex: 0,
    explanation:
      'Hermetic seeded data keeps e2e reproducible.',
  },
  {
    id: 'test-network-idle',
    track: 'testing',
    difficulty: 'senior',
    topics: ['e2e'],
    scenario:
      'Waiting for “network idle” in SPAs can be flaky because…',
    choices: [
      'Analytics/websockets/polling may never go idle — prefer waiting for specific UI/conditions',
      'Browsers have no network',
      'SPAs cannot fetch',
      'Idle is always instant',
    ],
    correctIndex: 0,
    explanation:
      'Condition on meaningful UI/state, not ambient network silence.',
  },
  {
    id: 'test-component-harness-dom',
    track: 'testing',
    difficulty: 'mid',
    topics: ['selectors'],
    scenario:
      'Why are tests coupled to CSS classnames brittle?',
    choices: [
      'Classnames change for styling without behavior changes — prefer roles/labels/text',
      'Classnames never change',
      'Browsers ignore classnames in tests',
      'Jest forbids role queries',
    ],
    correctIndex: 0,
    explanation:
      'Stable selection mirrors user/AT perspective.',
  },
  {
    id: 'test-parametrized',
    track: 'testing',
    difficulty: 'junior',
    topics: ['jest', 'vitest'],
    scenario:
      '`test.each` / `it.each` helps when…',
    choices: [
      'The same behavior should be verified across many input/output rows',
      'You want fewer assertions overall without coverage',
      'E2E is required',
      'Mocks cannot be used',
    ],
    correctIndex: 0,
    explanation:
      'Table-driven tests reduce duplication for pure variations.',
  },
  {
    id: 'test-soft-vs-hard-assert-e2e',
    track: 'testing',
    difficulty: 'mid',
    topics: ['e2e'],
    scenario:
      'Failing early vs soft assertions in e2e — general guidance?',
    choices: [
      'Prefer clear failures on critical steps; use soft asserts sparingly when collecting multiple UI checks',
      'Never fail e2e tests',
      'Soft-assert every line including setup',
      'Only assert in afterAll',
    ],
    correctIndex: 0,
    explanation:
      'Critical path failures should be obvious; soft asserts are situational.',
  },
  {
    id: 'test-jsdom-limits',
    track: 'testing',
    difficulty: 'senior',
    topics: ['jsdom'],
    scenario:
      'jsdom/unit environments often cannot fully replace e2e because…',
    choices: [
      'Layout, real browser APIs, navigation, and some Web APIs differ or are missing',
      'jsdom runs only on mainframes',
      'Browsers cannot run JS',
      'Unit tests cannot import TypeScript',
    ],
    correctIndex: 0,
    explanation:
      'Know environment limits; validate real-browser concerns with e2e.',
  },
  {
    id: 'test-mock-restore',
    track: 'testing',
    difficulty: 'mid',
    topics: ['mocking'],
    scenario:
      'After `jest.spyOn` / `vi.spyOn`, good hygiene is…',
    choices: [
      'Restore/mockClear between tests so spies don’t leak',
      'Leave spies forever for realism',
      'Never assert on spy calls',
      'Only spy in production builds',
    ],
    correctIndex: 0,
    explanation:
      'Leaked mocks cause order-dependent failures.',
  },
  {
    id: 'test-tdd',
    track: 'testing',
    difficulty: 'junior',
    topics: ['tdd'],
    scenario:
      'TDD’s red–green–refactor loop starts by…',
    choices: [
      'Writing a failing test that describes desired behavior, then making it pass, then cleaning up',
      'Refactoring production with no tests',
      'Writing tests only after shipping',
      'Deleting failing tests',
    ],
    correctIndex: 0,
    explanation:
      'Failing tests first specify behavior; then implement; then refactor safely.',
  },
  {
    id: 'test-mutation',
    track: 'testing',
    difficulty: 'senior',
    topics: ['quality'],
    scenario:
      'Mutation testing evaluates suites by…',
    choices: [
      'Introducing code mutants and checking whether tests fail — surviving mutants signal weak tests',
      'Mutating Git history',
      'Randomly deleting CI jobs',
      'Changing CSS colors only',
    ],
    correctIndex: 0,
    explanation:
      'Mutation score estimates how well tests catch faults.',
  },
  {
    id: 'test-storybook-interaction',
    track: 'testing',
    difficulty: 'mid',
    topics: ['storybook', 'component'],
    scenario:
      'Storybook interaction/play tests are useful to…',
    choices: [
      'Exercise component stories with user flows in isolation alongside visual docs',
      'Replace backend contract tests always',
      'Deploy to production',
      'Compile native mobile apps',
    ],
    correctIndex: 0,
    explanation:
      'Stories + interactions document and verify UI states early.',
  },
  {
    id: 'test-boundary',
    track: 'testing',
    difficulty: 'mid',
    topics: ['strategy'],
    scenario:
      'Pure date-formatting function vs checkout payment flow — testing emphasis?',
    choices: [
      'Heavy unit tests for the pure helper; fewer high-level tests for the multi-system checkout flow',
      'Only e2e for the pure function',
      'No tests for checkout',
      'Same number of e2e tests for both always',
    ],
    correctIndex: 0,
    explanation:
      'Match test level to complexity and cost of the unit under test.',
  },
  {
    id: 'test-act-warning',
    track: 'testing',
    difficulty: 'senior',
    topics: ['react'],
    scenario:
      'React “not wrapped in act(…)” warnings usually mean…',
    choices: [
      'State updates happened outside the testing utilities’ async coordination — await UI utilities properly',
      'The app cannot run in production',
      'CSS modules are broken',
      'Node is too new',
    ],
    correctIndex: 0,
    explanation:
      'Follow RTL async patterns so updates are flushed before asserting.',
  },
  {
    id: 'test-cy-vs-pw',
    track: 'testing',
    difficulty: 'mid',
    topics: ['e2e'],
    scenario:
      'Playwright vs Cypress — a fair high-level distinction often cited?',
    choices: [
      'Both are strong e2e tools; Playwright emphasizes cross-browser contexts/parallelism, Cypress a cohesive DX in its model — pick by team needs',
      'Cypress cannot click buttons',
      'Playwright only tests Python',
      'One of them is a CSS preprocessor',
    ],
    correctIndex: 0,
    explanation:
      'Interviewers care that you know trade-offs, not tribal absolutes.',
  },
  {
    id: 'test-smoke',
    track: 'testing',
    difficulty: 'junior',
    topics: ['strategy'],
    scenario:
      'A smoke test suite should…',
    choices: [
      'Quickly verify critical paths work after deploy/build — shallow but vital',
      'Cover every branch of every function',
      'Replace unit tests',
      'Only run yearly',
    ],
    correctIndex: 0,
    explanation:
      'Smoke tests are a fast confidence gate, not deep coverage.',
  },
  {
    id: 'test-idempotent-e2e',
    track: 'testing',
    difficulty: 'mid',
    topics: ['e2e'],
    scenario:
      'E2E that deletes a shared “demo user” breaks parallel CI. Fix?',
    choices: [
      'Unique per-run users/data and cleanup isolation so tests don’t stomp each other',
      'Run all e2e in one shared worldwide account',
      'Disable assertions',
      'Use production customer data',
    ],
    correctIndex: 0,
    explanation:
      'Isolated, idempotent data setup is mandatory for parallel e2e.',
  },
  {
    id: 'test-summary',
    track: 'testing',
    difficulty: 'junior',
    topics: ['strategy'],
    scenario:
      'Strong frontend testing strategy in one line?',
    choices: [
      'Test user-visible behavior with a pyramid of fast unit/integration checks plus a few critical e2e journeys',
      'Only screenshots of Figma',
      'Only console.log in prod',
      'Only manual QA forever',
    ],
    correctIndex: 0,
    explanation:
      'Balance speed, confidence, and cost across layers.',
  },
];
