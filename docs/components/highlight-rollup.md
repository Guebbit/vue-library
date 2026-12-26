---
component: highlight-rollup
description: A fill that rolls in behind the content, two doors, or a sweep like light on glass.
category: highlights
tags: [hover, image]
keywords: fill doors mirror glass gloss reflection hover effect
preview: highlight-rollup/highlight-rollup-pictures-default#slanted
---

# Highlight Rollup

For a button take `UiButtonExpressive`, which has these fills and the button's own sizes and variants.

<Demo name="highlight-rollup/highlight-rollup-pictures-default" min="12em" />

```vue-html
<UiHighlightRollup href="/fields" from="top-left" animate="hover">
    The fields
</UiHighlightRollup>
```

## Try it

<Playground of="UiHighlightRollup" />

## Directions

<Demo name="highlight-rollup/highlight-rollup-directions-default" min="12em" />

## Doors

`animate` tilts the doors, `openOn` opens them.

<Demo name="highlight-rollup/highlight-rollup-doors-default" min="12em" />

## Mirror

<Demo name="highlight-rollup/highlight-rollup-glass-default" min="12em" />

## From a parent

`highlightRollupHostClass` gives any element around them the class that moves the doors and mirrors inside it.

<Demo name="highlight-rollup/highlight-rollup-parent-default" only="doors,doors-open" min="17em" />

## On a filled element

On an element filled in its colour role add `invert`: the two colours change places.

<Demo name="highlight-rollup/highlight-rollup-invert-default" min="13em" />

## Triggers

What moves without the pointer: while `active`, or always.

<Demo name="highlight-rollup/ours-triggers" min="17em" />

## Use

Other elements, links, and our own components in `as`: [Effect wrappers](/guide/effects).

### You must

- Without `animate` the fill never comes.
- The doors have no padding: give the element a size, and keep the text off the line where they meet.
- On a card filled in its role add `invert`. The fill covers the card's picture: only `kind="mirror"` suits a card with a picture.
- No belt or ribbon on that card: a rollup cuts what leaves its element.
- An element with `highlightRollupHostClass` and `animate: 'active'` also needs its own class `active`.

### Keyboard and screen readers

- Doors and mirrors move for the keyboard only if they, their content or the element around them can have the focus.

### Good to know

- On an outlined card with a role the title gets the fill's colour and disappears.
- The mirror is for pictures. On a plain box its corner looks like a stain.
- Another element keeps its own size, type and corner.

<Api name="highlight-rollup" />

<style>
/* The element is seen at rest too. */
.page-highlight-rollup
    .demo-live
    .highlight-rollup:not(.button, .highlight-rollup-doors, .highlight-rollup-mirror) {
    background-color: rgb(128 128 128 / 0.14);
}
</style>
