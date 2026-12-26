Stage: pre-release

# vue-ui

`@guebbit/vue-ui`: css-ui's looks as typed Vue 3 components. css-ui owns every look. A component here owns the
markup, the types, the state and the script, and nothing else.

## Commands

| When | Command |
| --- | --- |
| one component | `npm run test:unit -- -t "button/"` · `npm run test:visual -- --grep "button/"` |
| before a commit | `npm run complete:light:fix` |
| full gate, only when asked | `npm run complete` (add `VISUAL_WEBKIT=container` where WebKit cannot start) |
| after adding or changing a component | `npm run gen`, and commit what it writes |
| the docs | `npm run docs:dev` |

All commands, browsers and releases: [CONTRIBUTING.md](CONTRIBUTING.md).
A new or changed component: follow [the recipe](docs/library/new-component.md), step by step.

## Rules

- **css-ui is an input.** Build and tests read `vendor/` and `tests/reference/`, never `../css-ui`. Never edit
  either by hand, and never edit css-ui: its faults go to `docs/library/css-ui-findings.md`. Only
  `npm run css-ui:refresh` changes them, when the owner asks.
- **No new looks.** No component, option or class that css-ui does not have.
- **One option table per component**, `Ui<Name>.options.ts`: option → value → class. Types, classes, docs and tests
  come from it. No class name anywhere else in `src/`.
- **Exactly css-ui's elements.** One root, no wrapper: css-ui counts direct children.
- **Shared words keep their meaning** (`variant`, `size`, `color`, `animate`, `label`, `to`). Never rename one.
- **No CSS in `src/`**, and no theme. The app imports css-ui, its roles and its own colours.
- **`defineComponent` in object form**, in `.tsx`, exported through the typed cast. A comment on every prop, slot and
  event: it is the documentation.
- **Links:** our own `<a>`. Never import vue-router, never render `RouterLink`.
- **Server rendering:** no `window`, date or random value before `onMounted`; ids from `useId`; clean up on unmount.
- **Never throw.** Misuse warns once through `warn`. No other `console`.
- **No runtime dependency.** A new development dependency is asked for first.
- **Generated files are never edited:** every folder called `generated`, `llms.txt`, `exports` in `package.json`.
- **An example is the demo, the shown code and the test.** Its name and regions are css-ui's.
- **A red comparison is never silenced.** Fix the markup or the props. A tolerance never changes; an entry in
  `exceptions.ts` needs the owner's word.
- **Public names are frozen** in `tests/package/public-names.json`. Until the first stable release a name may change,
  directly and without an alias, when the owner agrees.

## Never without the owner's order

Push, publish, turn on a workflow, change the licence, remove `private` from `package.json`.

## Commits

`type(scope): subject`; the scope is css-ui's folder name or the area. Code, tests, examples and page together,
staged by explicit paths.
