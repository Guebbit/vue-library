# Card Book
<Badge type="tip">Organism</Badge> <Badge type="info">Card</Badge>

A [Card](/components/atoms/card) posed as a book: a cover and a spine, turned towards the reader. For a shelf of books, films, courses or albums.

<Demo name="organisms/card-book-shelf" min="12em" knobs="tilt 0deg 60deg; spine-width 15px 90px; overlay-opacity 0 1" />

## Tint

The layer over the pictures is black. Give it another colour with `--card-book-overlay-color`.

<Demo name="organisms/card-book-tint" />

## States

<Demo name="organisms/card-book-regular" only="regular,video,active,disabled" />

## Use

```scss
@use "@guebbit/css-ui/organisms/card-book";
```

```html
<a class="card-book animate-on-hover" href="/book">
    <div>
        <div class="book-cover">
            <div class="card-content"><h3 class="card-title">Red Dunes</h3></div>
            <img class="card-media" src="cover.jpg" alt="">
        </div>
        <div class="book-spine" aria-hidden="true">
            <div class="card-header">Red Dunes</div>
            <img class="card-background" src="cover.jpg" alt="">
        </div>
    </div>
</a>
```

- The inner `<div>` is the part that turns: do not leave it out. The book is as large as its `card-media`.
- Leave room around the book: engaged, it comes out of its own box.
- It turns only with one of the `animate-*` classes. If it is not a link, add `tabindex="0"` for the keyboard.
- The spine repeats the title: `aria-hidden="true"` keeps a screen reader from reading it twice.
- Keep the texts short. The three sections of the cover do not push each other, and a title longer than the spine is cut.

## Classes

