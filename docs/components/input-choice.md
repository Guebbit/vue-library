---
component: input-choice
description: 'Everything one ticks: checkbox, radio, switch, segmented control, choice card and rating.'
category: forms
tags: [new, base, icon]
keywords: checkbox radio switch toggle segmented card rating stars form
preview: input-choice/input-choice-kinds-default#checkbox
---

# Input Choice

Each one is a real checkbox or radio in its label, so keyboard, screen reader and form work by themselves. For a label, a hint and an error around it, see [Field](/components/field).

<Demo name="input-choice/input-choice-kinds-default" />

```ts
const news = ref<string[]>([]);

const seat = ref('window');

const seats = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' }
];

const quiet = ref(false);

const stars = ref<number | null>(null);
```

```vue-html
<UiInputChoiceCheckbox v-model="news" value="tips" label="Tips" />
```

```vue-html
<UiInputChoiceRadioGroup
    v-model="seat"
    name="seat"
    label="Seat"
    :options="seats"
/>
```

```vue-html
<UiInputChoiceRadioGroup v-model="seat" name="seat" label="Seat">
    <UiInputChoiceRadio value="window" label="Window" />
    <UiInputChoiceRadio value="aisle" label="Aisle" />
</UiInputChoiceRadioGroup>
```

```vue-html
<UiInputChoiceSwitch v-model="quiet" label="Quiet coach" />
```

```vue-html
<UiInputChoiceCard v-model="news" value="tips" label="Tips" />
```

```vue-html
<UiInputChoiceSegmented
    v-model="seat"
    name="seat"
    label="Seat"
    :options="seats"
/>
```

```vue-html
<UiInputChoiceRating v-model="stars" name="stars" label="Your rating" />
```

## Try it

### UiInputChoiceCheckbox

<Playground of="UiInputChoiceCheckbox" />

### UiInputChoiceRadio

<Playground of="UiInputChoiceRadio" />

### UiInputChoiceRadioGroup

<Playground of="UiInputChoiceRadioGroup" />

### UiInputChoiceSwitch

<Playground of="UiInputChoiceSwitch" />

### UiInputChoiceCard

<Playground of="UiInputChoiceCard" />

### UiInputChoiceSegmented

<Playground of="UiInputChoiceSegmented" />

### UiInputChoiceRating

<Playground of="UiInputChoiceRating" />

## Groups

In a segmented control one shape glides to the new choice; with `multiple` several can be on. Cards stand in a radio group, or alone as checkboxes.

<Demo name="input-choice/input-choice-groups-default" min="21em" />

## Sizes and states

<Demo name="input-choice/input-choice-states-default" min="20em" />

`status` on each of the seven, and what else has a size:

<Demo name="input-choice/ours-status" min="20em" />

## Make it yours

The lines and the mark are variables. The mark is any drawing, used as a mask: its colour stays the component's.

<Demo name="input-choice/input-choice-yours-default" min="17em" />

## Values

A box holds yes or no, or puts its `value` in a list. A group holds one value, with its own type.

<Demo name="input-choice/vue-values" />

One box over several, mixed while only some are ticked:

<Demo name="input-choice/vue-mixed" />

## In a field

One group, or one box, takes its name, its hint and its error from the field.

<Demo name="input-choice/vue-field" min="20em" />

## In a form

The values with `v-model`, a reset, and what is sent:

<Demo name="input-choice/vue-form" min="20em" />

## Use

### You must

- Give each radio, card and segment of a group its own `value`: it is what the group holds.
- Give each group a name, `label` or a [`UiField`](/components/field) around it, and a `name` for the form. Without `name` a made one stands in the form data.
- Put checkboxes that belong together in a `UiField` with `group`, or in an element with `role="group"` and an `aria-label`.
- Give a radio outside a `UiInputChoiceRadioGroup` a `name`, the same for all of them, or the arrow keys do not work.
- Check "at least one" of several in your app, and set `status` or the `error` of the field. The browser has no such rule.
- Round a rating before you bind it: 3.7 ticks no star.
- Without a line a box is not seen until it is ticked: beside `border-width` `0px` write `variant="tonal"`.

### Keyboard and screen readers

- Tab reaches a radio group, a segmented control and a rating once, and the arrows move inside. With `multiple` Tab reaches each segment. Space ticks.
- `readonly` keeps the focus stop and is sent with a form. `disabled` has neither.
- A read-only checkbox, switch, card and group is announced. A single radio is not: ARIA has no such state for it.
- Each control reacts in a height of at least 24px, also the small ones, and of 44px for a finger from the medium size up. The variable `target` changes it.

### Good to know

- `class` and `style` go on the label. `name`, `required`, `id` and listeners go on the control. On the three groups all of them go on the group.
- A radio group draws nothing around its radios. Set their distance on it, such as `style="display: grid; gap: 4px"`.
- `:model-value` without `v-model` is only a first value. The control then keeps its own.
- Radios without a `name` get a made one. With [several Vue apps on one page](/guide/server#several-vue-apps-on-one-page), give each app its own prefix, or two groups untick each other.
- No star can be taken back: offer a button that sets the value to `null`.
- Without `v-model` a form's reset of a radio or a group sends `undefined`.
- A control that appears later takes the value of that moment as its first one, and a reset brings that back.
- A list written in the template, `:model-value="['a', 'b']"`, fixes the type of a segmented control to those two words. Hold it in a `ref`.

<Api name="input-choice" />
