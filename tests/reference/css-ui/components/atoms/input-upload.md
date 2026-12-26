# Input Upload
<Badge type="tip">Atom</Badge> <Badge type="info">Inputs</Badge>

A file field in the box of [Input](/components/atoms/input): one line, a zone to drop on, or a picture to change. The native `<input type="file">` does the work, so choosing, dropping and the keyboard need no script.

<Demo name="atoms/input-upload-zone" min="22em" knobs="dash 2px 24px; dash-gap 2px 24px; zone-padding 8px 48px" />

The input covers the whole zone. The strip at the foot is where the browser writes the name of the file, or how many there are. `input-upload-over` is the look while a file is held over the zone: your script sets it. The list is filled by your script too.

## One line

The browser's button is a part of the box, and the field is as tall as a text field. Appearances, sizes and states are Input's.

<Demo name="atoms/input-upload-inline" min="18em" />

## Avatar

Round, or square with `input-rounded`. The mark takes the colour of a state.

<Demo name="atoms/input-upload-avatar" min="8em" knobs="avatar-size 3em 9em; avatar-gap 0px 8px" />

## Use

```scss
@use "@guebbit/css-ui/atoms/input-upload";
```

```html
<label class="input-upload input-upload-zone input-outlined use-brand animate-on-hover">
    <span class="input-upload-icon" aria-hidden="true"></span>
    <span class="input-upload-text">Drop the poster here, or <span class="input-upload-browse">browse</span></span>
    <span class="input-upload-hint">PNG or PDF, up to 10 MB</span>
    <input type="file" />
</label>
```

- The input is a direct child of the root. As a `<label>` the root names it; on a `<div>`, give the input a label ([Field](/components/atoms/field) has one).
- The words of the button and "No file chosen" are the browser's, in the language of the person. They cannot be changed.
- Everything in a zone lies under the input: put no link or button in it.
- Disabled needs both: `disabled` on the root, and the attribute on the input.

What your script does:

| Form | The script |
|:--|:--|
| One line | Nothing |
| Zone | Nothing to choose, drop and show the name. For the look: add `input-upload-over` on `dragenter`, remove it on `dragleave` and `drop` |
| List | Make a row for each of `input.files`; set `value` on the `<progress>` and the text of the percent; then `input-success` or `input-error` on the row; do the work of the two buttons |
| Avatar | On `change`, set the `src` of the `<img>`: `URL.createObjectURL(input.files[0])` |

## Classes

Every class of [Input](/components/atoms/input#classes) works on the root: `input-outlined`, `input-tonal`, `input-lg`, `input-error`, `loading`, `disabled`, `animate-on-hover`.

| Class | Description |
|:--|:--|
| `input-upload` | The root, around one `<input type="file">`: a field of one line |
| `input-upload-zone` | On the root: the drop zone. `input-rounded` gives it rounder corners |
| `input-upload-avatar` | On the root: a round picture, an `<img>` inside. `input-rounded` makes it square |
| `input-upload-over` | On the root: a file is held over it. The dashes walk, the arrow moves, the colours are the engaged ones |
| `input-upload-icon` | An empty `<span>`: the drawn arrow of a zone, or the person of an avatar with no picture |
| `input-upload-text` | The line of text of a zone; the initials of an avatar |
| `input-upload-browse` | A word of the text with the look of a link |
| `input-upload-hint` | The small line: formats, size |
| `input-upload-edit` | An empty `<span>`: the mark on the corner of an avatar |
| `input-upload-list` | The list of files, a `<ul>`. A root of its own: it takes the role class too |
| `input-upload-file` | A row, a `<li>`. With `loading`, `input-success`, `input-error` or `disabled` |
| `input-upload-thumb` | The picture of a row, an `<img>`, or a `<span>` with the type: `PDF` |
| `input-upload-name` | The name, cut at the end. With two `<span>` inside, the first is cut and the second stays whole |
| `input-upload-meta` | The size, or what went wrong |
| `input-upload-progress` | A `<progress>`. Without `value` a piece of the bar runs |
| `input-upload-percent` | The number beside the bar |
| `input-upload-actions` | Holds the buttons of a row |
| `input-upload-remove`, `input-upload-retry` | On an `input-button`: a drawn cross, a drawn arrow. Give the button an `aria-label`, or words |

## Variables

Set an `--input-upload-*` variable on the root itself, or on the list for its rows. Every [variable of Input](/components/atoms/input#variables) exists under this name too: `--input-upload-padding`, `--input-upload-border-radius`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--input-upload-zone-padding`<br>`$zone-padding` | Room around the icon and the texts of a zone | `24px` |
| `--input-upload-zone-border-radius` | Corner of a zone | `12px`; `24px` with `input-rounded` |
| `--input-upload-dash`<br>`$dash` | Length of a dash of the zone's line | `8px` |
| `--input-upload-dash-gap`<br>`$dash-gap` | Gap between two dashes | `6px` |
| `--input-upload-march-duration`<br>`$march-duration` | Time a dash takes to reach the place of the next one | `0.6s` |
| `--input-upload-outlined-border-width`<br>`$outlined-border-width` | Width of the zone's line, and of the line of `input-outlined` | `2px` |
| `--input-upload-avatar-size`<br>`$avatar-size` | Width and height of an avatar | `5em` |
| `--input-upload-avatar-gap`<br>`$avatar-gap` | Between the line of an avatar and its picture | `3px` |
| `--input-upload-thumb-size`<br>`$thumb-size` | Picture or badge of a row | `2.5em` |
| `--input-upload-progress-height`<br>`$progress-height` | Height of the bar | `4px` |
| `--input-upload-list-gap`<br>`$list-gap` | Between two rows | `8px` |
| `--input-upload-main-color` | The role: line, tint, bar, badge | `--main-color`, then the page's text colour |

<style lang="scss">
@use "../src/components/atoms/input-upload";
@use "../src/components/atoms/field";
@use "../src/components/atoms/input";
</style>
