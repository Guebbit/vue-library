# Progress Circular CSS
<Badge type="tip">Atom</Badge> <Badge type="info">Progress</Badge>

A ring that fills up to a value, or turns during a wait of unknown length. One element, no SVG. For a picture or a caption in the middle, take [Progress Circular SVG](./progress-circular-svg).

<Demo name="atoms/progress-circular-css-regular" only="default,thin,simplified" min="12em" knobs="value 0 100; thickness 1% 20%; duration 0s 3s" />

## Versions

<Demo name="atoms/progress-circular-css-regular" only="numberless,sized,engaged,disabled" min="12em" />

## Waiting

<Demo name="atoms/progress-circular-css-regular" only="indeterminate" knobs="size 1.5rem 12rem; thickness 1% 50%; turn-duration 0.3s 4s" />

## Use

```scss
@use "@guebbit/css-ui/atoms/progress-circular-css";
```

```html
<div class="progress-circular-css use-brand" style="--progress-circular-css-value: 50"
    role="progressbar" aria-label="Upload" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
```

- The value is a whole number from 0 to 100. With a decimal the number shows `0%`.
- Screen readers do not read the drawn number: repeat it in `aria-valuenow`. A turning ring has no value, so leave `aria-valuenow` out.
- The ring is as wide as its container. Set `--progress-circular-css-size` for another width.
- In a flex row add `flex: none` to the ring and `align-items: center` to the row, or it is squeezed into an oval.
- On a light page a role colour is pale: keep the number, or put a word beside the ring.

## Classes

| Class                   | Description                                                   |
|:------------------------|:--------------------------------------------------------------|
| `progress-circular-css` | The ring                                                      |
| `numberless-mode`       | No number in the centre                                       |
| `simplified-mode`       | A full disc, filled like a pie chart, with no number          |
| `progress-circular-css-indeterminate` | A quarter of the ring, turning: a wait of unknown length. No number |
| `animate-on-hover`      | Active colour on hover and on keyboard focus. A turning ring turns only then |
| `animate-on-active`     | Active colour while the ring also has `active`. A turning ring turns only then |
| `animate-active`        | Always the active colour                                      |
| `animate-once`          | Always the active colour. A turning ring makes one turn       |
| `disabled`              | Faded to 25%, no active colour, a turning ring stands still. Also `disabled` as an attribute, or `aria-disabled="true"` |

## Variables

Set a `--progress-circular-css-*` variable on the ring itself, inline or from your own class. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--progress-circular-css-value`<br>`$value` | The value shown, a whole number from 0 to 100 | `0` |
| `--progress-circular-css-size`<br>`$size` | Width of the ring | `100%` |
| `--progress-circular-css-thickness`<br>`$thickness` | Width of the band: a percentage of the ring's width, or a length | `11%` |
| `--progress-circular-css-duration`<br>`$duration` | Duration of the fill on load and of a later change | `0.5s` |
| `--progress-circular-css-turn-duration`<br>`$turn-duration` | One turn of `progress-circular-css-indeterminate` | `1.2s` |
| `--progress-circular-css-percentage` | The number the ring is drawn from while it moves. Follows the value: do not set it | the value |
| `--progress-circular-css-main-color` | Colour of the part done. Normally set by the role | `--main-color`, then `--on-surface` |
| `--progress-circular-css-on-main-color` | Colour of the part still to do, when set on the component. The role's on-colour does not reach it | `--on-surface`; at 20% opacity with no role |
| `--progress-circular-css-active-main-color` | Part done when engaged | `--active-main-color`, then the resting colour |
| `--progress-circular-css-active-on-main-color` | Part still to do when engaged, when set on the component | the resting colour |
| `--progress-circular-css-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/progress-circular-css";

// Docs only: the ring itself is as wide as its container.
.demo-live > .progress-circular-css {
    --progress-circular-css-size: 11rem;
}
</style>
