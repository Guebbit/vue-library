# Panel Simple Typography
<Badge type="tip">Molecule</Badge> <Badge type="info">Panel</Badge>

A category, a title and a few paragraphs, for the start of an article or an entry in a list of posts.

<Demo name="molecules/panel-simple-typography-article" knobs="max-width 24ch 80ch; duration 0.1s 2s" />

## Forms

<Demo name="molecules/panel-simple-typography" only="link,active,colors" min="17em" />

## Use

```scss
@use "@guebbit/css-ui/molecules/panel-simple-typography";
```

```html
<a class="panel-simple-typography animate-on-hover" href="/lighthouse">
    <div class="panel-category">Field notes</div>
    <h3 class="panel-title">A quiet week</h3>
    <p class="panel-text">Wind, lamp oil, passing ships.</p>
</a>
```

- It paints no background. Without a role, category and title take the text colour of the place around them.
- It stands at the left of a wider place. `--panel-simple-typography-margin: 0 auto` puts it in the middle.
- It reacts only with one of the `animate-*` classes: the title takes a line.

## Classes

| Class | Description |
|:--|:--|
| `panel-simple-typography` | The panel. A `<div>`, an `<article>` or an `<a>` |
| `panel-category` | The category, with a short line before it |
| `panel-title` | The title |
| `panel-text` | A paragraph |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the panel also has `active` |
| `animate-active` | Always engaged |

## Variables

Set a `--panel-simple-typography-*` variable on the panel itself. A colour is three numbers, red green blue: `216 27 96`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-simple-typography-max-width`<br>`$max-width` | Longest line of text. `none`: as wide as its place | `65ch` |
| `--panel-simple-typography-margin`<br>`$margin` | Outer margin | `0` |
| `--panel-simple-typography-padding` | Padding | `--padding`, then none |
| `--panel-simple-typography-duration`<br>`$duration` | Time of the colour change | `var(--duration, 0.3s)` |
| `--panel-simple-typography-category-color` | Category and its line | the role's active colour, its main colour, the text colour |
| `--panel-simple-typography-active-category-color` | The same, engaged | the resting colour |
| `--panel-simple-typography-title-color` | Title | the role's main colour, then the text colour |
| `--panel-simple-typography-active-title-color` | Title, engaged | `--panel-simple-typography-title-color`, the role's active colour, the resting colour |
| `--panel-simple-typography-main-color` | The role's main colour, for this panel only | `--main-color` |
| `--panel-simple-typography-active-main-color` | The role's active colour, for this panel only | `--active-main-color`, then the main colour |

<style lang="scss">
@use "../src/components/molecules/panel-simple-typography/index.scss";
</style>
