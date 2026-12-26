---
title: Getting started
order: 10
---

# Getting started

From an empty folder to a styled button. You need Node and npm.

## 1. A new app

```sh
npm create vue@latest my-app -- --ts --bare
cd my-app
```

In an app you already have, start at step 2.

## 2. Install

Two packages: the components, and css-ui, which has the looks.

```sh
npm install "@guebbit/vue-ui@^2.0.0-beta.1" "@guebbit/css-ui@^2.0.0-beta.1"
```

::: warning Not on npm yet
Until both are published, pack them from a copy of the repository and install the two files with one command. The copy needs Node 24.15 and npm 11.16, or later:

```sh
cd ..
git clone https://github.com/Guebbit/vue-library.git
cd vue-library
npm ci
npm run build
npm pack
cd ../my-app
npm install ../vue-library/guebbit-vue-ui-*.tgz \
    ../vue-library/vendor/guebbit-css-ui-*.tgz
```

A newer npm then warns of a script `prepare: husky` in our package. Leave it: it is for the copy, npm does not run it in your app, and nothing needs it there.

:::

## 3. The styles

Replace `src/main.ts` with this. <!-- doc-paths:ignore -->

<<< ../../tests/package/apps/getting-started/src/main.ts

The order counts: css-ui, its colour roles, then your colours.

This loads all of css-ui, 1.8 MB, or 160 kB as it is sent compressed. It is never wrong, and the [resolver](/guide/resolver) later loads only what you use.

::: warning One line for the build
Vite 8 cannot minify three selectors of css-ui. The dev server works, but a build stops with `Invalid state`. Until css-ui is cured, add this line to `vite.config.ts`: <!-- doc-paths:ignore -->

<<< ../../tests/package/apps/getting-started/vite.config.ts#minify{ts}

It has a price: your own css is not minified either. With the [resolver](/guide/resolver) you need the line only for `UiDropdown` and `UiDropdownSigns`.

:::

## 4. Your colours

Write `src/theme.css`. <!-- doc-paths:ignore -->

<<< ../../tests/package/apps/getting-started/src/theme.css

These five are the roles css-ui knows. Give all five, for some components use them by themselves. `color-scheme` is for the browser, which draws the calendar of a date field and the scrollbars to suit.

For colours of your own, light and dark: [Make your theme](/guide/theme-editor) shows them on real components and writes this file.

## 5. The first component

Replace `src/App.vue`. <!-- doc-paths:ignore -->

<<< ../../tests/package/apps/getting-started/src/App.vue

Start it with `npm run dev` and open the address it prints: a button in your first colour, which counts and answers to the mouse. <!-- doc-paths:ignore -->

## Next

- [All components](/#components), each with its options to play with and its code to copy.
- [Make your theme](/guide/theme-editor): pick five colours, copy the file.
- [Theming](/guide/theming): a dark theme, and one component with other values.
- [Loading components](/guide/resolver): without an import, and only the css in use.
