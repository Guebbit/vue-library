---
pageClass: wide-page
aside: false
---

# Panel Aurora
<Badge type="tip">Organism</Badge> <Badge type="info">Panel</Badge>

A hero panel lit by slow clouds of coloured light, with fine film grain, and a calm pocket under the text. For the top of a product page or a closing call to action. It is a [Panel](/components/atoms/panel) that paints its own sky and needs no picture.

<Demo name="organisms/panel-aurora-regular" wide knobs="duration 4s 60s; glow-opacity 0 1; grain-opacity 0 0.6" />

The ground is the page's surface: dark on a dark page, pale on a light one. `night` sets `--surface` and `--on-surface` on the panel itself.

## Skies

`panel-aurora-horizon` lets the light rise behind the edge of a world, `panel-aurora-curtain` hangs upright rays. With `animate-once` the light comes up one time.

<Demo name="organisms/panel-aurora-skies" wide />

## Use

```scss
@use "@guebbit/css-ui/organisms/panel-aurora";
```

```html
<section class="panel-aurora animate-active">
    <div class="panel-content">
        <h2 class="panel-title">Plan the week in one calm place</h2>
        <p class="panel-text">Tasks, notes and the calendar share one page.</p>
    </div>
    <input type="checkbox" class="panel-pause" aria-label="Pause the moving light">
</section>
```

- The light moves only with an `animate-*` class. With one, add the `panel-pause` checkbox after the content, with an `aria-label`: a loop that starts alone must be stoppable.
- The text keeps 4.5:1 because of the pocket. Under `--panel-aurora-pocket-opacity: 0.64` it may not.
- Text belongs in `panel-content`. Outside it there is no pocket.
- A dark panel on a light page: set `--surface` and `--on-surface` on it, so the buttons inside follow.
- The three colours come from the role. A colour that is too dark or too bright to shine is brought to a middle lightness.

## Classes

| Class                   | Description                                                                         |
|:------------------------|:------------------------------------------------------------------------------------|
| `panel-aurora`          | The panel. It paints the ground, the light and the grain                            |
| `panel-content`         | The text column, in the pocket                                                      |
| `panel-label`           | A short line over the title, with a point of light                                  |
| `panel-title`           | The title                                                                           |
| `panel-text`            | A paragraph                                                                         |
| `panel-actions`         | A row of buttons or links                                                           |
| `panel-pause`           | The pause control: an `<input type="checkbox">` after the content                   |
| `panel-aurora-horizon`  | The light rises behind a curved edge at the foot                                    |
| `panel-aurora-curtain`  | Upright rays that slide past each other                                             |
| `panel-aurora-rounded`  | Round corners, for a panel inside a page                                            |
| `centered-mode`         | The text in the middle of the panel, centred                                        |
| `bottom-mode`           | The text at the foot                                                                |
| `animate-active`        | The light moves. It rests while the pointer or the keyboard focus is on the text    |
| `animate-on-hover`      | The light moves while the pointer or the keyboard focus is on the panel             |
| `animate-on-active`     | The light moves while the panel also has `active`                                   |
| `animate-once`          | The light comes up once, then rests                                                 |
| `disabled`              | The light rests and the pause control is hidden                                     |

## Variables

Set a `--panel-aurora-*` variable on the panel itself, inline or from your own class. Set on a parent, most have no effect.
A colour is three numbers, red green blue: `255 255 255`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-aurora-duration`<br>`$duration` | Time of one sway of the light. The curtain crosses the panel in 2.5 times this | `24s` |
| `--panel-aurora-padding`<br>`$padding` | Space around the text. A percentage is of the panel's width | `clamp(24px, 7%, 72px)` |
| `--panel-aurora-min-height`<br>`$min-height` | Least height of the panel | `26em` |
| `--panel-aurora-text-width`<br>`$text-width` | Longest line of the title and the text | `34em` |
| `--panel-aurora-glow-opacity`<br>`$glow-opacity` | Strength of the light, 0 to 1 | `0.8` |
| `--panel-aurora-pocket-opacity`<br>`$pocket-opacity` | How much of the ground lies between the light and the text, 0 to 1 | `0.68` |
| `--panel-aurora-grain-opacity`<br>`$grain-opacity` | Strength of the grain, 0 to 1 | `0.1` |
| `--panel-aurora-main-color` | First colour of the light | `--main-color`, then `--on-surface` |
| `--panel-aurora-active-main-color` | Second colour | `--active-main-color`, then a hue beside the first |
| `--panel-aurora-third-color` | Third colour | a hue made from the first two |
| `--panel-aurora-border-radius` | Corner radius. `panel-aurora-rounded` sets `28px` | `--border-radius`, then `0` |

Ground and text are the page's `--surface` and `--on-surface`. The variables Panel has for a picture's scrim (`--panel-aurora-overlay-color`, `-on-overlay-color`, `-overlay-opacity`) exist and do nothing here without a `panel-overlay`.

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/organisms/panel-aurora";

// Docs only: a tile is a flex row, and a panel takes the whole line as it does in a page.
.demo-live > .panel-aurora {
  width: 100%;
}
</style>
