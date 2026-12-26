---
title: Effect wrappers
order: 50
---

# Effect wrappers

Highlight Line, Border, Popup and Rollup put an effect on an element. They draw no box around it: they are that element.

## Choose the element

`as` takes a tag or one of our components.

```vue-html
<UiHighlightLine as="button" position="bottom" animate="hover">
    More
</UiHighlightLine>
<UiHighlightBorder :as="UiCard" title="Koi" animate="hover" />
```

- With `href` or `to` it is a link, without any `as`.
- `target`, `rel` and `download` need `as="a"` beside `href`, and `type` needs `as="button"`: the types follow the tag.
- With the resolver, import the component you give to `as` by hand, and its css with it: see [Loading components](/guide/resolver).

## Keyboard

Use a link, `as="button"` or one of our components: a `<div>` or a `<span>` takes no focus, so the keyboard never sees the effect.

On an element that is no button and no link, `disabled` is only a look: write `aria-disabled="true"` too.

## Around one of our components

- It stays one element, and the component keeps its props, slots and events.
- `color`, `animate`, `active`, `disabled`, `current`, `href` and `to` go to a component that has them, so a wrapped `UiButton` that is `disabled` is really disabled.
- `vars` and `as` belong to the effect. The css variables of the component go in `style`, by their full name: `style="--card-padding: 8px"`.
- A template `ref` gives the effect. Its `$el` is the element, but what the component exposes is not reached.
- Inside `as` a component forgets the type of its items or of its `v-model`. Where that matters, put the effect on an element around the component.
- An effect does not go on another effect, nor on `UiButtonExpressive`: they draw with the same pseudo-elements.
- For the same reason not on `UiPanelAurora`, `UiProgressCircularCss`, `UiPanelBentoTile` or a `UiTypographySpecialTitle` with `line`: put the effect on an element around it. Only `UiHighlightBorder` goes on the first three.
