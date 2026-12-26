---
component: disclosure
description: A title that opens the text under it, alone or in a group with one open at a time.
category: overlays
tags: [new, base]
keywords: accordion faq collapse expand details questions
preview: disclosure/disclosure-basics-default#open
---

# Disclosure

<Demo name="disclosure/disclosure-basics-default" min="20em" />

```ts
const isOpen = ref(false);
```

```vue-html
<UiDisclosure v-model:open="isOpen" label="What is in the price?">
    Two nights and breakfast.
</UiDisclosure>
```

```vue-html
<UiDisclosureGroup animate="hover">
    <UiDisclosure label="Rooms">Nine rooms to the sea.</UiDisclosure>
    <UiDisclosure label="Garden">A table for twelve.</UiDisclosure>
</UiDisclosureGroup>
```

It works without `v-model:open` too. `open` alone means "open at first".

## Try it

### UiDisclosure

<Playground of="UiDisclosure" />

### UiDisclosureGroup

<Playground of="UiDisclosureGroup" />

## Variants

<Demo name="disclosure/disclosure-variants-default" min="20em" />

## Groups

A group joins its rows in one box and keeps one open at a time. With `multiple` they open alone, as questions and answers do. The look you give the group goes to its rows.

<Demo name="disclosure/disclosure-groups-default" min="20em" />

## Open from your code

Each row has its own `v-model:open`. The row that closes tells its own value. `open` may stand in the address of the page: see [Dialog](./dialog#open-in-the-address). A button of yours that opens it says so with `:aria-expanded`.

<Demo name="disclosure/vue-open" min="20em" />

One value for the whole group needs a handler that only the open row can clear:

```vue-html
<UiDisclosure
    label="Day 1"
    :open="day === 1"
    @update:open="(open) => setDay(1, open)"
/>
```

```ts
const day = ref(1);

const setDay = (row: number, open: boolean) => {
    if (open) day.value = row;
    else if (day.value === row) day.value = 0;
};
```

## A heading in the title row

A heading goes in the slot `label`. Take its margin and font away, or the row grows.

<Demo name="disclosure/vue-heading" min="20em" />

## Use

### You must

- Give the row a name: `label`, or words in the slot `label`.
- Put no button and no link in the title row. A heading is fine.
- Put the `UiDisclosure`s directly in the group: css-ui draws the lines between its children.
- Do not write `v-if="isOpen"` on the content: it would go before the box has closed.

### Keyboard and screen readers

- Enter and Space open and close it. Escape and a click outside do not.
- A screen reader says "expanded" or "collapsed" by itself.
- `disabled` takes the row out of the Tab order and says so. `open` still works.

### Good to know

- The browser's page search, and a link to something inside, open a closed one. The link opens a disabled one too.
- Two rows of a group that both start open: the browser decides which one stays.
- When your code closes it while the focus is inside, the focus goes to the page.
- `variant="transparent"` is for a ground of your own: it writes in the colour around it.
- What an older browser shows: [Overlays](/guide/overlays#older-browsers).

<Api name="disclosure" />
