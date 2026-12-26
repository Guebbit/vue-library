# Highlight Belt
<Badge type="tip">Atom</Badge> <Badge type="info">Highlight</Badge>

A band that crosses its host and is a little wider than it, for a short label. With a fold it seems to wrap behind the host.

<Demo name="atoms/highlight-belt-hosts" min="17em" knobs="size 1.5em 5em; border-width 6px 40px" />

## Folds

One class for each fold. The classes combine.

<Demo name="atoms/highlight-belt" min="12em" />

## Sizes

A long label wraps, and the belt grows with it.

<Demo name="atoms/highlight-belt-sizes" min="17em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/highlight-belt";
```

```html
<div class="card card-outlined">
    <div class="highlight-belt bend-bottom use-primary">
        <b>Best seller</b>
    </div>
</div>
```

- Put the belt inside the element it crosses. That element must not clip it with `overflow: hidden`.
- Leave room around the host: 24.5px on each side, and 25px above or below a fold.
- On a phone, a host as wide as the page needs a page margin of 25px, or the page scrolls sideways. With less room set `--highlight-belt-border-width` and `--highlight-belt-angle` to `12px`: the belt then passes its host by 9px.
- On a filled card of the same role the belt has the colour of the card. Use `card-outlined` or `card-plain`, or give the belt a role of its own.

## Classes

| Class | Description |
|:--|:--|
| `highlight-belt` | The belt, with no fold |
| `bend-top` | A fold above both ends |
| `bend-bottom` | A fold below both ends |
| `bend-top-left` | A fold above the left end |
| `bend-top-right` | A fold above the right end |
| `bend-bottom-left` | A fold below the left end |
| `bend-bottom-right` | A fold below the right end |

`bend-top bend-bottom` together do not fold four corners: both folds hang below the belt, as a notched tail.

## Variables

Set a `--highlight-belt-*` variable on the belt itself.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--highlight-belt-size`<br>`$size` | Least height of the belt | `2em` |
| `--highlight-belt-border-width`<br>`$border-width` | Height of the folds, and part of how much the belt passes its host. The belt has no border | `25px` |
| `--highlight-belt-angle`<br>`$angle` | The belt is wider than its host by this and `$border-width` together, less 6px | `30px` |
| `--highlight-belt-translate`<br>`$translate` | Shift that centres the belt on its host. Worked out from the two sizes above: leave it alone | half of `$angle + $border-width - 6px`, to the left: `-24.5px` |
| `--highlight-belt-border-radius`<br>`$border-radius` | Radius of the corners that have no fold | `4px` |
| `--highlight-belt-main-color` | Colour of the belt | `--main-color`, then `--on-surface`, then black |
| `--highlight-belt-on-main-color` | Colour of the text | `--on-main-color`, then `--surface`, then white |
| `--highlight-belt-main-color-opacity` | Opacity of the belt | `--main-color-opacity`, then `1` |
| `--highlight-belt-on-main-color-opacity` | Opacity of the text | `--on-main-color-opacity`, then `1` |
| `--highlight-belt-fold-color` | Colour of the folds. A whole colour, such as `#036` | the belt's colour, 50% darker; with no role, half way to `--surface` |
| `--highlight-belt-shadow-color` | Colour of the shadow | `--shadow-color`, then black |
| `--highlight-belt-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/card";
@use "../src/components/atoms/highlight-belt";

// Docs only: the belts pass their host, so the hosts leave them room.
.demo-live:has(> .card > .highlight-belt) {
    padding-inline: 32px;
}

.demo-live > .card:has(> .highlight-belt) {
    width: 100%;
    max-width: 260px;

    img {
        display: block;
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
    }
}

// Docs only: a grey host around the belts that stand alone.
.demo-live:has(> .highlight-belt) {
    margin-inline: 32px;
    padding-block: 40px;
    border-radius: 4px;
    background-color: rgb(128 128 128 / 0.25);

    display: block;

    & > .highlight-belt {
        max-width: none;
    }
}
</style>
