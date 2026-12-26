---
pageClass: wide-page
aside: false
---

# Panel
<Badge type="tip">Atom</Badge> <Badge type="info">panels</Badge>

Content on top of a picture, a video or an iframe, with a scrim that keeps the text readable. For a title, a text and buttons there is [Panel Action](/components/molecules/panel-action).

<Demo name="atoms/panel-regular" knobs="overlay-opacity 0 1; padding 0px 80px" />

## Scrim

<Demo name="atoms/panel-scrim" min="19em" knobs="overlay-opacity 0 1" />

## Place

<Demo name="atoms/panel-place" min="17em" knobs="padding 0px 80px" />

## Media

<Demo name="atoms/panel-media" min="19em" />

## Size from the media

With `content-size-mode` the panel needs no height. The media alone sets it: keep the text short, a longer one runs out at the bottom.

<Demo name="atoms/panel-size" min="19em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/panel";
```

```html
<div class="panel" style="min-height: 400px; --panel-padding: 24px">
    <div class="panel-overlay"></div>
    <img class="panel-background" src="lake.jpg" alt="">
    <div class="panel-content">…</div>
</div>
```

- Give it a `min-height`, not a `height`, or a long text runs out of it.
- Without a scrim the text has only a shadow: enough on a dark picture, not on a light one.
- With `panel-overlay-gradient` use `bottom-mode`, and keep the text in the lower 40 % of the panel.
- An iframe goes inside a `<div class="panel-background">`. In `content-size-mode` it needs `--panel-aspect-ratio`.
- A role class changes nothing here: the scrim is black and the text white until you set their variables.

## Classes

| Class | Description |
|:--|:--|
| `panel` | The panel |
| `panel-background` | The media: an `<img>`, a `<video>`, or a `<div>` with a CSS background or an iframe. Several lie on each other in source order |
| `panel-overlay` | The scrim: an element inside the panel, or a class on the panel itself |
| `panel-overlay-gradient` | On the panel, beside a scrim: only the foot goes dark |
| `panel-content` | The content, above the media and the scrim |
| `shadow-text-mode` | A shadow on the text. It is there without the class when there is no scrim, or a gradient one |
| `centered-mode` | Content in the centre |
| `bottom-mode` | Content at the bottom |
| `content-size-mode` | The media sets the size of the panel |

## Variables

Set a `--panel-*` variable on the panel itself. A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-overlay-opacity`<br>`$overlay-opacity` | Opacity of the scrim | `0.75` |
| `--panel-overlay-color`<br>`$overlay-color` | Colour of the scrim | `0 0 0` |
| `--panel-on-overlay-color`<br>`$on-overlay-color` | Colour of the content | `255 255 255` |
| `--panel-padding`<br>`$padding` | Padding of the content. The media stays edge to edge | `0` |
| `--panel-overlay-image` | An image, for example a gradient, in place of the scrim's colour | none; set by `panel-overlay-gradient` |
| `--panel-background-image` | `url()` of a `<div class="panel-background">`, set on the panel or on the `<div>` | `--background-image`, then `none` |
| `--panel-aspect-ratio` | Height of the media as a share of its width, for an iframe in `content-size-mode`. `56.25%` is 16:9 | `--aspect-ratio`, then `0` |
| `--panel-overlay-color-opacity` | Opacity of the scrim's colour, on top of `--panel-overlay-opacity` | `1` |
| `--panel-on-overlay-color-opacity` | Opacity of the content's colour | `1` |
| `--background-image` | Older name of `--panel-background-image` | `none` |
| `--aspect-ratio` | Older name of `--panel-aspect-ratio` | `0` |
| `--duration` | Transition of the media: the theme's variable | the theme's |

<style lang="scss">
@use "../src/components/atoms/panel";

// Docs only: a panel takes the whole tile.
.demo-live > .panel {
  width: 100%;
}
</style>
