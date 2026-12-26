---
component: progression-icon-showcase
description: A turning ring around three icons, pictures or letters that pop in one after the other.
category: progress
tags: [loop, icon]
keywords: loading spinner
preview: progression-icon-showcase/progression-icon-showcase-icons-primary#icons
---

# Progression Icon Showcase

<Demo name="progression-icon-showcase/progression-icon-showcase-icons-default" wide />

```vue-html
<UiProgressionIconShowcase :items="['A', 'B', 'C']" label="Loading" />
```

## Try it

<Playground of="UiProgressionIconShowcase" />

## Letters and images

Here the slot `item` draws the circle; the letter and the picture need no slot.

<Demo name="progression-icon-showcase/progression-icon-showcase-default" />

## States

<Demo name="progression-icon-showcase/progression-icon-showcase-states-default" />

<Demo name="progression-icon-showcase/ours-states" />

## Beside a text

<Demo name="progression-icon-showcase/progression-icon-showcase-inline-default" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- Give exactly three items.
- For `<svg>` icons use the slot `item`, one element for each entry. An entry the slot draws nothing for keeps its text or picture.

### Good to know

- Change a letter or a picture's address at any time. Turning a text into a picture, or one `<svg>` into another element, while it runs puts that item out of step: give the component a new `key`.
- Only in Sass: `$item-number`. Leave it at 3, the component always draws three.

<Api name="progression-icon-showcase" />
