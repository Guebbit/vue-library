---
component: card-overflow
description: A card with a picture larger than itself.
category: cards
tags: [image]
keywords: hero cutout figure banner opening
preview: card-overflow/card-overflow-sea-default#sea
pageClass: wide-page
aside: false
---

# Card Overflow

<Demo name="card-overflow/card-overflow-sea-default" wide />

```vue-html
<UiCardOverflow
    title="Deep Drift"
    :image="{ src: '/jellyfish.png', alt: '' }"
    style="margin-block: 25%"
>
    <p>A thousand metres down there is no wind.</p>
</UiCardOverflow>
```

Pick it over [Card](./card) for one wide block with a cut-out figure, such as the opening of a page.

## Try it

<Playground of="UiCardOverflow" />

## Narrow

A card under 600px of its own width puts the picture behind the text.

<Demo name="card-overflow/card-overflow-narrow-default" wide />

## Header and footer

Both stand beside the picture, like the text.

<Demo name="card-overflow/ours-header-footer" wide />

## Looks

<Demo name="card-overflow/ours-looks" wide />

## Use

### You must

- Leave room above and below: the picture can be twice as tall as the card, and nothing cuts it.
- Take a picture with a transparent ground: the text lies over it.
- With `background` add `overlay`, or the text may not be readable.
- The card is as wide as its parent. In a parent that shrinks to its content, give one of the two a width.

### Keyboard and screen readers

- The card is no link and no stop: put the link or button in the default slot or the footer. With `animate="hover"` the card also answers when that link has keyboard focus.
- A picture that only decorates needs `alt: ''`, an `<svg>` in the slot `aria-hidden="true"`.
- `disabled` is a look: a link or a button in the card still works.

### Good to know

- For another width of the picture take the slot `media` and a width in CSS. The attribute `width` does nothing here.
- For a line on the title write `UiHighlightLine as="h2" class="card-title"` in the default slot, and leave out `title`. The title must fit in one row.
- The 600px are a Sass setting of css-ui, `$threshold-mobile`.
- On a right-to-left page the picture stays on the left.

<Api name="card-overflow" />
