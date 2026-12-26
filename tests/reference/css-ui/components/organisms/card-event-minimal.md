# Card Event Minimal
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge> <Badge type="info">Event</Badge>

The smallest event card: a date, a title and an action. For a programme with many rows. With a picture, pick [Card Event Lite](/components/organisms/card-event-lite).

<Demo name="organisms/card-event-minimal-programme" wide knobs="padding 0px 32px; border-width 0px 12px" />

Press "Phone width": without room for one row, title and action go under the date.

## Line

A `border-*` class shows the line below the card always, or only in that state.

<Demo name="organisms/card-event-minimal-border" wide />

## Stacked

`mobile-active` puts the parts one above the other at any width.

<Demo name="organisms/card-event-minimal-mobile" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button"; // for the buttons
@use "@guebbit/css-ui/organisms/card-event-minimal";
```

```html
<div class="card-event-minimal animate-on-hover">
    <time class="event-date" datetime="2027-08-14">
        <span>14</span> <span>Sat</span> <span>Aug</span>
    </time>
    <h3 class="event-title">Night sailing</h3>
    <button type="button" class="button">Tickets</button>
</div>
```

- The date is three children, in this order: day, weekday, month.
- With no role the card has no fill: its text is the page's `--on-surface`.
- It reacts only with one of the `animate-*` classes: the active colour of the role, and the line below.
- A role on the card also reaches the button inside. Give it its own, such as `use-surface`.
- With no button inside, the whole card may be an `<a href>`.

## Classes

| Class | Description |
|:--|:--|
| `card-event-minimal` | The card |
| `event-date` | The date: three children |
| `event-title` | The title |
| `border-active` | The line always shows |
| `border-on-active` | The line shows while the card also has `active` |
| `border-on-hover` | The line shows on hover and on keyboard focus |
| `mobile-active` | The parts one above the other, centred, at any width |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `disabled` | No reaction. The `disabled` attribute does the same |

## Variables

Set the variable on the card itself: on a parent it has no effect. A colour is three numbers, red green blue: `122 31 61`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-event-minimal-padding`<br>`$padding` | Padding above and below. Twice it at the sides and between the parts | `8px` |
| `--card-event-minimal-border-width`<br>`$border-width` | Width of the line below the card | `2px` |
| `--card-event-minimal-duration`<br>`$duration` | Transition time | `var(--duration, 0.3s)` |
| `--card-event-minimal-main-color` | Fill | `--main-color`, then no fill |
| `--card-event-minimal-on-main-color` | Text on the fill | `--on-main-color`, then `--on-surface` |
| `--card-event-minimal-active-main-color`<br>`--card-event-minimal-active-on-main-color` | The same two when engaged | `--active-main-color` and `--active-on-main-color`, then the resting ones |
| `--card-event-minimal-main-color-opacity`<br>`--card-event-minimal-on-main-color-opacity` | Opacity of the fill; of the text | `1` |
| `--card-event-minimal-active-main-color-opacity`<br>`--card-event-minimal-active-on-main-color-opacity` | The same two when engaged | the resting opacity |
| `--card-event-minimal-border-color` | The line below the card | the card's text colour |
| `--card-event-minimal-border-color-opacity` | Opacity of that line, when its colour is set | `1` |
| `--card-event-minimal-border-radius` | Corner of the card | `--border-radius`, then none |
| `--card-event-minimal-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/organisms/card-event-minimal";
</style>
