# Animation Scroll Down Mouse
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">scroll</Badge>

A mouse outline with a dot that falls inside it: a hint that the page goes on below.

<Demo name="atoms/animation-scroll-down-mouse-hero" wide knobs="size 24px 120px; duration 0.3s 5s" />

## Versions

Each at rest, engaged, and as a link that reacts to hover.

<Demo name="atoms/animation-scroll-down-mouse" />

## Use

```scss
@use "@guebbit/css-ui/atoms/animation-scroll-down-mouse";
```

```html
<a href="#next-section" class="animation-scroll-down-mouse animate-active use-brand" aria-label="Scroll down">
    <span></span>
</a>
```

- Use an `<a href>` with an `aria-label`, or a `<div>` when it is only decoration.
- The dot moves only with one of the `animate-*` classes.
- On a light page a role colour is too pale for a link. Set `--animation-scroll-down-mouse-outline-color: var(--on-surface)`, or put a visible word beside it.
- `mouse-custom-dot` takes one glyph, written in `data-label` on the `<span>`.
- To disable a link, set `aria-disabled="true"` and leave out the `href`.

## Classes

| Class                         | Description                                                    |
|:------------------------------|:---------------------------------------------------------------|
| `animation-scroll-down-mouse` | The mouse. Its one child, an empty `<span>`, is the outline    |
| `animate-on-hover`            | Engaged on hover and on keyboard focus                         |
| `animate-on-active`           | Engaged while the mouse also has `active`                      |
| `animate-active`              | Always engaged                                                 |
| `animate-once`                | One loop, then the mouse rests                                 |
| `disabled`                    | Faded and still. The `disabled` attribute and `aria-disabled="true"` do the same |
| `mouse-with-chevron`          | A chevron under the mouse, pointing down. The box is taller, to hold it |
| `mouse-custom-dot`            | The dot is the text of `data-label`, set on the `<span>`. Without a `data-label` the dot stays |

## Variables

Set a `--animation-scroll-down-mouse-*` variable on the mouse itself, inline or from your own class. Set on a parent, most have no effect. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--animation-scroll-down-mouse-size`<br>`$size` | Height of the mouse. Everything else follows it | `50px` |
| `--animation-scroll-down-mouse-duration`<br>`$duration` | Time of one loop | `1.5s` |
| `--animation-scroll-down-mouse-main-color` | Outline, dot and chevron. Normally set by the role | `--main-color`, then `--on-surface` |
| `--animation-scroll-down-mouse-active-main-color` | Outline, dot and chevron when engaged | `--active-main-color`, then the resting colour |
| `--animation-scroll-down-mouse-outline-color` | The outline alone, at rest and engaged. Dot and chevron keep the colours above | the two colours above |
| `--animation-scroll-down-mouse-main-color-opacity` | Opacity of that colour | `1` |
| `--animation-scroll-down-mouse-active-main-color-opacity` | Opacity of that colour when engaged | the resting opacity |
| `--animation-scroll-down-mouse-margin` | Outer margin | `--margin`, then none |
| `--animation-scroll-down-mouse-padding` | Padding of the root, around the outline | `--padding`, then none |
| `--animation-scroll-down-mouse-border-radius` | Corner radius of the root: it rounds the focus ring | the outline's corner |
| `--animation-scroll-down-mouse-border-width` | Read by the shared layout rules; the root draws no border | `--border-width`, then `0` |
| `--animation-scroll-down-mouse-border-color` | Read by the shared layout rules; the root draws no border | `--border-color` |
| `--animation-scroll-down-mouse-border-color-opacity` | Read by the shared layout rules; the root draws no border | `1` |

<style lang="scss">
@use "../src/components/atoms/animation-scroll-down-mouse";
</style>
