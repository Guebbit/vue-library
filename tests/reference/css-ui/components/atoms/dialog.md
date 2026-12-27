# Dialog
<Badge type="tip">Atom</Badge> <Badge type="info">Overlays</Badge>

The look of a native `<dialog>`: a box in the middle of the screen, a drawer at a side or a sheet from below. The browser opens it over everything, keeps the focus inside, closes it with Escape and gives the focus back. No script is shipped, and none is imitated.

<Demo name="atoms/dialog-basics" min="18em" knobs="width 16em 48em; padding 8px 40px; border-width 0px 12px; duration 0.1s 2s" />

The last tile is a dialog that is open in the page, held in a small frame, to show it at rest.

## Places

`dialog-start` and `dialog-end` make a drawer, at the side where the text starts or ends. `dialog-bottom` makes a sheet.

<Demo name="atoms/dialog-places" min="18em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/dialog";
```

```html
<button type="button" commandfor="trip" command="show-modal">Open</button>

<dialog class="dialog" id="trip" aria-labelledby="trip-title" closedby="any">
    <header class="dialog-header">
        <h2 class="dialog-title" id="trip-title">Your trip is booked</h2>
        <form method="dialog"><button class="dialog-close" aria-label="Close"></button></form>
    </header>
    <div class="dialog-content">
        <p>Two seats on the night train to Porto.</p>
    </div>
    <form method="dialog" class="dialog-footer">
        <button class="button button-tonal">Later</button>
        <button class="button" autofocus>See the tickets</button>
    </form>
</dialog>
```

- **Opening.** `commandfor` and `command="show-modal"` need Chrome 135, Firefox 144 or Safari 26.2. For older browsers add one line to the button, as the examples do: `onclick="this.command || document.getElementById('trip').showModal()"`.
- **Closing** needs no script: a button in a `<form method="dialog">` closes the dialog, and so does Escape. `closedby="any"` also closes it with a click outside, where the browser knows the attribute.
- The browser puts the focus on the first control, which is often the close button. Give `autofocus` to the control that should have it.
- A colour role on the dialog colours its line, and the buttons inside take it too.
- Only `dialog-content` scrolls. Give it `tabindex="0"` when its text is long: Safari's keyboard does not reach it otherwise. A form around the parts, as a direct child of the dialog, takes no box, so the content still scrolls inside it.
- The page behind cannot be used, but a wheel over the dark layer still scrolls it. To hold it, the page itself says `html:has(dialog:modal) { overflow: hidden; }`.
- Older browsers: before Chrome 117, Firefox 129 and Safari 17.5 the dialog opens at once. It is seen leaving in Chrome and Edge; in Firefox and Safari it closes at once.

## Classes

| Class | Description |
| :--- | :--- |
| `dialog` | The box, on a `<dialog>`. Opened with `showModal()` it lies over a dark layer; with `show()` it has the same place and the page stays in use |
| `dialog-header` | The first row: the title, and the close button at its end |
| `dialog-title` | The title, on a heading |
| `dialog-content` | The text. It scrolls when the box is as tall as the screen allows, and a line shows where more waits |
| `dialog-footer` | The actions, at the end of the last row. They wrap on a narrow screen |
| `dialog-close` | The close button, 44px for a finger. Leave it empty and it draws a cross; outside a header it lies in the corner of the box |
| `dialog-start`, `dialog-end` | A drawer, as tall as the screen, at the side where the text starts or ends |
| `dialog-bottom` | A sheet that rises from the lower edge |
| `dialog-sm`, `dialog-lg` | A narrower and a wider box: `22em` and `48em` |

## Variables

Set a `--dialog-*` variable on the dialog itself, inline or from your own class.

| Variable | What it does | Default |
|:--|:--|:--|
| `--dialog-width`<br>`$width` | Width of the box, of a drawer and of a sheet. Never more than the screen. `$width-sm` and `$width-lg` are the two sizes | `32em` |
| `--dialog-inset`<br>`$inset` | The least distance between the box and the edge of the screen | `16px` |
| `--dialog-padding`<br>`$padding` | Padding of the parts at the edge of the box; half of it lies between two parts | `24px` |
| `--dialog-border-radius`<br>`$border-radius` | Corner of the box. A drawer and a sheet have none at the edge of the screen | `2px` |
| `--dialog-border-width`<br>`$border-width` | Height of the coloured line along the first edge. `0px` for none | `4px` |
| `--dialog-main-color` | Colour of that line | the role's `--main-color`, then the text colour |
| `--dialog-overlay-opacity`<br>`$overlay-opacity` | Opacity of the layer over the page behind | `0.5` |
| `--dialog-overlay-color` | Colour of that layer | `--overlay-color`, then black |
| `--dialog-layer` | How high (z-index) a dialog opened with `show()` lies. One opened with `showModal()` is over everything | `100` |
| `--dialog-duration`<br>`$duration` | Time of the opening. Closing takes two thirds of it. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |

```scss
@use "@guebbit/css-ui/atoms/dialog" with (
    $width: 28em,
    $border-radius: 8px
);
```

<style lang="scss">
@use "../src/components/atoms/dialog";
@use "../src/components/atoms/button";
@use "../src/components/atoms/field";
@use "../src/components/atoms/input";
</style>
