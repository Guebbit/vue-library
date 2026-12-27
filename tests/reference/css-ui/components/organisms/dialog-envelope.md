---
pageClass: wide-page
aside: false
---

# Dialog Envelope
<Badge type="tip">Organism</Badge> <Badge type="info">Overlays</Badge>

An envelope lies on the page. Pressed, it comes to the middle of the screen, its flap opens and a letter rises out of it: an invitation, a gift, a prize, a newsletter. It is a [Dialog](../atoms/dialog), so the browser keeps the focus, closes it with Escape and gives the focus back. For an everyday question take Dialog itself.

<Demo name="organisms/dialog-envelope-basics" min="19em" knobs="duration 0.1s 2s" />

## The letter

How it rests once it is open, held here in a small frame: the letter alone, with `dialog-envelope-confetti`, with `dialog-envelope-airmail`.

<Demo name="organisms/dialog-envelope-open" min="18em" knobs="padding 8px 40px; border-width 0px 16px" />

## Use

```scss
@use "@guebbit/css-ui/organisms/dialog-envelope";
```

```html
<button type="button" class="dialog-envelope-opener animate-on-hover" commandfor="supper" command="show-modal">
    <strong>For Nora</strong> A summer supper
</button>
<dialog class="dialog-envelope" id="supper" aria-labelledby="supper-title" closedby="any">
    <form method="dialog" class="dialog-envelope-letter">
        <header class="dialog-header">
            <h2 class="dialog-title" id="supper-title">Supper under the lanterns</h2>
            <button class="dialog-close" aria-label="Close"></button>
        </header>
        <div class="dialog-content"><p>Saturday, 14 June, at eight.</p></div>
        <footer class="dialog-footer"><button class="button" autofocus>I will be there</button></footer>
    </form>
</dialog>
```

- Everything one reads goes inside `dialog-envelope-letter`. As a `<form method="dialog">` each button in it closes the dialog, without script.
- Put the dialog right after its opener. Then the envelope on the page is the one that opens: it leaves its place while the letter is out. Any other button can open it too. With no opener right before the dialog, the envelope comes from the middle.
- The seal takes one to three letters: `style="--dialog-envelope-seal: 'M'"`, the same on both.
- Opening in browsers without `commandfor`, closing with a click outside and `autofocus` work as in [Dialog](../atoms/dialog#use).
- Older browsers open at once. The flight from the opener needs anchor positioning, and in Firefox it is a jump; the letter is seen going back in Chrome and Edge, and Firefox and Safari close at once.

## Classes

| Class | Description |
| :--- | :--- |
| `dialog-envelope` | The envelope and its letter, on a `<dialog>` |
| `dialog-envelope-letter` | The letter: the box around all the parts. It is as tall as its text, and `dialog-content` scrolls when the screen is too low: give it `tabindex="0"` when its text is long |
| `dialog-envelope-media` | A picture along the top of the letter. On a low screen it gives its room to the text |
| `dialog-envelope-opener` | The closed envelope on the page, on a `<button>`. Its text is the address |
| `dialog-envelope-airmail` | Pale paper with a striped border. On the dialog and on its opener |
| `dialog-envelope-confetti` | Bits of paper fly out with the letter. On the dialog |
| `dialog-header`, `dialog-title`, `dialog-content`, `dialog-footer`, `dialog-close` | The parts of [Dialog](../atoms/dialog#classes) |
| `dialog-sm`, `dialog-lg` | A smaller and a larger envelope: `22em` and `48em`. The drawers and the sheet of Dialog are not for this one |
| `animate-on-hover` | On the opener: the flap lifts under the pointer and on keyboard focus |
| `disabled` | On the opener, only a look: it fades and the flap stays down. The `disabled` attribute looks the same and also stops the click and the keyboard |

## Variables

Set them on the dialog; the colours, the seal, the corner and the time on the opener too. Colours are `R G B`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--dialog-envelope-main-color` | The paper of the envelope and the line of the letter | `--main-color`, then the text colour |
| `--dialog-envelope-on-main-color` | The text on the opener | `--on-main-color`, then `--surface` |
| `--dialog-envelope-seal` | The text on the seal, in quotes | none |
| `--dialog-envelope-seal-color` | The seal and the lining | `--active-main-color`, then `--main-color`, then `--surface` |
| `--dialog-envelope-on-seal-color` | The text on the seal | `--active-on-main-color`, then `--on-main-color`, then `--on-surface` |
| `--dialog-envelope-opener-width`<br>`$opener-width` | Width of the envelope on the page | `18em` |
| `--dialog-envelope-width`<br>`$width` | Width of the open envelope. Never more than the screen | `34em` |
| `--dialog-envelope-inset`<br>`$inset` | The least distance to the edge of the screen | `16px` |
| `--dialog-envelope-padding`<br>`$padding` | Padding inside the letter | `24px` |
| `--dialog-envelope-border-radius`<br>`$border-radius` | Corners of the envelope and of the letter | `2px` |
| `--dialog-envelope-border-width`<br>`$border-width` | Height of the line along the top of the letter. `0px` for none | `4px`, `8px` with airmail |
| `--dialog-envelope-overlay-opacity`<br>`$overlay-opacity` | Opacity of the layer over the page behind | `0.5` |
| `--dialog-envelope-overlay-color` | Colour of that layer | `--overlay-color`, then black |
| `--dialog-envelope-layer` | How high (z-index) one opened with `show()` lies | `100` |
| `--dialog-envelope-duration`<br>`$duration` | Time of the closing. The opening takes twice as long | `var(--duration, 0.3s)` |

<style lang="scss">
@use "../src/components/organisms/dialog-envelope";
@use "../src/components/atoms/button";
@use "../src/components/atoms/field";
@use "../src/components/atoms/input";
</style>
