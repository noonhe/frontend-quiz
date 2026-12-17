import type { Question } from '../../lib/types';

/** Networking, HTTP, and API design scenarios for frontend interviews. */
export const networkingQuestions: Question[] = [
  {
    id: 'net-get-safe',
    track: 'networking',
    difficulty: 'junior',
    topics: ['http-methods', 'semantics'],
    scenario:
      'Which statement about HTTP GET is most accurate for API design interviews?',
    choices: [
      'GET should be safe and idempotent: no user-visible side effects; repeating it yields the same effect',
      'GET may create resources as long as the body is empty',
      'GET is never cacheable',
      'GET must always return 201 Created',
    ],
    correctIndex: 0,
    explanation:
      'Safe + idempotent reads are the contract clients and caches rely on.',
  },
  {
    id: 'net-post-vs-put',
    track: 'networking',
    difficulty: 'senior',
    topics: ['http-methods'],
    scenario:
      'You need to create a resource when the client does not know the final URL/id. Usual method?',
    choices: [
      'POST to a collection URL; server assigns identity and often returns 201 + Location',
      'PUT only — PUT can never create',
      'GET with a JSON body',
      'TRACE with a payload',
    ],
    correctIndex: 0,
    explanation:
      'POST is the common create-when-id-unknown verb; PUT is typically create/replace at a known URI.',
  },
  {
    id: 'net-put-idempotent',
    track: 'networking',
    difficulty: 'junior',
    topics: ['idempotency', 'http-methods'],
    scenario:
      'Why do interviewers care that PUT/DELETE are idempotent?',
    choices: [
      'Clients and gateways can safely retry without inventing duplicate side effects beyond the intended final state',
      'Idempotent means the request has no authentication',
      'Idempotent means the response body is empty',
      'Only WebSockets are idempotent',
    ],
    correctIndex: 0,
    explanation:
      'Retries are normal on flaky networks; idempotency makes them safe.',
  },
  {
    id: 'net-patch',
    track: 'networking',
    difficulty: 'mid',
    topics: ['http-methods'],
    scenario:
      'When is PATCH preferred over PUT?',
    choices: [
      'Partial update of a resource without sending the full representation',
      'Downloading binary files',
      'Opening a WebSocket',
      'Health checks only',
    ],
    correctIndex: 0,
    explanation:
      'PATCH applies a partial modification; PUT usually replaces the whole resource.',
  },
  {
    id: 'net-status-2xx',
    track: 'networking',
    difficulty: 'mid',
    topics: ['status-codes'],
    scenario:
      'A create succeeded and a new resource URI exists. Best status?',
    choices: [
      '201 Created (often with Location)',
      '204 No Content with a JSON error body',
      '302 Found for every create',
      '418 I\'m a teapot as success',
    ],
    correctIndex: 0,
    explanation:
      '201 signals creation; Location points clients to the new resource.',
  },
  {
    id: 'net-204',
    track: 'networking',
    difficulty: 'mid',
    topics: ['status-codes'],
    scenario:
      'Successful DELETE with nothing useful to return. Common status?',
    choices: [
      '204 No Content',
      '201 Created',
      '100 Continue as final status',
      '404 even when delete succeeded',
    ],
    correctIndex: 0,
    explanation:
      '204 is a standard success with empty body after delete/update-with-no-payload.',
  },
  {
    id: 'net-401-vs-403',
    track: 'networking',
    difficulty: 'mid',
    topics: ['status-codes', 'auth'],
    scenario:
      '401 Unauthorized vs 403 Forbidden — practical distinction?',
    choices: [
      '401: not authenticated / bad credentials; 403: authenticated but not allowed',
      'They are identical in HTTP',
      '403 means the TLS cert expired',
      '401 means the resource was deleted',
    ],
    correctIndex: 0,
    explanation:
      'Interviewers expect authn (401) vs authz (403) framing, even if some APIs blur them.',
  },
  {
    id: 'net-404-vs-410',
    track: 'networking',
    difficulty: 'senior',
    topics: ['status-codes'],
    scenario:
      'A resource is gone and will not return. More precise than 404?',
    choices: [
      '410 Gone',
      '304 Not Modified',
      '206 Partial Content',
      '226 IM Used',
    ],
    correctIndex: 0,
    explanation:
      '410 communicates permanent removal; 404 is “not found” which may be temporary.',
  },
  {
    id: 'net-429',
    track: 'networking',
    difficulty: 'mid',
    topics: ['rate-limiting', 'status-codes'],
    scenario:
      'API returns 429 Too Many Requests. Sensible client behavior?',
    choices: [
      'Back off (honor Retry-After if present); avoid tight retry loops',
      'Immediately retry 100 times with no delay',
      'Switch method to TRACE',
      'Ignore and treat as 200',
    ],
    correctIndex: 0,
    explanation:
      'Rate limits need respectful backoff; Retry-After is the hint when provided.',
  },
  {
    id: 'net-304',
    track: 'networking',
    difficulty: 'junior',
    topics: ['caching', 'status-codes'],
    scenario:
      'What does 304 Not Modified mean?',
    choices: [
      'Conditional request succeeded: cached representation is still valid',
      'The resource was deleted',
      'The client must clear all caches',
      'WebSocket upgrade failed',
    ],
    correctIndex: 0,
    explanation:
      'Validators (ETag/If-None-Match or Last-Modified) enable cheap revalidation.',
  },
  {
    id: 'net-cache-control',
    track: 'networking',
    difficulty: 'mid',
    topics: ['caching'],
    scenario:
      '`Cache-Control: no-store` on an API response primarily tells caches to…',
    choices: [
      'Not store the response — important for sensitive data',
      'Cache forever',
      'Only cache in Service Workers',
      'Ignore Authorization headers',
    ],
    correctIndex: 0,
    explanation:
      'no-store prevents storing; distinct from no-cache (must revalidate before reuse).',
  },
  {
    id: 'net-etag',
    track: 'networking',
    difficulty: 'senior',
    topics: ['caching', 'concurrency'],
    scenario:
      'How do ETags help frontend ↔ API flows?',
    choices: [
      'Optimistic concurrency / cache validation via If-None-Match or If-Match',
      'They encrypt response bodies',
      'They replace CORS',
      'They force POST to be idempotent',
    ],
    correctIndex: 0,
    explanation:
      'ETags identify representations for revalidation and conflict detection.',
  },
  {
    id: 'net-cors-simple',
    track: 'networking',
    difficulty: 'mid',
    topics: ['cors'],
    scenario:
      'A browser SPA on `app.example` calls `api.example`. Why might the browser block the response?',
    choices: [
      'Missing/incorrect CORS headers from the API for that origin/method/headers',
      'JSON is illegal cross-origin',
      'HTTPS cannot call HTTPS',
      'fetch() cannot set Authorization',
    ],
    correctIndex: 0,
    explanation:
      'CORS is a browser enforcement of server-declared cross-origin permissions.',
  },
  {
    id: 'net-cors-preflight',
    track: 'networking',
    difficulty: 'junior',
    topics: ['cors'],
    scenario:
      'When does the browser send an OPTIONS preflight?',
    choices: [
      'For non-simple requests (e.g. custom headers, atypical content-types, or certain methods)',
      'For every `<img src>` load',
      'Only for WebSockets',
      'Never with fetch()',
    ],
    correctIndex: 0,
    explanation:
      'Preflight checks whether the actual cross-origin request is allowed.',
  },
  {
    id: 'net-credentials-cors',
    track: 'networking',
    difficulty: 'mid',
    topics: ['cors', 'cookies'],
    scenario:
      'Cookie-authenticated cross-origin XHR/fetch needs what?',
    choices: [
      '`credentials: "include"` (or equivalent) and server `Access-Control-Allow-Credentials: true` with an explicit origin (not `*`)',
      'Only `Access-Control-Allow-Origin: *` with credentials',
      'Disabling HTTPS',
      'Using GET exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Credentialed CORS forbids `*` origin and requires explicit allow-credentials.',
  },
  {
    id: 'net-bearer-token',
    track: 'networking',
    difficulty: 'junior',
    topics: ['auth', 'headers'],
    scenario:
      'Common way to send an access token on API calls from an SPA?',
    choices: [
      '`Authorization: Bearer <token>` header on requests to the API',
      'Put the token in the URL path for every asset',
      'Email the token on each click',
      'Store it only in CSS variables',
    ],
    correctIndex: 0,
    explanation:
      'Bearer tokens in Authorization are the standard pattern for many OAuth/OIDC APIs.',
  },
  {
    id: 'net-token-storage',
    track: 'networking',
    difficulty: 'junior',
    topics: ['auth', 'security'],
    scenario:
      'Interview trade-off: localStorage access tokens vs httpOnly cookies?',
    choices: [
      'localStorage is XSS-stealable; httpOnly cookies resist JS theft but need CSRF protections for cookie auth',
      'localStorage is immune to XSS',
      'httpOnly cookies are readable by any script',
      'Neither ever needs HTTPS',
    ],
    correctIndex: 0,
    explanation:
      'Storage choice is XSS vs CSRF trade-offs plus threat model — not a single dogma.',
  },
  {
    id: 'net-csrf',
    track: 'networking',
    difficulty: 'mid',
    topics: ['csrf', 'security'],
    scenario:
      'Cookie-based session APIs are vulnerable to CSRF when…',
    choices: [
      'The browser auto-sends cookies on cross-site requests and the server mutates state without anti-CSRF measures',
      'You use Bearer tokens in Authorization only',
      'You only serve static HTML',
      'WebSockets are disabled',
    ],
    correctIndex: 0,
    explanation:
      'CSRF exploits ambient cookie auth; SameSite, CSRF tokens, and careful CORS help.',
  },
  {
    id: 'net-idempotency-key',
    track: 'networking',
    difficulty: 'mid',
    topics: ['idempotency', 'payments'],
    scenario:
      'Payment POST may be retried after a timeout. Robust API pattern?',
    choices: [
      'Client sends an Idempotency-Key; server deduplicates so retries don’t double-charge',
      'Always use GET for payments',
      'Retry forever with no key',
      'Return 500 and hope the user notices',
    ],
    correctIndex: 0,
    explanation:
      'Idempotency keys make unsafe methods safe to retry across flaky networks.',
  },
  {
    id: 'net-retry-policy',
    track: 'networking',
    difficulty: 'mid',
    topics: ['retries', 'reliability'],
    scenario:
      'Which failures are generally safer to retry automatically?',
    choices: [
      'Idempotent requests and transient errors (408/429/5xx/network blips) with backoff — not blind retries of non-idempotent POSTs',
      'Every 400 Bad Request immediately',
      'Only successful 200s',
      'HTML parse errors',
    ],
    correctIndex: 0,
    explanation:
      'Retry policy must respect method semantics and error class.',
  },
  {
    id: 'net-timeout-abort',
    track: 'networking',
    difficulty: 'senior',
    topics: ['fetch', 'cancellation'],
    scenario:
      'How do you cancel an in-flight `fetch` when the user navigates away?',
    choices: [
      'AbortController / signal passed to fetch, aborted on teardown',
      'Close the laptop lid from JavaScript',
      '`document.write("")`',
      'Delete the `<script>` tag that called fetch',
    ],
    correctIndex: 0,
    explanation:
      'AbortSignal is the standard cancellation mechanism for fetch.',
  },
  {
    id: 'net-race-stale',
    track: 'networking',
    difficulty: 'mid',
    topics: ['concurrency', 'fetch'],
    scenario:
      'Search fires many requests; a slow older response overwrites newer UI. Fix?',
    choices: [
      'Ignore outdated responses (sequence/AbortController) so only the latest query wins',
      'Disable all caching forever',
      'Use only synchronous XHR',
      'Increase payload size',
    ],
    correctIndex: 0,
    explanation:
      'Request races need cancellation or generation tokens on the client.',
  },
  {
    id: 'net-rest-constraints',
    track: 'networking',
    difficulty: 'junior',
    topics: ['rest'],
    scenario:
      'A “REST API” that uses verbs in paths like `/getUser` and sessions in URLs is often criticized because…',
    choices: [
      'It ignores resource-oriented URIs and uniform interface guidance many teams associate with REST',
      'REST forbids JSON',
      'REST requires GraphQL',
      'REST bans status codes',
    ],
    correctIndex: 0,
    explanation:
      'Practical REST interviews care about resources, methods, and hypermedia-ish discipline — not RPC-in-disguise.',
  },
  {
    id: 'net-graphql-vs-rest',
    track: 'networking',
    difficulty: 'mid',
    topics: ['graphql', 'rest'],
    scenario:
      'When is GraphQL often attractive for frontend teams?',
    choices: [
      'Flexible field selection across evolving views to reduce over/under-fetch',
      'When you want zero caching complexity',
      'When binary uploads are impossible',
      'When HTTP is banned',
    ],
    correctIndex: 0,
    explanation:
      'GraphQL shines for shaped queries; it trades different caching and complexity concerns.',
  },
  {
    id: 'net-overfetch',
    track: 'networking',
    difficulty: 'senior',
    topics: ['api-design', 'performance'],
    scenario:
      'Mobile SPA downloads huge user objects for a name avatar. Problem name?',
    choices: [
      'Over-fetching — payload larger than the view needs',
      'Under-fetching only',
      'DNS poisoning',
      'CORS preflight cache hit',
    ],
    correctIndex: 0,
    explanation:
      'Over-fetch wastes bandwidth; sparse fieldsets/BFF/GraphQL are common mitigations.',
  },
  {
    id: 'net-underfetch-waterfall',
    track: 'networking',
    difficulty: 'mid',
    topics: ['waterfalls', 'api-design'],
    scenario:
      'UI needs user → then orders → then items, each waiting on the previous. Issue?',
    choices: [
      'Request waterfalls / under-fetching chatty APIs — mitigate with aggregation, includes, or BFF',
      'Too much GraphQL always',
      'TLS 1.3 is too fast',
      'HTTP/2 multiplexing forbids parallelism',
    ],
    correctIndex: 0,
    explanation:
      'Chatty sequential APIs hurt TTI; shape APIs to the view or parallelize safely.',
  },
  {
    id: 'net-bff',
    track: 'networking',
    difficulty: 'senior',
    topics: ['bff'],
    scenario:
      'SPA talks to 12 microservices for one screen. Frontend-aligned pattern?',
    choices: [
      'Backend-for-Frontend aggregation tailored to the UI',
      'Put service credentials in localStorage',
      'Open 12 WebSockets permanently for REST',
      'Disable CORS by hosting API on file://',
    ],
    correctIndex: 0,
    explanation:
      'BFFs cut waterfalls and hide internal service topology from browsers.',
  },
  {
    id: 'net-pagination-offset',
    track: 'networking',
    difficulty: 'senior',
    topics: ['pagination'],
    scenario:
      'Offset/limit pagination weakness under heavy writes?',
    choices: [
      'Skipping/duplicating items as rows shift; cursor/keyset pagination is often stabler',
      'It cannot return JSON',
      'Browsers reject `?page=`',
      'It requires WebSockets',
    ],
    correctIndex: 0,
    explanation:
      'Offset pages drift when the collection changes; cursors track position better.',
  },
  {
    id: 'net-pagination-cursor',
    track: 'networking',
    difficulty: 'mid',
    topics: ['pagination'],
    scenario:
      'Cursor-based pagination typically returns…',
    choices: [
      'A page of items plus an opaque cursor/token for the next page',
      'The entire database every time',
      'Only HTTP trailers',
      'Negative status codes',
    ],
    correctIndex: 0,
    explanation:
      'Cursors encode continuation without fragile numeric offsets.',
  },
  {
    id: 'net-content-type',
    track: 'networking',
    difficulty: 'junior',
    topics: ['headers', 'content-negotiation'],
    scenario:
      'Sending JSON with fetch — what should you set?',
    choices: [
      '`Content-Type: application/json` on the request when sending a JSON body',
      '`Content-Type: text/html` for JSON APIs',
      'Omit method always',
      '`Sec-WebSocket-Key` for REST',
    ],
    correctIndex: 0,
    explanation:
      'Servers parse bodies based on Content-Type; clients declare what they send.',
  },
  {
    id: 'net-accept',
    track: 'networking',
    difficulty: 'junior',
    topics: ['content-negotiation'],
    scenario:
      'Role of the `Accept` header?',
    choices: [
      'Client advertises preferred response media types',
      'Server encrypts the request',
      'Forces HTTP/1.0',
      'Disables caching',
    ],
    correctIndex: 0,
    explanation:
      'Content negotiation uses Accept / Accept-Language etc. so servers can choose representations.',
  },
  {
    id: 'net-gzip',
    track: 'networking',
    difficulty: 'mid',
    topics: ['compression', 'headers'],
    scenario:
      'How does a client typically request compressed responses?',
    choices: [
      '`Accept-Encoding: gzip, deflate, br` (browser usually sets this)',
      '`Content-Encoding` on the request body for GETs',
      'Query param `?zip=1` only',
      'TLS compression (widely recommended in 2026)',
    ],
    correctIndex: 0,
    explanation:
      'Accept-Encoding negotiates compression; Content-Encoding describes the chosen encoding on the response.',
  },
  {
    id: 'net-http2-multiplex',
    track: 'networking',
    difficulty: 'senior',
    topics: ['http2', 'performance'],
    scenario:
      'HTTP/2 multiplexing helps SPAs because…',
    choices: [
      'Many requests share one connection without head-of-line blocking at the HTTP layer (vs HTTP/1.1)',
      'It removes the need for HTTPS',
      'It bans JSON',
      'It forces six connections per host',
    ],
    correctIndex: 0,
    explanation:
      'Multiplexing reduces connection overhead and HOL blocking of HTTP/1.1.',
  },
  {
    id: 'net-https-mixed',
    track: 'networking',
    difficulty: 'junior',
    topics: ['https', 'security'],
    scenario:
      'HTTPS page calling `http://api` XHR/fetch is typically…',
    choices: [
      'Blocked as mixed active content',
      'Always allowed silently',
      'Upgraded by CSS',
      'Converted to WebRTC',
    ],
    correctIndex: 0,
    explanation:
      'Browsers block active mixed content; APIs must be HTTPS on secure pages.',
  },
  {
    id: 'net-websocket-vs-http',
    track: 'networking',
    difficulty: 'junior',
    topics: ['websockets'],
    scenario:
      'When prefer WebSockets over request/response HTTP?',
    choices: [
      'Low-latency bidirectional streaming (chat, live collab) where persistent duplex helps',
      'Fetching a one-shot JSON config once a week',
      'Downloading a static logo',
      'SEO-critical first HTML',
    ],
    correctIndex: 0,
    explanation:
      'WebSockets shine for ongoing duplex; plain HTTP/SSE often suffice otherwise.',
  },
  {
    id: 'net-sse',
    track: 'networking',
    difficulty: 'mid',
    topics: ['sse', 'streaming'],
    scenario:
      'Server-Sent Events (SSE) are a good fit when…',
    choices: [
      'Server→client event stream over HTTP is enough (no client→server frames needed)',
      'You need binary duplex equal to WebTransport always',
      'You must upload video chunks',
      'CORS does not exist',
    ],
    correctIndex: 0,
    explanation:
      'SSE is a simpler one-way event stream; WebSockets if you need true duplex.',
  },
  {
    id: 'net-rest-hateoas',
    track: 'networking',
    difficulty: 'mid',
    topics: ['rest', 'hypermedia'],
    scenario:
      'HATEOAS / hypermedia APIs emphasize…',
    choices: [
      'Responses include links/actions so clients discover next steps instead of hard-coding every URL',
      'No URLs at all',
      'Only SOAP envelopes',
      'Mandatory GraphQL schemas',
    ],
    correctIndex: 0,
    explanation:
      'Hypermedia as the engine of application state is a formal REST constraint; rare in pure SPAs but asked conceptually.',
  },
  {
    id: 'net-versioning',
    track: 'networking',
    difficulty: 'mid',
    topics: ['versioning'],
    scenario:
      'Common API versioning approaches?',
    choices: [
      'URI prefix (`/v1`), headers, or media types — each with evolvability trade-offs',
      'Change fields silently with no communication',
      'Version only in CSS filenames',
      'Ship a new TLD per version',
    ],
    correctIndex: 0,
    explanation:
      'Versioning strategy is a product/architecture choice; silence breaks clients.',
  },
  {
    id: 'net-backward-compat',
    track: 'networking',
    difficulty: 'mid',
    topics: ['versioning', 'compatibility'],
    scenario:
      'Safest additive change for a JSON REST API used by old apps?',
    choices: [
      'Add optional fields; avoid removing/renaming without a version or deprecation window',
      'Rename all keys weekly',
      'Change types of existing fields without notice',
      'Reuse 200 for errors with HTML bodies',
    ],
    correctIndex: 0,
    explanation:
      'Additive, optional changes preserve old clients; breaking changes need coordination.',
  },
  {
    id: 'net-error-body',
    track: 'networking',
    difficulty: 'junior',
    topics: ['errors', 'api-design'],
    scenario:
      'Good practice for API error responses consumed by SPAs?',
    choices: [
      'Stable machine-readable code + human message (+ validation details) with appropriate 4xx/5xx',
      'Always 200 with `{ ok: false }` only',
      'Empty 500 with no body ever',
      'Return HTML login pages for XHR clients',
    ],
    correctIndex: 0,
    explanation:
      'Structured errors let UIs branch; correct status codes aid intermediaries and monitoring.',
  },
  {
    id: 'net-optimistic-ui',
    track: 'networking',
    difficulty: 'mid',
    topics: ['ux', 'consistency'],
    scenario:
      'Optimistic UI update then API fails. Networking-aware UX?',
    choices: [
      'Rollback or reconcile with server state; surface the failure',
      'Ignore the error forever',
      'Disable the network stack',
      'Assume 409 means success',
    ],
    correctIndex: 0,
    explanation:
      'Optimistic UI must handle conflict/failure paths explicitly.',
  },
  {
    id: 'net-409-conflict',
    track: 'networking',
    difficulty: 'senior',
    topics: ['status-codes', 'concurrency'],
    scenario:
      'Two editors save the same record; server rejects stale write. Typical status?',
    choices: [
      '409 Conflict (often with ETag/version mismatch)',
      '201 Created',
      '101 Switching Protocols',
      '204 for failure',
    ],
    correctIndex: 0,
    explanation:
      '409 signals conflicting state; clients should reload/merge.',
  },
  {
    id: 'net-upload-multipart',
    track: 'networking',
    difficulty: 'senior',
    topics: ['uploads'],
    scenario:
      'Uploading a file + fields from the browser commonly uses…',
    choices: [
      '`multipart/form-data` (FormData) POST/PUT',
      '`text/css` bodies',
      'Only WebSocket binary frames for every avatar',
      'GET with a 10MB query string',
    ],
    correctIndex: 0,
    explanation:
      'FormData/multipart is the standard browser upload encoding.',
  },
  {
    id: 'net-download-disposition',
    track: 'networking',
    difficulty: 'senior',
    topics: ['headers', 'downloads'],
    scenario:
      '`Content-Disposition: attachment; filename="report.pdf"` tells the browser to…',
    choices: [
      'Treat the response as a downloadable file with that filename',
      'Execute the PDF as JavaScript',
      'Ignore CORS',
      'Upgrade to HTTP/3 only',
    ],
    correctIndex: 0,
    explanation:
      'Content-Disposition controls inline vs attachment presentation.',
  },
  {
    id: 'net-same-origin',
    track: 'networking',
    difficulty: 'mid',
    topics: ['same-origin', 'security'],
    scenario:
      'Same-origin policy compares which parts of a URL?',
    choices: [
      'Scheme, host, and port',
      'Only the path',
      'Only the query string',
      'Only the hash fragment',
    ],
    correctIndex: 0,
    explanation:
      'Origin = scheme + host + port; path/query/fragment do not define origin.',
  },
  {
    id: 'net-cookies-attrs',
    track: 'networking',
    difficulty: 'junior',
    topics: ['cookies', 'security'],
    scenario:
      'Which cookie attributes matter for SPA security discussions?',
    choices: [
      'Secure, HttpOnly, SameSite, Domain/Path, and lifetime',
      'Only the cookie name color',
      'Cookies cannot have attributes',
      'SameSite replaces TLS',
    ],
    correctIndex: 0,
    explanation:
      'These attributes control HTTPS-only, JS access, cross-site sending, and scope.',
  },
  {
    id: 'net-keepalive',
    track: 'networking',
    difficulty: 'junior',
    topics: ['fetch', 'unload'],
    scenario:
      '`fetch(url, { keepalive: true })` is useful for…',
    choices: [
      'Beacon-like requests that may outlive the page unload',
      'Making WebSockets faster',
      'Disabling CORS',
      'Forcing HTTP/1.0',
    ],
    correctIndex: 0,
    explanation:
      'keepalive helps analytics/logout pings during unload similar to `navigator.sendBeacon`.',
  },
  {
    id: 'net-http-cache-private',
    track: 'networking',
    difficulty: 'mid',
    topics: ['caching'],
    scenario:
      '`Cache-Control: private` means…',
    choices: [
      'Store only in private (browser) caches — not shared CDN/proxy caches',
      'The response is encrypted with a user password',
      'Nobody may cache',
      'Only Service Workers can read it',
    ],
    correctIndex: 0,
    explanation:
      'private vs public distinguishes shared vs single-user caches.',
  },
  {
    id: 'net-authorization-cache',
    track: 'networking',
    difficulty: 'junior',
    topics: ['caching', 'auth'],
    scenario:
      'Why are authenticated API responses often `private` / carefully varied?',
    choices: [
      'To avoid leaking user-specific data via shared caches; `Vary` may include Authorization',
      'Because JSON cannot be cached',
      'Because GET is unsafe',
      'Because HTTP/2 forbids caching',
    ],
    correctIndex: 0,
    explanation:
      'User-specific content must not be served across users by intermediaries.',
  },
  {
    id: 'net-grpc-web',
    track: 'networking',
    difficulty: 'mid',
    topics: ['grpc', 'apis'],
    scenario:
      'Browser clients talking to gRPC backends typically need…',
    choices: [
      'gRPC-Web (or a gateway) because browsers don’t speak full gRPC/HTTP2 trailing semantics natively like native clients',
      'Raw HTTP/2 trailers from `fetch` with zero tooling',
      'FTP',
      'Only SOAP 1.1',
    ],
    correctIndex: 0,
    explanation:
      'gRPC-Web/gateways bridge browser constraints to gRPC services.',
  },
  {
    id: 'net-health-ready',
    track: 'networking',
    difficulty: 'mid',
    topics: ['ops', 'status-codes'],
    scenario:
      'Frontend calls a gateway that returns 503 during deploy. Sensible UX?',
    choices: [
      'Show retry/backoff messaging; don’t treat as a permanent client bug',
      'Clear the user’s auth forever',
      'Assume the resource 404s permanently',
      'Disable HTTPS',
    ],
    correctIndex: 0,
    explanation:
      '503 is transient unavailability — UX should allow recovery.',
  },
  {
    id: 'net-redirect-opaqueredirect',
    track: 'networking',
    difficulty: 'mid',
    topics: ['fetch', 'redirects'],
    scenario:
      '`fetch` with `redirect: "manual"` can yield an opaque redirect response. Implication?',
    choices: [
      'You cannot read the redirected body/headers as a normal response — used when you must observe redirect handling carefully',
      'It disables the network',
      'It converts POST to a WebSocket',
      'It means CORS succeeded with credentials automatically',
    ],
    correctIndex: 0,
    explanation:
      'Opaque redirects protect URL leakage; default fetch follows redirects transparently.',
  },
  {
    id: 'net-range-requests',
    track: 'networking',
    difficulty: 'senior',
    topics: ['headers', 'media'],
    scenario:
      'Video players often send `Range` headers to…',
    choices: [
      'Request partial content (206) for seeking/streaming',
      'Authenticate with cookies only',
      'Negotiate TLS versions',
      'Disable caching of HTML',
    ],
    correctIndex: 0,
    explanation:
      'Byte-range requests enable efficient media seeking.',
  },
  {
    id: 'net-connection-coalesce',
    track: 'networking',
    difficulty: 'mid',
    topics: ['performance', 'http2'],
    scenario:
      'Why did HTTP/1.1 encourage domain sharding, and why is it less helpful on HTTP/2/3?',
    choices: [
      'H1 limited per-host connections; H2/H3 multiplex on fewer connections so sharding can hurt',
      'Sharding is required by TLS',
      'H2 forbids multiple requests',
      'Browsers only allow one DNS name forever',
    ],
    correctIndex: 0,
    explanation:
      'Modern protocols change connection strategies — old H1 tricks can be counterproductive.',
  },
  {
    id: 'net-api-gateway',
    track: 'networking',
    difficulty: 'junior',
    topics: ['gateway', 'security'],
    scenario:
      'API gateways in front of SPAs commonly provide…',
    choices: [
      'Auth termination, rate limits, routing, and cross-cutting policies before microservices',
      'CSS minification only',
      'Replacement for HTML',
      'Desktop GPU drivers',
    ],
    correctIndex: 0,
    explanation:
      'Gateways centralize edge concerns so browsers don’t talk to every internal service.',
  },
  {
    id: 'net-contract-testing',
    track: 'networking',
    difficulty: 'senior',
    topics: ['contracts', 'testing'],
    scenario:
      'Frontend and backend evolve separately. Practice that catches breaking API changes early?',
    choices: [
      'Contract/schema tests (OpenAPI/GraphQL) or consumer-driven contracts in CI',
      'Only manual clicking on Fridays',
      'Deleting staging',
      'Shipping without types or docs',
    ],
    correctIndex: 0,
    explanation:
      'Contracts make HTTP/API compatibility verifiable across teams.',
  },
  {
    id: 'net-debounce-throttle',
    track: 'networking',
    difficulty: 'junior',
    topics: ['client-patterns'],
    scenario:
      'Typeahead search hammering the API on every keypress. Client-side mitigation?',
    choices: [
      'Debounce/throttle requests and cancel stale in-flight calls',
      'Remove HTTPS',
      'Use only images instead of JSON',
      'Open a new TCP connection per character without reuse',
    ],
    correctIndex: 0,
    explanation:
      'Client pacing + cancellation protects APIs and UX.',
  },
  {
    id: 'net-offline-queue',
    track: 'networking',
    difficulty: 'mid',
    topics: ['offline', 'reliability'],
    scenario:
      'PWA must record “like” actions offline then sync. Pattern?',
    choices: [
      'Queue mutations locally and replay with idempotency when online',
      'Block the UI forever offline',
      'Write likes into `document.title` only',
      'Assume fetch succeeds without checking',
    ],
    correctIndex: 0,
    explanation:
      'Offline-first mutation queues need durable storage + safe replay.',
  },
];
