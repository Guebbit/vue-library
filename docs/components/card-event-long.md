---
component: card-event-long
description: 'The widest event card: date, picture, a text with its buttons, and icons at the far edge.'
category: cards
tags: [image, icon, event]
keywords: agenda date concert season programme
preview: card-event-long/card-event-long-season-primary#filled
pageClass: wide-page
aside: false
---

# Card Event Long

<Demo name="card-event-long/card-event-long-season-primary" wide />

```vue-html
<UiCardEventLong
    date="2030-09-03"
    title="The sound of planets"
    :image="{ src: '/planet.jpg', alt: '' }"
>
    <p>Played live under the open dome.</p>
</UiCardEventLong>
```

Under 700px of its own width the card stacks by itself. For one short row pick [Card Event Lite](./card-event-lite).

## Try it

<Playground of="UiCardEventLong" />

## Tonal

The quiet one, for a list of many events.

<Demo name="card-event-long/card-event-long-tonal-default" wide />

## Mobile mode

`stacked` keeps the stacked layout at any width.

<Demo name="card-event-long/card-event-long-mobile-default" wide />

## States

<Demo name="card-event-long/ours-states" wide />

## Links

With `href` or `to` the whole card is one link. `current` marks the page the user is on.

<Demo name="card-event-long/vue-link" wide />

## Languages

<Demo name="card-event-long/vue-locale" wide />

## Use

### You must

- With a `color` on the card give the buttons one of their own, or `variant="transparent"`: they take the card's, and are then lost on it.
- In the slot `icons` each link needs `aria-label`, its svg the class `card-icon`, and the `<a>` no class: css-ui styles only a link without one.
- Put no `actions` and no `icons` in a link card.
- For an event of several days write `dateLabel`: without it only `date` is read aloud.
- Write `lang` on the card when `locale` is not the language of the page.

### Keyboard and screen readers

- A screen reader hears the whole date, once: "Tuesday, September 3, 2030", with the time if `date` holds one.
- Give `headingLevel` the level that follows the page's own headings. `subtitle` is never a heading.
- Tab reaches a link card once, and Enter follows it. Any other card is no stop.

### Good to know

- It reacts only with `animate`.
- On a page from a server the names of months and days change in some languages when it wakes up: [Server rendering](/guide/server#the-same-text-on-both-sides).
- The card is as wide as its parent. In a parent that shrinks to its content, give one of the two a width.
- With another `height`, set css-ui's Sass setting `$threshold-mobile` to about twice that height plus 300px.

<Api name="card-event-long" />

<style>
/* The stacked card at the width of a column. */
.page-card-event-long .demo-live > .card-event-long-mobile {
    max-width: 400px;
}
</style>
