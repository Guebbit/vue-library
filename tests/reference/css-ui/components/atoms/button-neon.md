# Button Neon
<Badge type="tip">Atom</Badge> <Badge type="info">buttons</Badge>

A [Button](/components/atoms/button) without a fill, and four lines of light that run round its edge. The lines never stop, so keep it for the one action of a page that must be seen.

<Demo name="atoms/button-neon-showcase" min="11em" knobs="animation-duration 0.4s 6s; active-animation-duration 0.2s 3s; padding 4px 20px" />

## Default

<Demo name="atoms/button-neon-regular" min="14em" />

## Glow

Engaged, the button lights the page round it.

<Demo name="atoms/button-neon-glow" min="11em" />

## Calm

The lines run only while the button is engaged: for a button beside a text, or for several together.

<Demo name="atoms/button-neon-calm" min="11em" />

## Rounded shapes

No line runs round a curved corner: the frame is the whole drawing.

<Demo name="atoms/button-neon-shapes" min="11em" />

## Sizes and icon

<Demo name="atoms/button-neon-variants" min="11em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button-neon";
```

```html
<button type="button" class="button-neon animate-on-hover">
    <span></span><span></span><span></span><span></span>
    Open late
</button>
```

- The four empty `<span>` are the lines: the first four children, before the text.
- Write `button-neon` in place of `button`. Button's own styles are already in it.
- With a role it is for a dark page only: the label has the role's colour. On a light page use it without a role, or take an outlined Button.
- It runs faster only with one of the `animate-*` classes. Disabled, or with reduced motion, the lines rest.

## Classes

These, plus the classes of [Button](/components/atoms/button#classes) except `button`, `button-tonal`, `button-block` and `loading`.

| Class | Description |
|:--|:--|
| `button-neon` | The button |
| `button-neon-glow` | Engaged, the button glows in its colour |
| `button-neon-calm` | The lines rest as a frame and run only while engaged |

## Variables

Set a `--button-neon-*` variable on the button itself. Set on a parent, most have no effect.

| Variable | What it does | Default |
|:--|:--|:--|
| `--button-neon-animation-duration`<br>`$animation-duration` | Time of one round of the lines | `1.2s` |
| `--button-neon-active-animation-duration`<br>`$active-animation-duration` | The same time when the button is engaged | `0.6s`, half of `$animation-duration` |
| `--button-neon-padding`<br>`$padding` | Padding. The gap and every size derive from it | `8px` |
| `--button-neon-border-radius`<br>`$border-radius` | Corner radius. The shape classes change it | `2px` |
| `--button-neon-outlined-border-width`<br>`$outlined-border-width` | Border width of `button-outlined` | `2px` |
| `--button-neon-duration`<br>`$duration` | Time of the change of colour. The setting is the library-wide one | `var(--duration, 0.3s)` |
| `--button-neon-main-color` | Text and lines | `--main-color`, then `--on-surface` |
| `--button-neon-active-main-color` | Text, lines and tint when engaged | `--active-main-color`, then the resting colour |
| `--button-neon-main-color-opacity` | Opacity of the text and of the lines | `1` |
| `--button-neon-active-main-color-opacity` | Opacity of the text and of the lines when engaged | the resting opacity |
| `--button-neon-border-width` | Border width of a button that is not outlined | `--border-width`, then `0` |
| `--button-neon-border-color` | Border colour, of `button-outlined` too | the main colour, then `--border-color`, then the text colour. Outlined: the text colour |
| `--button-neon-border-color-opacity` | Opacity of the border colour | the opacity of the main colour, then `1` |
| `--button-neon-margin` | Outer margin | `--margin`, then none |
| `--button-neon-scale-y`, `--button-neon-scale-x` | How many times `--button-neon-padding` is above and below the label, and at its sides. The sizes set both | `1`, `2.5` |
| `--button-neon-edge` | Taken off the padding: the width of the border of an outlined button | `0px` |
| `--button-neon-chip-padding` | What `--button-neon-padding` is in a chip: its sizes derive from it | `4px` |
| `--button-neon-chip-rounded-border-radius` | Radius of a chip with `button-pill` | `9999px` |
| `--button-neon-chip-icon-rotate`, `--button-neon-chip-icon-scale`, `--button-neon-chip-icon-slide-x`, `--button-neon-chip-icon-slide-y` | Chip icon: rotation, scale, shift | `0deg`, `1`, `0`, `0` |
| `--button-neon-chip-icon-active-rotate`, `--button-neon-chip-icon-active-scale`, `--button-neon-chip-icon-active-slide-x`, `--button-neon-chip-icon-active-slide-y` | The same when a plain chip is engaged | the resting values |
| `--button-neon-engaged-fill` | Private: the fill of an engaged button | — |

<style lang="scss">
@use "../src/components/atoms/button-neon";

// The examples with a role sit on a dark panel, whatever the theme of the site.
.demo-live:has(> .use-brand) {
    --surface: 17 17 17;
    --on-surface: 255 255 255;

    min-height: 128px;
    padding: 24px 12px;
    border-radius: 8px;
    background-color: rgb(var(--surface));
    color: rgb(var(--on-surface));
}
</style>
