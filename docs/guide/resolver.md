---
title: Loading components
order: 20
---

# Loading components

There are three ways to bring a component into an app. In all three the app itself imports css-ui's colour roles and its own theme: the library imports no css.

## By name

The plain way. The bundle holds what you import, and nothing else. The css file of a component stands in the "Import" block of its page. With all of css-ui loaded once, as in [Getting started](/guide/getting-started#_3-the-styles), leave that line out.

```vue
<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
import '@guebbit/css-ui/dist/atoms/button.css';
</script>

<template>
    <UiButton animate="hover">Save</UiButton>
</template>
```

## With the resolver

With [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components) a template names a component and nothing is imported by hand. css-ui's css comes with each component, and only for the components in use.

```sh
npm install -D unplugin-vue-components
```

In `src/main.ts` take the line of `css-ui.css` out, and keep the roles and your theme. In `vite.config.ts` add the plugin: <!-- doc-paths:ignore -->

<<< ../../tests/package/apps/router/vite.config.ts

`VueUiResolver({ css: false })` leaves the css to you, for example when the app loads all of css-ui once. A component you import by hand never gets its css from the resolver.

The plugin writes a file with the types of the components in use, the `dts` above. With `strictTemplates` in the app's `vueCompilerOptions` a wrong prop is then an error in the template.

<<< ../../tests/package/apps/router/src/app.vue

The resolver reads the tags of a template. A component given to `as`, as the effect wrappers take it, is no tag: import it by hand, and its css with it.

<<< ../../tests/package/apps/host/src/app.vue

## With the plugin

The plugin registers every component at once. All of them are in the bundle, so it suits a prototype or an internal tool.

<<< ../../tests/package/apps/plain/src/main.ts

It loads all of css-ui, so a build needs [one line in `vite.config.ts`](/guide/getting-started#_3-the-styles). <!-- doc-paths:ignore -->

A registered component has no type in a template by itself. Add the global types to the `tsconfig` that reads `src`. In an app made by `npm create vue` that is `tsconfig.app.json`; in `tsconfig.json` they do nothing there. <!-- doc-paths:ignore -->

```json
{
    "compilerOptions": {
        "types": ["vite/client", "@guebbit/vue-ui/global"]
    }
}
```

They also go together with the resolver's own file: editors then propose every component, also one no template uses yet.

## Router links

A component with the prop `to` finds the app's vue-router by itself, and its type is the router's own. Without vue-router use `href`.
