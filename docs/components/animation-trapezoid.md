---
component: animation-trapezoid
description: A tilted shape behind the content of a button, a card or any box.
category: animations
tags: [hover]
keywords: tilt background shape button
preview: animation-trapezoid/animation-trapezoid-buttons-primary#default
---

# Animation Trapezoid

<Demo name="animation-trapezoid/animation-trapezoid-buttons-primary" only="default,outlined,offset,long" />

```vue-html
<UiButton
    color="primary"
    elevation="flat"
    animate="hover"
    :class="animationTrapezoidHostClass({ animate: 'hover' })"
    style="background: transparent"
>
    <UiAnimationTrapezoid />
    Send message
</UiButton>
```

The shape is an empty element inside yours. `animationTrapezoidHostClass` goes on the element that holds it, and moves every shape inside.

## Try it

<Playground of="UiAnimationTrapezoid" />

## More buttons

<Demo name="animation-trapezoid/animation-trapezoid-buttons-primary" only="echo,big,offset-big,disabled" />

## Cards

<Demo name="animation-trapezoid/animation-trapezoid-cards-primary" wide />

## Shapes

<Demo name="animation-trapezoid/animation-trapezoid-regular-default" />

## Own colours

<Demo name="animation-trapezoid/animation-trapezoid-colors-default" wide />

## What sets it off

<Demo name="animation-trapezoid/ours-triggers" />

## Use

### You must

- The element that holds the shape needs `position: relative` and `isolation: isolate`, or the shape goes to a wrong place or behind the page. `UiButton` and `UiCard` have them.
- Give `UiButton` and `UiCard` `animate` with the same word: the function moves the shape, `animate` changes the text with it.
- In `UiCard` put the shape in the slot `root`, not in the content.
- A plain element with a text needs `color: rgb(var(--on-main-color, var(--surface, 255 255 255)))` in its `style`, also with `color` in the function.
- A button or a card without a role needs `--on-main-color: var(--surface, 255 255 255)` in its `style`, or its text has the colour of the shape. Not with `variant="plain"` and an outlined shape.
- With `animate: 'active'` the element needs its own class `active`. For a toggle write `<UiButton :pressed="on" animate="active">`: without its own `animate="active"` the button has no class `active`, and the shape stays still.

### Keyboard and screen readers

- `hover` in the function answers to keyboard focus on the element or inside it, and a disabled button does not move its shapes.
- `animate` on the shape itself is for the mouse: `hover` answers only where nothing covers the shape, never in a card and never to the keyboard. It also moves in a disabled button.

### Good to know

- On a tall element the shape spreads out at the sides: set `perspective` to about a fifth of its height, and give the content more padding.
- Write the label beside the shape, not in it: there it would be tilted and soft.
- The function reaches every shape inside the element, those of a button in a card too. A shape with `disabled` stays at rest.
- Variables go on the shape, through `vars`. Written on the element around it, only the colours reach the shape.
- Up to 600px css-ui doubles the perspective. A `perspective` in `vars` holds at every width.

<Api name="animation-trapezoid" />

<style>
/* Room for the shapes that are larger than their element. */
.page-animation-trapezoid .demo-live > .animation-trapezoid-animate-on-hover:not(.button, .card) {
    margin-block: 24px;
}
</style>
