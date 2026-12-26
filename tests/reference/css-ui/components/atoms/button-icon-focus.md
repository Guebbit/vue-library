# Button Icon Focus
<Badge type="tip">Atom</Badge> <Badge type="info">buttons</Badge>

A [Button](/components/atoms/button) whose label slides out when engaged, while the icon grows to fill it. Pick it over Button when the icon alone says what happens next: send, download, open.

<Demo name="atoms/button-icon-focus-showcase" min="16em" knobs="duration 0.1s 2s; padding 4px 20px; outlined-border-width 1px 8px" />

## Filled

<Demo name="atoms/button-icon-focus-regular" min="17em" />

## Outlined

<Demo name="atoms/button-icon-focus-outlined" min="17em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button-icon-focus";
```

```html
<button type="button" class="button-icon-focus animate-on-hover">
    <span>Send</span>
    <span><svg class="button-icon" viewBox="0 0 24 24"><path d="M3 20v-7l9-1-9-1V4l19 8z" /></svg></span>
</button>
```

- The button needs exactly two children: the label, then the element that holds the icon or the image. Keep this order with `button-icon-focus-reverse` too.
- Write `button-icon-focus` in place of `button`. Button's own styles are already in it.
- It reacts only with one of the `animate-*` classes. A screen reader still reads the hidden label.
- Where text runs from right to left, the button mirrors by itself.

## Classes

These, plus the classes of [Button](/components/atoms/button#classes) except `button`, `button-tonal`, `button-block`, `button-column` and `loading`. `button-circular` gives a pill here.

| Class | Description |
|:--|:--|
| `button-icon-focus` | The button |
| `button-icon-focus-reverse` | The icon first, for a "back" beside a "next". The markup stays the same |
| `button-icon` | The SVG icon, in the second child. It grows when engaged |
| `button-image` | An image in place of the icon. It keeps its size |

## Variables

Set a `--button-icon-focus-*` variable on the button itself. Set on a parent, most have no effect.

| Variable | What it does | Default |
|:--|:--|:--|
| `--button-icon-focus-padding`<br>`$padding` | Padding. Every size derives from it | `8px` |
| `--button-icon-focus-border-radius`<br>`$border-radius` | Corner radius. The shape classes change it | `2px` |
| `--button-icon-focus-outlined-border-width`<br>`$outlined-border-width` | Width of the border of `button-outlined` and of the line before the icon | `2px` |
| `--button-icon-focus-duration`<br>`$duration` | Time of every change, the slide and the growth too. The setting is the library-wide one | `var(--duration, 0.3s)` |
| `--button-icon-focus-main-color` | Fill, or text of outlined and plain | `--main-color`, then `--surface` |
| `--button-icon-focus-on-main-color` | Text and icon on the fill | `--on-main-color`, then `--on-surface` |
| `--button-icon-focus-active-main-color` | Fill when engaged | `--active-main-color`, then the resting fill with 8 % of its text colour |
| `--button-icon-focus-active-on-main-color` | Text and icon when engaged | `--active-on-main-color`, then the resting colour |
| `--button-icon-focus-main-color-opacity` | Opacity of the fill | `1` |
| `--button-icon-focus-on-main-color-opacity` | Opacity of the text | `1` |
| `--button-icon-focus-active-main-color-opacity` | Opacity of the fill when engaged | the resting opacity |
| `--button-icon-focus-active-on-main-color-opacity` | Opacity of the text when engaged | the resting opacity |
| `--button-icon-focus-border-width` | Border width of a button that is not outlined | `--border-width`, then `0` |
| `--button-icon-focus-border-color` | Border colour, of `button-outlined` too. With no main colour, on a filled button also the line before the icon | the main colour, then `--border-color`, then the text colour. Outlined: the text colour |
| `--button-icon-focus-border-color-opacity` | Opacity of the border colour | the opacity of the main colour, then `1` |
| `--button-icon-focus-scale-y`, `--button-icon-focus-scale-x` | How many times `--button-icon-focus-padding` is above and below the label, and at its two sides. The sizes set both | `1`, `2.5` |
| `--button-icon-focus-edge` | Taken off the padding: the width of the border of an outlined button | `0px` |
| `--button-icon-focus-chip-padding` | What `--button-icon-focus-padding` is with `button-chip` | `4px` |
| `--button-icon-focus-margin` | Outer margin | `--margin`, then none |
| `--button-icon-focus-chip-rounded-border-radius` | Radius of a chip with `button-pill` | `9999px` |
| `--button-icon-focus-chip-icon-rotate`, `--button-icon-focus-chip-icon-scale`, `--button-icon-focus-chip-icon-slide-x`, `--button-icon-focus-chip-icon-slide-y` | Chip icon: rotation, scale, shift | `0deg`, `1`, `0`, `0` |
| `--button-icon-focus-chip-icon-active-rotate`, `--button-icon-focus-chip-icon-active-scale`, `--button-icon-focus-chip-icon-active-slide-x`, `--button-icon-focus-chip-icon-active-slide-y` | The same when a plain chip is engaged | the resting values |
| `--button-icon-focus-engaged-fill` | Private: the fill of an engaged button | — |

<style lang="scss">
@use "../src/components/atoms/button-icon-focus";
</style>
