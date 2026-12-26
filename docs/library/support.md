---
title: What is supported
order: 10
---

# What is supported

## Vue

Vue 3.5 and later. The unit tests and the types are also checked on 3.5.0, the oldest one.

vue-router 4.5 and later, or 5, when a component gets `to`. An app without a router needs none: see [Links and the router](/guide/links).

## Browsers

css-ui's list: the last two versions of each browser, Firefox ESR, and every version that more than 0.5 % of people use. Opera Mini is not in it.

Each example is drawn in Chromium and compared with css-ui's own. What the keyboard and the browser's own controls do is tried in Chromium, Firefox and WebKit.

A few things are newer than that list. They are an extra: without them the component still works.

- Boxes that open: [Overlays](/guide/overlays#older-browsers) says which browser does what.
- `UiInputSelect` draws its open list where the browser hands it over: Chrome 135, Safari 27. Elsewhere the list is the browser's own.

## Server rendering

Every component renders in plain Node and wakes up as the server wrote it, but for dates and numbers in about twenty languages: [Server rendering](/guide/server).

## Less motion

Where the system asks for less motion css-ui stands still, and the components follow it. Nothing moves unless you write `animate`, but for the loaders and the few others whose page says so.

## TypeScript

Checked with TypeScript 6.0. `"moduleResolution"` is `"bundler"` or `"nodenext"`, and the package holds ES modules only.

## Before the first stable release

Versions called `beta` may change a name from one to the next, without the old one beside it. The [changelog](https://github.com/Guebbit/vue-library/blob/main/CHANGELOG.md) says which. From 2.0.0 on a changed name is a new major version.
