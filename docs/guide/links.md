---
title: Links and the router
order: 18
---

# Links and the router

Buttons, cards, list rows and the other components that lead somewhere take `href` or `to`, and are then a real `<a>`.

<Demo name="button/vue-link" />

## `href`

Any address, as in html. `target`, `rel` and `download` go beside it.

## `to`

A location of vue-router: a text or an object, with the router's own types. The component finds the router of your app by itself. You register nothing, and the library never imports it.

- Give one of the two. With both, `to` wins, and a warning says so.
- **Without vue-router** in the app `to` leads nowhere: the link has no address, and a warning says so. Write `href`.
- A route the router does not know leads nowhere either, and the warning holds the router's own words.

## The open page

`current` marks the link to the page the user is on, for screen readers and, with `animate="active"`, for the eye.

<Demo name="list/vue-link" />

With `to`, the rows of a list, the entries of a dropdown, and the cards of `UiCardFan` and `UiPanelStrips` find it by themselves. On a button or another card write `current` yourself.

## A link that is off

`disabled` takes the address away. A screen reader still reads the link and says that it is off, and no click reaches your code. `loading` on a button does the same while it lasts.
