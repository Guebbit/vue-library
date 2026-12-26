# Progression Solar System
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Loading</Badge>

A sun with four planets in orbit, for a wait.

<Demo name="atoms/progression-solar-system-orbits" min="18em" knobs="size 60px 300px; duration 0.3s 8s" />

## Without orbits

<Demo name="atoms/progression-solar-system-custom" min="18em" />

## States

`once` plays when the drawing appears. Switch the colour to see it again.

<Demo name="atoms/progression-solar-system-states" min="8em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/progression-solar-system";
```

```html
<div class="progression-solar-system progression-solar-system-orbits use-brand" role="progressbar" aria-label="Loading">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
</div>
```

- Each child is a planet: four of them. A fifth is not drawn.
- The planets turn at once, with no class.
- A drawing that tells of a wait takes `role="progressbar"` and an `aria-label`. One that only decorates takes `aria-hidden="true"`.
- On a light page a role colour is pale: put a visible word beside it, such as "Loading".
- It does not shrink with its column. In a narrow place set a smaller size.

## Classes

| Class                             | Description                                                              |
|:----------------------------------|:-------------------------------------------------------------------------|
| `progression-solar-system`        | The box of the drawing, with the sun. Each child element is a planet in orbit |
| `progression-solar-system-orbits` | Each orbit drawn as a thin circle                                        |
| `animate-on-hover`                | Turning only on hover and on keyboard focus                              |
| `animate-on-active`               | Turning only while the component also has `active`                       |
| `animate-active`                  | Always turning, as with no class                                         |
| `animate-once`                    | One turn of each planet, then still                                      |
| `disabled`                        | Still and faded, whatever the other classes say. Also `[disabled]` and `aria-disabled="true"` |

## Variables

Set a `--progression-solar-system-*` variable on the component itself, inline or from your own class. Set on a parent, most have no effect. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--progression-solar-system-size`<br>`$size` | Width of the whole drawing. The sun is a tenth of it, a planet half of the sun | `243px` |
| `--progression-solar-system-duration`<br>`$duration` | Time of one turn of the first planet. The second takes twice as long, and so on | `1s` |
| `$multiplier` | Distance and period of every orbit, times this | `1` |
| `$number` | How many children get an orbit | `4` |
| `--progression-solar-system-main-color` | Colour of the sun and of the planets. Normally set by the role | `--main-color`, then `--on-surface` |
| `--progression-solar-system-main-color-opacity` | Opacity of the sun and of the planets | `--main-color-opacity`, then `1` |
| `--progression-solar-system-satellite-color` | Colour of the planets alone | The sun's colour |
| `--progression-solar-system-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/progression-solar-system/index.scss";
</style>
