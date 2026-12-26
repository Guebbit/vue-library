# Animation Map Pin Pulse
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Pin</Badge>

A map pin on its shadow, with a ring that pulses around the place it marks.

<Demo name="atoms/animation-map-pin-pulse-map" wide knobs="size 16px 60px; duration 0.3s 3s" />

With `animate-on-active` only the chosen pin pulses.

## Entrances and states

`bounce`, `drop` and `once` play when the pin appears. Switch the colour to see them again.

<Demo name="atoms/animation-map-pin-pulse" min="11em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/animation-map-pin-pulse";
```

```html
<div class="animation-map-pin-pulse use-brand">
    <span></span>
    <span></span>
</div>
```

- The two empty children are needed: the first is the pin, the last its shadow and ring.
- The pin is decoration. Name the place in the text beside it.
- With no `animate-*` class the ring pulses without end.
- On a touch screen a pin with `animate-on-hover` stays still.
- The role colours the pin only. The ring and the shadow have their own variables.

## Classes

| Class                     | Description                                      |
|:--------------------------|:-------------------------------------------------|
| `animation-map-pin-pulse` | The pin. It needs two empty children             |
| `animation-drop`          | The pin falls from the top of the window when it appears |
| `animation-bounce`        | The pin falls from the top of the window and bounces once |
| `animate-once`            | One pulse, then the ring stays still             |
| `animate-on-active`       | Still until the pin also has `active`            |
| `animate-on-hover`        | Still until the pointer is over the pin          |
| `disabled`                | Faded and still. Also `disabled` or `aria-disabled="true"` as an attribute |

## Variables

Set a `--animation-map-pin-pulse-*` variable on the pin itself, inline or from your own class. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--animation-map-pin-pulse-size`<br>`$size` | Width of the pin's head. Everything else follows it: the whole box is 1.8 times as wide and 2.1 times as high | `30px` |
| `--animation-map-pin-pulse-duration`<br>`$duration` | Duration of the drop or bounce. One pulse of the ring takes twice as long | `1s` |
| `--animation-map-pin-pulse-main-color` | Pin. Normally set by the role | `--main-color`, then `--on-surface` |
| `--animation-map-pin-pulse-on-main-color` | Dot in the middle of the pin | `--on-main-color`, then `--surface` |
| `--animation-map-pin-pulse-main-color-opacity` | Opacity of the pin | `--main-color-opacity`, then `1` |
| `--animation-map-pin-pulse-on-main-color-opacity` | Opacity of the dot | `--on-main-color-opacity`, then `1` |
| `--animation-map-pin-pulse-pulse-color` | Colour the ring is made from: it is drawn half way to white | `--on-surface` |
| `--animation-map-pin-pulse-shadow-color` | Shadow under the pin, drawn at 0.3 | `--on-surface` |

<style lang="scss">
@use "../src/components/atoms/animation-map-pin-pulse/index.scss";
</style>
