---
pageClass: wide-page
aside: false
---

# Card Overflow
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge>

A card with a picture larger than itself. Pick it over [Card](/components/atoms/card) for one wide block with a cut-out figure, such as the opening of a page.

<Demo name="organisms/card-overflow-sea" wide knobs="overlay-opacity 0 1; padding 8px 64px; border-radius 0px 80px" />

## Narrow

A card under 600px of its own width puts the picture behind the text.

<Demo name="organisms/card-overflow-narrow" wide />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-overflow";
```

```html
<div class="card-overflow card-overlay" style="margin-block: 25%">
    <img class="card-background" src="sea.jpg" alt="">
    <img class="card-media" src="jellyfish.png" alt="" style="width: 300px">
    <div class="card-content"><h2 class="card-title">Deep Drift</h2></div>
</div>
```

- Leave room above and below: the picture can be twice as tall as the card, and nothing cuts it.
- Use a picture with a transparent background: the text lies over it. An `<img>` is shown whole, in its own size or the width you give it, never taller than twice the card.
- The card is as wide as its parent. In a parent that shrinks to its content, give one of the two a width.
- The examples also use [Button Expressive](/components/atoms/button-expressive) and [Highlight Line](/components/atoms/highlight-line). Put the line only on a title of one row.

## Classes

These, and the classes of [Card](/components/atoms/card#classes) except `card-tonal` and `card-media-zoom`.

| Class | Description |
|:--|:--|
| `card-overflow` | The card |
| `card-media` | The picture that leaves the card |
| `card-content` | The text, in the right 70% of the card. In a narrow card, the whole width |
| `card-title` | Title, large |
| `card-background` | Image or video behind the content |
| `card-overlay` | Dark layer over the background, with white text on it |

## Variables

Set a size on the card itself. A colour may also stand on anything around it. A colour is three numbers, red green blue: `122 31 61`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-overflow-padding`<br>`$padding` | Padding of the content | `24px` |
| `--card-overflow-duration`<br>`$duration` | Transition time | `var(--duration, 0.3s)` |
| `$threshold-mobile` | Width of the card under which the picture goes behind the text | `600px` |
| `--card-overflow-border-width`<br>`$border-width` | Border width | `6px` |
| `--card-overflow-border-radius`<br>`$border-radius` | Corner of the card | `6px` |
| `--card-overflow-rounded-border-radius`<br>`$rounded-border-radius` | Corner of `card-rounded` | `30px` |
| `--card-overflow-image-border-radius`<br>`$image-border-radius` | Corner of the media | the card's |
| `--card-overflow-image-aspect-ratio`<br>`$image-aspect-ratio` | Shape of an `img.card-media`, a ratio: `3 / 1` | `--image-aspect-ratio` |
| `--card-overflow-divider-height`<br>`$divider-height` | Height of a `card-divider` | `2px` |
| `--card-overflow-alert-size`<br>`$alert-size` | Font size of the alert column | `1.5em` |
| `--card-overflow-overlay-opacity`<br>`$overlay-opacity` | Opacity of the dark layer | `0.75` |
| `--card-overflow-active-overlay-opacity`<br>`$active-overlay-opacity` | The same when engaged | the resting opacity |
| `--card-overflow-main-color` | Fill and border; title of an outlined or plain card | `--main-color`, then `--surface` |
| `--card-overflow-on-main-color` | Texts | `--on-main-color`, then `--on-surface` |
| `--card-overflow-active-main-color`<br>`--card-overflow-active-on-main-color` | The same two when engaged | `--active-main-color` and `--active-on-main-color`, then the resting ones, the fill with 8 % of its text colour |
| `--card-overflow-title-color`<br>`--card-overflow-icon-color` | Title and subtitle; icons | the text colour |
| `--card-overflow-header-color`<br>`--card-overflow-on-header-color` | Header: fill and text | no fill, the text colour |
| `--card-overflow-footer-color`<br>`--card-overflow-on-footer-color` | Footer: fill and text | no fill, the text colour |
| `--card-overflow-divider-color` | Line of a `card-divider` | no line |
| `--card-overflow-overlay-color`<br>`--card-overflow-on-overlay-color` | Dark layer of `card-overlay`; the text on it | `--overlay-color`, then black; `--on-overlay-color`, then white |
| `--card-overflow-border-color` | Border | the role, then `--border-color` |
| `--card-overflow-active-title-color`<br>`--card-overflow-active-icon-color`<br>`--card-overflow-active-header-color`<br>`--card-overflow-active-on-header-color`<br>`--card-overflow-active-footer-color`<br>`--card-overflow-active-on-footer-color`<br>`--card-overflow-active-divider-color`<br>`--card-overflow-active-overlay-color`<br>`--card-overflow-active-on-overlay-color` | The same parts when engaged | the resting colour |
| `--card-overflow-main-color-opacity`<br>`--card-overflow-on-main-color-opacity`<br>`--card-overflow-overlay-color-opacity`<br>`--card-overflow-on-overlay-color-opacity`<br>`--card-overflow-border-color-opacity` | Opacity of that colour, `0` to `1` | the theme's variable of the same name, then `1` |
| `--card-overflow-title-color-opacity`<br>`--card-overflow-icon-color-opacity`<br>`--card-overflow-header-color-opacity`<br>`--card-overflow-on-header-color-opacity`<br>`--card-overflow-footer-color-opacity`<br>`--card-overflow-on-footer-color-opacity`<br>`--card-overflow-divider-color-opacity` | Opacity of that colour | `1` |
| `--card-overflow-active-main-color-opacity`<br>`--card-overflow-active-on-main-color-opacity`<br>`--card-overflow-active-overlay-color-opacity`<br>`--card-overflow-active-on-overlay-color-opacity`<br>`--card-overflow-active-title-color-opacity`<br>`--card-overflow-active-icon-color-opacity`<br>`--card-overflow-active-header-color-opacity`<br>`--card-overflow-active-on-header-color-opacity`<br>`--card-overflow-active-footer-color-opacity`<br>`--card-overflow-active-on-footer-color-opacity`<br>`--card-overflow-active-divider-color-opacity` | Opacity of that colour when engaged | the resting opacity |
| `--card-overflow-margin` | Outer margin | `--margin`, then none |
| `--card-overflow-label-ink`<br>`--card-overflow-engaged-fill`<br>`--card-overflow-edge` | Private: the card writes them | not for use |

After a [design by Nathan Taylor](https://codepen.io/nathantaylor/pen/WOgBQN).

<style lang="scss">
@use "../src/components/atoms/button-expressive";
@use "../src/components/atoms/highlight-line";
@use "../src/components/organisms/card-overflow";
</style>
