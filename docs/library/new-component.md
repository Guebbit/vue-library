---
title: A new component
order: 20
---

# A new component

For people who work on this library. From an empty folder to done, in the order you work. `src/components/button/` is a finished folder: copy its files and change them.

`<folder>` is css-ui's folder name, `Ui<Name>` the export. Write everything of one step for the whole folder before you go on: components, then `npm run gen` and one type-check, then examples and page, then specs.

## Before the first line

1. Read css-ui's page and examples in `tests/reference/css-ui/`, its Sass in `node_modules/@guebbit/css-ui/src/components/`, and the folder's entry in `generated/css-ui-classes.json`.
2. css-ui's elements of the simplest example are your render. No element more: css-ui counts direct children.
3. An option takes the words the library has: `src/internal/option-table.ts` and `src/internal/shared-props.ts`. Look in `llms.txt` for a prop that already means the same. A word never gets a second meaning.
4. No look that css-ui lacks. A fault of css-ui is one line in `docs/library/css-ui-findings.md`.

## The files

| In `src/components/<folder>/` | Holds                                                                                                                                                                                        |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Ui<Name>.options.ts`         | `options`: option → value → class, or `null` for what unset looks like, once per option at most. `parts`: the classes that are always there. `vars`: css-ui's variables, each with a comment |
| `left-out.ts`                 | only if css-ui has a class you do not offer: the class, and what to use instead                                                                                                              |
| `Ui<Name>.tsx`                | props, emits, slots, `Ui<Name>Raw`, and the typed cast `Ui<Name>`                                                                                                                            |
| `index.ts`                    | named exports: the component, its props type from `src/generated/props`, its slots and emit types, and every type a prop, slot or event names                                                |

- An options file imports types, other options files and `src/internal/animate-classes.ts` only, values with the `.ts` ending: a script reads it in plain Node.
- `color` is not in the table, nor an option that writes only an attribute.
- An option that writes a class of another css-ui folder names it: `export const styles = ['highlight-border'] as const;`. The resolver then loads its css too.
- No class name anywhere else in `src/`.

Then `npm run gen`. It writes `exports`, the resolver's map, the global types, the API data and `llms.txt`. Never edit what it wrote.

## Props

- Written out one by one, each with a comment that says what it does and what happens when it is unset. The comment is the documentation.
- The type comes from the table, `OptionValue<typeof options, 'variant'>`, never a union by hand.
- Defaults: a word is `undefined`, a yes-or-no is `false`. One whose absence means something (`pressed`, `current`, `open`) is `undefined`, or Vue turns it into `false`. `to` has no `default` at all.
- `null` is unset, for every prop, and in silence. Data that is not there yet never throws. Vue leaves a yes-or-no as `null`, so compare it with `=== true`, never with another yes-or-no.
- A list of objects may hold `null`, `undefined` and `false`: draw `present(props.items)`.
- `animate` has no default. Give it `validator: takesWordsOf(options.animate)` when its class is on the root.
- `vars`, `active`, `current` and `to` begin with the comment they have everywhere; a test compares it.
- `@docDefault` says what an unset prop does, `@docType` what a reader writes where the printed type would not help: `to`, and every generic prop or event. A `@docDefault` that is one of the prop's own words claims that this word and no prop are the same; a test draws both. Where it holds only sometimes, write a sentence: `closerequest, and none with nonModal`.

Emits are an object of commented functions, `'update:modelValue': (_value: string) => true`. A native event such as `click` is not declared: it falls through. Slots are optional functions with comments.

## What to use in `setup`

Take what is there; a second way to do the same is refused in review.

| Need                                          | Use                                                                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| classes                                       | `uiClass(parts.root, optionClasses(options, props), roleClass(props.color))`                                         |
| an element that may end without a class       | spread `classProp(…)`: an empty `class=""` changes css-ui's look                                                     |
| a root that may be a link or a button         | `useRoot`, and `h(root.value.tag, …)`. Never your own `href`, `role` or `aria-disabled`, never `RouterLink`          |
| a button with `pressed`                       | `useButtonState`                                                                                                     |
| `vars`, `color`                               | `varStyle` on css-ui's root, `useColorCheck`; `knownVars`, in a `computed`, where another component gets your `vars` |
| a list prop                                   | `present`: without what is missing in it                                                                             |
| css-ui's class on what the app puts in a slot | `slotClass`                                                                                                          |
| a part around a slot that may be empty        | `hasContent`                                                                                                         |
| a slot and a text prop for one place          | `orText`                                                                                                             |
| three parts or more, some of them empty       | `inPlaces`: each place keeps its key, so a field keeps its focus                                                     |
| ids                                           | `useUiId` and `partId`, never a counter or a random value                                                            |
| a control in a field                          | `useFieldControl`, `splitAttrs` with `inheritAttrs: false`                                                           |
| a group of checkboxes or radios               | `useChoiceGroup`                                                                                                     |
| a form's reset                                | `useFormReset`                                                                                                       |
| a box that opens                              | `usePopoverOpen`, `useDropdown`, `useDialogOpen` or `useDetailsOpen`                                                 |
| Escape, and whether a popover is open         | `isUnusedEscape`, `isPopoverOpen`                                                                                    |
| dates and numbers                             | `src/internal/dates.ts`, the only file that names `Intl`; `drawDatePicture` for a date in pieces                     |
| a mistake the types cannot see                | `warn` inside `useMisuseCheck`; never throw, never another `console`                                                 |
| a warning a second component gives            | its text in `src/internal/warning-texts.ts`                                                                          |
| the name of a link or button                  | `useNameCheck`, and `useNestedControlCheck` where it has a slot; `remedy` for a link drawn from an item              |
| the name of a native control                  | `hasNoLabel`, after `isNamedByField`                                                                                 |

- **A held value:** Vue's `useModel`, `modelValue` with `default: undefined`. Lists are always new arrays, values keep their type.
- **Script** starts in `onMounted` and ends in `onUnmounted`; a listener on the page or an open box also in `onDeactivated`, for a view in `<KeepAlive>`. No `window`, date or random value before that: the server renders the same.
- **Order of attributes:** `root.attrs` first. Add a listener only where it applies: `onClick: undefined` takes the root's own away.
- css-ui's families share more: `drawButtonIcon`, `useSummaryRow` (disclosures), `useEventParts` (event cards), `drawLayers` (panels).
- Another component is used only where css-ui composes it, from that component's `index.ts`.

## Examples

`docs/examples/<folder>/`. An example is the demo, the code a reader copies and the test, all three.

| File                                                            | Shows                                                                                            |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| css-ui's name, `…-default.vue` and at least one `…-primary.vue` | the same regions in the same order, with the same words and pictures. It is compared with css-ui |
| `ours-<topic>.vue`                                              | a class css-ui never draws. Every class of the table is drawn somewhere                          |
| `vue-<topic>.vue`                                               | what only Vue does: a held value, a request, a router                                            |
| `vue-playground.vue`, `vue-playground-<member>.vue`             | the live component, one per export                                                               |
| `controls.ts`                                                   | its start values and ranges, or `skip` with a reason that leads on: `See "Link" below.`          |
| `exceptions.ts`                                                 | accepted differences, see below                                                                  |

- One `<script setup lang="ts">`, one `<template>`. Imports from `@guebbit/vue-ui` and Vue only.
- Regions stand directly in the template: `<!-- #region icon -->` … `<!-- #endregion icon -->`. `#region icon: with an icon` gives a caption.
- Each region works alone: harness and docs draw one at a time. No region uses the state, the id or the element of another.
- Texts as css-ui writes them. Where it keeps a text on one line with its tag, so do you: a space counts.
- Pictures by css-ui's address, `/art/…` or `/svg/…`. Colour by `color`; css-ui's `use-brand` is `color="brand"`.
- css-ui's `.scss` beside an example becomes a plain `<style>`, never `scoped`.
- No current date and no random value. Dates lie years ahead, with `locale` and `timeZone`.
- A held value stands in an `<output>` with an `aria-label`, and the same words are visible before it.
- Code shown on a page keeps to 72 columns.

