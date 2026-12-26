---
component: animation-status-circle
description: 'A dot with a halo that pulses: something is live, new or busy.'
category: animations
tags: [loop]
keywords: badge online dot live
preview: animation-status-circle/animation-status-circle-default#active
---

# Animation Status Circle

<Demo name="animation-status-circle/animation-status-circle-list-default" wide />

```vue-html
<span>
    <UiAnimationStatusCircle animate="always" color="primary" />Online
</span>
```

A pulsing, a still and a hollow dot are told apart without colour.

## Try it

<Playground of="UiAnimationStatusCircle" />

## States

<Demo name="animation-status-circle/animation-status-circle-default" min="11em" />

<Demo name="animation-status-circle/ours-states" />

## Pause

<Demo name="animation-status-circle/vue-pause" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- Write the word on the same line as the tag: the dot brings its own space.

### Keyboard and screen readers

- The dot is hidden from screen readers: write the status in the text beside it. When it changes while the page is open, your app announces the text.
- Do not tell two states apart by colour alone: use `variant="outlined"` or the pulse too.

### Good to know

- It is `1em` wide and follows the font size around it; for one dot, `style="font-size: 1.5em"`.
- `hover` answers on the dot only. To pulse when a whole row is pointed at, use `animate="active"` and set `active` from the row.

<Api name="animation-status-circle" />
