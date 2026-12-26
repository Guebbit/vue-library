---
component: animation-scroll-down-arrow
description: 'A short label, and under it three chevrons that fall and fade: a hint that the page goes on below.'
category: animations
tags: [loop]
keywords: hint more below chevron
preview: animation-scroll-down-arrow/animation-scroll-down-arrow-default#default
---

# Animation Scroll Down Arrow

<Demo name="animation-scroll-down-arrow/animation-scroll-down-arrow-hero-default" wide />

```vue-html
<UiAnimationScrollDownArrow href="#next-section" animate="hover">
    Scroll down
</UiAnimationScrollDownArrow>
```

## Try it

<Playground of="UiAnimationScrollDownArrow" />

## Motion

<Demo name="animation-scroll-down-arrow/animation-scroll-down-arrow-default" min="11em" />

`active` waits for the prop of that name; `once` runs one loop.

<Demo name="animation-scroll-down-arrow/ours-states" min="11em" />

## Size and label

<Demo name="animation-scroll-down-arrow/animation-scroll-down-arrow-label-default" min="11em" />

## Disabled

<Demo name="animation-scroll-down-arrow/animation-scroll-down-arrow-disabled-default" />

## With a router

<Demo name="animation-scroll-down-arrow/vue-link" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- Keep the words: on a light page a role colour is faint, and the words always have the page's text colour.
- Not inside a `<p>`: it holds `<div>`, and the browser would close the paragraph before it.

### Keyboard and screen readers

- A link without words needs a `label`.
- Without `href` or `to` it only decorates, and without words it is hidden from screen readers.
- Tab reaches the link, Enter follows it.
- Without words the link is as wide as its `size`: below `24px` give it some `padding`.

### Good to know

- Smooth scrolling is your css (`scroll-behavior`). With `to`, moving to a `#hash` is the work of your router's `scrollBehavior`.
- It is as wide as its words, and words longer than `16em` wrap; the parent centres it.

<Api name="animation-scroll-down-arrow" />
