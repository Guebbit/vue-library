---
component: reveal-slash-container
description: A slanted slab over one side of a picture, for a few words or only a tint.
category: animations
tags: [hover, image]
keywords: slash diagonal overlay tint picture
preview: reveal-slash-container/reveal-slash-container-regular-primary#content
---

# Reveal Slash Container

<Demo name="reveal-slash-container/reveal-slash-container-regular-default" only="content" wide />

```vue-html
<a
    href="/story"
    class="picture"
    :class="revealSlashContainerHostClass({
        animate: 'hover',
        color: 'primary'
    })"
>
    <UiRevealSlashContainer :vars="{ opacity: 0.8 }" />
    <span class="picture-text">Read the story</span>
</a>
```

`UiRevealSlashContainer` is the slab. The container around it is your own element, with css of your own:

```css
.picture {
    display: flex;
    align-items: center;
    position: relative;
    z-index: 1;
    overflow: hidden;
    min-height: 300px;
    background: url('dunes.svg') center / cover;
}

.picture-text {
    width: 45%;
    padding: 1em;
    color: rgb(var(--on-main-color, var(--surface, 255 255 255)));
}
```

## Try it

Here the slab reacts by itself. In an app its container usually sets it off.

<Playground of="UiRevealSlashContainer" />

## Shapes

<Demo name="reveal-slash-container/reveal-slash-container-regular-default" only="default,inverted,double" min="12em" />

## What sets it off

<Demo name="reveal-slash-container/ours-triggers" min="12em" />

## Use

### You must

- The container needs `position: relative`, `overflow: hidden` and a `z-index`: the slab sits behind its content and starts far outside it.
- Put `revealSlashContainerHostClass` on the container: it moves every slab inside. Its `color` colours the slab, not your text, which takes `--on-main-color` as in the css above.
- Under a text set `opacity` to `0.8` or more, and keep the text short: the slab is narrow at one end.
- With `animate: 'active'` the container needs its own class `active`: `:class="[revealSlashContainerHostClass({ animate: 'active' }), { active: isOpen }]"`.

### Keyboard and screen readers

- `hover` in the function also answers to the keyboard when the container is a link, or holds a link or a button. A plain box with neither moves for the mouse only: put nothing there that a keyboard user would miss.
- `animate` on the slab itself is for the mouse: `hover` answers only where nothing covers the slab.

### Good to know

- For `side="right"` move the words too, with `justify-content: flex-end` on the container. In a right-to-left page the words change side by themselves and the slab does not: set `side`.
- The container can be up to five times taller than wide.
- In a `UiCard` the slab goes in the slot `root`, and the card needs `style="overflow: hidden"`.
- Variables go on the slab, through `vars`. Written on the container, only the colours, their opacities and `margin` reach it.

<Api name="reveal-slash-container" />
