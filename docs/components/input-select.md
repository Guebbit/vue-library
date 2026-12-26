---
component: input-select
description: 'One of a list, several of a list, tags one writes, or chips to press.'
category: forms
tags: [new, icon]
keywords: select dropdown multiselect combobox tags chips filter form
preview: input-select/input-select-multiple-default#tags
---

# Input Select

The box of [Input](/components/input) around a choice. Each form is made of native controls, so keyboard, screen reader and form work by themselves. For a label, a hint and an error around it, see [Field](/components/field).

<Demo name="input-select/input-select-multiple-default" min="21em" />

```ts
const cities = [
    { value: 'lisbon', label: 'Lisbon', note: 'Tram 28 at the door' },
    { value: 'bergen', label: 'Bergen', note: 'The fish market' }
];

const city = ref<string | null>(null);

const stops = ref<string[]>([]);

const guests = ref<string[]>([]);
```

```vue-html
<UiInputSelect
    v-model="city"
    name="city"
    label="City"
    placeholder="Choose a city"
    :options="cities"
/>
```

```vue-html
<UiInputSelectList
    v-model="stops"
    name="stop"
    label="Stops"
    :options="cities"
    multiple
/>
```

```vue-html
<UiInputSelectTags v-model="guests" name="guest" label="Add a guest" />
```

```vue-html
<UiInputSelectChips
    v-model="stops"
    name="stop"
    label="Stops"
    :options="cities"
/>
```

## Try it

### UiInputSelect

<Playground of="UiInputSelect" />

### UiInputSelectList

<Playground of="UiInputSelectList" />

### UiInputSelectTags

<Playground of="UiInputSelectTags" />

### UiInputSelectChips

<Playground of="UiInputSelectChips" />

## Which one to take

- `UiInputSelect` for one of a list. It is the browser's own select, the best one on a phone.
- `UiInputSelectList` for several of a list, or for one where the list needs a filter.
- `UiInputSelectTags` for words the user writes.
- `UiInputSelectChips` for a few choices, up to about seven, that should all be seen.

## One of a list

A native `<select>`. Where the browser hands its list over (Chrome 135, Safari 27), the open list is drawn by css-ui, with an icon and a second line in each entry. Elsewhere the list is the browser's and the box is the same.

<Demo name="input-select/input-select-single-default" />

## Tags and chips

Enter adds a tag, a cross or Backspace takes one away. Chips have no box: all of them stand in sight.

<Demo name="input-select/input-select-tags-default" min="20em" />

## Values

A value keeps its type: the number `2` never comes back as a text. With a `placeholder` a select can go back to `null`.

<Demo name="input-select/vue-values" min="20em" />

## Long and filtered lists

The filter looks in label and note, whatever the case and the accents. It never changes the value.

<Demo name="input-select/vue-list" min="20em" />

## In a field

<Demo name="input-select/vue-field" min="20em" />

## In a form

Leave the seat empty and press Book: the closed list opens and asks for it.

<Demo name="input-select/vue-form" min="21em" />

## Sizes and states

<Demo name="input-select/ours-states" />

## Use

### You must

- Give each one a name, `label` or a [`UiField`](/components/field) around it, and a `name` for the form.
- Give a list or a box of tags outside a field a width, such as `style="width: 100%"`. In a plain block it is only as wide as its tags, and the open list breaks its words.
- Give each option its own `value`.
- Hold `ref<string | null>(null)` for a select where nothing is chosen at first, and give it a `placeholder`. Without one the box is empty and low.
- Check "at least one" of several in your app, and set `status` or the `error` of the field. The browser has no such rule.
- Write a `note` that reads well right after its label: Firefox draws both on one line, without the icon.
- Keep the chosen options in `options` when your app loads them while the user filters. A value without its option has no tag and is not sent.

### Keyboard and screen readers

- A list opens with Enter or Space. Tab goes through the rows of several, the arrows through the rows of one, and Space ticks. Enter on a row, or Esc, closes the list and goes back to the box.
- Tab out of the list and a press outside close it too. In a dialog the first Esc closes only the list.
- The control that opens the list says what is chosen.
- The cross on a tag of a list is for the pointer. With the keyboard, untick the row. A cross on a tag one writes can be reached with Tab.
- `readonly` and `loading` keep the focus stop, and the value is sent. The list still opens, to be read. `disabled` has neither.

### Good to know

- A text in the box of tags that was not added with Enter is not sent. It stays in the box.
- A tag with a `tagError` is still sent.
- `class` and `style` go on the box. All other attributes go on the select, on the text box, on the open list, or on the chips.
- `:model-value` without `v-model` is only a first value. The component then keeps its own.
- css-ui's plain markup shows tags for 24 options. Here a list may be longer.
- A list written in the template, `:model-value="['a', 'b']"`, fixes the type of the values to those two words. Hold it in a `ref`.

<Api name="input-select" />
