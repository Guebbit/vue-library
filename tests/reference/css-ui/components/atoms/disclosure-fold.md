# Disclosure Fold
<Badge type="tip">Atom</Badge> <Badge type="info">Overlays</Badge>

A [Disclosure](/components/atoms/disclosure) made of thick coloured paper. The answer unfolds panel by panel, each in a colour of its own, and folds back under the title. Use it where an answer has two to six short parts: steps, prices, a programme.

<Demo name="atoms/disclosure-fold-basics" min="20em" knobs="unfold 0.2s 3s; bend 0px 16px; hue 0 60; shade 0% 40%" />

## In a pile

Leave a gap between the sheets. The same `name` keeps one open at a time.

<Demo name="atoms/disclosure-fold-pile" min="20em" />

## Variants

<Demo name="atoms/disclosure-fold-variants" min="20em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/disclosure-fold";
```

```html
<details class="disclosure-fold animate-on-hover">
    <summary class="disclosure-header">What is in the box?</summary>
    <div class="disclosure-content">
        <div class="disclosure-fold-panel">One loaf of sourdough.</div>
        <div class="disclosure-fold-panel">Six rolls with seeds.</div>
        <div class="disclosure-fold-panel">A jar of jam.</div>
    </div>
</details>
```

- The panels are direct children of `disclosure-content`. Without panels the answer is one sheet, which glides down.
- Panels of about the same height unfold best. After the sixth, the rest unfold together with it.
- The colours of the panels come from the role. A role without colour, such as black, gives shades of grey.
- It unfolds in Chrome 131, Firefox 143 and Safari 18.4. Older browsers open and close it at once, and in the oldest all panels have the colour of the title.
- Do not join sheets in a `disclosure-group`: that box is straight, and the paper is not.

## Classes

| Class | Description |
| :--- | :--- |
| `disclosure-fold` | The root: a `<details>` |
| `disclosure-header` | The title: the `<summary>`. While closed, the edges of the folded paper show under it |
| `disclosure-content` | The sheet: one element after the summary |
| `disclosure-fold-panel` | One panel of the sheet, between two folds |
| `disclosure-tonal` | Pale paper, in a tint of the role |
| `disclosure-outlined` | Paper in the colour of the page, its edge and folds drawn in the role colour |
| `disclosure-plain` | No paper: only the lines of the folds |
| `disclosure-transparent` | No paper, and the text colour of the place it sits in |
| `disclosure-plus` | A plus for the sign, which turns into a cross |
| `animate-on-hover` | The title takes the active colour under the pointer and with the keyboard focus, and the folded edges loosen |
| `animate-on-active` | The title keeps the active colour while the sheet is open |
| `disabled` | The title is faded and does not answer the pointer. For the keyboard, see [Disclosure](/components/atoms/disclosure#use) |

## Variables

| Variable | What it does | Default |
|:--|:--|:--|
| `--disclosure-fold-unfold`<br>`$unfold` | Time the whole sheet takes to unfold. It folds back in two thirds of it | `0.6s` |
| `--disclosure-fold-hue`<br>`$hue` | How far the hue of the panels turns from the one of the title, in degrees and without a unit: one panel forwards, one not, one back | `24` |
| `--disclosure-fold-shade`<br>`$shade` | How much lighter (under dark text) or darker (under light text) the panels are | `20%` |
| `--disclosure-fold-bend`<br>`$bend` | How much narrower the paper gets at a fold that points away. Keep it under the padding | `8px` |
| `--disclosure-fold-thickness`<br>`$thickness` | Thickness of the paper: its lower edge, and each folded edge under the title | `4px` |
| `--disclosure-fold-padding`<br>`$padding` | Room at the sides of the title and around the text of a panel | `16px` |
| `--disclosure-fold-border-radius`<br>`$border-radius` | Corner of the title. The panels have sharp ones | `2px` |
| `--disclosure-fold-outlined-border-width`<br>`$outlined-border-width` | Line of `disclosure-outlined` | `2px` |
| `--disclosure-fold-sign` | The sign: any mask image, such as `url(arrow.svg)` | a chevron |
| `--disclosure-fold-sign-turn`<br>`$sign-turn` | How far the sign turns when the sheet opens | `180deg` |
| `--disclosure-fold-duration`<br>`$duration` | Time of the title: its sign and its folded edges. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--disclosure-fold-main-color`<br>`--disclosure-fold-on-main-color` | Colour of the paper and of its text, in place of the role's. With `active-` before `main` or `on`: the engaged ones, for the title | the role |

```scss
@use "@guebbit/css-ui/atoms/disclosure-fold" with (
    $hue: 0,
    $thickness: 6px
);
```

<style lang="scss">
@use "../src/components/atoms/disclosure-fold";
</style>