## The panel of the playground

You write no control. `docs/.vitepress/theme/playground/rule.ts` gives each prop one, from its type, and a group, from its name; `controls.ts` only adds samples, ranges and reasons.

| The prop                                        | Its control                                                 |
| ----------------------------------------------- | ----------------------------------------------------------- |
| is in `skip`                                    | none: its reason stands under "Not here"                    |
| `vars`                                          | a slider or a colour field per variable named in `controls` |
| `color`                                         | swatches with names                                         |
| a few words, or `samples`                       | the words side by side; a select where no line holds them   |
| one word or several                             | the same, and each can be pressed                           |
| a yes-or-no with a default, without one         | a switch; unset, true, false                                |
| a text, a number, a date                        | a field                                                     |
| anything else, such as an object or a component | none: give it `samples`, or a `skip`. A test asks for it    |

| The first that is true                                                   | Its group         |
| ------------------------------------------------------------------------ | ----------------- |
| `@docGroup` in its comment: `look`, `state`, `content` or `behaviour`    | that one          |
| a slot has its name, and it takes a text or an object                    | Content           |
| the component sends it back (`update:open`), or it is a state: `loading` | State             |
| an HTML attribute, the tag, the language, the keyboard: `href`, `…Label` | Tag and behaviour |
| the name of an option in any table; a yes-or-no; a few words             | Look              |
| anything else                                                            | Content           |

