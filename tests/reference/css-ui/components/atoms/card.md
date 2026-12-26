# Card
<Badge type="tip">Atom</Badge> <Badge type="info">Card</Badge>

A box of sections: header, media, content, footer.

<Demo name="atoms/card-regular" min="17em" knobs="padding 8px 48px; rounded-border-radius 0px 60px; duration 0.1s 2s" />

## More examples

- [Card Variants](/components/atoms/card-variants): fills, shadows and borders
- [Card Media & Icons](/components/atoms/card-media-icons): pictures, videos, icons, alerts
- [Card Showcase](/components/atoms/card-showcase): finished cards

## Use

```scss
@use "@guebbit/css-ui/atoms/card";
```

```html
<div class="card">
    <div class="card-content">
        <h3 class="card-title">Fir wood</h3>
        <p>An easy round walk, open all year.</p>
    </div>
</div>
```

- The card reacts only with one of the `animate-*` classes. A card that is one link is an `<a href>`.
- A button inside a card with a role takes the same role and is lost on it. Give it its own role, or `button-transparent`.
- On a picture use `card-overlay`: without it the text may not be readable. Inside it `--surface` and `--on-surface` are the overlay's colours.
- `disabled` is a look: a link or a button in the card still works.
- To change the corners set `--card-border-radius`, or use `card-rounded`. The pictures follow. With a radius of several values (`48px 0`) set `--card-image-border-radius` too.

## Classes

| Class | Description |
|:--|:--|
| `card` | The card: a column of sections |
| `card-header` | Top section, a row that wraps |
| `card-content` | Body section |
| `card-footer` | Bottom section, a row that wraps |
| `card-actions` | Row of buttons or icons |
| `card-container` | A part of the card with its own `card-background` |
| `card-title` | Title |
| `card-subtitle` | Subtitle, under the title or inside it |
| `card-icon` | Icon or small image, on an `svg` or an `img` |
| `card-icon-xs` | Smallest icon. Also `card-icon-sm`, `card-icon-lg`, `card-icon-xl` |
| `card-divider` | Line, on an `hr`. It shows once `--card-divider-color` is set |
| `card-media` | Image or video in the flow of the card |
| `card-background` | Image or video behind the content |
| `card-media-left` | Card as a row, media at the start of the line |
| `card-media-right` | Card as a row, media at the end of the line |
| `card-media-zoom` | The picture grows a little while the card is engaged. It lies inside a `card-media` box, or is a `card-background`. Still with reduced motion |
| `card-direction-row` | Card as a row |
| `card-direction-row-reverse` | Card as a row, reversed |
| `card-alert` | Icon or image column of an alert card |
| `card-alert-top` | On the card: the alert above the content. Also `card-alert-bottom`, `card-alert-left`, `card-alert-right` |
| `card-alert-centered` | Centres the alert in its column. Use it with one of the four above |
| `card-section-start` | Aligns a header, footer or actions row. Also `card-section-center`, `card-section-end` |
| `card-section-column` | Stacks a header, footer or actions row |
| `card-section-absolute` | Pins `card-actions` to the top corner, at the end of the line |
| `card-flat` | No shadow |
| `card-elevated` | Higher shadow |
| `card-outlined` | A line and no fill. Title and icons in the role colour, text in the page's |
| `card-tonal` | A tint of the role, text in the page's colour |
| `card-plain` | No fill and no shadow. Title and icons in the role colour, text in the page's |
| `card-transparent` | No fill, text in the page's colour |
| `card-blurred` | With `card-transparent`, `card-outlined` or `card-plain`: blurs what is behind, under a veil of the page's surface |
| `card-rounded` | Large corners, on the card and its media |
| `card-overlay` | On the card: a dark layer over the picture, and white text. Or an element that is only the layer |
| `card-has-overlay` | The white text, on the card or on a box that holds a `card-overlay` element |
| `border-active` | Border on every side. One side: `border-left-active`, `border-right-active`, `border-top-active`, `border-bottom-active` |
| `border-on-active` | The same while the card has `active`. One side: `border-left-on-active`, and `-right-`, `-top-`, `-bottom-` |
| `border-on-hover` | The same on hover and on keyboard focus. One side: `border-left-on-hover`, and `-right-`, `-top-`, `-bottom-` |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `animate-push-down` | With one of the three above: the engaged card moves down and loses its shadow |
| `show-on-active` | On a child: hidden until the card is engaged |
| `active` | State, with `animate-on-active` or a `border-*-on-active` class |
| `disabled` | The card does not react. The `disabled` attribute does the same |

