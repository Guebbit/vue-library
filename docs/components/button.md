---
component: button
description: The base button, for the everyday actions of a page.
category: buttons
tags: [base, icon]
keywords: press click submit toggle link group
preview: button/button-showcase-default#filled
---

# Button

<Demo name="button/button-showcase-default" min="13em" />

```vue-html
<UiButton type="submit" animate="hover">Save</UiButton>
```

```ts
const view = ref('list');
```

```vue-html
<UiButtonGroup v-model="view" label="View" variant="tonal">
    <UiButton value="list">List</UiButton>
    <UiButton value="map">Map</UiButton>
</UiButtonGroup>
```

## Try it

### UiButton

<Playground of="UiButton" />

### UiButtonGroup

<Playground of="UiButtonGroup" />

## Look

### Appearance

<Demo name="button/button-regular-default" min="11em" />

### Tonal

The quiet one, readable on any page. Selected, it has a line too.

<Demo name="button/button-tonal-default" min="11em" />

### Sizes

<Demo name="button/button-sizes-default" min="14em" />

<Demo name="button/button-sizes-icons-default" min="6em" />

### Icon only

<Demo name="button/button-icons-default" min="7em" />

An icon after the text goes in the default slot, with css-ui's class written by hand.

<Demo name="button/ours-icon-end" />

### Chips

Small buttons in the page's own case and weight, for a tag or a filter.

<Demo name="button/button-chip-default" min="11em" />

With `column` the icon stands above the label.

<Demo name="button/button-chip-column-default" min="11em" />

### Full width

<Demo name="button/button-block-default" />

### Border

<Demo name="button/ours-border" />

## Group

One value with `v-model`: the `value` of the pressed button.

<Demo name="button/vue-group" />

A list with `multiple`:

<Demo name="button/vue-group-multiple" />

The look is set once, on the group; the colour role goes on each button.

<Demo name="button/button-group-default" />

## States and links

### Loading

<Demo name="button/button-loading-default" min="11em" />

### Motion

A button reacts only with `animate`.

<Demo name="button/ours-motion" />

### Toggle

<Demo name="button/vue-toggle" />

### Link

With `href` or `to` it is a link that looks like a button.

<Demo name="button/vue-link" />

## Use

Forms, keyboard, small sizes and groups: [Buttons](/guide/buttons).

### You must

- It reacts only with `animate`.
- For the link to the page the user is on, write `current`. A link cannot be `pressed`.
- A filled, outlined or plain button outside a group does not show `pressed`: take `variant="tonal"` or `animate="active"`.
- `outlined` and `plain` write in the role colour. On a light page a pale role is hard to read, and on a fill of the same role it cannot be seen: take `tonal` or `transparent`.

### Keyboard and screen readers

- Tab reaches each button of a group.
- While `loading` the button cannot be used, and it loses the keyboard focus. If the user should go on from there, move the focus yourself.

### Good to know

- In a group, pressing the pressed button changes nothing. For a choice the user can undo, use `multiple`.
- `:model-value` without a listener is only the value the group starts with. To refuse a change, listen to `update:modelValue` and keep your value.
- A group is not a form field: it sends nothing with a form and does not answer a reset. For a choice in a form take [`UiInputChoiceSegmented`](/components/input-choice).

<Api name="button" />
