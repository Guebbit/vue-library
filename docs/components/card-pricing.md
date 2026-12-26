---
component: card-pricing
description: 'A card for the plans of a price page: a name, a price, what is included and a button at the foot.'
category: cards
tags: [hover]
keywords: plan price tier subscription offer currency
preview: card-pricing/card-pricing-plans-default#plans
pageClass: wide-page
aside: false
---

# Card Pricing

<Demo name="card-pricing/card-pricing-plans-default" wide />

```vue-html
<UiCardPricing
    title="Team"
    :price="29"
    currency="EUR"
    period="/ month"
    :features="['25 people', 'Shared calendars']"
>
    <template #actions><UiButton>Choose Team</UiButton></template>
</UiCardPricing>
```

```vue-html
<UiCardPricingGroup>
    <UiCardPricing title="Starter" :price="0" currency="EUR" />
    <UiCardPricing featured title="Team" :price="29" currency="EUR" />
</UiCardPricingGroup>
```

In a `UiCardPricingGroup` the names, prices, lists and buttons of a row stand level.

## Try it

### UiCardPricing

<Playground of="UiCardPricing" />

### UiCardPricingGroup

<Playground of="UiCardPricingGroup" />

## With a header

With `title-placement="header"` the name is a band in the colour of the plan.

<Demo name="card-pricing/card-pricing-header-default" wide />

## One offer

`layout="wide"` lies down, with the price in a tinted box.

<Demo name="card-pricing/card-pricing-wide-default" wide />

## Over a picture

`variant="transparent"` with `blurred`: the plan as a centred poster. The page's `--shadow-color` gives its shadow a colour.

<Demo name="card-pricing/card-pricing-custom-default" />

## Prices

A number is written by the language of `locale`; a text is drawn as you write it.

<Demo name="card-pricing/vue-prices" min="16em" no-role />

## Features

The slot `feature` draws one line. Where it draws nothing, the plain text stays.

<Demo name="card-pricing/vue-features" min="16em" />

## Looks

<Demo name="card-pricing/ours-looks" min="16em" />

## Borders

<Demo name="card-pricing/ours-borders" wide no-role />

## States

<Demo name="card-pricing/ours-states" min="16em" />

## Note and footer

<Demo name="card-pricing/ours-note-footer" wide />

## Use

### You must

- Write `:price="29"` for a number and `price="Ask us"` for a text. `price="29"` is a text too: with `EUR` it reads "EUR 29".
- Give the buttons of quiet plans `variant="tonal"`, so the `featured` plan has the strong button. In a wide plan write a filled one: `tonal` has the tint of the price box and is not seen on it.
- Leave room above a `badge`: it stands half out of the plan.
- Disable the button of a `disabled` plan too: the prop only changes the look.
- Put only plans in the group, as its direct children.

### Keyboard and screen readers

- A plan is no stop for Tab, its buttons are. With `animate="hover"` the plan answers while one of them has the focus.
- A screen reader reads the badge right before the name, or right after it under a band. The price is read in the order drawn: "€ 29 / month".
- Give `headingLevel` the level that follows the page's own headings.
- Write `lang` on the plan when `locale` is not the language of the page.

### Good to know

- Pass the `locale` of your app: the plan never reads the browser's, so server and browser write the same price. For `fr-CH` from 1 000 up they may differ: give a ready text there.
- On a page from a server the price changes in some languages when it wakes up: [Server rendering](/guide/server#the-same-text-on-both-sides).
- In one group give every plan a band or none, or the names are not level.
- A long price wraps: give it a smaller `price-size`.
- A wide plan in a group keeps every column the row has room for, also an empty one. With three plans over it, set `group-min` to `max(15em, 26%)`.
- Over a picture, paint the place yourself. On a dark one set a dark `--surface` and a light `--on-surface` around the plan.
- A plan reacts only with `animate`.

<Api name="card-pricing" />

<style>
/* The badge stands out of the plan. */
.page-card-pricing .demo-live > .card-pricing-group,
.page-card-pricing .demo-live:has(> .card-pricing > * > .card-pricing-label) {
    padding-top: 8px;
}

/* The poster hangs on a dark picture, which gives it its colours. */
.page-card-pricing .demo-live > .card-transparent {
    max-width: 400px;
}

.page-card-pricing .demo-live:has(> .card-blurred) {
    --surface: 24 20 48;
    --on-surface: 255 255 255;
    padding: 48px 24px;
    border-radius: 12px;
    background: #1b1440 url('/art/panel-strips-night.svg') center / cover;
    color: #fff;
}
</style>
