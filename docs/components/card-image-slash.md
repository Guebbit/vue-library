---
component: card-image-slash
description: A picture cut by a diagonal, the text beside it, and up to three actions along the cut.
category: cards
tags: [hover, image]
keywords: diagonal split place product person
preview: card-image-slash/card-image-slash-places-default#left
pageClass: wide-page
aside: false
---

# Card Image Slash

<Demo name="card-image-slash/card-image-slash-places-default" wide />

```vue-html
<UiCardImageSlash
    title="Mirror Lake"
    :image="{ src: '/lake.jpg', alt: '' }"
>
    <p>Come before sunset. The path is flat.</p>
    <template #actions>
        <UiButton icon-only shape="rounded" label="Like Mirror Lake">
            <template #icon><HeartIcon aria-hidden="true" /></template>
        </UiButton>
    </template>
</UiCardImageSlash>
```

Pick it over [Card](./card) when the picture is half of the message: a place, a product, a person.

## Try it

<Playground of="UiCardImageSlash" />

## In a column

Up to 500px of its own width, the picture lies above the text.

<Demo name="card-image-slash/card-image-slash-variants-default" min="20em" />

## Looks and borders

<Demo name="card-image-slash/ours-looks" min="20em" />

## Use

### You must

- Three actions at most: a fourth is hidden, with a warning.
- Take icon buttons alone. One with words reaches over the text.
- Give each action a `label`. With several cards on a page name the subject too: "Like Mirror Lake".
- A video that starts by itself needs `muted`, and a button that pauses it, as on [Card](./card).

### Keyboard and screen readers

- The card is no stop. Tab and screen readers meet the actions before the text, with the picture on either side.
- `disabled` is a look: disable each action too.

### Good to know

- The card takes the width of its place. In a place that shrinks to its content (a float, an `inline-flex` box) give it a width.
- It reacts only with `animate`; a border with `when: 'hover'` needs none.
- The 500px are a Sass setting of css-ui, `$threshold-mobile`.

<Api name="card-image-slash" />
