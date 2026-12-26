# Highlight Popup
<Badge type="tip">Atom</Badge> <Badge type="info">Highlight</Badge>

A fill that arrives behind the content, in one of seven ways. For a button take [Button Expressive](/components/atoms/button-expressive): it has these fills and Button's sizes and variants.

<Demo name="atoms/highlight-popup-pictures" min="12em" knobs="duration 0.1s 2s; padding 0px 32px" />

## Effects

<Demo name="atoms/highlight-popup-border" min="11em" knobs="duration 0.1s 2s; border-width 1px 12px" />

## Without a border

<Demo name="atoms/highlight-popup-regular" only="horizontal,fill,slide" min="11em" />

## On a filled element

On an element filled in the role colour add `highlight-invert`: the two colours change places.

<Demo name="atoms/highlight-popup-invert" min="11em" />

## States

<Demo name="atoms/highlight-popup-states" min="11em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/highlight-popup";
```

```html
<a href="/coast" class="highlight-popup highlight-popup-slide animate-on-hover">The coast</a>
```

- The fill arrives only with one of the `animate-*` classes.
- For the keyboard, put it on a link or a `<button type="button">`.
- Another element, such as a card or a title, keeps its own padding and corner.
- A picture covers the fill: it shows in the padding around the picture.
- For `highlight-popup-bounce` put the label in a `<span>`, so it grows with the fill.

## Classes

| Class | Description |
|:--|:--|
| `highlight-popup` | The element. Alone it only adds the padding |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the popup also has `active` |
| `animate-active` | Always engaged |
| `disabled` | No reaction, faded to 25 %. The `disabled` attribute and `aria-disabled="true"` do the same |
| `highlight-popup-horizontal` | The fill opens from the centre to the left and right |
| `highlight-popup-vertical` | The fill opens from the centre to the top and bottom |
| `highlight-popup-explosion` | The border closes into the centre as the fill grows out of it |
| `highlight-popup-fill` | The fill grows from the centre as an ellipse |
| `highlight-popup-drop` | The fill starts larger than the element and settles onto it |
| `highlight-popup-bounce` | The fill grows from the centre, then bounces once |
| `highlight-popup-slide` | The fill slides in from the bottom left corner |
| `highlight-border` | A border in the fill colour, shown until the fill arrives |
| `highlight-invert` | On an element filled in the role colour: the fill takes the on-colour, the text the role colour |

## Variables

Set a `--highlight-popup-*` variable on the element itself. Set on a parent, most have no effect.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--highlight-popup-padding`<br>`$padding` | Padding | `1em 2em` |
| `--highlight-popup-border-width`<br>`$width` | Border width of `highlight-border` | `2px` |
| `--highlight-popup-duration`<br>`$duration` | Transition duration | `0.3s` |
| `--highlight-popup-delay`<br>`$delay` | Wait before the bounce of `highlight-popup-bounce` | nine tenths of `--highlight-popup-duration` |
| `--highlight-popup-slide-easing`<br>`$slide-easing` | Easing of `highlight-popup-slide`, with overshoot | `cubic-bezier(0.31, -0.105, 0.43, 1.59)` |
| `--highlight-popup-main-color` | Fill and border | `--main-color`, then `--on-surface` |
| `--highlight-popup-on-main-color` | Text on the fill | `--on-main-color`, then `--surface` |
| `--highlight-popup-active-main-color` | Fill and border when engaged | `--active-main-color`, then the resting colour |
| `--highlight-popup-active-on-main-color` | Text when engaged | `--active-on-main-color`, then `--highlight-popup-on-main-color` |
| `--highlight-popup-main-color-opacity` | Opacity of the fill and border | `1` |
| `--highlight-popup-on-main-color-opacity` | Opacity of the text on the fill | `1` |
| `--highlight-popup-active-main-color-opacity` | Opacity of the fill and border when engaged | the resting opacity |
| `--highlight-popup-active-on-main-color-opacity` | Opacity of the text when engaged | `--highlight-popup-on-main-color-opacity` |

<style lang="scss">
@use "../src/components/atoms/button/index.scss" as button; // the hosts of "On a filled element"
@use "../src/components/atoms/highlight-popup/index.scss";

// Docs only: a popup with no border is seen at rest too.
.demo-live > .highlight-popup:not(.button, .highlight-border) {
    background-color: rgb(128 128 128 / 0.14);
}
</style>
