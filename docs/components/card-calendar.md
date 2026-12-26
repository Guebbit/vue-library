---
component: card-calendar
description: A date as a tear-off calendar leaf. Without the head it is a small date badge.
category: cards
tags: [hover, event]
keywords: date day month agenda badge
preview: card-calendar/card-calendar-regular-default#default
---

# Card Calendar

<Demo name="card-calendar/card-calendar-regular-default" />

```vue-html
<UiCardCalendar date="2030-08-14" />
```

## Try it

<Playground of="UiCardCalendar" />

## Sizes

Everything is in `em`: the `font-size` of the card, written in `style`, scales it.

<Demo name="card-calendar/card-calendar-sizes-default" min="10em" />

## In a list

<Demo name="card-calendar/card-calendar-list-default" />

## States

<Demo name="card-calendar/ours-states" min="10em" />

## Language and time zone

One moment in three places. The slot `head` puts the year first, as Japanese does.

<Demo name="card-calendar/vue-locale" min="12em" />

## Links

<Demo name="card-calendar/vue-link" min="10em" />

## Use

### You must

- Pass a day as text, `date="2030-08-14"`: it is the same day everywhere. `new Date('2030-08-14')` is midnight in UTC, and still the 13th in America.
- Without `timeZone` an instant is shown in UTC. Give the zone of the place, like `Europe/Rome`.
- Write `lang` on the card when `locale` is not the language of the page.
- As a link outside a flex or grid parent, write `style="display: block; text-decoration: none"`.

### Keyboard and screen readers

- A screen reader hears the whole date, once: "Wednesday, August 14, 2030". The month is in it with `hide-head` too, and the time also when it is not drawn.
- Tab reaches a link card once, and Enter follows it.
- For the leaf of today in a list write `aria-current="date"` on the card.

### Good to know

- The two clips stand 0.75em above the card: leave that room.
- It reacts only with `animate`.
- On a page from a server the names of months and days change in some languages when it wakes up: [Server rendering](/guide/server#the-same-text-on-both-sides).

<Api name="card-calendar" />
