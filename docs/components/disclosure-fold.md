---
component: disclosure-fold
description: 'The answer is a sheet of coloured paper: it unfolds panel by panel.'
category: overlays
tags: [new]
keywords: accordion collapse details faq paper fold unfold letter origami steps
preview: disclosure-fold/disclosure-fold-basics-default#unfolded
---

# Disclosure Fold

Use it where an answer has two to six short parts: steps, prices, a programme.

<Demo name="disclosure-fold/disclosure-fold-basics-default" min="20em" />

```vue-html
<UiDisclosureFold label="What is in the box?" animate="hover">
    <template #panels>
        <div>One loaf of sourdough.</div>
        <div>Six rolls with seeds.</div>
    </template>
</UiDisclosureFold>
```

With a colour role the panels turn a little from its hue.

## Try it

<Playground of="UiDisclosureFold" />

## In a pile

Sheets with the same `name` keep one open at a time.

<Demo name="disclosure-fold/disclosure-fold-pile-default" min="20em" />

## Variants

Without the slot `panels` the sheet is one piece: it glides down.

<Demo name="disclosure-fold/disclosure-fold-variants-default" min="20em" />

<Demo name="disclosure-fold/ours-states" min="20em" />

## Open from your code

Panels may come from a list. One that is added to an open sheet stands there at once. `open` may stand in the address of the page: see [Dialog](./dialog#open-in-the-address).

<Demo name="disclosure-fold/vue-open" min="20em" />

## Use

### You must

- Give it a name: `label`, or words in the slot `label`. Put no button and no link in there.
- Write the panels as elements directly in the slot `panels`: loose text between them is no panel, and a component there needs one root element.
- For one open at a time give each sheet the same `name`, one that nothing else on the page has. Leave a gap between them, and do not use `UiDisclosureGroup`.
- Do not write `v-if="isOpen"` on the panels: they would go before the sheet has folded.

### Keyboard and screen readers

- Enter and Space open and close it. Escape and a click outside do not.
- A screen reader says "expanded" or "collapsed" by itself, and reads the panels as plain text, one after the other.
- `disabled` takes the title out of the Tab order and says so. `open` still works.

### Good to know

- Panels of about the same height unfold best. From the sixth on they unfold together.
- The colours of the panels come from the role. A role without a hue, such as black, gives greys. `:vars="{ hue: 0 }"` keeps one hue.
- A heading goes in the slot `label`, with `style="margin: 0; font: inherit"`.
- `variant="transparent"` is for a ground of your own: it writes in the colour around it.
- It unfolds from Chrome 131, Firefox 143 and Safari 18.4. Older ones open it at once, and in the oldest all panels have the colour of the title. With reduced motion it opens at once too.

<Api name="disclosure-fold" />
