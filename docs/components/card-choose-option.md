---
component: card-choose-option
description: 'A Card to choose one option from a list: a plan, an address, a delivery. Every row is one big button.'
category: cards
tags: []
keywords: select option radio list delivery account address
preview: card-choose-option/card-choose-option-delivery-default
---

# Card Choose Option

<Demo name="card-choose-option/card-choose-option-delivery-default" />

```ts
const delivery = ref('standard');
```

```vue-html
<UiCardChooseOption
    v-model="delivery"
    title="How should it arrive?"
    :options="[
        { value: 'standard', label: 'Standard', note: 'Friday' },
        { value: 'express', label: 'Express', note: 'Tomorrow' }
    ]"
/>
```

## Try it

<Playground of="UiCardChooseOption" />

## Grid

`layout="grid"` puts the options beside each other, each in its own box.

<Demo name="card-choose-option/card-choose-option-grid-default" />

## Several lists

Groups of options: each `label` stands above its list.

<Demo name="card-choose-option/card-choose-option-regular-default" />

## Values

`v-model` holds the `value` of the chosen option, and a list with `multiple`.

<Demo name="card-choose-option/vue-values" />

## In a form

The rows are buttons, so a form does not send them: a hidden field beside the card does. A reset brings the first choice back. In a form that is off, `<fieldset disabled>`, pass `disabled` too, or the rows look ready and do nothing.

<Demo name="card-choose-option/vue-form" />

## Looks

<Demo name="card-choose-option/ours-looks" />

## Borders

<Demo name="card-choose-option/ours-borders" wide />

## Use

### You must

- Give every option its own `value`. Two with the same one are both marked.
- Hide a drawing in the slot `icon` or `mark` from screen readers with `aria-hidden="true"`: the button has its name already.
- Say with the slot `mark` more than a colour: the drawing for a chosen option should have another shape. The ring and the check do.
- Keep the option's `label` in what `itemLabel` returns. Whoever steers by voice says the word they see.
- Put a hidden `<input>` beside the card to send the choice with a form. For native ticks take [`UiInputChoiceCard`](/components/input-choice).

### Keyboard and screen readers

- Tab stops at every option that can be chosen. Enter and Space choose it.
- A screen reader hears "Choose Express", and whether it is pressed. The second line is not in that name: for a price write ``:item-label="({ label, note }) => `Choose ${label}, ${note}`"``.
- In another language give `itemLabel` too: `Choose` is English.
- Give `headingLevel` the level that follows the page's own headings. The names of the options are one level below it.

### Good to know

- Pressing the chosen option again changes nothing. With `multiple` it takes the option out.
- An option that is `disabled` keeps its mark while it is chosen, and cannot be taken out.
- `:model-value` without `v-model` is only a first value. The card then keeps its own.
- Without a first value a form's reset sends `null`, or `[]` with `multiple`.
- A list written in the template, `:model-value="['a', 'b']"`, fixes the type to those two words. Hold it in a `ref`.
- A link in the slot `label` or `note` is pressed for itself and does not choose the option.
- The variables of the rows, `--list-*` and `--button-*`, work on css-ui's own elements: write them in your css for `.list-container`, `.list-icon` and `.list-button`.

<Api name="card-choose-option" />

<style>
/* A card is as wide as its place. */
.page-card-choose-option .demo-live > .card-choose-option:not(.card-choose-option-grid),
.page-card-choose-option .demo-live > div > .card-choose-option,
.page-card-choose-option .demo-live > form > .card-choose-option {
    width: 420px;
    max-width: 100%;
}
</style>
