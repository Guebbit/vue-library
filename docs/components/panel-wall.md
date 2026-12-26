---
component: panel-wall
description: A wall of small cards on a plane that leans back, for testimonials, press quotes, logos and pictures.
category: panels
tags: [new, loop, image]
keywords: testimonials quotes marquee logos reviews
preview: panel-wall/panel-wall-regular-default#still
pageClass: wide-page
aside: false
---

# Panel Wall

<Demo name="panel-wall/panel-wall-regular-default" wide />

Neighbouring columns slide in opposite directions, without end, and every edge dissolves into the page. Without `animate`, with reduced motion and in print the wall is the still grid: every card whole.

```ts
const reviews = [
    { quote: 'It does one thing, and does it well.', author: 'Noor' },
    { quote: 'Quick, and out of the way.', author: 'Oda' }
];
```

```vue-html
<UiPanelWall :items="reviews" label="Reviews" animate="always" />
```

Items with fields of your own are drawn in the slot `item`:

```ts
const letters = [
    { id: 1, text: 'We moved in a weekend.', from: 'Mateo' },
    { id: 2, text: 'Nobody noticed. Good.', from: 'Lena' }
];
```

```vue-html
<UiPanelWall :items="letters" label="Letters" animate="always">
    <template #item="{ item }">
        <UiPanelWallQuote :quote="item.text" :author="item.from" />
    </template>
</UiPanelWall>
```

## Try it

### UiPanelWall

<Playground of="UiPanelWall" />

### UiPanelWallQuote

<Playground of="UiPanelWallQuote" />

## Variants

`steep` leans far back and turns. `rows` runs sideways: with one track it is a marquee of logos.

<Demo name="panel-wall/panel-wall-variants-default" wide />

## The quote card

Each item becomes a quote card by itself. For anything else draw the card in the slot `item`.

<Demo name="panel-wall/ours-quote" wide />

## Pause

A moving wall always has its pause control. Bind `v-model:paused` to hold the wall from your own code too.

<Demo name="panel-wall/vue-pause" wide />

## States

<Demo name="panel-wall/ours-states" wide />

## Use

### You must

- Give enough cards: a column must be as tall as the wall, or a hole follows it. Add items, use fewer `tracks`, or lower `height` in `vars`.
- The slot `item` is called twice per item. Where `copy` is true leave out ids, form fields and alternative texts: `:alt="copy ? '' : item.alt"`.
- Give `pauseLabel` in the language of the page.

### Keyboard and screen readers

- Tab reaches the pause control first, then each link in a card once. Space holds the wall, and Space again lets it move.
- While a link in a card has the focus, the wall stands still as the whole grid.
- A screen reader meets each card once, and the wall by its `label`.

### Good to know

- The wall also stops under the pointer. A touch screen has none: there the control is the only way.
- Both sets of cards can be pressed, with the mouse and by touch. css-ui's second set is dead to both; ours is so only until the page is awake.
- For a list that changes write `:item-key="(item) => item.id"`, or what a card holds in itself stays in its place while the items move.
- `animate="active"` is a switch for your app: the wall moves while `active` is set.
- A `<figure>` or a `<blockquote>` without a class in the slot `item` gets the quote card too. A `UiPanelWallQuote` has its look only inside a wall.
- A card with an `image` takes an `author` and a `job`, not a `quote`: css-ui draws the quote mark over the picture.
- Without `v-model:paused`, `:paused="true"` is only the start value. The reset of a form around the wall leaves it as it is.
- Settings of css-ui's Sass only: `$track-size` and `$gap` decide at which width columns become rows.

<Api name="panel-wall" />
