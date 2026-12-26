# Card Choose Option
<Badge type="tip">Organism</Badge> <Badge type="info">Cards</Badge> <Badge type="info">Buttons</Badge>

A [Card](/components/atoms/card) to choose one option from a list: a plan, an address, a delivery. Every row is one big button.

<Demo name="organisms/card-choose-option-delivery" knobs="icon-size 24px 80px; selected-opacity 0 0.6; border-radius 0px 40px" />

## Grid

<Demo name="organisms/card-choose-option-grid" knobs="icon-size 24px 80px; border-radius 0px 40px" />

## Several lists

<Demo name="organisms/card-choose-option-regular" />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-choose-option";
```

```html
<div class="card-choose-option">
    <div class="card-content">
        <h3 class="card-title">How should it arrive?</h3>
        <ul class="list-container">
            <li>
                <div>
                    <div class="list-icon"><svg class="button-icon">…</svg></div>
                    <div class="list-content"><h4 class="item-title">Express</h4></div>
                </div>
                <button type="button" class="list-button" aria-label="Choose Express" aria-pressed="true">…</button>
            </li>
        </ul>
    </div>
</div>
```

- Your script moves `aria-pressed="true"` to the chosen button. `active` on its `<li>` gives the same look, but a screen reader does not hear it.
- A `list-button` is an icon alone: it needs an `aria-label` with the option's name.
- An option that cannot be chosen needs `disabled` twice: the class on its `<li>`, the attribute on its button.
- A link inside a row's text is pressed for itself: it does not choose the option.
- Card, List and Button are built in: no other import is needed.

## Classes

The classes of [Card](/components/atoms/card#classes) work on the card, those of [Button](/components/atoms/button) on `list-icon` and `list-button`.

| Class | Description |
|:--|:--|
| `card-choose-option` | The card |
| `card-choose-option-grid` | On the card: the options beside each other, each in its own box |
| `card-content` | The section with the title and the lists |
| `card-title` | The title, with a line in the role colour |
| `card-subtitle` | A small text above a list |
| `list-container` | The options, on a `<ul>` |
| `list-icon` | The icon box of a row |
| `list-content` | The texts of a row |
| `item-title` | The name of the option |
| `item-sub-title` | The text under the name |
| `list-button` | The round button. Its area is the whole row |
| `button-icon` | The SVG inside `list-icon` and `list-button` |
| `active` | On a `<li>`: the chosen option. `aria-pressed="true"` on its button does the same |
| `disabled` | On a `<li>`: it cannot be chosen. `aria-disabled="true"` does the same |
| `animate-on-hover` | On the card: the title takes the active colour on hover and on keyboard focus |
| `animate-on-active` | The same while the card also has `active` |
| `animate-active` | The same, always |

## Variables

Set a `--card-choose-option-*` variable on the card itself. A colour is three numbers, red green blue: `0 188 212`. The list keeps its [`--list-*`](/components/atoms/list) variables on `list-container`, the icon box and the button their [`--button-*`](/components/atoms/button).

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-choose-option-icon-size`<br>`$icon-size` | Size of the icon box. The icon is half of it | `48px` |
| `--card-choose-option-inactive-color`<br>`$inactive-color` | Icon box of an option that is not chosen, with any role | `204 204 204` |
| `--card-choose-option-inactive-on-color`<br>`$inactive-on-color` | Icon in that box | `0 0 0` |
| `--card-choose-option-hover-opacity`<br>`$hover-opacity` | Tint of a row under the pointer or with the keyboard focus | `0.1` |
| `--card-choose-option-selected-opacity`<br>`$selected-opacity` | Tint of the chosen row | `0.16` |
| `--card-choose-option-disabled-opacity`<br>`$disabled-opacity` | Opacity of a `disabled` row | `--disabled-opacity`, then `0.25` |
| `--card-choose-option-main-color` | Title and its line | `--main-color`, then `--on-surface` |
| `--card-choose-option-on-main-color` | Icon of the chosen option, when there is no active partner | `--on-main-color`, then `--surface` |
| `--card-choose-option-active-main-color` | Chosen option, tints of the rows, title of an engaged card | `--active-main-color`, then the resting one |
| `--card-choose-option-active-on-main-color` | Icon of the chosen option | `--active-on-main-color`, then the resting one |
| `--card-choose-option-padding`<br>`$padding` | Padding of the sections | `24px` |
| `--card-choose-option-border-radius`<br>`$border-radius` | Corner radius of the card and of its rows | `6px` |
| `--card-choose-option-rounded-border-radius`<br>`$rounded-border-radius` | Corner radius of `card-rounded` | `30px` |
| `--card-choose-option-image-border-radius`<br>`$image-border-radius` | Corner radius of media, and of the first and last part | `6px` |
| `--card-choose-option-border-width`<br>`$border-width` | Width of the `border-*` classes. `card-outlined` takes half of it | `6px` |
| `--card-choose-option-duration`<br>`$duration` | Time of every transition | `var(--duration, 0.3s)` |
| `--card-choose-option-image-aspect-ratio`<br>`$image-aspect-ratio` | Shape of a `card-media`: a ratio on an `<img>`, a percentage on a `<div>` | `--image-aspect-ratio` |
| `--card-choose-option-divider-height`<br>`$divider-height` | Height of a `card-divider` | `2px` |
| `--card-choose-option-alert-size`<br>`$alert-size` | Font size of a `card-alert` | `1.5em` |
| `--card-choose-option-overlay-opacity`<br>`$overlay-opacity` | Opacity of a `card-overlay` | `0.75` |
| `--card-choose-option-active-overlay-opacity`<br>`$active-overlay-opacity` | The same, engaged | `null`: the resting opacity |
| `--card-choose-option-margin` | Outer margin | `--margin`, then none |
| `--card-choose-option-main-color-opacity`, `--card-choose-option-on-main-color-opacity` | Opacity of the two resting colours | `1` |
| `--card-choose-option-active-main-color-opacity`, `--card-choose-option-active-on-main-color-opacity` | Opacity of the two engaged colours | the resting opacity |
| `--card-choose-option-border-color`, `--card-choose-option-border-color-opacity` | Border colour and its opacity | the role, then `--border-color`; `1` |
| `--card-choose-option-header-color`, `--card-choose-option-on-header-color`, `--card-choose-option-active-header-color`, `--card-choose-option-active-on-header-color`, `--card-choose-option-footer-color`, `--card-choose-option-on-footer-color`, `--card-choose-option-active-footer-color`, `--card-choose-option-active-on-footer-color` | A header or footer: fill and text, at rest and engaged | as in Card |
| `--card-choose-option-title-color`, `--card-choose-option-active-title-color`, `--card-choose-option-icon-color`, `--card-choose-option-active-icon-color`, `--card-choose-option-divider-color`, `--card-choose-option-active-divider-color` | Title, icons and divider, at rest and engaged | as in Card |
| `--card-choose-option-overlay-color`, `--card-choose-option-on-overlay-color`, `--card-choose-option-active-overlay-color`, `--card-choose-option-active-on-overlay-color` | Overlay and the text on it, at rest and engaged | as in Card |
| `--card-choose-option-header-color-opacity`, `--card-choose-option-on-header-color-opacity`, `--card-choose-option-active-header-color-opacity`, `--card-choose-option-active-on-header-color-opacity`, `--card-choose-option-footer-color-opacity`, `--card-choose-option-on-footer-color-opacity`, `--card-choose-option-active-footer-color-opacity`, `--card-choose-option-active-on-footer-color-opacity`, `--card-choose-option-title-color-opacity`, `--card-choose-option-active-title-color-opacity`, `--card-choose-option-icon-color-opacity`, `--card-choose-option-active-icon-color-opacity`, `--card-choose-option-divider-color-opacity`, `--card-choose-option-active-divider-color-opacity`, `--card-choose-option-overlay-color-opacity`, `--card-choose-option-on-overlay-color-opacity`, `--card-choose-option-active-overlay-color-opacity`, `--card-choose-option-active-on-overlay-color-opacity` | Opacity of each colour above | as in Card |
| `--card-choose-option-label-ink`, `--card-choose-option-engaged-fill`, `--card-choose-option-edge` | Private: the card writes them | |

<style lang="scss">
@use "../src/components/organisms/card-choose-option";

// Docs only: a card is as wide as its place.
.demo-live > .card-choose-option:not(.card-choose-option-grid) {
  width: 420px;
}
</style>
