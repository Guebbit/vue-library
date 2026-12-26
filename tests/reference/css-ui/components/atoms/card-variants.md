# Card Variants
<Badge type="warning">Card guide</Badge>

The looks of [Card](/components/atoms/card): its fills, shadows and borders.

## Tonal

The quiet card, for a note or for a long grid.

<Demo name="atoms/card-tonal" min="17em" knobs="tonal-opacity 0% 24%; padding 8px 48px" />

## Fill and shadow

<Demo name="atoms/card-variants" only="outlined,plain,flat,elevated,rounded,monoline" min="17em" knobs="border-width 2px 20px; padding 8px 48px" />

`plain-flat` looks the same as `plain`: a plain card has no shadow.

## Over a picture

<Demo name="atoms/card-variants" only="blurred,overlay" min="17em" knobs="overlay-opacity 0 1" />

## States

`push-down` moves the engaged card down. With `disabled` nothing reacts.

<Demo name="atoms/card-variants" only="link,push-down,disabled" min="17em" />

## Borders

<Demo name="atoms/card-borders" min="17em" knobs="border-width 1px 24px" />

## Use

- `card-outlined` and `card-plain` write their title in the role colour. On a light page a pale role is hard to read: take `card-tonal`.
- `card-blurred` works only together with `card-transparent`, `card-outlined` or `card-plain`.
- With `card-overlay` the text is white in every theme.

## Related

- [Card](/components/atoms/card), with all classes and variables
- [Card Media & Icons](/components/atoms/card-media-icons): pictures, videos, icons, alerts
- [Card Showcase](/components/atoms/card-showcase): finished cards

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/atoms/card";
</style>
