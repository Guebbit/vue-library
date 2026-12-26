# Card Media & Icons
<Badge type="warning">Card guide</Badge>

Pictures, videos, icons and alerts in a [Card](/components/atoms/card).

## Media zoom

The picture grows inside its box while the card is engaged.

<Demo name="atoms/card-media-zoom" min="17em" knobs="duration 0.1s 3s; overlay-opacity 0 1" />

## Images

<Demo name="atoms/card-media" only="default,default-bottom,left-image,right-image,rounded,mix" min="17em" knobs="divider-height 0px 12px; padding 8px 48px" />

## Behind the text

<Demo name="atoms/card-media" only="background,background-hover,image-hover" min="17em" knobs="overlay-opacity 0 1" />

## Video

<Demo name="atoms/card-media" only="video,video-background" min="17em" />

## Icons

<Demo name="atoms/card-icons" wide />

## Alerts

An icon in a column of its own, on any side.

<Demo name="atoms/card-alert" only="alert-top,alert-bottom,alert-left,alert-right,alert-centered" min="17em" knobs="alert-size 0.8em 4em" />

The same from a header or a footer, with `card-direction-row`.

<Demo name="atoms/card-alert" only="left-icon,right-icon,right-icon-centered,top-center-icon,bottom-right-icon,background,some-customization" wide />

## Use

- `--image-aspect-ratio` sets the shape of a picture: a ratio (`3 / 1`) on `img.card-media`, a percentage (`33%`) on a `div.card-media`.
- For the zoom and for `show-on-active`, put the pictures inside a `div.card-media`, or use `card-background`.
- `card-divider` is invisible until `--card-divider-color` is set.
- `card-section-absolute` lies over the corner of the card and takes no room. Keep the text beside it short, or give that section a `padding-inline-end`.
- An icon that only decorates needs `aria-hidden="true"`, a picture that only decorates `alt=""`.

## Related

- [Card](/components/atoms/card), with all classes and variables
- [Card Variants](/components/atoms/card-variants): fills, shadows and borders
- [Card Showcase](/components/atoms/card-showcase): finished cards

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/atoms/card";

// Docs only: the examples leave the divider without a colour.
.demo-live .card-divider {
  --card-divider-color: var(--on-surface);
  --card-divider-color-opacity: 0.3;
}
</style>
