---
component: input
description: The box of a text field, for words, numbers, dates and a colour, and its textarea.
category: forms
tags: [base, icon]
keywords: text textarea number date password search email form
preview: input/input-default#outlined
---

# Input

For a label, a hint and an error around it, see [Field](/components/field).

<Demo name="input/input-default" />

```ts
const guests = ref<number | null>(2);

const note = ref('');
```

```vue-html
<UiInput
    v-model="guests"
    type="number"
    label="Guests"
    min="1"
    variant="outlined"
/>
```

```vue-html
<UiInputTextarea v-model="note" label="Note" variant="outlined" />
```

`outlined` and `tonal` are the everyday ones. `underlined` and `plain` are for a field inside something that already has a box.

## Try it

### UiInput

<Playground of="UiInput" />

### UiInputTextarea

<Playground of="UiInputTextarea" />

## Controls

The calendar, the clock and the clear button of a search are the browser's own. A textarea grows with its text, then scrolls.

<Demo name="input/input-controls-default" />

## Parts

A unit before or after the value, and buttons of the site inside the box.

<Demo name="input/input-parts-default" />

## States

Each state has a second sign beside its colour: a mark, a dashed line, a ring.

<Demo name="input/input-states-default" />

## Sizes

As tall as a [Button](/components/button) of the same size, so the two sit in one row.

<Demo name="input/input-sizes-default" />

## Values

Text for text and dates, a number for `type="number"`, and `null` when that one is empty.

<Demo name="input/vue-types" />

## Working buttons

What a button in the box does is your app's work.

<Demo name="input/vue-buttons" />

## Motion

Without `animate` the box reacts to the focus alone.

<Demo name="input/ours-motion" />

## Use

### You must

- Give every box a name: a [`UiField`](/components/field) around it, a `<label>`, or `label`. A placeholder is not one.
- For a number write `ref<number | null>(5)`. An emptied box is `null`, so `ref(5)` is wrong: a type error with `strictTemplates`, and silent without it.
- A textarea outside a field needs a width, `style="width: 100%"`.
- `loading` does not stop the typing. Add `readonly` where it should.
- Inside a disabled `<fieldset>` the control is off but the box does not look so: write `disabled` on it too.

### Keyboard and screen readers

- Tab reaches the control, then the buttons in the box. A read-only one takes the focus, a disabled one does not.
- A `prefix` and a `suffix` are not read with the value: say the unit in the label, "Weight in kilograms".
- `status="error"` says that the value is wrong, not why: write the reason in the `error` of a field.
- The line of `outlined` and `underlined` is the role colour itself. Where a bright one must reach 3:1 on a light page, set the variable `line-depth` to `25%`.
- `xs` and `sm` are for screens with a mouse: a phone zooms the page when such a box takes the focus.

### Good to know

- `class` and `style` go on the box. `name`, `autocomplete`, `min`, `pattern`, `id` and listeners go on the control.
- The native `size` is `html-size`, the width in characters.
- The height of a textarea is set by the variables `textarea-rows` and `textarea-max-rows`, not by `rows`.
- `type="color"` shows black for an empty value, and sends nothing until the user picks.
- On a server-rendered page, text typed before the page wakes up is kept from Vue 3.5.41 on. An email, a number or a date typed that early is lost.

<Api name="input" />
