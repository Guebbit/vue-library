---
component: panel
description: Content on top of a picture, a video or an iframe, with a scrim that keeps the text readable.
category: panels
tags: [base, image]
keywords: hero banner scrim overlay background video iframe
preview: panel/panel-regular
pageClass: wide-page
aside: false
---

# Panel

<Demo name="panel/panel-regular" no-role />

```vue-html
<UiPanel
    overlay
    :image="{ src: '/lake.jpg', alt: '' }"
    style="min-height: 400px"
>
    <h2>Sleep on the lake</h2>
</UiPanel>
```

## Try it

<Playground of="UiPanel" />

## Scrim

<Demo name="panel/panel-scrim" min="19em" no-role />

With `textShadow` the text has a shadow over a plain scrim too.

<Demo name="panel/panel-basic" no-role />

## Place

<Demo name="panel/panel-place" min="17em" no-role />

## Media

A picture goes in `image`, a page in `iframe`. Everything else is a layer in the slot `media`.

<Demo name="panel/panel-media" only="image,css-background,layers" min="19em" no-role />

A film that starts by itself needs a way to stop it:

<Demo name="panel/vue-video" no-role />

## Size from the media

With `sizeFromMedia` the panel needs no height. The media alone sets it: keep the text short, a longer one runs out at the bottom.

<Demo name="panel/panel-size" min="19em" no-role />

## Use

### You must

- Give it a `min-height`, not a `height`, or a long text runs out of it.
- Without a scrim the text has only a shadow: enough on a dark picture, not on a light one.
- With `overlay="gradient"` use `placement="bottom"`, and keep the text in the lower 40 % of the panel.
- With `center` and `bottom` put one element around the content, or its parts stand side by side.
- An `iframe` with `sizeFromMedia` needs the variable `aspect-ratio`.
- A video that starts by itself needs `muted`, and a button that pauses it.

### Keyboard and screen readers

- A `section` needs an `aria-label` to be a landmark.
- A scrim takes the mouse from an iframe, but Tab still enters it. For a decoration add `tabindex: -1` to `iframe`.

### Good to know

- An iframe in the slot `media` needs a `<div>` of its own around it. The prop does that by itself.
- A colour role changes nothing here, so there is no `color`: the scrim is black and the text white until you set their variables.

<Api name="panel" />

<style>
.page-panel .demo-live > .panel {
    width: 100%;
}
</style>
