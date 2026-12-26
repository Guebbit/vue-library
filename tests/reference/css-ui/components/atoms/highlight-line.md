# Highlight Line
<Badge type="tip">Atom</Badge> <Badge type="info">Highlight</Badge>

A line that is drawn beside a text: under it, over it, through it, at its side or behind it.

<Demo name="atoms/highlight-line-uses" min="17em" knobs="duration 0.1s 2s" />

## Positions

In each pair the first shows the line on hover, the second always.

<Demo name="atoms/highlight-line-positions" min="13em" knobs="active-size 0.05em 1em; distance -1em 0.5em; active-length 10% 100%" />

## Marker

A highlighter pen that follows the text from one row to the next.

<Demo name="atoms/highlight-line-marker" min="17em" />

## From the start

The line grows from its start edge, not from its centre.

<Demo name="atoms/highlight-line-start" min="10em" />

## From afar

The line comes in from outside the element: from the end, or, with `highlight-line-from-start`, from the start.

<Demo name="atoms/highlight-line-afar" min="13em" />

## States

<Demo name="atoms/highlight-line-states" min="13em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/highlight-line";
```

```html
<a href="/shop" class="highlight-line highlight-line-bottom animate-on-hover">Shop</a>
```

- Without one of the `animate-*` classes the line never shows.
- On a text that wraps only the marker follows every row. For the others give the element `display: inline-block`.
- `highlight-line-from-afar` starts two widths away. On an element as wide as the page set `overflow-x: clip` on a parent, or the page scrolls sideways.
- `highlight-line-full` is for text only: on a button or a card it covers the fill.
- If you set `--highlight-line-main-color`, set `--highlight-line-on-main-color` too: it is the text on the bar.

## Classes

| Class | Description |
|:--|:--|
| `highlight-line` | The element that holds the text and the line |
| `highlight-line-full` | A bar behind the text |
| `highlight-line-marker` | A soft band over the lower part of the text, from row to row. It always grows from the start |
| `highlight-line-left` | A vertical line on the left |
| `highlight-line-right` | A vertical line on the right |
| `highlight-line-top` | A line above the text |
| `highlight-line-middle` | A line through the text. For one row of text |
| `highlight-line-bottom` | A line below the text |
| `highlight-line-from-start` | The line grows from its start edge instead of its centre |
| `highlight-line-from-afar` | The line comes in from outside the element |
| `animate-on-hover` | Engaged on hover, on keyboard focus and while a link inside has it |
| `animate-on-active` | Engaged while the element also has `active` |
| `animate-active` | Always engaged |
| `disabled` | No reaction. The `disabled` attribute does the same |
| `highlight-line-on-hover` | The same as `animate-on-hover` |
| `highlight-line-on-active` | The same as `animate-on-active` |
| `highlight-line-active` | The same as `animate-active` |

## Variables

Set a `--highlight-line-*` variable on the element itself.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--highlight-line-size`<br>`$size` | Thickness of the line | `0.2em`; marker `0.5em` |
| `--highlight-line-active-size`<br>`$active-size` | Thickness when engaged | `$size`; marker `0.5em` |
| `--highlight-line-length`<br>`$length` | Length at rest | `0` |
| `--highlight-line-active-length`<br>`$active-length` | Length when engaged | `100%` |
| `--highlight-line-distance`<br>`$distance` | Distance from the edge of the element. Negative is outside | `-0.5em`; marker `0.15em` |
| `--highlight-line-duration`<br>`$duration` | Time the line takes to grow. It leaves in two thirds of it | the theme's `--duration`, then `0.3s` |
| `--highlight-line-main-color` | Colour of the line | `--main-color`, then `--on-surface` at 70% |
| `--highlight-line-main-color-opacity` | Opacity of the line | `1` with a colour, `0.7` without; marker `0.35` |
| `--highlight-line-active-main-color` | Colour of the line when engaged | `--active-main-color`, then the resting colour |
| `--highlight-line-active-main-color-opacity` | Opacity of the line when engaged | the resting opacity |
| `--highlight-line-on-main-color` | Text on the bar of `highlight-line-full` | `--on-main-color`, then `--surface` |
| `--highlight-line-on-main-color-opacity` | Opacity of that text | `1` |
| `--highlight-line-active-on-main-color` | Text on the engaged bar | `--active-on-main-color`, then `--highlight-line-on-main-color` |
| `--highlight-line-active-on-main-color-opacity` | Opacity of that text | `--highlight-line-on-main-color-opacity` |

<style lang="scss">
@use "../src/components/atoms/highlight-line";

// Docs only: large samples, and a line from afar stays inside its tile.
.demo-tile:has(.highlight-line) {
    overflow-x: clip;
}

.demo-live:has(.highlight-line) {
    gap: 16px 28px;
    padding-block: 12px;
}

.demo-live > .highlight-line {
    font-size: 1.75em;
}
</style>
