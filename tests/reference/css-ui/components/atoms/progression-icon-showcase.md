# Progression Icon Showcase
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Progression</Badge>

A ring with a turning notch, around three items that pop in one after the other. For a wait with some character: three icons, logos or letters. For a ring that shows a value, use [Progress Circular CSS](./progress-circular-css).

<Demo name="atoms/progression-icon-showcase-icons" wide knobs="size 2em 12em; duration 1s 12s" />

## Letters and images

<Demo name="atoms/progression-icon-showcase" />

## States

<Demo name="atoms/progression-icon-showcase-states" />

## Beside a text

<Demo name="atoms/progression-icon-showcase-inline" />

## Use

```scss
@use "@guebbit/css-ui/atoms/progression-icon-showcase";
```

```html
<div class="progression-icon-showcase use-brand" role="progressbar" aria-label="Loading">
    <svg viewBox="0 0 24 24">…</svg>
    <img src="logo.svg" alt="">
    <div>A</div>
</div>
```

- Exactly three items. A fourth shows together with the first.
- An item is an `<svg>`, an `<img>`, or one or two characters. A longer text is cut at the ring.
- Give it `role="progressbar"` and an `aria-label`, or `aria-hidden="true"` when a visible text beside it says what is loading.
- On a light page a visible word beside it is the safe choice: a role colour is pale.

## Classes

| Class                       | Description                                                                |
|:----------------------------|:---------------------------------------------------------------------------|
| `progression-icon-showcase` | The loader. Its 3 children are the items                                   |
| `animate-active`            | The ring in the role's active colour                                       |
| `animate-on-hover`          | The same, and the loop runs only on hover and on keyboard focus |
| `animate-on-active`         | The same, and the loop runs only while the loader also has `active`        |
| `animate-once`              | One run, then the ring stands still around the first item                  |
| `disabled`                  | The loop rests on the ring and the first item, faded. Also `[disabled]` and `aria-disabled="true"` |

## Variables

Set a `--progression-icon-showcase-*` variable on the loader itself, inline or from your own class. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--progression-icon-showcase-size`<br>`$size` | Width and height of the loader, its disc. The ring is 0.8 of it, a letter 0.4 | `4em` |
| `--progression-icon-showcase-duration`<br>`$duration` | Time of one loop of the 3 items. The ring turns four times in it | `4s` |
| `$item-number` | Number of items in the markup | `3` |
| `--progression-icon-showcase-main-color` | The ring. Normally set by the role | `--main-color`, then `--on-surface` |
| `--progression-icon-showcase-on-main-color` | The notch of the ring | `--on-main-color`, then the disc colour |
| `--progression-icon-showcase-active-main-color` | The ring when engaged | `--active-main-color`, then the resting colour |
| `--progression-icon-showcase-active-on-main-color` | The notch when engaged | `--active-on-main-color`, then the resting colour |
| `--progression-icon-showcase-main-color-opacity` | Opacity of the ring's colour | `1` |
| `--progression-icon-showcase-on-main-color-opacity` | Opacity of the notch | `1` |
| `--progression-icon-showcase-active-main-color-opacity` | Opacity of the ring's colour when engaged | the resting opacity |
| `--progression-icon-showcase-active-on-main-color-opacity` | Opacity of the notch when engaged | the resting opacity |
| `--progression-icon-showcase-surface` | The disc behind the ring | `--surface`, then white |
| `--progression-icon-showcase-on-surface` | The items: text and SVG | `--on-surface`, then black |
| `--progression-icon-showcase-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/progression-icon-showcase/index.scss";
</style>