- Outline: in force because nothing is set. Filled: chosen, and printed in the code. The word in force comes from `default` or `@docDefault`; without one the first word is "unset".
- `tests/contract/controls.spec.ts` holds where every prop landed. After a new prop run it with `-u` and read what changed in the snapshot: a prop in a wrong group gets a `@docGroup`, never a list of names in the rule.

## When the comparison is red

In this order: our markup is wrong, fix it; the example's props are wrong, fix them; css-ui's own example is wrong, ask for an exception.

An entry in `exceptions.ts` (its shape: `docs/examples/types.ts`) says why ours is right and what css-ui must change to end it. It needs the owner's word, and it turns red by itself when css-ui is cured. A tolerance never changes.

## Specs

| File                                                       | Proves                                                                                                                              |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `tests/unit/components/<folder>.spec.tsx`                  | states, events, each warning once (`collectWarnings()` first), clean-up, empty and wrong data. Not what the comparison sees already |
| `tests/types/<folder>.test-d.tsx`, `<folder>.template.vue` | right uses compile; each wrong one has its own `@ts-expect-error` or `@vue-expect-error`                                            |
| `tests/browser/keyboard/<folder>.spec.ts`                  | Tab, Enter, Space, arrows, Esc, if anything can have the focus                                                                      |
| `tests/browser/snapshots/<folder>/`                        | role, name and state, for forms, molecules and organisms. Written with `--update-snapshots=all`, then read                          |

`tests/unit/components/every-component.spec.tsx` and the package tests find a new component by themselves: each prop as `null`, each list with holes. Never leave one out there. A box that opens gets its line in `tests/browser/page/overlay-samples.tsx` and `tests/browser/page/kept-samples.tsx`.

## The page

`docs/components/<folder>.md`. Its fields:

| Field                                  | Rule                                                                    |
| -------------------------------------- | ----------------------------------------------------------------------- |
| `component`                            | the folder, as the file name                                            |
| `description`                          | one sentence, shown under the title and in the catalogue                |
| `category`, `tags`                     | words of `scripts/docs/catalog/words.ts`                                |
| `keywords`                             | more words to be found by                                               |
| `preview`                              | the region the catalogue draws: `button/button-showcase-default#filled` |
| `pageClass: wide-page`, `aside: false` | together, for wide components                                           |

In this order:

1. `# Button`, css-ui's title.
2. One `<Demo name="…" />`, then the shortest real code, one `vue-html` block per export.
3. `## Try it`, one `<Playground of="…" />` per export.
4. css-ui's topics, each with a `<Demo>` and a few sentences.
5. `## Use`: `### You must`, `### Keyboard and screen readers`, `### Good to know`. What a guide page says is linked, not repeated.
6. `<Api name="…" />`.

The site adds the import line, the css files, the tables and the source. No table of props by hand. Room for a wide demo is a rule in the page's own `<style>`, `.page-<folder> .demo-live { … }`.

## Done

Every line holds, shown here for `button`:

| What                                                                 | Command                                                      |
| -------------------------------------------------------------------- | ------------------------------------------------------------ |
| types, and no class outside the table                                | `npm run lint && npm run type-check`                         |
| generated files are current                                          | `npm run verify:consistency`                                 |
| script, events, clean-up                                             | `npm run test:unit -- tests/unit/components/button.spec.tsx` |
| markup equals css-ui's, every class drawn, every prop with a control | `npm run test:unit -- tests/contract -t "button/"`           |
| styles and pixels, contrast, keyboard, snapshots                     | `npm run test:visual -- --grep "button/"`                    |
| the page and its stories                                             | `npm run docs:build && npm run test:storybook`               |
| it works from the packed library, and the new names are meant        | `npm run build && npm run test:package -- -u`                |
| the oldest Vue                                                       | `npm run test:oldest-vue`                                    |

A filter that matches nothing is green in Vitest: read the number of tests. Then look at the page beside css-ui's, and use the playground once with the keyboard alone.
