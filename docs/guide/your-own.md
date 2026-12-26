---
title: Your own components
order: 24
---

# Your own component around ours

An app wraps a button or a field once, with its own look and words, and uses that everywhere.

## A button

`defineProps` takes the props type of any component, whole or in part: `Pick`, `Partial`, `&` and `interface … extends` work too.

<<< ../../tests/package/apps/own/src/app-button.vue

- Vue turns a yes/no prop nobody gave into `false`. Where a component tells unset from `false`, as `current` does, give it `undefined` in `withDefaults`. The Props table of each component says what unset means.
- Listeners, `class` and other attributes reach our component by themselves, as long as it is the only root of yours.
- For their types in a strict template, set `fallthroughAttributes` in the `vueCompilerOptions` of the [`tsconfig` that reads `src`](/guide/typescript#components-nobody-imports).
- Name each slot you hand on, with a `v-if`: an empty one draws its box.
- `UiButtonExpressive`, `UiCardCredit` and `UiPanelStrips` take one of several sets of props, and TypeScript lets no interface extend that. Write `UiCardCreditProps & { … }`.

## A select

The type of the value stays open, so the app's own values are checked in every use.

<<< ../../tests/package/apps/own/src/app-select.vue

## A field with everything built in

A few props of the field, and one object for its input.

<<< ../../tests/package/apps/own/src/app-field.vue

## All of them in use

A `ref` to a component has its element in `$el`, through your own component too.

<<< ../../tests/package/apps/own/src/app.vue

## In a render function

<<< ../../tests/package/apps/own/src/photo-fan.tsx

`h()` knows a component with an open item type only by its widest one. Give the argument of a callback its type, or write JSX, which works it out.

## Types for libraries

A package that exports components made of ours, or has `declaration` or `composite` in its `tsconfig.json`, writes our types into its own type files. Every type it needs has a name in `@guebbit/vue-ui`, and TypeScript finds it by itself. You rarely write one of these:

- Props, slots and events: `UiButtonProps` for every component, `UiInputSelectSlots` and `UiInputSelectEmit` where the type of a value or an item is open.
- What a component is: `PublicComponent`, `GenericInstance`, `WrapperComponent`, `PublicProps`, `OwnProps`, `Vars`.
- What an effect goes on: `HostTarget`, `HostRuntime`.
- Values: `ChoiceValue`, `ChoiceOption`, `Held`, `Sent`, `Told`, `Offered`, `InputType`, `InputValue`, `ItemKey`, `Listener`.
- Names and links: `Named`, `Nameable`, `NameRules`, `LinkRootAttributes`, `PlainLocation`, `HeadingLevel`.
