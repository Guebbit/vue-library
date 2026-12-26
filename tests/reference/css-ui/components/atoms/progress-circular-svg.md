# Progress Circular SVG
<Badge type="tip">Atom</Badge> <Badge type="info">Progress</Badge>

A ring that fills up to a value, with the number, an image or a short caption in the middle. For a ring without SVG in the markup, use [Progress Circular CSS](/components/atoms/progress-circular-css).

<Demo name="atoms/progress-circular-svg-variants" only="default,caption,thick" min="12em" knobs="value 0 100; thickness 0.5% 10%; track-thickness 0% 12%" />

## Picture

A veil over the picture keeps the number readable.

<Demo name="atoms/progress-circular-svg-variants" only="image,image-overlay" knobs="value 0 100; overlay-opacity 0 1" />

## Empty, full, small

<Demo name="atoms/progress-circular-svg-variants" only="empty,full,sized" min="12em" />

## States

<Demo name="atoms/progress-circular-svg-states" min="11em" />

## Your own variant

`fantasy-color` is not in the library. It shows what a class of yours can do.

<Demo name="atoms/progress-circular-svg-custom" />

::: details SCSS of fantasy-color
<<< @/examples/atoms/progress-circular-svg-custom.scss
:::

## Use

```scss
@use "@guebbit/css-ui/atoms/progress-circular-svg";
```

```html
<div class="progress-circular-svg use-brand" style="--progress-circular-svg-value: 60"
    role="progressbar" aria-label="Upload" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
    <div class="progress-bar-header"></div>
    <svg class="progress-bar-body" viewBox="0 0 36 36">
        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
    </svg>
</div>
```

- The two paths are the same: the first is the track, the second the filled part.
- Screen readers do not read the drawn number: repeat it in `aria-valuenow`.
- The ring is as wide as its container, and `300px` in a flex row. Set `--progress-circular-svg-size` for another width.
- The caption is one short word: a longer one is cut by the ring. Leave it out under `7rem`.
- Over a photo set `--progress-circular-svg-overlay-opacity`, so the number can be read.

## Classes

| Class                   | Description                                                                 |
|:------------------------|:----------------------------------------------------------------------------|
| `progress-circular-svg` | The component                                                               |
| `progress-bar-header`   | The middle of the ring: the number, and what you put in it: a `<div>` with a one-word caption, an `<img>` |
| `progress-bar-body`     | The `<svg>` of the ring: its first path is the track, its last the filled part |
| `animate-active`        | Always in the active colours                                                |
| `animate-on-active`     | In the active colours when it also has the class `active`                   |
| `animate-on-hover`      | In the active colours on hover and on keyboard focus                        |
| `disabled`              | Faded to 25%, no active colours. Also `disabled` as an attribute, or `aria-disabled="true"` |

## Variables

Set a `--progress-circular-svg-*` variable on the component itself, inline or from your own class. Set on a parent, most have no effect. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--progress-circular-svg-value`<br>`$value` | How much of the ring is filled, and the number shown: 0 to 100 | `0` |
| `--progress-circular-svg-size`<br>`$size` | Width of the ring | `auto` |
| `--progress-circular-svg-thickness`<br>`$thickness` | Width of the filled line, a percentage of the ring's width | `3%` |
| `--progress-circular-svg-track-thickness`<br>`$track-thickness` | Width of the track, a percentage of the ring's width | `4%` |
| `--progress-circular-svg-duration`<br>`$duration` | Duration of the fill and of the colour changes | `0.5s` |
| `--progress-circular-svg-overlay-opacity`<br>`$overlay-opacity` | Opacity of the veil over the image | `0` |
| `--progress-circular-svg-active-overlay-opacity` | Opacity of the veil when engaged | the resting opacity |
| `--progress-circular-svg-overlay-color` | Colour of the veil | `--surface`, then white |
| `--progress-circular-svg-main-color` | Filled ring. Normally set by the role | `--main-color`, then `--on-surface` |
| `--progress-circular-svg-on-main-color` | Track, when set on the component. The role's on-colour does not reach it | `--on-surface`; at 20% opacity with no role |
| `--progress-circular-svg-active-main-color` | Filled ring when engaged | `--active-main-color`, then the resting colour |
| `--progress-circular-svg-active-on-main-color` | Track when engaged, when set on the component | the resting colour |
| `--progress-circular-svg-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/progress-circular-svg";
@use "../docs/examples/atoms/progress-circular-svg-custom";
</style>
