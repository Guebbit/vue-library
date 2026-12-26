# Card Countdown
<Badge type="tip">Molecule</Badge> <Badge type="info">Card</Badge>

One unit of a countdown: a large number over its label. Pick it over [Card](/components/atoms/card) for a number that is read at a glance.

<Demo name="molecules/card-countdown-launch" knobs="min-width 4em 12em; padding 4px 48px; rounded-border-radius 0px 80px" />

## Single

<Demo name="molecules/card-countdown-regular" only="default,outlined" min="11em" />

## Variants

<Demo name="molecules/card-countdown-variants" min="9em" />

## Use

```scss
@use "@guebbit/css-ui/molecules/card-countdown";
```

```html
<div class="card-countdown-group">
    <time class="card-countdown" datetime="PT10H">
        <span class="timer">10</span>
        <span>Hours</span>
    </time>
</div>
```

- One card for each unit, on a `<time>`. `datetime` is its duration: `P2D`, `PT10H`, `PT45M`, `PT7S`.
- Without `card-countdown-group` the cards touch when they wrap.
- Your script changes the numbers. The card keeps its size if the font has digits of equal width.
- It reacts only with one of the `animate-*` classes.

## Classes

Every other class of [Card](/components/atoms/card#classes) works too, except `card-tonal` and `card-media-zoom`.

| Class | Description |
|:--|:--|
| `card-countdown` | The card, as wide as its content |
| `timer` | The number. What follows it is the label |
| `card-countdown-group` | Around the units of one countdown: the space between them |
| `card-outlined` | A line and no fill, text in the page's colour |
| `card-plain` | No fill, text in the page's colour. A tint of the role when engaged |
| `card-transparent` | No fill, text in the page's colour |
| `card-flat` | No shadow |
| `card-elevated` | Higher shadow |
| `card-rounded` | Large corners |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `disabled` | The card does not react. The `disabled` attribute does the same |

## Variables

Set a `--card-countdown-*` variable on the card itself. A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-countdown-min-width`<br>`$min-width` | Least width of the card, so that all units are equal. `0`: the width of the content | `7em` |
| `--card-countdown-padding`<br>`$padding` | Padding of the card, and of a Card section inside it | `24px` |
| `--card-countdown-border-radius`<br>`$border-radius` | Corner radius | `6px` |
| `--card-countdown-rounded-border-radius`<br>`$rounded-border-radius` | Corner radius of `card-rounded` | `30px` |
| `--card-countdown-image-border-radius`<br>`$image-border-radius` | Corner radius of media, and of the first and last part | `6px` |
| `--card-countdown-border-width`<br>`$border-width` | Width of the `border-*` classes. `card-outlined` takes half of it | `6px` |
| `--card-countdown-duration`<br>`$duration` | Time of every transition | `var(--duration, 0.3s)` |
| `--card-countdown-image-aspect-ratio`<br>`$image-aspect-ratio` | Shape of a `card-media`: a ratio on an `<img>`, a percentage on a `<div>` | `--image-aspect-ratio` |
| `--card-countdown-divider-height`<br>`$divider-height` | Height of a `card-divider` | `2px` |
| `--card-countdown-alert-size`<br>`$alert-size` | Font size of a `card-alert` | `1.5em` |
| `--card-countdown-overlay-opacity`<br>`$overlay-opacity` | Opacity of a `card-overlay` | `0.75` |
| `--card-countdown-active-overlay-opacity`<br>`$active-overlay-opacity` | The same, engaged | `null`: the resting opacity |
| `--card-countdown-margin` | Outer margin | `--margin`, then none |
| `--card-countdown-main-color` | Fill, and the line of `card-outlined` | `--main-color`, then `--surface` |
| `--card-countdown-on-main-color` | Text on the fill | `--on-main-color`, then `--on-surface` |
| `--card-countdown-active-main-color` | Engaged fill | `--active-main-color`, then the resting fill with 8 % of its text colour |
| `--card-countdown-active-on-main-color` | Engaged text | `--active-on-main-color`, then the resting one |
| `--card-countdown-main-color-opacity`, `--card-countdown-on-main-color-opacity` | Opacity of the two resting colours | `1` |
| `--card-countdown-active-main-color-opacity`, `--card-countdown-active-on-main-color-opacity` | Opacity of the two engaged colours | the resting opacity |
| `--card-countdown-border-color`, `--card-countdown-border-color-opacity` | Border colour and its opacity | the role, then `--border-color`; `1` |
| `--card-countdown-header-color`, `--card-countdown-on-header-color`, `--card-countdown-active-header-color`, `--card-countdown-active-on-header-color`, `--card-countdown-footer-color`, `--card-countdown-on-footer-color`, `--card-countdown-active-footer-color`, `--card-countdown-active-on-footer-color` | A header or footer: fill and text, at rest and engaged | as in Card |
| `--card-countdown-title-color`, `--card-countdown-active-title-color`, `--card-countdown-icon-color`, `--card-countdown-active-icon-color`, `--card-countdown-divider-color`, `--card-countdown-active-divider-color` | Title, icons and divider, at rest and engaged | as in Card |
| `--card-countdown-overlay-color`, `--card-countdown-on-overlay-color`, `--card-countdown-active-overlay-color`, `--card-countdown-active-on-overlay-color` | Overlay and the text on it, at rest and engaged | as in Card |
| `--card-countdown-header-color-opacity`, `--card-countdown-on-header-color-opacity`, `--card-countdown-active-header-color-opacity`, `--card-countdown-active-on-header-color-opacity`, `--card-countdown-footer-color-opacity`, `--card-countdown-on-footer-color-opacity`, `--card-countdown-active-footer-color-opacity`, `--card-countdown-active-on-footer-color-opacity`, `--card-countdown-title-color-opacity`, `--card-countdown-active-title-color-opacity`, `--card-countdown-icon-color-opacity`, `--card-countdown-active-icon-color-opacity`, `--card-countdown-divider-color-opacity`, `--card-countdown-active-divider-color-opacity`, `--card-countdown-overlay-color-opacity`, `--card-countdown-on-overlay-color-opacity`, `--card-countdown-active-overlay-color-opacity`, `--card-countdown-active-on-overlay-color-opacity` | Opacity of each colour above | as in Card |
| `--card-countdown-label-ink`, `--card-countdown-engaged-fill`, `--card-countdown-edge` | Private: the card writes them | |

<style lang="scss">
@use "../src/components/molecules/card-countdown/index.scss";
</style>
