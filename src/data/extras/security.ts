import type { Question } from '../../lib/types';

/** Frontend-focused web security interview scenarios. */
export const securityQuestions: Question[] = [
  {
    id: 'sec-xss-def',
    track: 'security',
    difficulty: 'junior',
    topics: ['xss'],
    scenario:
      'What is Cross-Site Scripting (XSS) from a frontend perspective?',
    choices: [
      'Attacker-controlled script runs in a victim’s browser in your origin’s privilege',
      'Stealing TLS private keys from the CDN via CSS only',
      'A CORS preflight failure',
      'Slow LCP caused by large images',
    ],
    correctIndex: 0,
    explanation:
      'XSS executes attacker JS in your site’s origin, enabling theft and actions as the user.',
  },
  {
    id: 'sec-xss-stored',
    track: 'security',
    difficulty: 'mid',
    topics: ['xss'],
    scenario:
      'A comment field saves raw HTML that later renders for all viewers. Classic type?',
    choices: [
      'Stored (persistent) XSS',
      'Only CSRF',
      'Only clickjacking',
      'TLS downgrade',
    ],
    correctIndex: 0,
    explanation:
      'Stored XSS persists in the backend/DB and hits every reader.',
  },
  {
    id: 'sec-xss-reflected',
    track: 'security',
    difficulty: 'mid',
    topics: ['xss'],
    scenario:
      'Search results echo `?q=` into the page unsafely. Typical XSS class?',
    choices: [
      'Reflected XSS — payload rides in the request and reflects in the response',
      'Prototype pollution only',
      'SQL injection in IndexedDB',
      'WebSocket hijack exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Reflected XSS needs a crafted link/request that bounces the payload into HTML/JS.',
  },
  {
    id: 'sec-dom-xss',
    track: 'security',
    difficulty: 'senior',
    topics: ['xss', 'dom'],
    scenario:
      '`innerHTML = location.hash.slice(1)` without sanitization is mainly…',
    choices: [
      'DOM-based XSS — sink is client-side DOM APIs reading an untrusted source',
      'Safe because hashes never execute',
      'Only a CSP issue, never XSS',
      'Impossible in modern browsers',
    ],
    correctIndex: 0,
    explanation:
      'DOM XSS flows from sources (location, storage) into dangerous sinks (innerHTML, eval, etc.).',
  },
  {
    id: 'sec-escape-html',
    track: 'security',
    difficulty: 'junior',
    topics: ['xss', 'encoding'],
    scenario:
      'Best default when interpolating untrusted text into HTML?',
    choices: [
      'Use the framework’s text binding / proper HTML encoding — not raw HTML concatenation',
      '`eval` the string first',
      'Put it in `javascript:` URLs',
      'Disable HTTPS',
    ],
    correctIndex: 0,
    explanation:
      'Treat content as text unless you intentionally sanitize rich HTML.',
  },
  {
    id: 'sec-angular-bypass',
    track: 'security',
    difficulty: 'mid',
    topics: ['xss', 'angular'],
    scenario:
      'In Angular, when is `bypassSecurityTrustHtml` dangerous?',
    choices: [
      'When used on unsanitized user/attacker-controlled HTML',
      'When used only on compile-time constant docs you fully control',
      'Always required for every string',
      'It only affects CSS color',
    ],
    correctIndex: 0,
    explanation:
      'Bypassing the sanitizer is an escape hatch — unsafe on untrusted input.',
  },
  {
    id: 'sec-react-dangerously',
    track: 'security',
    difficulty: 'mid',
    topics: ['xss', 'react'],
    scenario:
      '`dangerouslySetInnerHTML` is safe only if…',
    choices: [
      'The HTML is trusted or sanitized with a vetted sanitizer',
      'The prop name includes “dangerously”',
      'You use class components',
      'React 18+ ignores XSS',
    ],
    correctIndex: 0,
    explanation:
      'React escapes text children; raw HTML APIs need explicit trust/sanitization.',
  },
  {
    id: 'sec-sanitize',
    track: 'security',
    difficulty: 'junior',
    topics: ['xss', 'sanitization'],
    scenario:
      'You must allow limited rich text. Safer approach?',
    choices: [
      'Sanitize with a maintained allowlist sanitizer (or server-side) before rendering HTML',
      'Regex-replace `<script>` only and trust the rest',
      'Strip the word “alert”',
      'Base64-decode then innerHTML',
    ],
    correctIndex: 0,
    explanation:
      'Allowlist sanitization beats naive blacklist filters.',
  },
  {
    id: 'sec-csrf-def',
    track: 'security',
    difficulty: 'junior',
    topics: ['csrf'],
    scenario:
      'Cross-Site Request Forgery (CSRF) exploits…',
    choices: [
      'The browser sending ambient credentials (cookies) on cross-site requests to your site',
      'Missing TLS certificates only',
      'Slow Web Vitals',
      'Open ports on localhost DevTools',
    ],
    correctIndex: 0,
    explanation:
      'CSRF tricks a logged-in browser into issuing authenticated requests the user didn’t intend.',
  },
  {
    id: 'sec-csrf-token',
    track: 'security',
    difficulty: 'senior',
    topics: ['csrf'],
    scenario:
      'Common CSRF defense for cookie sessions?',
    choices: [
      'Anti-CSRF tokens (synchronizer/double-submit) and/or SameSite cookies + careful CORS',
      'Store passwords in localStorage',
      'Disable all POST requests',
      'Use `eval` on forms',
    ],
    correctIndex: 0,
    explanation:
      'Tokens prove the request came from your app; SameSite reduces cross-site cookie sends.',
  },
  {
    id: 'sec-samesite',
    track: 'security',
    difficulty: 'junior',
    topics: ['cookies', 'csrf'],
    scenario:
      '`SameSite=Lax` cookies roughly…',
    choices: [
      'Are withheld on most cross-site subrequests; still sent on top-level GET navigations',
      'Are readable by any JavaScript on earth',
      'Replace the need for HTTPS',
      'Disable cookies on same-site forms',
    ],
    correctIndex: 0,
    explanation:
      'SameSite limits cross-site cookie behavior; Strict is tighter, None needs Secure.',
  },
  {
    id: 'sec-httponly',
    track: 'security',
    difficulty: 'junior',
    topics: ['cookies', 'xss'],
    scenario:
      'Why mark session cookies `HttpOnly`?',
    choices: [
      'JavaScript cannot read them — mitigates token theft via XSS',
      'They skip TLS',
      'They disable CSRF entirely alone',
      'Browsers stop sending them to your API',
    ],
    correctIndex: 0,
    explanation:
      'HttpOnly protects against script exfiltration; XSS can still cause other damage.',
  },
  {
    id: 'sec-secure-cookie',
    track: 'security',
    difficulty: 'mid',
    topics: ['cookies'],
    scenario:
      '`Secure` on a cookie means…',
    choices: [
      'Browser only sends it over HTTPS (with nuanced localhost exceptions)',
      'The cookie value is encrypted with a user password',
      'XSS is impossible',
      'It is shared with all origins',
    ],
    correctIndex: 0,
    explanation:
      'Secure ties cookies to encrypted transport.',
  },
  {
    id: 'sec-bearer-xss',
    track: 'security',
    difficulty: 'mid',
    topics: ['auth', 'xss'],
    scenario:
      'Access tokens in `localStorage` are risky mainly because…',
    choices: [
      'Any XSS can exfiltrate them via script',
      'localStorage cannot store strings',
      'Bearer tokens cannot be used with HTTPS',
      'Browsers delete them every second',
    ],
    correctIndex: 0,
    explanation:
      'XSS + localStorage tokens = account takeover; httpOnly cookies trade different risks.',
  },
  {
    id: 'sec-csp-def',
    track: 'security',
    difficulty: 'mid',
    topics: ['csp'],
    scenario:
      'Content Security Policy (CSP) primarily helps by…',
    choices: [
      'Restricting which scripts/styles/connections the page may load/execute — reducing XSS impact',
      'Replacing authentication',
      'Compressing images',
      'Enforcing TypeScript',
    ],
    correctIndex: 0,
    explanation:
      'CSP is a defense-in-depth layer against script injection and unwanted loads.',
  },
  {
    id: 'sec-csp-nonce',
    track: 'security',
    difficulty: 'senior',
    topics: ['csp'],
    scenario:
      'Modern CSP often prefers nonces/hashes over…',
    choices: [
      '`unsafe-inline` for scripts',
      'HTTPS',
      '`default-src`',
      'Reporting endpoints',
    ],
    correctIndex: 0,
    explanation:
      'Nonces/hashes allow specific inline scripts without opening all inline JS.',
  },
  {
    id: 'sec-csp-eval',
    track: 'security',
    difficulty: 'mid',
    topics: ['csp', 'xss'],
    scenario:
      'Why is `unsafe-eval` in CSP discouraged?',
    choices: [
      'It allows `eval`/dynamic code patterns that amplify XSS',
      'It blocks CSS',
      'It disables cookies',
      'It forces HTTP/1.0',
    ],
    correctIndex: 0,
    explanation:
      'Eval-like APIs make injected strings executable more easily.',
  },
  {
    id: 'sec-clickjacking',
    track: 'security',
    difficulty: 'mid',
    topics: ['clickjacking'],
    scenario:
      'Clickjacking typically…',
    choices: [
      'UI-redresses your site in a transparent iframe so users click hidden actions',
      'Steals CPU via CSS animations only',
      'Is fixed solely by gzip',
      'Only affects WebSockets',
    ],
    correctIndex: 0,
    explanation:
      'Frame busting / CSP `frame-ancestors` / `X-Frame-Options` mitigate clickjacking.',
  },
  {
    id: 'sec-frame-ancestors',
    track: 'security',
    difficulty: 'senior',
    topics: ['clickjacking', 'csp'],
    scenario:
      'To prevent others embedding your app in an iframe, prefer…',
    choices: [
      'CSP `frame-ancestors` (and/or `X-Frame-Options`) denying foreign parents',
      '`Access-Control-Allow-Origin: *`',
      'Removing all buttons',
      '`autocomplete="off"` only',
    ],
    correctIndex: 0,
    explanation:
      '`frame-ancestors` is the modern framing control.',
  },
  {
    id: 'sec-open-redirect',
    track: 'security',
    difficulty: 'mid',
    topics: ['open-redirect'],
    scenario:
      '`/login?next=` redirects to an attacker site after auth. Issue?',
    choices: [
      'Open redirect — phishing aid; allowlist internal paths/origins',
      'Beneficial SEO feature always',
      'Required for OAuth forever unchecked',
      'Only a CSS bug',
    ],
    correctIndex: 0,
    explanation:
      'Unvalidated redirects abuse trust in your domain.',
  },
  {
    id: 'sec-postmessage',
    track: 'security',
    difficulty: 'mid',
    topics: ['postmessage', 'xss'],
    scenario:
      'Safe `postMessage` usage requires…',
    choices: [
      'Check `event.origin` (and data shape); never trust messages from arbitrary origins',
      'Accept all origins with `*` target always',
      'JSON.parse without validation then `eval`',
      'Ignore origin because iframes are safe',
    ],
    correctIndex: 0,
    explanation:
      'Cross-window messaging is a common XSS/data-leak footgun without origin checks.',
  },
  {
    id: 'sec-cors-star',
    track: 'security',
    difficulty: 'mid',
    topics: ['cors', 'auth'],
    scenario:
      'Why is `Access-Control-Allow-Origin: *` with credentialed requests invalid/dangerous as a pattern?',
    choices: [
      'Credentialed CORS requires explicit origins; `*` would be overly permissive if allowed',
      'Browsers require `*` for cookies',
      'CORS replaces CSRF tokens always',
      '`*` encrypts bodies',
    ],
    correctIndex: 0,
    explanation:
      'Browsers forbid `*` with credentials; APIs must reflect explicit trusted origins.',
  },
  {
    id: 'sec-secrets-bundle',
    track: 'security',
    difficulty: 'mid',
    topics: ['secrets'],
    scenario:
      'API secret keys in frontend env vars bundled into the SPA are…',
    choices: [
      'Public to anyone who downloads the JS — never ship real server secrets to the client',
      'Encrypted automatically by Vite',
      'Safe if minified',
      'Invisible in DevTools Network/Sources',
    ],
    correctIndex: 0,
    explanation:
      'Anything in the client bundle is world-readable; use public keys / backend proxies.',
  },
  {
    id: 'sec-dependency',
    track: 'security',
    difficulty: 'mid',
    topics: ['supply-chain'],
    scenario:
      'Frontend supply-chain risk example?',
    choices: [
      'Compromised npm package executes install scripts or ships malicious runtime code',
      'Using CSS grid',
      'HTTP/2 multiplexing',
      'Alt text on images',
    ],
    correctIndex: 0,
    explanation:
      'Lockfiles, audits, pinning, and least privilege help — dependencies are attack surface.',
  },
  {
    id: 'sec-sri',
    track: 'security',
    difficulty: 'junior',
    topics: ['sri', 'cdn'],
    scenario:
      'Subresource Integrity (SRI) on a CDN script tag…',
    choices: [
      'Ensures the fetched file matches a cryptographic hash you expect',
      'Encrypts cookies',
      'Disables XSS entirely',
      'Replaces HTTPS',
    ],
    correctIndex: 0,
    explanation:
      'SRI detects unexpected CDN/object changes for static scripts/styles.',
  },
  {
    id: 'sec-mixed-content',
    track: 'security',
    difficulty: 'junior',
    topics: ['https', 'mixed-content'],
    scenario:
      'HTTPS page loading active `http://` scripts is typically…',
    choices: [
      'Blocked as mixed active content',
      'Silently allowed forever',
      'Required for CSP',
      'Only a Lighthouse aesthetic warning with no security impact',
    ],
    correctIndex: 0,
    explanation:
      'Active mixed content is blocked; keep all critical subresources on HTTPS.',
  },
  {
    id: 'sec-prototype-pollution',
    track: 'security',
    difficulty: 'junior',
    topics: ['prototype-pollution'],
    scenario:
      'Unsafe recursive merge of JSON into objects can lead to…',
    choices: [
      'Prototype pollution — attacker sets `__proto__` / constructor props affecting later logic',
      'Faster GC only',
      'Automatic CSP',
      'CORS bypass by design',
    ],
    correctIndex: 0,
    explanation:
      'Polluted prototypes can flip security checks and break assumptions in libraries.',
  },
  {
    id: 'sec-jquery-html',
    track: 'security',
    difficulty: 'mid',
    topics: ['xss'],
    scenario:
      'Passing untrusted strings to APIs that interpret HTML/selectors unsafely is risky because…',
    choices: [
      'They become XSS sinks similar to `innerHTML`',
      'They upgrade TLS',
      'They are always text-only',
      'Browsers sanitize all library calls',
    ],
    correctIndex: 0,
    explanation:
      'Know your framework sinks — “helper” HTML APIs are still sinks.',
  },
  {
    id: 'sec-javascript-uri',
    track: 'security',
    difficulty: 'senior',
    topics: ['xss', 'urls'],
    scenario:
      'Allowing user-controlled `href` without scheme allowlisting risks…',
    choices: [
      '`javascript:` / dangerous URL schemes executing script on click',
      'Only slower navigation',
      'Mandatory HSTS',
      'HTTP/3 negotiation failure',
    ],
    correctIndex: 0,
    explanation:
      'Sanitize URLs; allowlist `https:`/`mailto:` etc. as policy requires.',
  },
  {
    id: 'sec-target-blank',
    track: 'security',
    difficulty: 'junior',
    topics: ['tabnabbing'],
    scenario:
      '`target="_blank"` without `rel="noopener"` (older browsers) risk?',
    choices: [
      'Tabnabbing — new page may touch `window.opener`',
      'CSS grid collapse',
      'Cookie Secure flag clears',
      'Service Worker uninstall',
    ],
    correctIndex: 0,
    explanation:
      'Use `rel="noopener noreferrer"` (modern defaults improved, still good hygiene).',
  },
  {
    id: 'sec-oauth-implicit',
    track: 'security',
    difficulty: 'junior',
    topics: ['oauth', 'auth'],
    scenario:
      'Why did SPA guidance move away from the OAuth implicit flow?',
    choices: [
      'Tokens in URLs/history are leak-prone; auth code + PKCE is preferred for public clients',
      'Implicit flow forbids HTTPS',
      'PKCE only works on servers',
      'Implicit flow encrypts tokens better than anything',
    ],
    correctIndex: 0,
    explanation:
      'Authorization Code with PKCE is the modern public-client recommendation.',
  },
  {
    id: 'sec-pkce',
    track: 'security',
    difficulty: 'mid',
    topics: ['oauth', 'pkce'],
    scenario:
      'PKCE helps public clients by…',
    choices: [
      'Binding the token exchange to a secret code verifier created by the client',
      'Hiding the authorize URL from the user',
      'Replacing TLS',
      'Storing refresh tokens in CSS',
    ],
    correctIndex: 0,
    explanation:
      'PKCE mitigates authorization code interception for SPAs/native apps.',
  },
  {
    id: 'sec-xss-csrf-combo',
    track: 'security',
    difficulty: 'senior',
    topics: ['xss', 'csrf'],
    scenario:
      'If attacker has XSS on your origin, CSRF tokens often…',
    choices: [
      'Can be read/used by the script — XSS usually beats CSRF defenses',
      'Fully stop XSS',
      'Encrypt the DOM',
      'Block all network calls',
    ],
    correctIndex: 0,
    explanation:
      'Fix XSS first; CSRF tokens assume attacker isn’t already in your origin.',
  },
  {
    id: 'sec-innertext-vs-html',
    track: 'security',
    difficulty: 'senior',
    topics: ['xss', 'dom'],
    scenario:
      'Assigning untrusted data with `textContent` / text bindings is safer than `innerHTML` because…',
    choices: [
      'Browsers treat it as text nodes, not parsed HTML markup',
      '`textContent` executes scripts faster',
      '`innerHTML` escapes automatically always',
      'Both are identical sinks',
    ],
    correctIndex: 0,
    explanation:
      'Text sinks avoid HTML parsing — prefer them for untrusted strings.',
  },
  {
    id: 'sec-json-as-html',
    track: 'security',
    difficulty: 'mid',
    topics: ['xss', 'mime'],
    scenario:
      'Serving user JSON as `text/html` can enable…',
    choices: [
      'Content sniffing / reflected XSS style issues — use correct `Content-Type` and nosniff',
      'Faster JSON.parse',
      'Automatic CSP nonces',
      'HttpOnly cookies',
    ],
    correctIndex: 0,
    explanation:
      '`X-Content-Type-Options: nosniff` + accurate types reduce confusion attacks.',
  },
  {
    id: 'sec-nosniff',
    track: 'security',
    difficulty: 'junior',
    topics: ['headers'],
    scenario:
      '`X-Content-Type-Options: nosniff` tells browsers to…',
    choices: [
      'Respect declared Content-Type instead of MIME-sniffing into executable contexts',
      'Disable images',
      'Force download of all JSON',
      'Ignore CSP',
    ],
    correctIndex: 0,
    explanation:
      'Nosniff reduces dangerous type confusion.',
  },
  {
    id: 'sec-hsts',
    track: 'security',
    difficulty: 'senior',
    topics: ['https', 'hsts'],
    scenario:
      'HSTS helps by…',
    choices: [
      'Instructing browsers to use HTTPS for your host for a period — mitigating SSL stripping',
      'Hashing passwords in localStorage',
      'Blocking all third-party scripts automatically',
      'Replacing CORS',
    ],
    correctIndex: 0,
    explanation:
      'HSTS is transport security policy remembered by the browser.',
  },
  {
    id: 'sec-third-party-scripts',
    track: 'security',
    difficulty: 'mid',
    topics: ['supply-chain', 'xss'],
    scenario:
      'Third-party analytics/chat widgets on your origin…',
    choices: [
      'Run with your origin privileges — treat them as full trust / XSS surface',
      'Are sandboxed from cookies automatically always',
      'Cannot read DOM',
      'Bypass CSP by definition',
    ],
    correctIndex: 0,
    explanation:
      'Third-party JS is code execution in your security domain unless carefully isolated.',
  },
  {
    id: 'sec-iframe-sandbox',
    track: 'security',
    difficulty: 'junior',
    topics: ['iframe', 'isolation'],
    scenario:
      '`iframe sandbox` helps when embedding untrusted HTML by…',
    choices: [
      'Restricting capabilities (scripts, forms, top-navigation) unless flags re-enable them',
      'Making XSS desirable',
      'Sharing localStorage with parent always',
      'Disabling HTTPS inside the frame',
    ],
    correctIndex: 0,
    explanation:
      'Sandbox is a containment tool for untrusted embeds.',
  },
  {
    id: 'sec-permission-policy',
    track: 'security',
    difficulty: 'mid',
    topics: ['permissions'],
    scenario:
      'Permissions-Policy (Feature-Policy) is used to…',
    choices: [
      'Disable/limit powerful APIs (camera, geolocation, etc.) for your page/iframes',
      'Minify JavaScript',
      'Issue JWT access tokens',
      'Replace SameSite',
    ],
    correctIndex: 0,
    explanation:
      'Least-privilege browser capabilities reduce abuse if XSS or embeds occur.',
  },
  {
    id: 'sec-websocket-origin',
    track: 'security',
    difficulty: 'mid',
    topics: ['websockets', 'auth'],
    scenario:
      'WebSocket security footgun?',
    choices: [
      'Trusting socket messages without authz checks; CORS does not apply the same way as XHR',
      'WebSockets cannot use TLS (`wss:`)',
      'Browsers ban cookies on WS forever',
      'WS always sandboxed from origin',
    ],
    correctIndex: 0,
    explanation:
      'Authenticate/authorize WS sessions; validate message schemas.',
  },
  {
    id: 'sec-jwt-storage',
    track: 'security',
    difficulty: 'mid',
    topics: ['jwt', 'auth'],
    scenario:
      'Storing long-lived refresh tokens in XSS-readable storage is dangerous because…',
    choices: [
      'Attackers can persistently impersonate the user after a single XSS',
      'JWTs cannot expire',
      'Refresh tokens improve CSP',
      'Browsers encrypt localStorage with HSTS',
    ],
    correctIndex: 0,
    explanation:
      'Prefer short-lived access tokens and careful refresh handling (often httpOnly).',
  },
  {
    id: 'sec-log-sensitive',
    track: 'security',
    difficulty: 'mid',
    topics: ['privacy'],
    scenario:
      'Frontend logging/analytics should avoid…',
    choices: [
      'Tokens, passwords, PII, and full payment card data in events',
      'Page route names',
      'Performance marks',
      'Anonymous error codes',
    ],
    correctIndex: 0,
    explanation:
      'Telemetry is a leak channel — scrub secrets and sensitive fields.',
  },
  {
    id: 'sec-autocomplete-cc',
    track: 'security',
    difficulty: 'mid',
    topics: ['privacy', 'forms'],
    scenario:
      'For sensitive fields, useful HTML hygiene includes…',
    choices: [
      'Correct `autocomplete` values, HTTPS forms, and not echoing secrets into the DOM',
      'Putting CVV in query strings',
      'Logging keystrokes to console in prod',
      'Disabling TLS on checkout',
    ],
    correctIndex: 0,
    explanation:
      'Form UX attributes plus transport and DOM discipline reduce accidental exposure.',
  },
  {
    id: 'sec-path-traversal-link',
    track: 'security',
    difficulty: 'mid',
    topics: ['injection'],
    scenario:
      'Building `src`/`href` from user input like `../../../etc/passwd` without allowlisting can cause…',
    choices: [
      'Unintended resource loading / open redirect / XSS via unexpected schemes/paths',
      'Faster image decoding',
      'Automatic SRI',
      'HSTS preload listing',
    ],
    correctIndex: 0,
    explanation:
      'Validate and allowlist URLs/paths; don’t concatenate raw input into navigational attributes.',
  },
  {
    id: 'sec-dompurify',
    track: 'security',
    difficulty: 'junior',
    topics: ['sanitization'],
    scenario:
      'Client-side sanitizer libraries help, but you should still…',
    choices: [
      'Prefer not to need HTML; keep libraries updated; consider server-side sanitization too',
      'Trust them to fix CSRF',
      'Disable CSP when using them',
      'Store secrets inside sanitized HTML',
    ],
    correctIndex: 0,
    explanation:
      'Sanitizers are mitigations — defense in depth still matters.',
  },
  {
    id: 'sec-trusted-types',
    track: 'security',
    difficulty: 'mid',
    topics: ['trusted-types', 'xss'],
    scenario:
      'Trusted Types aim to…',
    choices: [
      'Make dangerous DOM sinks require typed, policy-created values — hardening against DOM XSS',
      'Replace passwords with passkeys only',
      'Compress JS bundles',
      'Enforce SameSite=Strict globally by itself',
    ],
    correctIndex: 0,
    explanation:
      'Trusted Types lock down sinks like `innerHTML` behind policies.',
  },
  {
    id: 'sec-subdomain-cookie',
    track: 'security',
    difficulty: 'mid',
    topics: ['cookies'],
    scenario:
      'Setting `Domain=.example.com` on cookies means…',
    choices: [
      'Many subdomains can receive them — increases impact if a subdomain is XSS’d',
      'Only `www` can read them',
      'Cookies become HttpOnly automatically',
      'Cross-site enemies get them without CORS',
    ],
    correctIndex: 0,
    explanation:
      'Broad Domain scope expands the XSS blast radius across subdomains.',
  },
  {
    id: 'sec-csp-report',
    track: 'security',
    difficulty: 'junior',
    topics: ['csp'],
    scenario:
      'CSP report-only mode is useful to…',
    choices: [
      'Observe violations without blocking while tightening a policy',
      'Execute inline scripts freely forever',
      'Disable HTTPS upgrades',
      'Grant camera access',
    ],
    correctIndex: 0,
    explanation:
      'Report-Only lets you roll out CSP safely before enforcing.',
  },
  {
    id: 'sec-html-injection-attr',
    track: 'security',
    difficulty: 'mid',
    topics: ['xss'],
    scenario:
      'Untrusted input inside an HTML attribute quoted poorly can…',
    choices: [
      'Break out of the attribute and inject new attributes/handlers',
      'Only change kerning',
      'Force SameSite cookies',
      'Enable HSTS',
    ],
    correctIndex: 0,
    explanation:
      'Context-aware encoding matters: HTML body ≠ attribute ≠ JS ≠ URL contexts.',
  },
  {
    id: 'sec-react-href',
    track: 'security',
    difficulty: 'mid',
    topics: ['xss', 'react'],
    scenario:
      'Even with React text escaping, `href={userInput}` can still be dangerous due to…',
    choices: [
      'Dangerous URL schemes (`javascript:`) — validate/sanitize URLs separately',
      'React disabling all anchors',
      'JSX forbidding href',
      'Browsers ignoring href',
    ],
    correctIndex: 0,
    explanation:
      'Different sinks need different defenses; URL attributes are a classic gap.',
  },
  {
    id: 'sec-service-worker',
    track: 'security',
    difficulty: 'senior',
    topics: ['service-worker'],
    scenario:
      'A malicious or buggy Service Worker is high impact because…',
    choices: [
      'It can intercept same-origin requests and persist until unregistered',
      'It only caches images offline with no security relevance',
      'It cannot run on HTTPS sites',
      'It sandboxes away from your origin entirely',
    ],
    correctIndex: 0,
    explanation:
      'Treat SW updates/scope carefully; XSS that installs a SW is severe.',
  },
  {
    id: 'sec-least-privilege-fe',
    track: 'security',
    difficulty: 'mid',
    topics: ['architecture'],
    scenario:
      'Frontend security architecture principle?',
    choices: [
      'Least privilege: minimal tokens/scopes, short lifetimes, tight CSP, no secrets in bundles',
      'One long-lived god token in localStorage for all microservices',
      'Disable all browser security headers for DX',
      'Trust all postMessage senders',
    ],
    correctIndex: 0,
    explanation:
      'Defense in depth + least privilege is the interview framing that holds up.',
  },
  {
    id: 'sec-security-headers-set',
    track: 'security',
    difficulty: 'mid',
    topics: ['headers'],
    scenario:
      'A solid baseline set of browser security headers often includes…',
    choices: [
      'CSP, HSTS, X-Content-Type-Options, frame-ancestors/XFO, Referrer-Policy, Permissions-Policy',
      'Only `Server: secret`',
      'Only `X-Powered-By: Express`',
      'Only `Accept-Language`',
    ],
    correctIndex: 0,
    explanation:
      'Layered headers address XSS impact, transport, framing, referrers, and powerful APIs.',
  },
  {
    id: 'sec-referrer-policy',
    track: 'security',
    difficulty: 'mid',
    topics: ['privacy', 'headers'],
    scenario:
      'Strict Referrer-Policy helps by…',
    choices: [
      'Limiting sensitive URL path/query leakage to third parties via the Referer header',
      'Blocking all CSS',
      'Encrypting localStorage',
      'Replacing CSRF tokens',
    ],
    correctIndex: 0,
    explanation:
      'Referrers can leak tokens in query strings — policy reduces that.',
  },
  {
    id: 'sec-summary',
    track: 'security',
    difficulty: 'mid',
    topics: ['principles'],
    scenario:
      'If you only remember three frontend security priorities for interviews…',
    choices: [
      'Prevent XSS, protect auth (cookies/tokens/CSRF), and ship defense-in-depth headers/CSP',
      'Minify CSS, add shadows, ban TypeScript',
      'Prefer `innerHTML` for everything',
      'Put secrets in the repo for convenience',
    ],
    correctIndex: 0,
    explanation:
      'XSS, auth session safety, and layered browser controls cover most frontend security loops.',
  },
];
