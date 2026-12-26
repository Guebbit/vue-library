---
component: progression-gear
description: Two gears that turn against each other, for a wait or for work in progress.
category: progress
tags: [loop]
keywords: loading spinner settings
preview: progression-gear/progression-gear-regular-primary#active
---

# Progression Gear

<Demo name="progression-gear/progression-gear-regular-default" only="active" wide />

```vue-html
<UiProgressionGear animate="always" label="Loading" />
```

## Try it

<Playground of="UiProgressionGear" />

## States

<Demo name="progression-gear/progression-gear-regular-default" only="default,on-active,disabled" min="11em" />

One full turn, then at rest. A new `key` plays it again.

<Demo name="progression-gear/ours-states" />

## Size, speed, colour

<Demo name="progression-gear/progression-gear-custom-default" min="8em" />

## A wait

The status text is always on the page; only its words change.

<Demo name="progression-gear/vue-wait" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- On a card or a panel filled with a role, gears without a `color` have the fill's colour and are lost. Give them another role, or `:vars="{ 'main-color': 'var(--on-main-color)' }"`.
- It is a `<div>`: not inside a `<p>` or a `<button>`.

<Api name="progression-gear" />
