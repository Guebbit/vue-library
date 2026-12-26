# Button Expressive
<Badge type="tip">Atom</Badge> <Badge type="info">buttons</Badge>

A [Button](/components/atoms/button) with four effects more: a solid drop, a push down, a sweep and a second fill. Keep it for the few actions that must stand out, one effect on each.

<Demo name="atoms/button-expressive-showcase" min="13em" knobs="elevation-height 0px 24px; padding 4px 24px; duration 0.1s 2s" />

## Solid

The strongest: for the one action of a page.

<Demo name="atoms/button-expressive-elevation-solid" min="11em" />

## Popup

For an outlined or plain button, beside a filled main action.

<Demo name="atoms/button-expressive-popup" min="11em" knobs="duration 0.1s 2s" />

## Rollup

<Demo name="atoms/button-expressive-rollup" min="14em" knobs="duration 0.1s 2s" />

## Inverted

On a filled button `highlight-invert` swaps the two colours, so the effect is seen.

<Demo name="atoms/button-expressive-invert" min="11em" />

## More effects

<Demo name="atoms/button-expressive-more" min="12em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button-expressive";
```

```html
<button type="button" class="button-expressive solid-elevation animate-push-down animate-on-hover">Play</button>
```

- Write `button-expressive` in place of `button`. Button's own styles are already in it.
- An effect shows only with one of the `animate-*` classes.
- A popup on a filled button needs `highlight-invert`, or a role with an active colour. With no role nothing is swapped.
- The doors on a filled button need `highlight-invert` too: with a role they have the colour of the fill behind them.
- With a rollup or a popup, `button-sm` is the smallest size: `button-xs` loses its larger area to tap.
- `button-tonal`, `button-block`, `loading` and `button-group` do not work here.

## Classes

These, plus every other class of [Button](/components/atoms/button#classes).

| Class | Description |
|:--|:--|
| `button-expressive` | The button |
| `rollup-button` | A sweep crosses the button when engaged. Alone it goes from the bottom to the top |
| `highlight-rollup-reverse` | With `rollup-button`: the opposite direction |
| `highlight-rollup-horizontal` | With `rollup-button`: from right to left |
| `highlight-rollup-skew` | With `rollup-button`: a slanted sweep, from left to right |
| `highlight-rollup-doors` | With `rollup-button`: two tilted panels behind the label, which tilt the other way when engaged. `highlight-rollup-doors-open-on-hover`, `-open-on-active` or `-open-active` in place of `animate-*` opens them; `highlight-rollup-doors-vertical` turns them |
| `highlight-rollup-mirror` | With `rollup-button`: a reflection crosses the button when engaged. On a filled button it has the colour of the label |
| `popup-button` | A second fill appears when engaged. It needs one of the `highlight-popup-*` classes |
| `highlight-popup-horizontal` | The fill opens from the middle to the sides |
| `highlight-popup-vertical` | The fill opens from the middle up and down |
| `highlight-popup-explosion` | The fill grows from the centre |
| `highlight-popup-fill` | The fill grows from the centre as a circle |
| `highlight-popup-drop` | The fill lands from above |
| `highlight-popup-bounce` | The fill grows from the centre, then bounces once |
| `highlight-popup-slide` | The fill slides in from the bottom left corner |
| `highlight-invert` | With `rollup-button` or `popup-button`, on a filled button: the two colours are swapped |
| `solid-elevation` | A solid drop below the button, in its own colour made darker |
| `animate-push-down` | Engaged, the button moves down. With `solid-elevation`: no effect with `rollup-button` or `popup-button` |

## Variables

Set a `--button-expressive-*` variable on the button itself. "Inline only" means in its `style`, not from a class.

| Variable | What it does | Default |
|:--|:--|:--|
| `--button-expressive-elevation-height`<br>`$elevation-height` | Height of the solid elevation, and how far `animate-push-down` moves | `8px` |
| `--button-expressive-solid-color` | Colour of the solid drop. Inline only | the fill mixed with 40 % black; with no role `--on-surface` at half strength |
| `--button-expressive-padding`<br>`$padding` | Padding. The gap and every size derive from it | `8px` |
| `--button-expressive-border-radius`<br>`$border-radius` | Corner radius. The shape classes change it | `2px` |
| `--button-expressive-outlined-border-width`<br>`$outlined-border-width` | Border width of `button-outlined` | `2px` |
| `--button-expressive-chip-padding` | What `--button-expressive-padding` is in a chip: its sizes derive from it | `4px` |
| `--button-expressive-scale-y`, `--button-expressive-scale-x` | How many times `--button-expressive-padding` is above and below the label, and at its sides. The sizes set both | `1`, `2.5` |
| `--button-expressive-edge` | Taken off the padding: the width of the border. `button-outlined` sets it. A length with its unit | `0px` |
| `--button-expressive-duration`<br>`$duration` | Time of every change, sweep and popup too. The setting is the library-wide one | `var(--duration, 0.3s)` |
| `--button-expressive-rollup-skew` | Slant of `highlight-rollup-skew` | `-45deg` |
| `--button-expressive-rollup-skew-distance` | How far the slanted sweep starts and ends outside the button | `-20px` |
| `--button-expressive-popup-delay` | Wait before the bounce of `highlight-popup-bounce` | nine tenths of `--button-expressive-duration` |
| `--button-expressive-rollup-tilt` | Slant of the two doors of `highlight-rollup-doors` | `15deg` |
| `--button-expressive-rollup-opacity`, `--button-expressive-rollup-rotation`, `--button-expressive-rollup-position-top` | The reflection of `highlight-rollup-mirror` | `0.2`, `35deg`, `-70%` |
| `--button-expressive-rollup-active-opacity`, `--button-expressive-rollup-active-rotation`, `--button-expressive-rollup-active-position-top` | The same reflection when engaged | `0.2`, `10deg`, `-40%` |
| `--button-expressive-popup-slide-easing` | Easing of `highlight-popup-slide` | `cubic-bezier(0.31, -0.105, 0.43, 1.59)` |
| `--button-expressive-rollup-main-color-opacity`, `--button-expressive-rollup-active-main-color-opacity`, `--button-expressive-popup-main-color-opacity`, `--button-expressive-popup-active-main-color-opacity` | Opacity of the sweep and of the popup, at rest and engaged | `--main-color-opacity`, `--active-main-color-opacity`, then `1` |
| `--button-expressive-rollup-main-color`, `--button-expressive-rollup-active-main-color`, `--button-expressive-popup-main-color`, `--button-expressive-popup-active-main-color` | Colour of the sweep and of the popup alone, at rest and engaged. Inline only | the main and the active colour below |
| `--button-expressive-rollup-sweep`, `--button-expressive-rollup-shade` | Colour of the sweep on a filled button: with a role that has an active colour, and with one that has none. Inline only | the active colour; the fill mixed with 16 % black |
| `--button-expressive-rollup-on-main-color`, `--button-expressive-rollup-active-on-main-color` | Colour of the text over the doors and over an inverted sweep, at rest and engaged. Inline only | doors: `--on-main-color`, `--active-on-main-color`, then `--surface`; inverted: the colour of the fill |
| `--button-expressive-popup-on-main-color`, `--button-expressive-popup-active-on-main-color` | Colour of the text of an inverted popup, at rest and engaged. Inline only | the colour of the fill: `--button-expressive-main-color`, then the role, then `--surface` |
| `--button-expressive-popup-on-main-color-opacity`, `--button-expressive-popup-active-on-main-color-opacity` | Opacity of that text. Inline only | `--on-main-color-opacity`, `--active-on-main-color-opacity`, then `1` |
| `--button-expressive-rollup-on-main-color-opacity`, `--button-expressive-rollup-active-on-main-color-opacity` | Opacity of that text, at rest and engaged. Inline only | `--on-main-color-opacity`, `--active-on-main-color-opacity`, then `1` |
| `--button-expressive-rollup-duration`, `--button-expressive-popup-duration` | Duration of the sweep and of the popup alone. Inline only | `--button-expressive-duration` |
| `--button-expressive-rollup-padding`, `--button-expressive-popup-padding` | Padding of a rollup or popup button with no size class. Inline only | `--button-expressive-padding` |
| `--button-expressive-popup-border-width` | Border width of an outlined popup button. Inline only | `--button-expressive-outlined-border-width` |
| `--button-expressive-main-color` | Fill, or text of outlined and plain | `--main-color`, then `--surface` |
| `--button-expressive-on-main-color` | Text and icon on the fill | `--on-main-color`, then `--on-surface` |
| `--button-expressive-active-main-color` | Fill when engaged; the colour of the sweep and of the popup | `--active-main-color`, then the resting fill with 8 % of its text colour |
| `--button-expressive-active-on-main-color` | Text and icon when engaged | `--active-on-main-color`, then the resting colour |
| `--button-expressive-main-color-opacity` | Opacity of the fill | `1` |
| `--button-expressive-on-main-color-opacity` | Opacity of the text | `1` |
| `--button-expressive-active-main-color-opacity` | Opacity of the fill when engaged | the resting opacity |
| `--button-expressive-active-on-main-color-opacity` | Opacity of the text when engaged | the resting opacity |
| `--button-expressive-border-width` | Border width of a button that is not outlined. Set `--button-expressive-edge` to the same width and the button stays as tall | `--border-width`, then `0` |
| `--button-expressive-border-color` | Border colour, of `button-outlined` too, at rest and engaged | the main colour, then `--border-color`, then the text colour. Outlined: the text colour, and engaged the colour of the sweep or popup |
| `--button-expressive-border-color-opacity` | Opacity of the border colour | the opacity of the fill, then `1` |
| `--button-expressive-margin` | Outer margin | `--margin`, then none |
| `--button-expressive-chip-rounded-border-radius` | Radius of a chip with `button-pill` | `9999px` |
| `--button-expressive-chip-icon-rotate`, `--button-expressive-chip-icon-scale`, `--button-expressive-chip-icon-slide-x`, `--button-expressive-chip-icon-slide-y` | Chip icon: rotation, scale, shift | `0deg`, `1`, `0`, `0` |
| `--button-expressive-chip-icon-active-rotate`, `--button-expressive-chip-icon-active-scale`, `--button-expressive-chip-icon-active-slide-x`, `--button-expressive-chip-icon-active-slide-y` | The same when a plain chip is engaged | the resting values |
| `--button-expressive-engaged-fill` | Private: the fill of an engaged button | — |

The shadows come from the shared [elevation](/core/elevation) scale.

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/atoms/button-expressive";
</style>
