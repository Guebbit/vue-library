---
title: Buttons
order: 40
---

# Buttons

What is true for `UiButton` and for the five special buttons: Cyberpunk, Expressive, Icon Focus, Neon and Parallelogram.

## In a form

Write `type="submit"` on the button that sends. A button without a `type` sends nothing.

```vue-html
<UiButton type="submit" animate="hover">Save</UiButton>
```

## Keyboard and screen readers

- Tab reaches every button. Enter and Space press it.
- With `href` or `to` it is a link: Enter follows it.
- A button with only an icon needs a `label`. It is what a screen reader reads.
- An icon beside a text only decorates: write `aria-hidden="true"` on an svg, `alt=""` on a picture.
- `size="xs"` and `chip` have less than 24px to tap: leave room around them.

## Motion

A button reacts only with `animate`. The one exception is [Neon](/components/button-neon), whose lines run by themselves.

`animate="always"` never stops, and moving things beside a text need a way to stop. For a loop the user can stop take `animate="active"` with `pressed`, and switch `pressed` off.

## In a group

`UiButtonGroup` takes `UiButton` alone. A special button inside it is drawn as if it stood alone.
