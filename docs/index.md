---
aside: false
pageClass: home-page
---

# vue-ui

`@guebbit/vue-ui` is a set of Vue 3 components for [css-ui](https://github.com/Guebbit/css-ui): buttons, form fields, cards, lists, panels, overlays, titles, highlights, loaders.
css-ui owns every look. A component writes the markup, the classes, the states and the script, and its props are typed.
It imports no css: the colours and the theme are your page's.

## Components

Each preview is the real component. Point at an animated one to see it move.

<ComponentCatalog />

## The idea

css-ui is classes: it says how a button looks, and leaves the markup to you. Here each css-ui component is one Vue component, or a small family, with the same name: `card-book` is `UiCardBook`.
What you choose are props, `variant="tonal"` and not a class to remember, and TypeScript knows every word.
When a prop is not enough, `class`, `style` and css-ui's own variables still work.

The word under a preview is css-ui's level of the component:

- **atom:** one building block, one control or one effect
- **molecule:** a small unit of a few parts with one job, for use inside bigger blocks
- **organism:** a content block that can stand alone in a page, with parts of their own meaning
