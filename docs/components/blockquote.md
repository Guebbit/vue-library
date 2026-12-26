---
component: blockquote
description: A quotation with its source, for a native blockquote and its cite.
category: text
tags: []
keywords: quote citation testimonial
preview: blockquote/blockquote-favourites-default#border
---

# Blockquote

<Demo name="blockquote/blockquote-favourites-default" min="18em" />

```vue-html
<UiBlockquote border="left" cite="Carl Sandburg">
    The fog comes on little cat feet.
</UiBlockquote>
```

## Try it

<Playground of="UiBlockquote" />

## Borders

One side, or a list of sides.

<Demo name="blockquote/blockquote-borders-default" min="16em" />

## Quote marks

<Demo name="blockquote/blockquote-quotes-default" min="16em" />

## Cite

<Demo name="blockquote/blockquote-cite-default" min="16em" />

A link to the source goes in the slot `cite`.

<Demo name="blockquote/vue-source" />

## Combined

<Demo name="blockquote/blockquote-mixed-default" min="18em" />

## Content

Long texts wrap beside the marks, and long words break.

<Demo name="blockquote/blockquote-content-default" min="18em" />

## Motion

Engaged, the block fills with its colour.

<Demo name="blockquote/ours-motion" min="18em" />

## Use

### You must

- It fills only with `animate` and a `color`, or with `main-color` in `vars`. An inline background hides the fill.
- Use `quotePlacement` together with `quotes`: alone it does nothing.
- For the title of a work inside the text write `<i>`, not `<cite>`: css-ui draws each `<cite>` as a signature.

### Keyboard and screen readers

- A cite in a role colour can be too pale on a light page: check its contrast, or leave `color` unset.
- A link in the slot `cite` keeps the page's link colour, on the fill too: give it `color: inherit`.

### Good to know

- With `citeTag` the badge gets a line of its own. After text in `<p>` elements that line is one too many: set `citeAlign` there.
- Without a badge, a `<br>` you want before the cite goes at the end of your text.
- Marks of another language are the Sass settings `$quote-left` and `$quote-right`.

<Api name="blockquote" />

<style>
/* The tile gives the room, and the tiles of a row line up. */
.page-blockquote .demo-live > .blockquote {
    width: 100%;
    margin: 0;
}
</style>
