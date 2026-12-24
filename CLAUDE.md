# inox-ui — Context for Claude Code

## What Inox UI is

Lantano's design system. Two completely independent layers:

1. **Universal CSS/SCSS** (`style/`) — works with any framework or plain HTML. No JS dependencies.
2. **Svelte 5 components** (`src/lib/`) — consumed by Lantano's products. They require Svelte 5.

**The canonical source is this Git repo** (`github.com/ruizmarselo94-wq/inox-ui`). There is no published npm package yet — consumers add it as a Git dependency pinned to a commit (e.g. `git+ssh://git@github.com/ruizmarselo94-wq/inox-ui.git#<sha>`), not by path or local copy. A change gets into `main` as «How a change gets in», below, says; each consumer decides when to move its reference.

**Version: it goes up once per batch, not per change.** There is no package
published in any registry and each consumer pins Inox UI **by commit SHA**, so
the number resolves nothing: it says which batch that commit brings. While it is
`0.x`, a batch with something incompatible raises the second number and any
other, the third; `1.0.0` is Marcelo's decision. The number lives in
`package.json` and in the CHANGELOG, and is not repeated in any other file: at
one point there were three different ones at once. What goes in lands in
`[Unreleased]`, and when the batch closes that section takes the number and the
date.

## Backlog

What is open lives in Lantano's vault, `productos/inox-ui/backlog-inox-ui.md`:
a flat list, with no verdict. The CHANGELOG stays here because consumers read it
before moving the pin. Closing something means taking it out of the backlog and
writing it down in `[Unreleased]`, in the same change. What a consumer asks for
and does not go in now goes to the backlog, not to a comment nor to this file.

## How a change gets in

**`main` is what is published.** Inox UI is not deployed, so it has no
`production` and no stages: any commit on `main` can be pinned by a consumer at
any moment, and one of them runs in production. Having a single branch makes the
rules stricter, not looser:

1. **Never straight to `main`.** Task branch `<type>/<description>` —the type is
   the commit's, the description in English—, pull request and a green CI. The
   maintainer's approval is part of the gate only if more than one person writes
   code in the repo: while it is one, the agent merges on green and says so
   (vault: `convenciones-git`, «La puerta a `main`»). The merge is done
   **locally** with `git merge --ff-only`: it keeps the SHA that was tested and
   the signature.
2. **Before going in, it is tried in every consumer.** The one that asked for the
   change, in its own PR with the pin pointing at the branch. The one in
   production, built in a separate copy —without touching its repo—:
   svelte-check and the SCSS of its `main.scss`, first with its current pin and
   then with the new one, comparing the CSS it would receive.
3. **The history of `main` is never rewritten.** A pin is a SHA; if it
   disappears, the consumer's install stops resolving. No `--force`, `rebase` or
   `reset` on `main`.
4. **A consumer pins only SHAs that are on `main`.** One from a branch is good
   for as long as its PR lasts; if the branch is rebased, the SHA changes and the
   pin is left dangling.
5. **Anything incompatible carries a `!`** in the commit and an entry in «Al
   mover el pin» in the CHANGELOG: what the consumer has to do and what happens
   if it does not.
6. **Everything is always pushed.** No work stays only on disk: each verified
   commit is pushed, and a session ends with a clean tree and `main` equal to
   `origin/main`.

The why of each rule is in Lantano's vault, `convenciones-git`, «Una librería:
Inox UI».

## Prefixes

- CSS classes: `ix-*` — example: `ix-btn`, `ix-page__header`, `ix-grid-stats`
- CSS tokens: `--ix-*` — example: `--ix-sp-4`, `--ix-color-primary`, `--ix-r-md`
- Inox UI **does not define colors**. The `--ix-color-*` tokens are empty variables. Each consuming product fills them in its own theme file.

## Available components (32)

