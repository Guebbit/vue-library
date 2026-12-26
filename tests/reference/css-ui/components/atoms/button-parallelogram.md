# Button Parallelogram
<Badge type="tip">Atom</Badge> <Badge type="info">buttons</Badge>

A label on a skewed shape that tilts the other way when engaged.

<Demo name="atoms/button-parallelogram-showcase" min="18em" knobs="tilt -40deg 40deg; active-tilt -40deg 40deg; padding 0px 24px" />

## States

<Demo name="atoms/button-parallelogram" min="11em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button-parallelogram";
```

```html
<button type="button" class="button-parallelogram animate-on-hover focus-on-hover">Go</button>
```

- It tilts only with one of the `animate-*` classes.
- The `focus-*` classes set the two ends apart in colour, under the pointer as well as on keyboard focus. With a role they need its active colour to show.
- There are no size classes: set `font-size` on the button.
- The shape is a half tint, and the label keeps the text colour of the place it sits in.

## Classes

| Class | Description |
|:--|:--|
| `button-parallelogram` | The button |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the button also has `active` |
| `animate-active` | Always engaged |
| `focus-on-hover` | Coloured ends under the pointer and on keyboard focus |
| `focus-on-active` | Coloured ends while the button also has `active` |
| `focus-active` | Coloured ends, always |
| `disabled` | Faded, no reaction. The attribute does the same |

## Variables

Set a `--button-parallelogram-*` variable on the button itself. Set on a parent, most have no effect.

| Variable | What it does | Default |
|:--|:--|:--|
| `--button-parallelogram-tilt`<br>`$tilt` | Skew of the shape | `10deg` |
| `--button-parallelogram-active-tilt`<br>`$active-tilt` | Skew of the shape when engaged | `-10deg` |
| `--button-parallelogram-padding`<br>`$padding` | Padding above and below. The sides take 4 times this value | `8px` |
| `--button-parallelogram-duration`<br>`$duration` | Time of every change. The setting is the library-wide one | `var(--duration, 0.3s)` |
| `--button-parallelogram-main-color` | Colour of the shape | `--main-color`, then `--on-surface` |
| `--button-parallelogram-active-main-color` | Colour of the shape when engaged, and of the `focus-*` ends | `--active-main-color`, then the resting colour |
| `--button-parallelogram-main-color-opacity` | Opacity of that colour, before the half tint | `1` |
| `--button-parallelogram-active-main-color-opacity` | Opacity of that colour when engaged | the resting opacity |
| `--button-parallelogram-margin` | Outer margin | `--margin`, then none |
| `--button-parallelogram-role-fill` | Private: the role's colour, written by the component | — |

<style lang="scss">
@use "../src/components/atoms/button-parallelogram/index.scss";
</style>
