# Progression Book Front
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Progression</Badge>

An open book seen from the front, whose pages turn one after the other: a loader for a wait, or a sign of work in progress.

<Demo name="atoms/progression-book-front-regular" wide knobs="size 40px 260px; duration 0.4s 5s" />

## Size, speed, colour

<Demo name="atoms/progression-book-front-custom" min="11em" />

## States

`once` plays when the book appears. Switch the colour to see it again.

<Demo name="atoms/progression-book-front-states" min="8em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/progression-book-front";
```

```html
<div class="progression-book-front use-brand" role="progressbar" aria-label="Loading">
    <span></span>
    <span></span>
    <span></span>
</div>
```

- Each child is a page: three of them. For more, change `$number`.
- The pages turn at once, with no class.
- Leave a little room above and below: a turning page rises out of the box.
- Give it `role="progressbar"` and an `aria-label`, without `aria-valuenow`. A book that only decorates takes `aria-hidden="true"`.

## Classes

| Class                    | Description                                                                              |
|:-------------------------|:-----------------------------------------------------------------------------------------|
| `progression-book-front` | The book. Each child element is one page                                                 |
| `animate-once`           | Every page turns one time, then the book rests open. In the role's active colours        |
| `animate-on-hover`       | Turns only on hover and on keyboard focus, in the role's active colours. Rests otherwise |
| `animate-on-active`      | The same, while the book also has `active`                                               |
| `animate-active`         | Always turning, in the active colours                                                    |
| `disabled`               | Rests open and fades to 25 %. Also `[disabled]` and `aria-disabled="true"`               |

## Variables

Set a `--progression-book-front-*` variable on the component itself, inline or from your own class. Set on a parent, most have no effect. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--progression-book-front-size`<br>`$size` | Width of the whole book. Everything else follows it | `100px` |
| `--progression-book-front-duration`<br>`$duration` | Time of one loop: every page turns once in it | `1s` |
| `$number` | How many pages get a delay. Compile time only | `3` |
| `$multiplier` | Wait between one page and the next, as a share of the loop. Compile time only | `0.2` |
| `--progression-book-front-main-color` | Fill of cover and pages. Normally set by the role | `--main-color`, then `--surface` |
| `--progression-book-front-on-main-color` | Outline and page edges, when set on the book. The role's on-colour does not reach them | `--on-surface` |
| `--progression-book-front-active-main-color` | Fill with an `animate-*` class engaged | `--active-main-color`, then the resting colour |
| `--progression-book-front-active-on-main-color` | Outline and page edges, engaged, when set on the book | the resting colour |
| `--progression-book-front-shadow-color` | Shade a page takes while it lifts | the book's own line colour, then `--on-main-color`, then `--on-surface` |
| `--progression-book-front-shadow-color-opacity` | Strength of that shade | `0.08` |
| `--progression-book-front-main-color-opacity` | Opacity of the fill | `1` |
| `--progression-book-front-on-main-color-opacity` | Opacity of the lines | `1` |
| `--progression-book-front-active-main-color-opacity` | Opacity of the fill, engaged | the resting opacity |
| `--progression-book-front-active-on-main-color-opacity` | Opacity of the lines, engaged | the resting opacity |
| `--progression-book-front-border-radius` | Corner radius of the book and of its pages | `--border-radius`, then none |
| `--progression-book-front-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/progression-book-front/index.scss";
</style>
