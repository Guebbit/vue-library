# vue-ui

`@guebbit/vue-ui` is [css-ui](https://github.com/Guebbit/css-ui) as Vue 3 components: buttons, form fields, cards, panels, overlays, titles, highlights and loaders.

css-ui owns every look. A component writes the markup, the classes, the states and the script. Its props are typed, it renders on the server, and it imports no css: the colours are your app's.

## Install

```sh
npm install "@guebbit/vue-ui@^2.0.0-beta.1" "@guebbit/css-ui@^2.0.0-beta.1"
```

**Not on npm yet.** Until then step 2 of [Getting started](docs/guide/getting-started.md) says how to install both from a copy of this repository.

This is a new library, no update of `@guebbit/vue-library` 1.x: the [changelog](CHANGELOG.md) says what that means for you.

## The first component

`src/main.ts` loads css-ui, its colour roles, then your colours: <!-- doc-paths:ignore -->

```ts
import { createApp } from 'vue';
import '@guebbit/css-ui/dist/css-ui.css';
import '@guebbit/css-ui/dist/roles.css';
import './theme.css';
import App from './App.vue';

createApp(App).mount('#app');
```

`src/App.vue`: <!-- doc-paths:ignore -->

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { UiButton } from '@guebbit/vue-ui';

const count = ref(0);
</script>

<template>
    <UiButton color="primary" animate="hover" @click="count++">
        Clicked {{ count }} times
    </UiButton>
</template>
```

The third file, `theme.css`, is a few css variables, and a build with Vite 8 needs `build: { cssMinify: false }` in `vite.config.ts`. [Getting started](docs/guide/getting-started.md) has both, with every step. <!-- doc-paths:ignore -->

## Documentation

- The site, every component with its options to play with, and a Playground of the same examples, made with Storybook: `npm run dev` in a copy of this repository. The site is at `http://localhost:8084`, Storybook at `http://localhost:8086`: css-ui's docs have 8080 and 8082, so both can run at once. It is not hosted yet.
- [Loading components](docs/guide/resolver.md) without an import, and only the css in use.
- [What is supported](docs/library/support.md): Vue, browsers, server rendering.
- [`llms.txt`](llms.txt): every component, prop, slot and event in one text, for a coding assistant. It is in the package too.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) has the commands. [css-ui](https://github.com/Guebbit/css-ui) is where a look is changed.

## Licence

MIT, see [LICENSE](LICENSE).
