# List
<Badge type="tip">Atom</Badge> <Badge type="info">lists</Badge>

The base list, for menus, settings and simple rows. For a week of opening hours take [List Opening Hours](/components/molecules/list-opening-hours).

<Demo name="atoms/list-showcase" min="17em" knobs="padding 0em 1.5em; margin 0em 1em; duration 0.1s 2s" />

## Rows

A row holds text, an image or an icon, in any order.

<Demo name="atoms/list-regular" min="17em" />

## Divided

<Demo name="atoms/list-divided" wide />

## Horizontal

<Demo name="atoms/list-horizontal" wide />

## Shadow

<Demo name="atoms/list-shadow" min="17em" />

## Spring

The engaged row stretches.

<Demo name="atoms/list-spring" wide />

## Nested

<Demo name="atoms/list-nested" wide />

## Use

```scss
@use "@guebbit/css-ui/atoms/list";
```

```html
<ul class="list animate-on-hover">
    <li><a href="/profile">Profile</a></li>
    <li><a href="/settings">Settings</a></li>
</ul>
```

- The rows react only with one of the `animate-*` classes, on the list. An inner list needs its own.
- An `<a>` or a `<button>` that is alone in its row fills it: the whole row can be clicked.
- Change the room of a row with `--list-padding`, not with your own `padding`: the link would no longer fill the row.
- Wrap an inner list in a `<span>`.
- With `with-shadow` set `--list-margin`, so that the shadows do not touch.

## Classes

| Class | Description |
|:--|:--|
| `list` | The list, on a `<ul>` |
| `icon` | An icon in a row: an SVG or a short text, in the role colour |
| `animate-on-hover` | On the list: a row is engaged on hover and on keyboard focus |
| `animate-on-active` | On the list: a row is chosen while it has `active`, or `aria-selected`, `aria-pressed` or `aria-current` |
| `animate-active` | On a row: always chosen |
| `disabled` | On a row: dimmed, no reaction |
| `list-divided` | A thin line between two rows |
| `horizontal-list` | Rows side by side |
| `with-shadow` | A shadow under each row |
| `spring-list` | Rows as wide as their content, 55% at least. The engaged row stretches |

## Variables

Set a `--list-*` variable on the list: its rows read it.

| Variable | What it does | Default |
|:--|:--|:--|
| `--list-padding`<br>`$padding` | Padding of a row: 1.5 times this above and below, twice this at the sides | `0.5em` |
| `--list-margin`<br>`$margin` | Margin of a row | `0` |
| `--list-duration`<br>`$duration` | Time of every change. The setting is the library-wide one | `var(--duration, 0.3s)` |
| `--list-main-color` | Icon of a row. The text is the page's `--on-surface` | `--main-color`, then `--on-surface` |
| `--list-active-main-color` | Icon and tint of an engaged row | `--active-main-color`, then the resting colour |
| `--list-main-color-opacity` | Opacity of the icon | `1` |
| `--list-active-main-color-opacity` | Opacity of the icon when engaged | the resting opacity |
| `--list-active-shadow-color` | Shadow colour of an engaged row of `with-shadow` | `--active-shadow-color`, then the resting `--shadow-color` |
| `--list-border-radius` | Corner radius of a row | `--border-radius`, then none |
| `--list-border-width` | Border width of a row | `--border-width`, then `0` |
| `--list-border-color` | Border colour of a row | the role colour, then `--border-color`, then the text colour |
| `--list-border-color-opacity` | Opacity of the border | the opacity of the role colour, then `1` |
| `--list-row-ink`, `--list-row-side` | Private: written by the list | — |

The shadow comes from the shared [elevation](/core/elevation) scale.

<style lang="scss">
@use "../src/components/atoms/list/index.scss";

// Docs only: the lists fill their tile.
.demo-live:has(> .list) {
    align-items: flex-start;
}

.demo-live > .list {
    margin: 0;

    &:not(.horizontal-list) {
        width: 26em;
    }
}
</style>