## Variables

Set a size on the card itself. A colour also works from a parent. It is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-padding`<br>`$padding` | Padding at the card's edge. Half of it lies between two sections | `24px` |
| `--card-border-radius`<br>`$border-radius` | Corner radius | `6px` |
| `--card-image-border-radius`<br>`$image-border-radius` | Corner radius of media, and of the first and last section | the card's |
| `--card-rounded-border-radius`<br>`$rounded-border-radius` | Corner radius of `card-rounded` | `30px` |
| `--card-border-width`<br>`$border-width` | Width of the `border-*` classes. `card-outlined` takes half of it | `6px` |
| `--card-image-aspect-ratio`<br>`$image-aspect-ratio` | Shape of media: a ratio (`3 / 1`) on `img.card-media`, a percentage (`33%`) on a `div.card-media` | `--image-aspect-ratio` |
| `--card-divider-height`<br>`$divider-height` | Height of the divider | `2px` |
| `--card-alert-size`<br>`$alert-size` | Font size of the alert column | `1.5em` |
| `--card-overlay-opacity`<br>`$overlay-opacity` | Opacity of the overlay | `0.75` |
| `--card-active-overlay-opacity`<br>`$active-overlay-opacity` | Opacity of the engaged overlay | `null`: the resting opacity |
| `--card-duration`<br>`$duration` | Time of every transition | `var(--duration, 0.3s)` |
| `--card-tonal-opacity` | Share of the role in the fill of `card-tonal` | `--tonal-opacity`, then `12%` |
| `--card-active-tonal-opacity` | The same, engaged | `--active-tonal-opacity`, then `24%` |
| `--card-margin` | Outer margin | `--margin`, then none |
| `--card-main-color` | Fill and border. Title of outlined and plain | `--main-color`, then `--surface` |
| `--card-on-main-color` | Text | `--on-main-color`, then `--on-surface` |
| `--card-active-main-color` | Engaged fill | `--active-main-color`, then the resting fill with 8 % of its text colour |
| `--card-active-on-main-color` | Engaged text | `--active-on-main-color`, then the resting one |
| `--card-border-color` | Border, also of `card-outlined`. The same engaged | the role, then `--border-color` |
| `--card-title-color`, `--card-active-title-color` | Title and subtitle, at rest and engaged | the text colour |
| `--card-icon-color`, `--card-active-icon-color` | Icons, at rest and engaged | the text colour |
| `--card-divider-color`, `--card-active-divider-color` | Divider, at rest and engaged | none: no line |
| `--card-header-color`, `--card-on-header-color` | Fill and text of the header | no fill, the text colour |
| `--card-active-header-color`, `--card-active-on-header-color` | The same, engaged | the resting colour |
| `--card-footer-color`, `--card-on-footer-color` | Fill and text of the footer | no fill, the text colour |
| `--card-active-footer-color`, `--card-active-on-footer-color` | The same, engaged | the resting colour |
| `--card-overlay-color` | The overlay. `var(--main-color)` makes it a tint of the role | `--overlay-color`, then black |
| `--card-on-overlay-color` | Text on the overlay | `--on-overlay-color`, then white |
| `--card-active-overlay-color`, `--card-active-on-overlay-color` | The same two, engaged | the resting colour |
| `--card-main-color-opacity`, `--card-on-main-color-opacity`, `--card-border-color-opacity`, `--card-overlay-color-opacity`, `--card-on-overlay-color-opacity` | Opacity of each colour | the theme's variable of the same name (`--main-color-opacity`), then `1` |
| `--card-title-color-opacity`, `--card-icon-color-opacity`, `--card-divider-color-opacity`, `--card-header-color-opacity`, `--card-on-header-color-opacity`, `--card-footer-color-opacity`, `--card-on-footer-color-opacity` | Opacity of each colour | `1` |
| `--card-active-main-color-opacity`, `--card-active-on-main-color-opacity`, `--card-active-title-color-opacity`, `--card-active-icon-color-opacity`, `--card-active-divider-color-opacity`, `--card-active-header-color-opacity`, `--card-active-on-header-color-opacity`, `--card-active-footer-color-opacity`, `--card-active-on-footer-color-opacity`, `--card-active-overlay-color-opacity`, `--card-active-on-overlay-color-opacity` | Opacity of each engaged colour | the resting opacity |
| `--card-label-ink`, `--card-engaged-fill`, `--card-edge` | Private: the card writes them | |

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/atoms/card";
</style>
