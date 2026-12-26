---
component: progression-book-side
description: A book seen from the side, whose pages turn one way and then back, for a wait.
category: progress
tags: [loop]
keywords: loading spinner
preview: progression-book-side/progression-book-side-primary#default
---

# Progression Book Side

<Demo name="progression-book-side/progression-book-side-default" min="18em" />

```vue-html
<UiProgressionBookSide animate="always" label="Loading" />
```

## Try it

<Playground of="UiProgressionBookSide" />

## Sizes

<Demo name="progression-book-side/progression-book-side-sizes-default" min="18em" />

## Beside a word

<Demo name="progression-book-side/progression-book-side-label-default" />

## States

<Demo name="progression-book-side/ours-states" min="11em" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- The book moves only with `animate`. Without it, and where the system asks for less motion, it stays closed.

### Good to know

- It does not shrink with its column. In a narrow place set a smaller `size`, as a length.
- It does not show how far the work is.
- Only in Sass: `$number` (pages that turn) and `$multiplier` (delay between two pages). The component always writes 18 pages that can turn: a smaller `$number` leaves some still, a larger one adds none.

<Api name="progression-book-side" />
