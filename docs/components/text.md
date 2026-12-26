---
component: text
description: An icon beside a short label, or above it. Engaged, the icon can turn, grow or slide.
category: text
tags: [base, hover, icon]
keywords: icon label link
preview: text/text-showcase-default#turn
---

# Text

<Demo name="text/text-showcase-default" min="10em" />

```vue-html
<UiText href="/settings" animate="hover">
    <template #icon>
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
        </svg>
    </template>
    Settings
</UiText>
```

## Try it

<Playground of="UiText" />

## Icons

An svg, a picture or a character.

<Demo name="text/text-default" only="icon-svg,icon-text,icon-image" min="12em" />

## Long labels

`long-top` has `align-items: flex-start`: the icon stays at the first line.

<Demo name="text/text-default" only="long-icon-svg,long-icon-text,long-icon-image,long-top" min="18em" />

## Column

<Demo name="text/text-column-default" min="12em" />

## Squeeze

The icon flattens instead of turning.

<Demo name="text/text-squeeze-default" min="12em" />

## States

<Demo name="text/text-states-default" min="12em" />

## Links

With `href` or `to` it is a link, with the icon before or after its label.

<Demo name="text/vue-link" min="12em" />

## Buttons

<Demo name="text/vue-button" min="14em" />

## Use

### You must

- The icon moves only with `animate`. It never loops, and with reduced motion it changes at once.
- For something to press write `as="button"`, not `@click` on the plain text: the keyboard does not reach a `<span>`. To send a form write `type="submit"` too.
- Give a picture its `width` and `height`: it is shown at that size.
- A label of text and elements goes in one `<span>`, or the spaces between them are lost.

### Keyboard and screen readers

- Tab reaches the link and the button. Enter follows the link; Enter and Space press the button.
- A link or a button with only an icon needs a `label`.
- An icon that only decorates is hidden from screen readers: `aria-hidden="true"` on the svg, or on a `<span>` around a character, and `alt=""` on a picture. Without it, it is read with the label.
- `disabled` on a plain text is only a look.
- A character as icon can be too pale in a role colour on a light page: take an svg.

### Good to know

- A large icon needs room to turn: raise the variable `gap`.
- An icon without a label is a `UiButton` with `iconOnly`, a toggle is a `UiButton` with `pressed`.

<Api name="text" />
