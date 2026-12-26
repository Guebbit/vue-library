---
pageClass: wide-page
aside: false
---

# Card Image Slash
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge>

A picture cut by a diagonal, the text beside it, and up to three actions along the cut. Pick it over [Card](/components/atoms/card) when the picture is half of the message: a place, a product, a person.

<Demo name="organisms/card-image-slash-places" wide knobs="height 240px 640px; padding 8px 64px; border-radius 0px 60px" />

## In a column

Up to 500px of its own width, the picture lies above the text. The variants of Card work here too.

<Demo name="organisms/card-image-slash-variants" min="20em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button"; // for the actions
@use "@guebbit/css-ui/organisms/card-image-slash";
```

```html
<div class="card-image-slash">
    <div class="card-media-wrapper">
        <img class="card-background" src="lake.jpg" alt="">
        <div class="card-actions">
            <button type="button" class="button button-icon-only button-rounded" aria-label="Like">…</button>
        </div>
    </div>
    <div class="card-content"><h3 class="card-title">Mirror Lake</h3></div>
</div>
```

- `card-actions` holds three actions at most. A fourth is not shown.
- An action with only an icon needs an `aria-label`.
- The card takes the width of its place. In a place that shrinks to its content (a float, an `inline-flex` box) give it a width.
- It reacts only with one of the `animate-*` classes.

## Classes

These, and the classes of [Card](/components/atoms/card#classes) except `card-tonal` and `card-media-zoom`.

| Class | Description |
|:--|:--|
| `card-image-slash` | The card: a row, picture first |
| `card-media-wrapper` | The picture side: it holds the `card-background` and the `card-actions` |
| `card-background` | The image or video, cut by the diagonal |
| `card-actions` | Up to three buttons along the cut |
| `card-content` | The text side |
| `card-media-right` | Picture on the right, or below the text in a narrow card |
| `animate-on-hover` | Engaged on hover and on keyboard focus |

## Variables

Set a size on the card itself. A colour may also stand on anything around it. A colour is three numbers, red green blue: `122 31 61`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-image-slash-height`<br>`$height` | Smallest height of the card. The cut is a fifth of it wide | `400px` |
| `--card-image-slash-padding` | Padding of the text | `24px` |
| `--card-image-slash-duration`<br>`$duration` | Transition time | `var(--duration, 0.3s)` |
| `$threshold-mobile` | Width of the card up to which the picture lies above the text | `500px` |
| `--card-image-slash-border-width` | Border width | `6px` |
| `--card-image-slash-border-radius` | Corner of the card | `6px` |
| `--card-image-slash-rounded-border-radius` | Corner of `card-rounded` | `30px` |
| `--card-image-slash-image-border-radius` | Corner of the media | the card's |
| `--card-image-slash-image-aspect-ratio` | Shape of the media: a ratio (`3 / 1`) on `img.card-media`, a percentage on a `div.card-media` | `--image-aspect-ratio` |
| `--card-image-slash-divider-height` | Height of a `card-divider` | `2px` |
| `--card-image-slash-alert-size` | Font size of the alert column | `1.5em` |
| `--card-image-slash-overlay-opacity` | Opacity of the dark layer | `0.75` |
| `--card-image-slash-active-overlay-opacity` | The same when engaged | the resting opacity |
| `--card-image-slash-main-color` | Fill and border; title of an outlined or plain card | `--main-color`, then `--surface` |
| `--card-image-slash-on-main-color` | Texts | `--on-main-color`, then `--on-surface` |
| `--card-image-slash-active-main-color`<br>`--card-image-slash-active-on-main-color` | The same two when engaged | `--active-main-color` and `--active-on-main-color`, then the resting ones, the fill with 8 % of its text colour |
| `--card-image-slash-title-color`<br>`--card-image-slash-icon-color` | Title and subtitle; icons | the text colour |
| `--card-image-slash-header-color`<br>`--card-image-slash-on-header-color` | Header: fill and text | no fill, the text colour |
| `--card-image-slash-footer-color`<br>`--card-image-slash-on-footer-color` | Footer: fill and text | no fill, the text colour |
| `--card-image-slash-divider-color` | Line of a `card-divider` | no line |
| `--card-image-slash-overlay-color`<br>`--card-image-slash-on-overlay-color` | Dark layer of `card-overlay`; the text on it | `--overlay-color`, then black; `--on-overlay-color`, then white |
| `--card-image-slash-border-color` | Border | the role, then `--border-color` |
| `--card-image-slash-active-title-color`<br>`--card-image-slash-active-icon-color`<br>`--card-image-slash-active-header-color`<br>`--card-image-slash-active-on-header-color`<br>`--card-image-slash-active-footer-color`<br>`--card-image-slash-active-on-footer-color`<br>`--card-image-slash-active-divider-color`<br>`--card-image-slash-active-overlay-color`<br>`--card-image-slash-active-on-overlay-color` | The same parts when engaged | the resting colour |
| `--card-image-slash-main-color-opacity`<br>`--card-image-slash-on-main-color-opacity`<br>`--card-image-slash-overlay-color-opacity`<br>`--card-image-slash-on-overlay-color-opacity`<br>`--card-image-slash-border-color-opacity` | Opacity of that colour, `0` to `1` | the theme's variable of the same name, then `1` |
| `--card-image-slash-title-color-opacity`<br>`--card-image-slash-icon-color-opacity`<br>`--card-image-slash-header-color-opacity`<br>`--card-image-slash-on-header-color-opacity`<br>`--card-image-slash-footer-color-opacity`<br>`--card-image-slash-on-footer-color-opacity`<br>`--card-image-slash-divider-color-opacity` | Opacity of that colour | `1` |
| `--card-image-slash-active-main-color-opacity`<br>`--card-image-slash-active-on-main-color-opacity`<br>`--card-image-slash-active-overlay-color-opacity`<br>`--card-image-slash-active-on-overlay-color-opacity`<br>`--card-image-slash-active-title-color-opacity`<br>`--card-image-slash-active-icon-color-opacity`<br>`--card-image-slash-active-header-color-opacity`<br>`--card-image-slash-active-on-header-color-opacity`<br>`--card-image-slash-active-footer-color-opacity`<br>`--card-image-slash-active-on-footer-color-opacity`<br>`--card-image-slash-active-divider-color-opacity` | Opacity of that colour when engaged | the resting opacity |
| `--card-image-slash-margin` | Outer margin | `--margin`, then none |
| `--card-image-slash-label-ink`<br>`--card-image-slash-engaged-fill`<br>`--card-image-slash-edge` | Private: the card writes them | not for use |

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/organisms/card-image-slash";
</style>
