---
component: highlight-belt
description: A band across a card or any other box, folded behind it.
category: highlights
tags: []
keywords: badge label band
preview: highlight-belt/highlight-belt-hosts-default#field
---

# Highlight Belt

<Demo name="highlight-belt/highlight-belt-hosts-default" min="17em" />

```vue-html
<UiCard variant="outlined">
    <template #root>
        <UiHighlightBelt bend="bottom">Best seller</UiHighlightBelt>
    </template>
    <p>Two days, every stage.</p>
</UiCard>
```

With a colour role on the belt alone:

<Demo name="highlight-belt/highlight-belt-hosts-primary" min="17em" />

## Try it

<Playground of="UiHighlightBelt" />

## Folds

<Demo name="highlight-belt/highlight-belt-default" min="12em" />

## Sizes

A long label wraps, and the belt grows with it.

<Demo name="highlight-belt/highlight-belt-sizes-default" min="17em" />

## Between two texts

Write the first text in the slot `root` too.

<Demo name="highlight-belt/highlight-belt-card-default" />

## Use

### You must

- The element it crosses must not cut what leaves it: no `overflow: hidden`, and not a card wrapped in `UiHighlightRollup`, or in `UiHighlightPopup` with `motion="slide"` or `"drop"`.
- Leave room around that element: 24.5px on each side, 25px above or below a fold, 50px below a notched tail.
- On a phone an element as wide as the page needs a page margin of 25px, or the page scrolls sideways. With less, set the variables `border-width` and `angle` to `12px`: the belt then passes by 9px.

### Good to know

- On a filled card with a role the belt has the card's colour: use `variant="outlined"` or `plain`, or give the belt its own `color`.

<Api name="highlight-belt" />

<style>
/* The belts pass their card, so the cards leave them room. */
.page-highlight-belt .demo-live:has(> .card > .highlight-belt) {
    padding-inline: 32px;
}

.page-highlight-belt .demo-live > .card:has(> .highlight-belt) {
    width: 100%;
    max-width: 260px;
}

.page-highlight-belt .demo-live > .card:has(> .highlight-belt) img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
}

/* A grey box around the belts that stand alone. */
.page-highlight-belt .demo-live:has(> .highlight-belt) {
    display: block;
    margin-inline: 32px;
    padding-block: 40px;
    border-radius: 4px;
    background-color: rgb(128 128 128 / 0.25);
}

.page-highlight-belt .demo-live > .highlight-belt {
    max-width: none;
}
</style>
