# Input Choice
<Badge type="tip">Atom</Badge> <Badge type="info">Inputs</Badge>

Everything one ticks: checkbox, radio, switch, segmented control, choice card and rating. The class goes on a `<label>` around a real `<input type="checkbox">` or `<input type="radio">`, which keeps the focus, the keyboard and its name for screen readers. For a label and an error line around a group, see [Field](/components/atoms/field).

<Demo name="atoms/input-choice-kinds" knobs="size 0.9em 2em; border-radius 0px 10px; duration 0.1s 2s" />

## Groups

On a group of labels the root draws one box of segments, or a row of stars. In a segmented control of radios one shape glides to the new choice; with checkboxes several can be on.

<Demo name="atoms/input-choice-groups" min="21em" />

## Sizes and states

Input's names: `input-xs` to `input-xl`, `input-error`, `input-success`, `input-readonly`.

<Demo name="atoms/input-choice-states" min="20em" />

## Make it yours

The lines and the mark are variables. The mark is any drawing, used as a mask: its colour stays the component's.

<Demo name="atoms/input-choice-yours" min="17em" knobs="border-width 0px 6px; mark-size 0.4 1.6" />

## Use

```scss
@use "@guebbit/css-ui/atoms/input-choice";
```

```html
<label class="input-choice use-brand animate-on-hover">
    <input type="checkbox" name="news" /> Send me offers
</label>

<div class="input-choice input-choice-segmented" role="radiogroup" aria-label="View">
    <label class="input-choice-segment"><input type="radio" name="view" checked /> Day</label>
    <label class="input-choice-segment"><input type="radio" name="view" /> Week</label>
</div>
```

- The input is a direct child of its label. A group needs a name: `role="radiogroup"` with `aria-label`, or a `<fieldset>` with a `<legend>`.
- A switch is `<input type="checkbox" role="switch">` with `input-choice-switch` on the label.
- Each star holds its name in an element: `<span>3 stars</span>`. It is read, not shown.
- The mixed state is the script's: `checkbox.indeterminate = true`. `input-choice-mixed` only shows it before the script runs.
- A box with `--input-choice-border-width: 0px` is not seen until it is ticked: give it `input-choice-tonal`.
- `input-readonly` stops the pointer, not the keyboard: a checkbox has no `readonly`. Stop the change in your script, or use `disabled`.

## Classes

| Class | Description |
| :--- | :--- |
| `input-choice` | The root: a `<label>` around one checkbox or radio and its text, or a group with `input-choice-segmented` or `input-choice-rating` |
| `input-choice-switch` | The checkbox is drawn as a track and a thumb |
| `input-choice-reverse` | The text first and the mark at the end of the row, at full width |
| `input-choice-card` | A tile with the mark in its corner. The whole tile is the label |
| `input-choice-mixed` | Shows a checkbox as mixed |
| `input-choice-tonal` | A pale fill of the role before the choice, in the box, the track and the card |
| `input-choice-outlined` | On a segmented box: a line around it in place of its fill |
| `input-choice-title` | A heavier first line |
| `input-choice-text` | A second line under the text |
| `input-choice-meta` | A line that stands out: a price |
| `input-choice-icon` | An icon in a card, on a tint of the role, or a small one in a segment |
| `input-choice-segmented` | On a group: one box of segments |
| `input-choice-segment` | One `<label>` of that box, around a radio or a checkbox |
| `input-choice-rating` | On a group: a row of stars |
| `input-choice-star` | One `<label>` of that row, around a radio and its name |
| `input-xs`, `input-sm` | Smaller sizes. They still react in a height of 24px |
| `input-lg`, `input-xl` | Larger sizes |
| `input-error` | The error state. Also with `aria-invalid="true"` on a control, or when a control fails its own check. An empty checkbox shows a mark |
| `input-success` | The success state |
| `input-readonly` | A dashed line, no answer to the pointer |
| `disabled` | The look of disabled, for the root. `disabled` on the control does it too, also for one segment or star |
| `animate-on-hover` | The answer to the pointer and to the keyboard: a tint, the active colours, the stars a click would give |

## Variables

Set a `--input-choice-*` variable on the root itself, inline or from your own class. Set on a parent, one with a default below has no effect; the colours and the mark have none, and reach every Input Choice inside. A colour is an RGB triplet; an opacity may follow it: `0 188 212 / 0.5`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--input-choice-size`<br>`$size` | Side of the box of a checkbox and a radio, height of a switch | `1.25em` |
| `--input-choice-border-width`<br>`$border-width` | Line of the box and of the track. A card and an outlined segmented box take half of it, a chosen card all of it. With its unit: `0px` for none | `2px` |
| `--input-choice-border-color` | Colour of the lines before the choice: box, track, card, segmented box, empty star | `--border-color`, then the text colour of the page at 60% |
| `--input-choice-active-border-color` | Colour of the lines when engaged or ticked | `--input-choice-border-color`, then the fill a tone deeper |
| `--input-choice-mark-icon` | The drawing of the mark, as a mask: `url(heart.svg)`, black where it is drawn. In a checkbox it replaces the check, in a rating the empty star; in a switch it lies on the thumb. A radio keeps its point | the check, the star; nothing on a thumb |
| `--input-choice-active-mark-icon` | The drawing when ticked, when it is another one. In a rating, the full star | `--input-choice-mark-icon` |
| `--input-choice-mark-color` | Colour of the mark before the choice. With it, a checkbox and a radio show their mark before they are ticked, and a switch colours its thumb. Not in the error state | none: no mark; the line colour in a switch |
| `--input-choice-mark-size` | Size of the mark, as a number: `1` is ours. Not for stars | `1`; `0.72` in a switch that is off |
| `--input-choice-active-mark-size` | Size of the mark when ticked | `--input-choice-mark-size`, then `1` |
| `--input-choice-border-radius`<br>`$border-radius` | Corner of a card and of the segmented box. A checkbox takes it up to a quarter of its side | `8px` |
| `--input-choice-switch-width`<br>`$switch-width` | Length of the track of a switch | `2.25em` |
| `--input-choice-star-size`<br>`$star-size` | Side of one star | `1.5em` |
| `--input-choice-padding`<br>`$padding` | Step of the distances: beside the mark, inside a segment and a card | `8px` |
| `--input-choice-duration`<br>`$duration` | Time of the mark, the thumb and the gliding shape. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--input-choice-main-color`<br>`--input-choice-on-main-color` | Colour of what is ticked, and of the mark on it when ticked | the role, then the text colour of the page |
| `--input-choice-active-main-color`<br>`--input-choice-active-on-main-color` | The same while engaged | the resting pair |
| `--input-choice-error-color`<br>`--input-choice-success-color` | Colours of the states | `--error`, `--success`, then Input's settings |
| `--input-choice-target` | Least height of what reacts | `24px`, `44px` for a finger from the medium size up |

```scss
@use "@guebbit/css-ui/atoms/input-choice" with (
    $size: 1.125em,
    $border-radius: 4px
);
```

<style lang="scss">
@use "../src/components/atoms/input-choice";
@use "../src/components/atoms/field";
</style>
