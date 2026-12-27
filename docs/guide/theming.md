---
title: Theming
order: 12
---

# Theming

The look is css-ui's, and the colours are yours: a theme is a few css variables. The library sets none.

The [theme editor](/guide/theme-editor) shows your colours on real components, says where a text is hard to read, and writes the file.

## The five roles

A role is a colour with a job, and the colour of the text on it. A component takes one with the prop `color`.

| Role        | Its variables                   | For                          |
| ----------- | ------------------------------- | ---------------------------- |
| `primary`   | `--primary`, `--on-primary`     | the main action              |
| `secondary` | `--secondary`, `--on-secondary` | the others                   |
| `success`   | `--success`, `--on-success`     | done, right                  |
| `error`     | `--error`, `--on-error`         | wrong, dangerous             |
| `surface`   | `--surface`, `--on-surface`     | the page and the boxes on it |

- A colour is three numbers, red, green and blue: `79 70 229`, without `rgb()`.
- Without `color` a component takes the page's own pair, `surface`.
- Inside a component with a `color`, those without one take the same.
- `--active-primary` and `--active-on-primary` are the pair under the pointer. Leave both out, or set both.
- In development a role without a value warns in the console.

The theme of [Getting started](/guide/getting-started#_4-your-colours) gives all five. For a sixth: [Add your own colour](/guide/add-your-own-colour).

::: tip Another tool has a `--primary` too
Written as `#4f46e5` or `oklch(…)` css-ui cannot read it. Give css-ui [roles of your own](/guide/add-your-own-colour), by other names.
:::

## A dark theme

Other values for the same variables, loaded after the light ones, and `color-scheme: dark`, so that the browser draws its own parts, as the calendar of a date field, for a dark page. No component changes.

<<< ../../tests/package/apps/guide/src/dark.css

For a switch on the page write them under a class, `.dark`, and put that class on `<html>`.

A role that carries white text on a light page is mostly too dark on a dark one: take a lighter one, with black text, as here.

## One component

`vars` changes css-ui's variables of one component, by their names without the component's own:

<<< ../../tests/package/apps/guide/src/round-button.vue

The names are in the Variables table of each component's page, and TypeScript knows them. The table also says what each one takes. "One length" is one: css-ui calculates with it, and `16px 32px` would leave the button without any padding.

For all buttons at once, write the full names in your css, loaded after css-ui: `.button { --button-padding: 16px }`. With the [resolver](/guide/resolver) the css of a component comes later than your theme: import the theme after `App` in `src/main.ts`, or write `.button.button`. <!-- doc-paths:ignore -->

## Right to left

Write `<html lang="ar" dir="rtl">`, with your language, and css-ui mirrors itself.

A release build of Vite 8 mirrors by `lang` alone: for older browsers it writes a list of languages where css-ui asks for the direction. With `dir="rtl"` and no such language nothing is mirrored, and an Arabic page with `dir="ltr"` is. If your `dir` and `lang` do not always go together, add this to `vite.config.ts`: <!-- doc-paths:ignore -->

```ts
import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        cssTarget: ['chrome120', 'edge120', 'firefox114', 'safari16.4']
    }
});
```

It has a price: Chrome and Edge before version 120 then mirror nothing.

## More

[css-ui's own page about theming](https://github.com/Guebbit/css-ui/blob/main/docs/guide/theming.md) has the rest: contrast, a part of the page with a theme of its own, and where each variable may be written.