Every class of [Card](/components/atoms/card#classes) works inside the book, except `card-tonal` and `card-media-zoom`. Those that paint the card itself, such as `card-outlined` and `card-elevated`, paint the holder behind the book: give them a role, or the title takes the page's text colour.

| Class | Description |
|:--|:--|
| `card-book` | The book's holder. It paints nothing itself |
| `book-cover` | The cover |
| `book-spine` | The spine |
| `card-media` | In the cover: the image or video that gives the book its size |
| `card-background` | In the spine: the image that fills it |
| `card-header` | In the cover: top left. In the spine: the title, written down the spine |
| `card-content` | In the cover: the middle, centred |
| `card-footer` | In the cover: bottom right. In the spine: the bottom |
| `card-title` | A title, in a section |
| `card-icon` | An icon. In the spine's footer it is as wide as the spine |
| `animate-on-hover` | Turned further on hover and on keyboard focus |
| `animate-on-active` | Turned further while the book also has `active` |
| `animate-active` | Always turned further |
| `active` | State, with `animate-on-active` |
| `disabled` | The book does not turn. The `disabled` attribute does the same. A link still works |

## Variables

Set a size on the card itself. A colour may also stand on anything around it. A colour is three numbers, red green blue: `122 31 61`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-book-tilt`<br>`$tilt` | Angle the book is turned by | `25deg` |
| `--card-book-active-tilt`<br>`$active-tilt` | Angle when engaged | `50deg` |
| `--card-book-tilt-transform`<br>`$tilt-transform` | How far the book moves right and towards the reader. Keep it in step with the angle | `25px` |
| `--card-book-active-tilt-transform`<br>`$active-tilt-transform` | The same when engaged. Also the room kept above and below | `50px` |
| `--card-book-spine-width`<br>`$spine-width` | Width of the spine | `50px` |
| `--card-book-overlay-opacity`<br>`$overlay-opacity` | Opacity of the layer over the pictures | `0.75` |
| `--card-book-active-overlay-opacity`<br>`$active-overlay-opacity` | The same when engaged | the resting opacity |
| `--card-book-padding`<br>`$padding` | Padding of the sections | `24px` |
| `--card-book-duration`<br>`$duration` | Time the book takes to turn | `var(--duration, 0.3s)` |
| `--card-book-image-aspect-ratio`<br>`$image-aspect-ratio` | Shape of the cover: `2 / 3` | `--image-aspect-ratio`, then the picture's own |
| `--card-book-border-width`<br>`$border-width` | Border width of the Card classes that draw one | `6px` |
| `--card-book-border-radius`<br>`$border-radius` | Corner of the holder, seen with `card-outlined` | `6px` |
| `--card-book-rounded-border-radius`<br>`$rounded-border-radius` | Corner of `card-rounded` | `30px` |
| `--card-book-image-border-radius`<br>`$image-border-radius` | Corner of the media, with the Card classes that round it | `6px` |
| `--card-book-divider-height`<br>`$divider-height` | Height of a `card-divider` | `2px` |
| `--card-book-alert-size`<br>`$alert-size` | Font size of the alert column | `1.5em` |
| `--card-book-main-color` | Border, and the title and icons of an outlined book | `--main-color`, then `--surface` |
| `--card-book-on-main-color` | As in Card. The book's texts take `--card-book-on-overlay-color` | `--on-main-color`, then `--on-surface` |
| `--card-book-active-main-color`<br>`--card-book-active-on-main-color` | The same two when engaged | `--active-main-color` and `--active-on-main-color`, then the resting ones, the fill with 8 % of its text colour |
| `--card-book-title-color`<br>`--card-book-icon-color` | Title and subtitle; icons | the text colour |
| `--card-book-header-color`<br>`--card-book-on-header-color` | Header: fill and text | no fill, the text colour |
| `--card-book-footer-color`<br>`--card-book-on-footer-color` | Footer: fill and text | no fill, the text colour |
| `--card-book-divider-color` | Line of a `card-divider` | no line |
| `--card-book-overlay-color`<br>`--card-book-on-overlay-color` | Layer over cover and spine; texts and icons of the book | `--overlay-color`, then black; `--on-overlay-color`, then white |
| `--card-book-border-color` | Border | the role, then `--border-color` |
| `--card-book-active-title-color`<br>`--card-book-active-icon-color`<br>`--card-book-active-header-color`<br>`--card-book-active-on-header-color`<br>`--card-book-active-footer-color`<br>`--card-book-active-on-footer-color`<br>`--card-book-active-divider-color`<br>`--card-book-active-overlay-color`<br>`--card-book-active-on-overlay-color` | The same parts when engaged | the resting colour |
| `--card-book-main-color-opacity`<br>`--card-book-on-main-color-opacity`<br>`--card-book-overlay-color-opacity`<br>`--card-book-on-overlay-color-opacity`<br>`--card-book-border-color-opacity` | Opacity of that colour, `0` to `1` | the theme's variable of the same name, then `1` |
| `--card-book-title-color-opacity`<br>`--card-book-icon-color-opacity`<br>`--card-book-header-color-opacity`<br>`--card-book-on-header-color-opacity`<br>`--card-book-footer-color-opacity`<br>`--card-book-on-footer-color-opacity`<br>`--card-book-divider-color-opacity` | Opacity of that colour | `1` |
| `--card-book-active-main-color-opacity`<br>`--card-book-active-on-main-color-opacity`<br>`--card-book-active-overlay-color-opacity`<br>`--card-book-active-on-overlay-color-opacity`<br>`--card-book-active-title-color-opacity`<br>`--card-book-active-icon-color-opacity`<br>`--card-book-active-header-color-opacity`<br>`--card-book-active-on-header-color-opacity`<br>`--card-book-active-footer-color-opacity`<br>`--card-book-active-on-footer-color-opacity`<br>`--card-book-active-divider-color-opacity` | Opacity of that colour when engaged | the resting opacity |
| `--card-book-margin` | Outer margin | `--margin`, then none |
| `--card-book-label-ink`<br>`--card-book-engaged-fill`<br>`--card-book-edge` | Private: the card writes them | not for use |

<style lang="scss">
@use "../src/components/organisms/card-book";

// Docs only: the large pictures of the examples at the size of a tile.
.demo-live > .card-book .card-media:not([style]) {
  width: 220px;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}

// The picture of the footer, in step with the smaller cover: it stays clear of the title.
.demo-live > .card-book .book-cover .card-footer img {
  width: 56px;
  height: 56px;
}
</style>
