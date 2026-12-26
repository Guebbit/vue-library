---
pageClass: wide-page
aside: false
---

# Card Pricing
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge>

A [Card](/components/atoms/card) for the plans of a price page: a name, a price, what is included and a button at the foot. The plan to point out is filled with the role.

<Demo name="organisms/card-pricing-plans" wide knobs="price-size 2em 5em; padding 12px 40px; border-radius 0px 32px" />

Inside `card-pricing-group` the names, prices, lists and buttons of a row stand level.

## With a header

A `card-header` is a band in the plan's colour. `--card-pricing-header-color` and `--card-pricing-on-header-color` give it others.

<Demo name="organisms/card-pricing-header" wide />

## One offer

`card-pricing-wide` lies down, with the price in a tinted box.

<Demo name="organisms/card-pricing-wide" wide />

## Over a picture

`card-transparent` with `card-blurred`: the plan as a poster, centred, with a shadow in the colour of `--shadow-color`.

<Demo name="organisms/card-pricing-custom" />

## Use

```scss
@use "@guebbit/css-ui/atoms/button";
@use "@guebbit/css-ui/organisms/card-pricing";
```

```html
<div class="card-pricing-group">
    <div class="card-pricing card-pricing-featured animate-on-hover">
        <div class="card-content">
            <span class="card-pricing-label">Most popular</span>
            <h3 class="card-title">Team</h3>
            <div class="card-price">
                <span class="card-currency">€</span>
                29
                <span class="card-period">/ month</span>
            </div>
        </div>
        <ul class="card-pricing-features">
            <li>25 people</li>
        </ul>
        <div class="card-actions">
            <button type="button" class="button">Choose</button>
        </div>
    </div>
</div>
```

- A plan in a group holds these parts only, in this order: `card-header`, one or two `card-content`, `card-pricing-features`, `card-actions`, `card-footer`. Each one is optional.
- A button in `card-actions` takes the plan's accent as its role. Give the quiet plans `button-tonal`, so the featured plan has the strong button.
- The label stands half out of the card: leave room above it. Write it inside the first `card-content`.
- A wide plan in the group keeps every column the row has room for, also an empty one. With three plans over it, set `--card-pricing-group-min: max(15em, 26%)` on the group.
- Over a dark picture, set `--surface` and `--on-surface` to dark ones around the card.
- A long price wraps: give it a smaller `--card-pricing-price-size`. The card reacts only with one of the `animate-*` classes.

## Classes

