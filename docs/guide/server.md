---
title: Server rendering
order: 25
---

# Server rendering

Every component can be rendered on a server, with Nuxt or with Vue alone, and wakes up in the browser as the server wrote it.

## The same text on both sides

- Dates, prices and numbers never read the language or the time zone of the machine. Unset, they are `en` and `UTC`: pass the `locale` and the `timeZone` of your app.
- In about twenty languages, such as Basque and Irish, Chromium has no words of its own for dates and no numbers of its own, so such a text changes when the page wakes up. Give a ready text there.

## Nuxt

Install both packages as in [Getting started](/guide/getting-started#_2-install). The css goes in `nuxt.config.ts`, with your theme last, and the line for the build of Vite 8 too: <!-- doc-paths:ignore -->

```ts
export default defineNuxtConfig({
    css: [
        '@guebbit/css-ui/dist/css-ui.css',
        '@guebbit/css-ui/dist/roles.css',
        '~/assets/theme.css'
    ],
    vite: { build: { cssMinify: false } }
});
```

Import the components by name, as anywhere else. `to` needs a router, which Nuxt has as soon as the app has a folder `pages`. <!-- doc-paths:ignore -->

## Several Vue apps on one page

Several Vue apps on one page, as in a page made of islands: give each its `app.config.idPrefix`. Without it Vue counts from the start in every app, so two apps make the same ids and the same names of radio groups, and a choice in one takes the choice in the other away.

```ts
const app = createSSRApp(Reviews);
app.config.idPrefix = 'reviews';
app.mount('#reviews');
```

Set the same prefix on the server.
