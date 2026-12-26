---
pageClass: wide-page
aside: false
---

# Panel Action
<Badge type="tip">Molecule</Badge> <Badge type="info">panels</Badge>

A title, a text and buttons on a picture: the hero of a page, or a banner. For any other content on a picture, use [Panel](/components/atoms/panel).

<Demo name="molecules/panel-action-regular" wide knobs="overlay-opacity 0 1; padding 8px 80px; text-width 20ch 100ch" />

## Side actions

Without room beside the text, the buttons go under it.

<Demo name="molecules/panel-action-side-actions" wide />

## Place

<Demo name="molecules/panel-action-modes" min="24em" />

## Use

```scss
@use "@guebbit/css-ui/molecules/panel-action";
@use "@guebbit/css-ui/atoms/button";
```

```html
<div class="panel-action">
    <div class="panel-overlay"></div>
    <img class="panel-background" src="lake.jpg" alt="">
    <div class="panel-content">
        <h2 class="panel-title">Sleep on the lake</h2>
        <p>Three wooden cabins on the water.</p>
        <div class="panel-actions">
            <button type="button" class="button">Reserve</button>
        </div>
    </div>
</div>
```

- The buttons are [Buttons](/components/atoms/button): import them too.
- With side actions, put the title and the text in one container, beside `panel-actions`.
- A role class colours the buttons, never the panel.
- For a quiet second button use `button-transparent`: it takes the panel's white. An outlined or plain button without a role takes the page's text colour, dark on a light page.
- The content sets the height. For a taller panel set a `min-height`.

## Classes

Every other class of [Panel](/components/atoms/panel#classes) works too. The text shadow is always on, so `shadow-text-mode` changes nothing.

| Class | Description |
|:--|:--|
| `panel-action` | The panel. It needs no `panel` class |
| `panel-background` | The media |
| `panel-overlay` | The scrim |
| `panel-overlay-gradient` | On the panel, beside a scrim: only the foot goes dark, for `bottom-mode` |
| `panel-content` | The content, above the media and the scrim |
| `panel-title` | The title |
| `panel-actions` | The row of actions. It wraps |
| `panel-left-actions` | On the panel: the actions at the left, before the text |
| `panel-right-actions` | On the panel: the actions at the right, after the text |
| `centered-mode` | Everything in the centre |
| `bottom-mode` | Everything at the foot |
| `content-size-mode` | The media sets the size of the panel |

## Variables

Set a `--panel-action-*` variable on the panel itself. A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-action-overlay-opacity`<br>`$overlay-opacity` | Opacity of the scrim | `0.75` |
| `--panel-action-overlay-color`<br>`$overlay-color` | Colour of the scrim | `0 0 0` |
| `--panel-action-on-overlay-color`<br>`$on-overlay-color` | Colour of the content | `255 255 255` |
| `--panel-action-padding`<br>`$padding` | Padding of the content and space before the actions. Half of it lies between two other parts | `24px` |
| `--panel-action-text-width`<br>`$text-width` | Longest line of the title and of the text. `none`: the whole panel | `65ch` |
| `--panel-action-overlay-image` | An image, for example a gradient, in place of the scrim's colour | none; set by `panel-overlay-gradient` |
| `--panel-action-background-image` | `url()` of a `<div class="panel-background">`, set on the panel or on the `<div>` | `--background-image`, then `none` |
| `--panel-action-aspect-ratio` | Height of the media as a share of its width, for an iframe in `content-size-mode` | `--aspect-ratio`, then `0` |
| `--panel-action-overlay-color-opacity` | Opacity of the scrim's colour, on top of `--panel-action-overlay-opacity` | `1` |
| `--panel-action-on-overlay-color-opacity` | Opacity of the content's colour | `1` |
| `--background-image` | Older name of `--panel-action-background-image` | `none` |
| `--aspect-ratio` | Older name of `--panel-action-aspect-ratio` | `0` |
| `--duration` | Transition of the media: the theme's variable | the theme's |

<style lang="scss">
@use "../src/components/molecules/panel-action";
@use "../src/components/atoms/button";

// Docs only: a panel takes the whole tile.
.demo-live > .panel-action {
  width: 100%;
}
</style>
