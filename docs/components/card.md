---
component: card
description: A box of sections, header, media, content and footer, or one link.
category: cards
tags: [base, image, icon]
keywords: box tile article teaser media picture video alert
preview: card/card-regular-default#article
---

# Card

<Demo name="card/card-regular-default" min="17em" />

```vue-html
<UiCard
    title="Fir wood"
    subtitle="An easy round walk"
    href="/walks/fir-wood"
    animate="hover"
/>
```

With a colour role on the card, its button needs another one:

<Demo name="card/card-regular-primary" min="17em" />

## Try it

<Playground of="UiCard" />

## Look

### Sections

A title and a text are enough.

<Demo name="card/card-basics-default" min="17em" />

### Tonal

The quiet card, for a note or for a long grid.

<Demo name="card/card-tonal-default" min="17em" />

### Fill and shadow

<Demo name="card/card-variants-default" only="outlined,plain,flat,elevated,rounded,monoline" min="17em" />

`plain` with `elevation="flat"` looks the same as `plain`: a plain card has no shadow.

### Borders

One object for one side, a list for several.

<Demo name="card/card-borders-default" min="17em" />

<Demo name="card/ours-borders" min="17em" />

### Icons

<Demo name="card/card-icons-default" wide />

### Alerts

An icon in a column of its own, on any side.

<Demo name="card/card-alert-default" only="alert-top,alert-bottom,alert-left,alert-right,alert-centered" min="17em" />

The same from a header or a footer, with `direction="row"`.

<Demo name="card/card-alert-default" only="left-icon,right-icon,right-icon-centered,top-center-icon,bottom-right-icon,background,some-customization" wide />

## Pictures

### Images

<Demo name="card/card-media-default" only="default,default-bottom,left-image,right-image,rounded,mix" min="17em" />

`default-bottom` and `mix` write their sections by hand in the slot `root`, with css-ui's classes.

### Over a picture

<Demo name="card/card-variants-default" only="blurred,overlay" min="17em" />

### Behind the text

`activeImage` is shown while the card is engaged.

<Demo name="card/card-media-default" only="background,background-hover,image-hover" min="17em" />

### Media zoom

The picture grows inside its box while the card is engaged.

<Demo name="card/card-media-zoom-default" min="17em" />

### Video

<Demo name="card/card-media-default" only="video,video-background" min="17em" />

A film that starts by itself needs a way to stop it:

<Demo name="card/vue-video" />

## States and links

### States

`pushDown` moves the engaged card down. With `disabled` nothing reacts.

<Demo name="card/card-variants-default" only="link,push-down,disabled" min="17em" />

With `animate="always"` it does not wait for the pointer.

<Demo name="card/ours-states" min="17em" />

### Link

With `href` or `to` the whole card is one link. `current` marks the page the user is on.

<Demo name="card/vue-link" min="17em" />

## Finished cards

### With props alone

What one card can become with its props and variables alone.

<Demo name="card/card-showcase" min="17em" />

<Demo name="card/card-simple-variants-simple" min="17em" />

### With your own css

A few rules on a class of yours, given to the card or to its content section.

<Demo name="card/card-simple-variants-highlighted-title" />

<Demo name="card/card-simple-variants-business-card" />

`UiHighlightRollup` around the card moves a mirror's sweep over the picture:

<Demo name="card/card-simple-variants-glossy-hover-card" />

## Use

### You must

- It reacts only with `animate`. `pushDown`, `mediaZoom` and `activeImage` need it too.
- Put no link or button in a link card. HTML forbids it, and the browser takes the two apart.
- On a picture use `overlay`: without it the text may not be readable. Inside it the surface colours are the layer's.
- A button inside a card with a role takes the same role and is lost on it. Give it a `color` of its own, or `variant="transparent"`.
- A video that starts by itself needs `muted`, and a button that pauses it.

### Keyboard and screen readers

- Tab reaches a link card once, and Enter follows it. A card that is no link is not a stop: with `activeImage` add `tabindex="0"`, or the second picture is for the mouse alone.
- Give `headingLevel` the level that follows the page's own headings. The subtitle is never a heading.
- An icon that only decorates needs `aria-hidden="true"`, a picture that only decorates `alt=""`.
- `disabled` on a card that is no link is a look: a link or a button in it still works.
- `outlined` and `plain` write their title in the role colour. On a light page a pale role is hard to read: take `tonal`.

### Good to know

- An svg or a picture in `header`, `actions` or `corner` gets css-ui's icon class by itself. On an icon component write `class="card-icon"`; its sizes are `card-icon-xs`, `card-icon-sm`, `card-icon-lg` and `card-icon-xl`.
- The slot `corner` lies over the card and takes no room. Keep the text beside it short, or give the content a `padding-inline-end` with `contentAttrs`.
- A corner ribbon in the slot `root` of a card without a picture moves the title up by 12px. Give the content that padding back with `contentAttrs`.
- With `direction="media-left"`, `media-right` or an `alert` at the side, a header or footer that comes later draws the content anew, and what was typed in it is lost. A slot that always holds something avoids that.
- `card-divider` on your own `<hr>` is seen once the variable `divider-color` is set.
- To change the corners set the variable `border-radius`, or `shape`. With a radius of several values (`48px 0`) set `image-border-radius` too.

<Api name="card" />

<style>
.page-card .demo-live .card-divider {
    --card-divider-color: var(--on-surface);
    --card-divider-color-opacity: 0.3;
}

.page-card .demo-live > .custom-advanced-2,
.page-card .demo-live > .custom-advanced-3 {
    width: 300px;
}
</style>
