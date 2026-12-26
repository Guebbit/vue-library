---
component: card-foil
description: A collectible card with foil on its frame, its picture and its emblem.
category: cards
tags: [new, hover, image]
keywords: collectible trading badge achievement hologram
preview: card-foil/card-foil-regular-default#default
---

# Card Foil

<Demo name="card-foil/card-foil-regular-default" min="18em" />

```vue-html
<UiCardFoil
    title="Lunar Moth"
    :image="{ src: '/moth.jpg', alt: 'A pale green moth' }"
    animate="hover"
/>
```

For badges, achievements, limited editions and member profiles. The texts lie on plain plates over the foil, never under it. Every part is optional.

## Try it

<Playground of="UiCardFoil" />

## Patterns

Fine lines, broken glass, or one metal in place of the rainbow: silver without a role, the role's colour with one, gold with the variable `metal-color`.

<Demo name="card-foil/card-foil-patterns-default" min="18em" />

## States

The variable `mask` shows the foil only where a second picture is painted.

<Demo name="card-foil/card-foil-states-default" min="18em" />

## Choose one

A touch screen has no hover: here a button makes its card `active`.

<Demo name="card-foil/vue-choose" min="18em" />

## Links

With `href` or `to` the whole card is one link. `current` marks the page the user is on. Or put a link in the slot.

<Demo name="card-foil/vue-link" min="18em" />

<Demo name="card-foil/ours-states" min="18em" />

## Use

### You must

- Put no other link or button in a card that is a link.
- Give a link or a button in the default slot its own margin and colour: a plain link stays the browser's blue, which is lost on a coloured or dark card.
- On a touch screen nothing hovers: use `animate="active"` with `active`, or `animate="always"`.

### Keyboard and screen readers

- Tab reaches a link card once, and focus tilts it like the pointer. Any other card is no stop, but it tilts while something inside has keyboard focus.
- All the text of a link card is its name, the picture's `alt` included. Keep it short, or pass `aria-label`.
- Give `headingLevel` the level that follows the page's own headings.
- For someone who asked for less motion the end pose is there at once.

### Good to know

- The card is `280px` wide. In a grid set the variable `width` to `100%`.
- Keep the emblem to a sign or two letters. Its colours are fixed, so it is readable at every angle.
- The picture in `mask` has the shape of the photo. Its address starts with `/` or `https://`: a relative one is looked for beside the stylesheet. One on another domain needs that server's leave (CORS), or the browser blocks it.
- Several sizes of a picture go in `image`, as `srcset` and `sizes`. A `<picture>` in the slot `media` is not cropped: give its `<img>` `display: block; width: 100%; height: 100%; object-fit: cover`.

<Api name="card-foil" />
