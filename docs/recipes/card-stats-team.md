---
title: Team stats card
order: 20
pageClass: page-card-stats-team
---

# Team stats card

A card with a belt across it and a row of figures: `UiCard`, `UiHighlightBelt` and three `UiText`.

<Demo name="card-stats-team/card-stats-team-regular-default" min="24em" />

## What you supply

- **The picture**, and an `alt` that says what is on it.
- **Room beside the card**, 16px at each side: the belt is wider than the card.
- **The colour** on both, the card and the belt: `color="primary"`.

The figures stand in css-ui's own row for actions, `card-actions card-section-center`. The slot `actions` would draw the same row without the space above it, and figures are no actions.

## Built from

[Card](/components/card), [Highlight Belt](/components/highlight-belt) and [Text](/components/text).

<style>
.page-card-stats-team .demo-live {
    padding: 0 16px;
}

.page-card-stats-team .demo-live > .card {
    width: 400px;
    max-width: 100%;
}
</style>
