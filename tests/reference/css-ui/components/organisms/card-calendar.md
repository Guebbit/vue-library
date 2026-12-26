# Card Calendar
<Badge type="tip">Organism</Badge> <Badge type="info">Card</Badge>

A date as a tear-off calendar leaf. Without the head it is a small date badge.

<Demo name="organisms/card-calendar-regular" knobs="border-radius 0px 60px; padding 0.2em 1.5em" />

## Sizes

Everything is in `em`: the `font-size` of the card scales it.

<Demo name="organisms/card-calendar-sizes" min="10em" />

## In a list

<Demo name="organisms/card-calendar-list" />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-calendar";
```

```html
<div class="card-calendar">
    <header class="calendar-head">May <small>2027</small></header>
    <time class="calendar-body" datetime="2027-05-27">
        <div>Thursday</div>
        <div class="calendar-info-day">27</div>
    </time>
</div>
```

- Set the role on the card. Body and clips are tints of it over the page's `--surface`.
- With no role the head is the page turned round: `--on-surface` as fill, `--surface` as text.
- It reacts only with one of the `animate-*` classes. As a link, or with a `tabindex`, the keyboard engages it too.

## Classes

| Class | Description |
|:--|:--|
| `card-calendar` | The card |
| `calendar-head` | Month, in bold, and year in a `<small>`. Optional |
| `calendar-body` | Weekday, day and time |
| `calendar-info-day` | The day number, large |
| `calendar-info-time` | The time: one `<span>` for the hours, one for the minutes, the colon is added. On a `<small>` it is dimmed |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `disabled` | No reaction. The `disabled` attribute does the same |

## Variables

Set the variable on the card itself: on a parent it has no effect. The main colours are three numbers, red green blue: `122 31 61`. Body and clips take any CSS colour.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-calendar-padding`<br>`$padding` | Padding of the body. The head has three times it at the sides | `0.75em` |
| `--card-calendar-border-radius`<br>`$border-radius` | Corner of the card | `12px` |
| `--card-calendar-duration`<br>`$duration` | Transition time | `var(--duration, 0.3s)` |
| `--card-calendar-main-color` | Fill of the head | `--main-color`, then `--on-surface` |
| `--card-calendar-on-main-color` | Text of the head | `--on-main-color`, then `--surface` |
| `--card-calendar-active-main-color`<br>`--card-calendar-active-on-main-color` | The same two when engaged | `--active-main-color` and `--active-on-main-color`, then the resting ones |
| `--card-calendar-body-color` | Fill of the body | 20% of the head's fill over `--surface` |
| `--card-calendar-on-body-color` | Text of the body | `--on-surface` |
| `--card-calendar-clip-color` | The two clips | 60% of the head's fill over `--surface` |
| `--card-calendar-active-body-color`<br>`--card-calendar-active-clip-color` | Body and clips when engaged | the resting colour if you set one, then the tint of the engaged head |
| `--card-calendar-main-color-opacity`<br>`--card-calendar-on-main-color-opacity` | Opacity of the head; of its text | `1` |
| `--card-calendar-active-main-color-opacity`<br>`--card-calendar-active-on-main-color-opacity` | The same two when engaged | the resting opacity |
| `--card-calendar-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/organisms/card-calendar/index.scss";
</style>
