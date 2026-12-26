# Typography Special Title
<Badge type="tip">Atom</Badge> <Badge type="info">Typography</Badge>

A heading with a treatment: a drawing or a picture behind it, painted letters, a line, a band, parts that stand out or appear.

<Demo name="atoms/typography-special-title-drawing" min="12em" knobs="padding-block 0em 3em; line-height 0.02em 1em" />

## Line and drawing

The line shows where the title is wider than its drawing. `--typography-special-title-line-gap` opens it in the middle.

<Demo name="atoms/typography-special-title-drawing-line" wide knobs="line-height 0.02em 1em; line-gap 0em 8em" />

## Letters

<Demo name="atoms/typography-special-title-letters" min="17em" knobs="depth 0em 0.4em; gradient-angle 0deg 360deg; outline-width 0.01em 0.1em" />

## Pictures

Behind the title, under a veil, or in the letters.

<Demo name="atoms/typography-special-title-picture" wide knobs="padding-block 0em 3em; overlay-opacity 0 1" />

## Line and band

<Demo name="atoms/typography-special-title-lines" min="17em" knobs="line-height 0.02em 0.6em" />

## Parts

<Demo name="atoms/typography-special-title-parts" min="17em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/typography-special-title";
```

```html
<h2 class="typography-special-title title-with-drawing" style="--typography-special-title-padding-block: 1.1em">
    Solstice
    <svg class="special-title-drawing" style="width: 3em; height: 3em" viewBox="0 0 100 100" aria-hidden="true">…</svg>
</h2>
```

- The drawing is `1em` wide and tall until you give it a size, in `em`. The title does not grow with it: set `--typography-special-title-padding-block`. Give it `aria-hidden="true"`.
- The box of the drawing and the soft edge of the letters have the page's colour. On another background set `--typography-special-title-background-color`.
- The title is a row, and the spaces between its pieces are dropped: keep words that belong together in one `<span>`. A part that appears or disappears is one short word.
- `title-with-gradient` and `title-clipped` make the title as wide as its text. Letters made of a picture are only as readable as the picture: use them large and bold.
- For the keyboard, put a link inside a title with `animate-on-hover`. On a phone the hidden part is always shown.

## Classes

| Class | Description |
|:--|:--|
| `typography-special-title` | The title |
| `title-with-drawing` | A drawing behind the text. A role colours the drawing, never the text |
| `special-title-drawing` | Child: the `<svg>` or `<img>`, centred on the title |
| `title-with-picture` | A picture behind the text, from `--typography-special-title-image` |
| `title-overlay` | With `title-with-picture`, over a photograph: a black veil, white text, the picture fills the title |
| `title-clipped` | With `title-with-picture`: the picture is seen through the letters only |
| `title-with-line` | A rule on each side of the text. With a drawing or a picture: one line behind both |
| `title-with-band` | A band behind the title, taller than the text |
| `title-with-gradient` | Letters painted from the role colour to a second colour |
| `title-with-depth` | Solid letters: their side shows in the role colour |
| `title-outlined` | Letters with an outline in the text colour. Engaged, they take the active colour; with no role they are hollow, and fill |
| `title-with-shadow` | A soft shadow under the text |
| `special-title-enlarge` | Child: twice the size, never wrapped |
| `special-title-color` | Child: text in the role colour |
| `special-title-highlight` | Child: the role colour behind, the role's text colour on it |
| `special-title-appear-on-active` | Child: hidden; appears when the title is engaged |
| `special-title-disappear-on-active` | Child: disappears when the title is engaged |
| `animate-on-hover` | Engaged on hover and on keyboard focus of a link inside the title |
| `animate-on-active` | Engaged while the title also has `active` |
| `animate-active` | Always engaged |

## Variables

Set a `--typography-special-title-*` variable on the title itself.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--typography-special-title-padding-block`<br>`$padding-block` | Room above and below the text, for a drawing or a picture taller than one line | `0` |
| `--typography-special-title-line-height`<br>`$line-height` | Thickness of the line | `0.2em` |
| `--typography-special-title-line-gap`<br>`$line-gap` | Opening in the middle of the line behind a drawing | `0em` |
| `--typography-special-title-border-style`<br>`$border-style` | Style of the rules of `title-with-line`: `dashed`, `dotted` | `solid` |
| `--typography-special-title-depth`<br>`$depth` | How far the side of `title-with-depth` reaches | `0.12em` |
| `--typography-special-title-outline-width`<br>`$outline-width` | Line of the hollow letters | `0.03em` |
| `--typography-special-title-gradient-angle`<br>`$gradient-angle` | Direction of the gradient | `90deg` |
| `--typography-special-title-gradient-color` | Second colour of the gradient | the role colour, a step round the colour wheel |
| `--typography-special-title-gradient-color-opacity` | Its opacity | `1` |
| `--typography-special-title-image` | Picture of `title-with-picture` | `none` |
| `--typography-special-title-image-size` | Size of that picture | `auto`; `cover` with `title-overlay` and `title-clipped` |
| `--typography-special-title-overlay-opacity`<br>`$overlay-opacity` | Strength of the veil over the picture | `0`; `0.5` with `title-overlay` |
| `--typography-special-title-overlay-color` | Colour of the veil | `0 0 0` |
| `--typography-special-title-adjust`<br>`$adjust` | Top margin of an enlarged child: a negative value lifts it | `0` |
| `--typography-special-title-line-duration`<br>`$line-duration` | Time a part takes to appear, and hollow letters to fill | `0.2s` |
| `--typography-special-title-main-color` | Drawing, line, gradient, side, outlined letters, coloured and highlighted parts, text on a band | `--main-color`, then `--on-surface` |
| `--typography-special-title-on-main-color` | Band, text of a highlighted part | `--on-main-color`, then `--on-surface` (band) or `--surface` |
| `--typography-special-title-text-color` | Text of a title with a drawing or a picture | `--on-surface`; white with `title-overlay` |
| `--typography-special-title-background-color` | What is behind a title with a drawing or a picture: the box of the drawing, the soft edge of the letters, the fill behind a picture | `--background-color`, `--background`, `--surface`, then the reverse of the text colour |
| `--typography-special-title-shadow-color` | Colour of the soft shadow | `--shadow-color`, then `0 0 0` |
| `--typography-special-title-main-color-opacity` | Opacity of the main colour | `--main-color-opacity`, then `1` |
| `--typography-special-title-on-main-color-opacity` | Opacity of the band | `--on-main-color-opacity`, then `1` |
| `--typography-special-title-text-color-opacity` | Opacity of that text | `1` |
| `--typography-special-title-background-color-opacity` | Opacity of the box of the drawing. `0` shows what is behind it | `--background-color-opacity`, then `1` |

<style lang="scss">
@use "../src/components/atoms/typography-special-title/index.scss";

// Docs only: one title fills its tile, at the size of a page title. Painted letters keep the width of their text.
.demo-live > .typography-special-title {
    margin-block: 0.5em;
    font-weight: 700;

    &:not(.title-with-gradient, .title-clipped) {
        width: 100%;
    }
}

.demo-live > h3.typography-special-title {
    font-size: 2em;
}

// The dark docs page is not the theme's `--background`: the box of the drawing is told the page's own colour.
.dark .demo-live > .typography-special-title:not(.title-overlay) {
    --typography-special-title-background-color: 27 27 31;
}
</style>
