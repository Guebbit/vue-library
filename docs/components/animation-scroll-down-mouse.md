---
component: animation-scroll-down-mouse
description: 'A mouse outline with a dot that falls inside it: a hint that the page goes on below.'
category: animations
tags: [loop]
keywords: hint more below
preview: animation-scroll-down-mouse/animation-scroll-down-mouse-default#with-chevron
---

# Animation Scroll Down Mouse

<Demo name="animation-scroll-down-mouse/animation-scroll-down-mouse-hero-default" wide />

```vue-html
<UiAnimationScrollDownMouse
    href="#next-section"
    animate="hover"
    label="Scroll down"
/>
```

## Try it

<Playground of="UiAnimationScrollDownMouse" />

## Versions

<Demo name="animation-scroll-down-mouse/animation-scroll-down-mouse-default" />

## Motion

`active` waits for the prop of that name; `once` runs one loop.

<Demo name="animation-scroll-down-mouse/ours-states" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- Put it in a flex or grid parent, or give it `style="width: fit-content"`: in an ordinary block the link is as wide as the block.

### Keyboard and screen readers

- A link needs a `label`. Without `href` or `to` it only decorates, and is hidden from screen readers.
- Tab reaches the link, Enter follows it.
- The mouse is 0.6 as wide as its `size`. Below `40px` give a link some `padding`, or it is under 24px wide.
- On a light page a role colour is too pale for a link: `:vars="{ 'outline-color': 'var(--on-surface)' }"`, or a visible word beside it.

### Good to know

- Smooth scrolling is your css (`scroll-behavior`). With `to`, moving to a `#hash` is the work of your router's `scrollBehavior`.

<Api name="animation-scroll-down-mouse" />