**Primitives** (`src/lib/components/primitives/`):
- `IxAvatar` — avatar with photo + fallback to an initial, props: `name`, `src?`, `size?` (`sm | md | lg`), `alt?`. Shows the photo if it loads; falls back to the initial over the brand gradient if there is no `src` or the image fails (`onerror`)
- `IxBtn` — button with variants: `primary | outline | secondary | ghost | danger`, sizes: `sm | md | lg`; `form` to submit a form from outside it (the footer of an `IxModal`); `loading` while what it does is under way: it shows a spinner, does not respond and keeps the focus
- `IxBtnIcon` — icon-only button, props: `title` (a11y), `danger`, `disabled`, `size` (`sm` 24px · `md` 28px · `lg` 32px, the height of an `IxBtn` sm)
- `IxBtnOauth` — button to sign in with another account, props: `provider` (`google | github`), `href`, `disabled`
- `IxBadge` — status label, variants: `ok | warn | err | info | neutral`
- `IxCard` — container with an elevated surface
- `IxIcon` — inline SVG icon from the Lucide catalog, props: `name`, `size`, `ariaHidden`
- `IxNotificationBell` — the bell in the bar, with its panel, props: `items` (`AlertItem[]`), `loading`
- `IxThemePicker` — the button that cycles through the three themes (light, dark, the system's)
- `IxSpinner` — animated loading indicator, props: `size` (px), `label` (aria)
- `IxSkeleton` — a loading bar shaped like the data, props: `width`, `height`. Its look comes from optional `--ix-skeleton-*` tokens —corners, height, the two opacities of the pulse, its duration and curve—, each with a fallback, listed in `style/components/_skeleton.scss`
- `IxSkeletonText` — lines of text that are loading, for the body of a card, props: `lines`, `label`
- `IxTabs` — tabs with the WAI-ARIA pattern (arrows, Home and End), props: `tabs` (`TabItem[]`), `value` (bindable), `label` (aria), `onchange?`; the panel is the `children`, and the consumer decides what goes in it based on `value`

**Forms** (`src/lib/components/forms/`):
- `IxInput` — text field, props: `label`, `type`, `placeholder`, `error`, `disabled`, `required`, `stepper` (− and + on a number), `revealable` (see the password), `autocapitalize` and `spellcheck` (for a username or a code, `none` and `false`)
- `IxInputTel` — phone number, grouped as it is typed
- `IxSelect` — styled native select
- `IxToggle` — boolean switch
- `IxToggleRow` — row with label + description + toggle; `error` goes below the row
- `IxChip` — chip that turns on and off (`aria-pressed`, a check mark when on), props: `pressed` (bindable), `disabled`, `describedby`, `onchange?`; to pick several from a short list in plain sight
- `IxChoice` — one option out of a few, in plain sight: a radio group (WAI-ARIA, arrows, Home and End) in a grid of equal-width buttons —two in halves, three in thirds, the rest in even rows: four that do not fit in one go two and two—, props: `options` (`{ value, label }[]`), `value` (bindable), `label` (aria), `describedby?`, `onchange?`; `--ix-choice-min` sets a button's minimum width (88px)

**Layout** (`src/lib/components/layout/`):
- `IxShell` — the app's root container (sidebar + topbar + content)
- `IxSidebar` — side navigation with collapse and mobile drawer
- `IxTopbar` — top bar with mobile hamburger, user menu and context switching (`contexts`, `onContextSelect`, `contextLabel`, `contextAction`, `onContextRestore`: contexts with `inactive` go at the bottom, with «Reactivar», because a deactivated one cannot be entered; `places`, `onPlaceSelect`, `placeLabel`: the second level —branch and register—, a grouped list opened from «Sucursal · Caja ⇅»; with two or more options —or with an action at the bottom, like «Nueva empresa»— the first level of the context becomes the ⇅ button that opens the list; on a phone, an icon button. Levels are separated with «·», not with «›»)

**Data** (`src/lib/components/data/`):
- `IxBarChart` — CSS bar chart, props: `bars: {label, value}[]`, `height?`, `formatValue?`, `emptyText?`
- `IxDataTable` — typed table with configurable columns, generic `<T>`
- `IxSkeletonTable` — a table that is loading: the real headers and skeleton rows as tall as the real ones, props: `headers`, `rows`, `lines` (2 if the first column has a name and a line below it), `label`. With `.ix-appear`, the content that replaces it comes in with a 120 ms fade
- `IxStatCard` — metric card with label, value, unit and chromatic accent

**Feedback**:
- `IxToast` — a single floating notification
- `IxToastProvider` — toast container, must wrap the root app
- `IxModal` — a modal `<dialog>`. How it comes in, leaves, replaces another one and settles when its content changes is in `src/lib/modal-motion.ts`, once for everyone: a product does not animate a modal on its own
- `IxAlert` — the notice of a form or a screen, for what does not belong to a field; without `message` it takes no space. `variant="ok"` is for what went well inside an `IxModal` that stays open: a toast ends up behind its backdrop, and raising it above does not work —its «×» reaches the modal, which closes—; `warn` and `info` too. With `onclose` it carries its cross and calls it when touched —what happens to the focus is the consumer's call, because the button that had it disappears—. `err` and `warn` are announced as `alert`, `ok` and `info` as `status`
- `IxConfirm` — the question before something not done by accident: no header, the title and one line centered, two text buttons sharing the width, the one that acts first; props `open` (bindable), `title`, `message`, `confirm`, `cancel?`, `danger?`, `busy?`, `onConfirm`. The focus starts on the one that does nothing

## Composables (Svelte context)

- `provideShell(opts)` / `useShell()` — shell state (theme, collapsed, mobile drawer)
- `provideToast()` / `useToast()` — toast queue
- `useForm({ check, explain })` — the state of a form validated on save: its own errors and the server's together, focus on the first one, a single submission at a time. It does not use context: one per form. Inox UI shows the error, it does not decide what is valid; the rule lives in each product's backend (vault: `ingenieria/stacks/formularios.md`)

## Actions

- `use:tooltip={'Editar'}` or `use:tooltip={{ text, tone: 'danger' }}` — the name of an icon button in a balloon above it, on mouse hover or keyboard focus; never on touch. The button keeps its own `aria-label`: the balloon is `aria-hidden`, so a screen reader does not hear the name twice. One balloon per page, in the top layer (`popover`), placed by JS —`anchor-name` is not in Firefox yet—; it copies the `--ix-tooltip-*` tokens from the button, because it lives in the `body` —the font too, `--ix-tooltip-font-family`, or else the page's: never the button's own, since a `<button>` does not inherit it—. Esc, a click, scroll or resize close it, and the pointer can cross onto it (WCAG 1.4.13). Styles and tokens in `style/components/_tooltip.scss`

## Main CSS classes

```
Structural layout:
  ix-shell, ix-main-container, ix-page-slot
  ix-sidebar, ix-sidebar--collapsed, ix-sidebar--mobile-open
  ix-topbar
  ix-page, ix-page__header, ix-page__title, ix-page__sub, ix-page__actions

Grids:
  ix-grid-stats          auto-fill stat cards (min 200px)
  ix-grid-2              2fr / 1fr content + side
  ix-cols + ix-cols-1/2/3/4/auto    explicit columns
  ix-form-grid + ix-form-grid--2/3  forms in columns
  ix-toolbar, ix-toolbar--between, ix-toolbar--end

States:
  ix-state               centered container
  ix-state--error        red variant
  ix-state__icon, ix-state__title, ix-state__text

CSS components:
  ix-btn, ix-btn--primary/outline/secondary/ghost/danger
  ix-btn--sm/lg, ix-btn--full
  ix-btn-icon, ix-btn-icon--danger
  ix-badge, ix-badge--ok/warn/err/info/neutral
  ix-alert, ix-alert--ok/warn/info, ix-alert--dismissible, ix-alert__close
  ix-confirm, ix-confirm--danger, ix-confirm__title/message/yes/no
  ix-check
  ix-card
  ix-input, ix-select, ix-field, ix-label
  ix-toggle, ix-toggle-row
  ix-chip, ix-chip--on
  ix-table, ix-table-wrap
  ix-stat-card
  ix-modal, ix-modal__header, ix-modal__body, ix-modal__footer
  ix-modal--sm/lg/xl
  ix-toast
  ix-avatar, ix-avatar--sm/md/lg, ix-avatar__img
  ix-spinner
  ix-skeleton, ix-skeleton--bar, ix-skeleton-text, ix-skeleton-table, ix-appear
```

## Structural tokens (`style/tokens.scss`)

```
Spacing:    --ix-sp-1/2/3/4/5/6/8/10/12  (4px → 48px)  ← how much
Rhythm:     --ix-gap-inline/item/block/section/zone            ← when
Radius:     --ix-r-xs/sm/md/lg/xl/full
Fonts:      --ix-font-ui, --ix-font-brand, --ix-font-mono
            (optional, falling back to mono: --ix-font-input, --ix-font-chrome)
Sizes:      --ix-font-size-xs/sm/md/lg/xl/2xl/3xl/4xl
Shadows:    --ix-shadow-sm/md/lg
Z-index:    --ix-z-base/raised/overlay/modal/toast/topbar
Transition: --ix-t-fast/normal/slow, --ix-ease

Colors (empty, the consumer fills them):
            --ix-color-primary, --ix-color-primary-hover, --ix-color-primary-text
            --ix-color-accent, --ix-color-secondary, --ix-color-neutral
            --ix-color-bg, --ix-color-surface, --ix-color-surface-alt
            --ix-color-text, --ix-color-text-muted, --ix-color-text-disabled
            --ix-color-border, --ix-color-border-focus
            --ix-color-danger, --ix-color-success, --ix-color-warning, --ix-color-info
            (and their -bg, -border, -subtle variants)
```

⚠️ **Fonts are opt-in, but `--ix-font-mono` is NOT optional if you use forms.**
`_forms.scss` applies `var(--ix-font-input, var(--ix-font-mono))` to `.ix-input`,
`.ix-select` and `.ix-textarea` — that is, **unless the consumer defines
`--ix-font-input`, every form field comes out monospaced**. If it does not
`@use 'style/fonts/jetbrains-mono'` and does not serve the `.woff2` files, the
cascade falls to the system's generic `monospace`, which is the least controlled
font in the stack: Consolas on Windows, DejaVu Sans Mono on Linux, Menlo on
macOS.

That already caused a real bug in LDT (2026-08-22): the underscore in a username
like `qa_ana` looked **invisible** in the input, because each of those fonts
draws `_` at a different height and some leave it outside the field's visible
area. It looked like CSS clipping and it was not —the box is 28px for 14px of
text—: it was a font the design system asks for and the product never loaded.

Monospace in inputs **is the default, and it is intentional**: in an email or a
password, telling `l` from `1` and `O` from `0` matters. A consumer can point
`--ix-font-input` at another family —a product where what gets typed is names
and descriptions, not credentials—; it is its decision, and in making it, it
leaves the disambiguation to the fields that need it, with `.ix-font-mono`.

**`--ix-font-chrome` is the same for the interface text** that today is in mono
for style and not out of need: navigation items, badges, card subtitle, user
role, palette section. Undefined, mono.

**The weights requested have to exist as files.** The components ask for 400,
500, 600 and 700. Inter brings 400, 500 and 600; 700 falls to 600, which is
real. A weight that does not exist does not fail: the browser fabricates it by
thickening the closest one.

**Rule for the consumer**: if you use `.ix-input`, load `fonts/jetbrains-mono`
and copy `assets/fonts/JetBrainsMono-{Regular,Medium}.woff2` to wherever you
serve `/fonts/`. With `fonts/inter`, all **three** go:
`Inter-{Regular,Medium,SemiBold}.woff2`.

## How to add a new component

1. **CSS** — create `style/components/_component-name.scss` with classes `ix-name-*`
2. **Aggregator** — add `@forward 'components/component-name'` in `style/components.scss`
3. **Svelte** — create `src/lib/components/category/IxComponentName.svelte` using runes
4. **Export** — add `export { default as IxComponentName } from '...'` in `src/lib/index.ts`
5. **Catalog** — add a demo and sample code in `web/src/routes/inox-ui/+page.svelte` (Didimio)

## How to add an icon

Inox UI uses an inline catalog of Lucide icons (ISC license). To add one:

1. Add an entry to the `ICONS` object in `src/lib/icons.ts`, shaped like
   `'kebab-name': ['<inner SVG markup>', 'Etiqueta en español']`: the label is
   user-facing, so it is in Spanish. The markup accepts `<path>`, `<circle>`,
   `<polyline>` and `<line>` (see `user-cog`), not only paths. **No** type has to
   be touched: `ICONS` is `Record<string, [string, string]>` and `ICON_NAMES` is
   derived from `Object.keys`, so the icon becomes available on its own.
2. Add a demo in the «Íconos» section of the `/inox-ui` catalog

Icons are rendered via `IxIcon` with `name="icon-name"` — never as external SVG files.

A few come from Google's **Material Icons** (Apache 2.0), filled, under the
`material-` prefix: their `<path>` carries `fill="currentColor" stroke="none"`,
which overrides the stroke `IxIcon` sets for Lucide. They are taken from
`github.com/google/material-design-icons`, never redrawn.

## The Bootstrap language

Inox UI speaks two languages. Its own is the default. The second,
**Bootstrap's**, lives in `style/bootstrap.scss`: optional, not in
`main.scss`, and it applies inside an element with the `ix-bootstrap` class.
It gives the **same components** Bootstrap 5's shape —measures, focus, modal,
alert, checkbox, placeholders—, rebuilt and measured, never a copied file. It
is a class and not a second set of components because the logic —focus,
modal motion, a form's errors— is one, and two APIs for the same thing is
what Inox UI exists to avoid.

**The shape is Bootstrap's; the color stays the product's.** Every color
comes from the `--ix-color-*` tokens, and what Bootstrap derives —a hover 15 %
darker, a 25 % halo, an alert's fill— is derived the same way with
`color-mix`. Font sizes are relative to the container: the product sets its
base size there, as Bootstrap sets it on the body. Four tokens of its own, all
optional and documented in the file's header. Anything a particular template
adds on top of Bootstrap —its palette, its bar— is the product's, not this
file's.

## Critical rule of universality

Inox UI's CSS layer **must not assume anything about the framework**. Do not use:
- Svelte syntax in `.scss` files
- JS/TS variables in tokens
- An `@layer` that breaks the consumer's cascade

If a class needs JS behavior (modal open/close, drawer, toast queue), the CSS defines the presentation and the Svelte component manages the state.

## Accessibility (WCAG AA minimum)

- Every interactive element has an `aria-label` or visible text
- Minimum contrast 4.5:1 for normal text, 3:1 for UI elements and large text
- Focus ring visible on everything interactive (`--ix-focus-ring`)
- Correct ARIA roles in modals (`role="dialog"`, `aria-modal="true"`)
- Decorative images: `aria-hidden="true"` or `alt=""`
- Responsive mobile-first — nothing breaks in a narrow viewport

## Third-party skills

Third-party skills live in `.agents/skills/`, pinned by commit in
`skills-lock.json` and linked from `.claude/skills/`, so an update arrives as a
reviewable diff. `frontend-design` (Anthropic, Apache-2.0) is only in this
repo, and it is written for pages with an identity of their own: here it informs
structure, spacing and copy, and never picks a palette or a typeface, which
belong to each product. `modern-web-guidance` (GoogleChrome, Apache-2.0): read its
`guides/` from disk; the `npx` it asks for downloads a package, and downloads
need Marcelo's OK. That one, at the same commit, is also in Didimio, Neodimio
and RustKnight. None of it reaches a consumer: `files` in `package.json` leaves
it out of the package.
