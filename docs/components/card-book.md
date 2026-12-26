---
component: card-book
description: 'A card posed as a book: a cover and a spine, turned towards the reader.'
category: cards
tags: [image, hover]
keywords: shelf cover spine film course album
preview: card-book/card-book-shelf-default#lighthouse
---

# Card Book

<Demo name="card-book/card-book-shelf-default" min="12em" />

```vue-html
<UiCardBook
    title="Red Dunes"
    :image="{ src: '/cover.jpg', alt: '' }"
    href="/books/red-dunes"
    animate="hover"
    style="width: 150px"
/>
```

## Try it

<Playground of="UiCardBook" />

## Tint

The layer over the pictures is black. Give it another colour with `overlay-color` in `vars`.

<Demo name="card-book/card-book-tint-default" />

The same with the colour of the role:

<Demo name="card-book/card-book-tint-primary" only="tint" />

## States

<Demo name="card-book/card-book-regular-default" only="regular,active,disabled" />

With `animate="always"` it does not wait for the pointer.

<Demo name="card-book/ours-looks" />

## Links

With `href` or `to` the whole book is one link. `current` marks the page the user is on.

<Demo name="card-book/vue-link" min="12em" />

## Use

### You must

- Give the book a width, by `style` or a class. Without one it is as large as its picture.
- Leave room around it: while hovered, focused or active it comes out of its own box.
- Put no link or button in a book that is a link.
- A video that starts by itself needs `muted`, and a button outside the book that pauses it, as on [Panel](./panel).

### Keyboard and screen readers

- Tab reaches a link book once, and Enter follows it. A book that is no link is not a stop: with `tabindex="0"` the keyboard turns it too.
- The title is read once. The spine repeats it for the eye alone.
- Give `alt: ''` to a cover that shows nothing the title does not say.

### Good to know

- Keep the texts short: those of the cover do not push each other, and a title longer than the spine is cut. `spineTitle` gives the spine a shorter one.
- `color` alone changes nothing. The book shows its role through `vars`, as under "Tint".
- On a right-to-left page css-ui does not show the spine yet.

<Api name="card-book" />

<style>
.page-card-book .demo-live > .card-book .card-media:not([style]) {
    width: 220px;
    aspect-ratio: 2 / 3;
    object-fit: cover;
}

.page-card-book .demo-live > .card-book[style*='width'] .card-media:not([style]) {
    width: 100%;
}

.page-card-book .demo-live > .card-book .book-cover .card-footer img {
    width: 56px;
    height: 56px;
}
</style>
