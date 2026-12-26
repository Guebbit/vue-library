# Highlight Rollup
<Badge type="tip">Atom</Badge> <Badge type="info">Highlight</Badge>

A fill that rolls in behind the content. Two variants: doors that tilt and open, and a sweep like a reflection on glass. For a button take [Button Expressive](/components/atoms/button-expressive), with `rollup-button`.

<Demo name="atoms/highlight-rollup-pictures" min="12em" knobs="duration 0.1s 2s" />

## Directions

<Demo name="atoms/highlight-rollup-directions" min="12em" knobs="duration 0.1s 2s; skew -75deg -5deg" />

## Doors

Hover the tiles: the first tilts, the others open.

<Demo name="atoms/highlight-rollup-doors" min="12em" knobs="tilt -30deg 30deg" />

## Mirror

<Demo name="atoms/highlight-rollup-glass" min="12em" knobs="opacity 0 1; rotation -90deg 90deg; active-rotation -90deg 90deg" />

## From a parent

A class on any ancestor moves the doors and mirrors inside it.

<Demo name="atoms/highlight-rollup-parent" only="doors,doors-open" min="17em" />

## On a filled element

On an element filled in the role colour add `highlight-invert`: the two colours change places.

<Demo name="atoms/highlight-rollup-invert" min="13em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/highlight-rollup";
```

```html
<a href="/fields" class="highlight-rollup highlight-rollup-skew-top-left animate-on-hover">The fields</a>
```

- The fill arrives only with one of the `animate-*` classes. For the keyboard, put it on a link or a button.
- Another element keeps its own size, type and corner.
- The doors have no padding: give the element a size, and keep the text off the line where they meet.
- The mirror is for pictures. On a plain box its corner looks like a stain.
- Doors and mirror do not work together on one element.

## Classes

| Class | Description |
|:--|:--|
| `highlight-rollup` | The element. The fill rolls in from the bottom |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the element also has `active` |
| `animate-active` | Always engaged |
| `disabled` | No reaction, faded to 25 %. The `disabled` attribute and `aria-disabled="true"` do the same |
| `highlight-invert` | On an element filled in the role colour: the fill takes the on-colour, the text the role colour |
| `highlight-rollup-reverse` | The fill comes from the opposite side |
| `highlight-rollup-horizontal` | The fill comes from the right; with `highlight-rollup-reverse`, from the left |
| `highlight-rollup-skew-top-left` | A slanted fill that comes from the top left corner |
| `highlight-rollup-skew-top-right` | A slanted fill that comes from the top right corner |
| `highlight-rollup-skew-bottom-left` | A slanted fill that comes from the bottom left corner |
| `highlight-rollup-skew-bottom-right` | A slanted fill that comes from the bottom right corner |
| `highlight-rollup-skew` | The same as `highlight-rollup-skew-top-left`; with `highlight-rollup-reverse`, of `highlight-rollup-skew-bottom-right` |
| `highlight-rollup-doors` | Two tilted panels behind the content |
| `highlight-rollup-doors-vertical` | The doors open sideways, and nothing of them stays |
| `highlight-rollup-doors-open-on-hover` | The doors open on hover, and while something inside has the focus |
| `highlight-rollup-doors-open-on-active` | The doors open while the element also has `active` |
| `highlight-rollup-doors-open-active` | The doors are always open |
| `highlight-rollup-mirror` | A slanted sweep over the content, for pictures. A click passes through it |
| `highlight-rollup-doors-animate-on-hover` | On a parent: the doors inside tilt on hover and on keyboard focus |
| `highlight-rollup-doors-animate-on-active` | On a parent: the doors inside tilt while the parent also has `active` |
| `highlight-rollup-doors-animate-active` | On a parent: the doors inside are always tilted |
| `highlight-rollup-doors-animate-open-on-hover` | On a parent: the doors inside open on hover and on keyboard focus |
| `highlight-rollup-doors-animate-open-on-active` | On a parent: the doors inside open while the parent also has `active` |
| `highlight-rollup-doors-animate-open-active` | On a parent: the doors inside are always open |
| `highlight-rollup-mirror-animate-on-hover` | On a parent: the sweep inside moves on hover and on keyboard focus |
| `highlight-rollup-mirror-animate-on-active` | On a parent: the sweep inside moves while the parent also has `active` |
| `highlight-rollup-mirror-animate-active` | On a parent: the sweep inside is always in its engaged place |

## Variables

Set a `--highlight-rollup-*` variable on the element itself. Set on a parent, most have no effect.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--highlight-rollup-padding`<br>`$padding` | Padding, on an element that brings none | `1em 2em` |
| `--highlight-rollup-duration`<br>`$duration` | Time the fill takes to arrive, and to leave | the theme's `--duration`, then `0.3s` |
| `--highlight-rollup-skew`<br>`$skew` | Slant of the skew fills | `-45deg` |
| `--highlight-rollup-skew-distance`<br>`$skew-distance` | How far outside the element the slanted fill waits | `-20px` |
| `--highlight-rollup-tilt`<br>`$tilt` | Tilt of the doors | `15deg` |
| `--highlight-rollup-opacity`<br>`$opacity` | Opacity of the mirror sweep | `0.2` |
| `--highlight-rollup-rotation`<br>`$rotation` | Rotation of the mirror sweep | `35deg` |
| `--highlight-rollup-position-top`<br>`$position-top` | Top offset of the mirror sweep | `-70%` |
| `--highlight-rollup-active-opacity`<br>`$active-opacity` | Opacity of the mirror sweep when engaged | `0.2` |
| `--highlight-rollup-active-rotation`<br>`$active-rotation` | Rotation of the mirror sweep when engaged | `10deg` |
| `--highlight-rollup-active-position-top`<br>`$active-position-top` | Top offset of the mirror sweep when engaged | `-40%` |
| `--highlight-rollup-main-color` | Fill, doors and sweep | `--main-color`, then `--on-surface` |
| `--highlight-rollup-on-main-color` | Text on the fill | `--on-main-color`, then `--surface` |
| `--highlight-rollup-active-main-color` | Fill when engaged | `--active-main-color`, then the resting colour |
| `--highlight-rollup-active-on-main-color` | Text when engaged | `--active-on-main-color`, then the resting colour |
| `--highlight-rollup-main-color-opacity` | Opacity of the fill | `1` |
| `--highlight-rollup-on-main-color-opacity` | Opacity of the text on the fill | `1` |
| `--highlight-rollup-active-main-color-opacity` | Opacity of the fill when engaged | the resting opacity |
| `--highlight-rollup-active-on-main-color-opacity` | Opacity of the text when engaged | the resting opacity |

<style lang="scss">
@use "../src/components/atoms/button/index.scss" as button; // the hosts of "On a filled element"
@use "../src/components/atoms/highlight-rollup/index.scss";

// Docs only: the element is seen at rest too.
.demo-live > .highlight-rollup:not(.button, .highlight-rollup-doors, .highlight-rollup-mirror) {
    background-color: rgb(128 128 128 / 0.14);
}
</style>
