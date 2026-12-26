# Card Foil
<Badge type="tip">Organism</Badge> <Badge type="info">Card</Badge>

A collectible card with foil on its frame, its picture and its emblem. Engaged, it tilts, the colours slide across the foil and a glare passes the other way. For badges, achievements, limited editions and member profiles.

<Demo name="organisms/card-foil-regular" min="18em" knobs="tilt 0deg 20deg; foil-opacity 0 1; duration 0.2s 2s" />

The texts lie on plain plates over the foil, never under it. Every part is optional.

## Patterns

Fine lines, broken glass, or one metal in place of the rainbow: silver without a role, the role's colour with one, gold with `--card-foil-metal-color`.

<Demo name="organisms/card-foil-patterns" min="18em" />

## States

`mask` shows the foil only where a second image is painted.

<Demo name="organisms/card-foil-states" min="18em" />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-foil";
```

```html
<div class="card-foil animate-on-hover">
    <div class="card-foil-media"><img src="moth.svg" alt="A pale green moth"></div>
    <div class="card-foil-content"><h3 class="card-foil-title">Lunar Moth</h3></div>
</div>
```

- The card moves only with one of the `animate-*` classes. A touch screen has no hover: there use `animate-on-active` with `active`, or `animate-active`.
- For the keyboard, make the card an `<a>`, or put a link or a button inside it. Focus engages it like hover.
- The card is `280px` wide. In a grid set `--card-foil-width: 100%`.
- The mask is an image of the same shape as the picture, painted where the foil must show: `--card-foil-mask: url(wings.svg)`.
- Keep the emblem to a sign or two letters. Its colours are fixed, pale foil and dark sign, so it is readable at every angle.

## Classes

| Class | Description |
|:--|:--|
| `card-foil` | The card. A `<div>`, an `<article>` or an `<a>` |
| `card-foil-header` | The plate at the top, for the number and the rarity |
| `card-foil-number` | The number, at the start of the header |
| `card-foil-rarity` | The rarity, at the end of the header |
| `card-foil-media` | The picture's place. It holds an `<img>`, an `<svg>` or a `<video>`, cropped to fit |
| `card-foil-emblem` | A round seal on the picture's lower corner, inside `card-foil-media` |
| `card-foil-content` | The plate for the texts |
| `card-foil-title` | The title |
| `card-foil-text` | A short text under the title |
| `card-foil-facts` | A `<dl>` of facts in a row, one `<div>` for each `<dt>` and `<dd>` |
| `card-foil-frame` | Foil on the frame and the emblem only: the picture stays as it is |
| `card-foil-lines` | The foil has fine upright lines |
| `card-foil-cracked` | The foil is broken into shards |
| `card-foil-metal` | One metal in place of the rainbow |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `disabled` | The card does not react. `aria-disabled="true"` does the same |

## Variables

Set a `--card-foil-*` variable on the card itself. A colour is three numbers, red green blue: `222 176 62`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-foil-width`<br>`$width` | Width of the card, never more than its container | `280px` |
| `--card-foil-padding`<br>`$padding` | Width of the frame. Half of it lies between two parts | `12px` |
| `--card-foil-border-radius`<br>`$border-radius` | Corner radius of the card. The parts follow it | `20px` |
| `--card-foil-image-aspect-ratio`<br>`$image-aspect-ratio` | Shape of the picture's place | `4 / 3` |
| `--card-foil-emblem-size`<br>`$emblem-size` | Diameter of the emblem | `44px` |
| `--card-foil-duration`<br>`$duration` | Time of the tilt and of the light. The way back takes two thirds of it | `0.8s` |
| `--card-foil-tilt`<br>`$tilt` | Angle of the engaged card | `10deg` |
| `--card-foil-foil-opacity`<br>`$foil-opacity` | Strength of the foil at rest | `0.4` |
| `--card-foil-active-foil-opacity`<br>`$active-foil-opacity` | Strength of the foil when engaged | `0.9` |
| `--card-foil-image-foil`<br>`$image-foil` | Share of that strength over the picture, `0` to `1` | `0.65` |
| `--card-foil-mask`<br>`$mask` | An image: the picture has foil only where it is painted | `none` |
| `--card-foil-metal-color`<br>`$metal-color` | Colour of the metal of `card-foil-metal` | the role's colour, then `--on-surface` |
| `--card-foil-main-color` | Colour of the card and its plates | `--main-color`, then `--surface` |
| `--card-foil-on-main-color` | Colour of the texts | `--on-main-color`, then `--on-surface` |
| `--card-foil-active-main-color` | Colour of the engaged card | `--active-main-color`, then the resting one |
| `--card-foil-active-on-main-color` | Colour of the engaged texts | `--active-on-main-color`, then the resting one |
| `--card-foil-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/organisms/card-foil/index.scss";
</style>
