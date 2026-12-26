# Card Ticket
<Badge type="tip">Organism</Badge> <Badge type="info">Card</Badge>

A ticket in two parts, joined by a perforation: the main part, and a stub with a seat, a gate or a barcode. Its outline is cut, not a rectangle, and the rim and the shadow follow the cut. For events, boarding passes, coupons, memberships and bookings.

<Demo name="organisms/card-ticket-regular" min="30em" knobs="tear-angle 0deg 8deg; notch-size 4px 20px; hole-size 1px 6px; stub-size 7rem 14rem" />

Engaged, the stub turns a few degrees and comes away, as if about to tear. On a narrow ticket the stub goes below the main part: it follows the ticket's own width, not the screen's.

## Shapes

`card-ticket-outlined` draws a line along the cut, `card-ticket-scooped` bites the outer corners, `card-ticket-coupon` has pinked ends, `card-ticket-vertical` keeps the stub below at any width.

<Demo name="organisms/card-ticket-shapes" min="30em" />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-ticket";
```

```html
<article class="card-ticket use-primary animate-on-hover">
    <div class="card-ticket-main">
        <p class="card-ticket-overline">Evening concert</p>
        <h3 class="card-ticket-title"><a href="/booking">The Glass Orchestra</a></h3>
        <dl class="card-ticket-details">
            <div><dt>Date</dt><dd>14 Mar 2027</dd></div>
            <div><dt>Starts</dt><dd>20:30</dd></div>
        </dl>
    </div>
    <div class="card-ticket-stub">
        <p class="card-ticket-label">Seat</p>
        <p class="card-ticket-figure">14A</p>
        <div class="card-ticket-barcode" role="img" aria-label="Barcode of ticket 004 219"></div>
        <p class="card-ticket-serial">004 219</p>
    </div>
</article>
```

- The ticket is as wide as its place, up to `--card-ticket-max-width`. It needs a place with a width: in a flex row give it one.
- The drawn barcode is decoration, the same on every ticket. A code that must be scanned is your own `<img>` or `<svg>` in the stub, on white.
- The stub comes away only with an `animate-*` class. For the keyboard, the ticket is a link or holds one: focus inside it engages it too.
- A ticket that is an `<a>` or a `<button>` holds only `<span>`s. Every part is a block, whatever its tag.
- The turning stub leaves the ticket's box by a few pixels. A ticket that touches the edge of the screen needs a parent with `overflow-x: clip`, or `--card-ticket-tear-angle: 0deg` with `--card-ticket-tear-gap: 0px`.

## Classes

| Class | Description |
|:--|:--|
| `card-ticket` | The ticket. An `<article>`, a `<div>`, an `<a>` or a `<button>` |
| `card-ticket-main` | The main part. Alone, it is the whole ticket |
| `card-ticket-stub` | The part that tears off: at the end, or below on a narrow ticket |
| `card-ticket-overline` | A small line in capitals, above the title |
| `card-ticket-title` | The title |
| `card-ticket-subtitle` | A quiet line under the title |
| `card-ticket-details` | A row of pairs, each a label over its value: `<dl>` with a `<div>` around each `<dt>` and `<dd>`, or any tags with the two classes below. In the main part it stands at the foot, under a wavy rule |
| `card-ticket-label` | The name of a value, small, in capitals |
| `card-ticket-value` | A value, with figures of one width |
| `card-ticket-figure` | The one thing read first, large: a seat, a price, a place |
| `card-ticket-route` | Two children, from and to, with a dotted line drawn between them. Two names too long for one row take a row each |
| `card-ticket-barcode` | A drawn barcode, at the foot of the stub. Give it `role="img"` and a name, or `aria-hidden="true"` |
| `card-ticket-serial` | The number under the barcode, in a monospace font |
| `card-ticket-stamp` | An inked stamp, a little askew. Its corners are scooped where the browser knows `corner-shape`, round elsewhere |
| `card-ticket-outlined` | The paper is the page's; a line in the role colour follows the cut. No shadow |
| `card-ticket-scooped` | The outer corners are bitten out, not round |
| `card-ticket-coupon` | The two far ends are cut in teeth |
| `card-ticket-vertical` | The stub is below the main part at any width |
| `animate-on-hover` | The stub comes away on hover and on keyboard focus |
| `animate-on-active` | The stub comes away while the ticket also has `active` |
| `animate-active` | The stub is always away |
| `disabled` | No reaction. The ticket stays readable |

## Variables

The colours are read where they are set, as `R G B`. The others are written by the ticket on itself: set them on the ticket, not on `:root`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-ticket-main-color` | The paper; the line of `card-ticket-outlined` | `--main-color`, then `--surface` |
| `--card-ticket-on-main-color` | The text, the barcode, the fine lines | `--on-main-color`, then `--on-surface` |
| `--card-ticket-active-main-color` | The paper of the engaged ticket | `--active-main-color`, then the paper with 8 % of its text |
| `--card-ticket-active-on-main-color` | The text of the engaged ticket | `--active-on-main-color`, then the text |
| `--card-ticket-stub-color` | A paper of its own for the stub | the ticket's paper, tinted |
| `--card-ticket-on-stub-color` | The text of such a stub | the ticket's text |
| `--card-ticket-max-width`<br>`$max-width` | The widest the ticket gets | `35rem` |
| `--card-ticket-padding`<br>`$padding` | Padding of both parts | `24px` |
| `--card-ticket-border-radius`<br>`$border-radius` | The outer corners, round or scooped | `14px` |
| `--card-ticket-border-width`<br>`$border-width` | The rim, and the line of `card-ticket-outlined` | `1px` |
| `--card-ticket-rim-opacity`<br>`$rim-opacity` | How much of the text colour the rim adds to the paper. It keeps a ticket seen on a page of its own colour | `0.2` |
| `--card-ticket-notch-size`<br>`$notch-size` | Radius of the two bites at the ends of the perforation | `11px` |
| `--card-ticket-hole-size`<br>`$hole-size` | Width of one hole of the perforation. `0px` here and on the notch: no perforation | `3px` |
| `--card-ticket-tooth-size`<br>`$tooth-size` | Depth of one tooth of `card-ticket-coupon` | `6px` |
| `--card-ticket-stub-size`<br>`$stub-size` | Width of the stub beside the main part | `10rem` |
| `--card-ticket-stub-tint`<br>`$stub-tint` | How much of the text colour the stub's paper takes; twice as much of the line on `card-ticket-outlined` | `6%` |
| `--card-ticket-pattern-opacity`<br>`$pattern-opacity` | The seal of fine lines in the paper, and the wavy rule. `0` takes both away | `0.1` |
| `--card-ticket-barcode-size`<br>`$barcode-size` | Height of the barcode | `2.75em` |
| `--card-ticket-tear-angle`<br>`$tear-angle` | How far the stub turns; half of it when the stub is below | `3deg` |
| `--card-ticket-tear-gap`<br>`$tear-gap` | How far the stub moves off | `4px` |
| `--card-ticket-duration`<br>`$duration` | Time of the tear; the colours take two thirds of it | `--duration`, `0.3s` |
| `$stack-below` | Width of the ticket under which the stub goes below. SCSS only: a container query reads no variable | `27rem` |

<style lang="scss">
@use "../src/components/organisms/card-ticket/index.scss";
</style>
