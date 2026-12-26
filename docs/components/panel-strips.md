---
component: panel-strips
description: A gallery of tall picture strips. One is open, in full colour, with its title and caption; the others wait narrow, muted, with the title upright.
category: panels
tags: [hover, image]
keywords: accordion gallery destinations rooms team portfolio radio choice
preview: panel-strips/panel-strips-regular-default#choice
pageClass: wide-page
aside: false
---

# Panel Strips

<Demo name="panel-strips/panel-strips-regular-default" wide />

```ts
const room = ref('lake');
```

```vue-html
<UiPanelStrips
    v-model="room"
    mode="choice"
    label="Rooms"
    :items="[
        { value: 'lake', title: 'Lake room', text: 'Two windows.' },
        { value: 'garden', title: 'Garden room', text: 'A door.' }
    ]"
/>
```

`choice` keeps what you choose. With `animate="hover"` a strip also opens under the pointer and goes back to the chosen one.

## Try it

Each `mode` has its own fields in `items`: the panel changes the two together.

<Playground of="UiPanelStrips" />

## Shapes

<Demo name="panel-strips/panel-strips-shapes-default" wide />

In a narrow place the gallery turns into bands, one under the other. It looks at its own width, not at the window's.

## Three modes

`mode` says what a strip is, and all strips of a gallery are the same:

- unset or `plain`: text and picture. `active` in an item opens it at rest.
- `links`: each item has an `href` or a `to`. With `to`, the strip of the open page is open by itself; elsewhere set `current`.
- `choice`: each item has a `value`, and `v-model` holds the one of the chosen strip, with its own type.

### Plain

<Demo name="panel-strips/ours-plain" wide />

### Links

<Demo name="panel-strips/vue-link" wide />

### Choice

<Demo name="panel-strips/vue-choice" wide />

## In a form

With a `name` the chosen value is sent, `required` stops an empty choice, and a reset goes back to the first value. In a Field the gallery takes its hint and its error.

<Demo name="panel-strips/vue-form" wide />

## A video

The slot `media` draws another picture for one strip; where it draws nothing, the item's `image` is used. The button that stops the film stands outside the gallery: no pointer reaches the picture.

<Demo name="panel-strips/vue-video" wide />

## Use

### You must

- Give two to eight strips: css-ui counts them to know how wide the open one is.
- Give `animate="hover"` to links and to plain strips with a `text`: without it only the open strip can be read.
- Put only text in a strip that is a link or a choice. A link in the caption is right in plain strips only.
- Set a role or a variable on the gallery, not on a parent.

### Keyboard and screen readers

- `label` names the gallery. Links and choices need it.
- A choice is one stop for Tab; the arrows choose. Each link is a stop. A plain strip that opens for the pointer is one too, or nobody could read it by keyboard.
- `mark` is hidden from screen readers. What matters stands in the title.

### Good to know

- With no strip chosen, current or active, all are of one width.
- The title is one line, and upright it is cut at `title-length`. For long titles set it: `:vars="{ 'title-length': '14em' }"`.
- Without a `name` a choice makes its own. With [several Vue apps on one page](/guide/server#several-vue-apps-on-one-page), give each app its own prefix, or two galleries untick each other.
- `gap` and `slant` need a unit: `0px`, never `0`.
- Where nothing can hover, links and plain strips are all shown open, if they have `animate="hover"`. In a choice a tap chooses.
- `:model-value` without a listener is only the start value.
- For links or plain strips that change their order write `:item-key="(item) => item.title"`, or the focus stays in its place while the strips move. A choice goes by its `value`.
- The width under which strips become bands is a Sass setting of css-ui, `$stack-width`.

<Api name="panel-strips" />
