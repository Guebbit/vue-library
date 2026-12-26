---
component: card-image-hover
description: A picture in the middle of a card. When the card opens, the picture grows and a panel comes up from the bottom.
category: cards
tags: [hover, image]
keywords: gallery reveal panel caption photo
preview: card-image-hover/card-image-hover-gallery-default#grove
---

# Card Image Hover

<Demo name="card-image-hover/card-image-hover-gallery-default" />

```vue-html
<UiCardImageHover
    height="380px"
    :image="{ src: '/koi.jpg', alt: 'Two koi in a pond' }"
    animate="hover"
>
    <UiCard title="Two koi">
        <p>They are called Copper and Ash.</p>
    </UiCard>
</UiCardImageHover>
```

For a gallery where the picture speaks first.

## Try it

<Playground of="UiCardImageHover" />

## Media

An icon or a whole card can stand in place of the picture.

<Demo name="card-image-hover/card-image-hover-basics-default" only="default,media-card" />

## Modes

`contained` leaves only a band of the picture when open.

<Demo name="card-image-hover/card-image-hover-modes-default" />

## States

<Demo name="card-image-hover/ours-states" />

## Long texts and links

With `scrollable` Tab stops on the panel, and the arrow keys scroll it.

<Demo name="card-image-hover/vue-scrollable" />

With a link in the panel the card needs no stop of its own: `:focusable="false"`.

<Demo name="card-image-hover/vue-link" />

## Use

### You must

- Give the card a `height`. In a parent with a height, `100%` fills it.
- For a text longer than the panel write `scrollable`: the panel is 60% of the card. Without it the keyboard may never reach the rest of the text.
- With a link or a button in the panel write `:focusable="false"`, or there are two tab stops. Focus on the link opens the card.
- Put no needed text in a `disabled` card, or in one with `animate="active"` that is not `active`: nobody can open it, unless a link is in it.

### Keyboard and screen readers

- Tab reaches the card once and opens it, the next Tab closes it.
- `label` names that stop, as a group. The closed text is read out anyway.
- A picture that only decorates needs `alt: ''`, an icon `aria-hidden="true"`.

### Good to know

- The card is no link. Put the link in its panel.
- On a touch screen, and up to 600px of window width, the card is open from the start. One exception: on a wider touch screen a `disabled` card stays closed.
- Without `animate` it opens only on keyboard focus: with a mouse it stays closed.
- Set the variables on the card itself: on a parent they have no effect.
- Only in Sass: `$threshold-mobile`, the 600px.

<Api name="card-image-hover" />

<style>
/* The tallest examples, a step lower. */
.page-card-image-hover .demo-live > .card-image-hover[style*='600px'] {
    height: 440px !important;
}
</style>
