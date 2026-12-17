import type { Question } from '../../lib/types';

/** Scenario-based CSS interview questions (~100) across core layout topics. */
export const cssQuestions: Question[] = [
  // —— Box model ——
  {
    id: 'css-box-content-border',
    track: 'css',
    difficulty: 'senior',
    topics: ['box-model'],
    scenario:
      'A card is `width: 300px` with `padding: 20px` and `border: 2px solid`. With default `content-box`, what is the total outer width?',
    choices: [
      '344px (300 + 40 padding + 4 border)',
      '300px total including padding and border',
      '320px',
      '304px',
    ],
    correctIndex: 0,
    explanation:
      'Under `content-box`, width is content only; padding and border add outside.',
  },
  {
    id: 'css-box-border-box',
    track: 'css',
    difficulty: 'senior',
    topics: ['box-model'],
    scenario:
      'Why do many codebases set `*, *::before, *::after { box-sizing: border-box; }`?',
    choices: [
      'So `width`/`height` include padding and border, making layouts more predictable',
      'It disables margins',
      'It removes the box model',
      'It converts all lengths to `em`',
    ],
    correctIndex: 0,
    explanation:
      '`border-box` keeps declared width as the visible box edge for padding/border.',
  },
  {
    id: 'css-box-margin-collapse',
    track: 'css',
    difficulty: 'mid',
    topics: ['box-model', 'margins'],
    scenario:
      'Two stacked block paragraphs have `margin-bottom: 24px` and `margin-top: 24px`. The gap looks like 24px, not 48px. Why?',
    choices: [
      'Vertical margins collapse between adjoining block boxes in normal flow',
      'Browsers ignore one margin randomly',
      'Padding collapses instead',
      'Only flex items collapse margins this way by default',
    ],
    correctIndex: 0,
    explanation:
      'Adjoining vertical margins collapse to the larger value (with nuances).',
  },
  {
    id: 'css-box-margin-collapse-fix',
    track: 'css',
    difficulty: 'senior',
    topics: ['box-model', 'margins'],
    scenario:
      'You need a reliable gap between stacked cards without collapse surprises. Practical approaches?',
    choices: [
      'Use flex/grid `gap`, or padding on a parent, or one-directional margins',
      'Only double every margin',
      'Margins never collapse in block layout',
      'Set `display: inline` on cards to create gaps',
    ],
    correctIndex: 0,
    explanation:
      'Gap and padding avoid classic collapse pitfalls between siblings.',
  },
  {
    id: 'css-box-min-height-auto',
    track: 'css',
    difficulty: 'mid',
    topics: ['box-model', 'sizing'],
    scenario:
      'A flex child with long content won’t shrink below its content size. Which property is often involved?',
    choices: [
      '`min-height: auto` / `min-width: auto` default preventing shrink below content',
      '`z-index`',
      '`list-style`',
      '`caption-side`',
    ],
    correctIndex: 0,
    explanation:
      'Flex/grid items default min-size:auto can block shrinking; set `min-width:0` / `min-height:0` when needed.',
  },
  {
    id: 'css-box-overflow',
    track: 'css',
    difficulty: 'mid',
    topics: ['box-model', 'overflow'],
    scenario:
      'Content spills out of a fixed-height panel. Which property clips or scrolls it?',
    choices: [
      '`overflow` (`hidden`/`auto`/`scroll`) on the panel',
      '`box-sizing` alone',
      '`vertical-align`',
      '`border-spacing`',
    ],
    correctIndex: 0,
    explanation:
      '`overflow` controls how content that exceeds the box is handled.',
  },
  {
    id: 'css-box-replaced',
    track: 'css',
    difficulty: 'junior',
    topics: ['box-model', 'images'],
    scenario:
      'Why can sizing an `<img>` feel different from sizing a `<div>`?',
    choices: [
      'Replaced elements have intrinsic dimensions that interact with CSS sizing rules',
      'Images ignore all CSS widths',
      'Divs are replaced elements',
      '`img` cannot have padding',
    ],
    correctIndex: 0,
    explanation:
      'Replaced elements bring intrinsic size into the sizing algorithm.',
  },
  {
    id: 'css-box-outline-vs-border',
    track: 'css',
    difficulty: 'junior',
    topics: ['box-model', 'focus'],
    scenario:
      'Focus rings often use `outline` instead of `border`. Key layout difference?',
    choices: [
      'Outlines typically do not take up layout space like borders/padding do',
      'Outlines always affect box width identically to borders',
      'Borders never affect layout',
      'Outline is only for print',
    ],
    correctIndex: 0,
    explanation:
      'Outline is drawn outside the box without changing layout size (browser nuances apply).',
  },

  // —— Cascade & specificity ——
  {
    id: 'css-spec-id-vs-class',
    track: 'css',
    difficulty: 'mid',
    topics: ['specificity', 'cascade'],
    scenario:
      '`#app .btn { color: red }` vs `.btn { color: blue }`. Which color wins (same importance/origin)?',
    choices: [
      'Red — the ID selector raises specificity',
      'Blue — classes always beat IDs',
      'Whichever appears first in the file',
      'Browser default link color',
    ],
    correctIndex: 0,
    explanation:
      'Specificity: inline > IDs > classes/attributes/pseudo-classes > elements/pseudo-elements.',
  },
  {
    id: 'css-spec-important',
    track: 'css',
    difficulty: 'mid',
    topics: ['specificity', 'cascade'],
    scenario:
      'A teammate “fixes” overrides with `!important` everywhere. Main cascade risk?',
    choices: [
      'It escalates the arms race — later overrides need more `!important`/specificity hacks',
      '`!important` lowers specificity',
      '`!important` only works in inline styles',
      '`!important` disables the cascade entirely forever',
    ],
    correctIndex: 0,
    explanation:
      '`!important` changes layering; overuse makes maintenance painful.',
  },
  {
    id: 'css-cascade-layers',
    track: 'css',
    difficulty: 'senior',
    topics: ['cascade', 'new-features'],
    scenario:
      'You want third-party CSS to lose to your utilities without endless specificity wars. Modern feature?',
    choices: [
      '`@layer` cascade layers to control priority between bundles',
      '`z-index` on stylesheets',
      '`@media` replaces cascade',
      '`!important` is the only tool',
    ],
    correctIndex: 0,
    explanation:
      'Cascade layers let you order entire style origins/buckets deliberately.',
  },
  {
    id: 'css-cascade-order',
    track: 'css',
    difficulty: 'mid',
    topics: ['cascade'],
    scenario:
      'Two rules have identical specificity and importance. Which wins?',
    choices: [
      'The one that appears later in the cascade (source order)',
      'The shorter selector',
      'The one with more spaces',
      'Alphabetical property names',
    ],
    correctIndex: 0,
    explanation:
      'Equal specificity → later rule wins (within the same origin/layer rules).',
  },
  {
    id: 'css-inheritance',
    track: 'css',
    difficulty: 'junior',
    topics: ['cascade', 'inheritance'],
    scenario:
      '`color` inherits; `margin` does not. How do you force inheritance for a non-inherited property?',
    choices: [
      '`inherit` keyword on that property',
      '`unset` always inherits',
      '`initial` inherits from parent',
      'Inheritance cannot be forced',
    ],
    correctIndex: 0,
    explanation:
      '`inherit` takes the parent’s computed value; `initial`/`unset` behave differently.',
  },
  {
    id: 'css-unset-revert',
    track: 'css',
    difficulty: 'senior',
    topics: ['cascade', 'new-features'],
    scenario:
      'Difference between `unset` and `revert` at a high level?',
    choices: [
      '`unset` acts as inherit/initial depending on inheritance; `revert` rolls back toward user-agent/user origin rules',
      'They are identical aliases',
      '`revert` only works on animations',
      '`unset` means `!important`',
    ],
    correctIndex: 0,
    explanation:
      'These CSS-wide keywords reset values along different cascade paths.',
  },
  {
    id: 'css-specificity-attribute',
    track: 'css',
    difficulty: 'senior',
    topics: ['specificity'],
    scenario:
      'Does `[type="text"]` count like a class or like an element for specificity?',
    choices: [
      'Like a class (attribute selectors share that specificity bucket)',
      'Like an element',
      'Like an ID',
      'Zero specificity',
    ],
    correctIndex: 0,
    explanation:
      'Classes, attributes, and pseudo-classes share the same specificity column.',
  },
  {
    id: 'css-specificity-pseudo-element',
    track: 'css',
    difficulty: 'junior',
    topics: ['specificity'],
    scenario:
      '`div::before` — `::before` contributes to which specificity bucket?',
    choices: [
      'Type/pseudo-element column (same as elements)',
      'ID column',
      'Class column',
      'Inline style column',
    ],
    correctIndex: 0,
    explanation:
      'Pseudo-elements count with type selectors for specificity.',
  },
  {
    id: 'css-where-specificity',
    track: 'css',
    difficulty: 'junior',
    topics: ['specificity', 'new-features'],
    scenario:
      'Why use `:where(.btn)` in a design system?',
    choices: [
      '`:where()` has zero specificity, making overrides easier',
      '`:where()` maximizes specificity',
      '`:where()` disables the rule',
      '`:where()` is only for animations',
    ],
    correctIndex: 0,
    explanation:
      'Zero-specificity `:where()` keeps base styles easy to override; `:is()` keeps specificity of its most specific argument.',
  },
  {
    id: 'css-is-specificity',
    track: 'css',
    difficulty: 'mid',
    topics: ['specificity', 'new-features'],
    scenario:
      '`:is(h1, #title)` specificity equals what?',
    choices: [
      'The specificity of its most specific argument (`#title`)',
      'Always zero',
      'Always one element',
      'Sum of all arguments doubled',
    ],
    correctIndex: 0,
    explanation:
      '`:is()` takes the specificity of its most specific selector list item.',
  },

  // —— Layout (flex/grid/flow) ——
  {
    id: 'css-flex-1',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout', 'flexbox'],
    scenario:
      '`flex: 1` on a child is commonly understood as?',
    choices: [
      'Shorthand allowing the item to grow/shrink from a zero/auto basis depending on browser expansion of the shorthand — typically grow to fill',
      'Fixed 1px width',
      'Disables flex formatting',
      'Sets `order: 1` only',
    ],
    correctIndex: 0,
    explanation:
      '`flex: 1` is the common “fill remaining space” idiom (`1 1 0` in modern expansions).',
  },
  {
    id: 'css-flex-wrap',
    track: 'css',
    difficulty: 'senior',
    topics: ['layout', 'flexbox'],
    scenario:
      'Flex items overflow the row instead of wrapping. Likely missing?',
    choices: [
      '`flex-wrap: wrap` (default is `nowrap`)',
      '`display: block` on the flex container',
      '`position: absolute` on all children',
      '`z-index: -1`',
    ],
    correctIndex: 0,
    explanation:
      'Flex containers don’t wrap unless you enable wrapping.',
  },
  {
    id: 'css-flex-gap',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout', 'flexbox'],
    scenario:
      'Preferable modern way to space flex children evenly without margin hacks?',
    choices: [
      '`gap` on the flex container',
      'Only adjacent sibling `+` margin selectors forever',
      '`<br>` between items',
      '`float: left` with clearfix',
    ],
    correctIndex: 0,
    explanation:
      '`gap` is the clean spacing tool for flex and grid.',
  },
  {
    id: 'css-grid-template',
    track: 'css',
    difficulty: 'junior',
    topics: ['layout', 'grid'],
    scenario:
      'Two columns: sidebar 240px, main fills the rest. Idiomatic grid?',
    choices: [
      '`grid-template-columns: 240px 1fr`',
      '`grid-template-columns: 240px 240px` only',
      '`float: left` is required for grid',
      '`columns: 2` creates CSS Grid tracks',
    ],
    correctIndex: 0,
    explanation:
      '`fr` distributes remaining free space among tracks.',
  },
  {
    id: 'css-grid-minmax',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout', 'grid'],
    scenario:
      'Responsive card grid without media queries — common pattern?',
    choices: [
      '`grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`',
      'Only floated cards',
      '`width: 33%` on each card forever',
      'Absolute positioning each card',
    ],
    correctIndex: 0,
    explanation:
      '`auto-fit`/`minmax` creates fluid responsive grids.',
  },
  {
    id: 'css-grid-vs-flex',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout'],
    scenario:
      'When is Grid usually a better fit than Flexbox?',
    choices: [
      'Two-dimensional alignment of rows and columns together',
      'Only one-dimensional toolbars',
      'Grid cannot do two dimensions',
      'Flex is always better for page layout',
    ],
    correctIndex: 0,
    explanation:
      'Flex shines in 1D; Grid shines when you control rows and columns.',
  },
  {
    id: 'css-layout-bfc',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout', 'box-model'],
    scenario:
      'A parent collapses around floated children (height 0). Classic fix creating a BFC?',
    choices: [
      '`overflow: auto/hidden`, `display: flow-root`, or clearfix techniques',
      '`z-index: 1` on the parent',
      '`color: inherit`',
      '`letter-spacing`',
    ],
    correctIndex: 0,
    explanation:
      'Block formatting contexts contain floats; `flow-root` is a modern clear purpose.',
  },
  {
    id: 'css-layout-center',
    track: 'css',
    difficulty: 'senior',
    topics: ['layout', 'flexbox'],
    scenario:
      'Center a single child both horizontally and vertically in a full viewport section?',
    choices: [
      'Flex/grid on the container with `place-items: center` / `justify/align center`',
      'Only `text-align` for vertical centering of blocks',
      '`vertical-align: middle` on a block container alone',
      'Negative margins guessed by eye only',
    ],
    correctIndex: 0,
    explanation:
      'Flex/grid centering is the modern reliable approach.',
  },
  {
    id: 'css-layout-holy-grail',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout', 'grid'],
    scenario:
      'Header/footer + two sidebars + main (“holy grail”) is most straightforward today with?',
    choices: [
      'CSS Grid template areas/rows/columns',
      'Only nested tables',
      'Only absolute sidebars',
      'Framesets',
    ],
    correctIndex: 0,
    explanation:
      'Grid template areas express full-page regions cleanly.',
  },
  {
    id: 'css-subgrid',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout', 'grid', 'new-features'],
    scenario:
      'Nested cards should align to the parent grid’s columns. Feature?',
    choices: [
      '`subgrid` for nested grid tracks to adopt parent tracks',
      '`display: contents` always creates subgrid',
      'Flex `gap` is subgrid',
      'Subgrid is a JavaScript API',
    ],
    correctIndex: 0,
    explanation:
      'Subgrid lets descendants participate in ancestor grid tracks.',
  },

  // —— Positioning ——
  {
    id: 'css-pos-relative-absolute',
    track: 'css',
    difficulty: 'senior',
    topics: ['positioning'],
    scenario:
      'An absolutely positioned badge is placed relative to a card. What must the card establish?',
    choices: [
      'A positioned ancestor (`position` not `static`) — commonly `relative`',
      '`display: flex` alone always becomes the containing block for absolute',
      '`float: left`',
      '`z-index` without positioning',
    ],
    correctIndex: 0,
    explanation:
      'Absolute looks up the containing block from a positioned/transform/etc. ancestor.',
  },
  {
    id: 'css-pos-fixed',
    track: 'css',
    difficulty: 'junior',
    topics: ['positioning'],
    scenario:
      '`position: fixed` sticks to the viewport unless what transforms the containing block?',
    choices: [
      'A transform/filter/perspective (and some other properties) on an ancestor can make fixed act like absolute',
      'Fixed never cares about ancestors',
      '`opacity: 1` always traps fixed',
      '`color` changes containing blocks',
    ],
    correctIndex: 0,
    explanation:
      'Certain properties create containing blocks that “trap” fixed elements.',
  },
  {
    id: 'css-pos-sticky',
    track: 'css',
    difficulty: 'mid',
    topics: ['positioning'],
    scenario:
      '`position: sticky` header doesn’t stick. Common causes?',
    choices: [
      'Missing sticky inset (`top`), overflow hidden on an ancestor, or not enough scrollable room',
      'Sticky requires JavaScript always',
      'Sticky only works on `<html>`',
      '`z-index: auto` disables sticky',
    ],
    correctIndex: 0,
    explanation:
      'Sticky needs an inset threshold and non-clipping ancestors in the scroll chain.',
  },
  {
    id: 'css-pos-static',
    track: 'css',
    difficulty: 'senior',
    topics: ['positioning'],
    scenario:
      '`top`/`left` on a `position: static` element do what?',
    choices: [
      'Nothing meaningful — static ignores offsets',
      'Offsets the element by those values',
      'Creates a stacking context',
      'Converts it to absolute',
    ],
    correctIndex: 0,
    explanation:
      'Offsets apply to non-static positioning schemes.',
  },
  {
    id: 'css-pos-inset',
    track: 'css',
    difficulty: 'mid',
    topics: ['positioning', 'new-features'],
    scenario:
      'Shorthand for `top/right/bottom/left`?',
    choices: [
      '`inset`',
      '`place-self`',
      '`offset-path`',
      '`inset-block` is invalid always',
    ],
    correctIndex: 0,
    explanation:
      '`inset` sets physical offsets; logical `inset-block/inline` also exist.',
  },
  {
    id: 'css-pos-absolute-fill',
    track: 'css',
    difficulty: 'senior',
    topics: ['positioning'],
    scenario:
      'Stretch an absolute overlay to cover a relative parent?',
    choices: [
      '`inset: 0` (or top/right/bottom/left: 0) with absolute positioning',
      '`width: 100vw` always matches the parent',
      '`float: cover`',
      '`object-fit` on a div',
    ],
    correctIndex: 0,
    explanation:
      'Zero insets stretch absolute boxes to the padding box of the containing block.',
  },

  // —— z-index ——
  {
    id: 'css-z-stacking-context',
    track: 'css',
    difficulty: 'junior',
    topics: ['z-index', 'positioning'],
    scenario:
      'A child with `z-index: 9999` still paints under a sibling parent’s descendant. Likely reason?',
    choices: [
      'It’s trapped in a lower stacking context created by an ancestor',
      'z-index only works with `float`',
      'Higher numbers always escape any context',
      'z-index requires `!important`',
    ],
    correctIndex: 0,
    explanation:
      'z-index compares within stacking contexts; ancestors can isolate whole trees.',
  },
  {
    id: 'css-z-creates-context',
    track: 'css',
    difficulty: 'senior',
    topics: ['z-index'],
    scenario:
      'Which commonly creates a new stacking context?',
    choices: [
      'Positioned element with z-index not auto, `opacity < 1`, `transform`, `filter`, etc.',
      'Only `margin`',
      'Only `font-size`',
      'Only `direction: rtl`',
    ],
    correctIndex: 0,
    explanation:
      'Many properties form stacking contexts; know the common ones for debugging.',
  },
  {
    id: 'css-z-auto',
    track: 'css',
    difficulty: 'mid',
    topics: ['z-index'],
    scenario:
      '`z-index` on a non-positioned flex item — can it apply?',
    choices: [
      'Yes — flex/grid items can use z-index even without explicit position in modern CSS',
      'Never without `position: absolute`',
      'Only on `<html>`',
      'z-index is deprecated',
    ],
    correctIndex: 0,
    explanation:
      'Flex and grid items participate in z-index without being positioned.',
  },
  {
    id: 'css-z-isolation',
    track: 'css',
    difficulty: 'senior',
    topics: ['z-index', 'new-features'],
    scenario:
      'You want a component root to form a stacking context without opacity tricks. Property?',
    choices: [
      '`isolation: isolate`',
      '`z-index: isolate`',
      '`stack: new`',
      '`context: create`',
    ],
    correctIndex: 0,
    explanation:
      '`isolation: isolate` creates a stacking context cleanly.',
  },
  {
    id: 'css-z-modal',
    track: 'css',
    difficulty: 'junior',
    topics: ['z-index', 'positioning'],
    scenario:
      'Modal overlays fight dropdowns across the app. Architectural CSS approach?',
    choices: [
      'Define stacking layers (e.g. via layers/tokens or consistent context roots) instead of random 99999',
      'Always use `z-index: 999999` everywhere',
      'Disable stacking contexts',
      'Put all modals in `position: static`',
    ],
    correctIndex: 0,
    explanation:
      'A deliberate stacking scale beats magic numbers.',
  },

  // —— Units ——
  {
    id: 'css-units-em-rem',
    track: 'css',
    difficulty: 'mid',
    topics: ['units'],
    scenario:
      'Difference between `em` and `rem`?',
    choices: [
      '`em` is relative to the element’s font-size (can compound); `rem` is relative to the root font-size',
      'They are identical',
      '`rem` compounds per nested element more than `em`',
      '`em` is always 16px',
    ],
    correctIndex: 0,
    explanation:
      'Prefer `rem` for consistent scaling; `em` for local component scaling.',
  },
  {
    id: 'css-units-vh-dvh',
    track: 'css',
    difficulty: 'junior',
    topics: ['units', 'new-features'],
    scenario:
      'Mobile browser chrome makes `100vh` sections jump. Newer units?',
    choices: [
      '`dvh`/`svh`/`lvh` dynamic/small/large viewport units',
      'Only `px` works on mobile',
      '`vmin` fixes browser chrome',
      '`ex` units track browser UI',
    ],
    correctIndex: 0,
    explanation:
      'Viewport unit variants address mobile UI chrome instability.',
  },
  {
    id: 'css-units-ch',
    track: 'css',
    difficulty: 'junior',
    topics: ['units'],
    scenario:
      'A readable measure for paragraph `max-width` often uses which unit?',
    choices: [
      '`ch` (width of the “0” character) e.g. `max-width: 65ch`',
      '`hz`',
      '`deg`',
      '`s`',
    ],
    correctIndex: 0,
    explanation:
      '`ch` approximates character measure for line length.',
  },
  {
    id: 'css-units-percent-height',
    track: 'css',
    difficulty: 'mid',
    topics: ['units', 'auto-height'],
    scenario:
      '`height: 100%` on a child fails to fill the viewport. Common reason?',
    choices: [
      'Percentage height needs a definite height on the containing block — auto height parents don’t provide one',
      'Percentages never work for height',
      '`100%` means 100px',
      'Only `vh` is legal for height',
    ],
    correctIndex: 0,
    explanation:
      'Percent heights resolve against definite containing block sizes.',
  },
  {
    id: 'css-units-vmin',
    track: 'css',
    difficulty: 'junior',
    topics: ['units'],
    scenario:
      '`vmin` is?',
    choices: [
      'The smaller of `vw` and `vh`',
      'The larger of `vw` and `vh`',
      'Always `1%` of root font',
      'A time unit',
    ],
    correctIndex: 0,
    explanation:
      '`vmin`/`vmax` pick min/max of the viewport dimensions.',
  },
  {
    id: 'css-units-cq',
    track: 'css',
    difficulty: 'mid',
    topics: ['units', 'new-features'],
    scenario:
      'Container query length units like `cqi`/`cqb` relate to what?',
    choices: [
      'The query container’s size, not the viewport',
      'The root font only',
      'Device DPI exclusively',
      'Animation duration',
    ],
    correctIndex: 0,
    explanation:
      'Container query units scale components from their container.',
  },
  {
    id: 'css-units-fr',
    track: 'css',
    difficulty: 'mid',
    topics: ['units', 'grid'],
    scenario:
      'What does `1fr` mean in CSS Grid?',
    choices: [
      'A fraction of available free space in the grid container',
      'Exactly 1 rem',
      '1 frame of animation',
      '1% of the viewport always',
    ],
    correctIndex: 0,
    explanation:
      '`fr` distributes leftover space among flexible tracks.',
  },
  {
    id: 'css-units-calc',
    track: 'css',
    difficulty: 'mid',
    topics: ['units'],
    scenario:
      '`width: calc(100% - 2rem)` is useful because?',
    choices: [
      'It mixes percentages and absolute lengths in one expression',
      '`calc` only works with colors',
      'You cannot subtract lengths otherwise ever',
      '`calc` disables responsiveness',
    ],
    correctIndex: 0,
    explanation:
      '`calc` enables mixed-unit arithmetic.',
  },

  // —— Auto-height issues ——
  {
    id: 'css-auto-height-percent',
    track: 'css',
    difficulty: 'mid',
    topics: ['auto-height', 'units'],
    scenario:
      'Parent height is `auto` based on content; child sets `height: 50%`. Result typically?',
    choices: [
      'Percentage may behave like `auto` because the parent’s height is indefinite',
      'Child becomes exactly half the viewport',
      'Parent becomes 50% of child (circular always resolved)',
      'CSS throws an error',
    ],
    correctIndex: 0,
    explanation:
      'Indefinite containing block heights make percentage heights fail to resolve as expected.',
  },
  {
    id: 'css-auto-height-abs',
    track: 'css',
    difficulty: 'junior',
    topics: ['auto-height', 'positioning'],
    scenario:
      'Absolutely positioned children don’t contribute to parent height. Parent collapses. Fix patterns?',
    choices: [
      'Don’t rely on abs children for flow height — use flow layout, grid/flex, or explicit sizes/aspect-ratio',
      'Absolute children always expand parents',
      '`z-index` adds height',
      '`visibility: hidden` children expand parents differently than absolute',
    ],
    correctIndex: 0,
    explanation:
      'Out-of-flow boxes don’t stretch the parent’s auto height.',
  },
  {
    id: 'css-auto-height-aspect',
    track: 'css',
    difficulty: 'mid',
    topics: ['auto-height', 'images'],
    scenario:
      'How do you reserve height for a responsive image before it loads (limit CLS)?',
    choices: [
      'Width/height attributes or CSS `aspect-ratio` (and modern `attr()` sizing patterns)',
      'Leave height auto with no intrinsic size hints',
      '`position: absolute` without inset',
      '`font-size: 0` on the image',
    ],
    correctIndex: 0,
    explanation:
      'Aspect ratio boxes reserve space before intrinsic media loads.',
  },
  {
    id: 'css-auto-height-flex-scroll',
    track: 'css',
    difficulty: 'junior',
    topics: ['auto-height', 'flexbox'],
    scenario:
      'A flex column: header fixed, body should scroll. Body won’t scroll and grows forever. Fix?',
    choices: [
      'Give the flex chain a bounded height (`min-height: 0` on the scrollpane, parent `height`/`flex` constraints)',
      'Only `overflow: visible` on the body',
      'Remove flex from the layout',
      '`height: auto` on every ancestor guarantees scrolling',
    ],
    correctIndex: 0,
    explanation:
      'Scrollable flex children need a definite remaining space and `min-height: 0` to allow shrinking.',
  },
  {
    id: 'css-auto-height-grid-1fr',
    track: 'css',
    difficulty: 'junior',
    topics: ['auto-height', 'grid'],
    scenario:
      'Grid row `1fr` doesn’t fill the screen. Often missing?',
    choices: [
      'An explicit height on the grid container (e.g. `min-height: 100%` / `100dvh`)',
      '`1fr` ignores container size always',
      '`fr` only works horizontally',
      'Grid cannot fill viewports',
    ],
    correctIndex: 0,
    explanation:
      '`fr` distributes free space — the container needs a definite size.',
  },
  {
    id: 'css-auto-height-line-clamp',
    track: 'css',
    difficulty: 'senior',
    topics: ['auto-height', 'overflow'],
    scenario:
      'Clamp a paragraph to 3 lines with ellipsis (common pattern)?',
    choices: [
      '`-webkit-line-clamp` with related display/box properties (or newer line-clamp)',
      '`height: 3em` alone always ellipsizes correctly',
      '`text-overflow` on multiline works without clamp',
      '`overflow: hidden` alone adds ellipsis',
    ],
    correctIndex: 0,
    explanation:
      'Line clamping is the established multiline ellipsis approach.',
  },
  {
    id: 'css-auto-height-img-parent',
    track: 'css',
    difficulty: 'mid',
    topics: ['auto-height', 'images'],
    scenario:
      'Parent wrapped around an image collapses in some float layouts. Why historically?',
    choices: [
      'Floats removed from flow — parents need containment/clearfix',
      'Images have zero intrinsic height always',
      'Parents ignore replaced elements',
      '`alt` text sets height',
    ],
    correctIndex: 0,
    explanation:
      'Float containment is a classic parent-height footgun.',
  },

  // —— Animations ——
  {
    id: 'css-anim-transform-opacity',
    track: 'css',
    difficulty: 'mid',
    topics: ['animations', 'performance'],
    scenario:
      'For smooth UI motion, which properties are generally safest to animate?',
    choices: [
      '`transform` and `opacity` (compositor-friendly more often)',
      '`top`/`left`/`width`/`height` as first choice always',
      '`margin` animations for 60fps layouts',
      '`display` toggles interpolate',
    ],
    correctIndex: 0,
    explanation:
      'Animating layout properties triggers style/layout/paint more often.',
  },
  {
    id: 'css-anim-will-change',
    track: 'css',
    difficulty: 'junior',
    topics: ['animations', 'performance'],
    scenario:
      '`will-change: transform` on hundreds of static cards — risk?',
    choices: [
      'Excessive memory/layer promotion — use sparingly and briefly',
      'It always reduces memory',
      'Required on all nodes',
      'Disables GPU',
    ],
    correctIndex: 0,
    explanation:
      '`will-change` is a hint that can be expensive if overused.',
  },
  {
    id: 'css-anim-keyframes',
    track: 'css',
    difficulty: 'junior',
    topics: ['animations'],
    scenario:
      'A looping spinner uses `@keyframes`. Which property attaches it?',
    choices: [
      '`animation` / `animation-name` + duration/easing/iteration',
      '`transition` alone creates keyframes',
      '`@media` runs keyframes',
      '`content` property',
    ],
    correctIndex: 0,
    explanation:
      'Keyframes define the timeline; `animation` applies them.',
  },
  {
    id: 'css-anim-transition-vs-animation',
    track: 'css',
    difficulty: 'mid',
    topics: ['animations'],
    scenario:
      'Hover color fade vs continuous loader — which tools?',
    choices: [
      'Transitions for A→B state changes; keyframe animations for sequences/loops',
      'Keyframes only for hover',
      'Transitions cannot interpolate colors',
      'They are identical',
    ],
    correctIndex: 0,
    explanation:
      'Pick transitions for simple state changes; animations for richer timelines.',
  },
  {
    id: 'css-anim-fill-mode',
    track: 'css',
    difficulty: 'senior',
    topics: ['animations'],
    scenario:
      'After a one-shot animation, the element jumps back. Which property keeps the final keyframe?',
    choices: [
      '`animation-fill-mode: forwards` (or `both`)',
      '`animation-direction: reverse`',
      '`transition-delay`',
      '`animation-play-state: paused` only',
    ],
    correctIndex: 0,
    explanation:
      'Fill mode controls styles before/after animation execution.',
  },
  {
    id: 'css-anim-prefers-reduced-motion',
    track: 'css',
    difficulty: 'senior',
    topics: ['animations', 'accessibility'],
    scenario:
      'How should motion-heavy CSS respect users?',
    choices: [
      'Gate/reduce animations under `prefers-reduced-motion`',
      'Ignore user preferences',
      'Only increase motion',
      'Use flashy strobing for attention',
    ],
    correctIndex: 0,
    explanation:
      'Reduced motion is an accessibility and UX requirement.',
  },
  {
    id: 'css-anim-compositor',
    track: 'css',
    difficulty: 'mid',
    topics: ['animations', 'performance'],
    scenario:
      'Animating `box-shadow` and `filter` heavily may still be costly because?',
    choices: [
      'They can trigger expensive paints even when they don’t reflow layout',
      'They never paint',
      'They only affect accessibility tree',
      'They run on the server',
    ],
    correctIndex: 0,
    explanation:
      'Not all non-layout properties are cheap; profile paint costs.',
  },
  {
    id: 'css-anim-gpu',
    track: 'css',
    difficulty: 'mid',
    topics: ['animations', 'performance'],
    scenario:
      'Why might `transform: translateZ(0)` historically “promote” layers (and why be careful)?',
    choices: [
      'It can create compositor layers — helpful sometimes, memory-heavy if abused',
      'It deletes the element',
      'It disables animations',
      'It is required for all text',
    ],
    correctIndex: 0,
    explanation:
      'Forced layerization is a double-edged performance hack.',
  },

  // —— Performance ——
  {
    id: 'css-perf-contain',
    track: 'css',
    difficulty: 'senior',
    topics: ['performance', 'new-features'],
    scenario:
      'Independent widgets cause style/layout work across the page. CSS containment helps how?',
    choices: [
      '`contain` / `content-visibility` limit how far browser work spreads',
      'Containment increases global layout always',
      '`contain: none` maximizes isolation',
      'Only JS can isolate layout',
    ],
    correctIndex: 0,
    explanation:
      'Containment tells the engine subtrees are independent.',
  },
  {
    id: 'css-perf-content-visibility',
    track: 'css',
    difficulty: 'junior',
    topics: ['performance', 'new-features'],
    scenario:
      'Long article with many offscreen sections — modern skip-rendering hint?',
    choices: [
      '`content-visibility: auto` with size containment/intrinsic size to limit CLS',
      '`display: none` on the whole article',
      '`opacity: 0.99`',
      '`font-display: optional` on sections',
    ],
    correctIndex: 0,
    explanation:
      '`content-visibility` can defer rendering of offscreen content.',
  },
  {
    id: 'css-perf-selector',
    track: 'css',
    difficulty: 'mid',
    topics: ['performance', 'cascade'],
    scenario:
      'Extremely deep selectors like `.a .b .c .d .e .f` across huge DOMs — concern?',
    choices: [
      'More style matching work — keep selectors flatter when possible',
      'Deeper selectors always paint faster',
      'Selector depth never matters',
      'Only ID selectors are slow',
    ],
    correctIndex: 0,
    explanation:
      'Complex selectors can add style recalc cost on large trees.',
  },
  {
    id: 'css-perf-critical',
    track: 'css',
    difficulty: 'senior',
    topics: ['performance'],
    scenario:
      'Huge CSS blocks first paint. Strategy?',
    choices: [
      'Critical CSS for above-the-fold; defer non-critical; split by route',
      'Put all CSS in blocking `@import` chains',
      'Load CSS after 10s timeout only',
      'Inline megabytes of unused rules in `<head>`',
    ],
    correctIndex: 0,
    explanation:
      'Reduce render-blocking CSS on the critical path.',
  },
  {
    id: 'css-perf-font-display',
    track: 'css',
    difficulty: 'mid',
    topics: ['performance', 'fonts'],
    scenario:
      'Custom fonts cause invisible text then a jump. Helpful declaration?',
    choices: [
      '`font-display: swap` (or optional) plus metric-adjusted fallbacks',
      '`font-display: auto` always eliminates CLS',
      'Avoid `preconnect` to font CDNs',
      'Load fonts via `eval`',
    ],
    correctIndex: 0,
    explanation:
      '`font-display` controls FOIT/FOUT behavior during font load.',
  },
  {
    id: 'css-perf-paint',
    track: 'css',
    difficulty: 'junior',
    topics: ['performance'],
    scenario:
      'Changing class on a root element restyles the whole app. Architecture tip?',
    choices: [
      'Narrow invalidation with smaller DOM/style scopes and avoid global thrashy selectors',
      'Prefer one class on `<body>` for every tiny tweak',
      'Use `!important` to speed paint',
      'Disable style recalculation in DevTools permanently',
    ],
    correctIndex: 0,
    explanation:
      'Minimize how much of the tree must be restyled for a change.',
  },
  {
    id: 'css-perf-images-css',
    track: 'css',
    difficulty: 'junior',
    topics: ['performance', 'images'],
    scenario:
      'CSS `background-image` for a critical LCP hero — downside vs `<img>`?',
    choices: [
      'Harder to prioritize/preload/alt; `<img>` often better for LCP candidates',
      'Background images always outperform `<img>` for LCP',
      'Background images have built-in `srcset`',
      'Background images are in the accessibility tree as images by default',
    ],
    correctIndex: 0,
    explanation:
      'Content images usually belong in `<img>` for performance and a11y controls.',
  },

  // —— Images ——
  {
    id: 'css-img-object-fit',
    track: 'css',
    difficulty: 'senior',
    topics: ['images'],
    scenario:
      'An image must cover a fixed box without distortion, cropping overflow. Property?',
    choices: [
      '`object-fit: cover` (with sized replaced element)',
      '`background-size` on `<img>`',
      '`object-fit: fill` never crops',
      '`image-rendering: cover`',
    ],
    correctIndex: 0,
    explanation:
      '`object-fit` controls how replaced content fits its box.',
  },
  {
    id: 'css-img-object-position',
    track: 'css',
    difficulty: 'junior',
    topics: ['images'],
    scenario:
      'Covered image crops faces at the top. Adjust focal point with?',
    choices: [
      '`object-position`',
      '`background-clip` on img',
      '`align-content` on img',
      '`flex-basis`',
    ],
    correctIndex: 0,
    explanation:
      '`object-position` anchors which part remains visible when fitting.',
  },
  {
    id: 'css-img-aspect-ratio',
    track: 'css',
    difficulty: 'mid',
    topics: ['images', 'new-features'],
    scenario:
      'Modern property replacing many padding-hack aspect boxes?',
    choices: [
      '`aspect-ratio`',
      '`image-ratio`',
      '`size-adjust` on images only',
      '`ratio-box`',
    ],
    correctIndex: 0,
    explanation:
      '`aspect-ratio` reserves proportional boxes natively.',
  },
  {
    id: 'css-img-responsive',
    track: 'css',
    difficulty: 'mid',
    topics: ['images'],
    scenario:
      '`max-width: 100%; height: auto` on images helps how?',
    choices: [
      'Prevents overflow while preserving intrinsic aspect ratio',
      'Forces 100vw always',
      'Crops with object-fit automatically',
      'Disables intrinsic size',
    ],
    correctIndex: 0,
    explanation:
      'Classic responsive image rule for fluid layouts.',
  },
  {
    id: 'css-img-decoding',
    track: 'css',
    difficulty: 'junior',
    topics: ['images', 'performance'],
    scenario:
      '`decoding="async"` on `<img>` hints what?',
    choices: [
      'Prefer non-blocking decode off the critical path when possible',
      'Disables the image',
      'Forces synchronous decode always',
      'Converts to CSS background',
    ],
    correctIndex: 0,
    explanation:
      'Async decoding can reduce main-thread jank for images.',
  },
  {
    id: 'css-img-srcset-css',
    track: 'css',
    difficulty: 'mid',
    topics: ['images'],
    scenario:
      'Can CSS alone replace `srcset` for art direction?',
    choices: [
      'Not fully — use `<picture>`/`srcset` for resolution/art direction; CSS handles display sizing',
      'Yes, `image-set()` covers all art direction cases alone',
      'CSS `content: url()` is the standard responsive hero approach for a11y',
      'Media queries download only the smallest image declared in CSS automatically always',
    ],
    correctIndex: 0,
    explanation:
      '`image-set()` helps some cases; HTML responsive images remain primary for content.',
  },
  {
    id: 'css-img-filter-cost',
    track: 'css',
    difficulty: 'senior',
    topics: ['images', 'performance'],
    scenario:
      'Live `filter: blur(20px)` on a huge scrolling image gallery — concern?',
    choices: [
      'Filters can be paint-expensive — prefer pre-blurred assets when possible',
      'Filters are free',
      'Blur improves scroll performance',
      'Filters run on the server automatically',
    ],
    correctIndex: 0,
    explanation:
      'Heavy filters on large layers cost GPU/CPU paint time.',
  },

  // —— New features ——
  {
    id: 'css-new-container-queries',
    track: 'css',
    difficulty: 'mid',
    topics: ['new-features', 'layout'],
    scenario:
      'A card should switch layout based on its container width, not the viewport. Feature?',
    choices: [
      'Container queries (`@container`) after establishing a `container-type`',
      'Only `@media` can ever respond to width',
      'Container queries require JavaScript',
      '`resize: both` replaces container queries',
    ],
    correctIndex: 0,
    explanation:
      'Container queries enable component-level responsiveness.',
  },
  {
    id: 'css-new-has',
    track: 'css',
    difficulty: 'junior',
    topics: ['new-features', 'cascade'],
    scenario:
      'Style a form label when its input is invalid without JS. Selector family?',
    choices: [
      '`:has()` (e.g. `label:has(input:invalid)`)',
      'Parent selectors never exist',
      'Only `:focus-within` covers invalid',
      '`:has` is a Grid property',
    ],
    correctIndex: 0,
    explanation:
      '`:has()` enables parent/ancestor styling based on descendants.',
  },
  {
    id: 'css-new-color-mix',
    track: 'css',
    difficulty: 'senior',
    topics: ['new-features'],
    scenario:
      'Create a hover color 20% toward white from a token without precomputing hex?',
    choices: [
      '`color-mix(in srgb, var(--brand) 80%, white)` (or similar)',
      'Only Sass can mix colors',
      '`mix-blend-mode` changes stylesheet tokens',
      '`filter: white(20%)`',
    ],
    correctIndex: 0,
    explanation:
      '`color-mix()` blends colors in specified color spaces.',
  },
  {
    id: 'css-new-oklch',
    track: 'css',
    difficulty: 'mid',
    topics: ['new-features'],
    scenario:
      'Why are teams moving brand tokens toward `oklch()`?',
    choices: [
      'Perceptually more uniform lightness/chroma for ramps and dark mode',
      'oklch is smaller on the wire than hex always',
      'oklch disables accessibility checks',
      'oklch only works in print',
    ],
    correctIndex: 0,
    explanation:
      'Modern color spaces improve perceptual consistency of design tokens.',
  },
  {
    id: 'css-new-nesting',
    track: 'css',
    difficulty: 'junior',
    topics: ['new-features'],
    scenario:
      'Native CSS nesting allows what?',
    choices: [
      'Writing nested rules similar to preprocessors, now in plain CSS',
      'Only nesting `@media` forever — no style rules',
      'Nesting JavaScript in CSS',
      'Disabling specificity',
    ],
    correctIndex: 0,
    explanation:
      'CSS nesting reduces reliance on preprocessors for structure.',
  },
  {
    id: 'css-new-scope',
    track: 'css',
    difficulty: 'junior',
    topics: ['new-features'],
    scenario:
      '`@scope` helps with?',
    choices: [
      'Scoping selectors to a subtree boundary to reduce leakage',
      'Creating stacking contexts only',
      'Replacing HTML modules',
      'Enforcing TypeScript types',
    ],
    correctIndex: 0,
    explanation:
      '`@scope` aims at locally scoped styling without shadow DOM.',
  },
  {
    id: 'css-new-scroll-driven',
    track: 'css',
    difficulty: 'senior',
    topics: ['new-features', 'animations'],
    scenario:
      'Animate progress tied to scroll without JS scroll listeners — emerging approach?',
    choices: [
      'Scroll-driven animations / timeline features in modern CSS',
      'Only `position: sticky` can do that',
      'CSS cannot respond to scroll ever',
      '`scroll-behavior: smooth` creates keyframes',
    ],
    correctIndex: 0,
    explanation:
      'Scroll timelines connect animation progress to scroll position.',
  },
  {
    id: 'css-new-anchor',
    track: 'css',
    difficulty: 'senior',
    topics: ['new-features', 'positioning'],
    scenario:
      'Position a tooltip relative to a trigger without JS measurement — developing feature set?',
    choices: [
      'CSS anchor positioning',
      'Only absolute + magic numbers',
      '`z-index` anchoring',
      '`float: tooltip`',
    ],
    correctIndex: 0,
    explanation:
      'Anchor positioning targets declarative tethered UI.',
  },
  {
    id: 'css-new-logical',
    track: 'css',
    difficulty: 'senior',
    topics: ['new-features', 'units'],
    scenario:
      'For RTL-friendly spacing, prefer `margin-inline-start` over `margin-left` because?',
    choices: [
      'Logical properties follow writing mode/direction instead of physical left/right',
      'Logical properties are slower always',
      'Physical properties support RTL better',
      'Logical properties ignore direction',
    ],
    correctIndex: 0,
    explanation:
      'Logical properties make layouts writing-mode aware.',
  },
  {
    id: 'css-new-popover',
    track: 'css',
    difficulty: 'junior',
    topics: ['new-features'],
    scenario:
      'Top-layer UI like popovers gaining native HTML/CSS support relates to?',
    choices: [
      'Popover API / top layer concepts reducing custom modal stacking hacks',
      '`z-index: popover` keyword in CSS2',
      'Only Flash popovers',
      '`alert()` styling',
    ],
    correctIndex: 0,
    explanation:
      'Top layer / popover reduce bespoke stacking and dismiss logic.',
  },

  // —— Mixed practical ——
  {
    id: 'css-display-contents',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout'],
    scenario:
      '`display: contents` on a wrapper makes children participate in the parent’s layout as if the wrapper box disappeared. Caveat?',
    choices: [
      'Accessibility/box tree quirks — the element’s box is gone; test a11y carefully',
      'It always improves a11y',
      'It creates a stacking context always',
      'It is identical to `display: none`',
    ],
    correctIndex: 0,
    explanation:
      '`contents` is powerful for layout but historically had a11y pitfalls — verify.',
  },
  {
    id: 'css-gap-vs-margin',
    track: 'css',
    difficulty: 'junior',
    topics: ['layout'],
    scenario:
      'Why prefer `gap` over margins for list spacing in flex/grid?',
    choices: [
      'Gap spaces between items without collapsing edge margins or first/last hacks',
      'Gap collapses like margins',
      'Gap only works in tables',
      'Margins cannot space flex items at all',
    ],
    correctIndex: 0,
    explanation:
      'Gap is designed for inter-item spacing in formatting contexts that support it.',
  },
  {
    id: 'css-overflow-anchor',
    track: 'css',
    difficulty: 'junior',
    topics: ['performance', 'overflow'],
    scenario:
      'Chat inserts messages above and the scroll jumps. Related browser feature?',
    choices: [
      'Scroll anchoring (`overflow-anchor`) mitigates jumpiness from DOM insertions',
      '`scroll-behavior: smooth` fixes insertion jumps always',
      '`position: sticky` anchors chat',
      '`z-index` stabilizes scroll',
    ],
    correctIndex: 0,
    explanation:
      'Scroll anchoring reduces content jump when nodes are inserted above the viewport.',
  },
  {
    id: 'css-print',
    track: 'css',
    difficulty: 'junior',
    topics: ['cascade'],
    scenario:
      'Hide navigation when printing?',
    choices: [
      '`@media print { nav { display: none } }`',
      '`@media screen` only',
      'Print CSS is impossible',
      '`z-index: -999` hides from printers reliably',
    ],
    correctIndex: 0,
    explanation:
      'Print media queries tailor styles for paper/PDF.',
  },
  {
    id: 'css-specificity-inline',
    track: 'css',
    difficulty: 'junior',
    topics: ['specificity'],
    scenario:
      'An inline `style=""` beats a `#id` rule (same importance). Why?',
    choices: [
      'Inline styles have higher specificity than IDs',
      'IDs always beat inline',
      'Inline styles are ignored',
      'Only `!important` in stylesheets beats inline without `!important`',
    ],
    correctIndex: 0,
    explanation:
      'Inline style attribute specificity exceeds IDs; `!important` rules still complicate this.',
  },
  {
    id: 'css-box-shadow-layout',
    track: 'css',
    difficulty: 'mid',
    topics: ['box-model'],
    scenario:
      'Does `box-shadow` increase layout width like border?',
    choices: [
      'No — shadows don’t affect layout box size (they may paint outside)',
      'Yes — always adds to offsetWidth identically to border',
      'Only inset shadows affect flow',
      'Shadows collapse margins',
    ],
    correctIndex: 0,
    explanation:
      'Shadows are visual; they don’t change the box model dimensions.',
  },
  {
    id: 'css-grid-implicit',
    track: 'css',
    difficulty: 'senior',
    topics: ['layout', 'grid'],
    scenario:
      'More items than defined tracks — grid creates what?',
    choices: [
      'Implicit tracks (sized via `grid-auto-*`)',
      'An error',
      'Floats the overflow',
      'Hides overflow items always',
    ],
    correctIndex: 0,
    explanation:
      'Implicit rows/columns hold extra items.',
  },
  {
    id: 'css-flex-order',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout', 'flexbox', 'accessibility'],
    scenario:
      'Using `order` to visually rearrange flex items — a11y concern?',
    choices: [
      'DOM/focus order may not match visual order — avoid for meaningful sequences',
      'Order always updates tab order automatically in all browsers historically',
      'Order is required for a11y',
      'Order only affects print',
    ],
    correctIndex: 0,
    explanation:
      'Visual reorder without DOM reorder confuses keyboard/AT users.',
  },
  {
    id: 'css-position-sticky-table',
    track: 'css',
    difficulty: 'mid',
    topics: ['positioning'],
    scenario:
      'Sticky table headers sometimes fail because?',
    choices: [
      'Overflow/scrolling setup on table wrappers and browser table layout quirks',
      'Sticky cannot apply to `th` in any browser',
      '`position: sticky` requires JS for tables always',
      'Tables ignore `top`',
    ],
    correctIndex: 0,
    explanation:
      'Sticky table headers need careful overflow ancestors and supported table display values.',
  },
  {
    id: 'css-z-transform-trap',
    track: 'css',
    difficulty: 'junior',
    topics: ['z-index', 'positioning'],
    scenario:
      'A dropdown inside a `transform: translateZ(0)` card cannot escape over a neighboring card. Why?',
    choices: [
      'Transform creates a containing/stacking context that traps the dropdown’s layering',
      'Dropdowns cannot use absolute positioning',
      'z-index stops working on the web',
      'Only opacity traps dropdowns',
    ],
    correctIndex: 0,
    explanation:
      'Transformed ancestors commonly trap fixed/absolute stacking expectations.',
  },
  {
    id: 'css-box-padding-percent',
    track: 'css',
    difficulty: 'mid',
    topics: ['box-model', 'units'],
    scenario:
      'Historically, percentage `padding-top` on a block resolved against which axis of the containing block?',
    choices: [
      'The containing block’s **width** (for both horizontal and vertical padding percentages in classic CSS)',
      'Always the containing block’s height',
      'The viewport height only',
      'The root font size only',
    ],
    correctIndex: 0,
    explanation:
      'Classic percentage padding/margin vertical values resolve against width — hence the old aspect-ratio padding hack.',
  },
  {
    id: 'css-cascade-origin',
    track: 'css',
    difficulty: 'senior',
    topics: ['cascade'],
    scenario:
      'Author styles lose to a user `!important` style. Which cascade concept explains that?',
    choices: [
      'Origin and importance layers — user `!important` outranks normal author rules',
      'IDs always beat user styles',
      'Author origin always wins',
      'Importance is ignored for users',
    ],
    correctIndex: 0,
    explanation:
      'Cascade sorts by origin/importance before specificity comparisons within a layer.',
  },
  {
    id: 'css-layout-masonry',
    track: 'css',
    difficulty: 'mid',
    topics: ['layout', 'new-features'],
    scenario:
      'Pinterest-like uneven-height columns without a JS library — CSS direction being standardized?',
    choices: [
      'Masonry / grid masonry layout features (support varies; often still polyfilled)',
      '`float: masonry`',
      '`display: pinterest`',
      'Only Flexbox `wrap-reverse` creates true masonry packing',
    ],
    correctIndex: 0,
    explanation:
      'Masonry packing is an emerging CSS layout capability; check current browser support.',
  },
  {
    id: 'css-anim-timeline-range',
    track: 'css',
    difficulty: 'mid',
    topics: ['animations', 'new-features'],
    scenario:
      'With scroll-driven animations, what does tying an animation to a scroll timeline enable?',
    choices: [
      'Animation progress follows scroll position instead of wall-clock time',
      'Animations pause the network stack',
      'Keyframes become media queries',
      'Transitions replace `@keyframes` entirely',
    ],
    correctIndex: 0,
    explanation:
      'Scroll timelines map scroll progress to animation progress without JS listeners.',
  },
];
