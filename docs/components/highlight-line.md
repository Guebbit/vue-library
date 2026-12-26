---
component: highlight-line
description: A line under, over, through or behind a text.
category: highlights
tags: [hover]
keywords: underline strikethrough
preview: highlight-line/highlight-line-uses-default#phrase
---

# Highlight Line

<Demo name="highlight-line/highlight-line-uses-default" min="17em" />

```vue-html
<UiHighlightLine href="/shop" position="bottom" animate="hover">
    Shop
</UiHighlightLine>
```

## Try it

<Playground of="UiHighlightLine" />

## Positions

In each pair the first shows the line on hover, the second always.

<Demo name="highlight-line/highlight-line-positions-default" min="13em" />

## Marker

A highlighter pen that follows the text from one row to the next.

<Demo name="highlight-line/highlight-line-marker-default" min="17em" />

## From the start

The line grows from its start edge, not from its centre.

<Demo name="highlight-line/highlight-line-start-default" min="10em" />

## From afar

The line comes in from outside the element: from the end with `from="afar"`, from the start with `from="afar-start"`.

<Demo name="highlight-line/highlight-line-afar-default" min="13em" />

## States

<Demo name="highlight-line/highlight-line-states-default" min="13em" />

## On a component

`as` takes one of our components too. It stays one element, and the component keeps its props, slots and events.

<Demo name="highlight-line/vue-host" min="13em" />

## As a link

With `href` or `to` the element is a link.

<Demo name="highlight-line/vue-link" min="13em" />

## Use

Other elements, links, and our own components in `as`: [Effect wrappers](/guide/effects).

### You must

- Without `animate` the line never shows.
- On a text that wraps only `marker` follows every row. For the others give the element `display: inline-block`.
- `from="afar"` starts two widths away. On an element as wide as the page set `overflow-x: clip` on a parent, or the page scrolls sideways.
- Use `position="full"` for text only: on a button or a card it covers the fill.
- If you set the variable `main-color`, set `on-main-color` too: it is the text on the bar.
- On `UiButton` not with `loading`, `size="xs"` or `chip`, and not on a card with `overlay`: they draw with the same pseudo-element.

### Keyboard and screen readers

- The line is not read aloud. For a price that is no longer valid write `as="s"` or `as="del"`.

<Api name="highlight-line" />

<style>
.page-highlight-line .demo-live {
    overflow-x: clip;
    gap: 16px 28px;
    padding-block: 12px;
}

.page-highlight-line .demo-live > .highlight-line {
    font-size: 1.75em;
}

.page-highlight-line .demo-live > .highlight-line.button {
    font-size: 1em;
}
</style>
