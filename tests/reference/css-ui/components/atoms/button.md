# Button
<Badge type="tip">Atom</Badge> <Badge type="info">buttons</Badge>

The base button, for the everyday actions of a page.

<Demo name="atoms/button-showcase" min="13em" knobs="padding 4px 20px; border-radius 0px 32px; duration 0.1s 2s" />

## Appearance

<Demo name="atoms/button-regular" min="11em" />

## Tonal

The quiet one, readable on any page. Selected, it has a line too.

<Demo name="atoms/button-tonal" min="11em" />

## Sizes

<Demo name="atoms/button-sizes" min="14em" />

<Demo name="atoms/button-sizes-icons" min="6em" />

## Icon only

<Demo name="atoms/button-icons" min="7em" />

## Chips

Small buttons in the page's own case and weight, for a tag or a filter.

<Demo name="atoms/button-chip" min="11em" />

With `button-column` the icon stands above the label.

<Demo name="atoms/button-chip-column" min="11em" />

## Loading

<Demo name="atoms/button-loading" min="11em" />

## Full width

<Demo name="atoms/button-block" />

## Group

<Demo name="atoms/button-group" />

## Theme colours

The colours can also come from the colour classes of your theme, here `brand-facebook-*`.

<Demo name="atoms/button-socials" min="11em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button";
```

```html
<button type="button" class="button animate-on-hover">Save</button>
```

- A button reacts only with one of the `animate-*` classes.
- `button-outlined` and `button-plain` write in the role colour: they are for dark pages. On a light page, or on a fill of the same role, take `button-tonal` or `button-transparent`.
- An icon alone needs an `aria-label`.
- While it works, write `aria-busy="true"` and `disabled`, and leave the label in the markup: it is the button's name.
- A group needs `role="group"` and an `aria-label`. Your script moves `aria-pressed="true"`.

## Classes

| Class | Description |
|:--|:--|
| `button` | The button |
| `button-icon` | An SVG icon inside the button |
| `button-image` | An image inside the button |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the button also has `active` |
| `animate-active` | Always engaged |
| `disabled` | Faded, no reaction. The attribute and `aria-disabled="true"` do the same. On an `<a>` it is only a look |
| `loading` | A ring in place of the content. `aria-busy="true"` does the same. Not on Button Expressive with a rollup or a popup |
| `active` | With `animate-on-active`: engaged. On a tonal button or in a group: selected, as with `aria-pressed="true"` |
| `button-xs` | Extra small size. The area to tap is never under 24px |
| `button-sm` | Small size |
| `button-lg` | Large size |
| `button-xl` | Extra large size |
| `button-rounded` | Rounded corners, in step with the size. On a button you size yourself set `--button-border-radius` |
| `button-circular` | A circle with `button-icon-only`, an ellipse with a label |
| `button-pill` | Pill shape |
| `button-outlined` | No fill; border and text in the role colour |
| `button-plain` | No fill; text in the role colour |
| `button-transparent` | No fill; text in the colour of the place it sits in |
| `button-tonal` | A pale fill of the role colour, text in the page's colour, no shadow |
| `button-flat` | No shadow |
| `button-elevated` | Stronger shadow |
| `button-icon-only` | A single icon, image or character |
| `button-chip` | A small button, with its own `button-xs` to `button-xl` |
| `button-column` | Icon above the text |
| `button-block` | The whole width of the container |
| `button-group` | A wrapper for two to four buttons of one size and look. The role goes on each button, the corner on the group: `--button-border-radius` |

## Variables

Set a `--button-*` variable on the button itself. Set on a parent, most have no effect.

| Variable | What it does | Default |
|:--|:--|:--|
| `--button-padding`<br>`$padding` | Padding. The gap and every size derive from it | `8px` |
| `--button-border-radius`<br>`$border-radius` | Corner radius. The shape classes change it | `2px` |
| `--button-outlined-border-width`<br>`$outlined-border-width` | Border width of `button-outlined`. A chip sets `1px` | `2px` |
| `--button-tonal-opacity`<br>`$tonal-opacity` | Share of the role colour in the fill of `button-tonal` | `12%` |
| `--button-active-tonal-opacity`<br>`$active-tonal-opacity` | The same when engaged or selected | `24%` |
| `--button-chip-padding`<br>`$chip-padding` | What `--button-padding` is in a chip: its sizes derive from it | `4px` |
| `--button-duration`<br>`$duration` | Time of every change. The setting is the library-wide one | `var(--duration, 0.3s)` |
| `--button-chip-rounded-border-radius`<br>`$chip-rounded-border-radius` | Radius of a chip with `button-pill` | `9999px` |
| `--button-chip-icon-rotate`<br>`$chip-icon-rotate` | Chip icon rotation | `0deg` |
| `--button-chip-icon-scale`<br>`$chip-icon-scale` | Chip icon scale | `1` |
| `--button-chip-icon-slide-x`<br>`$chip-icon-slide-x` | Chip icon shift on x | `0` |
| `--button-chip-icon-slide-y`<br>`$chip-icon-slide-y` | Chip icon shift on y | `0` |
| `--button-chip-icon-active-rotate`<br>`$chip-icon-active-rotate` | Chip icon rotation when the chip is engaged | `$chip-icon-rotate` |
| `--button-chip-icon-active-scale`<br>`$chip-icon-active-scale` | Chip icon scale when the chip is engaged | `$chip-icon-scale` |
| `--button-chip-icon-active-slide-x`<br>`$chip-icon-active-slide-x` | Chip icon shift on x when the chip is engaged | `$chip-icon-slide-x` |
| `--button-chip-icon-active-slide-y`<br>`$chip-icon-active-slide-y` | Chip icon shift on y when the chip is engaged | `$chip-icon-slide-y` |
| `--button-main-color` | Fill, or text of outlined and plain | `--main-color`, then `--surface` |
| `--button-on-main-color` | Text and icon on the fill | `--on-main-color`, then `--on-surface` |
| `--button-active-main-color` | Fill when engaged | `--active-main-color`, then the resting fill with 8 % of its text colour |
| `--button-active-on-main-color` | Text and icon when engaged | `--active-on-main-color`, then the resting colour |
| `--button-main-color-opacity` | Opacity of the fill | `1` |
| `--button-on-main-color-opacity` | Opacity of the text | `1` |
| `--button-active-main-color-opacity` | Opacity of the fill when engaged | the resting opacity |
| `--button-active-on-main-color-opacity` | Opacity of the text when engaged | the resting opacity |
| `--button-border-width` | Border width of a button that is not outlined. Set `--button-edge` to the same width and the button stays as tall | `--border-width`, then `0` |
| `--button-border-color` | Border colour, of `button-outlined` too | the main colour, then `--border-color`, then the text colour. Outlined: the text colour |
| `--button-border-color-opacity` | Opacity of the border colour | the opacity of the fill, then `1` |
| `--button-margin` | Outer margin | `--margin`, then none |
| `--button-scale-y`, `--button-scale-x` | How many times `--button-padding` is above and below the label, and at its sides. The sizes set both | `1`, `2.5` |
| `--button-edge` | Taken off the padding: the width of the border. `button-outlined` sets it. A length with its unit | `0px` |
| `--focus-ring-color`, `--focus-ring-width` | The keyboard focus ring, for every component | the text colour of the page, `2px` |
| `--disabled-opacity` | How much of a disabled control is left, for every component | `0.25` |
| `--button-engaged-fill` | Private: the fill of an engaged button | — |

The shadow comes from the shared [elevation](/core/elevation) scale.

<style lang="scss">
@use "../src/components/atoms/button/index.scss";
</style>
