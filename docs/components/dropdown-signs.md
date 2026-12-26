---
component: dropdown-signs
description: 'A menu of sign boards: they fall out from under the button, hang on links and swing to rest.'
category: overlays
tags: [new, hover]
keywords: menu links signpost sign board hanging chain arrow trail park navigation
preview: dropdown-signs/dropdown-signs-still-primary#arrows
---

# Dropdown Signs

<Demo name="dropdown-signs/dropdown-signs-still-default" min="13em" />

These boards are always there, with `in-page`. With a colour role the first one has its colour, and each one below turns the hue a little further. For a long list, or one that is opened all day, take [Dropdown](./dropdown).

```vue-html
<UiButton popovertarget="trails">Trails</UiButton>

<UiDropdownSigns id="trails" arrows>
    <UiDropdownItem href="/coast">Coast path</UiDropdownItem>
    <UiDropdownItem href="/lakes">Three lakes</UiDropdownItem>
</UiDropdownSigns>
```

## Try it

Turn `inPage` off, and the button opens them.

<Playground of="UiDropdownSigns" />

## On a click

<Demo name="dropdown-signs/dropdown-signs-basics-default" min="13em" />

## Variants

<Demo name="dropdown-signs/dropdown-signs-variants-default" min="13em" />

## Places

<Demo name="dropdown-signs/ours-places" min="13em" />

## Falling, and in groups

Boards `in-page` fall one time with `animate="once"`, when they come into the page. A new `:key` does it again.

<Demo name="dropdown-signs/ours-looks" min="13em" />

## Open from your code

`open` may stand in the address of the page: see [Dialog](./dialog#open-in-the-address).

<Demo name="dropdown-signs/vue-open" min="13em" />

## Use

The entries and groups are Dropdown's: import `UiDropdownItem` and `UiDropdownGroup`. Buttons, `id`, keys, `keep-open`, `nested` and router links are as on the page of [Dropdown](./dropdown#use).

### Keyboard and screen readers

- Behind a button the arrow keys work from the first moment, while the boards still fall.
- With `in-page` it is a menu that is always there: Tab goes through it, and there are no arrow keys.

### Good to know

- Four to eight boards look best. More of them scroll behind the rail.
- `color` on an entry gives that board exactly its role, without a turn of the hue. A role without a hue, such as black, gives boards of one grey. `:vars="{ 'hue-step': 0 }"` paints them all alike.
- In the slot `nested` of an entry stands a `UiDropdownSigns` or a plain `UiDropdown`, and the other way round. Each keeps its look.
- With reduced motion nothing falls or swings.
- Browsers without `oklch(from …)` paint every board in the colour of the role.

<Api name="dropdown-signs" />
