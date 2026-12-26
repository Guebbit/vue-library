---
component: card-event-lite
description: 'An event in one row: picture, date, place and actions.'
category: cards
tags: [image, event]
keywords: agenda date concert programme row
preview: card-event-lite/card-event-lite-agenda-primary#harbour
pageClass: wide-page
aside: false
---

# Card Event Lite

<Demo name="card-event-lite/card-event-lite-agenda-primary" wide />

```vue-html
<UiCardEventLite
    date="2030-08-14"
    title="Night sailing"
    :image="{ src: '/harbour.jpg', alt: '' }"
>
    <p>19:00 to 23:00</p>
</UiCardEventLite>
```

For a longer text pick [Card Event Long](./card-event-long); without a picture, [Card Event Minimal](./card-event-minimal).

## Try it

<Playground of="UiCardEventLite" />

## Outlined

`outline` takes the fill away and draws a line, always or only in that state.

<Demo name="card-event-lite/card-event-lite-border-default" wide />

## Phone layout

Used by itself in a window of 600px or less. `stacked` gives it at any width.

<Demo name="card-event-lite/card-event-lite-mobile-default" min="20em" />

## States

<Demo name="card-event-lite/ours-states" wide />

## Links

With `href` or `to` the whole card is one link. `current` marks the page the user is on.

<Demo name="card-event-lite/vue-link" wide />

## Languages

<Demo name="card-event-lite/vue-locale" wide />

## Use

### You must

- On a filled card with a `color` give the buttons one of their own, such as `surface`: they take the card's, and are then lost on it.
- Put no button or link in a link card.
- For an event of several days write `dateLabel`: without it only `date` is read aloud.
- Write `lang` on the card when `locale` is not the language of the page.

### Keyboard and screen readers

- A screen reader hears the whole date, once: "Wednesday, August 14, 2030". The year is in it with `hide-year` too, and the time also when it is not drawn.
- Give `headingLevel` the level that follows the page's own headings.
- Tab reaches a link card once, and Enter follows it. Any other card is no stop.

### Good to know

- It reacts only with `animate`, and with `outline="hover"`.
- On a page from a server the names of months and days change in some languages when it wakes up: [Server rendering](/guide/server#the-same-text-on-both-sides).
- The 600px of the phone layout is css-ui's Sass setting `$threshold-mobile`, not a variable.

<Api name="card-event-lite" />

<style>
/* The row takes the room of the page, the phone layout that of a column. */
.page-card-event-lite .demo-live > .card-event-lite {
    width: 100%;
}

.page-card-event-lite .demo-live > .card-event-lite.mobile-active {
    max-width: 360px;
}
</style>
