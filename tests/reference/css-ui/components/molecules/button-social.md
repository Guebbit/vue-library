# Button Social
<Badge type="warning">Recipe, no component</Badge>

Buttons in the colours of the social networks. There is nothing to import under this name: they are [Button](/components/atoms/button), [Highlight Popup](/components/atoms/highlight-popup) and [Highlight Rollup](/components/atoms/highlight-rollup) with one colour role for each network.

<Demo name="molecules/button-social-roles" wide />

## Colour classes

The same with the colour classes that `create-colors` of `@guebbit/css-toolkit` writes.

<Demo name="molecules/button-social-regular" only="facebook,youtube,twitch" wide />

## Use

```scss
@use "@guebbit/css-ui/atoms/button";

.use-facebook {
    --main-color: 59 89 152;
    --on-main-color: 255 255 255;
}
```

```html
<a href="https://example.com" class="button animate-on-hover use-facebook">Facebook</a>
```

- A role works on every [component](/#components). Import only the ones you need.
- An icon alone needs an `aria-label`.
- Put the classes on a real `<button>` or `<a href>`.

For the colour classes:

```scss
@use "@guebbit/css-toolkit" as guebbit;

@include guebbit.create-colors(guebbit.$colors-collection, $feature-list: ("text", "background", "border", "pseudo", "hover"));
```

- They win over every role and every state, so an engaged button keeps its colour.
- Do not use `*-pseudo-bg` with Highlight Popup: it paints the resting layer too, and hides the label.

## Classes

The classes of the three components. `create-colors` writes these for each network:

| Class | Description |
|:--|:--|
| `brand-facebook-bg` | The fill |
| `brand-facebook-text` | The text and the icon |
| `brand-facebook-border` | The border |
| `brand-facebook-pseudo-bg` | The fill that arrives with a rollup |
| `brand-facebook-hover-bg`, `brand-facebook-hover-text`, `brand-facebook-hover-border` | The same under the pointer |
| `core-white-text`, `core-white-hover-text` | A white text, always or under the pointer |

## Variables

None of its own: see the pages of the three components.

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/atoms/highlight-popup";
@use "../src/components/atoms/highlight-rollup";

.use-facebook {
    --main-color: 59 89 152;
    --on-main-color: 255 255 255;
}

.use-youtube {
    --main-color: 204 24 30;
    --on-main-color: 255 255 255;
}

.use-twitch {
    --main-color: 100 65 164;
    --on-main-color: 255 255 255;
}

.use-instagram {
    --main-color: 240 148 51;
    --on-main-color: 0 0 0;
}

.use-tiktok {
    --main-color: 37 244 238;
    --on-main-color: 0 0 0;
}
</style>
