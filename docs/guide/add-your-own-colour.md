---
title: Add your own colour
order: 14
---

# Add your own colour

`color` takes a name, never a colour. A new name is two small files, one for the browser and one for TypeScript.

## 1. The role, in css

<<< ../../tests/package/apps/guide/src/brand.css

The class is always `use-` and the name. The pair with `active` is for the pointer and the keyboard focus. Leave its two lines out of `:root`, and the colour only gets a little lighter there. Keep those in `.use-brand`: without them a brand button in a card with a role takes the card's pair.

## 2. The name, in TypeScript

A file of its own anywhere in `src`, such as `src/brand.d.ts`. <!-- doc-paths:ignore -->

<<< ../../tests/package/apps/guide/src/brand.d.ts

## 3. Use it

<<< ../../tests/package/apps/guide/src/brand-button.vue

Every component with a `color` now takes `brand`. Editors propose it beside the five others, and a slip such as `color="brnad"` is a type error.

One import of the css is enough for the whole app: put it beside your theme.

## Text that can be read

The text on the colour needs a contrast of 4.5 to 1. `outlined` and `plain` write in the colour itself, so there the colour needs it on your page: on a light one a pale role is hard to read. Take `tonal` for it.
