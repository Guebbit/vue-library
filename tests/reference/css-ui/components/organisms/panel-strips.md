---
pageClass: wide-page
aside: false
---

# Panel Strips
<Badge type="tip">Organism</Badge> <Badge type="info">Panel</Badge>

A gallery of tall picture strips. One is open, in full colour, with its title and caption; the others wait narrow, muted, with the title upright. For destinations, rooms, a team, a portfolio.

<Demo name="organisms/panel-strips-regular" wide knobs="grow 2 9; duration 0.1s 2s; muted 0 1" />

`choice` keeps what you choose: each strip is a `<label>` with a radio inside, so a tap, a click and the arrow keys work with no script. With `animate-on-hover` a strip also opens under the pointer and goes back to the chosen one. `links` has strips that are links.

## Shapes

<Demo name="organisms/panel-strips-shapes" wide />

In a narrow place the gallery turns into bands, one under the other. It looks at its own width, not at the window's.

## Use

```scss
@use "@guebbit/css-ui/organisms/panel-strips";
```

```html
<div class="panel-strips" role="radiogroup" aria-label="Rooms">
    <label class="strips-item">
        <input class="strips-input" type="radio" name="room" checked>
        <img class="strips-media" src="room.jpg" alt="">
        <span class="strips-content">
            <span class="strips-title">Garden room</span>
            <span class="strips-caption">Two beds and a door to the garden.</span>
        </span>
    </label>
    <!-- two to eight strips -->
</div>
```

- Only strips inside the gallery, two to eight: it counts them to know how wide the open one is.
- The same `name` on every radio of one gallery, and one of them `checked`. With none, all strips are equal.
- The title is one line. Upright it is cut at `--panel-strips-title-length`; make that longer for long titles, the dark layer under it follows.
- Strips that are links (`<a class="strips-item">`) need `animate-on-hover` to open. Mark the current one with `aria-current` or `active`. On a touch screen all of them are shown open, of one width.
- A strip is a label or a link, so only text goes in it: `<span>`, not `<div>` or headings.
- In a right-to-left page the gallery is mirrored: the first strip is on the right, and `panel-strips-slanted` leans the other way.

## Classes

| Class                   | Description                                                                          |
|:------------------------|:-------------------------------------------------------------------------------------|
| `panel-strips`          | The gallery. It paints nothing itself                                                |
| `strips-item`           | One strip: a `<label>` with a radio, or a link                                       |
| `strips-input`          | The radio of a strip. It is not seen; the strip shows its focus                      |
| `strips-media`          | The picture: an `<img>` or a `<video>`. It keeps its size while the strip opens      |
| `strips-mark`           | A number or an icon at the head of the strip                                         |
| `strips-content`        | Holds the title and the caption, at the foot                                         |
| `strips-title`          | The title: upright in a closed strip, flat in the open one                           |
| `strips-caption`        | The text of the open strip                                                           |
| `panel-strips-slanted`  | Leaning strips                                                                       |
| `panel-strips-rounded`  | Separate strips with round corners                                                   |
| `animate-on-hover`      | A strip also opens under the pointer and with keyboard focus                         |
| `active`                | On a strip: open. `aria-current` does the same                                       |
| `disabled`              | On the gallery: no opening under the pointer. On a strip that is a link: it does not open. A strip with a radio: write `disabled` on the radio, and it cannot be chosen |

## Variables

Set a `--panel-strips-*` variable on the gallery itself, inline or from your own class. Set on a parent, most have no effect.
A colour is three numbers, red green blue: `255 255 255`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-strips-min-height`<br>`$min-height` | Height of the strips. They grow when a caption needs more | `28em` |
| `--panel-strips-grow`<br>`$grow` | Width of the open strip, counted in closed strips | `5` |
| `--panel-strips-gap`<br>`$gap` | Space between two strips. A length with its unit: `0px`, not `0` | `2px` |
| `--panel-strips-border-radius`<br>`$border-radius` | Corner of the gallery | `12px` |
| `--panel-strips-strip-radius`<br>`$strip-radius` | Corner of each strip | `0` |
| `--panel-strips-padding`<br>`$padding` | Space around the title and the caption | `1.5em` |
| `--panel-strips-duration`<br>`$duration` | Time a strip takes to open | `0.5s` |
| `--panel-strips-title-size`<br>`$title-size` | Size of the title | `1.375em` |
| `--panel-strips-title-length`<br>`$title-length` | The longest upright title, in the title's own `em`. A longer one ends in an ellipsis | `9em` |
| `--panel-strips-muted`<br>`$muted` | How much colour a closed strip loses: `1` leaves one colour, `0` leaves the picture as it is | `1` |
| `--panel-strips-slant`<br>`$slant` | In `panel-strips-slanted`: how far the top of a strip leans to the right | `2.5em` |
| `--panel-strips-band-height`<br>`$band-height` | Height of the open band, when stacked | `14em` |
| `--panel-strips-overlay-color`<br>`$overlay-color` | Colour of the dark layer under the texts | `0 0 0` |
| `--panel-strips-overlay-opacity`<br>`$overlay-opacity` | Strength of that layer where it carries text | `0.62` |
| `--panel-strips-on-overlay-color`<br>`$on-overlay-color` | Colour of the texts | `255 255 255` |
| `--panel-strips-main-color` | Colour the closed strips are tinted with, and of the line over the caption | `--main-color`, then grey for the tint and the text colour for the line |
| `--panel-strips-active-main-color` | The line, while the strip is open under the pointer | `--active-main-color`, then the colour at rest |
| `--panel-strips-margin` | Outer margin | `--margin`, then none |
| `$stack-width` | The gallery stacks when it is narrower than this. A setting only: a container query cannot read a variable | `36em` |

<style lang="scss">
@use "../src/components/organisms/panel-strips/index.scss";
</style>
