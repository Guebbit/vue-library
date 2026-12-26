---
component: field
description: What stands around a form control, its label, a help line, an error line and a counter.
category: forms
tags: [new, base]
keywords: label hint help error required form
preview: field/field-basics-default#help
---

# Field

It holds a [`UiInput`](/components/input), a plain native control or a group of them, and gives the control its id, its description and its state.

<Demo name="field/field-basics-default" min="20em" />

```ts
const email = ref('');

const error = ref('');
```

```vue-html
<UiField
    label="Email"
    hint="We send the tickets here."
    :error="error"
    required
>
    <UiInput v-model="email" type="email" name="email" />
</UiField>
```

The error takes the place of the hint while the field is invalid. Both share one line, so nothing below moves.

## Try it

<Playground of="UiField" />

## In a form

A field is as tall as a [Button](/components/button) of the same size. Put the colour role on the form: the label of the field in use takes it too.

<Demo name="field/field-form-default" min="18em" />

The values with `v-model`, a reset, and what is sent:

<Demo name="field/vue-form" />

## Errors

Your app checks, and writes the text in `error`:

<Demo name="field/vue-error" />

The browser checks: with `:invalid="false"` the text waits until its own check fails.

<Demo name="field/vue-browser-check" />

## Layouts

`horizontal` puts the label beside the control when the field itself is 30em wide, and above it when it is narrower. `floating` lets the label rest inside an empty control.

<Demo name="field/field-layouts-default" wide />

## Groups

Several controls under one label need `group`.

<Demo name="field/field-groups-default" min="20em" />

## Use

### You must

- Write `required` and an `id` of your own on the field, not on the control. On the control alone, `required` is enforced but draws no star.
- Start an error with `ref('')`, not with nothing: the empty line keeps its room, and a screen reader hears the text when it comes.
- For the browser's own check give a text with `:invalid="false"`. With an empty `error` a failed check shows only the mark, without words.
- Put one element in the slot. A second one lies on top of it: several controls need `group`, and each a name of its own.
- A native control, or one of another library, takes `v-bind="control"` from the slot. Leave it off the checkboxes of a group: `required` would ask for every one.
- `floating` needs a `placeholder` on the control, a space is enough. It is for outlined, tonal, underlined and native controls, not for the filled `UiInput` with a colour role.
- In a flex row a `horizontal` field needs a width.

### Keyboard and screen readers

- Tab goes from control to control. A click on the label moves the focus to its control: in a list to what opens it, in a group to the chosen one.
- An `aria-describedby` of your own on the control wins, and the hint is then not read.

### Good to know

- A reset gives each control its first value back, in the box and in `v-model`. An `@reset` that sets other values is overwritten: write `@reset.prevent` and set them.
- Values that are loaded later are not the first ones. Give the form a `:key` that changes when they arrive.
- A checkbox that appears after the list it shares has changed takes that list as its first value.
- The 30em of `horizontal` are css-ui's Sass setting `$horizontal-from`.
- In a `group` of whole fields, an invalid one also hides the hint of the group: put the errors on the inner fields, and no hint on the group.

<Api name="field" />
