---
component: button-parallelogram
description: A label on a skewed shape that tilts the other way while engaged.
category: buttons
tags: []
keywords: skew slanted tilt
preview: button-parallelogram/button-parallelogram-showcase-default#race
---

# Button Parallelogram

The shape is a half tint, and the label keeps the text colour of the place it stands in.

<Demo name="button-parallelogram/button-parallelogram-showcase-default" min="18em" />

```vue-html
<UiButtonParallelogram animate="hover" ends="hover">
    Go
</UiButtonParallelogram>
```

## Try it

<Playground of="UiButtonParallelogram" />

## States

<Demo name="button-parallelogram/button-parallelogram-default" min="11em" />

## Motion and ends

`ends` works beside `animate`, or alone.

<Demo name="button-parallelogram/ours-options" min="11em" />

## Toggle

<Demo name="button-parallelogram/vue-toggle" min="11em" />

## Use

Forms, keyboard, small sizes and groups: [Buttons](/guide/buttons).

### You must

- It tilts only with `animate`.
- A toggle needs `animate="active"` or `ends="active"` beside `pressed`, or it looks the same on and off.
- Not `color="surface"`: the shape has the colour of the page and cannot be seen.

### Good to know

- `ends` sets the two ends apart in colour, under the mouse as well as on keyboard focus. With a `color` it needs that role's active colour, from your theme or from `active-main-color` in `vars`.
- There are no sizes: write `style="font-size: 1.6em"`. The padding is in pixels and does not grow with it: set `padding` in `vars` too.
- A steep `tilt` on a large label sticks out at both sides: give the button a `margin` in `vars`.

<Api name="button-parallelogram" />