Every other class of [Card](/components/atoms/card#classes) works too, except `card-tonal` and `card-media-zoom`.

| Class | Description |
|:--|:--|
| `card-pricing` | A plan: the page's surface in a thin line, the role as accent. It needs no `card` class |
| `card-pricing-featured` | The plan to point out: filled with the role, or with the page's text colour, and raised |
| `card-pricing-wide` | One offer, lying down: text, features and `card-pricing-aside` side by side, under each other when narrow |
| `card-pricing-group` | The row of plans, around the cards. Columns that wrap, with the parts of the plans level. A wide plan takes a whole row |
| `card-pricing-label` | A word on the upper edge: "Most popular" |
| `card-pricing-features` | The list of what is included, a `<ul>`. Each `<li>` gets a tick |
| `card-pricing-aside` | The price box of a wide plan: `card-price`, `card-actions` and a `card-subtitle` |
| `card-title` | The name of the plan |
| `card-subtitle` | A muted line: under the title, or under the buttons in `card-actions` |
| `card-price` | The price |
| `card-currency` | The currency, before or after the figure |
| `card-period` | The period beside the figure, or under it in a narrow card |
| `card-content` | A block of text: the first holds the title and the price |
| `card-actions` | The buttons, at the foot, as wide as the card |
| `card-header` | Band at the top, in the plan's colour. Optional |
| `card-footer` | Small section at the bottom. Optional |
| `card-elevated` | Higher shadow |
| `card-rounded` | Rounder corners |
| `card-transparent` | The poster: no fill, centred, large type, text in the colour of the place around it |
| `card-blurred` | Blurs what is behind a transparent card, under a veil of the page's surface |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `disabled` | The card does not react. The `disabled` attribute does the same |

## Variables

Set a size on the card itself. A colour also works from a parent. It is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-pricing-price-size`<br>`$price-size` | Font size of the price | `3em`; `5em` on the poster |
| `--card-pricing-price-color` | The price | the text colour |
| `--card-pricing-active-price-color` | The price of the engaged card | the resting one |
| `--card-pricing-price-color-opacity`, `--card-pricing-active-price-color-opacity` | Opacity of the two | `1` |
| `--card-pricing-group-gap`<br>`$group-gap` | Space between two plans. Set it on the group | `24px` |
| `--card-pricing-group-min`<br>`$group-min` | The narrowest a plan gets before the row wraps. Set it on the group | `15em` |
| `--card-pricing-padding`<br>`$padding` | Padding at the card's edge; half of it between two parts | `24px` |
| `--card-pricing-border-radius`<br>`$border-radius` | Corner radius | `6px` |
| `--card-pricing-rounded-border-radius`<br>`$rounded-border-radius` | Corner radius of `card-rounded` | `30px` |
| `--card-pricing-image-border-radius`<br>`$image-border-radius` | Corner radius of media, and of the first and last part | the card's |
| `--card-pricing-border-width`<br>`$border-width` | Width of the `border-*` classes. `card-outlined` takes half of it | `6px` |
| `--card-pricing-duration`<br>`$duration` | Time of every transition | `var(--duration, 0.3s)` |
| `--card-pricing-image-aspect-ratio`<br>`$image-aspect-ratio` | Shape of a `card-media`: a ratio on an `<img>`, a percentage on a `<div>` | `--image-aspect-ratio` |
| `--card-pricing-divider-height`<br>`$divider-height` | Height of a `card-divider` | `2px` |
| `--card-pricing-alert-size`<br>`$alert-size` | Font size of a `card-alert` | `1.5em` |
| `--card-pricing-overlay-opacity`<br>`$overlay-opacity` | Opacity of a `card-overlay` | `0.75` |
| `--card-pricing-active-overlay-opacity`<br>`$active-overlay-opacity` | The same, engaged | `null`: the resting opacity |
| `--card-pricing-margin` | Outer margin | `--margin`, then none |
| `--card-pricing-main-color` | The accent of a plan: ticks, label, price box, the button's role. The fill of the featured plan | `--main-color`, then `--on-surface` |
| `--card-pricing-on-main-color` | What is written on the accent. The text of the featured plan | `--on-main-color`, then `--surface` |
| `--card-pricing-active-main-color` | The engaged accent, and the line of the engaged plan. The engaged fill of the featured plan | `--active-main-color`, then the resting one; the featured fill then takes 8 % of its text colour |
| `--card-pricing-active-on-main-color` | The partner of the engaged accent | `--active-on-main-color`, then the resting one |
| `--card-pricing-main-color-opacity`, `--card-pricing-on-main-color-opacity` | Opacity of the featured plan's fill and text | `1` |
| `--card-pricing-active-main-color-opacity`, `--card-pricing-active-on-main-color-opacity` | The same, engaged | the resting opacity |
| `--card-pricing-border-color` | The line around a plan at rest | `--border-color`, then 16 % of the text colour |
| `--card-pricing-border-color-opacity` | Opacity of the border of `card-outlined` | `1` |
| `--card-pricing-header-color`, `--card-pricing-on-header-color`, `--card-pricing-active-header-color`, `--card-pricing-active-on-header-color`, `--card-pricing-footer-color`, `--card-pricing-on-footer-color`, `--card-pricing-active-footer-color`, `--card-pricing-active-on-footer-color` | A header or footer: fill and text, at rest and engaged | as in Card |
| `--card-pricing-title-color`, `--card-pricing-active-title-color`, `--card-pricing-icon-color`, `--card-pricing-active-icon-color`, `--card-pricing-divider-color`, `--card-pricing-active-divider-color` | Title, icons and divider, at rest and engaged | as in Card |
| `--card-pricing-overlay-color`, `--card-pricing-on-overlay-color`, `--card-pricing-active-overlay-color`, `--card-pricing-active-on-overlay-color` | Overlay and the text on it, at rest and engaged | as in Card |
| `--card-pricing-header-color-opacity`, `--card-pricing-on-header-color-opacity`, `--card-pricing-active-header-color-opacity`, `--card-pricing-active-on-header-color-opacity`, `--card-pricing-footer-color-opacity`, `--card-pricing-on-footer-color-opacity`, `--card-pricing-active-footer-color-opacity`, `--card-pricing-active-on-footer-color-opacity`, `--card-pricing-title-color-opacity`, `--card-pricing-active-title-color-opacity`, `--card-pricing-icon-color-opacity`, `--card-pricing-active-icon-color-opacity`, `--card-pricing-divider-color-opacity`, `--card-pricing-active-divider-color-opacity`, `--card-pricing-overlay-color-opacity`, `--card-pricing-on-overlay-color-opacity`, `--card-pricing-active-overlay-color-opacity`, `--card-pricing-active-on-overlay-color-opacity` | Opacity of each colour above | as in Card |
| `--card-pricing-label-ink`, `--card-pricing-engaged-fill`, `--card-pricing-edge`, `--card-pricing-fill`, `--card-pricing-ink`, `--card-pricing-accent`, `--card-pricing-on-accent` | Private: the card writes them | |

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/organisms/card-pricing";

// Docs only: the label stands out of the card, and the picture gives its colours.
.demo-live > .card-pricing-group {
  padding-top: 8px;
}

.demo-live > .card-transparent {
  max-width: 400px;
}

.demo-live:has(> .card-blurred) {
  --surface: 24 20 48;
  --on-surface: 255 255 255;
  padding: 48px 24px;
  border-radius: 12px;
  background: #1b1440 url("/art/panel-strips-night.svg") center / cover;
  color: #fff;
}
</style>
