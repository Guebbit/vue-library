# Progression Book Side
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Progression</Badge>

A book seen from the side, whose pages turn one way and then back: a loader. It does not show how far the work is; for that use [Progress Circular CSS](./progress-circular-css) or [Progress Circular SVG](./progress-circular-svg).

<Demo name="atoms/progression-book-side" min="18em" knobs="size 60px 300px; duration 2s 15s" />

## Sizes

<Demo name="atoms/progression-book-side-sizes" min="18em" />

## Beside a word

<Demo name="atoms/progression-book-side-label" />

## Use

```scss
@use "@guebbit/css-ui/atoms/progression-book-side";
```

Copy the markup from Code: it is fixed, a `book` with three empty elements and a `pages` list of 18 items.

- The book moves only with one of the `animate-*` classes. Without one it stays closed.
- It needs `role="progressbar"` and an `aria-label`, without `aria-valuenow`, or `aria-hidden="true"` beside a visible word. Without one of the two a screen reader finds a list of 18 empty items.
- On a light page put a visible word beside it: a role colour is pale.
- It does not shrink by itself. In a narrow place set a smaller size.

## Classes

| Class                   | Description                                                    |
|:------------------------|:---------------------------------------------------------------|
| `progression-book-side` | The loader                                                     |
| `book`                  | The covers and the spine: three empty elements                 |
| `pages`                 | The pages: a list of 18 items, the first is never shown        |
| `animate-active`        | Always moving                                                  |
| `animate-on-hover`      | Moving on hover and on keyboard focus                          |
| `animate-on-active`     | Moving while the loader also has `active`                      |
| `animate-once`          | One loop, then closed again                                    |
| `disabled`              | Closed and faded, never moving. The `disabled` attribute and `aria-disabled="true"` do the same |

## Variables

Set a `--progression-book-side-*` variable on the loader itself, inline or from your own class. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--progression-book-side-size`<br>`$size` | Width of the whole drawing. Every other length follows it | `216px` |
| `--progression-book-side-duration`<br>`$duration` | Time of one whole loop, forth and back | `7s` |
| `$number` | Number of pages that turn. The markup needs one more `<li>` | `18` |
| `$multiplier` | Delay between one page and the next, in % of the loop | `1.8` |
| `--progression-book-side-main-color` | Colour of the book. Normally set by the role | `--main-color`, then `--on-surface` |
| `--progression-book-side-main-color-opacity` | Opacity of the whole book | `--main-color-opacity`, then `1` |

<style lang="scss">
@use "../src/components/atoms/progression-book-side";
</style>
