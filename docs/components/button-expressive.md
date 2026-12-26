---
component: button-expressive
description: A button with a solid drop, a sweep, doors or a second fill.
category: buttons
tags: [hover, icon]
keywords: rollup popup doors mirror push solid effect call to action
preview: button-expressive/button-expressive-showcase-default#solid
---

# Button Expressive

For the few actions that must stand out, one effect on each.

<Demo name="button-expressive/button-expressive-showcase-default" min="13em" />

```vue-html
<UiButtonExpressive color="primary" solid push-down animate="hover">
    Play
</UiButtonExpressive>
```

## Try it

<Playground of="UiButtonExpressive" />

## Effects

### Solid

The strongest: for the one action of a page. The drop is the colour of the button made darker.

<Demo name="button-expressive/button-expressive-elevation-solid-default" min="11em" />

### Popup

For an outlined or plain button, beside a filled main action.

<Demo name="button-expressive/button-expressive-popup-default" min="11em" />

### Rollup

The side in the name is where the sweep comes from.

<Demo name="button-expressive/button-expressive-rollup-default" min="14em" />

### Inverted

On a filled button `invert` swaps the two colours, so that the effect is seen.

<Demo name="button-expressive/button-expressive-invert-default" min="11em" />

### More effects

<Demo name="button-expressive/button-expressive-more-default" min="12em" />

## Look

### Beside a button

It is as tall as a `UiButton` of the same size.

<Demo name="button-expressive/button-expressive-beside-button-default" min="20em" />

### More looks

<Demo name="button-expressive/ours-options" min="12em" />

## Toggle

<Demo name="button-expressive/vue-toggle" min="12em" />

## Use

Forms, keyboard, small sizes and groups: [Buttons](/guide/buttons).

### You must

- An effect shows only with `animate`. The doors open with `openOn` in its place; with `animate` they only tilt.
- A popup on a filled button needs `invert`, or a role with an active colour. With no role nothing is swapped.
- The doors on a filled button need `invert` too: with a role they have the colour of the fill behind them.
- `solid` wants a `color`: the drop is that colour, darker. Beside `elevation`, `solid` is what is drawn.

### Good to know

- `invert` is never set by itself.
- `xs` and `pushDown` together with an `effect` are type errors: `xs` would lose its larger area to tap.
- `popup-bounce` moves the label too only if the label is one element: write `<span>Bounce</span>` for that.

<Api name="button-expressive" />
