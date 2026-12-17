import type { Question } from '../../lib/types';

/**
 * Frontend Domain-Driven Design scenarios.
 * Grounded in strategic/tactical DDD as applied to frontend architectures
 * (bounded contexts, ubiquitous language, architecture matrix, context mapping,
 * Event Storming, facades, Sheriff/Nx boundaries) — e.g. Steyer’s Enterprise /
 * Modern Angular guidance.
 */
export const frontendDddQuestions: Question[] = [
  {
    id: 'fddd-strategic-vs-tactical',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['strategic-design', 'tactical-design'],
    scenario:
      'An interviewer asks what Strategic Design vs Tactical Design means for a large SPA. Best distinction?',
    choices: [
      'Strategic Design finds loosely coupled subdomains/bounded contexts; Tactical Design gives building blocks (entities, value objects, aggregates, repositories) inside a context',
      'Strategic Design is CSS architecture; Tactical Design is Redux only',
      'They are synonyms for micro-frontends',
      'Tactical Design only applies to databases; Strategic Design only to CI pipelines',
    ],
    correctIndex: 0,
    explanation:
      'Strategic Design slices the system; Tactical Design helps implement models within each slice.',
  },
  {
    id: 'fddd-core-principles',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['principles', 'ubiquitous-language'],
    scenario:
      'What does Eric Evans emphasize as the minimal core of “doing DDD”?',
    choices: [
      'Explore models with domain + software experts, speak a ubiquitous language inside an explicit bounded context, and focus on the core domain',
      'Always use event sourcing and CQRS on day one',
      'Name every Angular service `*Repository`',
      'Share one global Product type across the entire monorepo',
    ],
    correctIndex: 0,
    explanation:
      'Ubiquitous language + bounded context (and core-domain focus) are the heart; tactical patterns help but are not the whole story.',
  },
  {
    id: 'fddd-wrong-emphasis',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['principles', 'tactical-design'],
    scenario:
      'A teammate thinks DDD “means entities/value objects/repositories.” What’s the common corrective view?',
    choices: [
      'People often over-emphasize tactical building blocks; the strategic parts (contexts, language, boundaries) are the real core',
      'Tactical patterns are illegal in frontend',
      'Repositories replace all HTTP clients',
      'DDD forbids TypeScript interfaces',
    ],
    correctIndex: 0,
    explanation:
      'Evans has noted that arranging building blocks early in the book led readers to miss Strategic Design.',
  },
  {
    id: 'fddd-subdomain-vs-bc',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['bounded-context', 'subdomain'],
    scenario:
      'How do Subdomain and Bounded Context relate?',
    choices: [
      'Subdomain is problem-space (real-world area); Bounded Context is solution-space (where a model is valid) — ideally they align',
      'They are identical terms for the same folder',
      'Bounded Context is only a backend microservice name',
      'Subdomain means a CSS module',
    ],
    correctIndex: 0,
    explanation:
      'Problem vs solution space: mirror the real world when you can, but contexts can diverge for legacy or team reasons.',
  },
  {
    id: 'fddd-different-models',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['bounded-context', 'models'],
    scenario:
      'In Booking, “Flight” is a sellable offer (fare, seats). In Boarding, “Flight” is an operational process (gate, security). Frontend implication?',
    choices: [
      'Model them separately per bounded context instead of one god `Flight` type shared everywhere',
      'Force one mega interface with every field optional',
      'Put all fields in NgRx root state without namespacing',
      'Never use TypeScript for domain types',
    ],
    correctIndex: 0,
    explanation:
      'Different models prevent irrelevant fields, brittle validation, and accidental coupling across verticals.',
  },
  {
    id: 'fddd-product-catalog-approval',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['models', 'bounded-context'],
    scenario:
      'Catalog needs rich product copy; Approval only needs a few key fields. DDD-aligned frontend approach?',
    choices: [
      'Separate client models per context, correlated by shared identity (e.g. same product id) when needed',
      'One shared mutable Product class imported by every feature',
      'Duplicate the ERP schema 1:1 into every component',
      'Store product text only in CSS content properties',
    ],
    correctIndex: 0,
    explanation:
      'Separate models keep each context meaningful; ids relate views of the same real-world thing.',
  },
  {
    id: 'fddd-ubiquitous-language',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['ubiquitous-language'],
    scenario:
      'What is ubiquitous language in a frontend codebase?',
    choices: [
      'Domain experts’ vocabulary mirrored in UI copy, types, routes, and APIs within a bounded context',
      'Using only English UI strings regardless of domain',
      'Naming everything after HTML tags',
      'Generating random codenames for features',
    ],
    correctIndex: 0,
    explanation:
      'Shared language across experts and code reduces translation bugs and makes the app self-describing.',
  },
  {
    id: 'fddd-language-heuristic',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['heuristics', 'bounded-context'],
    scenario:
      '“Luggage” means checked bags in Check-in, but in Booking it means purchasing a baggage allowance. Heuristic signal?',
    choices: [
      'Same term with different meanings suggests different bounded contexts',
      'Always merge into one Luggage module',
      'Rename both to `Item` globally',
      'Ignore language and only look at DB tables',
    ],
    correctIndex: 0,
    explanation:
      'Vocabulary mismatches are a primary Strategic Design heuristic for boundaries.',
  },
  {
    id: 'fddd-pivotal-events',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['heuristics', 'pivotal-events'],
    scenario:
      'What are pivotal events useful for when slicing frontend verticals?',
    choices: [
      'They mark hard-to-undo process turning points / handoffs (scene changes) that often sit on context boundaries',
      'They are only Redux action types',
      'They mean browser `popstate` events',
      'They force a single global event bus with no boundaries',
    ],
    correctIndex: 0,
    explanation:
      'Pivotal events (booked, checked-in, boarded) often coincide with role/language shifts and context borders.',
  },
  {
    id: 'fddd-org-structure-heuristic',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['heuristics'],
    scenario:
      'Different divisions own different steps of a procurement process. Strategic Design takeaway?',
    choices: [
      'Organizational structure is a heuristic for candidate subdomains',
      'Org charts must never influence software boundaries',
      'Always one team for the entire SPA forever',
      'Frontend must ignore business roles',
    ],
    correctIndex: 0,
    explanation:
      'Roles/divisions that own process steps are classic subdomain candidates — then validate with language and events.',
  },
  {
    id: 'fddd-heuristics-conflict',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['heuristics', 'architecture'],
    scenario:
      'Language, pivotal events, and responsibilities disagree on where Check-in Luggage belongs. Best architect stance?',
    choices: [
      'Make a deliberate decision with stakeholders, document trade-offs, and be ready to refactor with experience',
      'Pick the first heuristic alphabetically',
      'Refuse to ship until heuristics agree 100%',
      'Put everything in shared/',
    ],
    correctIndex: 0,
    explanation:
      'Architecture is choosing among options with consequences — not finding a unique perfect cut.',
  },
  {
    id: 'fddd-event-storming',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['event-storming', 'collaborative-modeling'],
    scenario:
      'Why run a Big Picture Event Storming before structuring a large Angular/React monorepo?',
    choices: [
      'It gathers domain + engineering + UX knowledge around domain events to reveal context boundaries visually',
      'It replaces all unit tests',
      'It only produces Figma mockups',
      'It generates production micro-frontends automatically',
    ],
    correctIndex: 0,
    explanation:
      'Collaborative modeling (Event Storming) surfaces language, pivotal events, and swimlanes that guide verticals.',
  },
  {
    id: 'fddd-domain-events-color',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['event-storming'],
    scenario:
      'In classic Event Storming, orange sticky notes typically represent what?',
    choices: [
      'Domain events — something meaningful that completed and affects what follows',
      'CSS variables',
      'HTTP status codes only',
      'Git commit hashes',
    ],
    correctIndex: 0,
    explanation:
      'Domain events are the backbone of the storming board; other note types annotate actors, commands, etc.',
  },
  {
    id: 'fddd-context-map',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['context-mapping'],
    scenario:
      'Ordering must use Catalog data but must not break when Catalog internals change. Context-map approach?',
    choices: [
      'Catalog exposes a stable open-host style API; Ordering depends only on that published surface',
      'Ordering imports Catalog’s private feature internals freely',
      'Duplicate the Catalog database into IndexedDB nightly without contracts',
      'Ban all cross-domain communication',
    ],
    correctIndex: 0,
    explanation:
      'Published APIs / open-host services keep contexts loosely coupled with backwards-compatible contracts.',
  },
  {
    id: 'fddd-anti-corruption-layer',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['anti-corruption-layer', 'context-mapping'],
    scenario:
      'Your SPA must talk to a messy legacy ERP that doesn’t follow your contexts. Frontend-friendly DDD move?',
    choices: [
      'Introduce an anti-corruption layer that translates ERP concepts into your context’s model',
      'Spray ERP field names through every presentational component',
      'Fork Angular core to match ERP types',
      'Disable TypeScript strictness for ERP calls only and hope',
    ],
    correctIndex: 0,
    explanation:
      'An ACL isolates foreign models so ERP churn updates one translation boundary, not the whole UI.',
  },
  {
    id: 'fddd-separate-ways',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['context-mapping', 'coupling'],
    scenario:
      'Two domains both need VAT calculation. Strategic Design may choose Separate Ways. Why might that be OK?',
    choices: [
      'Avoiding a shared dependency can reduce coupling and breaking-change risk even if some logic duplicates',
      'DRY always beats decoupling',
      'Separate Ways means delete one domain',
      'VAT must live only in CSS',
    ],
    correctIndex: 0,
    explanation:
      'Sometimes duplication is cheaper than a fragile shared kernel — evaluate dependency cost deliberately.',
  },
  {
    id: 'fddd-verticals-benefits',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['verticals', 'coupling'],
    scenario:
      'Why structure a large frontend into domain verticals?',
    choices: [
      'Low coupling, high cohesion, team autonomy, and lower cognitive load',
      'More circular imports between features',
      'Faster paint by deleting accessibility',
      'A single global module for all use cases',
    ],
    correctIndex: 0,
    explanation:
      'Verticals align with Strategic Design goals for long-lived enterprise UIs.',
  },
  {
    id: 'fddd-conway',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['conway', 'teams'],
    scenario:
      'How does Conway’s Law / Inverse Conway Maneuver relate to Frontend DDD?',
    choices: [
      'Consciously align teams to desired verticals so org structure supports the architecture',
      'Org charts must never change',
      'One shared UI team must own every domain forever',
      'Conway’s Law only applies to mainframes',
    ],
    correctIndex: 0,
    explanation:
      'Architecture and teams co-evolve; preferred fracture plane is often a bounded context.',
  },
  {
    id: 'fddd-team-topologies',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['team-topologies'],
    scenario:
      'Team Topologies’ favored fracture plane for splitting work is…',
    choices: [
      'A bounded context mirroring a subdomain',
      'Random alphabetical folders',
      'Whatever the CI template generated last week',
      'Browser vendor boundaries',
    ],
    correctIndex: 0,
    explanation:
      'Bounded contexts are the preferred fracture plane; other planes (risk, cadence, tech) exist too.',
  },
  {
    id: 'fddd-fe-be-slicing',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['verticals', 'bff'],
    scenario:
      'Backend contexts don’t match a workflow-heavy frontend. Sensible approach?',
    choices: [
      'Allow deliberate different frontend slicing and translate via a BFF (or similar) owned with the UI team',
      'Force the UI to mirror every backend service 1:1 even when UX workflows cross them',
      'Call 20 microservices from each presentational component',
      'Abandon bounded contexts on the client',
    ],
    correctIndex: 0,
    explanation:
      'Frontend slices can differ; a BFF translates languages and shapes APIs for UI use cases.',
  },
  {
    id: 'fddd-architecture-matrix',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['architecture-matrix', 'layers'],
    scenario:
      'In the common feature/ui/data/util architecture matrix, what does a feature library hold?',
    choices: [
      'Use-case smart components that orchestrate a flow and talk to stores/services — usually not highly reusable',
      'Only pure CSS tokens',
      'Only dumb presentational widgets',
      'Only date-format helpers',
    ],
    correctIndex: 0,
    explanation:
      'Feature = use case / smart UI; ui/data/util play other roles in the matrix.',
  },
  {
    id: 'fddd-ui-layer',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['architecture-matrix', 'presentational'],
    scenario:
      'A ticket card should look identical across Booking and Boarding features. Where does it belong?',
    choices: [
      'A ui (presentational) module that talks via inputs/outputs — no domain store/backend access',
      'Inside every feature with copied markup and direct HttpClient calls',
      'Only in the data layer as a repository',
      'In util next to JWT parsing',
    ],
    correctIndex: 0,
    explanation:
      'Dumb/presentational components stay reusable by avoiding feature-specific infrastructure.',
  },
  {
    id: 'fddd-data-layer',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['architecture-matrix', 'data'],
    scenario:
      'Multiple features in Ordering share the same client model and API access. Best matrix home?',
    choices: [
      'A data (domain/state) module with client models, validation, API access, and shared state/view-model projection',
      'Only in app.component.ts',
      'Only in a global CSS file',
      'In ui components that each fetch independently with no shared model',
    ],
    correctIndex: 0,
    explanation:
      'Data modules hold the client-side domain view and services/state used by several features.',
  },
  {
    id: 'fddd-util-layer',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['architecture-matrix', 'util'],
    scenario:
      'Logging and date helpers used across domains belong where?',
    choices: [
      'util modules — preferably technical helpers, used carefully to avoid oversharing',
      'feature modules named after each screen',
      'Only inside presentational components as private methods forever',
      'Browser extension storage',
    ],
    correctIndex: 0,
    explanation:
      'Util is for cross-cutting technical helpers; overuse creates hidden coupling.',
  },
  {
    id: 'fddd-shared-area',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['shared', 'coupling'],
    scenario:
      'What should the shared area primarily contain in a DDD-ish monorepo?',
    choices: [
      'Mostly technical shared ui/util — keep domain-specific feature/data code in domain verticals',
      'All business rules for every domain',
      'One Product entity for the company',
      'Only README files',
    ],
    correctIndex: 0,
    explanation:
      'Over-sharing domain code via shared/ undermines vertical isolation.',
  },
  {
    id: 'fddd-access-rules',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['architecture-matrix', 'boundaries'],
    scenario:
      'Two simple rules often enforced on the architecture matrix are…',
    choices: [
      'Domains only use their own modules (+ shared); modules only depend downward in the layer stack',
      'Any file may import any other file',
      'ui may import feature freely',
      'data may import feature screens',
    ],
    correctIndex: 0,
    explanation:
      'Domain isolation + downward-only layers prevent cycles and accidental coupling.',
  },
  {
    id: 'fddd-layer-direction',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['layers'],
    scenario:
      'Which dependency direction is correct?',
    choices: [
      'feature → data/ui/util; ui must not call domain-specific stores/backends',
      'util → feature → everything else upward',
      'data → feature screens for templates',
      'ui → feature → data upward only',
    ],
    correctIndex: 0,
    explanation:
      'Higher layers depend on lower ones; presentational UI stays free of domain infrastructure.',
  },
  {
    id: 'fddd-sheriff',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['sheriff', 'enforcement'],
    scenario:
      'How do teams keep DDD folder rules from rotting in an Angular monorepo?',
    choices: [
      'Enforce tags/boundaries with lint tooling such as Sheriff (and/or Nx module boundaries)',
      'Rely on memory and code review only forever',
      'Disable ESLint',
      'Put all code in one `misc` library',
    ],
    correctIndex: 0,
    explanation:
      'Automated architecture linting turns the matrix into a living constraint, not a wiki page.',
  },
  {
    id: 'fddd-smart-dumb',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['smart-dumb'],
    scenario:
      'A presentational list starts injecting the Ordering facade and HttpClient. What’s wrong?',
    choices: [
      'It stops being a dumb/ui component — domain infrastructure leaks kill reuse',
      'HttpClient is required in every template',
      'Facades are banned in DDD',
      'Lists cannot be presentational',
    ],
    correctIndex: 0,
    explanation:
      'Dumb components communicate via props/events; smart/feature components orchestrate infrastructure.',
  },
  {
    id: 'fddd-facade',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['facades', 'application'],
    scenario:
      'Why introduce a facade (or feature service) in a frontend vertical?',
    choices: [
      'Give smart components a narrow API over stores/services so UI doesn’t know infrastructure details',
      'Replace the router',
      'Hide CSS from designers',
      'Bypass the bounded context',
    ],
    correctIndex: 0,
    explanation:
      'Facades/application services simplify use-case APIs and shield UI from state/API churn.',
  },
  {
    id: 'fddd-feature-service-stores',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['facades', 'state'],
    scenario:
      'Two lightweight stores must collaborate for one screen. Preferred pattern?',
    choices: [
      'A feature service orchestrates both stores; avoid store-to-store imports that create cycles',
      'Let stores import each other freely',
      'Duplicate state in localStorage without sync',
      'Put both stores inside a presentational component',
    ],
    correctIndex: 0,
    explanation:
      'Orchestration at the feature/application edge keeps stores single-purpose and acyclic.',
  },
  {
    id: 'fddd-view-model',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['view-model', 'data'],
    scenario:
      'Domain entities aren’t screen-shaped. DDD-friendly frontend move?',
    choices: [
      'Project domain/client state into view models tailored for the UI',
      'Bind raw ERP DTOs straight into every template',
      'Store only strings in the DOM',
      'Forbid mapping layers',
    ],
    correctIndex: 0,
    explanation:
      'View models adapt context models to presentation without polluting the domain model.',
  },
  {
    id: 'fddd-entity-vs-vo',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['entities', 'value-objects'],
    scenario:
      'On the client, Money(amount, currency) should compare by value; Customer by id. Classification?',
    choices: [
      'Money is a value object; Customer is an entity',
      'Both must be entities',
      'Both must be value objects',
      'Neither concept exists outside Java',
    ],
    correctIndex: 0,
    explanation:
      'Entities have identity continuity; value objects are defined by attributes/equality.',
  },
  {
    id: 'fddd-aggregate',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['aggregates'],
    scenario:
      'Order + OrderLines must stay consistent when editing a cart client-side. Aggregate idea?',
    choices: [
      'Treat Order as the aggregate root enforcing invariants across lines; update through the root API',
      'Let any component mutate line items independently with no rules',
      'Store lines only as CSS grid cells',
      'Aggregates are only SQL foreign keys',
    ],
    correctIndex: 0,
    explanation:
      'Aggregates cluster consistency boundaries; the root protects invariants (even in client models).',
  },
  {
    id: 'fddd-repository-client',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['repositories'],
    scenario:
      'What is a sensible client-side “repository” role?',
    choices: [
      'Abstract loading/persisting aggregates/entities (API/cache) so features depend on a domain-facing port',
      'A folder of SVG icons',
      'A Redux DevTools skin',
      'A replacement for HTML forms',
    ],
    correctIndex: 0,
    explanation:
      'Repositories hide persistence details behind a domain-oriented collection/gateway API.',
  },
  {
    id: 'fddd-domain-events-fe',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['domain-events'],
    scenario:
      'Booking publishes TicketCancelled; Boarding must update its passenger list. Coupling style?',
    choices: [
      'Prefer reacting to domain events (or translated messages) over deep imports of Booking internals',
      'Boarding should import Booking’s private NgModules',
      'Share one mutable global array',
      'Hard-code timeouts until lists match',
    ],
    correctIndex: 0,
    explanation:
      'Event-based integration keeps contexts loosely coupled across frontend/backend boundaries.',
  },
  {
    id: 'fddd-core-domain-priority',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['core-domain'],
    scenario:
      'You have limited UI capacity. Evans-aligned prioritization?',
    choices: [
      'Invest deepest modeling effort in the core domain that differentiates the business',
      'Polish only generic auth screens first forever',
      'Treat every screen as equally core',
      'Outsource the core domain to a random npm theme',
    ],
    correctIndex: 0,
    explanation:
      'Focus on the core domain; supporting/generic subdomains can be simpler or bought.',
  },
  {
    id: 'fddd-not-cookbook',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['principles'],
    scenario:
      'A lead wants a rigid checklist that “guarantees DDD.” Better mindset?',
    choices: [
      'Guiding principles with room to innovate — not a trivial cookbook or vague slogans',
      'Copy every pattern from 2003 OO samples verbatim',
      'Ban collaboration with domain experts',
      'Rename folders to DDD and stop',
    ],
    correctIndex: 0,
    explanation:
      'Evans stressed balance: useful principles without freezing innovation.',
  },
  {
    id: 'fddd-fp-adaption',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['tactical-design', 'fp'],
    scenario:
      'Can Frontend DDD use immutable data + pure functions instead of classic mutable entities?',
    choices: [
      'Yes — tactical building blocks can be adapted (e.g. immutable records + pure transitions/events)',
      'No — DDD requires classical OOP classes only',
      'Only if you avoid TypeScript',
      'Only in WebAssembly',
    ],
    correctIndex: 0,
    explanation:
      'DDD isn’t locked to one paradigm; FP-friendly modeling is a known adaptation.',
  },
  {
    id: 'fddd-microfrontends',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['micro-frontends', 'strategic-design'],
    scenario:
      'How does Strategic Design relate to micro-frontends?',
    choices: [
      'Bounded contexts/subdomains are a primary way to decide independent deployable UI slices',
      'Micro-frontends replace the need for any domain model',
      'Every button must be a remote',
      'Module Federation forbids DDD',
    ],
    correctIndex: 0,
    explanation:
      'Micro-frontend communities reuse Strategic Design to choose autonomy boundaries.',
  },
  {
    id: 'fddd-modulith-first',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['modulith', 'micro-frontends'],
    scenario:
      'Before jumping to micro-frontends, a DDD-aligned step is often…',
    choices: [
      'Build a well-bounded modulith (clear domains/layers) so later extraction is possible',
      'Split every component into a separate repo on day one',
      'Share one giant NgModule across remotes',
      'Ignore domains until after five remotes exist',
    ],
    correctIndex: 0,
    explanation:
      'Strategic boundaries first; deployment topology can follow once seams are real.',
  },
  {
    id: 'fddd-public-api',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['boundaries', 'api'],
    scenario:
      'Domain A needs a tiny bit of Domain B. Safest monorepo practice?',
    choices: [
      'Depend on B’s public barrel/API only; forbid deep imports into B internals',
      'Import B’s private components by relative path',
      'Copy-paste B’s store into A weekly',
      'Merge A and B into shared immediately',
    ],
    correctIndex: 0,
    explanation:
      'Published APIs mirror open-host thinking inside a monorepo.',
  },
  {
    id: 'fddd-nx-tags',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['nx', 'boundaries'],
    scenario:
      'Nx tags like `scope:ordering` + `type:feature` primarily help…',
    choices: [
      'Encode domain and layer membership so boundary lint rules can fail illegal imports',
      'Improve CSS specificity',
      'Replace unit tests',
      'Auto-write ubiquitous language glossaries',
    ],
    correctIndex: 0,
    explanation:
      'Tags make Strategic Design + matrix rules machine-checkable.',
  },
  {
    id: 'fddd-overshare-util',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['shared', 'coupling'],
    scenario:
      'Most “domain” logic drifts into shared/util. Consequence?',
    choices: [
      'Hidden coupling and weaker vertical isolation — shared becomes a dumping ground',
      'Perfect Strategic Design',
      'Faster Event Storming',
      'Automatic anti-corruption layers',
    ],
    correctIndex: 0,
    explanation:
      'Share carefully; domain-specific logic belongs in domain verticals.',
  },
  {
    id: 'fddd-client-model-not-dto',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['models', 'acl'],
    scenario:
      'API returns nested ERP DTOs with foreign naming. Frontend DDD preference?',
    choices: [
      'Map at the edge into a client domain model that speaks ubiquitous language',
      'Leak DTO names into route titles and button labels',
      'Keep DTOs and invent a second language only in Slack',
      'Parse DTOs in CSS `@property` rules',
    ],
    correctIndex: 0,
    explanation:
      'Edge mapping is a lightweight ACL so the UI model stays meaningful.',
  },
  {
    id: 'fddd-invariants-ui',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['aggregates', 'validation'],
    scenario:
      'Business rule: an order cannot check out with zero lines. Where should the invariant live?',
    choices: [
      'In the domain/client model or application service — not only as a disabled button in one template',
      'Only as a CSS `:disabled` style',
      'Only in a tooltip string',
      'Nowhere — trust users',
    ],
    correctIndex: 0,
    explanation:
      'Invariants belong with the model/use-case logic so every UI path respects them.',
  },
  {
    id: 'fddd-collaborative-modeling',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['collaborative-modeling'],
    scenario:
      'Besides Event Storming, Collaborative Modeling also includes formats like…',
    choices: [
      'Domain Storytelling and other workshops that explore the domain with experts',
      'Only pair-programming CSS',
      'Only load testing',
      'Only choosing a component library',
    ],
    correctIndex: 0,
    explanation:
      'Collaborative Modeling is the modern discipline that grows Strategic Design practice.',
  },
  {
    id: 'fddd-swimlanes',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['event-storming', 'heuristics'],
    scenario:
      'On an Event Storming board, swimlanes often help because…',
    choices: [
      'Parallel/optional process tracks are boundary candidates alongside pivotal events',
      'They are required CSS grid tracks',
      'They replace ubiquitous language',
      'They ban micro-frontends',
    ],
    correctIndex: 0,
    explanation:
      'Swimlanes visualize alternate flows that may justify separate contexts or modules.',
  },
  {
    id: 'fddd-cognitive-load',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['teams', 'verticals'],
    scenario:
      'A team owns Booking + Boarding + Catalog + ERP ACL + design system. Risk?',
    choices: [
      'Cognitive load exceeds a healthy vertical — boundaries/teams should shrink ownership to cohesive contexts',
      'This always maximizes DDD purity',
      'More contexts per team always improve quality',
      'Cognitive load only matters for backend',
    ],
    correctIndex: 0,
    explanation:
      'Team Topologies stresses matching ownership to manageable cognitive load.',
  },
  {
    id: 'fddd-legacy-overlap',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['bounded-context', 'legacy'],
    scenario:
      'A legacy system overlaps several subdomains. Strategic Design note?',
    choices: [
      'Solution-space contexts may diverge from ideal problem-space subdomains; protect new models with ACLs',
      'You must rewrite the legacy system before any UI work',
      'Legacy systems are already perfect bounded contexts',
      'Frontend cannot use DDD near legacy',
    ],
    correctIndex: 0,
    explanation:
      'Ideal alignment isn’t always possible; deliberate divergent contexts are normal with legacy.',
  },
  {
    id: 'fddd-stable-api-versioning',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['context-mapping', 'api'],
    scenario:
      'Catalog’s public API for Ordering should be…',
    choices: [
      'Stable and backwards-compatible so Catalog can evolve internals safely',
      'Changed weekly without notice',
      'A dump of every private class',
      'Accessible only via `any`',
    ],
    correctIndex: 0,
    explanation:
      'Published host APIs protect consumers while allowing internal change.',
  },
  {
    id: 'fddd-feature-not-reusable',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['feature', 'smart-dumb'],
    scenario:
      'Why aren’t smart feature components expected to be highly reusable?',
    choices: [
      'They encode a specific use case and infrastructure wiring; reuse belongs in ui/util',
      'Smart components are always pure functions',
      'Features cannot use TypeScript',
      'Reuse is banned in DDD',
    ],
    correctIndex: 0,
    explanation:
      'Feature = use-case orchestration; presentational ui is the reuse layer.',
  },
  {
    id: 'fddd-state-in-data',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['state', 'data'],
    scenario:
      'When is putting state management in the data layer especially useful?',
    choices: [
      'When multiple features in the same domain share the same client data/view models',
      'When each button needs its own Redux store',
      'When you have no domain',
      'Only for CSS-in-JS theme toggles',
    ],
    correctIndex: 0,
    explanation:
      'Shared domain state in data avoids duplicating fetches/models across sibling features.',
  },
  {
    id: 'fddd-not-one-model',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['models'],
    scenario:
      'What’s wrong with one enterprise-wide frontend model “of the whole world”?',
    choices: [
      'It creates tangled interdependencies that block decoupling and evolution',
      'It guarantees ubiquitous language',
      'It removes the need for tests',
      'It is required by Strategic Design',
    ],
    correctIndex: 0,
    explanation:
      'Strategic Design explicitly fights the single confusing mega-model.',
  },
  {
    id: 'fddd-id-correlation',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['models', 'identity'],
    scenario:
      'CatalogProduct and ApprovalProduct differ but refer to the same item. How relate them?',
    choices: [
      'Keep separate types; correlate with a shared business id when integration is needed',
      'Merge fields into one class whenever any screen needs both',
      'Use array index as identity across contexts',
      'Never correlate — duplicate reality forever without ids',
    ],
    correctIndex: 0,
    explanation:
      'Identity links different contextual models without forcing one shape.',
  },
  {
    id: 'fddd-bff-ownership',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['bff'],
    scenario:
      'Where does a BFF logically belong in a Frontend DDD setup?',
    choices: [
      'Physically backend, logically part of the frontend vertical — ideally owned with the UI team',
      'Only as a DBA-owned shared database view',
      'Inside each presentational component',
      'As a CSS preprocessor',
    ],
    correctIndex: 0,
    explanation:
      'BFFs translate and shape APIs for UI contexts while offering caching/security benefits.',
  },
  {
    id: 'fddd-communication-means',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['bounded-context', 'integration'],
    scenario:
      'Preferred communication between bounded contexts?',
    choices: [
      'Well-defined means — ideally events for loose coupling; explicit APIs when needed',
      'Shared mutable global variables',
      'Deep private file imports across domains',
      'Screenshot-driven integration tests only',
    ],
    correctIndex: 0,
    explanation:
      'Strategic Design insists on intentional integration, not accidental sharing.',
  },
  {
    id: 'fddd-architect-role',
    track: 'frontend-ddd',
    difficulty: 'senior',
    topics: ['process'],
    scenario:
      'In modern DDD-informed frontend architecture, the architect’s role is best described as…',
    choices: [
      'Facilitating conscious trade-off decisions with experts — not sole dictator of every boundary',
      'Writing every component personally',
      'Forbidding Event Storming',
      'Choosing only CSS frameworks',
    ],
    correctIndex: 0,
    explanation:
      'Boundaries are collaborative decisions; architects ensure options are weighed deliberately.',
  },
  {
    id: 'fddd-refactor-boundaries',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['evolution'],
    scenario:
      'Initial context cuts feel wrong after three sprints. DDD-aligned response?',
    choices: [
      'Treat boundaries as evolutionary — refactor with new domain insight',
      'Freeze the first cut forever',
      'Delete Strategic Design',
      'Move all code to shared immediately',
    ],
    correctIndex: 0,
    explanation:
      'You learn by using the model; refining contexts is expected.',
  },
  {
    id: 'fddd-cqrs-optional',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['cqrs', 'tactical-design'],
    scenario:
      'Are CQRS and event sourcing required to claim Frontend DDD?',
    choices: [
      'No — they are later community adaptations useful in some contexts, not the minimal definition',
      'Yes — without both you are not doing DDD',
      'Yes — every form must be event-sourced',
      'CQRS replaces ubiquitous language',
    ],
    correctIndex: 0,
    explanation:
      'Strategic language/context is fundamental; CQRS/ES are optional tools.',
  },
  {
    id: 'fddd-ui-no-backend',
    track: 'frontend-ddd',
    difficulty: 'mid',
    topics: ['presentational', 'boundaries'],
    scenario:
      'Why block ui libraries from accessing the backend?',
    choices: [
      'Backend knowledge makes components feature-specific and non-reusable across use cases',
      'Browsers forbid fetch in child components',
      'HTTP only works in util',
      'DDD bans networking',
    ],
    correctIndex: 0,
    explanation:
      'Presentational purity preserves reuse across features/domains.',
  },
  {
    id: 'fddd-matrix-tailoring',
    track: 'frontend-ddd',
    difficulty: 'junior',
    topics: ['architecture-matrix'],
    scenario:
      'Must every project keep feature/ui/data/util exactly as published?',
    choices: [
      'No — the matrix is a reference; teams simplify or extend layers to fit needs',
      'Yes — any change voids DDD',
      'Only util is allowed to change',
      'Only if using React',
    ],
    correctIndex: 0,
    explanation:
      'Reference architectures are starting points, not sacred dogma.',
  },
];
