# Changelog

All notable changes to `@a4ui/core` are documented here. This project adheres to
[Semantic Versioning](https://semver.org/) (pre-1.0: `minor` may include behavior
changes, `patch` for fixes).

## [Unreleased]

## [0.44.0] — 2026-12-01

### Added

- `ShowMore` / `createShowMore`: a long list in batches with a "Show N more · Show all" footer (`data-testid="show-more"`). `batch` (default `SHOW_MORE_BATCH` = 20, `SHOW_MORE_SHORT_BATCH` = 3), `resetOn` (back to the first batch when a filter changes), `pin` (rows first) and the page-session registry `markRecent(id)` / `isRecent(id)` so what was just created is never hidden past a batch. Strings via `labels` (or `noun` for the default summary), `buttonClass` for touch targets and `summaryClass` for the count. `<ShowMore virtualize={{ estimateSize, class, threshold? }}>` renders through `VirtualList` once more than `threshold` (default 100) rows are shown, so "Show all" never mounts hundreds of rows.
- `VirtualList` `measure`: rows of varying height are measured once rendered (`estimateSize` is the first guess) instead of being given a fixed height.

## [0.43.1] — 2026-11-30

### Fixed

- `Select` keeps its value when its options are re-rendered: a refetch whose `<For>` replaced every `<option>` dropped the chosen one and the native select fell back to the first option. The value is now re-applied whenever the rendered option nodes change (it also pre-selects reliably when the options arrive after the value).

## [0.43.0] — 2026-11-30

### Added

- `BarChart` negative values: in `single` mode bars below zero grow down from a zero baseline in `negativeTone` (default `destructive`); `grouped` draws them below the baseline in their series color. `stacked` stays positive-only. Charts with no negatives render exactly as before.

## [0.42.0] — 2026-11-30

### Added

- `Kanban` `renderEmpty(column)`: content shown inside a column with no cards.

## [0.41.0] — 2026-11-30

### Added

- `Kanban` `layout` prop: `'grid'` (new default, responsive: 1 column on phones, 2 from `md`, one per column up to 5 from `xl`) or `'scroll'` (the previous fixed-width row, now with scroll snapping).
- `Kanban` `renderCard`, `renderHeader` and `draggable` props; `KanbanCard<T>` gains optional `data`.

### Changed

- `Kanban` columns are now `<section aria-label>` regions and cards `<ul>`/`<li>` items. The default layout is the grid; pass `layout="scroll"` to keep the old behavior.

## [0.40.0] — 2026-11-25

### Added

- `ProductGrid` `stagger` prop: cells cascade in on mount (CSS, reduced-motion aware).
- `ToggleGroup`: the pressed segment is now a sliding thumb (honors calm mode / reduced motion).
- `Drawer` `aside` prop: optional side panel next to the content (widens the panel from `md`, stacks below on phones; inside the focus trap).
- `AreaChart`: `showGrid`, `valueFormat`, `maxXLabels`, `xLabelFormat`, `ariaLabel` and `empty` (a localizable empty state; empty `data` no longer renders a broken chart). `ChartXLabels` gains `max` / `format`.
- `DateField` / `DateRangePicker` `labels` prop (type `CalendarLabels`): localizable accessible names for the calendar's previous/next month and year buttons.
- `Toaster` `closeLabel` prop: localizable accessible name of each toast's close button.

## [0.39.1] — 2026-11-04

### Fixed

- `DonutChart` has an accessible name: its `role="img"` now reads each segment with
  its value and share, matching `PieChart`. It had no name before, which fails WCAG
  1.1.1 (axe `svg-img-alt`) on any page that uses the chart.

### Docs

- Lighthouse report and scores measured again on the redesigned home page
  (Performance 99, median of three desktop runs).

## [0.39.0] — 2026-11-03

### Added

- **Tailwind 4 support.** `@import '@a4ui/core/theme.css'` after
  `@import 'tailwindcss'` replaces the preset, the `content` globs and `styles.css`.
  It is generated from `preset.js` at build time and carries the tokens, glass
  surfaces, calm mode, the `light:` variant and the `@source` for the components.
  It also holds Tailwind 3's meaning for what Tailwind 4 changed (default border
  and ring, the shadow, radius and blur scales, the palette, line heights,
  placeholder, form control backgrounds, button cursor, `hover:` on touch screens,
  `space-*`, `divide-*`, `outline-none`, gradient interpolation, and the cascade between glass rules and utilities), so
  components look the same under both majors. This reaches consumer code using the
  same class names; see `INTEGRATIONS.md`. `examples/tailwind4` builds in CI.
- **Right-to-left support.** `DirectionProvider` (and `useDirection()`) wraps
  Kobalte's `I18nProvider` and sets `dir` on a `display: contents` wrapper.
  Overlays that render in `<body>` (Modal, Drawer, Popover, Dropdown, Tooltip,
  HoverCard, Command, Combobox, menus, the date/time pickers, Tour, ...) copy the
  provider's direction onto their portal container, so they render RTL too. The
  docs get an RTL switch on every example.
- `Drawer` accepts `side="start" | "end"` (follow the direction); `"left"` and
  `"right"` stay physical. `Sidebar` `side` accepts `"start" | "end"` and now
  defaults to `"start"`; `"left"` / `"right"` are aliases of `start` / `end`.
  `NavigationMenu`'s phone drawer uses `side="start"`, so its `data-side` is now
  `"start"` instead of `"left"`.

### Changed

- The `tailwindcss` peer range is now `^3.4.0 || ^4.0.0`, so installing Tailwind 4
  no longer gives a peer warning. The Tailwind 3 setup on Tailwind 4 is still
  unstyled without any error unless `@config` loads the preset, which now throws with
  the fix. The preset's behaviour on Tailwind 3 is unchanged.
- Physical Tailwind utilities (`ml-`, `pr-`, `left-`, `text-right`, `border-l`,
  `rounded-r`, ...) are now logical (`ms-`, `pe-`, `start-`, `text-end`,
  `border-s`, `rounded-e`) across `src/`. Left-to-right rendering is unchanged.
- Directional chevrons mirror under RTL; horizontal slide keyframes (toast,
  questionnaire, navigation menu, skeleton shimmer, drawer) use `--dir-x`;
  `Carousel`, `Splitter`, `Rating`, `CategoryStrip`, `EmojiPicker` and `Lightbox`
  swap their horizontal arrow keys, drag and layout under RTL; tree indentation
  uses `padding-inline-start`.
- Code blocks (`Snippet`, `CodeEditor`, `DiffViewer`) stay left-to-right inside
  an RTL page.

### Fixed

- **Glass surfaces had no blur in Chromium when minified with Vite 8.** The preset emitted
  `backdrop-filter` before `-webkit-backdrop-filter`, and the minifier kept only the prefixed one.
  The order is now swapped, and `test:package` checks it through the real minifier.
- `Sparkline` no longer exposes an unnamed `role="img"`: pass the new `label` prop to name it, otherwise it is hidden from assistive tech as decoration.
- `SidebarMenuBadge` and the `warning` `Badge` in light mode now reach WCAG AA contrast.
- `KpiBlock`: the delta badge wraps under the value instead of overflowing a narrow card.

## [0.38.1] — 2026-10-31

### Fixed

