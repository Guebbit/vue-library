---
component: popover-comic
description: 'A popover drawn as a comic balloon: it speaks, thinks or shouts.'
category: overlays
tags: [new]
keywords: tooltip hint note bubble balloon speech thought shout comic mascot
preview: popover-comic/popover-comic-notes-primary#shout-note
---

# Popover Comic

<Demo name="popover-comic/popover-comic-notes-default" min="16em" />

These are notes: with `in-page` a balloon is always there. With a colour role the shadow, and the strip behind the title, take the second colour of the role. For a plain box take [Popover](./popover).

```vue-html
<UiButton popovertarget="oven">Ask the baker</UiButton>

<UiPopoverComic id="oven" title="Six in the morning">
    <p>The rye comes out first.</p>
</UiPopoverComic>
```

## Try it

Turn `inPage` off, and the button opens it.

<Playground of="UiPopoverComic" />

## On a click

<Demo name="popover-comic/popover-comic-basics-default" min="16em" />

## Variants

<Demo name="popover-comic/popover-comic-variants-default" min="16em" />

## Places

<Demo name="popover-comic/ours-places" min="16em" />

## Mixed looks

A voice goes with every variant. The last one opens for the pointer and the keyboard focus too.

<Demo name="popover-comic/ours-looks" min="16em" />

## Open from your code

The button names the balloon with `commandfor` and a `command` of its own. The browser does nothing with it, but the balloon knows where to stand. `:aria-expanded` says to a screen reader whether it is open. `open` may stand in the address of the page: see [Dialog](./dialog#open-in-the-address).

<Demo name="popover-comic/vue-open" min="16em" />

## Use

Buttons, `id`, focus, tooltips, `interestfor`, `popover="manual"`, forms and older browsers are as on the page of [Popover](./popover#use).

### You must

- Keep a thought and a shout short. A long text fits and scrolls, but the drawing is made for a few lines.
- Opened by your code only: let a button name it, as above. Without one it opens at the edge of the screen, and warns.

### Good to know

- The outline takes the colour of the text. The shadow and the strip behind the title take the **active** colour of the role. A role without one gets a shadow in its own colour, hardly seen: give the theme an `--active-…` pair, or set `'active-main-color'` in `vars`.
- A small thought keeps its long tail. `'arrow-size'` in `vars` makes it shorter.
- There is no tail where the balloon had to move along its button, nor in Firefox behind a button. A note has it there too.
- `contentAttrs` takes attributes for the element around the text, such as `{ tabindex: 0 }` for a long one.
- With reduced motion it only fades.

<Api name="popover-comic" />
