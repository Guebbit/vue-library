---
component: panel-simple-typography
description: A small overline, a title and a few paragraphs, for the start of an article or an entry in a list of posts.
category: panels
tags: [hover]
keywords: blog post article entry category
preview: panel-simple-typography/panel-simple-typography-article-default
---

# Panel Simple Typography

<Demo name="panel-simple-typography/panel-simple-typography-article-default" />

```vue-html
<UiPanelSimpleTypography
    href="/lighthouse"
    animate="hover"
    overline="Field notes"
    title="A quiet week"
    text="Wind, lamp oil, passing ships."
/>
```

## Try it

<Playground of="UiPanelSimpleTypography" />

## Forms

<Demo name="panel-simple-typography/panel-simple-typography-default" only="link,active,colors" min="17em" />

With `animate="always"` the title keeps its line.

<Demo name="panel-simple-typography/ours-states" />

## Link

<Demo name="panel-simple-typography/vue-link" min="17em" />

## Use

### You must

- It reacts only with `animate`: the title takes a line. On a panel that leads nowhere, that line reads as a link.
- It paints no background. Without a role, overline and title take the text colour of the place around them; with one, take a role that can be read on the page.

### Keyboard and screen readers

- As a link, all its text is the link's name: keep it short, and put no other link or button inside.
- Tab reaches the link once, and Enter follows it.
- Give `headingLevel` the level that follows the page's own headings.

### Good to know

- It stands at the left of a wider place. `:vars="{ margin: '0 auto' }"` puts it in the middle.

<Api name="panel-simple-typography" />
