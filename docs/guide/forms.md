---
title: Forms
order: 16
---

# Forms

Every control is a native one inside: it works with `v-model`, with the keyboard, and in a plain `<form>`.

## A field around a control

[`UiField`](/components/field) gives a control its label, its hint and its error, and links them for screen readers. You write no `for` and no `id`.

<Demo name="field/vue-form" />

- The values are in `v-model`. With a `name` they are also what the form sends.
- `type="reset"` brings back the first values, in the box and in `v-model`.
- `type="submit"` is needed on the button that sends: see [Buttons](/guide/buttons#in-a-form).

## What a value is

| Control                                              | `v-model` holds                                                       |
| ---------------------------------------------------- | --------------------------------------------------------------------- |
| `UiInput`, `UiInputTextarea`                         | a text                                                                |
| `UiInput type="number"`                              | a number, and `null` when it is empty: write `ref<number \| null>(2)` |
| a checkbox, a switch, a choice card                  | yes or no, or its `value` in a list                                   |
| a radio group, a segmented control, a select, a list | the chosen value with its own type, or a list with `multiple`         |
| a rating                                             | a number, or `null`                                                   |
| chips to choose from, `UiInputSelectChips`           | a list, or one value with `:multiple="false"`                         |
| tags                                                 | a list of texts                                                       |
| an upload                                            | a file or `null`, and a list of files with `multiple`                 |

A number stays a number. Nothing comes back as a text because html has only texts.

## Your own checks

Your app checks, and writes the text in `error`. Start with an empty text, so that a screen reader hears the first one.

<Demo name="field/vue-error" />

## The browser's checks

`required`, `type="email"`, `min` and `pattern` work as in html. With `:invalid="false"` the text you wrote waits until the browser's own check fails.

<Demo name="field/vue-browser-check" />

"At least one of several" is no rule of the browser: check it in your app.

### Fields in a closed part

A form is not sent while a `required` field is empty, and the browser points at that field. In a closed `UiDisclosure` it cannot: "Save" would do nothing, without a word. So open the part first, and ask the browser once the field can be seen:

```ts
const save = () => console.log('Send it to your server');

const check = ({ currentTarget }: Event) => {
    const form = currentTarget as HTMLFormElement;
    const wrong = form.querySelector(':invalid:not(fieldset)');
    const part = wrong?.closest('details');
    if (part) part.open = true;

    const report = () => {
        const isHidden = part?.open && !wrong?.checkVisibility();
        if (isHidden) requestAnimationFrame(report);
        else if (form.reportValidity()) save();
    };
    report();
};
```

```vue-html
<form novalidate @submit.prevent="check"></form>
```

`novalidate` only leaves the asking to `check`: `reportValidity` gives the field the focus and shows its words. The recipe [Account settings](/recipes/account-settings) is such a form.

## Choices and files

The page of each has a form of its own to try: [choices](/components/input-choice#in-a-form), [lists](/components/input-select#in-a-form), [files](/components/input-upload).

## Libraries for forms

Bind them as you bind a native input: `v-model`, or `:model-value` with `@update:model-value`, and their message in the `error` of the field.
