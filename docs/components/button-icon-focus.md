---
component: button-icon-focus
description: A button whose label slides out while its icon grows to fill it.
category: buttons
tags: [hover, icon]
keywords: send download open next back slide
preview: button-icon-focus/button-icon-focus-showcase-default#send
---

# Button Icon Focus

A button for an action whose icon alone says what happens next: send, download, open.

<Demo name="button-icon-focus/button-icon-focus-showcase-default" min="16em" />

```vue-html
<UiButtonIconFocus animate="hover">
    <template #icon><SendIcon aria-hidden="true" /></template>
    Send
</UiButtonIconFocus>
```

## Try it

<Playground of="UiButtonIconFocus" />

## Filled

<Demo name="button-icon-focus/button-icon-focus-regular-default" min="17em" />

## Outlined

<Demo name="button-icon-focus/button-icon-focus-outlined-default" min="17em" />

## More looks

<Demo name="button-icon-focus/ours-options" min="17em" />

## Toggle

With `animate="active"` a pressed button shows its icon, and no text.

<Demo name="button-icon-focus/vue-toggle" min="17em" />

## Use

Forms, keyboard, small sizes and groups: [Buttons](/guide/buttons).

### You must

- It reacts only with `animate`.
- Always give a label.

### Keyboard and screen readers

- A screen reader reads the label, also while it is out of sight. An icon that is not hidden is read after it.
- With `animate="always"`, and while a toggle is pressed, no text is seen. Keep both for an icon everybody knows.

### Good to know

- For a button with an icon alone take `UiButton` with `iconOnly`.

<Api name="button-icon-focus" />
