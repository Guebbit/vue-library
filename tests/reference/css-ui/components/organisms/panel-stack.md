---
pageClass: wide-page
aside: false
---

# Panel Stack
<Badge type="tip">Organism</Badge> <Badge type="info">Panel</Badge>

A deck of large slabs, each in its own colour. While the page scrolls, each slab stops near the top and the next one slides over it; the buried one gets smaller and darker, and its edge stays in sight like a pile of paper. For the steps of a process, services, case studies.

<Demo name="organisms/panel-stack-regular" wide knobs="step 0px 40px; shrink 0 0.1; dim 0 0.4" />

Scroll the page. With reduced motion, in print and on a low screen it is a plain list of slabs.

## Scroll box

A deck that scrolls in a box of its own: put `panel-stack-box` on an element around it. A slab takes a colour of its own from `--panel-stack-main-color` and `--panel-stack-on-main-color`.

<Demo name="organisms/panel-stack-box" wide />

## Plain list

`panel-stack-loose` never sticks.

<Demo name="organisms/panel-stack-plain" wide />

## Use

```scss
@use "@guebbit/css-ui/organisms/panel-stack";
```

```html
<ol class="panel-stack panel-stack-numbered">
  <li class="panel-stack-slab">
    <div class="panel-stack-body">
      <h3 class="panel-stack-title">Title</h3>
      <p class="panel-stack-text">Text</p>
    </div>
    <img class="panel-stack-media" src="picture.svg" alt="">
  </li>
</ol>
```

- No parent of the deck may have `overflow: hidden`, `auto` or `scroll`, or the slabs stick to that parent and not to the page. For a box on purpose, use `panel-stack-box`.
- Under a fixed header set `--panel-stack-top` to the header's height plus a space.
- A slab taller than the screen hides its foot while it sticks: give that slab `panel-stack-slab-loose`. Keep the slabs about equally tall, or a long one shows under the next.
- The root holds only slabs: the place of each one is counted from its brothers.
- The box needs `tabindex="0"` and a name (`role="group"` with `aria-label`), so the keyboard can scroll it.

## Classes

| Class                    | Description                                                                                   |
|:-------------------------|:----------------------------------------------------------------------------------------------|
| `panel-stack`            | The deck: an `<ol>`, `<ul>` or `<div>`. It paints nothing itself                              |
| `panel-stack-slab`       | One slab. Its tone follows its place: four tones from the role or the page, then again        |
| `panel-stack-body`       | The text column of a slab. Its content lies at the foot                                       |
| `panel-stack-number`     | A big number or short word at the head of the body                                            |
| `panel-stack-label`      | A small line in capitals. Alone at the start of the body it lies at the head                  |
| `panel-stack-title`      | The title                                                                                     |
| `panel-stack-text`       | The running text                                                                              |
| `panel-stack-actions`    | A row of links or buttons                                                                     |
| `panel-stack-link`       | A text link in the slab's text colour                                                         |
| `panel-stack-media`      | The picture: a band under the text, a column beside it when the deck is `40em` wide or more  |
| `panel-stack-numbered`   | On the deck: each body starts with its number, 01, 02, … A `panel-stack-number` replaces it   |
| `panel-stack-loose`      | On the deck: a plain list, nothing sticks                                                     |
| `panel-stack-slab-loose` | On one slab: it does not stick, and scrolls over the pile like the page                       |
| `panel-stack-box`        | On an element around the deck: a scroll box. Each slab fills it                               |
| `use-*`                  | On the deck: the tones come from that role. On one slab: the slab is filled with the role     |

## Variables

Set a `--panel-stack-*` variable on the deck, inline or from your own class; the two colours on one slab or on the deck, `--panel-stack-box-height` on the box.
A colour is three numbers, red green blue: `255 255 255`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-stack-top`<br>`$top` | Where the first slab stops, from the top of the screen or of the box | `16px` |
| `--panel-stack-step`<br>`$step` | How much lower each next slab stops: the edge a buried slab leaves in sight | `14px` |
| `--panel-stack-gap`<br>`$gap` | Space between two slabs before they meet, and in the plain list | `24px` |
| `--panel-stack-shrink`<br>`$shrink` | Share of its size a slab loses for each slab over it. `0`: none | `0.04` |
| `--panel-stack-dim`<br>`$dim` | How much darker a slab gets for each slab over it, 0 to 1 | `0.14` |
| `--panel-stack-slab-height`<br>`$slab-height` | Least height of a slab. Not read in a box, where a slab fills the box | `min(26em, 100cqh - 6em)` |
| `--panel-stack-padding`<br>`$padding` | Padding of a slab, and the space between text and picture | `clamp(24px, 6cqi, 48px)` |
| `--panel-stack-border-radius`<br>`$border-radius` | Corner radius of a slab. The picture takes half of it | `32px` |
| `--panel-stack-box-height`<br>`$box-height` | Height of `panel-stack-box` | `32em` |
| `--panel-stack-main-color` | Fill of a slab, in place of its tone | the tone of its place |
| `--panel-stack-on-main-color` | Text of that slab. Set the two together | the tone's text colour |
| `--panel-stack-margin` | Outer margin of the deck | `--margin`, then none |

SCSS only: `$shrink-floor` (`0.8`) and `$dim-ceiling` (`0.5`), the limits of a deep pile; `$columns-from` (`40em`), the width where the picture goes beside the text; `$sticky-from-height` (`30em`), the lowest screen on which slabs stick; `$max-slabs` (`12`), the slabs counted where the browser has no `sibling-index()`.

<style lang="scss">
@use "../src/components/organisms/panel-stack/index.scss";

// Docs only: the slabs stop under the site's fixed bar.
.demo-live > .panel-stack {
  --panel-stack-top: calc(var(--vp-nav-height) + 16px);
}
</style>
