---
component: list-opening-hours
description: A week of opening hours, with a stripe behind each row. Today is green and bold, a closed day is red.
category: text
tags: []
keywords: week shop time closed
preview: list-opening-hours/list-opening-hours-regular-default#default
---

# List Opening Hours

<Demo name="list-opening-hours/list-opening-hours-regular-default" only="default" wide />

```ts
import type { OpeningHoursItem } from '@guebbit/vue-ui';

const week: OpeningHoursItem[] = [
    { day: 1, closed: true },
    { day: 2, hours: '10.00 - 24.00' },
    { day: 'Public holidays', hours: '10.00 - 13.00' }
];
```

```vue-html
<UiListOpeningHours
    :items="week"
    today="auto"
    time-zone="Europe/Rome"
/>
```

## Try it

<Playground of="UiListOpeningHours" />

## States

<Demo name="list-opening-hours/list-opening-hours-regular-default" only="states,disabled" min="17em" />

## Narrow column

The day wraps first, then the hours go under it.

<Demo name="list-opening-hours/list-opening-hours-narrow-default" wide />

## Infinite

The stripes run to both edges of the window, here of the frame.

<div style="overflow: clip">

<Demo name="list-opening-hours/list-opening-hours-infinite-default" wide />

</div>

## Looks of List

<Demo name="list-opening-hours/ours-list-looks" wide />

## Today

With `today="auto"` the row of today is found by itself, in the zone of the shop.

<Demo name="list-opening-hours/vue-today" />

## Another language

<Demo name="list-opening-hours/vue-language" min="17em" />

## Use

### You must

- `day` counts from Monday, 1, to Sunday, 7, or is a text of your own. JavaScript's `getDay()` gives 0 for Sunday: write 7.
- `timeZone` is the shop's, not the visitor's. Without it, `today="auto"` takes the day in UTC, which is the wrong one for some hours.
- Give server and browser the same `locale`.
- An svg in a slot takes `class="icon"`.

### Keyboard and screen readers

- Safari does not announce a list without bullets as one. Where it matters, write `role="list"` on it.

### Good to know

- `today="auto"` marks the row when the page has loaded, and does not move at midnight. A number puts the mark in the server's HTML too. For a row whose day is a text, write `today` on its item.
- The day names follow `locale`. `closedLabel` and `hours` are yours to translate.
- On a page from a server the names of the days change in some languages when it wakes up: [Server rendering](/guide/server#the-same-text-on-both-sides).
- An item without `hours` that is not `closed` is a note: one text, at the start of the row.
- A parent with `overflow: hidden` cuts the stripes of `infinite` at its edge.

<Api name="list-opening-hours" />

<style>
/* The lists fill their tile. */
.page-list-opening-hours .demo-live:has(> .list-opening-hours) {
    align-items: flex-start;
}

.page-list-opening-hours .demo-live > .list-opening-hours {
    width: 24em;
    margin: 0;
}
</style>
