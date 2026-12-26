---
component: progression-book-front
description: An open book whose pages turn one after the other, for a wait or for work in progress.
category: progress
tags: [loop]
keywords: loading spinner
preview: progression-book-front/progression-book-front-regular-primary#default
---

# Progression Book Front

<Demo name="progression-book-front/progression-book-front-regular-default" wide />

```vue-html
<UiProgressionBookFront color="primary" label="Loading" />
```

## Try it

<Playground of="UiProgressionBookFront" />

## Size, speed, colour

<Demo name="progression-book-front/progression-book-front-custom-default" min="11em" />

## States

`once` plays when the book appears. To play it again, press Play, or give the component a new `key` in your app.

<Demo name="progression-book-front/progression-book-front-states-default" min="8em" />

`always` turns in the role's active colours.

<Demo name="progression-book-front/ours-states" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- Without a `color` the pages take the theme's `--surface`. If the theme has none, set a `color` or `:vars="{ 'main-color': '255 255 255' }"`, or the lines show through the pages.
- Leave room above and below, about an eighth of the width: a turning page rises out of the box, and a parent with `overflow: hidden` cuts it.
- It is a `<div>`: not inside a `<p>` or a `<button>`.

### Good to know

- It keeps its width in a narrow column: set a smaller `size`, as a length.
- Only in Sass: `$multiplier` (wait between two pages) and `$number` (how many pages get a delay). The component always writes three pages.

<Api name="progression-book-front" />
