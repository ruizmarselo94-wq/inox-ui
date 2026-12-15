---
name: inox-ui-contrib
description: >-
  How to add or change something in Inox UI without breaking its universality.
  ALWAYS use it when touching this repo — a component, a token, an icon, a
  style — and also when deciding FROM ANOTHER PROJECT whether something missing
  should be added here or solved there. Enforces: tokens without chromatic
  values, zero product identity inside, a fallback so consumers do not break,
  and the separation between the universal CSS layer and the Svelte components.
---

# Contributing to Inox UI

Inox UI is Lantano's design system. **Several products consume it at once**
—Didimio, RustKnight, and whatever comes next—, each pinning it by commit SHA.

Everything that goes in here has to be useful to any of them. That is the only
rule, and all the others come out of it.

## The question that comes first: does it go here or in the product?

| It goes **here** | It goes in the **product** |
|---|---|
| A pattern more than one product can use | A screen, a flow, a business rule |
| Structure: spacing, typography, states, focus | A brand's color **values** |
| A generic component (`IxModal`, `IxTable`) | The composition of those components |
| A general-purpose icon | An icon that only makes sense in one domain |

**When in doubt, it goes here** — but neutral. An optional token in the library
is better than the same solution copied into three products.

If writing the component requires naming a product, a line of business or a
country for it to work, **you are solving the problem in the wrong place**.

## The three mistakes already made

They are here because they came back more than once.

1. **Product identity inside a type.** `Theme` once was
   `'dark' | 'light' | 'carbon' | 'stainless' | 'titanium'` — the theme names of
   **one** consumer, plus an accent dimension with its hex values. No other
   product could use the type without inheriting someone else's identity. Today
   it is `'dark' | 'light'` and each theme sets the values.

2. **A hardcoded country.** `IxFlag` drew Paraguay's flag inside the library. It
   was removed.

3. **A component that decides for the consumer.** The default `appName` was a
   product's name, so any other product that did not pass it showed someone
   else's brand.

## Tokens

- **`tokens.scss` declares the structure, not the values.** The `--ix-color-*`
  exist **empty**; the consumer fills them in its theme. Never put a color
  there.
- **A new token that an already existing component will consume is added with a
  fallback, and is not declared in `tokens.scss`**: declared empty, it is
  defined, and the fallback never kicks in. It is documented there in a comment.

  ```scss
  background: var(--ix-color-surface-chrome, var(--ix-color-surface));
  ```

  Without the fallback, every consumer that does not define it breaks silently
  when it bumps the pin. With it, whoever does not define it stays the same and
  whoever wants it turns it on.
- Document **why** the token exists, not only what it does. If it is an identity
  decision —whether the chrome advances or recedes, for instance— say so: it
  tells the consumer the choice is theirs.

## Components

1. **CSS** — `style/components/_name.scss`, classes `ix-name-*`, without a
   single hardcoded value: everything through tokens.
2. **Aggregator** — `@forward` in `style/components.scss`.
3. **Svelte** — `src/lib/components/<category>/IxName.svelte`, with runes.
4. **Types** — if it needs an enum of variants, in `src/lib/types.ts`. Make it
   **semantic**, not brand-based: `primary | danger`, not `rust | steel`.
5. **Export** — in `src/lib/index.ts`.
6. **CHANGELOG** — in `[Unreleased]`, explaining the why.

The CSS layer **cannot assume anything about the framework**: no Svelte syntax
in `.scss`, no JS variables in tokens. If something needs behavior (modal,
drawer, toast queue), the CSS defines the presentation and the Svelte component
manages the state.

## Accessibility — solved here, once

It is the weightiest reason for a pattern to live in the library: that no
product has to solve it again.

- **WCAG AA as the floor.** Text 4.5:1; interface elements 3:1 (1.4.11).
- The border of a control **without a fill** —`outline`, `ghost`, `btn-icon`— is
  its only visual identity and falls under 1.4.11. That is why
  `--ix-color-border-interactive` exists, separate from the decorative border.
- Type scale in `rem`, so it respects the system's zoom (1.4.4).
- `focus-visible` on everything focusable, with **a single inherited ring** —
  not one per component, or each one picks its own color and some of them fail
  the contrast.
- Minimum touch area of 44px (2.5.5). And **touch feedback**: hover is not
  enough on a touch screen.

## Versioning

**Once per batch, not per change.** There is no published package and each
consumer pins it by commit SHA, so the number describes but does not control.
What goes in lands in `[Unreleased]`; when the batch closes, that section takes
the number and the date, and `package.json` the same one. While it is `0.x`,
something incompatible raises the second number —and goes into «Al mover el
pin»—; anything else, the third.

## Before pushing

- [ ] `npm run check` at zero
- [ ] No chromatic value in `tokens.scss`
- [ ] No product, line-of-business or country name in code or types
- [ ] New tokens consumed by existing components have a fallback
- [ ] `CHANGELOG.md` updated in `[Unreleased]`, with the why
- [ ] If it is an incompatible change, which consumers touch it was checked

After pushing, **each product decides when to move its pin.** It is not bumped
on its behalf.
