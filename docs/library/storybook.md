---
title: Storybook
order: 40
---

# Storybook

How the [Storybook](/guide/storybook) beside these pages is made. Readers know it as the Playground of the menu. Nobody writes a story: every `<Demo>` and every `<Playground>` of a page under `docs/components`, `docs/recipes` and `docs/guide` is one, in the order of the sidebar.

## Where what lies

| File                                    | What it does                                                                             |
| --------------------------------------- | ---------------------------------------------------------------------------------------- |
| `.storybook/docs-pages.ts`              | reads the pages: which stories there are, and the module behind each                     |
| `.storybook/runtime/controls.ts`        | the controls, from the same rules as the panel of a playground (`rule.ts`)               |
| `.storybook/runtime/args.ts`            | what Storybook holds, turned into props and back                                         |
| `.storybook/runtime/color.ts`           | reads what the colour field writes, in each notation                                     |
| `.storybook/runtime/address.ts`         | what an address carries: Storybook's own rule, so that the page can say what is left out |
| `.storybook/runtime/story-subject.ts`   | draws the component with the texts of its slots, and a fault in the place of its slot    |
| `.storybook/head/own-messages.ts`       | lets only our own pages give Storybook an order                                          |
| `docs/.vitepress/theme/demo/stories.ts` | the name of each story, for Storybook and for the link in the page                       |

## Commands

| When                               | Command                      |
| ---------------------------------- | ---------------------------- |
| the pages and Storybook, both live | `npm run dev`                |
| only Storybook                     | `npm run docs:dev:storybook` |
| both built, in one folder          | `npm run docs:build`         |
| to look at what was built          | `npm run docs:serve`         |
| every story, light and dark        | `npm run test:storybook`     |

The pages are on port 8084, live or built, and the live Storybook on 8086. css-ui's docs have 8080 and 8082, so both can run at once.

`docs:build:site` empties the folder of the site, Storybook in it too. So the site is built first.

## What to know before a change

- **A new example needs nothing.** Put its `<Demo>` on the page. While `npm run dev` runs, a new tag asks for a restart of Storybook; a changed example does not.
- **The address of a story is made from the page and the example.** A renamed example is a new address, and an old link is broken.
- **Its name is the heading above it.** A second one under the same heading says what is seen too: a word of the example's name, or else the caption of its first region. Two of one name are red in `stories.spec.ts`: write a caption, `<!-- #region sent: a form to send -->`.
- **A slot is compiled where the reader is.** That is why the slots can be edited, and why a message from another site must not reach them. The guard stands before Storybook's own scripts, in both of its pages. `tests/storybook/messages.spec.ts` sends one from a stranger.
- **An address takes only simple words.** The name of a sample loses its colon there: `links: five` is `links five`. The rule stands in `address.ts` once more, and `tests/contract/storybook.spec.ts` compares it with Storybook's.
- **The tab Code prints what the docs print,** for every playground, and a demo prints the examples it draws: `tests/storybook/code.spec.ts`.
- **A story that shows nothing is red:** `smoke.spec.ts` wants a box with a size, and words where the example has some.
- **A control that brings others along** (`brings` in `controls.ts`) does so in the same drawing. `tests/contract/storybook.spec.ts` compares each choice of each control with the panel of the docs.
- **`docgen: false`** is marked as old. Without it Storybook reads the types of every component again; ours come from the API data.
- **No fifth package.** Storybook, its frame for Vue, and the two addons for docs and accessibility.

## A new version of Storybook

Its packages must have the same version, so Dependabot raises them in one request of their own. By hand:

```sh
npm install --save-dev storybook@latest @storybook/vue3-vite@latest @storybook/addon-docs@latest @storybook/addon-a11y@latest
npm run docs:build
npm run test:storybook
```

Then look at one playground: a control, a slot, the tabs Code and Actions. If a test of the messages is red, Storybook may listen in a new way: do not publish the site until the guard holds again.
