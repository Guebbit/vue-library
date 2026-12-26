---
pageClass: wide-page
aside: false
---

# Panel Bento
<Badge type="tip">Organism</Badge> <Badge type="info">Panel</Badge>

A grid of tiles of unequal size, one of them dominant, for a feature overview. Each tile has a title, a short text and a small scene drawn in CSS, which plays once when the tile is pointed at or focused.

<Demo name="organisms/panel-bento-regular" wide knobs="gap 0px 40px; border-radius 0px 48px; duration 0.2s 4s" />

The grid arranges three to eight tiles by itself, by its own width: three columns, two, then one. The tile under the pointer or with the keyboard focus lights up at its edge, and the others step back.

## Variants

`panel-bento-tonal` tints every tile with the role, `panel-bento-outlined` leaves only the line, and `bento-filled` paints one tile in the role colour.

<Demo name="organisms/panel-bento-variants" wide />

## Layout

With no size class the first tile is the large one and the last row is closed without a hole. With `bento-wide`, `bento-tall` or `bento-large` on any tile the arrangement is yours.

<Demo name="organisms/panel-bento-layout" wide />

## Use

```scss
@use "@guebbit/css-ui/organisms/panel-bento";
```

```html
<div class="panel-bento animate-on-hover">
    <a class="bento-tile" href="/reports">
        <h3 class="bento-title">The whole week in one look</h3>
        <p class="bento-text">Every number your team follows.</p>
        <div class="bento-media" aria-hidden="true">
            <div class="bento-scene bento-scene-line"><i></i></div>
        </div>
    </a>
    …
</div>
```

- Every child of the grid is a `bento-tile`: the arrangement counts them. Tiles are shown in the order of the markup, never moved.
- A scene is decoration: give its media `aria-hidden="true"`, and never let it stand for real numbers. Each scene needs its count of empty `<i>`: see the table.
- Nothing reacts without `animate-on-hover` on the grid. A tile that is a link, or holds one, reacts to the keyboard too.
- A touch screen has no hover: the scenes rest on their finished frame. To play one, add `animate-active` to its tile, for example when it scrolls into view.
- The media reaches the tile's edge when it is the first or the last part of the tile.

## Classes

| Class | Description |
| :-- | :-- |
| `panel-bento` | The grid. It paints nothing itself |
| `panel-bento-tonal` | Every tile in a pale tint of the role |
| `panel-bento-outlined` | Tiles with a line and no fill |
| `bento-tile` | A tile: a `<div>`, an `<li>`, an `<article>` or a link |
| `bento-filled` | On a tile: painted in the role colour, or with no role in the page's text colour |
| `bento-wide` | On a tile: two columns wide |
| `bento-tall` | On a tile: two rows tall |
| `bento-large` | On a tile: two columns and two rows |
| `bento-label` | A small line above the title |
| `bento-title` | The title. Larger in a wide tile |
| `bento-text` | The text |
| `bento-media` | The place of a scene or a picture. It takes the room the texts leave |
| `bento-scene` | A scene, inside the media, with one of the five classes below |
| `bento-scene-bars` | Bars that grow: five to seven `<i>` |
| `bento-scene-orbit` | Dots on orbits: three `<i>` |
| `bento-scene-chat` | A talk whose bubbles arrive: three `<i>` |
| `bento-scene-line` | A line that draws itself: one `<i>` |
| `bento-scene-toggles` | Switches that turn on: three `<i>` |
| `animate-on-hover` | On the grid: the tile under the pointer or with the keyboard focus is engaged |
| `animate-on-active` | On the grid: a tile with `active` is engaged |
| `animate-active` | On the grid: every tile is engaged. On a tile: that tile |
| `disabled` | On a tile: it does not react. It stays readable |

## Variables

Set a `--panel-bento-*` variable on the grid itself, inline or from your own class: the tiles read it from there.
A colour is three numbers, red green blue: `255 255 255`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-bento-gap`<br>`$gap` | Space between two tiles | `16px` |
| `--panel-bento-row-height`<br>`$row-height` | Least height of a tile, where the grid has two or three columns | `15em` |
| `--panel-bento-padding`<br>`$padding` | Padding of a tile | `24px` |
| `--panel-bento-border-radius`<br>`$border-radius` | Corner of a tile | `24px` |
| `--panel-bento-border-width`<br>`$border-width` | Width of the tile's edge line | `1px` |
| `--panel-bento-media-height`<br>`$media-height` | Least height of the media | `9em` |
| `--panel-bento-edge-width`<br>`$edge-width` | Width of the light on the engaged edge | `2px` |
| `--panel-bento-duration`<br>`$duration` | Time a scene plays, and the light takes around the edge | `1s` |
| `--panel-bento-back-scale`<br>`$back-scale` | Size of the tiles that step back | `0.98` |
| `--panel-bento-back-opacity`<br>`$back-opacity` | Opacity of their media | `0.45` |
| `$breakpoint-medium` | Width of the grid from which it has two columns. Build time only | `30em` |
| `$breakpoint-wide` | Width of the grid from which it has three columns. Build time only | `52em` |
| `--panel-bento-main-color` | Colour of the scenes, of the tint and of a filled tile | `--main-color`, then the text colour of the page |
| `--panel-bento-on-main-color` | Text of a filled tile | `--on-main-color`, then `--surface` |
| `--panel-bento-active-main-color` | Light on the engaged edge, and an engaged filled tile | `--active-main-color`, then the resting colour |
| `--panel-bento-active-on-main-color` | Text of an engaged filled tile | `--active-on-main-color`, then the resting colour |
| `--panel-bento-margin` | Outer margin of the grid | `--margin`, then none |

<style lang="scss">
@use "../src/components/organisms/panel-bento/index.scss";
</style>
