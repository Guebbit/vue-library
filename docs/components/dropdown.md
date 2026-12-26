---
component: dropdown
description: A button and its list of links or actions, with icons, shortcuts, groups and a list inside the list.
category: overlays
tags: [new, base]
keywords: menu actions submenu context list navigation
preview: dropdown/dropdown-basics-default#still
---

# Dropdown

<Demo name="dropdown/dropdown-basics-default" min="14em" />

The last tile is a list with `in-page`: it is always there, as a menu in the page.

```ts
const isRenaming = ref(false);

const photos = ref(['Harbour', 'Dusk']);
```

```vue-html
<UiButton popovertarget="photo">Photo</UiButton>

<UiDropdown id="photo">
    <UiDropdownItem to="/photo/7">Open</UiDropdownItem>
    <UiDropdownItem note="F2" @click="isRenaming = true">
        Rename
    </UiDropdownItem>
    <UiDropdownItem danger @click="photos.pop()">Delete</UiDropdownItem>
</UiDropdown>
```

```vue-html
<UiDropdown id="account" as="div">
    <UiDropdownGroup title="Nadia Brandt">
        <UiDropdownItem to="/profile">Profile</UiDropdownItem>
    </UiDropdownGroup>
</UiDropdown>
```

## Try it

### UiDropdown

<Playground of="UiDropdown" />

### UiDropdownItem

<Playground of="UiDropdownItem" />

### UiDropdownGroup

<Playground of="UiDropdownGroup" />

## Variants

<Demo name="dropdown/dropdown-variants-default" min="14em" />

## More places and entries

<Demo name="dropdown/ours-looks" min="14em" />

## Groups

With `as="div"` or `as="nav"` the list holds groups. A title names its group.

<Demo name="dropdown/dropdown-basics-default" only="groups" min="14em" />

## Links

With `to` the entry of the open page is marked by itself.

<Demo name="dropdown/vue-link" min="14em" />

## Open from your code

Opened by `v-model:open` it stands at the same place: at the button that names its `id`. `open` may stand in the address of the page: see [Dialog](./dialog#open-in-the-address).

<Demo name="dropdown/vue-open" min="14em" />

## Taken away while open

Left by `KeepAlive` it closes first and gives the focus back.

<Demo name="dropdown/vue-removed" min="14em" />

## Use

### You must

- Give the button the attribute `popovertarget` with the list's `id`. If your own code opens the list, write `commandfor` with the `id`, `command="--open"` and `:aria-expanded="isOpen"` in its place. The first two only name the list, the last says to a screen reader whether it is open.
- Use `popovertarget` or a `@click` that turns `open`, never both: the two undo each other.
- Put the list right after its button, so that Tab goes from one into the other.
- Put entries in a `UiDropdownGroup` when the list is a `div` or a `nav`.
- Do not add `role="menu"`. This is a list of links and buttons, and a screen reader says so.

### Keyboard and screen readers

- Enter and Space on the button open the list, and the focus stays on the button. Tab or Down goes to the first entry, Up to the last.
- In the list Down, Up, Home and End move, and stop at its ends. Disabled entries are passed over.
- Escape closes the list and the focus goes back to the button. With a list inside the list it closes the inner one alone.
- Tab past the last entry closes the list and goes on.
- Give a `nav` a `label`.

### Good to know

- Using an entry closes the list. One with `pressed` leaves it open, and `keep-open` decides for each entry.
- One of several: `pressed` on each of them, and `:keep-open="false"`.
- A list inside the list goes in the slot `nested` of the entry that opens it. Give that entry `popovertarget` with the inner `id`, and the inner list `placement="end"`. It opens by a press, not under the pointer.
- An entry with `popovertarget` does only what the browser does with it: it does not close its list. The list also stays while the user works in the popover that entry has opened.
- `v-show` does nothing on a `UiDropdownGroup`: use `v-if`.
- Each list has `vars` of its own. Only colours go down into the inner one.
- Words mixed with elements go in one `<span>`, or they are set apart.
- `popover="manual"` stays until its button closes it, also when Tab leaves.
- What an older browser shows: [Overlays](/guide/overlays#older-browsers).
- In unit tests with jsdom it never opens and its entries count as hidden: press them directly.

<Api name="dropdown" />
