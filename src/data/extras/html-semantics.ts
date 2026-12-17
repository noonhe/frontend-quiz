import type { Question } from '../../lib/types';

/** HTML semantics & document structure interview scenarios. */
export const htmlSemanticsQuestions: Question[] = [
  {
    id: 'html-lang-attr',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['document', 'i18n', 'a11y'],
    scenario:
      'Screen readers and search engines need the page language. Correct place?',
    choices: [
      '`<html lang="en">` (or the appropriate BCP 47 tag) on the root element',
      'Only a `<meta name="language">` is recognized',
      'Language belongs exclusively in CSS `content`',
      'Omit `lang` — browsers always guess correctly',
    ],
    correctIndex: 0,
    explanation:
      '`lang` on `<html>` declares the primary language for AT, fonts, and hyphenation.',
  },
  {
    id: 'html-doctype',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['document', 'quirks'],
    scenario:
      'Missing or wrong doctype can dump the browser into quirks mode. Modern HTML doctype?',
    choices: [
      '`<!DOCTYPE html>`',
      '`<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN">` only',
      'No doctype is preferred in HTML5',
      '`<?xml version="1.0"?>` replaces doctype on the web',
    ],
    correctIndex: 0,
    explanation:
      'The HTML5 doctype is the short `<!DOCTYPE html>` that triggers standards mode.',
  },
  {
    id: 'html-title-meta',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['head', 'seo'],
    scenario:
      'What must live in `<head>` for a meaningful browser tab and SEO baseline?',
    choices: [
      'A unique `<title>` (plus useful meta like description/viewport as needed)',
      'Only `<script>` tags — title is optional forever',
      '`<title>` belongs in `<body>`',
      'Tab text comes only from the first `<h1>`',
    ],
    correctIndex: 0,
    explanation:
      '`<title>` is required for usable tabs, bookmarks, and search snippets.',
  },
  {
    id: 'html-one-main',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['landmarks', 'structure'],
    scenario:
      'Landmark structure for the primary page content. Best practice?',
    choices: [
      'A single `<main>` wrapping the unique core content (not repeated in every article card)',
      'Many `<main>` elements — one per card',
      'Never use `<main>`; only `<div id="main">`',
      '`<main>` must wrap the entire `<body>` including nav/footer',
    ],
    correctIndex: 0,
    explanation:
      'One `<main>` per page marks the dominant content skip-target for AT.',
  },
  {
    id: 'html-header-footer',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['landmarks', 'structure'],
    scenario:
      'Site chrome at the top (logo + primary nav) and bottom (legal links). Elements?',
    choices: [
      '`<header>` and `<footer>` (often with a `<nav>` inside the header)',
      'Only anonymous `<div class="header">` has meaning to AT',
      '`<header>` is illegal outside `<article>`',
      'Footers must be `<aside>`',
    ],
    correctIndex: 0,
    explanation:
      '`<header>` / `<footer>` are sectioning landmarks for intro/closing content.',
  },
  {
    id: 'html-nav-vs-div',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['landmarks', 'navigation'],
    scenario:
      'Primary site navigation links. Prefer?',
    choices: [
      '`<nav aria-label="Primary">` (or similar) around the navigation list',
      'A plain `<div>` — landmarks never help',
      '`<nav>` around every single link on the page',
      'Navigation must be a `<table>`',
    ],
    correctIndex: 0,
    explanation:
      '`<nav>` exposes a navigation landmark; label when multiple navs exist.',
  },
  {
    id: 'html-article-vs-section',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['sectioning', 'structure'],
    scenario:
      'When do you choose `<article>` vs `<section>`?',
    choices: [
      '`<article>` for self-contained, independently distributable content; `<section>` for thematic grouping within a document',
      'They are identical aliases',
      '`<section>` is only for sidebars',
      '`<article>` cannot contain headings',
    ],
    correctIndex: 0,
    explanation:
      'Articles stand alone (posts, cards); sections group related content under a theme.',
  },
  {
    id: 'html-aside',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['landmarks', 'structure'],
    scenario:
      'A complementary related-links column beside the article. Element?',
    choices: [
      '`<aside>` for complementary content (sidebars, pull quotes, related)',
      '`<aside>` means “visually hidden”',
      'Only `<main>` can hold related links',
      'Use `<blink>` for sidebars',
    ],
    correctIndex: 0,
    explanation:
      '`<aside>` marks complementary content not required to understand the main flow.',
  },
  {
    id: 'html-heading-order',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['headings', 'a11y'],
    scenario:
      'Heading outline for a page — interview-safe rule of thumb?',
    choices: [
      'One logical `<h1>` for the page topic; don’t skip levels arbitrarily (`h2`→`h4` without reason)',
      'Use only `<h1>` styled differently for every block',
      'Headings are purely visual — order never matters',
      'Start every card with `<h6>` for “SEO juice”',
    ],
    correctIndex: 0,
    explanation:
      'Headings form a document outline for AT and cognition; keep hierarchy meaningful.',
  },
  {
    id: 'html-lists',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['lists', 'structure'],
    scenario:
      'A set of related navigation or bullet items. Markup?',
    choices: [
      '`<ul>` / `<ol>` with `<li>` children (or `<menu>` where appropriate)',
      'Stacked `<div>`s only — lists have no semantics',
      'Put each item in its own `<p>` always',
      'Use `<br>` between plain text lines as a list',
    ],
    correctIndex: 0,
    explanation:
      'Lists expose item count and list semantics to assistive tech.',
  },
  {
    id: 'html-dl',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['lists', 'structure'],
    scenario:
      'Name/value pairs (term → definition), like a specs sheet. Element group?',
    choices: [
      '`<dl>` with `<dt>` / `<dd>` pairs',
      'Only a layout `<table>` is allowed for key/value',
      '`<ul>` with bold text is the semantic equivalent',
      'Definition lists were removed from HTML',
    ],
    correctIndex: 0,
    explanation:
      'Description lists model terms and their descriptions.',
  },
  {
    id: 'html-button-vs-link',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['interactive', 'a11y'],
    scenario:
      'Clickable control that submits a form or toggles UI in-place vs navigates to a URL. Rule?',
    choices: [
      '`<button>` for actions; `<a href>` for navigation to a resource',
      'Always use `<a href="#">` for every click handler',
      '`<div onclick>` is preferred for both',
      'Links and buttons are interchangeable for SEO',
    ],
    correctIndex: 0,
    explanation:
      'Links go places; buttons do things — wrong choice breaks expectations and AT.',
  },
  {
    id: 'html-button-type',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['forms', 'interactive'],
    scenario:
      'A `<button>` inside a `<form>` without `type` — default behavior?',
    choices: [
      'It defaults to `type="submit"` and will submit the form',
      'It defaults to `type="button"` and never submits',
      'Buttons outside React cannot submit',
      'Default type is `reset`',
    ],
    correctIndex: 0,
    explanation:
      'In HTML, button’s missing type means submit — set `type="button"` for non-submit actions.',
  },
  {
    id: 'html-label-for',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['forms', 'a11y'],
    scenario:
      'Associate a visible label with an `<input>` for click-to-focus and AT names. Pattern?',
    choices: [
      '`<label for="id">` matching the control’s `id`, or wrap the control in `<label>`',
      'Placeholder text alone is a sufficient name',
      'Only `aria-label` on a wrapping `<div>`',
      'Labels are decorative and optional for inputs',
    ],
    correctIndex: 0,
    explanation:
      'Programmatic label association gives accessible names and larger hit targets.',
  },
  {
    id: 'html-fieldset-legend',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['forms', 'a11y'],
    scenario:
      'A group of related radio buttons needs a group name announced to AT. Markup?',
    choices: [
      '`<fieldset>` + `<legend>` describing the group',
      'Only a bold `<p>` above — fieldset is obsolete',
      'Wrap radios in `<nav>`',
      'Use a table with no headers',
    ],
    correctIndex: 0,
    explanation:
      'Fieldset/legend (or ARIA group naming) exposes the group label to AT.',
  },
  {
    id: 'html-input-types',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['forms', 'mobile'],
    scenario:
      'Why prefer `type="email"` / `type="tel"` / `type="url"` over plain `text` when appropriate?',
    choices: [
      'Better mobile keyboards, built-in basic validation hints, and clearer semantics',
      'They disable all validation',
      'They only work in Internet Explorer 6',
      'They replace the need for labels',
    ],
    correctIndex: 0,
    explanation:
      'Specialized input types improve UX and convey intent; still validate on the server.',
  },
  {
    id: 'html-autocomplete',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['forms', 'a11y'],
    scenario:
      'Login/checkout fields should play well with password managers. Attribute?',
    choices: [
      'Meaningful `autocomplete` tokens (`username`, `current-password`, `name`, etc.)',
      'Always `autocomplete="off"` on every field for security theater',
      'Autocomplete is only a CSS property',
      'Password managers ignore HTML entirely',
    ],
    correctIndex: 0,
    explanation:
      'Standard autocomplete tokens help browsers and managers fill the right fields.',
  },
  {
    id: 'html-img-alt',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['images', 'a11y'],
    scenario:
      'Every `<img>` needs an `alt` strategy. Correct summary?',
    choices: [
      'Describe informative images; use `alt=""` for decorative images that add no info',
      'Omit `alt` so AT invents filenames as best practice',
      'Always `alt="image"`',
      'Put the same paragraph in `alt` and visible caption redundantly always',
    ],
    correctIndex: 0,
    explanation:
      '`alt` is the text alternative; empty alt silences decorative images.',
  },
  {
    id: 'html-figure',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['images', 'structure'],
    scenario:
      'Image with a visible caption that should be tied to it semantically?',
    choices: [
      '`<figure>` containing the media + `<figcaption>`',
      'Caption as a sibling `<div>` with no relationship',
      'Only CSS `::after` captions are semantic',
      '`<figure>` is deprecated',
    ],
    correctIndex: 0,
    explanation:
      'Figure/figcaption associate a caption with an illustration, diagram, or code sample.',
  },
  {
    id: 'html-picture-source',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['images', 'responsive'],
    scenario:
      'Art-directed or format-negotiated images (AVIF/WebP fallback). Element?',
    choices: [
      '`<picture>` with `<source>` candidates and an `<img>` fallback',
      'Only multiple stacked `<img>` tags with CSS hide',
      '`<picture>` replaces `<img>` without a fallback `img`',
      'Responsive images require Flash',
    ],
    correctIndex: 0,
    explanation:
      '`<picture>` selects among sources; the `<img>` remains required as fallback/display.',
  },
  {
    id: 'html-time',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['text-level', 'semantics'],
    scenario:
      'Mark up a machine-readable date/time in prose?',
    choices: [
      '`<time datetime="2026-12-17">December 17, 2026</time>`',
      'Only plain text — no element exists',
      '`<date>` is the standard element',
      'Put dates only in `<meta>` tags',
    ],
    correctIndex: 0,
    explanation:
      '`<time datetime>` exposes a normalized value while showing human text.',
  },
  {
    id: 'html-abbr',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['text-level', 'a11y'],
    scenario:
      'First use of an unfamiliar acronym on a docs page. Helpful markup?',
    choices: [
      '`<abbr title="Cascading Style Sheets">CSS</abbr>` (and expand in text when needed)',
      'Acronyms must never be marked up',
      'Only `<blink>` for abbreviations',
      '`title` on `<abbr>` replaces visible expansion always',
    ],
    correctIndex: 0,
    explanation:
      '`<abbr>` can provide an expansion; don’t rely on title alone for mobile/AT.',
  },
  {
    id: 'html-strong-em-vs-b-i',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['text-level', 'semantics'],
    scenario:
      '`<strong>` / `<em>` vs `<b>` / `<i>` — meaningful distinction?',
    choices: [
      '`<strong>`/`<em>` convey importance/emphasis; `<b>`/`<i>` are presentational offsets without that stress',
      'They are 100% identical in all user agents forever',
      '`<b>` means “submit button”',
      '`<em>` is deprecated',
    ],
    correctIndex: 0,
    explanation:
      'Prefer strong/em when meaning matters; b/i when you only need stylistic offset.',
  },
  {
    id: 'html-blockquote-cite',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['text-level', 'structure'],
    scenario:
      'A long quotation from another source in the article body?',
    choices: [
      '`<blockquote cite="url">` (optional `<footer>`/`<cite>` for attribution patterns)',
      'Italic `<div>` only',
      '`<q>` is required for multi-paragraph quotes',
      'Block quotes must be images',
    ],
    correctIndex: 0,
    explanation:
      '`<blockquote>` marks extended quotations; `cite` attribute can point to the source URL.',
  },
  {
    id: 'html-table-headers',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['tables', 'a11y'],
    scenario:
      'Data table accessibility essentials?',
    choices: [
      'Use `<table>` with `<th scope="col|row">` (and caption); don’t use tables for page layout',
      'Layout tables are preferred over CSS grid',
      'Header cells should be plain `<td>` bolded',
      'Tables cannot have captions',
    ],
    correctIndex: 0,
    explanation:
      'Real data tables need header cells and scopes so AT can announce relationships.',
  },
  {
    id: 'html-thead-tbody',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['tables'],
    scenario:
      'Why structure large tables with `<thead>`, `<tbody>`, `<tfoot>`?',
    choices: [
      'Separates header/body/footer rows for semantics, styling, and print/scroll behaviors',
      'Those elements are illegal in HTML5',
      'They only work in PDF export',
      'They replace the need for `<th>`',
    ],
    correctIndex: 0,
    explanation:
      'Row group elements organize table sections meaningfully.',
  },
  {
    id: 'html-iframe-title',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['embed', 'a11y'],
    scenario:
      'Embedded `<iframe>` (maps, payment, video). What should you always provide?',
    choices: [
      'A descriptive `title` (and sensible sandbox/permissions as needed)',
      'Iframes need no accessible name',
      'Empty `title=""` is best for all embeds',
      'Replace title with `alt` on iframe',
    ],
    correctIndex: 0,
    explanation:
      'Iframes are focusable embeds; `title` names them for AT users.',
  },
  {
    id: 'html-dialog',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['interactive', 'a11y'],
    scenario:
      'Native modal dialog element and JS API?',
    choices: [
      '`<dialog>` with `showModal()` / `close()` (and backdrop + focus handling)',
      'Only custom `div` modals are allowed in HTML',
      '`<dialog>` cannot be modal',
      '`alert()` is the accessible dialog standard for apps',
    ],
    correctIndex: 0,
    explanation:
      'The `<dialog>` element provides native modal semantics and APIs.',
  },
  {
    id: 'html-details-summary',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['interactive', 'disclosure'],
    scenario:
      'Native expand/collapse disclosure without JS framework widgets?',
    choices: [
      '`<details>` + `<summary>`',
      'Only ARIA `tree` widgets',
      '`<disclosure>` element',
      'CSS `:hover` alone is enough for keyboard users',
    ],
    correctIndex: 0,
    explanation:
      'Details/summary give a built-in disclosure widget with keyboard support.',
  },
  {
    id: 'html-address',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['structure', 'semantics'],
    scenario:
      'Correct use of `<address>`?',
    choices: [
      'Contact information for the nearest `<article>` or `<body>` author/owner — not every postal UI',
      'Any street address UI must use `<address>`',
      '`<address>` is for IP addresses only',
      '`<address>` was removed from HTML',
    ],
    correctIndex: 0,
    explanation:
      '`<address>` is for contact info for the document/section author, not generic location fields.',
  },
  {
    id: 'html-search-element',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['landmarks', 'forms'],
    scenario:
      'Site search landmark in modern HTML?',
    choices: [
      '`<search>` wrapping the search form (or `role="search"` where needed)',
      'Search must be an `<aside>` always',
      'There is no search-related landmark',
      'Put search in `<marquee>`',
    ],
    correctIndex: 0,
    explanation:
      'The `<search>` element defines a search landmark for the site/app.',
  },
  {
    id: 'html-viewport-meta',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['head', 'mobile'],
    scenario:
      'Mobile-friendly scaling baseline in `<head>`?',
    choices: [
      '`<meta name="viewport" content="width=device-width, initial-scale=1">`',
      'Viewport is configured only in CSS `@media`',
      'Disable viewport meta for accessibility',
      'Use `user-scalable=no` always as best practice',
    ],
    correctIndex: 0,
    explanation:
      'Viewport meta lets mobile browsers size the layout viewport correctly.',
  },
  {
    id: 'html-charset',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['head', 'document'],
    scenario:
      'Declare UTF-8 early to avoid mojibake. Preferred tag?',
    choices: [
      '`<meta charset="utf-8">` within the first 1024 bytes of the document',
      'Charset only in a footer comment',
      'UTF-8 is assumed and never declared',
      '`<meta charset>` belongs in `<body>`',
    ],
    correctIndex: 0,
    explanation:
      'Early charset declaration prevents misinterpreted bytes before the parser knows encoding.',
  },
  {
    id: 'html-canonical',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['head', 'seo'],
    scenario:
      'Duplicate URLs for the same content (tracking params, mirrors). SEO hint?',
    choices: [
      '`<link rel="canonical" href="https://example.com/page">` to the preferred URL',
      'Canonical links go in CSS',
      'Only `robots.txt` can dedupe URLs',
      'Duplicate content needs no signals',
    ],
    correctIndex: 0,
    explanation:
      'Canonical link relations point search engines at the preferred representation.',
  },
  {
    id: 'html-pre-code',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['text-level', 'structure'],
    scenario:
      'Display a code block with preserved whitespace?',
    choices: [
      '`<pre><code>...</code></pre>` (inline snippets can be `<code>` alone)',
      'Only `<p>` with `&nbsp;`',
      '`<code>` always preserves newlines by itself',
      'Use `<script>` to show sample code to users',
    ],
    correctIndex: 0,
    explanation:
      '`<pre>` preserves formatting; `<code>` marks computer code.',
  },
  {
    id: 'html-progressive-enhance',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['architecture', 'forms'],
    scenario:
      'Progressive enhancement mindset for a form UI?',
    choices: [
      'Meaningful HTML controls and server action first; enhance with JS without making markup a non-semantic shell',
      'Render an empty `<div id="root">` only and skip HTML semantics',
      'Disable forms without JavaScript always',
      'Semantics only matter after hydration',
    ],
    correctIndex: 0,
    explanation:
      'Start with working semantic HTML, then layer behavior — resilience and a11y improve.',
  },
  {
    id: 'html-div-soup',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['structure', 'a11y'],
    scenario:
      'Interview red flag: “div soup”. What does good HTML prefer instead?',
    choices: [
      'The most specific appropriate element (`nav`, `main`, `button`, `section`, …) before generic `<div>`/`<span>`',
      'Only `<div>` and `<span>` for everything — simpler for CSS',
      'Custom elements without roles for all UI',
      'Tables for all layout and content',
    ],
    correctIndex: 0,
    explanation:
      'Semantic elements communicate structure; divs are last-resort generic boxes.',
  },
  {
    id: 'html-span-vs-div',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['structure'],
    scenario:
      '`<div>` vs `<span>` default display / content model intuition?',
    choices: [
      '`<div>` is flow/block-level grouping; `<span>` is phrasing/inline grouping — both have no special semantics',
      '`<span>` creates landmarks',
      '`<div>` is inline by default in HTML',
      'They are deprecated synonyms for `<section>`',
    ],
    correctIndex: 0,
    explanation:
      'Both are non-semantic containers; choose based on content model / styling needs.',
  },
  {
    id: 'html-ol-start-reversed',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['lists'],
    scenario:
      'Numbered steps that should count down or start at 3. Attributes?',
    choices: [
      '`<ol start="3">` and/or `reversed`',
      'Only CSS can change numbering semantics for AT',
      'Hardcode numbers in text and use `<ul>`',
      '`<ol>` cannot change start index',
    ],
    correctIndex: 0,
    explanation:
      '`start` and `reversed` are first-class ordered-list features.',
  },
  {
    id: 'html-required-aria',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['forms', 'a11y'],
    scenario:
      'Mark a required field for browser and AT. Prefer?',
    choices: [
      'HTML `required` (and visible indicator); ARIA `aria-required` when rebuilding custom controls',
      'Only red asterisk CSS with no semantics',
      '`required` is ignored by browsers',
      'Use `placeholder="required"` alone',
    ],
    correctIndex: 0,
    explanation:
      'Native `required` participates in constraint validation and accessibility mapping.',
  },
  {
    id: 'html-disabled-readonly',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['forms'],
    scenario:
      '`disabled` vs `readonly` on inputs — key difference?',
    choices: [
      'Disabled controls are non-editable and not submitted; readonly are non-editable but still submitted',
      'They behave identically in all browsers',
      'Readonly removes the field from the tab order always like disabled',
      'Disabled values are still submitted by default',
    ],
    correctIndex: 0,
    explanation:
      'Disabled fields are barred from submission and often skipped in tab order; readonly still submit.',
  },
  {
    id: 'html-target-blank',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['links', 'security'],
    scenario:
      '`target="_blank"` on a link — what else should you usually add?',
    choices: [
      '`rel="noopener noreferrer"` (and warn users that a new tab opens)',
      'Nothing — blank targets are always safe',
      'Only `rel="stylesheet"`',
      '`target="_blank"` is invalid in HTML5',
    ],
    correctIndex: 0,
    explanation:
      'noopener mitigates tab-nabbing via `window.opener`; inform users about new windows.',
  },
  {
    id: 'html-skip-link',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['a11y', 'navigation'],
    scenario:
      'Keyboard users should bypass repeated nav chrome. Pattern?',
    choices: [
      'A skip link as the first focusable control pointing at `#main` (or main landmark)',
      'Skip links are obsolete with landmarks alone for all users',
      'Only mouse users need skip links',
      'Put skip links after the footer',
    ],
    correctIndex: 0,
    explanation:
      'Skip links provide an efficient path to main content for keyboard users.',
  },
  {
    id: 'html-landmarks-overuse',
    track: 'html-semantics',
    difficulty: 'senior',
    topics: ['landmarks', 'a11y'],
    scenario:
      'Too many `<nav>` / `<section>` landmarks — what’s the risk?',
    choices: [
      'Landmark lists become noisy and hard to navigate in AT — reserve landmarks for meaningful regions',
      'More landmarks always improve SEO ranking linearly',
      'AT ignores landmarks beyond three',
      'Every `<div>` should be a landmark',
    ],
    correctIndex: 0,
    explanation:
      'Landmark overload defeats the purpose of quick region navigation.',
  },
  {
    id: 'html-section-heading',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['sectioning', 'headings'],
    scenario:
      'HTML guidance for `<section>` — what should it generally include?',
    choices: [
      'A heading that labels the section’s theme',
      'No heading ever — sections are unlabeled by design',
      'Only `<hr>` as a title',
      'Sections cannot nest',
    ],
    correctIndex: 0,
    explanation:
      'Sections are thematic groups and should be introduced by a heading.',
  },
  {
    id: 'html-hgroup',
    track: 'html-semantics',
    difficulty: 'senior',
    topics: ['headings', 'structure'],
    scenario:
      'Title + subtitle grouping historically used `hgroup`. Current practical approach?',
    choices: [
      'Prefer a single heading plus a paragraph/subtitle styled nearby — know `hgroup`’s checkered outline history',
      'Stack multiple `h1`–`h6` without thought — outline algorithms always unify them',
      'Subtitles must be `<h1>` as well',
      'Only `<legend>` can subtitle a page',
    ],
    correctIndex: 0,
    explanation:
      'Heading outline quirks made subtitle patterns tricky; keep a clear primary heading.',
  },
  {
    id: 'html-object-embed',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['embed'],
    scenario:
      'Prefer modern media embedding for video?',
    choices: [
      '`<video>` / `<audio>` with `<source>` (and tracks) over obsolete plugin embeds when possible',
      'Always Flash `<object>` first',
      'Media requires `<iframe>` only',
      '`<video>` cannot have captions',
    ],
    correctIndex: 0,
    explanation:
      'Native media elements are the semantic, accessible baseline for AV content.',
  },
  {
    id: 'html-track-captions',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['media', 'a11y'],
    scenario:
      'Add captions/subtitles to `<video>`?',
    choices: [
      '`<track kind="captions" src="..." srclang="en" label="English">`',
      'Captions only as burned-in pixels — no element',
      '`<track>` is for analytics only',
      'Use `<caption>` inside video',
    ],
    correctIndex: 0,
    explanation:
      'Text tracks provide captions, subtitles, descriptions, and chapters.',
  },
  {
    id: 'html-form-enter',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['forms', 'interactive'],
    scenario:
      'Why a real `<form>` matters even in SPA apps?',
    choices: [
      'Enables implicit submission, constraint validation, autocomplete, and progressive enhancement',
      'Forms are ignored by browsers in SPAs',
      'Only `<div>` click handlers get Enter-to-submit',
      'Forms disable accessibility APIs',
    ],
    correctIndex: 0,
    explanation:
      'Native forms wire keyboard submit, validation, and platform integrations for free.',
  },
  {
    id: 'html-hidden-attr',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['attributes', 'a11y'],
    scenario:
      'HTML `hidden` attribute semantics?',
    choices: [
      'Marks content as not yet/no longer relevant — typically not shown and not exposed as visible content',
      '`hidden` means encrypted',
      '`hidden` keeps elements visible but unreadable',
      'It only applies to `<input type="hidden">`',
    ],
    correctIndex: 0,
    explanation:
      '`hidden` is a semantic “not relevant” state; don’t misuse for exclusive visual toggles that AT still needs.',
  },
  {
    id: 'html-data-attributes',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['attributes'],
    scenario:
      'Custom metadata on an element for your scripts without inventing attributes?',
    choices: [
      '`data-*` attributes (accessed via `dataset`)',
      'Any random attribute is always valid HTML',
      'Only `id` can store app state',
      'Put JSON in `class` names',
    ],
    correctIndex: 0,
    explanation:
      '`data-*` is the standard extension point for proprietary private data.',
  },
  {
    id: 'html-id-unique',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['attributes', 'a11y'],
    scenario:
      'Duplicate `id` values on one document — consequence?',
    choices: [
      'Invalid HTML: breaks `getElementById`, label `for` binding, and fragment links unpredictably',
      'Duplicates are encouraged for components',
      'IDs may repeat if classes match',
      'Browsers merge duplicate IDs automatically safely',
    ],
    correctIndex: 0,
    explanation:
      'IDs must be unique per document for references and scripting to work reliably.',
  },
  {
    id: 'html-aria-first-rule',
    track: 'html-semantics',
    difficulty: 'senior',
    topics: ['a11y', 'aria'],
    scenario:
      'First rule of ARIA in an HTML interview?',
    choices: [
      'Don’t use ARIA if a native HTML element/attribute already provides the semantics',
      'Always override native semantics with ARIA roles',
      'ARIA replaces the need for keyboard support',
      'Prefer `role="button"` on every `<div>` over `<button>`',
    ],
    correctIndex: 0,
    explanation:
      'Native elements beat ARIA reimplementations — less code, fewer bugs.',
  },
  {
    id: 'html-contenteditable',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['interactive', 'a11y'],
    scenario:
      'Risk of `contenteditable` rich text vs `<textarea>` / inputs?',
    choices: [
      'You inherit browser editing quirks and must supply much of the a11y/toolbar semantics yourself',
      'Contenteditable is always more accessible than textarea',
      'It submits like a form control automatically',
      'It disables JavaScript',
    ],
    correctIndex: 0,
    explanation:
      'Contenteditable is powerful but leaves accessibility and serialization as your problem.',
  },
  {
    id: 'html-noscript',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['document', 'progressive-enhancement'],
    scenario:
      'Purpose of `<noscript>`?',
    choices: [
      'Fallback content when scripting is unavailable/disabled',
      'A place to put all production JavaScript',
      'It enables scripts',
      'It only works in XML documents',
    ],
    correctIndex: 0,
    explanation:
      '`<noscript>` provides alternatives when JS isn’t running.',
  },
  {
    id: 'html-base-href',
    track: 'html-semantics',
    difficulty: 'senior',
    topics: ['head', 'links'],
    scenario:
      'Effect of `<base href="...">`?',
    choices: [
      'Sets the base URL for relative links and forms in the document — easy to misuse',
      'It only affects CSS `url()`',
      'It is required on every page',
      'It disables absolute URLs',
    ],
    correctIndex: 0,
    explanation:
      '`<base>` rewrites relative URL resolution document-wide; use sparingly.',
  },
  {
    id: 'html-wbr-br',
    track: 'html-semantics',
    difficulty: 'junior',
    topics: ['text-level'],
    scenario:
      '`<br>` vs `<wbr>`?',
    choices: [
      '`<br>` forces a line break; `<wbr>` marks an optional break opportunity',
      'They are identical',
      '`<wbr>` submits forms',
      '`<br>` is removed from HTML',
    ],
    correctIndex: 0,
    explanation:
      'Use `<br>` for actual breaks in content; `<wbr>` hints soft wrap points in long strings.',
  },
  {
    id: 'html-meter-progress',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['interactive', 'semantics'],
    scenario:
      '`<progress>` vs `<meter>`?',
    choices: [
      '`<progress>` = completion of a task; `<meter>` = a scalar gauge within a known range (e.g. disk usage)',
      'They are interchangeable synonyms',
      '`<meter>` only works for downloads',
      '`<progress>` cannot be indeterminate',
    ],
    correctIndex: 0,
    explanation:
      'Progress tracks task completion; meter displays a measurement within bounds.',
  },
  {
    id: 'html-output-element',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['forms', 'semantics'],
    scenario:
      'Result of a client-side calculation in a form UI — semantic element?',
    choices: [
      '`<output for="a b">` tied to contributing controls',
      'Only `<div>` can show calculated results',
      '`<output>` is a deprecated IE element',
      'Use `<input type="result">`',
    ],
    correctIndex: 0,
    explanation:
      '`<output>` represents the result of a calculation or user action.',
  },
  {
    id: 'html-map-area',
    track: 'html-semantics',
    difficulty: 'mid',
    topics: ['images', 'interactive'],
    scenario:
      'Clickable regions on a single image?',
    choices: [
      'Image `usemap` + `<map>` / `<area>` with alt text on areas — or prefer separate links/SVG when practical',
      'Only CSS image sprites with empty links',
      'Image maps cannot be keyboard accessible even with care',
      '`<area>` replaced `<a>` globally',
    ],
    correctIndex: 0,
    explanation:
      'Client-side image maps exist but are awkward; ensure areas have names and consider alternatives.',
  },
];
