# Animation Raindrop Concentric
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge>

Rings that spread from one point and fade, like a drop on water. For a background, or behind a mark.

## Drift

Each ring has its own pace, and goes from the role's colour to its active one.

<Demo name="atoms/animation-raindrop-concentric-drift" wide knobs="size 30px 200px; border-size 0.01em 0.3em; duration 3s 30s" />

## Behind something

<Demo name="atoms/animation-raindrop-concentric-behind" min="18em" />

## Even rings

`once` runs when the rings appear. Switch the colour to see it again.

<Demo name="atoms/animation-raindrop-concentric-runs" min="11em" knobs="size 10px 150px; border-size 0.01em 0.2em; duration 1s 15s" />

## Still

<Demo name="atoms/animation-raindrop-concentric-small" only="still,disabled" />

## Own colour

<Demo name="atoms/animation-raindrop-concentric-custom-css" wide />

## Use

```scss
@use "@guebbit/css-ui/atoms/animation-raindrop-concentric";
```

```html
<div style="position: relative; overflow: hidden">
    <div class="animation-raindrop-concentric animation-raindrop-concentric-drift animate-active" style="top: 50%; left: 50%" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
</div>
```

- The parent needs `position: relative`. Place the point in it with `top` and `left`.
- The parent needs `overflow: hidden` too: the rings grow to five times the size, and push a narrow page sideways.
- One child for each ring, four in all.
- The rings run only with one of the `animate-*` classes, and stand still for a reader who asked for reduced motion.
- They are decoration: hide them with `aria-hidden="true"`.

## Classes

| Class                           | Description                                                              |
|:--------------------------------|:-------------------------------------------------------------------------|
| `animation-raindrop-concentric` | The point the rings spread from. One child for each ring. Alone, the rings stand still |
| `animate-active`                | Always running                                                |
| `animate-on-active`             | The rings run while the component also has `active`                      |
| `animate-on-hover`              | The rings run while the pointer is over them                             |
| `animate-once`                  | One run: the rings leave the centre one after the other, then are gone   |
| `animation-raindrop-concentric-drift` | Heavier rings, each at its own pace, that end in the role's active colour |
| `animate-irregular`             | Each ring has its own speed, for a less even ripple                      |
| `disabled`                      | The rings stand still and fade to 25 %. The `disabled` attribute and `aria-disabled="true"` do the same |

## Variables

Set a `--animation-raindrop-concentric-*` variable on the component itself, inline or from your own class. Set on a parent, most have no effect. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--animation-raindrop-concentric-size`<br>`$size` | Diameter a ring is drawn at. It grows from nothing to five times this | `150px` |
| `--animation-raindrop-concentric-border-size`<br>`$border-size` | Thickness of the line. It grows with the ring, to five times this. In `em` it follows the size | `0.027em` (4px at 150px) |
| `--animation-raindrop-concentric-duration`<br>`$duration` | Time one ring takes from the centre to its full size | `8s` |
| `$number` | Rings that get their own start time: one child element each | `4` |
| `--animation-raindrop-concentric-border-size`<br>`$drift-border-size` | The line of `drift` | `0.067em` (10px at 150px) |
| `--animation-raindrop-concentric-duration`<br>`$drift-duration` | Time of the slowest ring of `drift` | `15s` |
| `$irregular-multipliers` | With `animate-irregular`, the share of the duration each ring takes | `(0.2, 0.7, 0.4, 1.5)` |
| `--animation-raindrop-concentric-main-color` | Ring colour, standing still. Normally set by the role | `--main-color`, then `--on-surface` |
| `--animation-raindrop-concentric-active-main-color` | Ring colour while the rings run | `--active-main-color`, then the ring colour |
| `--animation-raindrop-concentric-main-color-opacity` | Opacity of the ring colour | `--main-color-opacity`, then `1` |
| `--animation-raindrop-concentric-active-main-color-opacity` | Opacity of the ring colour while the rings run | `--active-main-color-opacity`, then the ring's opacity |
| `--animation-raindrop-concentric-margin` | Margin, which moves the point | `--margin`, then `0` |

<style lang="scss">
@use "../src/components/atoms/animation-raindrop-concentric";
</style>
