# Dropdown Signs
<Badge type="tip">Molecule</Badge> <Badge type="info">Overlays</Badge>

A [Dropdown](/components/molecules/dropdown) whose entries are sign boards: they fall out from under the button, hang from each other on steel links and swing to rest. Use it for a small menu that may be seen: places, trails, a fair, a game. For a long list or one opened all day, take Dropdown.

<Demo name="molecules/dropdown-signs-still" min="13em" knobs="link 6px 32px; hue-step -60 60; item-padding 4px 24px; border-radius 0px 24px" />

These are always there, as a menu in the page. With `animate-once` they fall when the page opens.

## On a click

With the `popover` attribute the boards wait behind the button.

<Demo name="molecules/dropdown-signs-basics" min="13em" knobs="swing 0deg 12deg; duration 0.1s 1.5s" />

## Variants

<Demo name="molecules/dropdown-signs-variants" min="13em" />

## Use

```scss
@use "@guebbit/css-ui/molecules/dropdown-signs";
```

```html
<button type="button" popovertarget="trails">Trails</button>

<ul popover class="dropdown-signs dropdown-signs-arrows" id="trails" role="list">
    <li><a class="dropdown-item" href="/coast">Coast path<span class="dropdown-note">12 km</span></a></li>
    <li><a class="dropdown-item" href="/lakes">Three lakes<span class="dropdown-note">21 km</span></a></li>
</ul>
```

- Everything that holds for [Dropdown](/components/molecules/dropdown#use) holds here: Escape, a click outside, a list inside the list, older browsers.
- Each entry is in its own `<li>`, a direct child of the list or of a `dropdown-group`.
- Every board turns the role colour a little further. `--dropdown-signs-hue-step: 0` keeps them all in one. Without a role the boards take the text colour of the page.
- A class that starts with `use-` on one entry gives that board exactly its role.
- Four to eight boards are best. More of them scroll, and pass behind the rail.

## Classes

| Class | Description |
| :--- | :--- |
| `dropdown-signs` | The rail and its boards, on a `<ul>`, or on a `<div>` or `<nav>` that holds groups |
| `dropdown-signs-arrows` | Every board points to the end of the line |
| `dropdown-signs-crooked` | Hung by hand: no two boards are level |
| `dropdown-item` | An entry, on a link or a button. `active`, `aria-current` or `aria-pressed` paint it the other way round, `disabled` makes it pale |
| `dropdown-icon` | An icon at the start of an entry |
| `dropdown-note` | A small plate at the end of an entry |
| `dropdown-danger` | Red, and on one link only |
| `dropdown-group` | A `<ul>` of entries that belong together |
| `popover-header` | A plate with the title of a group |
| `popover-outlined` | Boards in the colour of the page, each with a line in its own colour |
| `popover-tonal` | Boards in a pale tint of their colour |
| `popover-top`, `popover-start`, `popover-end` | Over its button, or beside it, on the side where the text starts or ends |
| `popover-align-center`, `popover-align-end` | Along its button: in the middle, or up to its end |
| `animate-once` | On boards that are always there: they fall once, when the page opens |

## Variables

| Variable | What it does | Default |
|:--|:--|:--|
| `--dropdown-signs-swing`<br>`$swing` | How far the boards swing when they have fallen. `0deg` for not at all, with its unit | `3deg` |
| `--dropdown-signs-link`<br>`$link` | Length of the links: the distance between two boards | `12px` |
| `--dropdown-signs-hue-step`<br>`$hue-step` | How far the hue of a board turns from the one above it, in degrees. `0` for one colour | `-30` |
| `--dropdown-signs-item-padding`<br>`$item-padding` | Space above and below the text of a board; one and a half times it at its sides | `10px` |
| `--dropdown-signs-border-radius`<br>`$border-radius` | Corners of a board | `3px` |
| `--dropdown-signs-outlined-border-width`<br>`$outlined-border-width` | Line of `popover-outlined`, and around a chosen board | `2px` |
| `--dropdown-signs-padding`<br>`$padding` | Room around the boards, in which they swing | `12px` |
| `--dropdown-signs-gap`<br>`$gap` | Distance between the button and the rail, with its unit | `0px` |
| `--dropdown-signs-max-width`<br>`$max-width` | Never wider than this, unless its button is, nor than the screen | `20em` |
| `--dropdown-signs-max-height`<br>`$max-height` | Taller than this it scrolls. Never more than the room there is | `32em` |
| `--dropdown-signs-tonal-opacity`<br>`$tonal-opacity` | Share of the colour in `popover-tonal` | `20%` |
| `--dropdown-signs-duration`<br>`$duration` | A thing falls: the first board takes 0.6 of this, the fourth twice as long as the first. They are pulled up in 0.6 of it. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--dropdown-signs-main-color`<br>`--dropdown-signs-on-main-color` | Colour of the first board, and the text on all of them | the role, then `--on-surface` and `--surface` |
| `--dropdown-signs-active-main-color`<br>`--dropdown-signs-active-on-main-color` | The board under the pointer, and its text | the role's active pair, then a step from its own colour |
| `--dropdown-signs-danger-color` | Colour of `dropdown-danger` | `--error`, then `211 47 47` |

```scss
@use "@guebbit/css-ui/molecules/dropdown-signs" with (
    $link: 20px,
    $hue-step: 0
);
```

<style lang="scss">
@use "../src/components/molecules/dropdown-signs";
@use "../src/components/atoms/button";
</style>
