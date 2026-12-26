---
component: button-neon
description: A button without a fill, and four lines of light that run round its edge.
category: buttons
tags: []
keywords: glow light border animated dark
preview: button-neon/button-neon-showcase-default#open
---

# Button Neon

The lines never stop by themselves: keep it for the one action of a page that must be seen.

<Demo name="button-neon/button-neon-showcase-default" min="11em" />

```vue-html
<UiButtonNeon calm animate="hover">Open late</UiButtonNeon>
```

## Try it

<Playground of="UiButtonNeon" />

## Default

<Demo name="button-neon/button-neon-regular-default" min="14em" />

## Glow

While engaged, the button lights the page around it.

<Demo name="button-neon/button-neon-glow-default" min="11em" />

## Calm

The lines run only while the button is engaged: for a button beside a text, or for several together.

<Demo name="button-neon/button-neon-calm-default" min="11em" />

## Rounded shapes

No line runs round a curved corner: the frame is the whole drawing.

<Demo name="button-neon/button-neon-shapes-default" min="11em" />

## Sizes and icon

<Demo name="button-neon/button-neon-variants-default" min="11em" />

## More looks

<Demo name="button-neon/ours-options" min="11em" />

## Toggle

The lines run while it is pressed.

<Demo name="button-neon/vue-toggle" min="11em" />

## Use

Forms, keyboard, small sizes and groups: [Buttons](/guide/buttons).

### You must

- The lines never stop by themselves, and moving things beside a text need a way to stop. Write `calm`, with `animate` unset, `hover` or `active`: the lines rest until the button is engaged. Not with `animate="always"`.
- With a `color` it is for a dark page only: the label has the colour of the role. On a light page leave `color` out, or take an outlined `UiButton`.
- No `<span>` directly in the button, in either slot: css-ui takes it for one of the lines. Write `<b>` or `<i>`, for an icon font too.

### Good to know

- The lines also rest while the button is `disabled`, with any `shape`, and for a user who asked for less motion.
- They run faster, and `glow` shows, only with `animate`.

<Api name="button-neon" />

<style>
/* With a role the label is readable on a dark ground only: these stages bring one. */
.page-button-neon .use-brand .vp-raw,
.page-button-neon .vp-raw:has(> .button-neon[class*=' use-']) {
    --surface: 17 17 17;
    --on-surface: 255 255 255;

    min-height: 128px;
    padding: 24px 12px;
    border-radius: 8px;
    background-color: rgb(var(--surface));
    color: rgb(var(--on-surface));
}
</style>
