---
component: highlight-corner-ribbon
description: A band of text across one corner of a card or a picture, folded behind its edges.
category: highlights
tags: []
keywords: badge label sale
preview: highlight-corner-ribbon/highlight-corner-ribbon-pictures-default#new
---

# Highlight Corner Ribbon

<Demo name="highlight-corner-ribbon/highlight-corner-ribbon-pictures-default" min="12em" />

```vue-html
<UiCard title="Koi">
    <template #root>
        <UiHighlightCornerRibbon corner="top-right" size="sm">
            New
        </UiHighlightCornerRibbon>
    </template>
</UiCard>
```

## Try it

<Playground of="UiHighlightCornerRibbon" />

## Corners

<Demo name="highlight-corner-ribbon/highlight-corner-ribbon-default" wide />

## Small

<Demo name="highlight-corner-ribbon/highlight-corner-ribbon-sm-default" wide />

## In a card

<Demo name="highlight-corner-ribbon/vue-card" min="17em" />

## Use

### You must

- The element around it needs `position: relative` and no `overflow: hidden`: the ribbon stands 5px out of it. `UiCard` has the position; the ribbon goes in its slot `root`.
- Keep the text to about 15 letters; a longer one is cut at both ends. Text mixed with elements goes in one element of your own.
- Keep the corner free: the ribbon lies over what is there. On a filled card give it another `color` than the card's.
- No ribbon in a card wrapped by `UiHighlightRollup`, or by `UiHighlightPopup` with `motion="slide"` or `"drop"`: all of them hide what leaves the card.

### Good to know

- In a card without a picture the ribbon takes 12px from the space above the title and rounds its own upper corners: give the card `contentAttrs` with `padding-top: var(--card-padding)` and the ribbon `style="border-radius: 0"`, as in the example.
- css-ui's `$sm-size`, `$sm-height`, `$sm-font-size` and `$sm-padding` can be set in Sass only.

<Api name="highlight-corner-ribbon" />
