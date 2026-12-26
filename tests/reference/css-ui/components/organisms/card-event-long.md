---
pageClass: wide-page
aside: false
---

# Card Event Long
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge> <Badge type="info">Event</Badge>

The widest event card: date, picture, a text with its buttons, and icons at the far edge. For one short row pick [Card Event Lite](/components/organisms/card-event-lite).

<Demo name="organisms/card-event-long-season" wide knobs="height 140px 320px; padding 8px 40px; border-radius 0px 40px" />

Press "Phone width": under 700px of its own width, the card stacks by itself.

## Tonal

The quiet one, for a list of many events.

<Demo name="organisms/card-event-long-tonal" wide />

## Mobile mode

`card-event-long-mobile` keeps the stacked layout at any width.

<Demo name="organisms/card-event-long-mobile" wide />

## Use

```scss
@use "@guebbit/css-ui/atoms/button"; // for the buttons
@use "@guebbit/css-ui/organisms/card-event-long";
```

```html
<div class="card-event-long animate-on-hover">
    <time class="event-date" datetime="2027-09-03">
        <span>3</span> <span>Sep</span> <span>2027</span> <span>Fri</span>
    </time>
    <div class="card-media"><img src="planet.jpg" alt=""></div>
    <div class="card-content"><h3 class="card-title">The sound of planets</h3></div>
</div>
```

- The date is four `<span>`, in this order: day, month, year, weekday.
- It reacts only with one of the `animate-*` classes.
- A role on the card also reaches the buttons inside: give them their own, or `button-transparent`.
- The card is as wide as its parent. In a parent that shrinks to its content, give one of the two a width.
- With another height, set `$threshold-mobile` to about twice that height plus 300px.

## Classes

| Class | Description |
|:--|:--|
| `card-event-long` | The card |
| `event-date` | The date: four `<span>` |
| `card-media` | Box of the picture; the `<img>` inside covers it |
| `card-content` | The text, with its buttons at the bottom |
| `card-title` | Title |
| `card-subtitle` | Subtitle, muted |
| `card-actions` | Row of buttons |
| `card-section-end` | Moves the buttons to the end of the row |
| `card-section-absolute` | On a `card-actions`: a column of icons at the far edge of the card |
| `card-icon` | Icon, on an `svg` |
| `card-event-long-tonal` | The card on the surface, the date on a tint of the role |
| `card-event-long-mobile` | Mobile mode at any width |
| `mobile-active` | The older name of `card-event-long-mobile` |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `active` | State, with `animate-on-active` |
| `disabled` | No reaction. The `disabled` attribute does the same |

## Variables

Set the variable on the card itself: on a parent it has no effect. A colour is three numbers, red green blue: `122 31 61`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-event-long-height`<br>`$height` | Smallest height of the card; width of date and picture | `200px` |
| `--card-event-long-padding`<br>`$padding` | Padding of the text. The gaps follow it | `16px` |
| `--card-event-long-border-radius`<br>`$border-radius` | Corner of the card | `6px` |
| `--card-event-long-duration`<br>`$duration` | Transition time | `var(--duration, 0.3s)` |
| `$threshold-mobile` | Width of the card under which it stacks | `700px` |
| `--card-event-long-main-color` | Fill | `--main-color`, then `--surface` |
| `--card-event-long-on-main-color` | Text | `--on-main-color`, then `--on-surface` |
| `--card-event-long-active-main-color`<br>`--card-event-long-active-on-main-color` | The same two when engaged | `--active-main-color` and `--active-on-main-color`, then the resting ones |
| `--card-event-long-date-color`<br>`--card-event-long-on-date-color` | Date: fill and text | no fill, the text colour |
| `--card-event-long-title-color` | Title and subtitle | the text colour |
| `--card-event-long-icon-color` | Icons | the colour of the link around the icon |
| `--card-event-long-active-date-color`<br>`--card-event-long-active-on-date-color`<br>`--card-event-long-active-title-color`<br>`--card-event-long-active-icon-color` | The same parts when engaged | the resting colour |
| `--card-event-long-main-color-opacity`<br>`--card-event-long-on-main-color-opacity` | Opacity of the fill; of the text | `1` |
| `--card-event-long-active-main-color-opacity`<br>`--card-event-long-active-on-main-color-opacity` | The same two when engaged | the resting opacity |
| `--card-event-long-date-color-opacity`<br>`--card-event-long-on-date-color-opacity`<br>`--card-event-long-title-color-opacity`<br>`--card-event-long-icon-color-opacity` | Opacity of that colour | `1` |
| `--card-event-long-active-date-color-opacity`<br>`--card-event-long-active-on-date-color-opacity`<br>`--card-event-long-active-title-color-opacity`<br>`--card-event-long-active-icon-color-opacity` | The same when engaged | the resting opacity |
| `--card-event-long-border-width` | Border width | `--border-width`, then `0` |
| `--card-event-long-border-color` | Border | the role, then `--border-color` |
| `--card-event-long-border-color-opacity` | Opacity of that border | `1` |
| `--card-event-long-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/button/index.scss" as button;
@use "../src/components/organisms/card-event-long/index.scss" as card-event-long;

// Docs only: the stacked card at the width of a column.
.demo-live > .card-event-long-mobile {
  max-width: 400px;
}
</style>