- `Modal`, `Drawer`, `Command`, `Image` (preview) and the phone `Sidebar` drawer
  now render `role="dialog"`. They rendered `role="alertdialog"`, which screen
  readers announce as an urgent alert. Kobalte builds `AlertDialog` with
  `Object.assign` on the same function as `Dialog`, so once both modules were
  loaded, `Dialog.Content` became the alert-dialog content. a4ui now uses
  Kobalte's named exports (`Root`, `Content`, ...), which load order does not
  affect. `AlertDialog` keeps `role="alertdialog"` (#118).

## [0.38.0] — 2026-10-31

### Added

- **Page sections** — nine marketing-page blocks driven entirely by plain data
  props (strings, enums, arrays of plain objects; no required JSX), so a page can
  be described as a list of blocks: `SiteNav` (brand, links, CTA, phone disclosure
  menu), `Hero` (`center`/`split` layout, `aurora`/`image`/`none` background),
  `FeatureGrid`, `Testimonials` (`grid`/`marquee`), `Faq`, `CtaBanner`,
  `ContactSection` (native POST to a URL or `mailto:`, or `onSubmit`),
  `SiteFooter` (link columns, social icons) and `TeamGrid`. New `Sections` docs
  group and a "Business site" example built only from these blocks plus
  `PricingTable` and `LogoWall`.
- **`Item`** — composable row primitive: `ItemMedia` (icon tile / image / custom),
  `ItemContent` with `ItemTitle` + `ItemDescription`, trailing `ItemActions`, and
  full-width `ItemHeader`/`ItemFooter`; `ItemGroup` + `ItemSeparator` to stack them.
  Variants `default`/`outline`/`muted`, sizes `default`/`sm`/`xs`; `href` or
  `onClick` turns the whole row into one link/button.
- **`ScrollArea`** — native scroll container with thin, token-tinted scrollbars,
  keyboard-focusable, exposed as a named region when given a `label`.
  `orientation` `vertical` (default) / `horizontal` / `both`.
- **`Drawer`** — `side` prop: `right` (default), `left`, `top`, `bottom`. Top and
  bottom render as full-width sheets capped at 85vh.
- **`Sidebar`** — composable application sidebar: `SidebarProvider` + `useSidebar`,
  Ctrl/Cmd+B toggles; `side` left/right, `variant` sidebar/floating/inset,
  `collapsible` offcanvas/icon/none. Parts: Header, Footer, Content, Group (+ Label,
  Action, Content), Menu, MenuItem, MenuButton (`active`, `href`, tooltip in the icon
  rail), MenuAction, MenuBadge, MenuSub, MenuSkeleton, Trigger, Rail, Inset. Below
  `md` it renders in a `Drawer`. (#99)
- **`Field`** family — `FieldSet`, `FieldLegend`, `FieldGroup`, `Field`,
  `FieldContent`, `FieldLabel`, `FieldTitle`, `FieldDescription`, `FieldSeparator`,
  `FieldError`. Label, description and error ids are wired to the control
  automatically (`for`, `aria-describedby`, `aria-errormessage`, `aria-invalid`),
  including controls that mount later; vertical/horizontal/responsive orientation;
  `FieldError` takes an `errors` array. (#100)
- **`InputGroup`** family — `InputGroup`, `InputGroupAddon` (inline-start/end,
  block-start/end), `InputGroupText`, `InputGroupButton`, `InputGroupInput`,
  `InputGroupTextarea`: one border and focus ring around an input with addons;
  clicking an addon focuses the input. (#101)
- **`ButtonGroup`** (+ `ButtonGroupText`, `ButtonGroupSeparator`), **`AspectRatio`**,
  **`Label`**, **`NativeSelect`** and **`Prose`** (typography for raw HTML/markdown,
  no plugin). (#102)
- **Chat** — `Attachment` family (idle/uploading/processing/error/done, progress bar,
  `AttachmentGroup` row), `ChatMarker` (default/border/separator), `MessageGroup`;
  `Message` gains `variant`, `align`, `reactions`, `attachments`, `id`;
  `PromptComposer` gains an `attachmentItems` slot; `ChatThread` keeps its position
  when older messages are prepended, exposes `apiRef` (`scrollToMessage`,
  `scrollToEnd`), shows a "Jump to latest" button and follows new output only while
  pinned to the bottom. (#103)
- **`Questionnaire`** — data-driven multi-step survey (single, multiple, free text),
  progress, required validation, Previous/Skip/Next/Submit, digit-key shortcuts,
  focus moved to each step's heading. (#104)
- **Charts** — `BarChart` `mode="stacked" | "grouped"` with multi-series data;
  new `AreaChart`, `PieChart`, `RadialBarChart`; shared `ChartTooltip` and
  `ChartLegend` (toggleable series); keyboard navigation and an aria-label summary
  on the new charts. (#105)
- **`Menubar`** (+ Menu, Item, CheckboxItem, RadioGroup, RadioItem, Sub, Separator,
  Label) with keycap shortcuts and submenus. (#106)
- **`NavigationMenu`** (+ Item, Trigger, Content, Link, PanelLink): rich panels in a
  size-animating viewport; below `md` a hamburger opens a left `Drawer` with the
  sections (`mobileSections`). (#107)
- **`Aurora`** — `colors`, `glowColor`, `glowOpacity` props to set the blob palette
  and the pointer glow without overriding internal selectors. (#109)
- **`Modal`** — `size` prop (`sm`/`md`/`lg`/`xl`/`full`); the center variant's body
  scrolls under a pinned header. (#91)
- **`@a4ui/core/preset`** ships type declarations; `tailwindcss ^3.4.0` is declared
  as an optional peer dependency. (#80)

### Fixed

- **Pointer glow** (`Aurora` and the other sceneries) moves with `transform`, one
  write per animation frame, instead of repainting glass surfaces on every pointer
  move. (#84)
- **`MultiSelect`, `DateField`, `TimeField`, `DateRangePicker` inside a `Modal`** —
  their portaled panels received no clicks (the dialog sets `pointer-events: none`
  outside itself) and interacting with them dismissed the dialog. (#92)
- **`ChatThread`** — its scroller is keyboard-focusable (axe
  `scrollable-region-focusable`).

### Security

- **`solid-js` peer floor raised to `^1.9.16`.** Earlier 1.9.x releases pull in
  `seroval` versions with critical deserialization advisories (SSR). Consumers on
  an older `solid-js` should upgrade.

### Changed

- **Major tooling upgrades:** Vite 8 (Rolldown; `rollupOptions` → `rolldownOptions`),
  Vitest 5, vite-plugin-dts 5, TypeScript 6.0, ESLint 10 (`no-unassigned-vars` off
  for Solid's `let ref!` pattern), jsdom 30, lint-staged 17. TypeScript 7 is not
  adopted yet: typescript-eslint supports `<6.1` and the d.ts build needs the TS 6
  API.
- **`motion` 14** (runtime dependency). Only internal APIs were removed upstream;
  the animated components were checked visually.
- Dependencies bumped within their current majors (Kobalte 0.13.14, motion 12.43,
  lucide-solid 1.65, tailwind-merge 3.7, `@tanstack/solid-virtual` 3.13.51) and dev
  tooling (Vite 6.4.5, Playwright 1.64, Vitest 4.1.12, typescript-eslint 8.72).

## [0.37.0] — 2026-08-02

### Added

- **`LocationPicker`** — `zoom` and `onGeolocate` props.

  Zoom was fixed at 12, a whole city, which is the wrong scale for confirming
  a pin and left a consumer no way to zoom in after a successful geolocation.
  And `onChange` cannot tell a map click from a geolocation, so there was no
  way to react to one and not the other — recentring on someone already
  looking at their own city moves the map barely at all and leaves the pin
  dead centre, which reads as nothing having happened.

## [0.36.0] — 2026-08-01

### Added

- **`DataGrid`** — `filterPlaceholder`, `filterLabel` and `rowsSummary` props.
- **`LocationPicker`** — `labelPlaceholder` and `geolocateLabel` props.

  Both components hardcoded English strings with no way to change them, so a
  Spanish app rendered "Filter…", "12 rows" and "Location label" in the middle
  of its own forms and tables.

### Fixed

- **`Table`** — the scroll wrapper is now `relative`. `overflow` only clips a
  descendant whose containing block sits inside the scroller, so an
  absolutely-positioned descendant (a screen-reader-only input inside a cell
  control) resolved against an ancestor further up, escaped the clip at the
  table's full scroll width, and dragged the whole DOCUMENT into horizontal
  scrolling. Measured on a phone: a 356 px table inside a 390 px viewport
  pushed the page to 413 px.
- **Docs** — the `/input` examples had no accessible name, failing axe's
  `label` rule at critical impact. A placeholder is not a label, and the docs
  were teaching that by example.
- **Tests** — three interaction tests located components page-wide on doc
  pages that render each component again under "Variations", so they failed on
  strict mode rather than on behaviour. They are scoped to the demo now, which
  takes CI from red to green for the first time in a while.

## [0.35.2] — 2026-08-01

### Fixed

- **`InteractiveMap`** — panning no longer rebuilds the tile grid. `<For>` keys
  by reference and the tile memo returned fresh objects on every recompute, so
  each pointer move tore every `<img>` out of the DOM and re-created it. With
  the tile fade-in — which resets to `opacity-0` on a new element and only
  clears on `load` — the map visibly strobed while being dragged, worst on
  touch where panning is the only way to move it. Measured on a 20-tile map,
  one ~500 ms drag inserted 340 elements and removed 344; the same drag now
  stays below the tile count. Tiles are cached by `z/x/y` and repositioned
  through the style binding, which is what the component's own header comment
  has always described.

### Changed

- The Playwright config honours `A4UI_PREVIEW_PORT` and `A4UI_TEST_CHANNEL`.
  5173 is Vite's default on every project, so an unrelated dev server would be
  "reused" and fail the whole suite; and a machine without Google Chrome could
  not run the logic tests at all.

## [0.35.1] — 2026-07-21

### Fixed

Accessibility — an axe (WCAG 2 A/AA) sweep of the newer components surfaced and
fixed these violations:

- **`QueryBuilder`** — the field/operator/value `Select`s and value input now
  have accessible names.
- **`SpreadsheetGrid`** — the ARIA grid now has a valid role hierarchy
  (`grid` → `row` → `columnheader`/`rowheader`/`gridcell`).
- **`OnboardingChecklist`** / **`RingProgress`** — the progress ring exposes an
  accessible name (`RingProgress` gained an optional `aria-label`).
- **`AudioWaveform`** — the seek surface no longer nests interactive elements
  inside the play control.
- **`EventScheduler`**, **`GanttChart`**, **`PivotTable`** — their scrollable
  regions are now keyboard-focusable (`tabindex`, role, and label).

## [0.35.0] — 2026-07-21

### Added

Batch-4 components (issues #68–#72).

Advanced form inputs:

- **`OtpInput`** — a segmented OTP/PIN input with paste-distribution and
  numeric mode.
- **`MaskedInput`** — a format-as-you-type input (`#` digit, `A` letter,
  literals otherwise).
- **`CodeEditor`** — a line-numbered code textarea with lightweight syntax
  highlighting (no editor dependency).
- **`SignaturePad`** — a canvas draw-to-sign field with clear/undo and export.
- **`EmojiPicker`** — a searchable emoji grid with categories and recents.

Scheduling:

- **`EventScheduler`** — a day/week time-grid calendar with positioned events
  and a "now" line.
- **`AvailabilityPicker`** — a booking-style slot picker (timezone-aware).

Geo (OpenStreetMap tiles, no map dependency):

- **`InteractiveMap`** — a pannable/zoomable tile map with markers.
- **`LocationPicker`** — a location field (label + mini-map pin drop).

Dev / data tooling:

- **`QueryBuilder`** — a nested AND/OR rule/group builder exporting a JSON tree.
- **`JsonViewer`** — a collapsible JSON/object tree.
- **`SpreadsheetGrid`** — an editable cell grid with range select and TSV
  copy/paste.

Collaboration:

- **`PresenceAvatars`** — active-user stack with optional labeled live cursors.
- **`ActivityFeed`** — a chronological audit trail grouped by day.

## [0.34.0] — 2026-07-21

### Added

Batch-3 components (issues #62–#65).

Productivity data views:

- **`Kanban`** — a drag-and-drop board (move cards within/between columns,
  optional WIP limits), built on `Sortable`.
- **`GanttChart`** — a project timeline: task bars on a date axis with
  dependencies and a "today" marker (native dates, no date library).
- **`TreeTable`** — a table with expandable hierarchical rows.
- **`PivotTable`** — a cross-tab that aggregates a value field across
  row × column dimensions, with totals.

Onboarding + commerce:

- **`OnboardingChecklist`** — an activation checklist with a completion ring
  and expandable steps + CTAs.
- **`CouponField`** — a promo-code input with async apply and explicit
  idle/loading/success/error states.

Media (built on native `<video>`/`<audio>`, no media dependency):

- **`Lightbox`** — a thumbnail grid that opens a full-screen zoomable viewer
  (arrow/swipe nav, thumbnail strip).
- **`VideoPlayerShell`** — custom glass chrome over a native `<video>`
  (scrub/volume/fullscreen/PiP, keyboard).
- **`AudioWaveform`** — a waveform with play + scrub.

Spatial + interaction:

- **`Lamp`** — a conic light-beam backdrop that spotlights its content.
- **`FollowingPointer`** — a labeled cursor that trails the pointer, for
  live-presence surfaces.
- **`SheetSnap`** — a bottom sheet with snap points, drag-to-resize, and
  velocity-based flick dismiss.

## [0.33.0] — 2026-07-21

### Added

Batch-2 components (issues #54–#59).

AI agent surface + chat affordances:

- **`ReasoningTrace`** — a collapsible "thinking" panel for a model's
  step-by-step reasoning (streaming-friendly).
- **`ToolCallTimeline`** — a vertical trace of an agent's tool calls with
  pending / success / error states and collapsible args/results.
- **`DiffViewer`** — an inline git-style diff (unified diff string or parsed
  lines) with added/removed highlighting.
- **`ModelPicker`** — a model/capability dropdown with per-option icon +
  metadata.
- **`UsageMeter`** — a token/quota bar with a near-limit warning state.
- **`SuggestionChips`** — a row of tappable, dismissible follow-up chips.

Content blocks:

- **`Callout`** — an inline note/tip/warning/danger block for prose.
- **`Snippet`** — a single code block with copy + language badge (lighter than
  `CodeTabs`).

Dashboard data-viz (`@a4ui/core/charts`):

- **`BarList`** — ranked horizontal bars for top-N metrics.
- **`StatusTracker`** — a status-page history bar (ok/degraded/down segments).
- **`CategoryBar`** — a segmented threshold bar with a position marker.

Spatial showpieces + motion extras:

- **`Globe`** — an interactive Canvas 3D globe with markers and arcs (drag to
  spin, no 3D dependency).
- **`WorldMap`** — a dotted-grid world map with animated connection arcs.
- **`Confetti`** (+ `fireConfetti`) — a celebratory particle burst.
- **`CursorTrail`** — a soft blob trail following the cursor.

## [0.32.0] — 2026-07-21

### Added

Charts (native SVG, no chart library) — deepens the thin chart set:

- **`LineChart`** — multi-series line chart with optional per-series area
  fill, dots, a legend, and a hover crosshair + tooltip. Exported from
  `@a4ui/core/charts`.
- **`GaugeChart`** — a 270° radial gauge with an animated sweep and optional
  colored thresholds, for single KPI values.
- **`RadarChart`** — a spider/radar chart for comparing entities across
  several dimensions at once.

Spatial "wow" primitives (fit the Spatial Glass look; all reduced-motion safe):

- **`BentoGrid`** / **`BentoCard`** — a responsive bento layout of glass tiles
  that span columns/rows.
- **`Dock`** — a macOS-style dock whose icons magnify by cursor distance
  (transform-only).
- **`AnimatedBeam`** — an SVG beam with a traveling gradient that connects two
  elements (recomputes on resize).
- **`BorderBeam`** — a light that continuously traces the border of its parent.
- **`Meteors`** — a decorative meteor-shower backdrop layer.

## [0.31.1] — 2026-07-21

### Fixed

- **`Carousel3D`** — the prev/next chevrons (and clicks on interactive slide
  content) did nothing: the drag handler called `setPointerCapture` on
  `pointerdown`, which retargeted the pointer to the stage and swallowed the
  button's `click`. Pointer capture is now deferred until the pointer actually
  moves past a small threshold, so a plain click is never intercepted; the
  chevrons also stop propagation on `pointerdown` as a belt-and-suspenders.
- **`CardSpread`** — the fanned-open cards extended far beyond the small
  hover box, so moving onto them fired `pointerleave` and the stack flickered
  open/closed (and was hard to click). The deck now fans around a centered
  anchor inside a wider, stable hover area that contains the open spread.

## [0.31.0] — 2026-07-21

### Added

- **Morph presets** — ready-made two-state buttons on top of `IconMorphButton`,
  so you don't wire the two icons yourself: `CopyButton` (copies its `value`,
  morphs copy→check with auto-revert), `PlayPauseButton`, `MuteButton`,
  `LockButton`, and `ThemeMorphButton` (presentational — the caller owns the
  theme wiring).

### Changed

- **`CardSpread`** — the resting (unopened) stack now shows a subtle symmetric
  peek-fan so it reads as a deck of cards even before it opens, instead of a
  near-flat pile. Opening still fans it fully per `layout`.

## [0.30.0] — 2026-07-21

### Added

Micro-interactions — animated buttons and card/3D transitions. All are
Motion-driven, animate only `transform`/`opacity` (so they stay
compositor-only), respect reduced motion with a static fallback, and are
keyboard-accessible.

- **`MicroButton`** — an icon/label button that fires a feedback effect on
  interaction: `spin`, `shake`, `pulse`, `ring`, or `sparkle` on click, or a
  `glare` shine sweep on hover. Decorative particles spawn then remove
  themselves (the `Ripple` one-shot pattern).
- **`IconMorphButton`** — a two-state icon toggle whose glyph morphs (spring
  scale + rotate + fade) between states, with an optional auto-revert timer
  (e.g. copy → check → copy) and a crossfading label. Controlled or
  uncontrolled.
- **`LikeButton`** — a like/favorite/save toggle (`heart` · `star` ·
  `bookmark` via one `icon` prop) with a spring pop, a staggered icon burst,
  and an optional animated count.
- **`SlideArrowButton`** — a CTA where the label slides out and an arrow slides
  in from the opposite edge on hover (pure CSS transform).
- **`FocusBlurGroup`** — a spotlight container: hovering or focusing one item
  keeps it sharp while its siblings blur and dim.
- **`CardSpread`** — a stack of cards that fans out into an `arc`, `long-arc`,
  `linear`, `corner`, `cascade`, `scatter`, or `wheel` layout; spreads on hover
  or via a controlled `open`.
- **`Carousel3D`** — a 3D `coverflow` / `arc` carousel with pointer drag,
  prev/next, dot indicators, and arrow-key navigation.
- **`TimeMachineStack`** — an Apple-style depth stack: the active card sits
  front while the rest recede into the screen, with a vertical scrubber to jump
  to any index.

## [0.29.1] — 2026-07-21

### Fixed

- **`StreamingText`** — the reveal no longer stutters. Its effect read the
  `revealed` signal it also writes, so the rAF loop re-triggered the effect every
  frame and kept cancelling/restarting itself (a janky reveal). The read is now
  `untrack`ed, so the effect only re-runs when `text`/`streaming`/`speed` change.

## [0.29.0] — 2026-07-20

### Added

- **`BlockEditor`** — a reorderable block stack (drag-handle reordering via
  `Sortable`), hover-delete, and a slash-menu "+ Add block" picker. Block content
  is supplied by the caller. Completes the roadmap's block-editor item.

### Docs

- Component/utility names in the rendered guides — including the **changelog** —
  now link to their docs page (so `BalanceCard`, `.glass-refractive`, etc. are
  clickable).
- Component pages can show a **Variations** section: the same component rendered
  with different props side by side, so you can see how each prop changes it.
  Added to `BalanceCard` and `Refractive glass` (more to follow).

## [0.28.0] — 2026-07-20

### Added

Roadmap phase 3 — scroll storytelling, finance, and workspace navigation.

- **Scroll storytelling** — `ScrollScene` (bind a render to scroll progress) and
  `StickyReveal` (a pinned section that fades/rises in). Reduced-motion aware.
- **Finance dashboard set** — `BalanceCard`, `TransactionFeed`, `KpiBlock`, and
  `MoneyActionButton` (a CTA scoped to value-moving actions), plus a **Finance**
  example page composing them with a `SideRail`.
- **Workspace navigation** — `Spaces` (swipeable context containers) and
  `SideRail` (a vertical navigation rail).

All classified Experimental.

## [0.27.0] — 2026-07-20

### Added

Roadmap phase 2 (second wave) + the remaining phase-1 depth/backdrop work.

- **`SlashMenu`** — a filterable "/" insert menu (block/command picker) with
  keyboard navigation.
- **`DataView`** — one dataset, switchable views (table / board / gallery) via a
  segmented control; generic over the row type.
- **`createLinkedSelection`** — a helper to keep two views (e.g. a map + a list)
  in sync on hover/selection.
- **`Aurora` `variant="mesh"`** — a multi-point gradient-mesh backdrop option
  alongside the default blurred blobs.
- **`.glass-refractive`** — a heavier glass surface utility with a specular sheen
  and bright top edge, for hero/feature panels.

All reduced-motion aware where relevant; Experimental.

## [0.26.0] — 2026-07-20

### Added

Roadmap phase 2 (first wave) plus the shared-token part of phase 1.

- **`CodeTabs`** — tabbed code blocks with a per-tab copy button.
- **`PillSearch`** — a rounded-full bar compressing several search fields into
  segments, with a round search button.
- **`CategoryStrip`** — horizontally-scrollable icon + label category filters
  with an active-underline indicator and arrow-key navigation.
- **`MasterDetail`** — a list + detail-pane layout with keyboard navigation
  (controlled or uncontrolled selection).
- **Elevation utilities** — `.elevation-1` … `.elevation-4` (raised) and
  `.pressed` (inset) depth classes in the Tailwind preset, tied to the `--shadow`
  token so they recolor per theme.
- **Motion presets** — `EASE` (named cubic-bezier curves) and `SPRING` (spring
  option presets for the `spring` helper), exported from `@a4ui/core`.

All reduced-motion aware where relevant; classified Experimental.

## [0.25.0] — 2026-07-20

### Added

Roadmap phase 1 — conversation, transitions, and depth.

- **Conversation / AI chat kit** — `ChatThread` (scrollable reading column),
  `Message` (full-width, role-styled), `StreamingText` (streaming caret),
  `Citation` + `SourceList`, `PromptComposer` (auto-grow, attachments,
  Cmd/Ctrl+Enter to send), and `ArtifactPanel` (inline right-side panel). Plus a
  new **Assistant** example page assembling the kit.
- **Transitions & optimistic UI** — `PageTransition` (keyed enter/exit,
  fade/slide), `startViewTransition` (View Transitions API wrapper with a
  reduced-motion + unsupported fallback), `createOptimistic` (optimistic value
  with rollback + rethrow), and `InlineSelect` (edit-in-place select).
- **`FloatingToolbar`** — a fixed, centered glass toolbar that condenses on
  scroll.

All are reduced-motion aware and classified Experimental in `STABILITY.md`.

## [0.24.3] — 2026-07-20

### Fixed

- **Badge contrast (a11y)** — the tinted tones (`success` / `warning` / `danger` /
  `info`) now carry a lighter foreground on dark themes and a darker one under
  `[data-theme='light']`, so the text meets WCAG AA over the translucent tint in
  both (a single fixed shade cleared neither). Adds a `light:` variant to the
  Tailwind preset for theme-aware overrides.

## [0.24.2] — 2026-07-20

### Fixed

- **Color contrast (a11y)** — the `space` theme's `accent-foreground` is now dark,
  so text on accent surfaces (`AnnouncementBar tone="accent"`, `ProductCard`
  featured badge, `ActionBar`, `TreeSelect`) meets WCAG AA. `SegmentedControl` now
  actually applies its selected-item text color (it was keyed to `data-selected`
  but Kobalte sets `data-checked`). The `PriceBlock` coupon chip uses a
  higher-contrast text color.

## [0.24.1] — 2026-07-20

### Fixed

- **Accessibility** — `NumberInput` now accepts an `aria-label` (forwarded to the
  underlying input), and `FacetSidebar` labels its min/max price inputs. Fixes an
  unlabeled-form-control issue flagged by Lighthouse on filter sidebars.

## [0.24.0] — 2026-07-20

### Added

- **Web Components** — `<a4-condition-scale>` and `<a4-announcement-bar>` join
  the `@a4ui/core/elements` bundle (the primitive-prop leaf variants of the
  0.23.0 components).

### Docs

- `STABILITY.md` now classifies the 0.23.0 components (Experimental tier).

## [0.23.0] — 2026-07-20

### Added

- **Commerce components** (`@a4ui/core/commerce`):
  - **`PriceBlock`** — a richer price than `PriceTag`: struck compare-at with a
    savings badge, a coupon chip with the after-coupon price, and an optional
    financing estimate (standard amortization when APR > 0).
  - **`FacetSidebar`** — a faceted-filter panel: collapsible checkbox sections,
    a min/max price range, removable active-filter chips, a result count, and
    clear-all. Fully controlled.
  - **`ConditionScale`** — a graded-condition meter with a marker, resolved tier
    label, and endpoint labels (`role="meter"`).
- **Data / display components** (`@a4ui/core`):
  - **`SpecSheet`** — a grouped key/value specification table (1 or 2 columns).
  - **`RatingsSummary`** — a compact social-proof grid of aggregate ratings.
  - **`LogoWall`** — an "as seen in" logo grid, grayscale with color-on-hover.
- **`AnnouncementBar`** (`@a4ui/core`) — a full-bleed promo bar, optionally
  dismissible, with a copyable coupon-code pill.
- **Spatial Glass guide** — a canonical recipe for the A4ui look
  (`SPATIAL-GLASS.md`), rendered as a docs guide, embedded in `llms.txt`, and
  shipped as a Claude Code skill/plugin.

### Docs

- New example pages: **Boutique** (a faceted catalog with switchable
  product-card styles and a cart drawer) and **Showpiece** (a product detail
  page with a gallery lightbox, `PriceBlock`, `ConditionScale`, and `SpecSheet`).

## [0.22.0] — 2026-07-20

### Added

- **`Aurora` pointer glow** — Aurora now renders a soft glow that follows the
  cursor across the backdrop (and lights up any `.glow-edge` cards' cursor
  tracking), via the shared `bindPointerFx`. On by default; `pointerGlow={false}`
  to disable. Reduced-motion aware. Brings the "space theme" cursor-light to any
  page using Aurora — no `SpaceBackground` needed.

## [0.21.0] — 2026-07-20

### Added

- **`Aurora`** — an ambient backdrop of soft, blurred color blobs tinted with the
  theme tokens, so glass surfaces read as glass as content scrolls over it. The
  lightweight, no-starfield alternative to `SpaceBackground`/`ThemedScenery`;
  `intensity` + optional reduced-motion-aware `animated` drift.

### Changed

- Light-theme glass (`.card`) is a touch more transparent (`--card`/0.72 →
  /0.6) so the frosted blur reads over a backdrop (e.g. `Aurora`) on light
  themes. Text stays legible; dark themes unchanged.

## [0.20.0] — 2026-07-20

### Added

- **`Configurator`** — a data-driven "pick options → live preview + running
  total" builder (`select` / `counter` / `text` groups, controlled state,
  optional `preview` render-prop and `action` CTA). Distilled from the templates'
  engraving customizer and charcuterie board builder.

## [0.19.0] — 2026-07-20

### Added

- **`<Button href>`** — a Button with `href` (plus `target`/`rel`) now renders as
  an `<a>` link, keeping the variant look, focus ring, and ripple. For router
  links and `tel:`/`mailto:` CTAs — no more hand-rolled anchors that mirror
  Button's classes.

### Fixed

- **`Carousel`** dots now have a 24×24px hit area (a11y `target-size`) around the
  small visual dot, and expose `aria-current` on the active dot.

## [0.18.0] — 2026-07-20

Components distilled from repeated patterns while building the templates repo.

### Added

- **`Section`** — centered content container with a max width (`size`), vertical
  rhythm (`py`), and an optional `id` anchor. The layout wrapper every page repeats.
- **`PricingTable`** — tiered pricing cards with a highlighted "Popular" tier and
  an optional monthly/annual toggle (controlled or uncontrolled).
- **`BeforeAfter`** — draggable before/after image comparison slider (clip-path,
  keyboard-accessible, reduced-motion aware, engine-free).
- **`ActionBar`** — sticky action/emergency bar: a status slot + a prominent CTA
  (renders as `<a>` for `tel:`/links). For urgent-service pages.
- **`createCart`** (`@a4ui/core/commerce`) — a generic Solid signal cart store
  (`add`/`remove`/`setQty`/`clear`, reactive `count()`/`subtotal()`), so commerce
  pages stop hand-rolling one.

### Fixed

- `ProductCard` — the add-to-cart button now `stopPropagation`s, so a card wrapped
  in a link/router `<A>` adds to cart without also navigating.

## [0.17.0] — 2026-07-20

### Added

- **Motion baked into more components** (opt-in props, additive, all engine-free
  and reduced-motion aware — no `motion` dependency pulled):
  - **`<FloatingActionButton ripple>`** and a Material press ripple baked into
    the `SpeedDial` main button (same primitive as `<Button ripple>`).
  - **`<ProductCard tilt spotlight>`** — forwards the cursor tilt/glow to its
    underlying `Card`.
  - **`<Skeleton shimmer>`** — a token-tinted light band sweeps across the
    placeholder instead of the default pulse.
  - **`<Image blurUp>`** — reveals the thumbnail from blurred to sharp on load.
  - **`<Badge pulse>`** — a pinging dot for "live"/"recording"/"online" states.
  - **`<List stagger>`** — rows cascade in on mount, delayed per index.
  - **`<Carousel swipe>`** (default on) — drag/touch to swipe between slides;
    the track follows the pointer and snaps on release.
- **Animated height** baked into `Accordion` (open/close via Kobalte's measured
  content height) and `Collapse` (grid-rows CSS transition) — engine-free,
  reduced-motion aware.

## [0.16.0] — 2026-07-19

### Added

- **Motion baked into the primitives** (opt-in props, additive):
  - **`<Button ripple>`** — Material-style click ripple from the press position.
  - **`<Card tilt>`** — 3D hover tilt; **`<Card spotlight>`** — cursor-following
    glow. Combine freely with `glass`/`glow`.
  - The imperative primitives behind them are exported too: `spawnRipple`,
    `attachTilt`, `attachSpotlight` — attach the same flourishes to any element.
- A curated **hero showcase** at the hidden `#/hero` docs route (capture target
  for the README banner, `hero.png`).

### Changed

- `Ripple`, `TiltCard` re-implemented on the **Web Animations API / CSS**
  (previously Motion springs) so baking them into `Button`/`Card` adds zero
  bundle cost — the `motion` engine is no longer pulled by these three
  (`Spotlight` was already CSS-only). Same look; the tilt eases instead of
  springing. (Experimental tier, per [STABILITY.md](./STABILITY.md).)

## [0.15.0] — 2026-07-19

### Added

- **Motion components** — five more interaction/scroll animations, all
  tree-shakeable and reduced-motion aware: `Magnetic` (springs toward the
  cursor), `TiltCard` (3D tilt on hover), `Spotlight` (cursor-following glow,
  CSS-only), `ScrollProgress` (reading-progress bar tied to page scroll), and
  `GradientText` (animated multi-color gradient text).
- **Icons** are a documented feature (from 0.14.1): a4ui ships lucide-solid, so
  1500+ icons are ready to use, tree-shaken to only what you import.

### Docs

- The docs site gains a **Guides** section that renders the repo's long-form
  markdown (`INTEGRATIONS`, `STABILITY`, `MIGRATION`/Upgrading, `CHANGELOG`)
  directly — single-source, so the on-site guides never drift from the files.
- Removed `COMPONENT-ROADMAP.md`; **STABILITY.md** is now the single source for
  component maturity.

## [0.14.1] — 2026-07-19

### Docs

- **Icons** are now documented and promoted: a new _Icons_ page in the docs and an
  _Icons_ section in the README. A4ui already depends on **lucide-solid**, so its
  **1500+ icons** are ready to use with no extra install — and it's tree-shakeable
  (importing one icon ships only that icon). The install-footprint note is reframed
  to present lucide as a perk, not just a cost.
- Refresh the published README (analytics showcase image, `MIGRATION.md` link, and
  `npm create a4ui@latest` now that the scaffolder is published).
- Expanded the visual-regression baselines to more static primitives.

## [0.14.0] — 2026-07-19

### Added

- **Motion components:** `Typewriter` (types a string — or cycles an array —
  char-by-char with a blinking caret; CSS-driven, no `motion` dep) and `Ripple`
  (Material-style click ripple you wrap around anything). Motion docs category:
  18 demos.
- **`NotificationStack` expand** (from 0.13.1) plus this release's components are
  classified in the new **[STABILITY.md](./STABILITY.md)** (Stable / Experimental
  / Internal tiers + a road-to-1.0 checklist).
- **`create-a4ui`** scaffolder (`npm create a4ui@latest`) — a separate,
  dependency-free package that scaffolds a Solid + Vite + A4ui app (with or
  without Tailwind).

### Changed

- **Packaging hardened:** `validate`/`prepublishOnly` now also run `format:check`
  and `test:package`, and `test:package` covers the `commerce`/`charts`/`full.css`
  subpaths + asserts `A4UI_VERSION` matches `package.json`. `A4UI_VERSION` is now
  auto-synced from `package.json` on `prebuild`. `files` publishes only the source
  the `solid` SSR condition needs (dropped `src/styles` + `src/elements.tsx`).
  Added `packageManager`.

### Fixed

- `test:package` had 3 latent bugs (broke on paths with spaces; imported the
  Tailwind `preset` which needs `tailwindcss`; executed the client-Solid barrel in
  bare Node) — it now resolves entries instead of executing them and runs green.

## [0.13.1] — 2026-07-19

### Fixed

- **`NotificationStack`** now expands: clicking the stack (or the "Show all N"
  control) opens every notification as a scrollable list, and "Show less"
  collapses it back to the peek stack. Previously it only rendered the collapsed
  stack, so the list could never be read in full.

### Docs

- The docs site paints an instant, zero-JS **skeleton** on cold load (previewing
  the layout instead of a blank screen), and shows **skeleton loading states**
  for the docs and examples pages while their chunk streams in — replacing the
  bare spinner. Improves perceived load on slow mobile connections.

## [0.13.0] — 2026-07-18

### Added

- **Motion components** — reusable animation primitives adapted from motion.dev
  examples, all tree-shakeable and reduced-motion aware (the `motion` engine is
  external, so importing one is the only thing that pulls it):
  - `ScrambleText` — text that decodes from random glyphs (on mount or hover).
  - `TextReveal` — reveal a line word/char-by-char with a staggered fade.
  - `HoldToConfirm` — press-and-hold button; a fill sweeps and only fires at 100%.
  - `LoadingDots` — three dots bouncing in a staggered wave (CSS-driven).
  - `FillText` — a highlight band sweeping through text, for loading states.
  - `Curtain` — full-screen page/route transition with seven variants
    (`fade` · `doors` · `blinds` · `shutter` · `iris` · `clip` · `pixels`).
  - `Parallax` — wraps children and drifts them at a fraction of scroll speed.
  - `NotificationStack` — stacked notifications that peek behind one another and
    re-flow as they're dismissed.
  - `MultiStateBadge` — status pill that morphs color and swaps its icon across
    `idle` · `loading` · `success` · `error`.
  - `NowPlaying` — compact media widget with a live equalizer.
  - `flyToCart(source, target, opts)` — the "fly to basket" helper: a ghost arcs
    from the product to the cart icon, which then bumps.
  - `Expandable` — shared-element (FLIP) transition: a card morphs into an
    overlay panel and back, animating position + size (never scale, so content
    stays crisp). `size="dialog"` (family-photo modal) or `size="full"`
    (App-Store card expand).
- **Motion** docs category gains eleven new demos for the above (16 total).
- **README** now documents **partial vs full mounting** and per-part **gzip
  weights** (tree-shaking, `motion` as an opt-in external), with a
  Lighthouse/Cloudflare performance note.

### Changed

- `SpeedDial` actions now fan out with a staggered spring entrance (reduced-motion
  aware) instead of a plain CSS fade.

### Fixed

- `gen-llms` no longer silently drops entries whose `blurb` Prettier wrapped onto
  its own line (`blurb:\n  '…'`) — the extractor now tolerates the newline. This
  recovered ~13 components (and the `Stagger` demo) that were missing from
  `llms.txt`; it now lists 116 entries.

## [0.12.0] — 2026-07-18

### Added

- **SSR support** — the package now ships a `solid` export condition (its source),
  so **SolidStart** (and any `vite-plugin-solid` app) compiles the components for
  the server: they **server-render**, then hydrate. Only the imperative
  starfield/scenery backdrops stay client-only (`clientOnly()`). Addresses the
  SSR goal of [#1](https://github.com/A4uikit/a4ui/issues/1). (`src` is now
  published for this; test files are excluded.)
- **`@a4ui/core/full.css`** — a fully precompiled stylesheet (tokens + every
  utility the components use) for consumers **not** using Tailwind: import it
  instead of `styles.css`, no Tailwind build required.
- A **starter template**: `npx degit A4uikit/a4ui/starter my-app` scaffolds a
  preconfigured Solid + Vite + Tailwind + A4ui app.

### Fixed

- Docs corrected: the main package needs the **Tailwind preset** (or the new
  `full.css`) to style components — `styles.css` alone ships only CSS variables +
  motion keyframes. (The README/llms previously implied `styles.css` was
  self-sufficient.)

## [0.11.1] — 2026-07-18

### Added

- **`revealOnScroll(el, opts)`** — a reveal-once-on-scroll helper (fade + slide,
  via Motion's `inView`), reduced-motion aware. Exported alongside `animateIn`
  and the re-exported Motion API.
- Docs: a **Motion** page (Get started) with a live staggered-spring demo that
  teaches `animate` / `stagger` / `animateIn` / `revealOnScroll`.
- Example motion: the **Storefront** product grid staggers in on load, and
  **Landing** sections reveal on scroll.

## [0.11.0] — 2026-07-18

### Changed

- **Migrated the JS animation engine to [Motion](https://motion.dev)** (the
  `motion` package, v12) from Motion One v10 (`solid-motionone`). `Stat`'s
  entrance and count-up now run on Motion's `animate`. Removed `solid-motionone`
  and the now-unused `solid-transition-group`; added `motion` as a dependency
  (external in the main build — only bundled when you use an animated component;
  the self-contained `elements` bundle includes it).

### Added

- Re-export Motion's imperative API from the package — **`animate`**, **`inView`**,
  **`scroll`**, **`stagger`**, **`spring`** — plus **`animateIn(el, opts)`**, a
  reduced-motion-aware fade/slide entrance helper. Build scroll-linked reveals,
  staggered lists, and springs with the same engine the library uses.

## [0.10.2] — 2026-07-18

### Added

- Theme-aware **focus bloom** on text fields — `Input`, `Textarea`, `Select`,
  `NumberInput`, `Combobox`, `TagInput`, `Mentions`, and the date/time pickers
  glow in the active theme's `--ring` colour on focus (and `--destructive` when
  invalid). New `.a4-field` preset class; the hue and intensity follow the theme.
- **`ProductCard`** gains a brand eyebrow, a category tag, and a diagonal corner
  ribbon (top-right) tinted by intent (`badgeTone`: sale → destructive, new →
  primary, featured → accent; inferred from the badge text when omitted). It now
  renders on a frosted glass surface with the edge glow.
- **`CartSummary`** now uses the glass surface too.

### Fixed

- Storefront example: the Category/Brand facets now actually **filter** the
  product grid (OR within a facet, AND across); counts derive from the data;
  brand + category show on each card; added an empty state.

### Changed

- Docs example pages widen consistently on large screens (app pages to
  `max-w-7xl`, matching the Examples gallery) so the layout doesn't feel narrow
  on widescreens. (Preview only — the library `AppShell` default is unchanged.)

## [0.10.1] — 2026-07-18

### Fixed

- Calendar day cells were `role="gridcell"` without a `role="row"` parent —
  invalid ARIA that some engines honored, shadowing the cell's button role and
  accessible name. They're now plain buttons (`aria-pressed` for the selected
  day). Affects `Calendar`, `DateField`, `DateRangePicker`.
- `ProductCard` pins "Add to cart" to the bottom (flex column), so cards with
  differing content height line up in a grid row instead of leaving an empty gap
  under the shorter ones.
- Storefront example: the cart count badge only shows when the cart is non-empty
  and uses a filled, higher-contrast bubble.

## [0.10.0] — 2026-07-18

### Added

- **Charts** in a new subpath entry **`@a4ui/core/charts`** — `Sparkline`,
  `BarChart`, and `DonutChart`, all native SVG (no chart-library dependency) and
  theme-tinted (they recolor with the palette).
- **`FileUpload`** — a drag-and-drop uploader with a per-file list: progress bar
  while uploading, done state, error + retry, image preview, and remove. Controlled
  (the consumer owns the list and the actual upload).
- **`MultiSelect`** — a searchable multi-select dropdown with removable chips.
- An **Admin** example template that dogfoods the charts, `MultiSelect`, and `Stat`.

## [0.9.0] — 2026-07-18

### Added

- **Commerce components** in a new subpath entry **`@a4ui/core/commerce`** (keeps
  the base package lean): `PriceTag`, `QuantityStepper`, `ProductCard`,
  `ProductGrid`, `CartLine`, `CartSummary`, and `FilterGroup`.
- **Form / Field primitives**: `FormField`, `FormLabel`, `FormControl`,
  `FormDescription`, `FormError` — a label/control/description/error share one
  auto-generated id for accessibility (pairs with any schema validator).
- **`DateRangePicker`** — start/end selection on one calendar with a highlighted
  band (built on the shared `CalendarCore`).
- Two example templates that dogfood the above: **Storefront** (faceted filters +
  product grid) and **Checkout** (cart lines + shipping form + order summary).

## [0.8.1] — 2026-07-18

### Added

- **`TimeField`** (hour/minute picker, 12/24h) and **`DateTimeField`** (date + time).
- Date pickers now have **fast navigation**: click the month or year in the header
  to jump to a month/year picker, and double chevrons step a whole year. `Calendar`
  and `DateField` share a new internal `CalendarCore`.
- Docs sidebar is now **collapsible accordions** by category (a "Components"
  section with per-category sub-accordions + a "Get started" section), so the long
  list no longer buries the categories.
- `scripts/test-package.mjs` (`npm run test:package`) — installs the packed
  tarball into a clean project and checks the entry points resolve. `prepublishOnly`
  now runs `validate` (typecheck + lint + unit + build).
- `engines.node >= 20`; `exports` gained `default` conditions and `./package.json`.

### Fixed

- **`Progress`** fill ignored `max` — a bare fill div filled the whole track, so
  every bar read 100% (visible in the Analytics example). Same fix as `Meter`.
- **Mobile phantom scroll**: the page cross-fade left the outgoing (lazy) page
  mounted, stacking its height below the new page — navigating from the tall Home
  to a short doc produced a huge empty scroll region. Removed the transition.
- The **Examples** nav button was hidden on mobile; it's now reachable.
- Example pages use real (free) images (`Product`, `Profile`, `Members`); the
  `Profile` cover banner was also trimmed.

### Changed

- README rewritten: 75+ component count, a per-category table, an honest
  comparison, and Tailwind shown as optional (styles work without it).
- `COMPONENT-ROADMAP.md` rewritten as Stable / Beta / Planned (it wrongly listed
  shipped components as "missing"). `AGENTS.md` updated with the recent additions.

## [0.8.0] — 2026-07-18

### Added

- **Web Components build** (`@a4ui/core/elements`) — a curated set of
  presentational components registered as framework-agnostic custom elements
  (`<a4-button>`, `<a4-badge>`, `<a4-alert>`, `<a4-spinner>`, `<a4-avatar>`,
  `<a4-progress>`, `<a4-meter>`, `<a4-ring-progress>`, `<a4-stat>`, `<a4-kbd>`,
  `<a4-separator>`, `<a4-rating>`, `<a4-countdown>`, `<a4-clock>`). The bundle is
  self-contained (Solid compiled in) and ships a precompiled `elements.css`, so
  it works in **React/Next.js, Vue, or plain HTML** with no Solid toolchain.
- **`Sortable`** — a generic drag-to-reorder list (pointer-based, touch-friendly;
  grip handle, floating clone, dashed placeholder).
- **`Clock`** — a live clock with digital and analog variants, optional seconds,
  12/24-hour, and IANA time zone.
- **`INTEGRATIONS.md`** — setup guides for Vite+Solid, SolidStart (with SSR
  notes), Astro, and the Web Components path for React/Next.js/Vue/vanilla.

### Fixed

- **`Countdown`** no longer freezes. A parent expression like
  `to={new Date(Date.now() + X)}` compiles to a getter Solid re-reads every tick,
  which pinned the remaining time at `X`; the target is now captured once. Digits
  also animate with an odometer-style roll.
- **`Meter`** fill now respects `max` — it derived its width from the raw value,
  so e.g. `value=38 max=50` read "76%" but filled only ~38%.
- **`Separator`** vertical variant is now visible: Kobalte renders an `<hr>` whose
  default margins/zero-height defeated `self-stretch`; it now resets those and
  fills its container height.
- **`CalendarHeatmap`** now shows month labels across the top and weekday labels
  (Mon/Wed/Fri) down the side.
- Docs `Image` demo uses a base-aware asset path, so it loads on the deployed
  subpath (`/a4ui/`) instead of 404-ing.
- `preset.js` imports `tailwindcss/plugin.js` with an explicit extension, so it
  resolves under strict Node ESM tooling (not just bundlers).

## [0.7.0] — 2026-07-18

### Added

- The **last four roadmap components**: `ColorPicker` (native picker + hex field +
  swatches), `Comment` (threaded replies), `CalendarHeatmap` (contribution-style
  activity grid), and `Portal` (render into a detached DOM node). The component
  roadmap is now essentially complete.

## [0.6.0] — 2026-07-18

### Added

- **6 more components** (all theme-agnostic, accessible, documented):
  `DataGrid` (sortable / filterable / paginated table), `TreeSelect`,
  `Cascader` (cascading columns), `Mentions` (@-autocomplete textarea),
  `Tour` (spotlight coachmarks), and `NotificationCenter` (bell + dismissible
  feed). That's ~34 of the roadmap's missing components now shipped.

## [0.5.0] — 2026-07-18

### Added

- **28 new components** (all theme-agnostic, accessible, documented):
  - Data & display: `Carousel`, `Timeline`, `List`, `Descriptions`, `AvatarGroup`,
    `Tree`, `Image` (lightbox), `Highlight`, `Countdown`, `RingProgress`, `Marquee`.
  - Inputs & forms: `Rating`, `TagInput`, `Transfer`, `Calendar`.
  - Navigation & actions: `Stepper`, `Anchor` (scroll-spy TOC), `BottomNavigation`,
    `Command` (⌘K palette), `FloatingActionButton`, `SpeedDial`, `BackToTop`.
  - Layout & feedback: `Splitter` (resizable panes), `Collapse`, `Affix`, `Result`,
    `Empty`, `Kbd`.
- **Two festive themes**: `snow` (falling snowflakes, a snow bank, a frosted cap
  on cards) and `christmas` (night sky, snow, a light garland, a pine tree, and
  Santa's sleigh crossing the sky). New bespoke scenery components `SnowScenery`
  and `ChristmasBackground`; palettes verified WCAG AA. There are now **7 themes**.

### Fixed

- `Checkbox` now uses `accent-primary`, so its check follows the active theme
  (it was a hardcoded browser blue).

### Changed

- Lighthouse report + badges now reflect the **live deployed site** (desktop):
  Performance **97**, Accessibility/Best-Practices/SEO **100**. (The earlier 100
  Performance was a localhost/lab run; over the real GitHub Pages CDN the TTFB
  adds ~120 ms.) The published report is measured against the live URL.

## [0.4.3] — 2026-07-18

### Changed

- README Lighthouse badges now link to the published Lighthouse report
  (`/lighthouse.html`) instead of the docs home. Scores re-verified at 100 across
  Performance / Accessibility / Best Practices / SEO after adding a `robots.txt`.
  (Docs-site changes — a themes tutorial page, live theme-settings persistence,
  the Lighthouse showcase, and GitHub/npm links — ship on the site, not the npm
  package.)

## [0.4.2] — 2026-07-18

### Fixed

- The card edge-glow (`.glow-edge`) was hardcoded cyan/blue, so it stayed blue on
  every theme once the effect was shared across themes. It now derives from the
  theme's `--primary`/`--accent`, so the glow matches the theme (green for dino,
  teal for doctor, etc.); space stays blue.

## [0.4.1] — 2026-07-18

### Added

- `ThemedScenery` now carries the same live effects as `SpaceBackground` on every
  theme — cursor glow, magnetic buttons (`.magnetic`), card edge-glow
  (`.glow-edge`), a gently breathing nebula, and motif glyphs that streak across
  ambiently and launch on a background click. The shared pointer effects were
  factored into `bindPointerFx` (used by both backdrops).

## [0.4.0] — 2026-07-17

### Added

- **Themes** — swappable color palettes (all 15 tokens × dark/light) as pure data.
  Five built-ins: `space` (default), `dino`, `doctor`, `scientist`, `soccer`.
  New API: `selectTheme(name | def)`, `initTheme()` (restores the saved theme from
  `localStorage`), `applyThemeDefinition`, `activeTheme`, `themeToCss`/`themeToJson`,
  and the `ThemeDefinition`/`Palette` types. Distinct from the light/dark
  `setTheme`/`toggleTheme` mode switch — a theme recolors underneath either mode.
- The `SpaceBackground` starfield (nebula, aurora, planets, glow, constellations)
  now tints from the active theme's `--primary`/`--accent`/`--destructive` tokens,
  so switching themes recolors the whole backdrop.
- `ThemedScenery` — a lightweight, token-tinted backdrop for non-`space` themes
  (themed nebula + a field of slowly floating motif glyphs). Each theme carries a
  small optional `motifs` array (e.g. dino 🦕🌿🦴, soccer ⚽🥅), so a distinct
  scene per theme costs almost nothing instead of bundling a bespoke background.
- ESLint (flat config) + Prettier + a Vitest unit-test suite for the helpers.
- An automated accessibility gate (`@axe-core/playwright`): a WCAG 2 A/AA scan
  plus a color-contrast pass across every theme × light/dark (`npm run test:a11y`).
- Continuous integration (`ci.yml`) running typecheck, lint, unit tests, build,
  and the Playwright E2E suite on every push/PR.
- `CONTRIBUTING.md`, this changelog, and issue/PR templates.

### Fixed

- Every built-in theme now clears WCAG AA text contrast on solid surfaces
  (primary/accent/destructive buttons and badges) in both light and dark — the
  green/teal/red tokens were darkened and the warm accents use dark foreground
  text. The default `destructive` was nudged darker for the same reason.
- Fixed a `localStorage` key clash: the theme (palette) and the light/dark mode
  were both stored under `a4ui-theme` and overwrote each other; the palette now
  uses `a4ui-theme-name`, so the two persist independently.
- The docs `Select` example carries an `aria-label` (accessible name).
- `AppShell` page transitions no longer deadlock with lazy (suspending) routes —
  dropping the `outin` mode fixed the content column occasionally staying blank
  when navigating between views.
- `theme`/`effects` no longer access the DOM at module load, so importing the
  package no longer throws in a non-browser (SSR) context. (The components
  themselves are still client-rendered — see the README "Server rendering" note.)

## [0.3.0] — 2026-07-17

### Added

- JSDoc with `@example` on every public export, shipped in the `.d.ts`.
- `llms.txt` (machine-readable component guide) + a "Using with AI agents" README section.

### Changed

- Darkened the primary color (blue L60 → L52) so white-on-primary meets WCAG AA
  contrast. Docs site now scores 100/100/100/100 on Lighthouse.

## [0.2.0] — 2026-07-17

### Added

- i18n override props: `Pagination.labels`, `DateField.months`/`weekdays`,
  `Modal`/`Drawer` `closeLabel`, `ThemeToggle`/`EffectsToggle` `label`.

### Changed

- Default user-facing strings are now English (were Spanish).

## [0.1.0] — 2026-07-16

- Initial release: ~40 components (Kobalte behavior + Tailwind glass preset +
  motion), the generic `AppShell` + `SpaceBackground`, `VirtualList`, motion
  helpers, and the `@a4ui/core/preset` + `@a4ui/core/styles.css` entry points.

[unreleased]: https://github.com/A4uikit/a4ui/compare/v0.3.0...HEAD
[0.3.0]: https://github.com/A4uikit/a4ui/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/A4uikit/a4ui/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/A4uikit/a4ui/releases/tag/v0.1.0
