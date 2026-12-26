# Card Image Hover
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge>

A picture in the middle of a card. When the card opens, the picture grows and a panel comes up from the bottom. For a gallery where the picture speaks first.

<Demo name="organisms/card-image-hover-gallery" knobs="duration 0.1s 3s; border-radius 0px 60px" />

## Media

An icon or a whole card can stand in place of the picture.

<Demo name="organisms/card-image-hover-basics" only="default,media-card" />

## Modes

`card-image-hover-contained` leaves only a band of the picture when open. A text longer than the panel scrolls.

<Demo name="organisms/card-image-hover-modes" />

## Use

```scss
@use "@guebbit/css-ui/atoms/card"; // for a card in the panel
@use "@guebbit/css-ui/organisms/card-image-hover";
```

```html
<div class="card-image-hover animate-on-hover" tabindex="0" style="height: 380px">
    <div class="card-media"><img src="koi.jpg" alt="Two koi in a pond"></div>
    <div class="card-content">
        <div class="card"><div class="card-content">Your text</div></div>
    </div>
</div>
```

- Give the card a height: it has none of its own.
- For the keyboard, add `tabindex="0"` to the card, or put a link in the panel. If the text can scroll, put the `tabindex` on the panel.
- It opens only with one of the `animate-*` classes, or by keyboard focus. Without hover (a phone) and under 600px it is always open.
- Put one element in `card-media`. What it draws past the card is cut.
- A text put straight into the panel has no padding.

## Classes

| Class | Description |
|:--|:--|
| `card-image-hover` | The card |
| `card-media` | Holds the media, one element |
| `card-content` | The panel, in the surface and text colour of the page |
| `card-image-hover-contained` | Open, only a band of the media shows |
| `contained` | The old name of `card-image-hover-contained` |
| `mobile-active` | Always open, as on a phone |
| `animate-on-hover` | Open on hover and on keyboard focus |
| `animate-on-active` | Open while the card also has `active` |
| `animate-active` | Always open |
| `disabled` | No reaction to hover or `active`. Keyboard focus still opens it |

## Variables

Set the variable on the card itself: on a parent it has no effect.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-image-hover-duration`<br>`$duration` | Time the card takes to open and to close | `var(--duration, 0.3s)` |
| `--card-image-hover-border-radius`<br>`$border-radius` | Corner of the card | `6px` |
| `$threshold-mobile` | Window width up to which the card is always open | `600px` |
| `--card-image-hover-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/card";
@use "../src/components/organisms/card-image-hover";

// Docs only: the tallest examples, a step lower.
.demo-live > .card-image-hover[style*="600px"] {
  height: 440px !important;
}
</style>
