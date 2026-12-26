---
component: button-cyberpunk
description: A button with a cut corner and a second colour, which glitches while engaged.
category: buttons
tags: [hover]
keywords: glitch flicker neon game hero
preview: button-cyberpunk/button-cyberpunk-showcase-default#enter
---

# Button Cyberpunk

A button for a hero. The glitch turns its label into a second word.

<Demo name="button-cyberpunk/button-cyberpunk-showcase-default" min="19em" />

```vue-html
<UiButtonCyberpunk flicker-text="no signal" animate="hover">
    Enter city
</UiButtonCyberpunk>
```

## Try it

<Playground of="UiButtonCyberpunk" />

## Versions

<Demo name="button-cyberpunk/button-cyberpunk-default" min="19em" />

## Motion

`always` glitches in a loop. With `active` it glitches once, when the button is switched on.

<Demo name="button-cyberpunk/ours-options" min="19em" />

## Toggle

The loop runs while the button is pressed.

<Demo name="button-cyberpunk/vue-toggle" min="19em" />

## Use

Forms, keyboard, small sizes and groups: [Buttons](/guide/buttons).

### You must

- It glitches only with `animate`.
- Write a `flickerText` about as long as the label.

### Keyboard and screen readers

- A screen reader reads the label alone. If a component of yours draws the text of the label, give the button a `label` too.
- For a user who asked for less motion nothing moves: the second word stands over the label while the button is engaged, with `always` all the time. So let it name the action too, or leave it out.
- With `animate="active"` the second word is what is seen while the button is on, but its name stays the label. If both matter, write both in `label`.

### Good to know

- The default size is for a hero. Inside a page take `size="sm"`.
- For a loop the user can stop take `animate="active"` with `:vars="{ 'iteration-count': 'infinite' }"`, and switch `pressed` off.

<Api name="button-cyberpunk" />
