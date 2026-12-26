# Card Diorama
<Badge type="tip">Organism</Badge> <Badge type="info">Card</Badge>

A small stage behind a frame, as a paper theatre: two to five pictures stand at different depths, with the title in front. At rest the card is turned a little. Engaged, it turns to face you and the planes slide into line, each by its own depth. For a destination, a game, a film, a product that deserves a scene.

<Demo name="organisms/card-diorama-regular" min="17em" knobs="turn 0deg 24deg; depth-step 0cqi 12cqi; duration 0.2s 2s" />

The card turns on hover and on keyboard focus (`animate-on-hover`), or while it has `active`. Every layer stays inside the frame.

## Formats

Upright, swaying by itself, or with two layers and no frame.

<Demo name="organisms/card-diorama-formats" min="15em" />

`card-diorama-drift` holds still under the pointer and while the keyboard focus is inside it. Left alone it stops where it is.

## Use

```scss
@use "@guebbit/css-ui/organisms/card-diorama";
```

```html
<article class="card-diorama animate-on-hover" tabindex="0">
    <img class="card-diorama-layer" alt="" src="sky.svg" />
    <img class="card-diorama-layer" alt="" src="hills.svg" />
    <img class="card-diorama-layer" alt="" src="trees.svg" />
    <div class="card-diorama-content">
        <h3 class="card-diorama-title">Lake Orvelle</h3>
    </div>
</article>
```

- Write the layers from the farthest to the nearest. The last is one step behind the frame, the one before it two. Set `--card-diorama-depth` on a layer to place it yourself: `0` does not move, a larger number moves more.
- Every layer but the first needs a transparent ground. A layer is cut a little on each side to hide its slide: keep what matters away from its edges. An inline `<svg>` needs `preserveAspectRatio="xMidYMid slice"`.
- The keyboard must reach the card: make the card an `<a>`, put a link in its text, or give it `tabindex="0"`. Inside an `<a>` write the texts as `<span>`.
- A touch screen has no hover. There use `card-diorama-drift animate-active`, or `animate-on-active` with `active` on the chosen card.
- The card is as wide as its container, and it grows when the text is taller than the window.

## Classes

| Class | Description |
|:--|:--|
| `card-diorama` | The card. Its border is the frame |
| `card-diorama-layer` | A plane of the scene: an `<img>`, an inline `<svg>`, a `<video>` or a `<div>` with a background |
| `card-diorama-content` | The texts, on a dark ground at the bottom of the window |
| `card-diorama-title` | The title |
| `card-diorama-subtitle` | A short line in small capitals: the place, the date, the kind |
| `card-diorama-reverse` | Turned to the other side |
| `card-diorama-portrait` | An upright window, 3 to 4 |
| `card-diorama-drift` | Engaged, the card sways from side to side and does not face you |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the card also has `active` |
| `animate-active` | Always engaged |
| `animate-once` | With `card-diorama-drift`: one sway there and back |
| `disabled` | The card does not react. `aria-disabled="true"` does the same |

## Variables

Set a `--card-diorama-*` variable on the card itself; only `--card-diorama-depth` goes on a layer. A colour is three numbers, red green blue: `0 0 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--card-diorama-depth` | On a layer: its distance behind the frame, in steps. Negative is in front | from the order, `1` to `5` |
| `--card-diorama-depth-step`<br>`$depth-step` | Length of one step of depth: `7cqi` is 7 % of the card's width. `0px` makes the scene flat | `7cqi` |
| `--card-diorama-turn`<br>`$turn` | Angle of the card at rest, around its upright axis | `14deg` |
| `--card-diorama-lean`<br>`$lean` | Angle its top leans back at rest | `5deg` |
| `--card-diorama-perspective`<br>`$perspective` | Distance of the eye. Smaller is stronger | `900px` |
| `--card-diorama-duration`<br>`$duration` | Time the card takes to turn | `0.6s` |
| `--card-diorama-drift-duration`<br>`$drift-duration` | Time of one sway of `card-diorama-drift`, from one side to the other | `7s` |
| `--card-diorama-ratio`<br>`$ratio` | Width to height of the card | `4 / 3` |
| `--card-diorama-frame-width`<br>`$frame-width` | Width of the frame. `0px` is no frame | `10px` |
| `--card-diorama-frame-depth`<br>`$frame-depth` | Thickness of the frame: its inner side shows while the card is turned | `14px` |
| `--card-diorama-border-radius`<br>`$border-radius` | Corner radius of the card | `14px` |
| `--card-diorama-padding`<br>`$padding` | Padding of the texts | `20px` |
| `--card-diorama-overlay-color`<br>`$overlay-color` | Colour of the ground under the texts | `0 0 0` |
| `--card-diorama-overlay-opacity`<br>`$overlay-opacity` | Opacity of that ground. Under `0.7` white text is no longer sure to be read on a light picture | `0.7` |
| `--card-diorama-on-overlay-color`<br>`$on-overlay-color` | Colour of the texts | `255 255 255` |
| `--card-diorama-main-color` | Colour of the frame | `--main-color`, then a light tone of the page |
| `--card-diorama-active-main-color` | Colour of the engaged frame | `--active-main-color`, then the resting one |
| `--card-diorama-margin` | Outer margin | `--margin`, then none |

`$portrait-ratio` (`3 / 4`) and `$easing` are SCSS settings only.

<style lang="scss">
@use "../src/components/organisms/card-diorama/index.scss";
</style>
