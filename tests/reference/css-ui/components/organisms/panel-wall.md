---
pageClass: wide-page
aside: false
---

# Panel Wall
<Badge type="tip">Organism</Badge> <Badge type="info">Panel</Badge>

A wall of small cards on a plane that leans back. Neighbouring columns slide in opposite directions, without end, and every edge dissolves into the page. For testimonials, press quotes, logos and product pictures.

<Demo name="organisms/panel-wall-regular" wide knobs="tilt 0deg 45deg; duration 8s 90s; fade 0% 40%" />

Without an `animate-*` class, with reduced motion or in print, the wall is the grid of `still`: every card whole, no copies.

## Variants

`panel-wall-steep` leans far back and turns. `panel-wall-rows` runs the tracks sideways: with one track it is a marquee of logos.

<Demo name="organisms/panel-wall-variants" wide />

## Use

```scss
@use "@guebbit/css-ui/organisms/panel-wall";
```

```html
<section class="panel-wall animate-active" aria-label="What people say">
    <label class="panel-wall-pause"><input type="checkbox"> Pause</label>
    <div class="panel-wall-view">
        <div class="panel-wall-plane">
            <div class="panel-wall-track">
                <figure>
                    <blockquote>The first tool my team opens without being asked.</blockquote>
                    <figcaption data-initials="JO"><b>Jonas</b> Studio owner</figcaption>
                </figure>
                <!-- the other cards of this column -->
                <div class="panel-wall-copy" aria-hidden="true" inert>
                    <!-- the same cards, once more -->
                </div>
            </div>
            <!-- the other columns -->
        </div>
    </div>
</section>
```

- **The loop needs each track's cards twice.** Write them once more inside `panel-wall-copy`, the last child of the track, with `aria-hidden="true"` and `inert`: a screen reader and the keyboard then meet every card once. Without the copy a track runs out and jumps.
- A column must be at least as tall as the wall, or a hole follows it: add cards or lower `--panel-wall-height`.
- A `<figure>` or a `<blockquote>` with no class gets the quote card. Any other child, or one with a class of its own, is shown as it is.
- Keep the pause control: the wall also stops under the pointer, but a touch screen has no pointer. While the keyboard focus is on a link inside a card, the wall stands still as the whole grid.
- A wall too narrow for its columns turns them into rows. The widths are worked out from the SCSS settings `$track-size` and `$gap`.

## Classes

| Class               | Description                                                                                         |
|:--------------------|:----------------------------------------------------------------------------------------------------|
| `panel-wall`        | The wall. It paints nothing itself                                                                   |
| `panel-wall-view`   | The window on the plane: its edges dissolve                                                          |
| `panel-wall-plane`  | The plane that leans back. It holds the tracks                                                       |
| `panel-wall-track`  | One column, or one row with `panel-wall-rows`. It holds your cards, then the copy                    |
| `panel-wall-copy`   | The same cards once more, for the loop. Give it `aria-hidden="true"` and `inert`                     |
| `panel-wall-pause`  | A `<label>` around a checkbox, first in the wall: while it is checked the wall waits                 |
| `panel-wall-quote`  | The quote card, for an element that is not a bare `<figure>` or `<blockquote>`                       |
| `panel-wall-steep`  | Leans far back and turns, and the plane fills the wall: for pictures                                 |
| `panel-wall-rows`   | The tracks run sideways and stand upright                                                            |
| `animate-active`    | The wall moves                                                                                       |
| `animate-on-active` | The wall moves while it also has `active`                                                            |
| `disabled`          | The wall stands still, as the whole grid. The `disabled` attribute does the same                     |

In the quote card: the caption is a `<figcaption>`, or a `<footer>` in a `<blockquote>`. Its `<b>`, `<strong>` or `<cite>` is the name, the text after it the role. `data-initials="JO"` on the caption draws the avatar, an `<img>` in the caption is the avatar, an `<img>` as the card's first child runs to its edges, and a `<mark>` is highlighted.

## Variables

Set a `--panel-wall-*` variable on the wall itself, inline or from your own class. Set on a parent, most have no effect.
A colour is three numbers, red green blue: `255 255 255`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-wall-height`<br>`$height` | Height of the moving wall of columns. Rows are as tall as their cards | `28em` |
| `--panel-wall-duration`<br>`$duration` | Time of one loop of a track. Every second track takes a fifth longer | `40s` |
| `--panel-wall-tilt`<br>`$tilt` | How far the plane leans back | `16deg`, steep `34deg`, rows `0deg` |
| `--panel-wall-turn`<br>`$turn` | The plane turned on itself, like a sheet on a table | `0deg`, steep `-12deg` |
| `--panel-wall-perspective`<br>`$perspective` | Distance of the eye: shorter is more dramatic | `60em`, steep `48em` |
| `--panel-wall-scale`<br>`$scale` | Size of the plane: larger than 1, a plane that leans far fills the wall again | `1`, steep `1.3` |
| `--panel-wall-fade`<br>`$fade` | How much of the head and of the foot dissolves | `16%` |
| `--panel-wall-fade-side`<br>`$fade-side` | How much of each side dissolves | `3em`, steep and rows `12%` |
| `--panel-wall-gap`<br>`$gap` | Space between tracks and between cards | `1em` |
| `--panel-wall-track-size`<br>`$track-size` | Narrowest width of a column | `11em` |
| `--panel-wall-item-size`<br>`$item-size` | Width of a quote card in a row | `18em` |
| `--panel-wall-padding`<br>`$padding` | Padding of the quote card | `1.25em` |
| `--panel-wall-border-radius`<br>`$border-radius` | Corner of the quote card and of a bare picture | `1em` |
| `--panel-wall-avatar-size`<br>`$avatar-size` | Size of the avatar | `2.5em` |
| `--panel-wall-hue-step`<br>`$hue-step` | Degrees of hue between the accents of neighbouring cards. `0`: all in the role colour | `40` |
| `--panel-wall-main-color` | Colour of the quote marks, the highlights and the avatars | `--main-color`, then `--on-surface` |
| `--panel-wall-margin` | Outer margin | `--margin`, then none |

The quote card takes `--surface` and `--on-surface`.

<style lang="scss">
@use "../src/components/organisms/panel-wall/index.scss";
</style>
