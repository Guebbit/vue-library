# List Opening Hours
<Badge type="tip">Molecule</Badge> <Badge type="info">lists</Badge>

A week of opening hours: a [List](/components/atoms/list) with a stripe behind each row. Today is green and bold, a closed day is red.

<Demo name="molecules/list-opening-hours-regular" only="default" wide knobs="padding 0em 1.2em; margin 0em 1em; duration 0.1s 2s" />

## States

<Demo name="molecules/list-opening-hours-regular" only="states,disabled" min="17em" />

## Narrow column

The day wraps first, then the hours go under it.

<Demo name="molecules/list-opening-hours-narrow" wide />

## Infinite

The stripes run to both edges of the window, here of the frame.

<Demo name="molecules/list-opening-hours-infinite" wide />

## Use

```scss
@use "@guebbit/css-ui/molecules/list-opening-hours";
```

```html
<ul class="list-opening-hours animate-on-hover">
    <li class="today" aria-current="date"><span>Sunday</span><span>9.00 - 23.30</span></li>
    <li class="closed"><span>Monday</span><span>Closed</span></li>
</ul>
```

- Each row holds two elements: the day and its hours.
- Give today's row `aria-current="date"` too, for a screen reader.
- Write that a closed day is closed: its colour alone does not say it.
- The rows react only with one of the `animate-*` classes.
- A parent with `overflow: hidden` cuts the stripes of `background-infinite` at its edge.

## Classes

The classes `icon`, `horizontal-list`, `with-shadow` and `spring-list` of [List](/components/atoms/list) work here too.

| Class | Description |
|:--|:--|
| `list-opening-hours` | The list, on a `<ul>` |
| `today` | On a row: today's stripe and bold text |
| `closed` | On a row: the stripe of a closed day |
| `background-infinite` | The stripes run to both edges of the window |
| `animate-on-hover` | On the list: a row is engaged on hover and on keyboard focus |
| `animate-on-active` | On the list: a row is engaged while it has `active` |
| `animate-active` | On the list: every row is engaged. On a row: that row |
| `disabled` | On a row: dimmed, no reaction |

## Variables

Set a `--list-opening-hours-*` variable on the list: its rows read it.

| Variable | What it does | Default |
|:--|:--|:--|
| `--list-opening-hours-padding`<br>`$padding` | Padding of a row: 1.5 times this above and below, 2.5 times at the sides | `0.4em` |
| `--list-opening-hours-margin`<br>`$margin` | Margin of a row | `0` |
| `--list-opening-hours-duration`<br>`$duration` | Time of every change. The setting is the library-wide one | `var(--duration, 0.3s)` |
| `--list-opening-hours-success-color`<br>`$success-color` | Stripe of today's row | `--success-color`, then `25 135 84` |
| `--list-opening-hours-error-color`<br>`$error-color` | Stripe of a closed row | `--error-color`, then `220 53 69` |
| `--list-opening-hours-main-color` | Stripe of an ordinary row | `--main-color`, then `--on-surface` |
| `--list-opening-hours-active-main-color` | Stripe of an engaged ordinary row | `--active-main-color`, then the resting colour |
| `--list-opening-hours-border-radius` | Corner radius of a row | `--border-radius`, then none |
| `--list-opening-hours-border-width` | Border width of a row | `--border-width`, then `0` |
| `--list-opening-hours-border-color` | Border colour of a row | the role colour, then `--border-color`, then the text colour |
| `--list-opening-hours-border-color-opacity` | Opacity of the border | the opacity of the role colour, then `1` |
| `--list-opening-hours-main-color-opacity` | Opacity of an icon, and of a border in the role colour | `1` |
| `--list-opening-hours-active-main-color-opacity` | Opacity of an icon in an engaged row | the resting opacity |
| `--list-opening-hours-active-shadow-color` | Shadow colour of an engaged row of `with-shadow` | `--active-shadow-color`, then the resting `--shadow-color` |
| `--list-opening-hours-row-ink`, `--list-opening-hours-row-side` | Private: written by the list | — |

<style lang="scss">
@use "../src/components/molecules/list-opening-hours/index.scss";

// Docs only: the sliders start at the defaults.
.demo-live > .list-opening-hours {
    --list-opening-hours-margin: 0em;

    width: 24em;
    margin: 0;
}

.demo-live:has(> .list-opening-hours) {
    align-items: flex-start;
}

// The frame of the example stands for the window.
.demo:has(.background-infinite) {
    overflow: clip;
}
</style>
