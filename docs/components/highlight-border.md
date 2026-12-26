---
component: highlight-border
description: Lines drawn along the edges of any element or component when it is engaged.
category: highlights
tags: [hover]
keywords: frame edge outline link
preview: highlight-border/highlight-border-frames-default#title
---

# Highlight Border

<Demo name="highlight-border/highlight-border-frames-default" min="12em" />

```vue-html
<UiHighlightBorder
    href="/studio"
    :reverse="['bottom', 'left']"
    animate="hover"
>
    Open studio
</UiHighlightBorder>
```

## Try it

<Playground of="UiHighlightBorder" />

## Effects

<Demo name="highlight-border/highlight-border-effects-default" min="12em" />

## On a filled element

On an element filled in its colour role add `invert`: the lines take the colour of its text.

<Demo name="highlight-border/highlight-border-invert-default" min="12em" />

## On a card

`as` takes one of our components too. It stays one element, and the component keeps its props, slots and events.

<Demo name="highlight-border/vue-card" />

## Custom

Colours that change are css of your own, on the four lines. Give people a way to stop them.

<Demo name="highlight-border/vue-custom" min="12em" />

## States

<Demo name="highlight-border/highlight-border-states-default" min="12em" />

On an element that is no button and no link, `disabled` is only a look: say it with `aria-disabled` too.

<Demo name="highlight-border/ours-disabled" />

## Use

Other elements, links, and our own components in `as`: [Effect wrappers](/guide/effects).

### You must

- Without `animate` the lines never show.
- The lines are straight: on an element with round corners, a pill button or a card, add `style="overflow: clip"`. Not on a card with a belt or a ribbon, which it would cut.
- On another component that draws its slot in an inner box the lines frame that box, and it warns: put the effect on an element around it.

### Good to know

- "Corners" is `:reverse="['bottom', 'left']"`, "Spiral" is `:reverse="['bottom', 'right']"`.
- On `UiCard` the lines frame the whole card. Without a picture they take 12px above the title: give it back with `contentAttrs`, as in the example.
- For an outline on `UiHighlightPopup` use its `outlined`.

<Api name="highlight-border" />

<style>
/* The box is seen at rest too. */
.page-highlight-border .demo-live > .highlight-border:not(.button, .card) {
    background-color: rgb(128 128 128 / 0.14);
}
</style>
