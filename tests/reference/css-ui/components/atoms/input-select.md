# Input Select
<Badge type="tip">Atom</Badge> <Badge type="info">Inputs</Badge> <Badge type="info">Input</Badge>

The box of [Input](/components/atoms/input) around a choice: one of a list, several of a list, or tags that a person writes. Every form works without script but the last, and takes Input's appearances, sizes and states.

<Demo name="atoms/input-select-multiple" min="21em" knobs="tag-radius 0px 12px; list-radius 0px 20px; list-max-height 10em 26em" />

Several of a list: a `<details>` opens a list of real checkboxes, and the box shows a tag for each checked one. The cross of a tag is a `<label>` of its checkbox, so it works without script. `input-select-compact` counts them instead, radios make it a choice of one, and a `popover` list closes by Esc and by a click outside.

## One of a list

A native `<select>`. Where the browser hands its list over (Chrome 135, Safari 27), the open list is drawn here, with an icon and a second line in each option. Elsewhere the list is the browser's and the box is the same.

<Demo name="atoms/input-select-single" />

## Tags and chips

Tags beside a text field: your script adds and removes them. `input-select-chips` is a set of checkbox chips with no box, and needs no script.

<Demo name="atoms/input-select-tags" min="20em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/input-select";
```

```html
<div class="input-select input-select-paired input-outlined use-brand">
    <span class="input-select-tag">Basil<label class="input-select-remove" for="t1"></label></span>
    <span class="input-select-tag">Capers<label class="input-select-remove" for="t2"></label></span>
    <details>
        <summary class="input-select-toggle"><span class="input-select-placeholder">Toppings</span></summary>
        <div class="input-select-list" role="group" aria-label="Toppings">
            <label class="input-select-option"><input type="checkbox" id="t1" name="topping" value="basil" checked /> Basil</label>
            <label class="input-select-option"><input type="checkbox" id="t2" name="topping" value="capers" /> Capers</label>
        </div>
    </details>
