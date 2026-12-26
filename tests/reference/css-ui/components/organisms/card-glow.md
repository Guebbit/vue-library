# Card Glow
<Badge type="tip">Organism</Badge> <Badge type="info">Card</Badge>

A [Card](/components/atoms/card) with light on its edge. At rest one short light goes around a thin line; engaged, the edge opens into a ring of colour and its light falls on the page. For the plan you recommend, a new feature, an AI product: one or two on a page, not a grid of them.

<Demo name="organisms/card-glow-regular" min="18em" knobs="lap 2s 14s; comet-size 4em 20em; spill 0px 120px" />

The body is the page's surface and the role is the colour of the light. On a white page the colours go deeper, on a dark one brighter.

## Variants

`card-glow-spectrum` turns the role's colour through every hue. `card-glow-backlit` has no light on the edge, and a soft one behind the card. `card-glow-still` keeps the light in its place.

<Demo name="organisms/card-glow-variants" min="18em" />

## States

`animate-active` keeps the ring open and turning. A disabled card is dark. With `card-flat` nothing falls on the page.

<Demo name="organisms/card-glow-states" min="18em" />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-glow";
```

```html
<div class="card-glow use-primary animate-on-hover">
    <div class="card-content">
        <span class="card-tag">New</span>
        <h3 class="card-title">Live captions</h3>
        <p>Words appear as they are spoken.</p>
    </div>
</div>
```

- Without an `animate-*` class the card is still: the light rests on the top edge and nothing reacts.
- The light waits while the pointer is on the card or the keyboard is inside it, and does not move for someone who asked for less motion.
- The role colours the light, not the card: the second colour of the ring is the role's active colour. `card-outlined`, `card-plain`, `card-transparent` and `card-blurred` are not for this card.
- The card cuts what leaves its box, as the light must not scroll the page: a menu that opens over the edge needs the top layer (`popover`).
- The root's `card-overlay` and `animate-push-down` are not for this card. Over a picture, write `card-overlay` as a part inside it.

## Classes

Every part of [Card](/components/atoms/card) works inside it: `card-header`, `card-content`, `card-footer`, `card-actions`, `card-title`, `card-subtitle`, `card-icon`, `card-media`, `card-divider`.

| Class | Description |
|:--|:--|
| `card-glow` | The card. A `<div>`, an `<article>`, an `<a>` or a `<button>` |
| `card-tag` | A short label over the title, with a point of the light before it |
| `card-glow-spectrum` | The light has every hue, from the role's own and around |
| `card-glow-backlit` | No light on the edge: a soft one on the page, behind the card |
| `card-glow-still` | The light never moves. The ring still opens |
| `card-rounded` | Round corners. The light follows them |
| `card-flat` | No shadow and no light on the page |
| `animate-on-hover` | The light goes around. Engaged on hover and on keyboard focus |
| `animate-on-active` | The light goes around. Engaged while the card also has `active` |
| `animate-active` | Always engaged: the ring is open and turns |
| `animate-once` | Engaged; one lap, one turn, then still |
| `disabled` | No light and no reaction. `aria-disabled="true"` does the same |

## Variables

Set a `--card-glow-*` variable on the card itself. A colour is three numbers, red green blue: `156 39 176`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-glow-rim-width`<br>`$rim-width` | Width of the edge | `2px` |
| `--card-glow-comet-size`<br>`$comet-size` | Length of the light on the edge | `11em` |
| `--card-glow-start`<br>`$start` | Where the light rests: `0%` is the top left corner, then clockwise | `9%` |
| `--card-glow-lap`<br>`$lap` | Time of one lap. The ring turns in twice this time | `7s` |
| `--card-glow-spill`<br>`$spill` | How far the light of the engaged card reaches on the page | `48px` |
| `--card-glow-padding`<br>`$padding` | Padding of the sections | `24px` |
| `--card-glow-border-radius`<br>`$border-radius` | Corner radius | `16px` |
| `--card-glow-rounded-border-radius`<br>`$rounded-border-radius` | Corner radius of `card-rounded` | `30px` |
| `--card-glow-image-border-radius`<br>`$image-border-radius` | Corner radius of a picture at the card's edge | `16px` |
| `--card-glow-image-aspect-ratio`<br>`$image-aspect-ratio` | Shape of `card-media` | none |
| `--card-glow-divider-height`<br>`$divider-height` | Height of `card-divider` | `2px` |
| `--card-glow-duration`<br>`$duration` | Time the ring takes to open | `var(--duration, 0.3s)` |
| `--card-glow-main-color` | Colour of the light | `--main-color`, then `--on-surface` |
| `--card-glow-active-main-color` | Second colour of the ring | `--active-main-color`, then the first |
| `--card-glow-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/organisms/card-glow";
</style>
