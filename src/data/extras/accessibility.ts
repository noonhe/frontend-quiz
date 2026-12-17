import type { Question } from '../../lib/types';

/** Scenario-based accessibility (a11y) interview questions (≥50). */
export const accessibilityQuestions: Question[] = [
  {
    id: 'a11y-semantic-button',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['semantics', 'keyboard'],
    scenario:
      'A clickable `<div>` opens a dialog. Keyboard users cannot focus or activate it. What’s the best first fix?',
    choices: [
      'Use a real `<button>` (or add button role + tabindex + Enter/Space handling — prefer native)',
      'Add `aria-hidden="true"` so AT skips it',
      'Only add a mouse `hover` style',
      'Wrap it in `<span role="presentation">`',
    ],
    correctIndex: 0,
    explanation:
      'Native controls come with focus and keyboard semantics; ARIA recreations are easy to get wrong.',
  },
  {
    id: 'a11y-alt-text',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['images', 'wcag'],
    scenario:
      'A product photo conveys info; a decorative divider SVG does not. Correct `alt` approach?',
    choices: [
      'Meaningful `alt` for informative images; empty `alt=""` (or aria-hidden) for decorative ones',
      'Always omit `alt` so browsers invent text',
      'Use `alt="image"` for everything',
      'Put long essays in `alt` instead of nearby text',
    ],
    correctIndex: 0,
    explanation:
      'Informative images need text alternatives; decorative images should be silent to AT.',
  },
  {
    id: 'a11y-contrast',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['color', 'wcag'],
    scenario:
      'Light gray body text on white fails reviews. Which WCAG idea is at stake?',
    choices: [
      'Color contrast minimums (e.g. 4.5:1 for normal text under WCAG 2.x AA)',
      'Only touch target size',
      'Only language attributes',
      'Only CSS containment',
    ],
    correctIndex: 0,
    explanation:
      'Sufficient contrast is required so low-vision users can read text.',
  },
  {
    id: 'a11y-color-only',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['color', 'forms'],
    scenario:
      'Errors are shown only by turning the input border red. Problem?',
    choices: [
      'Information conveyed by color alone — add text/icon and associate an error message',
      'Red borders are forbidden in HTML',
      'Borders cannot be styled',
      'Screen readers read border colors natively',
    ],
    correctIndex: 0,
    explanation:
      'Don’t rely on color as the only cue; provide text (and preferably aria-describedby).',
  },
  {
    id: 'a11y-label-input',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['forms', 'labels'],
    scenario:
      'A text field has placeholder “Email” but no `<label>`. Why is that insufficient?',
    choices: [
      'Placeholders are not a reliable accessible name and disappear while typing',
      'Placeholders are announced better than labels always',
      'Labels are deprecated',
      'Inputs cannot have accessible names',
    ],
    correctIndex: 0,
    explanation:
      'Use a visible (or visually hidden) label / aria-label carefully; placeholders are hints.',
  },
  {
    id: 'a11y-aria-labelledby',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['aria', 'names'],
    scenario:
      'A dialog title is visible in an `<h2 id="dlg-title">`. How should the dialog expose its name?',
    choices: [
      '`aria-labelledby="dlg-title"` on the dialog container',
      'Duplicate the title only in `title` attribute on `<body>`',
      '`aria-hidden` on the title',
      'Remove the heading so AT invents a name',
    ],
    correctIndex: 0,
    explanation:
      'labelledby reuses visible text as the accessible name — prefer over duplicated aria-label when possible.',
  },
  {
    id: 'a11y-aria-describedby',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['aria', 'forms'],
    scenario:
      'Help text and an error sit under a field. How do you associate both with the input?',
    choices: [
      '`aria-describedby` pointing at the help and error element ids',
      'Only wrap everything in a `<div role="input">`',
      '`aria-labelledby` for descriptions (never names)',
      'Descriptions cannot be associated',
    ],
    correctIndex: 0,
    explanation:
      'describedby exposes advisory text; labelledby contributes to the name.',
  },
  {
    id: 'a11y-focus-visible',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['keyboard', 'focus'],
    scenario:
      'Designers remove `outline: none` on buttons with no replacement. Risk?',
    choices: [
      'Keyboard users lose focus visibility — provide a clear `:focus-visible` style',
      'Outlines are never needed if color contrast is fine',
      'Screen readers show a system outline anyway on all sites',
      'Focus styles hurt SEO',
    ],
    correctIndex: 0,
    explanation:
      'Visible focus is essential for keyboard navigation.',
  },
  {
    id: 'a11y-focus-trap',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['dialogs', 'keyboard'],
    scenario:
      'A modal is open but Tab moves into the grayed-out page behind it. What’s missing?',
    choices: [
      'Focus trap inside the dialog + initial focus + restore focus on close',
      'Only `pointer-events: none` on the backdrop',
      '`aria-live="assertive"` on the backdrop',
      'Removing all tabindex from the app',
    ],
    correctIndex: 0,
    explanation:
      'Modals must contain focus and return it to the invoker on dismiss.',
  },
  {
    id: 'a11y-escape-dialog',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['dialogs', 'keyboard'],
    scenario:
      'Expected keyboard affordance to dismiss a typical modal?',
    choices: [
      'Escape closes (unless a nested widget eats it), plus an obvious close control',
      'Only Ctrl+Q',
      'Only mouse click outside — keyboard users need nothing',
      'Backspace navigates back instead',
    ],
    correctIndex: 0,
    explanation:
      'Escape is a standard dismiss pattern for dialogs/menus when appropriate.',
  },
  {
    id: 'a11y-skip-link',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['navigation', 'keyboard'],
    scenario:
      'Every page has a huge nav; keyboard users Tab 40 times to reach content. Common remedy?',
    choices: [
      'A skip link (“Skip to main content”) as the first focusable control',
      'Disable Tab order',
      'Only a sitemap PDF',
      '`accesskey` required by WCAG for every link',
    ],
    correctIndex: 0,
    explanation:
      'Skip links bypass repetitive chrome.',
  },
  {
    id: 'a11y-landmark',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['semantics', 'navigation'],
    scenario:
      'Screen reader users jump by regions. What HTML helps most for page structure?',
    choices: [
      'Landmarks: `header`/`nav`/`main`/`footer` (and complementary) with unique labels when duplicated',
      'Only `<div>` soup with classes',
      'More `<br>` tags',
      '`marquee` regions',
    ],
    correctIndex: 0,
    explanation:
      'Semantic landmarks enable efficient AT navigation.',
  },
  {
    id: 'a11y-heading-order',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['semantics', 'headings'],
    scenario:
      'A page jumps from `<h1>` to `<h4>` for visual size. Accessibility concern?',
    choices: [
      'Heading levels should reflect structure, not styling — style with CSS; keep logical outline',
      'Heading levels must match font-size px exactly',
      'Multiple `<h1>` are always illegal',
      'Headings cannot be used in SPAs',
    ],
    correctIndex: 0,
    explanation:
      'Don’t skip levels for aesthetics; AT users navigate by heading outline.',
  },
  {
    id: 'a11y-live-region',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['aria', 'live-regions'],
    scenario:
      'A toast announces “Saved” visually but SR users hear nothing. Approach?',
    choices: [
      'Use an `aria-live` region (polite for toasts) or role=status appropriately',
      'Only flash the screen',
      '`alert()` for every save',
      'Live regions are only for ads',
    ],
    correctIndex: 0,
    explanation:
      'Live regions announce dynamic updates without focus moves.',
  },
  {
    id: 'a11y-assertive-live',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['aria', 'live-regions'],
    scenario:
      'When is `aria-live="assertive"` (or `role="alert"`) more appropriate than polite?',
    choices: [
      'Time-sensitive errors/interruptions that should interrupt — use sparingly',
      'Every keystroke in a search box',
      'Decorative animations',
      'Always prefer assertive for marketing banners',
    ],
    correctIndex: 0,
    explanation:
      'Assertive interrupts; overuse creates noisy, hostile experiences.',
  },
  {
    id: 'a11y-tabindex',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['keyboard', 'focus'],
    scenario:
      'A teammate sprinkles `tabindex="1"`, `2`, `3` across the page to “fix order”. Why is that discouraged?',
    choices: [
      'Positive tabindex creates brittle, confusing orders — prefer DOM order and `tabindex="0"`/`-1` as needed',
      'Positive tabindex is required by WCAG',
      'tabindex only works on `<div>`',
      'Negative tabindex focuses on page load',
    ],
    correctIndex: 0,
    explanation:
      'Maintain natural order; use 0 to add to tab flow, -1 for programmatic focus only.',
  },
  {
    id: 'a11y-icon-button',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['names', 'buttons'],
    scenario:
      'An icon-only button shows a trash can with no text. What’s required?',
    choices: [
      'An accessible name (`aria-label`, `aria-labelledby`, or visually hidden text)',
      'Nothing — icons are self-explanatory to AT',
      'Only a `title` tooltip is enough for mobile SR users',
      '`alt` on `<button>`',
    ],
    correctIndex: 0,
    explanation:
      'Icon buttons need an accessible name; title is not a robust substitute.',
  },
  {
    id: 'a11y-svg-icon',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['images', 'svg'],
    scenario:
      'Decorative SVG inside a labeled button is announced oddly. Fix?',
    choices: [
      'Mark decorative SVG `aria-hidden="true"` (and focusable="false" where needed)',
      'Give the SVG its own button role',
      'Duplicate the button name on the SVG always',
      'Convert SVG to `<marquee>`',
    ],
    correctIndex: 0,
    explanation:
      'Hide decorative graphics so the parent control’s name is clean.',
  },
  {
    id: 'a11y-form-error-focus',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['forms', 'focus'],
    scenario:
      'Submit fails validation on several fields. Good focus management?',
    choices: [
      'Move focus to the first invalid field / error summary and ensure errors are linked',
      'Leave focus on the submit button silently',
      'Disable all fields',
      'Reload the page without explanation',
    ],
    correctIndex: 0,
    explanation:
      'Help users find and fix errors quickly, especially on SR/keyboard.',
  },
  {
    id: 'a11y-fieldset-legend',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['forms', 'semantics'],
    scenario:
      'A group of related radio buttons needs a group name announced with each option.',
    choices: [
      'Wrap in `<fieldset>` with `<legend>` (or radiogroup + labelling ARIA carefully)',
      'Only a placeholder on the first radio',
      'Put the group name in CSS `content`',
      'Use separate forms per radio',
    ],
    correctIndex: 0,
    explanation:
      'Fieldset/legend provides the group accessible name natively.',
  },
  {
    id: 'a11y-autocomplete',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['forms', 'autocomplete'],
    scenario:
      'A combobox claims to be accessible but only works with a mouse hover list. Missing pieces typically include?',
    choices: [
      'ARIA combobox pattern: roles, aria-expanded/controls, active descendant or focus moves, keyboard support',
      'Only `datalist` without any names',
      'Removing all roles so AT guesses',
      'Pointer-only is allowed if fancy',
    ],
    correctIndex: 0,
    explanation:
      'Custom comboboxes must implement the keyboard/AT pattern correctly—or use native controls.',
  },
  {
    id: 'a11y-menu-escape',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['keyboard', 'menus'],
    scenario:
      'A dropdown menu opens on click; Arrow keys and Escape do nothing. Issue?',
    choices: [
      'It doesn’t implement expected menu/disclosure keyboard behavior',
      'Menus must be mouse-only by WCAG',
      'Escape is reserved for browsers only and cannot be used',
      'Arrow keys are banned in web apps',
    ],
    correctIndex: 0,
    explanation:
      'Follow APG patterns for menus/disclosures or use native elements.',
  },
  {
    id: 'a11y-reduced-motion',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['motion', 'css'],
    scenario:
      'A parallax hero causes nausea for vestibular-sensitive users. CSS media query to respect?',
    choices: [
      '`prefers-reduced-motion` — reduce/disable non-essential motion',
      '`prefers-color-scheme` alone',
      '`prefers-reduced-data` for motion',
      '`print` media',
    ],
    correctIndex: 0,
    explanation:
      'Honor reduced motion preferences for animations and transitions.',
  },
  {
    id: 'a11y-target-size',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['mobile', 'wcag'],
    scenario:
      'Mobile tap targets are 16×16px and frequently mis-tapped. Modern WCAG concern?',
    choices: [
      'Insufficient target size / spacing — enlarge hit areas (WCAG 2.2 target size guidance)',
      'Only color contrast matters on mobile',
      'Tap size is never an a11y issue',
      'Targets must be exactly 1 CSS px',
    ],
    correctIndex: 0,
    explanation:
      'Small controls harm motor accessibility; provide adequate size/spacing.',
  },
  {
    id: 'a11y-lang',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['html', 'i18n'],
    scenario:
      'Screen readers mispronounce an entire English page. Frequent root cause?',
    choices: [
      'Missing or wrong `lang` on `<html>` (and on passages in another language)',
      'Too many headings',
      '`meta charset` missing always causes mispronunciation',
      'Using semantic HTML',
    ],
    correctIndex: 0,
    explanation:
      'Language attributes drive AT pronunciation and dictionary selection.',
  },
  {
    id: 'a11y-table',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['tables', 'semantics'],
    scenario:
      'A data grid is built from nested `<div>`s with bold first row. SR users can’t navigate by cells. Fix direction?',
    choices: [
      'Use real `<table>`/`<th scope>` (or a correctly implemented ARIA grid if needed)',
      'More CSS borders to simulate headers',
      '`role="presentation"` on everything',
      'Convert numbers to images',
    ],
    correctIndex: 0,
    explanation:
      'Native tables expose relationships; fake grids need heavy ARIA.',
  },
  {
    id: 'a11y-iframe-title',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['frames', 'names'],
    scenario:
      'An embedded payments iframe has no accessible name. What’s needed?',
    choices: [
      'A meaningful `title` on the `<iframe>` (and document title inside when possible)',
      'Empty title to reduce noise always',
      'iframes cannot be named',
      'Only `aria-hidden` on iframes',
    ],
    correctIndex: 0,
    explanation:
      'Frames need titles so users can identify them when navigating by frame.',
  },
  {
    id: 'a11y-timeout',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['timing', 'wcag'],
    scenario:
      'A banking session expires in 30 seconds without warning while users fill a long form. Issue?',
    choices: [
      'Insufficient time — warn and allow extend (WCAG timing guidance) except where real security constraints apply with alternatives',
      'Timeouts are never an a11y topic',
      'Forms must auto-submit at 30s',
      'Only CAPTCHA solves timing',
    ],
    correctIndex: 0,
    explanation:
      'Users need enough time; adjustable timeouts/warnings matter.',
  },
  {
    id: 'a11y-captcha',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['forms', 'alternatives'],
    scenario:
      'A visual-only CAPTCHA blocks blind users with no alternative. Direction?',
    choices: [
      'Provide accessible alternatives (audio, non-visual challenges, or better bot defenses that aren’t exclusionary)',
      'CAPTCHAs are exempt from a11y',
      'Require vision as a valid requirement always',
      'Hide the form from AT',
    ],
    correctIndex: 0,
    explanation:
      'Challenges must have accessible paths or different risk controls.',
  },
  {
    id: 'a11y-aria-hidden-focus',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['aria', 'focus'],
    scenario:
      'A parent has `aria-hidden="true"` but a child button remains focusable. Problem?',
    choices: [
      'Focusable elements inside aria-hidden create a black hole — hide from AT and remove from focus order',
      'It’s recommended for modals',
      'aria-hidden forces focusability',
      'Browsers ignore focusability rules',
    ],
    correctIndex: 0,
    explanation:
      'Never leave focusable content inside aria-hidden/inert trees inconsistently.',
  },
  {
    id: 'a11y-inert',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['dialogs', 'html'],
    scenario:
      'Modern HTML attribute that helps make background content non-interactive while a modal is open?',
    choices: [
      '`inert` on the background (alongside dialog semantics/focus management)',
      '`disabled` on `<body>`',
      '`hidden` which keeps focusability of descendants always',
      '`contenteditable=false` on `<html>`',
    ],
    correctIndex: 0,
    explanation:
      '`inert` blocks interaction/focus on a subtree; still pair with proper dialog patterns.',
  },
  {
    id: 'a11y-dialog-element',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['dialogs', 'html'],
    scenario:
      'Why prefer `<dialog>` (with showModal) over a home-rolled div modal when possible?',
    choices: [
      'Native dialog handles top layer, Escape, and some focus behaviors better than many custom implementations',
      '`<dialog>` cannot be styled',
      'Custom divs are always more accessible',
      '`<dialog>` is IE5 only',
    ],
    correctIndex: 0,
    explanation:
      'Native elements reduce ARIA footguns; still test thoroughly.',
  },
  {
    id: 'a11y-role-button-span',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['aria', 'keyboard'],
    scenario:
      'Someone adds `role="button"` to a `<span>` but forgets keyboard handlers and tabindex. Result?',
    choices: [
      'AT may announce a button that isn’t operable with keyboard — incomplete ARIA is harmful',
      'role=button injects Enter/Space automatically in all browsers always',
      'tabindex is unused with roles',
      'Spans become `<button>` in the DOM',
    ],
    correctIndex: 0,
    explanation:
      'ARIA changes the name/role contract — you must supply the behavior.',
  },
  {
    id: 'a11y-first-rule',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['aria', 'semantics'],
    scenario:
      '“First rule of ARIA” in practical terms?',
    choices: [
      'Don’t use ARIA if a native HTML element already provides the semantics/behavior',
      'Always add ARIA to every node',
      'ARIA replaces HTML entirely',
      'ARIA is only for CSS',
    ],
    correctIndex: 0,
    explanation:
      'Prefer native semantics; ARIA is for gaps—and must be correct.',
  },
  {
    id: 'a11y-screen-reader-only',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['css', 'names'],
    scenario:
      'You need visually hidden text for SR users (icon button name) that remains in the accessibility tree.',
    choices: [
      'A visually hidden CSS pattern (not `display:none` / `visibility:hidden` / `hidden`) — e.g. clipped “sr-only”',
      '`display: none` text is still read by all SR',
      '`aria-hidden` text is still read',
      'Only `opacity: 0` removes from AT',
    ],
    correctIndex: 0,
    explanation:
      'display:none/visibility:hidden remove from a11y tree; use sr-only clipping techniques.',
  },
  {
    id: 'a11y-overflow-focus',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['keyboard', 'css'],
    scenario:
      'A card uses `overflow: hidden` and a focused link inside is scrolled out of view with no visible focus. Concern?',
    choices: [
      'Focused elements must remain visible — avoid clipping focus without scroll-into-view management',
      'Focus can always be offscreen',
      'overflow:hidden improves a11y',
      'Only color contrast matters here',
    ],
    correctIndex: 0,
    explanation:
      'Keyboard users must see the focused item (WCAG focus visible / not obscured themes).',
  },
  {
    id: 'a11y-media-captions',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['media', 'wcag'],
    scenario:
      'A training video has audio narration but no captions. Primary WCAG gap?',
    choices: [
      'Missing captions for synchronized media (and consider audio description when needed)',
      'Videos cannot be captioned on the web',
      'Only transcripts violate WCAG when present',
      'Autoplay fixes captions',
    ],
    correctIndex: 0,
    explanation:
      'Captions (and often transcripts/descriptions) are required for equivalent access.',
  },
  {
    id: 'a11y-autoplay',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['media', 'motion'],
    scenario:
      'Background video autoplays with sound on page load. Issues?',
    choices: [
      'Unexpected audio/motion — provide controls, don’t autoplay sound, respect reduced motion',
      'Autoplay sound is required for engagement metrics under WCAG',
      'Browsers forbid pausing',
      'Only affects SEO',
    ],
    correctIndex: 0,
    explanation:
      'Autoplaying sound is especially disruptive; give user control.',
  },
  {
    id: 'a11y-zoom',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['reflow', 'wcag'],
    scenario:
      'At 400% zoom, content requires two-dimensional scrolling in all directions to read a column. Concern?',
    choices: [
      'Reflow — content should adapt without loss of information/functionality at high zoom',
      'Zoom support is optional for AA',
      'Fixed 320px overflow is ideal',
      'Disable pinch-zoom for a11y',
    ],
    correctIndex: 0,
    explanation:
      'WCAG reflow expects single-column reading at high magnification for most content.',
  },
  {
    id: 'a11y-viewport-max',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['mobile', 'html'],
    scenario:
      '`<meta name="viewport" content="width=device-width, maximum-scale=1, user-scalable=no">` — why is this criticized?',
    choices: [
      'It can prevent user zoom, harming low-vision users',
      'It improves AT support',
      'It is required by Apple for a11y',
      'It enables captions',
    ],
    correctIndex: 0,
    explanation:
      'Allow zoom; don’t lock scale.',
  },
  {
    id: 'a11y-status-messages',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['aria', 'wcag'],
    scenario:
      'WCAG “Status Messages” is about what?',
    choices: [
      'Programmatically announcing important updates without moving focus inappropriately',
      'HTTP 200 only',
      'CSS `:status` pseudo',
      'Disabling live regions',
    ],
    correctIndex: 0,
    explanation:
      'Status messages should be available to AT via roles/live regions appropriately.',
  },
  {
    id: 'a11y-consistent-nav',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['navigation', 'wcag'],
    scenario:
      'Primary nav links reorder on every page of a site. Which usability/a11y principle suffers?',
    choices: [
      'Consistent navigation / predictable layout across pages',
      'Color contrast only',
      'Audio descriptions',
      'Document language only',
    ],
    correctIndex: 0,
    explanation:
      'Predictable, consistent navigation helps everyone, especially cognitive/AT users.',
  },
  {
    id: 'a11y-link-purpose',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['links', 'wcag'],
    scenario:
      'A list of articles each ends with a link saying “Click here”. Problem?',
    choices: [
      'Ambiguous link purpose out of context — use descriptive link text',
      'Links cannot be descriptive',
      '“Click here” is required for SEO',
      'SR users always hear the surrounding paragraph automatically in all modes',
    ],
    correctIndex: 0,
    explanation:
      'Link text should make sense alone (or carefully via labelledby patterns).',
  },
  {
    id: 'a11y-empty-button',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['names', 'testing'],
    scenario:
      'Automated axe reports “button has no accessible name”. Typical cause?',
    choices: [
      'Icon/image button without text alternative or aria-label',
      'Too much contrast',
      'Using `<button type="button">`',
      'Having a visible text label',
    ],
    correctIndex: 0,
    explanation:
      'Name computation failed — add text or ARIA naming.',
  },
  {
    id: 'a11y-manual-testing',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['testing'],
    scenario:
      'CI axe checks pass but the datepicker is unusable with a keyboard. Lesson?',
    choices: [
      'Automation catches many issues, not all — do keyboard/SR exploratory testing for widgets',
      'Automation is complete a11y coverage',
      'Manual testing is obsolete',
      'Only colorblind simulations matter',
    ],
    correctIndex: 0,
    explanation:
      'Combine automated rules with human keyboard/AT testing.',
  },
  {
    id: 'a11y-sr-testing',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['testing'],
    scenario:
      'You need to verify a component with a real screen reader on Windows. Common pairing?',
    choices: [
      'NVDA + Firefox/Chrome (VoiceOver on macOS/iOS; TalkBack on Android)',
      'Only Lighthouse screenshots',
      'Only Windows Magnifier',
      'Screen readers cannot test SPAs',
    ],
    correctIndex: 0,
    explanation:
      'Test with platform SR/browser combinations your users actually use.',
  },
  {
    id: 'a11y-angular-cdk-a11y',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['angular', 'focus'],
    scenario:
      'In Angular Material/CDK apps, which toolkit helps with focus trap, live announcer, and key managers?',
    choices: [
      'Angular CDK a11y utilities (`FocusTrap`, `LiveAnnouncer`, list key managers, etc.)',
      'NgRx DevTools',
      'Zone.js only',
      'HttpClient interceptors for focus',
    ],
    correctIndex: 0,
    explanation:
      'CDK a11y provides building blocks used by Material and custom widgets.',
  },
  {
    id: 'a11y-spa-routing',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['spa', 'focus'],
    scenario:
      'After client-side route changes, SR users stay on the old context and hear nothing. Common SPA pattern?',
    choices: [
      'Update document title and move focus to a main heading/container on navigation',
      'Never update titles in SPAs',
      'Disable focus forever',
      'Reload the full page for every route only — required by WCAG',
    ],
    correctIndex: 0,
    explanation:
      'SPAs must announce navigations via title + focus management.',
  },
  {
    id: 'a11y-drag-drop',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['keyboard', 'widgets'],
    scenario:
      'Kanban cards are mouse-drag only. Accessible alternative?',
    choices: [
      'Provide keyboard operable move actions (menus/buttons) equivalent to drag-and-drop',
      'Drag-only is fine if documented in PDF',
      'Pointer capture is enough for SR',
      'Hide the board from AT',
    ],
    correctIndex: 0,
    explanation:
      'Complex pointer interactions need keyboard-equivalent operations.',
  },
  {
    id: 'a11y-chart',
    track: 'accessibility',
    difficulty: 'senior',
    topics: ['graphics', 'alternatives'],
    scenario:
      'A complex chart is canvas-only with no text. How do you provide access?',
    choices: [
      'Text summary/data table alternative, plus keyboard-accessible data exploration when interactive',
      'Canvas is inherently accessible',
      'Only increase canvas DPI',
      'Describe the chart in CSS comments',
    ],
    correctIndex: 0,
    explanation:
      'Non-text content needs text alternatives and operable interfaces.',
  },
  {
    id: 'a11y-contrast-ui',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['color', 'wcag'],
    scenario:
      'Disabled button text is extremely faint by design. How should you think about contrast?',
    choices: [
      'Disabled/inactive components have nuanced requirements — still keep essential readable UI clear; don’t fake disabled to dodge contrast',
      'Disabled text may be permanently unreadable with no concern',
      'Contrast never applies to controls',
      'Only hover state needs contrast',
    ],
    correctIndex: 0,
    explanation:
      'Understand WCAG exceptions carefully; usability still matters for not-disabled content.',
  },
  {
    id: 'a11y-error-identification',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['forms', 'wcag'],
    scenario:
      'WCAG “Error Identification” expects what when validation fails?',
    choices: [
      'Describe the error in text and identify which fields are wrong',
      'Only shake the form',
      'Only a red outline with no message',
      'Email the user later',
    ],
    correctIndex: 0,
    explanation:
      'Users must be able to identify and understand errors.',
  },
  {
    id: 'a11y-parse',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['html', 'wcag'],
    scenario:
      'Duplicate `id` attributes break label associations. Which WCAG idea relates to robust markup?',
    choices: [
      'Parsing / unique IDs / well-formed relationships for AT compatibility',
      'Only mobile zoom',
      'Only audio description',
      'Only session timeouts',
    ],
    correctIndex: 0,
    explanation:
      'Broken DOM relationships cause AT failures; keep IDs unique and markup valid.',
  },
  {
    id: 'a11y-keyboard-trap',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['keyboard', 'wcag'],
    scenario:
      'A third-party widget traps Tab forever with no Escape. WCAG failure type?',
    choices: [
      'Keyboard trap — users must be able to move focus away',
      'Color contrast only',
      'Missing lang only',
      'Successful intentional focus trap for page chrome without a way out is required',
    ],
    correctIndex: 0,
    explanation:
      'Focus traps are OK in modals with a way out — not in ordinary content widgets.',
  },
  {
    id: 'a11y-virtualization',
    track: 'accessibility',
    difficulty: 'mid',
    topics: ['lists', 'aria'],
    scenario:
      'A virtualized list recycles DOM nodes aggressively and SR position announcements are wrong. What must you design carefully?',
    choices: [
      'Accessible names/positions, focus retention, and possibly ARIA list semantics that match the virtualization strategy',
      'Virtualization always improves a11y automatically',
      'Remove all roles from lists',
      'Only CSS grid fixes SR position',
    ],
    correctIndex: 0,
    explanation:
      'Virtualization can confuse AT unless focus and semantics are engineered carefully.',
  },
  {
    id: 'a11y-prefers-contrast',
    track: 'accessibility',
    difficulty: 'junior',
    topics: ['css', 'color'],
    scenario:
      'Windows high contrast / forced-colors mode washes out your UI. What should you do?',
    choices: [
      'Test forced-colors and ensure meaningful UI remains visible (system colors / appropriate borders)',
      'Ignore OS contrast modes',
      'Force a pink overlay',
      'Disable keyboard focus in high contrast',
    ],
    correctIndex: 0,
    explanation:
      'Forced colors can override your palette; design resilient components.',
  },
];
