---
component: panel-bento
description: A grid of tiles of unequal size, one of them dominant, for a feature overview.
category: panels
tags: [new, hover, image]
keywords: features grid tiles benefits overview
preview: panel-bento/panel-bento-regular-default#overview
pageClass: wide-page
aside: false
---

# Panel Bento

<Demo name="panel-bento/panel-bento-regular-default" wide />

From three to eight tiles close the grid without a hole. The tile under the pointer, or with the focus, lights up and plays its scene once, and the others step back.

```vue-html
<UiPanelBento animate="hover">
    <UiPanelBentoTile href="/reports" title="The whole week">
        <template #media><UiPanelBentoScene kind="line" /></template>
    </UiPanelBentoTile>
    <UiPanelBentoTile href="/sync" title="Always in step" />
    <UiPanelBentoTile href="/rules" title="Quiet by default" />
</UiPanelBento>
```

## Try it

### UiPanelBento

<Playground of="UiPanelBento" />

### UiPanelBentoTile

<Playground of="UiPanelBentoTile" />

### UiPanelBentoScene

<Playground of="UiPanelBentoScene" />

## Variants

<Demo name="panel-bento/panel-bento-variants-default" wide />

## Layout

`seven` arranges itself. In `by-hand` the tiles have a `span`: one is enough to turn css-ui's own arrangement off for all.

<Demo name="panel-bento/panel-bento-layout-default" wide />

## States

<Demo name="panel-bento/ours-states" wide />

## Links

With `href` or `to` the whole tile is one link. `current` marks the page the user is on.

<Demo name="panel-bento/vue-link" wide />

## As a list

<Demo name="panel-bento/ours-list" wide />

## Play when seen

On a touch screen nothing hovers, and a scene rests finished. Here each tile plays when it comes into view.

<Demo name="panel-bento/vue-in-view" wide />

## Use

### You must

- Put only `UiPanelBentoTile`s in the grid, without an element of your own around them: css-ui counts them.
- A scene is a decoration. Never let it stand for real numbers.
- Put no link and no button in a tile with `href` or `to`.
- With `as="ul"` on the grid every tile takes `as="li"`, and a link goes in the slot `title`.

### Keyboard and screen readers

- Tab reaches a link tile once, and Enter follows it. Its name is all its texts. Any other tile is no stop.
- Screen readers skip a media that holds only scenes. A picture speaks through its `alt`.
- Give `headingLevel` the level that follows the page's own headings.
- For Safari to announce the list of `as="ul"`, add `role="list"`.

### Good to know

- Nothing moves for longer than a second, so there is no pause. With reduced motion the scenes stand finished, and only the edge lights up.
- `animate="always"` on a tile keeps its edge lit. Take it away to rest, and set it again to replay the scene.
- Without a `span`, fewer than three or more than eight tiles may leave a hole.
- Settings of css-ui's Sass only: `$breakpoint-medium` and `$breakpoint-wide`, the widths at which the grid gets two and three columns.

<Api name="panel-bento" />
