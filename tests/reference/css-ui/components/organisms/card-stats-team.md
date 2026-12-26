# Card Stats Team
<Badge type="warning">Recipe, no component</Badge>

A card with a belt and a row of figures: [Card](/components/atoms/card), [Highlight Belt](/components/atoms/highlight-belt) and [Text](/components/atoms/text) put together.

<Demo name="organisms/card-stats-team-regular" />

## Use

```scss
@use "@guebbit/css-ui/atoms/card";
@use "@guebbit/css-ui/atoms/highlight-belt" with ($size: 60px);
@use "@guebbit/css-ui/atoms/text";
```

- There is nothing to import under the name of this page.
- Card and belt each need the role class.
- For the classes and variables, see the pages of the three components.

<style lang="scss">
@use "../src/components/atoms/card";
@use "../src/components/atoms/highlight-belt" with ($size: 60px);
@use "../src/components/atoms/text";

// Docs only: a card is as wide as its place.
.demo-live > .card {
  width: 400px;
}

// The belt is wider than the card: on a phone it stays inside the frame.
.demo-live {
  padding: 0 16px;
}
</style>
