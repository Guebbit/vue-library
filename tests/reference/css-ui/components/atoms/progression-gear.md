# Progression Gear
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Loading</Badge>

Two gears that turn against each other, for a wait or for work in progress.

<Demo name="atoms/progression-gear-regular" only="active" wide knobs="size 24px 300px; duration 0.5s 12s" />

## States

<Demo name="atoms/progression-gear-regular" only="default,on-active,disabled" min="11em" />

## Size, speed, colour

<Demo name="atoms/progression-gear-custom" min="8em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/progression-gear";
```

```html
<div class="progression-gear animate-active use-brand" role="progressbar" aria-label="Loading"></div>
```

- The gears turn only with one of the `animate-*` classes.
- Gears that tell of a wait take `role="progressbar"` and an `aria-label`. Gears that only decorate take `aria-hidden="true"`.
- On a light page a role colour is pale: put a word beside gears that must be noticed.
- A size in `em` follows the text beside it.

## Classes

| Class               | Description                                                       |
|:--------------------|:------------------------------------------------------------------|
| `progression-gear`  | The two gears, at rest                                            |
| `animate-on-hover`  | Turning on hover and on keyboard focus                            |
| `animate-on-active` | Turning while the component also has `active`                     |
| `animate-active`    | Always turning                                                    |
| `animate-once`      | One full turn, then at rest                                       |
| `disabled`          | At rest and faded, whatever the other classes say                 |

## Variables

Set a `--progression-gear-*` variable on the component itself, inline or from your own class. Set on a parent, most have no effect. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--progression-gear-size`<br>`$size` | Width of the whole drawing, and of the component. The height is 0.84 times this | `105px` |
| `--progression-gear-duration`<br>`$duration` | Time of one full turn | `4s` |
| `--progression-gear-main-color` | Colour of both gears. Normally set by the role | `--main-color`, then `--on-surface` |
| `--progression-gear-main-color-opacity` | Opacity of the gears | `--main-color-opacity`, then `1` |
| `--progression-gear-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/progression-gear/index.scss";
</style>
