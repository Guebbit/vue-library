---
component: animation-rotating-squares
description: Two square frames that turn against each other.
category: animations
tags: [loop]
keywords: loader spinner loading wait
preview: animation-rotating-squares/animation-rotating-squares-default#size-and-frame
---

# Animation Rotating Squares

<Demo name="animation-rotating-squares/animation-rotating-squares-default" only="default" wide />

```vue-html
<UiAnimationRotatingSquares label="Loading orders" />
```

A loader: large for a whole page, small beside a text.

## Try it

<Playground of="UiAnimationRotatingSquares" />

## Versions

<Demo name="animation-rotating-squares/animation-rotating-squares-default" only="size-and-frame,solid,beside-a-word,disabled" />

## States

<Demo name="animation-rotating-squares/ours-states" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- Keep the default margin, or the corners cross what stands beside.

### Good to know

- The inside of a frame has the page's surface colour. On another ground set the variable `main-background` to that colour.

<Api name="animation-rotating-squares" />

<style>
/* The page's own colour inside the frames: only a worn theme paints this page with `--surface`. */
.page-animation-rotating-squares .vp-raw .animation-rotating-squares {
    --animation-rotating-squares-main-background: var(--worn-ground, var(--vp-c-bg));
}
</style>
