# Highlight Corner Ribbon
<Badge type="tip">Atom</Badge> <Badge type="info">Highlight</Badge>

A band of text across one corner of a card or a picture, folded behind its edges. For one short word: New, Sale, Sold out.

<Demo name="atoms/highlight-corner-ribbon-pictures" min="12em" knobs="size 80px 180px" />

## Corners

<Demo name="atoms/highlight-corner-ribbon" wide />

## Small

For a host of ordinary card size.

<Demo name="atoms/highlight-corner-ribbon-sm" wide />

## Use

```scss
@use "@guebbit/css-ui/atoms/highlight-corner-ribbon";
```

```html
<div style="position: relative">
    <img src="koi.svg" alt="Two koi in a pond">
    <div class="highlight-corner-ribbon ribbon-top-right">
        <span>New</span>
    </div>
</div>
```

- The host needs `position: relative`, and no `overflow: hidden`: the ribbon stands 5px out of it.
- In a bottom ribbon wrap the text in one more `<span>`, or it reads upside down.
- About 15 letters fit. A longer text is cut at both ends.
- The ribbon lies over the host's content: keep the corner free.
- On a filled card give the ribbon another role than the card's.

## Classes

| Class | Description |
|:--|:--|
| `highlight-corner-ribbon` | The ribbon. Its only child is the band with the text |
| `ribbon-top-left` | In the top-left corner of the host |
| `ribbon-top-right` | In the top-right corner of the host |
| `ribbon-bottom-left` | In the bottom-left corner of the host |
| `ribbon-bottom-right` | In the bottom-right corner of the host |
| `highlight-corner-ribbon-sm` | The small ribbon |

## Variables

Set a `--highlight-corner-ribbon-*` variable on the ribbon itself.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--highlight-corner-ribbon-size`<br>`$size` | Side of the corner the ribbon covers. The band and its text follow it | `150px` |
| `--highlight-corner-ribbon-height`<br>`$height` | Least height of the band. For a thinner band lower the padding too | `32% of {size}` |
| `--highlight-corner-ribbon-font-size`<br>`$font-size` | Text size | `12% of {size}` |
| `--highlight-corner-ribbon-padding`<br>`$padding` | Space above and below the text | `10% of {size}` |
| `$sm-size` | Size of `highlight-corner-ribbon-sm` | `100px` |
| `$sm-height` | Band height of `highlight-corner-ribbon-sm` | `30px` |
| `$sm-font-size` | Text size of `highlight-corner-ribbon-sm` | `14px` |
| `$sm-padding` | Space above and below the text of `highlight-corner-ribbon-sm` | `8px` |
| `--highlight-corner-ribbon-main-color` | Colour of the band | `--main-color`, then `--on-surface` |
| `--highlight-corner-ribbon-on-main-color` | Colour of the text | `--on-main-color`, then `--surface` |
| `--highlight-corner-ribbon-main-color-opacity` | Opacity of the band | `1` |
| `--highlight-corner-ribbon-on-main-color-opacity` | Opacity of the text | `1` |
| `--highlight-corner-ribbon-fold-color` | Colour of the two folds. A whole colour, such as `#036` | the band colour, 50% darker; with no role, half way to `--surface` |

<style lang="scss">
@use "../src/components/atoms/highlight-corner-ribbon/index.scss";

.corner-ribbon-host {
    position: relative;
    width: 100%;
    max-width: 560px;
    height: 330px;
    background: rgb(128 128 128 / 0.2);
}

.corner-ribbon-host-sm {
    max-width: 260px;
    height: 150px;
}
</style>
