# Animation Scroll Down Arrow
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">scroll</Badge>

A short label, and under it three chevrons that fall and fade: a hint that the page goes on below.

<Demo name="atoms/animation-scroll-down-arrow-hero" wide knobs="size 1em 5em; animation-duration 0.5s 6s" />

## Motion

<Demo name="atoms/animation-scroll-down-arrow" min="11em" />

## Size and label

<Demo name="atoms/animation-scroll-down-arrow-label" min="11em" />

## Disabled

<Demo name="atoms/animation-scroll-down-arrow-disabled" />

## Use

```scss
@use "@guebbit/css-ui/atoms/animation-scroll-down-arrow";
```

```html
<a href="#next-section" class="animation-scroll-down-arrow use-brand">
    <div></div>
    <div></div>
    <div></div>
    <span class="scroll-down-text">Scroll down</span>
</a>
```

- Use an `<a href>`, or a `<div>` when it is only decoration. A `<button>` cannot hold the three `<div>`.
- With no `animate-*` class the loop always runs.
- Keep the label: on a light page a role colour is faint, and the label is always in the page's text colour.
- Without a label, give the link its name with `aria-label`.
- A label longer than `16em` wraps.

## Classes

| Class                         | Description                                                   |
|:------------------------------|:--------------------------------------------------------------|
| `animation-scroll-down-arrow` | The component. Holds three empty `<div>` and the label        |
| `scroll-down-text`            | The label above the chevrons                                  |
| `animate-on-hover`            | At rest until hover or keyboard focus, then engaged           |
| `animate-on-active`           | At rest until the component also has `active`, then engaged   |
| `animate-active`              | Always engaged                                                |
| `animate-once`                | One engaged run, then at rest                                 |
| `disabled`                    | Dimmed, at rest, no reaction                                  |

## Variables

Set a `--animation-scroll-down-arrow-*` variable on the component itself, inline or from your own class. Set on a parent, most have no effect. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--animation-scroll-down-arrow-size`<br>`$size` | Width of a chevron. Its thickness and its fall follow it | `2em` |
| `--animation-scroll-down-arrow-animation-duration`<br>`$animation-duration` | Time of one loop when not engaged | `3s` |
| `--animation-scroll-down-arrow-active-animation-duration`<br>`$active-animation-duration` | Time of one loop when engaged | `$animation-duration * 0.5` |
| `--animation-scroll-down-arrow-duration`<br>`$duration` | Time of the colour change. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--animation-scroll-down-arrow-main-color` | Colour of the chevrons. Normally set by the role | `--main-color`, then `--on-surface`, then the text colour |
| `--animation-scroll-down-arrow-active-main-color` | Colour of the chevrons when engaged | `--active-main-color`, then the resting colour |
| `--animation-scroll-down-arrow-main-color-opacity` | Opacity of that colour | `1` |
| `--animation-scroll-down-arrow-active-main-color-opacity` | Opacity of that colour when engaged | the resting opacity |
| `--animation-scroll-down-arrow-margin` | Outer margin | `--margin`, then none |
| `--animation-scroll-down-arrow-padding` | Padding around label and chevrons | `--padding`, then none |
| `--animation-scroll-down-arrow-border-radius` | Corner radius of the box: it rounds the focus ring | `--border-radius`, then none |
| `--animation-scroll-down-arrow-border-width` | Border width. Shows only with a border style of your own | `--border-width`, then `0` |
| `--animation-scroll-down-arrow-border-color` | Colour of that border | the main colour, then `--border-color`, then the text colour |
| `--animation-scroll-down-arrow-border-color-opacity` | Opacity of that border colour | the opacity of the main colour, then `1` |

<style lang="scss">
@use "../src/components/atoms/animation-scroll-down-arrow/index.scss";
</style>
