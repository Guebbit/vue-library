---
component: highlight-popup
description: A fill that arrives behind the content, in one of seven ways.
category: highlights
tags: [hover, image]
keywords: fill background hover effect
preview: highlight-popup/highlight-popup-pictures-default#slide
---

# Highlight Popup

It is a fill: nothing opens. For a button take `UiButtonExpressive`, which has these fills and the button's own sizes and variants.

<Demo name="highlight-popup/highlight-popup-pictures-default" min="12em" />

```vue-html
<UiHighlightPopup href="/coast" motion="slide" animate="hover">
    The coast
</UiHighlightPopup>
```

## Try it

<Playground of="UiHighlightPopup" />

## Effects

<Demo name="highlight-popup/highlight-popup-border-default" min="11em" />

## Without a border

<Demo name="highlight-popup/highlight-popup-regular-default" only="horizontal,fill,slide" min="11em" />

## On a filled element

On an element filled in its colour role add `invert`: the two colours change places.

<Demo name="highlight-popup/highlight-popup-invert-primary" min="11em" />

## On a card

`as` takes one of our components too. It stays one element, and the component keeps its props, slots and events.

<Demo name="highlight-popup/vue-card" />

## States

<Demo name="highlight-popup/highlight-popup-states-default" min="11em" />

On an element that is no button and no link, `disabled` is only a look: say it with `aria-disabled` too.

<Demo name="highlight-popup/ours-disabled" />

## Use

Other elements, links, and our own components in `as`: [Effect wrappers](/guide/effects).

### You must

- Without `animate` the fill never comes.
- On an outlined or plain card give a `color` and `invert`, or the title disappears in the fill. Without a role write `style="--card-active-title-color: var(--surface)"`.
- Not on a card with `overlay` or `pushDown`: they draw with the same pseudo-elements.
- No belt or ribbon on a card with `motion="slide"` or `"drop"`, which cut what leaves the card.

### Good to know

- A card or a title keeps its own padding and corner. A picture covers the fill, which shows in the padding around it.
- With `motion="bounce"` a text alone gets the `<span>` that bounces. If there is more than text, put what should bounce in a `<span>` yourself.

<Api name="highlight-popup" />

<style>
/* A popup without a border is seen at rest too. */
.page-highlight-popup .demo-live .highlight-popup:not(.button, .card, .highlight-border) {
    background-color: rgb(128 128 128 / 0.14);
}
</style>
