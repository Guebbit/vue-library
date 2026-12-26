# Card Info Hover
<Badge type="tip">Organism</Badge> <Badge type="info">Card</Badge>

An icon and a title. When the card opens they move up and the text comes in. Pick it over [Card](/components/atoms/card) for a short text that can wait: a service, a feature, a step.

<Demo name="organisms/card-info-hover-services" min="12em" knobs="icon-size 32px 160px; duration 0.1s 3s; border-radius 0px 80px" />

## Content

A picture in place of the icon, no fill, a link, or a long text that scrolls.

<Demo name="organisms/card-info-hover-basics" only="image,plain,link,long-text" />

## Modes

<Demo name="organisms/card-info-hover-modes" />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-info-hover";
```

```html
<div class="card-info-hover animate-on-hover" tabindex="0" style="height: 260px">
    <div class="icon-wrapper"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">…</svg></div>
    <div class="card-header"><h3 class="card-title">Sail</h3></div>
    <div class="card-content"><p>Small boats, four seats.</p></div>
</div>
```

- Give the card a height: icon and title move by a fifth of it. Leave the same room above the card, where the icon rises.
- Without an `animate-*` class only focus shows the text. Add `tabindex="0"` to the card, or put a link in the text.
- If the text can scroll, put the `tabindex="0"` on the `card-content`.
- On a touch screen `animate-on-hover` is open from the start, `animate-on-active` waits for `active`.

## Classes

These, and the classes of [Card](/components/atoms/card#classes) except `card`, `card-tonal` and `card-media-zoom`.

| Class | Description |
|:--|:--|
| `card-info-hover` | The card |
| `icon-wrapper` | Holds the icon or the picture, one element, drawn as a square |
| `card-header` | Holds the title |
| `card-content` | The text, hidden until the card opens |
| `animate-on-hover` | Open on hover and on keyboard focus |
| `animate-on-active` | Open while the card also has `active` |
| `animate-active` | Always open |
| `disabled` | No reaction to hover or `active`. Focus still opens it |

## Variables

Set a size on the card itself. A colour may also stand on anything around it. A colour is three numbers, red green blue: `122 31 61`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-info-hover-icon-size`<br>`$icon-size` | Width and height of the icon or picture | `100px` |
| `--card-info-hover-padding`<br>`$padding` | Padding of the sections | `24px` |
| `--card-info-hover-duration`<br>`$duration` | Transition time | `var(--duration, 0.3s)` |
| `--card-info-hover-border-width`<br>`$border-width` | Border width | `6px` |
| `--card-info-hover-border-radius`<br>`$border-radius` | Corner of the card | `6px` |
| `--card-info-hover-rounded-border-radius` | Corner of `card-rounded` | `30px` |
| `--card-info-hover-image-border-radius` | Corner of the media | the card's |
| `--card-info-hover-image-aspect-ratio` | Shape of the media: a ratio (`3 / 1`) on `img.card-media`, a percentage on a `div.card-media` | `--image-aspect-ratio` |
| `--card-info-hover-divider-height` | Height of a `card-divider` | `2px` |
| `--card-info-hover-alert-size` | Font size of the alert column | `1.5em` |
| `--card-info-hover-overlay-opacity` | Opacity of the dark layer | `0.75` |
| `--card-info-hover-active-overlay-opacity` | The same when engaged | the resting opacity |
| `--card-info-hover-main-color` | Fill and border; title of an outlined or plain card | `--main-color`, then `--surface` |
| `--card-info-hover-on-main-color` | Texts | `--on-main-color`, then `--on-surface` |
| `--card-info-hover-active-main-color`<br>`--card-info-hover-active-on-main-color` | The same two when engaged | `--active-main-color` and `--active-on-main-color`, then the resting ones, the fill with 8 % of its text colour |
| `--card-info-hover-title-color`<br>`--card-info-hover-icon-color` | Title and subtitle; icons | the text colour |
| `--card-info-hover-header-color`<br>`--card-info-hover-on-header-color` | Header: fill and text | no fill, the text colour |
| `--card-info-hover-footer-color`<br>`--card-info-hover-on-footer-color` | Footer: fill and text | no fill, the text colour |
| `--card-info-hover-divider-color` | Line of a `card-divider` | no line |
| `--card-info-hover-overlay-color`<br>`--card-info-hover-on-overlay-color` | Dark layer of `card-overlay`; the text on it | `--overlay-color`, then black; `--on-overlay-color`, then white |
| `--card-info-hover-border-color` | Border | the role, then `--border-color` |
| `--card-info-hover-active-title-color`<br>`--card-info-hover-active-icon-color`<br>`--card-info-hover-active-header-color`<br>`--card-info-hover-active-on-header-color`<br>`--card-info-hover-active-footer-color`<br>`--card-info-hover-active-on-footer-color`<br>`--card-info-hover-active-divider-color`<br>`--card-info-hover-active-overlay-color`<br>`--card-info-hover-active-on-overlay-color` | The same parts when engaged | the resting colour |
| `--card-info-hover-main-color-opacity`<br>`--card-info-hover-on-main-color-opacity`<br>`--card-info-hover-overlay-color-opacity`<br>`--card-info-hover-on-overlay-color-opacity`<br>`--card-info-hover-border-color-opacity` | Opacity of that colour, `0` to `1` | the theme's variable of the same name, then `1` |
| `--card-info-hover-title-color-opacity`<br>`--card-info-hover-icon-color-opacity`<br>`--card-info-hover-header-color-opacity`<br>`--card-info-hover-on-header-color-opacity`<br>`--card-info-hover-footer-color-opacity`<br>`--card-info-hover-on-footer-color-opacity`<br>`--card-info-hover-divider-color-opacity` | Opacity of that colour | `1` |
| `--card-info-hover-active-main-color-opacity`<br>`--card-info-hover-active-on-main-color-opacity`<br>`--card-info-hover-active-overlay-color-opacity`<br>`--card-info-hover-active-on-overlay-color-opacity`<br>`--card-info-hover-active-title-color-opacity`<br>`--card-info-hover-active-icon-color-opacity`<br>`--card-info-hover-active-header-color-opacity`<br>`--card-info-hover-active-on-header-color-opacity`<br>`--card-info-hover-active-footer-color-opacity`<br>`--card-info-hover-active-on-footer-color-opacity`<br>`--card-info-hover-active-divider-color-opacity` | Opacity of that colour when engaged | the resting opacity |
| `--card-info-hover-margin` | Outer margin | `--margin`, then none |
| `--card-info-hover-label-ink`<br>`--card-info-hover-engaged-fill`<br>`--card-info-hover-edge` | Private: the card writes them | not for use |

<style lang="scss">
@use "../src/components/organisms/card-info-hover";

// Docs only: room above a card for the icon that rises out of it.
.demo-live > .card-info-hover {
  margin-top: 60px;
}
</style>
