---
component: card-ticket
description: A ticket with a cut outline, a perforation and a stub that tears off.
category: cards
tags: [new, event, hover]
keywords: coupon voucher boarding pass stub perforation barcode notch tear membership booking receipt
preview: card-ticket/card-ticket-regular-primary#event
---

# Card Ticket

<Demo name="card-ticket/card-ticket-regular-default" min="30em" />

```vue-html
<UiCardTicket
    title="The Glass Orchestra"
    subtitle="Riverside Hall, main stage"
    figure-label="Seat"
    figure="14A"
    barcode
    serial="004 219 771"
    href="/booking"
    animate="hover"
/>
```

For events, bookings, coupons and memberships. On a narrow ticket the stub goes below the main part by itself. Every part is optional: without anything in the stub the ticket has none.

## Try it

<Playground of="UiCardTicket" />

## Shapes

<Demo name="card-ticket/card-ticket-shapes-default" min="30em" />

## States

<Demo name="card-ticket/ours-states" min="30em" />

## Links

With `href` or `to` the whole ticket is one link. Or put the link in the slot `title`.

<Demo name="card-ticket/vue-link" min="30em" />

## Button

A ticket to choose: `active` tears it, `aria-pressed` tells it to a screen reader.

<Demo name="card-ticket/vue-button" min="30em" />

## Your own code

The drawn barcode cannot be scanned. A real code goes in the slot `barcode`, black on white.

<Demo name="card-ticket/vue-code" min="30em" />

## Use

### You must

- Give the ticket a place with a width. In a flex row give the ticket itself one.
- In a link or button ticket put only text and `<span>` in the slots, never another link or button.
- On a button that is chosen write both `active` and `aria-pressed`.
- Write lengths in `vars` with a unit: `0px`, not `0`.

### Keyboard and screen readers

- Tab reaches a link or button ticket once, and its stub comes away. Any other ticket is no stop, but it answers while something inside has keyboard focus.
- All the text of a link ticket is its name. Give `barcode` a `label` only if it says something `serial` does not.
- A route is read as "LIS Lisbon OPO Porto". If the title does not say which way it goes, pass `aria-label` on a link.
- Give `headingLevel` the level that follows the page's own headings. In a link or a button the title is no heading.

### Good to know

- The turning stub leaves the ticket's box by a few pixels. If the page scrolls sideways, write `overflow-x: clip` on the parent, or set `tear-angle` to `0deg` and `tear-gap` to `0px`.
- `hole-size` and `notch-size` at `0px` take the perforation away.
- Only in Sass: `$stack-below`, the width under which the stub goes below.

<Api name="card-ticket" />
