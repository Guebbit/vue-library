---
component: card-info-hover
description: An icon and a title. When the card opens they move up and the text comes in.
category: cards
tags: [hover, image, icon]
keywords: service feature step reveal
preview: card-info-hover/card-info-hover-services-default#sail
---

# Card Info Hover

<Demo name="card-info-hover/card-info-hover-services-default" min="12em" />

```vue-html
<UiCardInfoHover title="Sail" animate="hover" style="height: 260px">
    <template #icon><SailIcon aria-hidden="true" /></template>
    <p>Small boats, four seats. The skipper is included.</p>
</UiCardInfoHover>
```

Pick it over [Card](./card) for a short text that can wait.

## Try it

<Playground of="UiCardInfoHover" />

## Content

A picture in place of the icon, no fill, a link, or a long text that scrolls.

<Demo name="card-info-hover/card-info-hover-basics-default" only="image,plain,link,long-text" />

## Modes

<Demo name="card-info-hover/card-info-hover-modes-default" />

## Looks and borders

<Demo name="card-info-hover/ours-looks" min="17em" />

## Names

`label` names the place where Tab stops: the card, or its text with `scrollable`.

<Demo name="card-info-hover/vue-named" />

## Use

### You must

- Give the card a height, by `style`, a class or its grid: icon and title move by a fifth of it. Without a height nothing moves, and the text still appears.
- Leave the same room above the card, where the icon rises.
- With a link or a button in the text write `:focusable="false"`, or there are two tab stops. Focus on the link opens the card.
- Put no needed text in a `disabled` card, or in one with `animate="active"` that is not `active`: nobody can open it, unless a link is in it.

### Keyboard and screen readers

- Tab reaches the card once and opens it. For a text longer than its room write `scrollable`: Tab then stops on the text, and the arrow keys scroll it. With `animate="always"` or `active` a long text is not reachable in every browser without it.
- `label` names that stop, as a group. The closed text is read out anyway.
- An icon that only decorates needs `aria-hidden="true"`, a picture that only decorates `alt: ''`.

### Good to know

- The card is no link. Put the link in its text.
- On a touch screen `animate="hover"` is open from the start, and `animate="active"` waits for `active`.
- Without `animate` only focus shows the text.

<Api name="card-info-hover" />

<style>
.page-card-info-hover .demo-live > .card-info-hover {
    margin-top: 60px;
}
</style>
