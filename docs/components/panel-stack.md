---
component: panel-stack
description: A deck of coloured slabs that pile up while the page scrolls.
category: panels
tags: [new, image]
keywords: deck sticky steps process services pile slides scroll
preview: panel-stack/panel-stack-box-default#own-colours
pageClass: wide-page
aside: false
---

# Panel Stack

<Demo name="panel-stack/panel-stack-regular-default" wide />

Scroll the page. With reduced motion, in print and on a low screen it is a plain list of slabs.

```vue-html
<UiPanelStack numbered>
    <UiPanelStackSlab title="We listen" text="Two days." />
    <UiPanelStackSlab title="We draw" text="Three sketches." />
</UiPanelStack>
```

```vue-html
<UiPanelStackSlab
    overline="Week 10"
    title="Launch"
    text="We go live on a quiet Tuesday."
    :image="{ src: '/launch.svg', alt: '' }"
>
    <template #actions>
        <a href="/projects">See a finished project</a>
    </template>
</UiPanelStackSlab>
```

## Try it

### UiPanelStack

<Playground of="UiPanelStack" />

### UiPanelStackSlab

<Playground of="UiPanelStackSlab" />

## Scroll box

With `boxed` the deck scrolls in a box of its own. A slab takes colours of its own from `main-color` and `on-main-color`.

<Demo name="panel-stack/panel-stack-box-default" wide />

## Plain list

With `loose` nothing sticks.

<Demo name="panel-stack/panel-stack-plain-default" wide />

## One slab

<Demo name="panel-stack/ours-slab" wide />

## Use

### You must

- No parent of the deck may have `overflow: hidden`, `auto` or `scroll`, or the slabs stick to that parent and not to the page. For a box on purpose use `boxed`.
- Under a fixed header set `top` to its height plus a space: `:vars="{ top: '80px' }"`. `top` and `step` need a unit: with `0` nothing sticks.
- Put only `UiPanelStackSlab`s in the deck: css-ui counts them. Hide one with `v-if`, not with `v-show`: a hidden one is still counted.
- Keep the slabs about equally tall, or a long one shows under the next. One that is taller than the screen gets `loose`.
- Set the two colours together, on the deck or on a slab.

### Keyboard and screen readers

- `boxed` needs a `label`. Tab reaches the box, and the arrow keys scroll it.
- A link in a covered slab brings its slab back when it gets the focus.
- `as="ul"` where the order means nothing. With `as="div"` it is no list for a screen reader. For Safari to announce a list, add `role="list"`.
- Give `headingLevel` the level that follows the page's own headings.

### Good to know

- Decide `boxed` once: a change draws the slabs anew, and what was typed in one is gone.
- With `boxed`, your `class` and `style` are on the deck, not on the box. For a width or a margin put an element around it. In `<style scoped>` write `:deep(.my-deck)`.
- In `actions` a plain `<a>` gets css-ui's link look. A `RouterLink` needs `class="panel-stack-link"`. The row is a `<p>`: only words, links and buttons.
- A deck inside a slab never sticks: give it `loose`.
- With more than 12 slabs the pile is exact where the browser has `sibling-index()`; elsewhere the last ones share a step.
- Settings of css-ui's Sass only: `$shrink-floor`, `$dim-ceiling`, `$columns-from`, `$sticky-from-height`, `$max-slabs`.

<Api name="panel-stack" />

<style>
/* The slabs stop under the site's fixed bar. */
.page-panel-stack .demo-live > .panel-stack {
    --panel-stack-top: calc(var(--vp-nav-height) + 16px);
}
</style>
