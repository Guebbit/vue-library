---
pageClass: wide-page
aside: false
---

# Card Fan
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge>

A hand of cards: three to seven cards on one arc, each turned a few degrees from its neighbour. The card under the pointer or with the keyboard focus rises, straightens and comes to the front. For a team, a few picks of a portfolio, testimonials, a playful hero.

<Demo name="organisms/card-fan-regular" wide knobs="angle -8deg 12deg; overlap 0.2 0.75; rise 0px 64px; hue-step 0 24" />

## Arcs

Flatter, tighter or upside down: `--card-fan-angle` and `--card-fan-overlap`.

<Demo name="organisms/card-fan-arcs" wide />

## Closed deck

`card-fan-closed` keeps the cards in a pile until the pointer or the keyboard is in the fan.

<Demo name="organisms/card-fan-closed" wide />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-fan";
```

```html
<ul class="card-fan">
    <li><a class="card-fan-card" href="/one">One</a></li>
    <li><a class="card-fan-card" href="/two">Two</a></li>
    <li><a class="card-fan-card" href="/three">Three</a></li>
</ul>
```

- Each child of the fan is a slot and holds **one** card: a `card-fan-card`, a [Card](/components/atoms/card) or any element of yours. The slot is what the pointer is over and it never moves, so a risen card does not flicker.
- Give every card something the keyboard can reach: make it a link, or put a link or a button in it. A card that is only text stays half covered for a keyboard.
- The fan needs room: under 560px of its own width, and on a touch screen, it is a row to swipe. Use the "Phone width" switch above.
- The angles come from the number of cards, up to nine. A browser with `sibling-index()` counts any number.
- `active` (or `aria-current`) on a slot keeps its card up. `disabled` on the fan stops the rise.

## Classes

| Class | On | What it does |
| --- | --- | --- |
| `card-fan` | the list | the fan |
| `card-fan-closed` | the list | a pile that opens when the pointer or the keyboard is in the fan |
| `active` | a slot | its card is up from the start |
| `disabled` | the list | no card rises; a closed deck lies open |
| `card-fan-card` | the card | the fan's own face: fill, border, corner, shadow, padding |
| `card-fan-media` | a picture in the face | from edge to edge, at the top |
| `card-fan-title` | a text in the face | the title |
| `card-fan-text` | a text in the face | smaller running text |

## Variables

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-fan-card-width`<br>`$card-width` | width of a card | `208px` |
| `--card-fan-card-min-height`<br>`$card-min-height` | least height of a card; all are as tall as the tallest | `280px` |
| `--card-fan-angle`<br>`$angle` | turn between two neighbours; negative turns the arc upside down | `5deg` |
| `--card-fan-overlap`<br>`$overlap` | share of a card under the next one; more when the fan is short of room | `0.45` |
| `--card-fan-rise`<br>`$rise` | how far a card rises | `32px` |
| `--card-fan-room`<br>`$room` | how far the neighbours move aside | `24px` |
| `--card-fan-lean`<br>`$lean` | how much more the neighbours turn | `2deg` |
| `--card-fan-gap`<br>`$gap` | between two cards of the row | `16px` |
| `--card-fan-hue-step`<br>`$hue-step` | degrees of hue between two faces with a role, a number; `0` for one colour | `8` |
| `--card-fan-border-radius`<br>`$border-radius` | corner of the face | `14px` |
| `--card-fan-padding`<br>`$padding` | padding of the face | `16px` |
| `--card-fan-duration` | time of the rise | `--duration`, `0.3s` |
| `--card-fan-main-color`, `--card-fan-on-main-color` | fill and text of the face, as `R G B`; else the role, else the page |  |
| `--card-fan-active-main-color`, `--card-fan-active-on-main-color` | the same for the risen face; else the role's active pair, else unchanged |  |
| `$row-below` | the fan's own width under which it is a row | `560px` |
| `$max-cards` | cards that get an angle without `sibling-index()` | `9` |

<style lang="scss">
@use "../src/components/atoms/card";
@use "../src/components/organisms/card-fan";
</style>
