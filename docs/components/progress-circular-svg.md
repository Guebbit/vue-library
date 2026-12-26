---
component: progress-circular-svg
description: A ring that shows a value, with a caption or an image.
category: progress
tags: [icon]
keywords: percentage chart gauge
preview: progress-circular-svg/progress-circular-svg-variants-default#sized
---

# Progress Circular SVG

<Demo name="progress-circular-svg/progress-circular-svg-variants-default" only="default,caption,thick" min="12em" />

```vue-html
<UiProgressCircularSvg :value="60" label="Upload" />
```

When nobody knows how far the work is, take [Progress Circular CSS](/components/progress-circular-css) without a `value`: that ring turns.

## Try it

<Playground of="UiProgressCircularSvg" />

## Picture

A veil over the picture keeps the number readable.

<Demo name="progress-circular-svg/progress-circular-svg-variants-default" only="image,image-overlay" />

## Empty, full, small

<Demo name="progress-circular-svg/progress-circular-svg-variants-default" only="empty,full,sized" min="12em" />

## States

<Demo name="progress-circular-svg/progress-circular-svg-states-default" min="11em" />

## Your own variant

`fantasy-color` is not in the library. It shows what a class of yours can do.

<Demo name="progress-circular-svg/progress-circular-svg-custom-default" />

## A value that changes

<Demo name="progress-circular-svg/vue-value" />

## Use

### You must

- `value` goes from 0 to 100, not from 0 to 1. For "3 of 5" write `:value="(3 / 5) * 100"`, and check a division by zero yourself: without a number the ring stands at `0%`.
- In a flex row set `size` and write `style="flex: none"` on the ring, and `align-items: center` on the row. Stretched beside something taller, the number leaves the centre.
- Over a photo set `overlay-opacity`, or the number is hard to read.

### Keyboard and screen readers

- Neither the number nor the caption is read by itself: `label` says what is measured. To have "3 of 5" read in place of the percentage, add `aria-valuetext="3 of 5"`.
- A change is not announced. When the work is done, say so in a `role="status"` text of your own.

### Good to know

- It is a `<div>`: not inside a `<p>`.
- The ring is as wide as its container.
- The caption is one short word: the ring cuts a longer one.
- With reduced motion the ring shows a new value at once.

<Api name="progress-circular-svg" />
