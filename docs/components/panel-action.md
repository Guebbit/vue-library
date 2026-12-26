---
component: panel-action
description: A title, a text and buttons on a picture, for the hero of a page or a banner.
category: panels
tags: [image]
keywords: hero banner call to action buttons picture
preview: panel-action/panel-action-regular-default#hero
pageClass: wide-page
aside: false
---

# Panel Action

<Demo name="panel-action/panel-action-regular-default" wide />

```vue-html
<UiPanelAction
    title="Sleep on the lake"
    text="Three wooden cabins on the water."
    overlay
    :image="{ src: '/lake.jpg', alt: '' }"
>
    <template #actions>
        <UiButton>Reserve</UiButton>
    </template>
</UiPanelAction>
```

For any other content on a picture, use [Panel](/components/panel).

## Try it

<Playground of="UiPanelAction" />

## Side actions

Without room beside the text, the buttons go under it.

<Demo name="panel-action/panel-action-side-actions-default" wide />

## Place

<Demo name="panel-action/panel-action-modes-default" min="24em" />

## Size from the media

With `sizeFromMedia` the picture sets the height. Keep the text short: a longer one runs out at the bottom.

<Demo name="panel-action/ours-size" min="19em" />

## Use

### You must

- For a quiet second button use `variant="transparent"`: it takes the panel's white. An outlined or plain button without a role takes the page's text colour, dark on a light page.
- An iframe in the slot `media` needs a `<div>` around it, and with `sizeFromMedia` the variable `aspect-ratio`.
- A video behind the text needs a way to stop it: see [Panel](/components/panel#media).

### Keyboard and screen readers

- Give `headingLevel` the level that follows the page's own headings.
- A `section` needs an `aria-label` to be a landmark.

### Good to know

- `color` goes on the panel and colours the buttons inside, never the panel.
- The content sets the height. For a taller panel set a `min-height`.
- On right-to-left pages `left` and `right` change places.

<Api name="panel-action" />

<style>
.page-panel-action .demo-live > .panel-action {
    width: 100%;
}
</style>
