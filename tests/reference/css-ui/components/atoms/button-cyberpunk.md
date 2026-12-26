# Button Cyberpunk
<Badge type="tip">Atom</Badge> <Badge type="info">buttons</Badge>

A button with a cut corner and a strip in a second colour. Point at it: it glitches, and its word becomes another one.

<Demo name="atoms/button-cyberpunk-showcase" min="19em" knobs="duration 0.2s 3s; cut 0px 48px; strip-width 0px 24px" />

## Versions

<Demo name="atoms/button-cyberpunk" min="19em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button-cyberpunk";
```

```html
<button type="button" class="button-cyberpunk animate-on-hover" data-flicker-text="no signal">Enter</button>
```

- It glitches only with one of the `animate-*` classes: once, then the second word stays. With `animate-active` it never stops.
- `data-flicker-text` is the second word, about as long as the label. Without it the label stays.
- The default size is for a hero. Inside a page take `button-cyberpunk-sm`, as tall as a regular Button.
- The second colour is the fill made darker, until you set `--button-cyberpunk-border-color`.

## Classes

| Class | Description |
|:--|:--|
| `button-cyberpunk` | The button |
| `button-cyberpunk-sm` | Small: as tall as a regular Button, as wide as its label |
| `animate-on-hover` | Glitches on hover and on keyboard focus |
| `animate-on-active` | Glitches when the button also has `active` |
| `animate-active` | Always glitches, in a loop |
| `disabled` | Faded, no reaction. The attribute does the same |

## Variables

Set a `--button-cyberpunk-*` variable on the button itself. A colour is three numbers, red green blue: `255 0 60`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--button-cyberpunk-duration`<br>`$duration` | One round of the glitch | `1s` |
| `--button-cyberpunk-iteration-count`<br>`$iteration-count` | Rounds of the glitch. `animate-active` sets `infinite` | `1` |
| `--button-cyberpunk-padding`<br>`$padding` | Padding | `20px 24px` |
| `--button-cyberpunk-min-width`<br>`$min-width` | Least width, where there is room for it | `300px` |
| `--button-cyberpunk-font-size`<br>`$font-size` | Size of the label | `30px` |
| `--button-cyberpunk-strip-width`<br>`$strip-width` | Width of the strip | `6px` |
| `--button-cyberpunk-cut`<br>`$cut` | The cut corner, measured along the diagonal | `13px` |
| `--button-cyberpunk-main-color` | Fill | `--main-color`, then `--on-surface` |
| `--button-cyberpunk-on-main-color` | Text. Set it when you set the fill | `--on-main-color`, then `--surface` |
| `--button-cyberpunk-active-main-color` | Fill when engaged | `--active-main-color`, then the resting colour |
| `--button-cyberpunk-active-on-main-color` | Text when engaged | `--active-on-main-color`, then the resting colour |
| `--button-cyberpunk-border-color` | Second colour: the strip, and the edge and text shadow of the glitch | the fill darkened by half; with no role, half way between `--on-surface` and `--surface` |
| `--button-cyberpunk-active-border-color` | The strip when engaged, and the edge of the second word | the resting second colour, then the engaged fill darkened by half |
| `--button-cyberpunk-main-color-opacity` | Opacity of the fill | `1` |
| `--button-cyberpunk-on-main-color-opacity` | Opacity of the text | `1` |
| `--button-cyberpunk-active-main-color-opacity` | Opacity of the fill when engaged | the resting opacity |
| `--button-cyberpunk-active-on-main-color-opacity` | Opacity of the text when engaged | the resting opacity |
| `--button-cyberpunk-border-color-opacity` | Opacity of the second colour, when you set one | `1` |
| `--button-cyberpunk-active-border-color-opacity` | Opacity of the engaged strip, when you set its colour | the resting opacity |
| `--button-cyberpunk-second-color` | Read only: the second colour you set, as a CSS colour. Empty when you set none | — |
| `--button-cyberpunk-active-second-color` | Read only: the same for the engaged strip | — |
| `--button-cyberpunk-shade` | Read only: the role's fill darkened by half. Empty with no role | — |
| `--button-cyberpunk-active-shade` | Read only: the same for the engaged fill | — |
| `--button-cyberpunk-slice-0` | The slice at rest: nothing | `inset(50% 50% 50% 50%)` |
| `--button-cyberpunk-slice-1` | A slice the glitch shows | `inset(80% -6px 0 0)` |
| `--button-cyberpunk-slice-2` | A slice the glitch shows | `inset(50% -6px 30% 0)` |
| `--button-cyberpunk-slice-3` | A slice the glitch shows | `inset(10% -6px 85% 0)` |
| `--button-cyberpunk-slice-4` | A slice the glitch shows | `inset(40% -6px 43% 0)` |
| `--button-cyberpunk-slice-5` | A slice the glitch shows | `inset(80% -6px 5% 0)` |
| `--button-cyberpunk-margin` | Outer margin | `--margin`, then none |
| `--button-cyberpunk-border-radius` | Corner radius | `--border-radius`, then none |
| `--button-cyberpunk-border-width` | Border width | `--border-width`, then `0` |

<style lang="scss">
@use "../src/components/atoms/button-cyberpunk";
</style>
