---
component: card-credit
description: 'A credit card drawn in SVG, with a front and a back. It turns over to show the back.'
category: cards
tags: [hover]
keywords: credit debit bank payment card number checkout flip
preview: card-credit/card-credit-regular-default#front
---

# Card Credit

<Demo name="card-credit/card-credit-regular-default" min="18em" />

```vue-html
<UiCardCredit
    holder="Ada Lovelace"
    number="5200828282828210"
    expiration="10/30"
    animate="hover"
/>
```

## Try it

<Playground of="UiCardCredit" />

## Email

An address in place of the number.

<Demo name="card-credit/card-credit-email-default" />

## Beside a form

The card shows what is typed, and its back while the security code has the focus. The code itself never goes to the card.

<Demo name="card-credit/vue-form" />

## Turned by a press

`as="button"` with `v-model:flipped`: also right on a touch screen, where nothing hovers.

<Demo name="card-credit/vue-turn" />

## A saved card

Pass only the last four digits, with dots for the rest. With `href` the card is one link.

<Demo name="card-credit/vue-saved" />

## Long texts

A text too long for its place is squeezed into it. `labels` holds the small words in your language.

<Demo name="card-credit/ours-long" min="18em" />

## Use

### You must

- Give `show-number` only to the person who is typing the number.
- For a saved card keep and pass only the last four digits. The dots hide what is drawn: your app still holds all it passes.
- Never keep the security code, and never pass it: the card has no place for it and always draws `XXX`.
- Keep the number out of what you log. While you develop, Vue's own warnings may print all props of a component, the number with them.
- Give the container a width: the card is as wide as its place.
- Load the fonts `Source Code Pro` and `Rock Salt` yourself. Without them the browser's own are used.
- Start `flipped` with `false`, not empty, or a press on `as="button"` changes nothing.

### Keyboard and screen readers

- A screen reader hears one name and nothing of the drawing: `Credit card ending in 8210`. In another language write `label`, and `labels` for the words on the card.
- With `animate="hover"` Tab reaches the card, and focus turns it like the pointer.
- With `as="button"` Enter and Space turn it, and the screen reader hears whether it is pressed.
- On a button or a link the name is the same, `Credit card ending in 8210`. Whoever steers by voice can say the last four digits, but not the holder. If your users need that, write the words into `label`: `label="Credit card of Ada Lovelace, ending in 8210"`.
- axe reports `label-content-name-mismatch` on a button or a link: it wants every drawn word in the name. The drawing is a picture of a card, and all its words in the name would be read out, the number digit by digit.
- Beside a form that says the same, `aria-hidden="true"` hides the card, and Tab passes it.

### Good to know

- With `as="button"` leave `animate` out, or the pointer has already turned the card before the press.
- `:flipped="false"` does not stop `animate`: the card still turns on hover.
- A disabled card does not turn, not even with `flipped`.
- Only digits are grouped in fours. For another grouping write the spaces: `3782 822463 10005`.
- The card checks nothing and knows no brand. Your logo goes in the slot `logo`.
- Characters are counted, not measured: twenty wide letters may be cut at the edge.
- `mode` is written as a word, not `:mode="a ? 'card' : 'email'"`: the types ask for the texts of one mode. Use `v-if` with two cards.

<Api name="card-credit" />

<style>
/* The card is as wide as its place: on this page two stand side by side. */
.page-card-credit .demo-live > .card-credit,
.page-card-credit .demo-live > div > .card-credit {
    width: 280px;
    max-width: 100%;
}
</style>
