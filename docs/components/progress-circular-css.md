---
component: progress-circular-css
description: A ring that fills up to a value, or turns during a wait of unknown length.
category: progress
tags: []
keywords: percentage chart gauge
preview: progress-circular-css/progress-circular-css-regular-primary#sized
---

# Progress Circular CSS

<Demo name="progress-circular-css/progress-circular-css-regular-default" only="default,thin,simplified" min="12em" />

```vue-html
<UiProgressCircularCss :value="50" label="Upload" color="primary" />
```

For a picture or a caption in the middle, take [Progress Circular SVG](/components/progress-circular-svg).

## Try it

<Playground of="UiProgressCircularCss" />

## Versions

<Demo name="progress-circular-css/progress-circular-css-regular-default" only="numberless,sized,engaged,disabled" min="12em" />

## Waiting

Without a `value` the ring turns.

<Demo name="progress-circular-css/progress-circular-css-regular-default" only="indeterminate" />

## Active colours

<Demo name="progress-circular-css/ours-triggers" min="11em" />

## A value that changes

<Demo name="progress-circular-css/vue-value" />

## Use

A way to stop a turning ring, and playing `once` again: [Loaders and moving marks](/guide/loaders).

### You must

- `value` goes from 0 to 100, not from 0 to 1. For "3 of 5" write `:value="(3 / 5) * 100"`.
- Give a turning ring beside a text a way to stop: `animate="active"`, with `active` bound to your own switch.
- In a flex row write `style="flex: none"` on the ring and `align-items: center` on the row, or it is squeezed into an oval.
- Set `size` where the container takes its width from its content, as a floating box does: the ring is as wide as its container, and there it has no width.

### Keyboard and screen readers

- The drawn number is not read by itself: `label` says what is measured. To have "3 of 5" read in place of the percentage, add `aria-valuetext="3 of 5"`.
- A change is not announced. When the work is done, say so in a `role="status"` text of your own.

### Good to know

- It is a `<div>`: not inside a `<p>`.
- With reduced motion the value stands at once, and a turning ring stands still.
- On a light page a role colour is pale: keep the number, or put a word beside the ring.

<Api name="progress-circular-css" />

<style>
/* The ring itself is as wide as its container. */
.page-progress-circular-css .demo-live > .progress-circular-css {
    --progress-circular-css-size: 11rem;
}
</style>
