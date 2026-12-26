---
component: card-event-minimal
description: 'The smallest event card: a date, a title and an action.'
category: cards
tags: [icon, event]
keywords: agenda date programme row schedule
preview: card-event-minimal/card-event-minimal-programme-primary#programme
---

# Card Event Minimal

<Demo name="card-event-minimal/card-event-minimal-programme-primary" wide />

```vue-html
<UiCardEventMinimal
    date="2030-08-14"
    title="Night sailing"
    animate="hover"
/>
```

For a programme with many rows. With a picture, pick [Card Event Lite](./card-event-lite).

## Try it

<Playground of="UiCardEventMinimal" />

## Line

`line` shows the line below the card always, or only in that state.

<Demo name="card-event-minimal/card-event-minimal-border-default" wide />

## Stacked

`stacked` puts the parts one above the other at any width.

<Demo name="card-event-minimal/card-event-minimal-mobile-default" />

## States

<Demo name="card-event-minimal/ours-states" wide />

## Links

With `href` or `to` the whole card is one link. `current` marks the page the user is on.

<Demo name="card-event-minimal/vue-link" wide />

## Languages

<Demo name="card-event-minimal/vue-locale" wide />

## Use

### You must

- With a `color` on the card give the button one of its own, such as `surface`: it takes the card's, and is then lost on it.
- Put no `actions` in a link card.
- For an event of several days write `dateLabel`: without it only `date` is read aloud.
- Write `lang` on the card when `locale` is not the language of the page: the capitals follow it too, as in Turkish `HAZİRAN`.

### Keyboard and screen readers

- A screen reader hears the whole date, once: "Wednesday, August 14, 2030", with the time if `date` holds one.
- Give `headingLevel` the level that follows the page's own headings.
- Tab reaches a link card once, and Enter follows it. Any other card is no stop.

### Good to know

- It reacts only with `animate`. With `line="always"` and no `color`, hover changes nothing that can be seen.
- The whole card scales with `font-size` in `style`, padding and line apart.
- On a page from a server the names of months and days change in some languages when it wakes up: [Server rendering](/guide/server#the-same-text-on-both-sides).

<Api name="card-event-minimal" />

<style>
/* The row takes the room of the page. */
.page-card-event-minimal .demo-live > .card-event-minimal:not(.mobile-active) {
    width: 100%;
}
</style>
