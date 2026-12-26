# Animation Status Circle
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge>

A dot with a halo that pulses: something is live, new or busy.

<Demo name="atoms/animation-status-circle-list" wide knobs="duration 0.4s 5s; opacity 0 1" />

A pulsing, a still and a hollow dot are told apart without colour.

## States

<Demo name="atoms/animation-status-circle" min="11em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/animation-status-circle";
```

```html
<span class="animation-status-circle animate-active use-brand" aria-hidden="true"></span>Online
```

- The dot is decoration: write the status in text beside it, and hide the dot with `aria-hidden="true"`.
- It pulses only with one of the `animate-*` classes.
- It is `1em` wide: it follows the font size around it.
- Do not tell two states apart by colour alone.

## Classes

| Class                              | Description                                                                |
|:-----------------------------------|:---------------------------------------------------------------------------|
| `animation-status-circle`          | The dot and its halo                                                       |
| `animation-status-circle-outlined` | A hollow dot, with no halo                                                 |
| `animate-on-hover`                 | Pulses on hover, and on keyboard focus if it can take it                   |
| `animate-on-active`                | Pulses while the dot also has `active`                                     |
| `animate-active`                   | Always pulses                                                              |
| `animate-once`                     | Pulses one time, then stays in the engaged colour                          |
| `disabled`                         | Faded and still. The attributes `disabled` and `aria-disabled` do the same |

## Variables

Set a `--animation-status-circle-*` variable on the dot itself, inline or from your own class. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--animation-status-circle-duration`<br>`$duration` | Time of one pulse | `2s` |
| `--animation-status-circle-opacity`<br>`$opacity` | Opacity of the halo at rest | `0.5` |
| `--animation-status-circle-main-color` | Colour of the dot and of the halo. Normally set by the role | `--main-color`, then `--on-surface` |
| `--animation-status-circle-active-main-color` | Colour when engaged | `--active-main-color`, then the resting colour |
| `--animation-status-circle-main-color-opacity` | Opacity of the dot | `--main-color-opacity`, then `1` |
| `--animation-status-circle-active-main-color-opacity` | Opacity of the dot when engaged | `--active-main-color-opacity`, then the resting opacity |

<style lang="scss">
@use "../src/components/atoms/animation-status-circle";
</style>
