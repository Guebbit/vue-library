# Highlight Border
<Badge type="tip">Atom</Badge> <Badge type="info">Highlight</Badge>

An effect for any element: lines are drawn along its edges when it is engaged. For links, pictures, cards and titles.

<Demo name="atoms/highlight-border-frames" min="12em" knobs="size 1px 20px; duration 0.1s 2s" />

## Effects

<Demo name="atoms/highlight-border-effects" min="12em" knobs="size 1px 20px; duration 0.1s 2s" />

## On a filled element

On an element filled in the role colour add `highlight-invert`: the lines take the on-colour.

<Demo name="atoms/highlight-border-invert" min="12em" />

## Custom

Thick lines, with a colour animation from the page's own CSS.

<Demo name="atoms/highlight-border-custom" min="13em" />

::: details CSS

```scss
// Only for who has not asked for less motion: the colours loop without end.
@media (prefers-reduced-motion: no-preference) {
    .highlight-border.custom-animation {
        &.animate-on-hover:hover,
        &.animate-on-hover:focus-visible,
        &.animate-active {
            .highlight-border-top,
            .highlight-border-bottom,
            .highlight-border-left,
            .highlight-border-right {
                animation: highlight-border-custom-animation 2s infinite linear;
            }
        }
    }
}

@keyframes highlight-border-custom-animation {
    0% { background: red; }
    25% { background: blue; }
    50% { background: green; }
    75% { background: purple; }
    100% { background: red; }
}
```

:::

## States

<Demo name="atoms/highlight-border-states" min="12em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/highlight-border";
```

```html
<a href="/shop" class="highlight-border animate-on-hover">
    <span class="highlight-border-top"></span>
    <span class="highlight-border-bottom highlight-border-reverse"></span>
    Shop
</a>
```

- Add one empty `<span>` for each line.
- The lines show only with one of the `animate-*` classes.
- For the keyboard, put `animate-on-hover` on a link or a button, or put one inside the box.
- The lines are straight. On an element with round corners add `overflow: clip`.
- Another element keeps its own size, type and corner.

## Classes

| Class | Description |
|:--|:--|
| `highlight-border` | The box |
| `highlight-border-top` | A line on the top edge |
| `highlight-border-bottom` | A line on the bottom edge |
| `highlight-border-left` | A line on the left edge |
| `highlight-border-right` | A line on the right edge |
| `highlight-border-reverse` | On a line: it grows from the opposite end |
| `highlight-border-reveal` | On a line: it grows in thickness at full length |
| `highlight-invert` | On an element filled in the role colour: the lines take the on-colour |
| `animate-on-hover` | Engaged on hover, and on keyboard focus on the box or inside it |
| `animate-on-active` | Engaged while the box also has `active` |
| `animate-active` | Always engaged |
| `disabled` | No reaction, and faded. The `disabled` attribute and `aria-disabled="true"` do the same |

## Variables

Set a `--highlight-border-*` variable on the box itself. A class of the element's own wins over the padding, margin, radius and border.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--highlight-border-size`<br>`$size` | Thickness of the lines | `2px` |
| `--highlight-border-duration`<br>`$duration` | Time a line takes to leave; it arrives in one and a half times that | two thirds of the theme's `--duration`: `0.2s` |
| `--highlight-border-padding`<br>`$padding` | Padding of a box that brings none | `1em 2em` |
| `--highlight-border-main-color` | Colour of the lines | `--main-color`, then `--on-surface` |
| `--highlight-border-main-color-opacity` | Opacity of that colour | `--main-color-opacity`, then `1` |
| `--highlight-border-active-main-color` | Colour of the lines while engaged, which is when they are seen. For your own colour set both | `--active-main-color`, then the colour above |
| `--highlight-border-active-main-color-opacity` | Opacity of that colour | `--active-main-color-opacity`, then the opacity above |
| `--highlight-border-background` | Any CSS background for the lines, such as a gradient, in place of the colour | none |
| `--highlight-border-margin` | Outer margin | `--margin`, then none |
| `--highlight-border-border-radius` | Corner radius of the box. The lines stay straight | `--border-radius`, then none |
| `--highlight-border-border-width` | Width of a border on the box | `--border-width`, then `0` |
| `--highlight-border-border-color` | Colour of that border | the main colour, then `--border-color` |
| `--highlight-border-border-color-opacity` | Opacity of that border colour | the opacity of the main colour, then `--border-color-opacity`, then `1` |

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/atoms/highlight-border";

// Docs only: the box is seen at rest too.
.demo-live > .highlight-border:not(.button, .highlight-popup) {
    background-color: rgb(128 128 128 / 0.14);
}

// Docs only: the default as a plain number, where the slider starts.
.demo-live .highlight-border {
    --highlight-border-duration: 0.2s;
}

// Only for who has not asked for less motion: the colours loop without end.
@media (prefers-reduced-motion: no-preference) {
    .highlight-border.custom-animation {
        &.animate-on-hover:hover,
        &.animate-on-hover:focus-visible,
        &.animate-active {
            .highlight-border-top,
            .highlight-border-bottom,
            .highlight-border-left,
            .highlight-border-right {
                animation: highlight-border-custom-animation 2s infinite linear;
            }
        }
    }
}

@keyframes highlight-border-custom-animation {
    0% { background: red; }
    25% { background: blue; }
    50% { background: green; }
    75% { background: purple; }
    100% { background: red; }
}
</style>
