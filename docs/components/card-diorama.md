---
component: card-diorama
description: 'A small stage behind a frame, as a paper theatre: two to five pictures stand at different depths, with the title in front.'
category: cards
tags: [new, hover, loop, image]
keywords: parallax depth layers scene stage paper theatre 3d destination game film
preview: card-diorama/card-diorama-regular-default#hover
---

# Card Diorama

<Demo name="card-diorama/card-diorama-regular-default" min="17em" />

```vue-html
<UiCardDiorama
    title="Lake Orvelle"
    :layers="[
        { src: '/sky.svg', alt: '' },
        { src: '/hills.svg', alt: '' },
        { src: '/trees.svg', alt: '' }
    ]"
    href="/lake"
    animate="hover"
/>
```

At rest the card is turned a little. Engaged, it turns to face you and the pictures slide into line, each by its own depth. For a destination, a game, a film, a product that deserves a scene.

## Try it

<Playground of="UiCardDiorama" />

## Formats

Upright, swaying by itself, or with two pictures and no frame.

<Demo name="card-diorama/card-diorama-formats-default" min="15em" />

## Pause the drift

The swaying never ends by itself, so give people a button that stops it.

<Demo name="card-diorama/vue-pause" min="15em" />

## Your own drawing

<Demo name="card-diorama/vue-layers" min="17em" />

## Links

With `href` or `to` the whole card is one link. `current` marks the page the user is on.

<Demo name="card-diorama/vue-link" min="17em" />

## Once and off

<Demo name="card-diorama/ours-states" min="15em" />

## Use

### You must

- `drift` with `animate="always"` moves without end. Give people a button outside the card that takes `animate` away: the card stops where it is. That it waits under the pointer and the keyboard focus is not enough on a touch screen, and with `animate="active"` it does not even wait.
- Put no other link or button in a link card, and in its slots only `<span>` for texts.
- Every picture but the first needs a transparent ground. A little is cut off on each side to hide the slide: keep what matters away from the edges.
- An inline `<svg>` in the slot `layers` needs `preserveAspectRatio="xMidYMid slice"`.

### Keyboard and screen readers

- Tab reaches a link card once, and focus turns it like the pointer. Any other card is no stop, and hides nothing. To let the keyboard turn it anyway, put a link in its text or write `tabindex="0"`.
- If the scene says something the title does not, give one picture an `alt`; the others keep `alt: ''`.
- Give `headingLevel` the level that follows the page's own headings.
- The scene does not move for someone who asked for less motion.

### Good to know

- On a touch screen nothing hovers: use `animate="active"` with `active` on the chosen card.
- `animate="once"` sways for twice the time in `drift-duration`: 14 seconds, unless you shorten it. Under 5 seconds it needs no button.
- Pictures from a server come as a plain array, which is a type error here. Type them as `UiCardDioramaProps['layers']`.
- The card is as wide as its container, and grows when the text is taller than the window.
- Only in Sass: `$portrait-ratio` and `$easing`.

<Api name="card-diorama" />
