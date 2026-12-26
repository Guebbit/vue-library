---
component: card-glow
description: 'A card with light on its edge: at rest a short light goes around it, and the edge opens into a ring of colour.'
category: cards
tags: [new, hover, loop, image, icon]
keywords: light shine border ring plan feature
preview: card-glow/card-glow-regular-default#default
---

# Card Glow

<Demo name="card-glow/card-glow-regular-default" min="18em" />

```vue-html
<UiCardGlow
    overline="New"
    title="Live captions"
    href="/captions"
    animate="hover"
/>
```

For the plan you recommend, a new feature, an AI product: one or two on a page, not a grid of them.

## Try it

<Playground of="UiCardGlow" />

## Variants

`glow="spectrum"` turns the role's colour through every hue. `glow="backlit"` has no light on the edge, and a soft one behind the card. `paused` keeps the light in its place.

<Demo name="card-glow/card-glow-variants-default" min="18em" />

## States

With `animate="always"` the ring stays open and turns. A disabled card is dark. With `elevation="flat"` nothing falls on the page.

<Demo name="card-glow/card-glow-states-default" min="18em" />

## Links

With `href` or `to` the whole card is one link. `current` marks the page the user is on.

<Demo name="card-glow/vue-link" min="18em" />

## Stop the light

The light never ends by itself, so give people a button that stops it.

<Demo name="card-glow/vue-still" min="18em" />

## Once and active

<Demo name="card-glow/ours-looks" min="18em" />

## Use

### You must

- With `animate` the light goes on by itself. Give people a way to stop it: a button that sets `paused`. That it waits under the pointer, or while the keyboard is inside, is not enough.
- `animate="once"` turns for twice the time in `lap`: 14 seconds, unless you shorten it. Under 5 seconds it needs no button.
- Put no link or button in a link card. For an action write a button in the slot `footer`.

### Keyboard and screen readers

- Tab reaches a link card once, and Enter follows it. Any other card is no stop, but the ring opens while something inside has keyboard focus.
- Give `headingLevel` the level that follows the page's own headings. `overline` and `subtitle` are never headings.
- An icon that only decorates needs `aria-hidden="true"`.
- `disabled` on a card that is no link is a look: a button in it still works.

### Good to know

- `animate="active"` moves before it is active. For a card that rests until then, bind `animate` itself.
- The light does not move for someone who asked for less motion.
- The role colours the light, not the card. The second colour of the ring is the role's active colour.
- The card cuts what leaves it: a menu inside must open in the top layer (`popover`).

<Api name="card-glow" />
