---
component: typography-special-title
description: 'A heading with a treatment: a drawing or a picture behind it, painted letters, a line, a band, parts that stand out or appear.'
category: text
tags: [hover, icon, image]
keywords: heading svg drawing gradient outline headline
preview: typography-special-title/typography-special-title-drawing-line-default#heartbeat
---

# Typography Special Title

<Demo name="typography-special-title/typography-special-title-drawing-default" min="12em" />

```vue-html
<UiTypographySpecialTitle :heading-level="2" letters="gradient">
    Clear skies ahead
</UiTypographySpecialTitle>
```

```vue-html
<UiTypographySpecialTitle :heading-level="2" animate="hover">
    <a href="/tickets">Doors</a>
    <UiTypographySpecialTitlePart when="appear">
        open
    </UiTypographySpecialTitlePart>
    at nine
</UiTypographySpecialTitle>
```

## Try it

### UiTypographySpecialTitle

<Playground of="UiTypographySpecialTitle" />

### UiTypographySpecialTitlePart

<Playground of="UiTypographySpecialTitlePart" />

## Line and drawing

The line shows where the title is wider than its drawing. The variable `line-gap` opens it in the middle.

<Demo name="typography-special-title/typography-special-title-drawing-line-default" wide />

## Letters

<Demo name="typography-special-title/typography-special-title-letters-default" min="17em" />

## Pictures

Behind the title, under a veil, or in the letters.

<Demo name="typography-special-title/typography-special-title-picture-default" wide />

## Line and band

<Demo name="typography-special-title/typography-special-title-lines-default" min="17em" />

## Parts

<Demo name="typography-special-title/typography-special-title-parts-default" min="17em" />

## States

<Demo name="typography-special-title/ours-states" min="17em" no-role />

## From Vue

<Demo name="typography-special-title/vue-title" min="17em" />

## Use

### You must

- Give `headingLevel` the level that follows the page's own headings. It has no default.
- Keep words that belong together in one `<span>`: the title is a row, and the spaces between its pieces are dropped.
- Write one short word in a part with `when`: it never breaks into lines.
- Hide the drawing from screen readers: `aria-hidden="true"` on an svg, `alt=""` on a picture.
- Give the drawing its size in `em`, and the title a `padding-block`: it does not grow with the drawing.
- On another background than the page's, set the variable `background-color`: the box of the drawing and the soft edge of the letters have the page's colour.

### Keyboard and screen readers

- A screen reader reads one heading with the whole phrase, hidden parts included, whether or not the title is engaged.
- For the keyboard, put a link inside a title with `animate="hover"`. On a phone a part that appears is always shown.
- A part that is only a sign, such as `/>`, is read aloud. Write `aria-hidden="true"` on it.
- With reduced motion a part changes at once.

### Good to know

- A tool that reads the plain text of the page and ignores the styles joins two parts into one word. Write <code v-pre>{{ ' ' }}</code> between them if that matters.
- Letters made of a picture are only as readable as the picture: use them large and bold.
- Over a drawing or a picture only `letters="outlined"` shows. On a band use plain letters or `shadow`: with a role, `depth` becomes a blot.
- `src` is decoration. A picture that says something is an `<img>` of its own.

<Api name="typography-special-title" />

<style>
/* One title fills its tile, at the size of a page title. Painted letters keep the width of their text. */
.page-typography-special-title .vp-raw > .typography-special-title {
    margin-block: 0.5em;
    font-weight: 700;
}

.page-typography-special-title
    .vp-raw
    > .typography-special-title:not(.title-with-gradient, .title-clipped) {
    width: 100%;
}

.page-typography-special-title .vp-raw > h3.typography-special-title {
    font-size: 2em;
}

/* The dark page is not the theme's background: the box of the drawing is told the page's own colour. */
.dark
    .page-typography-special-title
    .vp-raw
    > .typography-special-title:not(.title-overlay) {
    --typography-special-title-background-color: 27 27 31;
}
</style>
