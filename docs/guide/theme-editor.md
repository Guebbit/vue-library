---
title: Make your theme
order: 13
aside: false
pageClass: wide-page theme-editor-page
---

<script setup>
import ThemeEditor from '../.vitepress/theme/editor/theme-editor.vue';
</script>

# Make your theme

Five colours, for a light and a dark page. Every demo of this site wears them while you work, on the ground they are made for, and at the end you copy one file.

<ThemeEditor />

<noscript>The editor needs JavaScript.</noscript>

## Use it

Save the file as `src/theme.css` and load it after css-ui and its roles, as in [Getting started](/guide/getting-started#_3-the-styles). <!-- doc-paths:ignore -->

- **As the system says:** the page is dark when the reader's computer is.
- **By the class `dark`:** for a switch of your own. Put the class on `<html>`.
- **None:** the light page alone.

## What the lines say

- A text needs a contrast of 4.5 on its colour, a line or an icon 3. The numbers are those of WCAG 2.2, level AA.
- **On the page** counts for the variants `outlined` and `plain`, and for titles and icons: they write in the colour itself. A role that is too weak there still works filled or tonal.
- **There under the pointer** is the same text once more: outlined and plain buttons then lie on a tint of their own colour, so it needs a little more to spare.
- **Another colour under the pointer** is for a role that is engaged. Without one css-ui mixes a little of the text into the colour there, so at rest the text needs 5.4.
- A warning forbids nothing.

## Where it is kept

In this browser, and nowhere else. Presets, "Reset" and the theme of a link only lie over your own, the last one in which you changed a colour: "Back to mine" brings it back, also on another day. Change a colour on one of them and that becomes your own; the one before it can come back until you leave the page.

The link holds all the colours in its own text, after the `#`, which a browser never sends to a server. Who opens it sees your theme and may keep it.

What each colour is for: [Theming](/guide/theming).
