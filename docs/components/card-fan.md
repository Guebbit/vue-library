---
component: card-fan
description: 'A hand of cards: three to seven cards on one arc, each turned a few degrees from its neighbour.'
category: cards
tags: [new, hover, image]
keywords: hand poker deck pile stack team portfolio testimonials carousel swipe row arc
preview: card-fan/card-fan-regular-default#active
pageClass: wide-page
aside: false
---

# Card Fan

<Demo name="card-fan/card-fan-regular-default" wide />

```vue-html
<UiCardFan
    label="Walks to pick"
    :items="[
        { title: 'Still Lake', href: '/lake' },
        { title: 'Old Grove', href: '/grove' },
        { title: 'Violet Pass', href: '/pass' }
    ]"
/>
```

The fan's own face alone, for the slot `item`:

```vue-html
<UiCardFanCard title="Still Lake" href="/lake">€ 40</UiCardFanCard>
```

The card under the pointer or with the keyboard focus rises, straightens and comes to the front. For a team, a few picks of a portfolio, testimonials, a playful hero.

## Try it

### UiCardFan

<Playground of="UiCardFan" />

### UiCardFanCard

The fan's own face, for the slot `item`: when a card needs something more after its text.

<Playground of="UiCardFanCard" />

## Arcs

Flatter, tighter or upside down: the variables `angle` and `overlap`.

<Demo name="card-fan/card-fan-arcs-default" wide />

## Closed deck

`closed` keeps the cards in a pile until the pointer or the keyboard is in the fan.

<Demo name="card-fan/card-fan-closed-default" wide />

## Your own card

<Demo name="card-fan/vue-face" wide />

## Links

With `to` the card of the open page is up by itself.

<Demo name="card-fan/vue-link" wide />

## Disabled

<Demo name="card-fan/ours-states" wide />

## Use

### You must

- Give `label`: it names the list.
- Give every item `href` or `to`, or draw a card with a link or a button in the slot `item`. Without one the keyboard never sees the card whole.
- The slot `item` holds one element and no `<li>`. Pass `disabled` on to your card, and with `to` also `current`: only then does a screen reader hear which page is open.
- Give `UiCardFanCard` its fields by name. `v-bind="item"` would write `active` on the link.
- Do not say "you are here" by the fan alone: on touch and in a narrow fan `active` is not seen.

### Keyboard and screen readers

- Tab goes from card to card, the focused one rises, and Enter opens it.
- Safari does not announce a list without dots: add `role="list"` for it.
- A `disabled` fan leaves the covered texts unreadable. Hide no needed words in it.
- For someone who asked for less motion the card is up at once.

### Good to know

- Under 560px of its own width, and on a touch screen, the fan is a row to swipe: nothing rises, and `closed` and `active` are not seen.
- For a list that changes its order write `:item-key="(item) => item.href"`.
- `UiCardFanCard` has a look only inside a fan.
- The angles come from the number of cards, up to nine. More of them need a browser with `sibling-index()`.
- Only in Sass: `$row-below`, the 560px, and `$max-cards`, the nine.

<Api name="card-fan" />
