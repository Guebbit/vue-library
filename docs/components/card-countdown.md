---
component: card-countdown
description: 'The time left to a date: one card for each unit, a large number over its label.'
category: cards
tags: [event]
keywords: timer clock
preview: card-countdown/card-countdown-regular-primary#default
---

# Card Countdown

<Demo name="card-countdown/card-countdown-launch-default" />

```vue-html
<UiCardCountdown
    label="Sale ends in"
    until="2030-12-31T20:00"
    time-zone="Europe/Rome"
/>
```

One unit drawn by hand, for a number of your own:

```vue-html
<UiCardCountdownUnit unit="hours" :value="10" />
```

## Try it

### UiCardCountdown

<Playground of="UiCardCountdown" />

### UiCardCountdownUnit

<Playground of="UiCardCountdownUnit" />

## Single

<Demo name="card-countdown/card-countdown-regular-default" only="default,outlined" min="11em" />

## Variants

<Demo name="card-countdown/card-countdown-variants-default" min="9em" />

<Demo name="card-countdown/ours-looks" wide />

## Live

`units` chooses what is shown, `labels` and `locale` the language. In the slot you draw the units yourself.

<Demo name="card-countdown/vue-live" wide />

## The end

`finish` tells your app, and your app tells the reader.

<Demo name="card-countdown/vue-finish" wide />

## Use

### You must

- A date alone is the **start** of that day. For the end of 31 December 2030 write `until="2031-01-01"`.
- Without `timeZone` a time without an offset is read in UTC. Give the zone of the shop, like `Europe/Rome`.
- Do not reload the page on `finish` while the date stays past: it finishes again at once, and reloads for ever.
- In the slot `label` is still needed. Colour, looks, `vars`, `labels` and `locale` go on your own units.

### Keyboard and screen readers

- `label` names the group. A screen reader reads each unit when it gets there, and no change is announced, not even the end: write it in a `role="status"` of your own.
- A deadline cannot be paused. For a calmer one leave out `seconds`: it then changes once a minute.

### Good to know

- The server draws dashes, and the numbers come once the page has loaded. The cards keep their width.
- The smallest unit is rounded up, so zero means the end. A unit left out goes into the next smaller one: `hours` without `days` can show 58.
- While the page is hidden nothing is drawn. `finish` still comes, up to a minute late where the browser slows a hidden page.
- A new `until` starts again, and finishes again.
- It runs by the reader's clock, which may be wrong. Move `until` by the difference to your server's time, and let the server decide what is over.

<Api name="card-countdown" />
