---
pageClass: wide-page
aside: false
---

# Card Event Lite
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge> <Badge type="info">Event</Badge>

An event in one row: picture, date, place and actions. For a longer text pick [Card Event Long](/components/organisms/card-event-long); without a picture, [Card Event Minimal](/components/organisms/card-event-minimal).

<Demo name="organisms/card-event-lite-agenda" wide knobs="height 100px 320px; padding 8px 48px; border-radius 0px 40px" />

Press "Phone width": without room for one row, the parts go under the picture.

## Outlined

A `border-*` class takes the fill away and draws a line, always or only in that state.

<Demo name="organisms/card-event-lite-border" wide />

## Phone layout

Used by itself in a window of 600px or less. `mobile-active` gives it at any width.

<Demo name="organisms/card-event-lite-mobile" min="20em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button"; // for the buttons
@use "@guebbit/css-ui/organisms/card-event-lite";
```

```html
<div class="card-event-lite animate-on-hover">
    <img class="event-image" src="harbour.jpg" alt="">
    <time class="event-date" datetime="2027-08-14">
        <span class="event-date-day">14</span>
        <span class="event-date-month">Aug</span>
    </time>
    <div class="event-place">
        <h3 class="event-title">Night sailing</h3>
        <p>19:00 to 23:00</p>
    </div>
    <div class="event-actions"><button type="button" class="button">Tickets</button></div>
</div>
```

- It reacts only with one of the `animate-*` classes.
- A filled card gives its role to the buttons inside, which are then lost on it. Give them their own, such as `use-surface`.
- With no button inside, the whole card may be an `<a href>`.

## Classes

| Class | Description |
|:--|:--|
| `card-event-lite` | The card |
| `event-image` | The picture, cropped to a square |
| `event-date` | The date block |
| `event-date-day` | The day, large |
| `event-date-month` | The month, in capitals |
| `event-date-year` | The year |
| `event-place` | The text block. With less than `12em` it goes under the picture |
| `event-title` | The title of the event |
| `event-actions` | The buttons, at the far edge or on a row of their own |
| `border-active` | Outlined, the line always shows |
| `border-on-active` | Outlined, the line shows while the card also has `active` |
| `border-on-hover` | Outlined, the line shows on hover and on keyboard focus |
| `mobile-active` | Phone layout at any width |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `disabled` | No reaction. The `disabled` attribute does the same |

## Variables

Set the variable on the card itself: on a parent it has no effect. A colour is three numbers, red green blue: `122 31 61`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-event-lite-height`<br>`$height` | Smallest height of the card, and so the size of the picture. In the phone layout, height of the picture | `160px` |
| `--card-event-lite-padding`<br>`$padding` | Padding, and the gap between the parts. Between two rows, two thirds of it | `24px` |
| `--card-event-lite-border-radius`<br>`$border-radius` | Corner of the card | `6px` |
| `--card-event-lite-border-width`<br>`$border-width` | Width of the line of an outlined card | `2px` |
| `--card-event-lite-duration`<br>`$duration` | Transition time | `var(--duration, 0.3s)` |
| `$threshold-mobile` | Window width up to which the phone layout is used | `600px` |
| `--card-event-lite-main-color` | Fill, or the line of an outlined card | `--main-color`, then `--surface` |
| `--card-event-lite-on-main-color` | Text on the fill | `--on-main-color`, then `--on-surface` |
| `--card-event-lite-active-main-color`<br>`--card-event-lite-active-on-main-color` | The same two when engaged | `--active-main-color` and `--active-on-main-color`, then the resting ones |
| `--card-event-lite-main-color-opacity`<br>`--card-event-lite-on-main-color-opacity` | Opacity of the fill and of the line; of the text | `1` |
| `--card-event-lite-active-main-color-opacity`<br>`--card-event-lite-active-on-main-color-opacity` | The same two when engaged | the resting opacity |
| `--card-event-lite-border-color` | Line of an outlined card, at rest and engaged | the main colour, then `--border-color`, then `--on-surface` |
| `--card-event-lite-border-color-opacity` | Opacity of that line | the main colour's, then `--border-color-opacity`, then `1` |
| `--card-event-lite-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/organisms/card-event-lite";
// Docs only: the row takes the room of the page, the phone layout that of a column.
.demo-live > .card-event-lite {
  width: 100%;

  &.mobile-active {
    max-width: 360px;
  }
}
</style>
