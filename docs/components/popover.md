---
component: popover
description: 'A small box beside its button, with an arrow: a detail, a hint, two actions.'
category: overlays
tags: [new, base]
keywords: tooltip hint note bubble balloon
preview: popover/popover-basics-default#note
---

# Popover

<Demo name="popover/popover-basics-default" min="18em" />

The last tile is a box with `in-page`: a note that is always there.

```vue-html
<UiButton popovertarget="parcel">Your parcel</UiButton>

<UiPopover id="parcel" title="Arrives Thursday">
    Between nine and noon.
</UiPopover>
```

## Try it

<Playground of="UiPopover" />

## Places

Say nothing and the box lies below. Where there is no room it turns over to the other side, and on a narrow screen it moves along its button.

<Demo name="popover/popover-places-default" min="14em" />

## Variants

A `tooltip` is for a few words. `interestfor` on its button opens it for the pointer and the keyboard focus.

<Demo name="popover/popover-variants-default" min="18em" />

## Open from your code

Opened by `v-model:open` it stands at the same place: at the button that names its `id`. `open` may stand in the address of the page: see [Dialog](./dialog#open-in-the-address).

<Demo name="popover/vue-open" min="18em" />

## Taken away while open

Removed by `v-if`, or left by `KeepAlive`, it closes first and gives the focus back. A closing your page refuses is undone at once, and the focus is back in the field it was in.

<Demo name="popover/vue-removed" min="18em" />

## Use

### You must

- Give the button the attribute `popovertarget` with the box's `id`. If your own code opens the box, write `commandfor` with the `id`, `command="--open"` and `:aria-expanded="isOpen"` in its place. The first two only name the box, the last says to a screen reader whether it is open.
- Use `popovertarget` or a `@click` that turns `open`, never both: the two undo each other.
- Put the box right after its button, so that Tab goes from one into the other.
- Do not put it inside a `<p>`. In HTML from a server the paragraph ends before it.

### Keyboard and screen readers

- Enter and Space on the button open it, Escape closes it, and the focus goes back to the button. Tab goes into the box and on.
- Opened by your code the focus stays where it is: put `autofocus` on what must be used.
- A disabled button shows no tooltip: write the reason beside it.
- A tooltip does not name its button: the button keeps words or a `label` of its own. Link the tooltip with `aria-describedby`.
- In a dialog or a list the first Escape closes the tooltip, the next one what is around it.
- On a touch screen a tooltip opens only by a press, so give the button `popovertarget` too.
- A box with fields or a choice: give it `role="dialog"` and `aria-label`.
- A long text without a link or button: put it in a `<div tabindex="0">`, so that every keyboard can scroll it.

### Good to know

- One is open at a time. A tooltip does not count: it closes no other box, but two tooltips are never open together. `popover="manual"` stays until its button closes it.
- A few words alone stand straight in the box. Longer text, or text with a title or actions, gets a part that scrolls.
- Firefox shows an open popover without its arrow. A note has it there too.
- What an older browser shows: [Overlays](/guide/overlays#older-browsers).
- In unit tests with jsdom it never opens; its content is there.

<Api name="popover" />
