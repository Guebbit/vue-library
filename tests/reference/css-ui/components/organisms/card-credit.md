# Card Credit
<Badge type="tip">Organism</Badge> <Badge type="info">Card</Badge>

A credit card drawn in SVG, with a front and a back. It turns over to show the back.

<Demo name="organisms/card-credit-regular" min="18em" knobs="duration 0.1s 3s; wave-opacity 0 1" />

The card turns over on hover, on keyboard focus, or with `active`. No SVG text wraps: the name fits 20 characters, a longer one needs `textLength="400" lengthAdjust="spacingAndGlyphs"`.

## Email

An address in place of the number, up to 32 characters.

<Demo name="organisms/card-credit-email" />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-credit";
```

- The card is as wide as its container: give the container a width.
- The holder can be a `<div>`, a link or a `<button>`. In a right-to-left page the drawing stays as it is.
- It turns only with one of the `animate-*` classes. With `animate-on-hover` add `tabindex="0"`, so the keyboard reaches it too.
- `card-elevated` gives it a shadow: use it where the card has the colour of the page.
- Load the fonts `Source Code Pro` and `Rock Salt` yourself. Without them the browser's own are used.

## Classes

| Class                      | Description                                                                 |
|:---------------------------|:----------------------------------------------------------------------------|
| `card-credit`              | The card's holder. It paints nothing itself                                 |
| `credit-card-true`         | The part that turns over. It holds `front` and `back`                       |
| `front`                    | The front side                                                              |
| `back`                     | The back side                                                               |
| `credit-card-logo`         | The logo, top right of the front: an SVG or an image, in line with the chip |
| `credit-card-front`        | The SVG of the front                                                        |
| `credit-card-back`         | The SVG of the back                                                         |
| `bottom-card`              | The wave on the front                                                       |
| `back-card`                | The card's shape on the back                                                |
| `credit-card-chip`         | The chip                                                                    |
| `svg-label-identification` | The card number, or the email address in email mode                         |
| `svg-label-name`           | The owner's name on the front, in capitals                                  |
| `svg-label-expiration`     | The expiry labels                                                           |
| `svg-value-expiration`     | The expiry date                                                             |
| `svg-label-security`       | The security code's label, on the back                                      |
| `svg-value-security`       | The security code, on the back                                              |
| `owner-name-back`          | The owner's name on the back, in dark grey                                  |
| `owner-name-back-slot`     | A text on a light strip of the back, in black                               |
| `card-email-mode`          | Email mode: no expiry date, no security code, a smaller first line          |
| `card-elevated`            | A shadow under the card, on both sides                                      |
| `animate-on-hover`         | Turned over on hover and on keyboard focus                                  |
| `animate-on-active`        | Turned over while the card also has `active`                                |
| `animate-active`           | Always turned over                                                          |
| `disabled`                 | The card does not turn. The `disabled` attribute does the same              |

The classes `st0` to `st13` inside the two SVGs carry the sizes and fonts of the drawing. Keep them as they are in the examples.

## Variables

Set a `--card-credit-*` variable on the card itself, inline or from your own class. Set on a parent, most have no effect.
A colour is three numbers, red green blue: `255 255 255`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-credit-duration`<br>`$duration` | Time the card takes to turn over | `0.6s` |
| `--card-credit-border-radius`<br>`$border-radius` | Corner radius of the card. The default follows the card's size; a length such as `22px` is fixed | `5.8% / 9.2%` |
| `--card-credit-wave-color`<br>`$wave-color` | Colour of the wave on the front | `null`: the card's text colour |
| `--card-credit-wave-opacity`<br>`$wave-opacity` | Opacity of the wave | `0.2` |
| `--card-credit-chip-color`<br>`$chip-color` | Colour of the chip | `255 255 255` |
| `--card-credit-chip-on-color`<br>`$chip-on-color` | Colour of the chip's lines | `0 0 0` |
| `--card-credit-main-color` | Colour of the card | `--main-color`, then `--on-surface`, then `0 0 0` |
| `--card-credit-on-main-color` | Colour of the texts and of a logo with no fill of its own | `--on-main-color`, then `--surface`, then `255 255 255` |
| `--card-credit-margin` | Outer margin | `--margin`, then none |

The stripe, the strips and the texts on them, on the back, keep fixed colours.

<style lang="scss">
@use "../src/components/organisms/card-credit/index.scss";

// Docs only: two cards side by side. The card itself is as wide as its container.
.demo-live > .card-credit {
  width: 280px;
}
</style>