</div>
```

- **Tags by themselves** (`input-select-paired`): write one tag for each option, in the same order, before the `<details>`. The first tag shows while the first option is checked, and so on, for the first 24 options (`$tag-pairs`). The options are children of the list; headings and the filter may lie between them.
- **Closing.** A `<details>` closes with a second click on the box. These lines add Esc and a click outside; a list with `popover`, opened by `<button class="input-select-toggle" popovertarget="…">`, has both from the browser.

    ```js
    const open = () => document.querySelectorAll('.input-select details[open]');
    addEventListener('click', (e) => open().forEach((d) => d.parentElement.contains(e.target) || (d.open = false)));
    addEventListener('keydown', (e) => e.key === 'Escape' && open().forEach((d) => { d.open = false; d.contains(e.target) && d.querySelector('summary').focus(); }));
    ```

- **A rich `<select>`** starts with `<button><selectedcontent></selectedcontent></button>`, and each option holds `input-select-icon` and `input-select-text` with an `input-select-note` in it. A browser without the new list shows the option's whole text on one line, so it must read well that way. Some frameworks remove elements inside `<option>` from their templates: set the markup as HTML there.
- **Filter.** Your script reads `input-select-filter` and sets `hidden` on the options that do not match. `input-select-empty` shows by itself when all are hidden.
- **Tags with a text field** are all script: add a tag on Enter, remove one with its `input-select-remove` button (give it a name: `aria-label="Remove Basil"`) and with Backspace in the empty field, keep the values in hidden inputs.
- The list is as wide as the box, so it stays on a phone's screen. Error on a box with a list: `input-error` on the root. Disabled: `disabled` on the root, and the attribute on each control.

## Classes

Appearances, shapes, sizes and states are Input's, with Input's names: `input-outlined`, `input-tonal`, `input-underlined`, `input-plain`, `input-flat`, `input-elevated`, `input-rounded`, `input-pill`, `input-xs` to `input-xl`, `input-error`, `input-success`, `input-readonly`, `loading`, `disabled`, and the three `animate-*` classes.

| Class | Description |
| :--- | :--- |
| `input-select` | The box, a `<div>`. It holds a `<select>`; or tags and a `<details>`; or tags and a text `<input>` |
| `input-select-paired` | On the root: the n-th tag shows only while the n-th option is checked |
| `input-select-compact` | On the root, with `input-select-paired`: the box stays one line, the tags are counted and not shown |
| `input-select-chips` | On the root: no box, a set of `input-select-chip` on the page |
| `input-select-toggle` | What opens the list: the `<summary>`, or a `<button popovertarget>`. A click anywhere in the box reaches it |
| `input-select-placeholder` | The words of the toggle. They leave when something is chosen, and stay its name for a screen reader |
| `input-select-count` | In the toggle: its text after the number of chosen options, "3 days chosen" |
| `input-select-list` | The floating list: a `<div role="group">` or a `<fieldset>`, in the `<details>` or with `popover` |
| `input-select-option` | A row: a `<label>` with a checkbox or a radio as its first child |
| `input-select-group` | A heading between the rows |
| `input-select-filter` | An `<input type="search">` at the top of the list |
| `input-select-empty` | The text of a list with no row left |
| `input-select-icon` | In a row or an `<option>`: an SVG, an image or a sign, 1.5em wide |
| `input-select-text` | In a row or an `<option>`: the words, when an icon or a note stands with them |
| `input-select-note` | In `input-select-text`: a second, smaller line |
| `input-select-tag` | A chosen value in the box. With `tabindex` it shows the focus ring; `disabled` fades it |
| `input-select-tag-error` | A tag whose value is wrong: an error line around it and a wavy line under the word |
| `input-select-remove` | In a tag: the cross. A `<button>` with a name, or an empty `<label for>` of the tag's checkbox |
| `input-select-chip` | In `input-select-chips`: a `<label>` with a checkbox or a radio as its first child |

## Variables

Set an `--input-select-*` variable on the box itself, inline or from your own class. Set on a parent, most have no effect.
A colour is three numbers, red green blue: `255 255 255`.

| Variable | What it does | Default |
| :-- | :-- | :-- |
| `--input-select-list-max-height`<br>`$list-max-height` | Height at which the list scrolls. Never more than 70% of the screen's height | `19em` |
| `--input-select-list-gap`<br>`$list-gap` | Room between the box and the list | `4px` |
| `--input-select-list-radius`<br>`$list-radius` | Corner of the list. A row has it less 4px | `8px` |
| `--input-select-tag-radius`<br>`$tag-radius` | Corner of a tag. `5em` for a pill | `6px` |
| `$tag-pairs` | `input-select-paired`: how many options can show a tag. A setting only: each one is a selector | `24` |
| `--input-select-accent-color` | Colour of what is chosen: tags, chips, marks, the tint of a row | `--main-color`, then `--on-surface` |
| `--input-select-layer` | How high (z-index) a box whose `<details>` is open lies over the rest | `10` |
| `--input-select-padding`<br>`$padding` | Padding of the box. The gap and every size derive from it | `8px` |
| `--input-select-border-radius`<br>`$border-radius` | Corner of the box, and of a chip | `2px` |
| `--input-select-border-width`<br>`$border-width` | Edge of a filled or tonal box | `1px` |
| `--input-select-outlined-border-width`<br>`$outlined-border-width` | Line of `input-outlined` and `input-underlined` | `2px` |
| `--input-select-main-color` | Fill of the box, or its line | `--main-color`, then `--surface` |
| `--input-select-on-main-color` | Text on the fill | `--on-main-color`, then `--on-surface` |
| `--input-select-error-color`, `--input-select-success-color` | Colours of the two states | `--error`, `--success`, then Input's |

Every other variable of [Input](/components/atoms/input#variables) exists here under `--input-select-`: the active colours, the opacities, `line-depth`, `tonal-opacity`, `placeholder-opacity`, `duration`, `border-color`, `margin`.

The list always has the page's colours, `--surface` and `--on-surface`, whatever fills the box.

<style lang="scss">
@use "../src/components/atoms/input-select";
</style>
