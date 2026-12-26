---
component: list
description: The base list, for menus, settings and simple rows.
category: text
tags: [base]
keywords: menu navigation settings rows
preview: list/list-showcase-default#menu
---

# List

For a week of opening hours take [List Opening Hours](/components/list-opening-hours).

<Demo name="list/list-showcase-default" min="17em" />

```vue-html
<UiList :animate="['hover', 'active']">
    <UiListItem to="/profile">Profile</UiListItem>
    <UiListItem to="/settings">Settings</UiListItem>
</UiList>
```

## Try it

### UiList

<Playground of="UiList" />

### UiListItem

<Playground of="UiListItem" />

## Rows

A row holds text, a picture or an icon.

<Demo name="list/list-regular-default" min="17em" />

## Links

With `to` the row of the open page is marked by itself.

<Demo name="list/vue-link" wide />

## Buttons

<Demo name="list/vue-actions" min="17em" />

## Divided

<Demo name="list/list-divided-default" wide />

## Horizontal

<Demo name="list/list-horizontal-default" wide />

## Shadow

<Demo name="list/list-shadow-default" min="17em" />

## Spring

The row that reacts stretches.

<Demo name="list/list-spring-default" wide />

## Nested

<Demo name="list/list-nested-default" wide />

## Use

### You must

- The rows react only with `animate`, on the list. Without `active` in it, a chosen row looks like the others. An inner list needs its own.
- Make a row to press a `button`, never `@click` on a plain row: the keyboard does not reach that one.
- Give an inner list a row of its own. Beside a link, the link no longer fills the row.
- Text mixed with elements goes in one `<span>`, or each piece stands apart.
- For a picture write a plain `<img>` in the slot `icon`. An icon component that draws one gets the icon class, and is too big.

### Keyboard and screen readers

- Tab goes from row to row. Enter follows a link; Enter and Space press a button. A disabled row is passed over.
- A link or a button with only a picture or an icon needs a `label`.
- Safari does not announce a list without bullets as one. Where it matters, write `role="list"` on it.

### Good to know

- `class` and `style` go on the row. `target`, `aria-label`, `id` and listeners go on its link or button.
- Change the room of a row with the variable `padding`, not with a `padding` of your own: the link would no longer fill the row.
- With `elevation` set the variable `margin`, so that the shadows do not touch.

<Api name="list" />

<style>
/* The lists fill their tile. */
.page-list .demo-live:has(> .list) {
    align-items: flex-start;
}

.page-list .demo-live > .list {
    margin: 0;
}

.page-list .demo-live > .list:not(.horizontal-list) {
    width: 26em;
}
</style>
