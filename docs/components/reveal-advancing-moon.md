---
component: reveal-advancing-moon
description: A picture, or any block, that waits far away and comes forward.
category: animations
tags: [hover, image]
keywords: reveal blur zoom swap
preview: reveal-advancing-moon/reveal-advancing-moon-engaged#always
---

# Reveal Advancing Moon

It is dim and blurred while it waits. This moon takes ten seconds to come.

<Demo name="reveal-advancing-moon/reveal-advancing-moon-sky" wide no-role />

```vue-html
<div
    :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
    style="display: flex; justify-content: center; overflow: hidden"
>
    <UiRevealAdvancingMoon
        :image="{ src: '/moon.svg', alt: 'The full moon' }"
        :vars="{ duration: '0.2s' }"
    />
    <a href="/moon">More about the moon</a>
</div>
```

`revealAdvancingMoonHostClass` goes on the element around the moon, and moves every moon inside.

## Try it

<Playground of="UiRevealAdvancingMoon" />

## Paths

A short time suits a gallery, where the pointer passes over many pictures.

<Demo name="reveal-advancing-moon/reveal-advancing-moon-paths" min="12em" no-role />

## Fade out

With `leaving` the moon goes away.

<Demo name="reveal-advancing-moon/reveal-advancing-moon-leaving" min="12em" no-role />

## Triggers

<Demo name="reveal-advancing-moon/reveal-advancing-moon-engaged" min="17em" no-role />

<Demo name="reveal-advancing-moon/ours-triggers" min="17em" no-role />

## As a link

<Demo name="reveal-advancing-moon/vue-link" no-role />

## Use

### You must

- Set the moon off from a container with the room it travels in. Use `animate` on the moon itself only when it grows in place, with `:start="{ 'slide-x': '0' }"`: else it slides away from the pointer.
- Where the path leaves the container, give the container `overflow: hidden`.
- Give the moon something that sets it off. Without it, and with `disabled`, it stays small, dim and blurred.
- The journey takes ten seconds. When your app starts it with `active`, shorten `duration`, or offer a way to stop it.
- With `animate: 'active'` the container needs its own class `active`.

### Keyboard and screen readers

- Put a link or a button in the container: `hover` in the function answers to its focus. Without one the moon never comes for a keyboard user.
- The picture's `alt` is read while the moon is far too, and names the link in a linked moon.
- Both pictures of `swap` are read: give the second `alt=""` when it says nothing new.

### Good to know

- Poses go in `start` and `end`, on the moon itself. A variable on the container does not reach it, only `--margin` does.
- On a touch screen a moon that waits for a hover has already arrived; one with `leaving` stays.
- With reduced motion the moon waits in its final place, and only fades and sharpens.
- `disabled` on the container stops every moon in it.
- `image` in a link leaves a small gap under the picture. Where that shows, put your own `<img style="display: block">` in the slot. The first picture of `swap` needs the same.
- Use a few moons on a page: each one blurs its whole picture.

<Api name="reveal-advancing-moon" />
