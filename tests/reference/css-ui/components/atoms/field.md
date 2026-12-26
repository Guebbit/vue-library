# Field
<Badge type="tip">Atom</Badge> <Badge type="info">Inputs</Badge>

What stands around a form control: its label, a help line, an error line and a counter. It holds an [Input](/components/atoms/input), a plain native control or a group of them, and needs the CSS of none.

<Demo name="atoms/field-basics" min="20em" />

The error line takes the place of the help line when the control inside is invalid: with `aria-invalid="true"`, or by failing its own check after the person has typed. Both lines share one cell, so nothing below moves.

## In a form

A field and a [Button](/components/atoms/button) are made to stand together: the same corner, the same line, the same height at every size, and a label in the button's capitals. Put the colour role on the form: the label of the field in use takes it too.

<Demo name="atoms/field-form" min="18em" />

## Layouts

`field-horizontal` puts the label beside the control when the field itself is 30em wide, and above it when it is narrower. `field-floating` lets the label rest inside an empty control.

<Demo name="atoms/field-layouts" wide />

## Groups

A `<fieldset>` with a `<legend>` is a field too, for several controls under one label.

<Demo name="atoms/field-groups" min="20em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/field";
```

```html
<div class="field field-required">
    <label class="field-label" for="email">Email</label>
    <input id="email" type="email" required aria-describedby="email-help" aria-errormessage="email-error" />
    <p class="field-help" id="email-help">We send the tickets here.</p>
    <p class="field-error" id="email-error" aria-live="polite">Write an address with an @.</p>
</div>
```

- A colour role on the field, or on the form around it, colours the label of the field that has the focus (the active colour first) and the line of a plain native control. With the role on the Input alone, the label keeps the text colour.
- A plain native control gets the family's line, corner and type. The rule weighs one class: a class of yours on the control wins. A checkbox, a radio, a range or a file control stays the browser's.
- One control: every child that is not a part takes the same place. Put several controls in one `field-group`.
- Point `aria-describedby` at the help line and `aria-errormessage` at the error line. A hidden error line named in `aria-describedby` is read with every visit.
- `field-required` only draws the star: the control still needs `required`.
- `field-floating` reads `:placeholder-shown`: give the control a `placeholder`, a space is enough. It is for a control painted on the page (outlined, tonal, underlined, a native one), not for one filled with a role colour. A select keeps the label above.
- A horizontal group is a `<div role="group" aria-labelledby="…">` with a `<span class="field-label">`: Safari keeps a `<legend>` above its group.
- `field-horizontal` is a container: in a flex row give it a width. The counter is a text your script writes.

## Classes

| Class | Description |
| :--- | :--- |
| `field` | The wrapper: a `<div>`, or a `<fieldset>` for a group |
| `field-label` | The label: a `<label for>`, or the `<legend>` of a fieldset |
| `field-help` | The help line under the control |
| `field-error` | The error line, with its mark. Hidden until the field is invalid, then in the place of the help line |
| `field-counter` | A short text at the end of that line: `46 / 140` |
| `field-group` | Several controls in the place of one, in a row that wraps. `--field-group-direction: column` puts one under the other |
| `field-required` | A star after the label |
| `field-invalid` | Shows the error line, for a control that cannot say it itself |
| `field-horizontal` | The label beside the control, on its first line, when the field is wide enough |
| `field-floating` | The label rests inside the empty control and goes up to its line on focus or with a value |

## Variables

Set a `--field-*` variable on the field itself, inline or from your own class. Set on a parent, most have no effect.

| Variable | What it does | Default |
|:--|:--|:--|
| `--field-gap`<br>`$gap` | Distance between the label, the control and the line under it | `6px` |
| `--field-label-size`<br>`$label-size` | Type size of the label, which is written in capitals | `0.75em` |
| `--field-label-weight`<br>`$label-weight` | Weight of the label | `500` |
| `--field-message-size`<br>`$message-size` | Type size of the help line, the error line and the counter | `0.8125em` |
| `--field-label-width`<br>`$label-width` | `field-horizontal`: the widest the label's column gets | `10em` |
| `$horizontal-from` | `field-horizontal`: the width of the field from which the label lies beside the control. A setting only: a container query reads no variable | `30em` |
| `--field-float-inset`<br>`$float-inset` | `field-floating`: how far inside the control the label rests. The side padding of the control, more with an icon | `12px` |
| `--field-float-scale` | `field-floating`: how much larger the resting label is. Made from `$label-size`: set it too when you change `--field-label-size` | `1.333` |
| `--field-float-top` | `field-floating`: how far down the label rests in a `<textarea>` | `10px` |
| `--field-float-color` | `field-floating`: colour of the resting label | the text colour at 70% |
| `--field-group-direction` | Direction of `field-group`: `row` or `column` | `row` |
| `--field-error-color`<br>`$error-color` | Colour of the error line and of the star, mixed with the text colour, so that it can be read | `--error`, then `211 47 47` |
| `--field-duration`<br>`$duration` | Time of the change between help and error, and of the floating label. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |

```scss
@use "@guebbit/css-ui/atoms/field" with (
    $gap: 8px,
    $horizontal-from: 24em
);
```

<style lang="scss">
@use "../src/components/atoms/field";
@use "../src/components/atoms/input";
@use "../src/components/atoms/button";
</style>
