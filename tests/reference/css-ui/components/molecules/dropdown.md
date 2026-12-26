# Dropdown
<Badge type="tip">Molecule</Badge> <Badge type="info">Overlays</Badge>

A button and its list of links or actions, with icons, shortcuts, groups and a list inside the list. The browser opens it over everything and closes it with Escape or a click outside. No script.

<Demo name="molecules/dropdown-basics" min="14em" knobs="item-padding 4px 20px; padding 0px 16px; border-radius 0px 24px; duration 0.1s 2s" />

The last tile is a list without the `popover` attribute: it is always there, as a menu in the page.

## Variants

The box takes its looks and its places from [Popover](/components/atoms/popover): `popover-outlined`, `popover-tonal`, `popover-top`, `popover-align-end`.

<Demo name="molecules/dropdown-variants" min="14em" />

## Use

```scss
@use "@guebbit/css-ui/molecules/dropdown";
```

```html
<button type="button" popovertarget="photo">Photo</button>

<ul popover class="dropdown" id="photo" role="list">
    <li><a class="dropdown-item" href="/photo/7">Open</a></li>
    <li><button type="button" class="dropdown-item">Rename<kbd class="dropdown-note">F2</kbd></button></li>
    <li><button type="button" class="dropdown-item dropdown-danger">Delete</button></li>
</ul>
```

- An entry is a real `<a href>` or `<button>`, and Tab goes through them. Do not write `role="menu"`: it promises arrow keys, which need a script.
- **Chosen**: `aria-current="page"` on a link, `aria-pressed="true"` on a button, or the class `active`.
- A click on a button does not close the list, so several can be pressed. Add `popovertarget="photo" popovertargetaction="hide"` to the ones that should close it.
- **A list inside the list** is a second `dropdown` right after the entry that opens it. It opens on a click. Escape closes the inner one alone, and Tab then goes on from there.
- Older browsers: before Chrome 129, Firefox 147 and Safari 26 the list opens in the middle of the screen. Before Chrome 114, Firefox 125 and Safari 17 it is always there, in its place in the page.

## Classes

| Class | Description |
| :--- | :--- |
| `dropdown` | The box, on a `<ul>`, or on a `<div>` or `<nav>` that holds groups |
| `dropdown-item` | An entry, on a link or a button. It answers the pointer and the keyboard by itself; `disabled` stops it |
| `dropdown-icon` | An icon at the start of an entry, in the role colour |
| `dropdown-note` | A shortcut or a few words at the end of an entry |
| `dropdown-danger` | On an entry that cannot be taken back: red, or the theme's `--error` |
| `dropdown-group` | A `<ul>` of entries that belong together, with a line under it |
| `popover-header` | A small title over a group |
| `popover-outlined`, `popover-tonal` | A line in the role colour, or a pale tint of it |
| `popover-top`, `popover-start`, `popover-end` | Over its button, or beside it, on the side where the text starts or ends |
| `popover-align-center`, `popover-align-end` | Along its button: in the middle, or up to its end. The two start on one line without them |

A role class on one entry, such as `use-success`, gives that entry a colour of its own.

## Variables

Set a `--dropdown-*` variable on the dropdown itself, inline or from your own class.

| Variable | What it does | Default |
|:--|:--|:--|
| `--dropdown-item-padding`<br>`$item-padding` | Space above and below the text of an entry; one and a half times it at its sides | `8px` |
| `--dropdown-padding`<br>`$padding` | Space between the edge of the box and its entries | `4px` |
| `--dropdown-border-radius`<br>`$border-radius` | Corner of the box. An entry has it less the padding | `8px` |
| `--dropdown-border-width`<br>`$border-width` | Line around the box, with its unit | `1px` |
| `--dropdown-outlined-border-width`<br>`$outlined-border-width` | The same line in `popover-outlined` | `2px` |
| `--dropdown-gap`<br>`$gap` | Distance between the box and its button | `4px` |
| `--dropdown-max-width`<br>`$max-width` | Never wider than this, unless its button is, nor than the screen | `20em` |
| `--dropdown-max-height`<br>`$max-height` | Taller than this it scrolls. Never more than the room there is | `24em` |
| `--dropdown-tonal-opacity`<br>`$tonal-opacity` | Share of the role colour in `popover-tonal` | `12%` |
| `--dropdown-duration`<br>`$duration` | It arrives in two thirds of it and leaves in half. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--dropdown-main-color`<br>`--dropdown-on-main-color` | Colour of the icons and the chosen entry; the fill of an entry under the pointer, and the text on it | the role |
| `--dropdown-active-main-color`<br>`--dropdown-active-on-main-color` | Another colour for the entry under the pointer | the role's active pair, then the two above |
| `--dropdown-danger-color`<br>`$danger-color` | Colour of `dropdown-danger` | `--error`, then `211 47 47` |

```scss
@use "@guebbit/css-ui/molecules/dropdown" with (
    $item-padding: 12px,
    $border-radius: 2px
);
```

<style lang="scss">
@use "../src/components/molecules/dropdown";
@use "../src/components/atoms/button";
</style>
