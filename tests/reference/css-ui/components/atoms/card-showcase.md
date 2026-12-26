# Card Showcase
<Badge type="warning">Card guide</Badge>

What one [Card](/components/atoms/card) can become with its classes and variables alone.

<Demo name="atoms/card-showcase" min="17em" />

## Own colours

<Demo name="atoms/card-simple-variants-simple" />

## With your own CSS

A few rules on a class of yours, and an effect from [Highlight Rollup](/components/atoms/highlight-rollup). Hover it.

<Demo name="atoms/card-simple-variants-glossy-hover-card" />

::: details The CSS
<<< @/examples/atoms/card-simple-variants-glossy-hover-card.scss
:::

<Demo name="atoms/card-simple-variants-highlighted-title" />

::: details The CSS
<<< @/examples/atoms/card-simple-variants-highlighted-title.scss
:::

<Demo name="atoms/card-simple-variants-business-card" />

::: details The CSS
<<< @/examples/atoms/card-simple-variants-business-card.scss
:::

## Use

```scss
@use "@guebbit/css-ui/atoms/card";
```

- Set the variables in the card's `style`, or on a class of yours beside `card`.
- Change a colour together with its partner: `--card-main-color` with `--card-on-main-color`.

## Related

- [Card](/components/atoms/card), with all classes and variables
- [Card Variants](/components/atoms/card-variants): fills, shadows and borders
- [Card Media & Icons](/components/atoms/card-media-icons): pictures, videos, icons, alerts

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/atoms/card";
@use "../src/components/atoms/highlight-rollup";

<!--@include: ../../examples/atoms/card-simple-variants-glossy-hover-card.scss -->
<!--@include: ../../examples/atoms/card-simple-variants-highlighted-title.scss -->
<!--@include: ../../examples/atoms/card-simple-variants-business-card.scss -->

// Docs only: the coloured shadow stays inside the frame.
.demo-live:has(> .custom-advanced-1) {
  padding: 8px 0 40px;
}

.demo-live > .custom-advanced-2,
.demo-live > .custom-advanced-3 {
  width: 300px;
}
</style>
