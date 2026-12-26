---
title: TypeScript and TSX
order: 22
---

# TypeScript and TSX

Every prop is typed by the words css-ui knows: `variant="tonal"` is proposed, `variant="tonel"` is an error. That holds for an imported component without any setting.

## Components nobody imports

A template does not know a component that the [resolver or the plugin](/guide/resolver) brings.

- The resolver's tool writes a file with those in use: keep it in the project.
- `"types": ["@guebbit/vue-ui/global"]` in the `compilerOptions` names all of them, with either way.

Every setting on this page goes in the `tsconfig` that reads `src`. In an app made by `npm create vue` that is `tsconfig.app.json`; in its `tsconfig.json` they do nothing. <!-- doc-paths:ignore -->

## Strict templates

Vue lets an unknown prop pass in a template, because it could be an attribute. This makes it an error, and lets `data-testid` and its kind through:

<<< ../../tests/package/apps/guide/tsconfig.app.json#strict{json}

`aria-*`, `class`, listeners and the attributes of the native element are known to every component.

## TSX

Slots are functions between the tags. With `"@guebbit/vue-ui/jsx-slots"` in `types`, a slot the component does not have is an error too.

<<< ../../tests/package/apps/guide/src/save-button.tsx

It changes how all TSX of the app is typed, so you turn it on separately. TSX in Vue needs `@vitejs/plugin-vue-jsx` in Vite, and `"jsx": "preserve"` with `"jsxImportSource": "vue"` in the `compilerOptions`.

## Names of types

`UiButtonProps`, `UiCardProps` and so on: every component has one, exported from `@guebbit/vue-ui`. What to do with them, in a component of your own or in a library, is in [Your own components](/guide/your-own).

The names `color` takes are a type you add to: [Add your own colour](/guide/add-your-own-colour).
