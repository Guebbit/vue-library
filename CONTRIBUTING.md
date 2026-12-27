# Contributing

Whoever takes part keeps to the [code of conduct](CODE_OF_CONDUCT.md).

## Set up

Node and npm in the versions of `devEngines` in `package.json`; with nvm, `nvm use` takes the one of `.nvmrc`.

```sh
npm ci
npx playwright install chromium firefox webkit    # the browsers of the tests
npm run dev                                       # the site, and Storybook beside it
```

The site is at `http://localhost:8084`, Storybook, the Playground of its menu, at `http://localhost:8086`. css-ui's docs have 8080 and 8082, so both can run at once. A fixed port that is taken stops the command: `docs:serve`, which shows the built site, is on 8084 too.

css-ui is no neighbour you need: a copy of it lies in `vendor/`.

## The checks

From quick to slow.

| When                                                            | Command                                                                                                                                                                         |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| one component                                                   | `npm run test:unit -- tests/unit/components/button.spec.tsx`, `npm run test:unit -- -t "button/"` for the tests over all folders, and `npm run test:visual -- --grep "button/"` |
| after adding or changing a component                            | `npm run gen`, and commit what it writes                                                                                                                                        |
| before a commit                                                 | `npm run complete:light:fix`: lint and format, generated files, types, unit tests                                                                                               |
| before a pull request is merged                                 | `npm run complete`: that, the package, the site and the browsers                                                                                                                |
| after a change of the package's entries or of "Getting started" | `npm run build && npm run test:install`: a real install in an empty folder. It needs the network                                                                                |

The hook of a commit runs the third line on its own. CI runs all of them, and the oldest Vue: `npm run test:oldest-vue`. Once a week it also tries the newest one, a release candidate too: `npm run test:next-vue`. That never stops a pull request; it opens an issue.

## Browser tests

`npm run test:visual` draws every example beside css-ui's and compares elements, styles and pixels. It also asks axe, the keyboard and the accessibility tree. One part, after `--`:

| Part               | Words                |
| ------------------ | -------------------- |
| styles and pixels  | `compare`            |
| contrast and names | `axe`                |
| keyboard           | `keyboard`           |
| accessibility tree | `snapshots`          |
| one component      | `--grep "button/"`   |
| one browser        | `--project=chromium` |

They combine: `npm run test:visual -- compare --grep "button/" --project=chromium`. The elements alone need no browser: `npm run test:markup -- -t "button/"`.

| Variable                           | For                                                                                                     |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `VISUAL_WEBKIT=container`          | WebKit from Playwright's Docker image, where its libraries are missing. The run names the image to pull |
| `VISUAL_CHROMIUM=<path>`           | another Chromium                                                                                        |
| `VISUAL_BROWSERS=chromium,firefox` | only these; the run says which it left out                                                              |
| `VISUAL_PORT=4410`                 | another port, for two copies of the repository at once. WebKit's container takes the next one           |

A red comparison is never silenced: [A new component](docs/library/new-component.md#when-the-comparison-is-red) says what to do.

### In CI

There they run in parts beside each other, by browser and by file. A red part keeps its report as an artifact of the run, `playwright-report-…`, with a trace of each red test: unpack it, then `npx playwright show-report playwright-report`.

## Storybook

`npm run docs:build && npm run test:storybook` draws every story of the built Storybook, light and dark, and tries its controls, its links and who may give it orders. How it is made, and how to raise its version: [Storybook](docs/library/storybook.md).

## A component

Follow [A new component](docs/library/new-component.md), step by step. It holds for a change too.

## Commits

`type(scope): subject`, a [Conventional Commit](https://www.conventionalcommits.org). The scope is css-ui's folder name, `fix(card-fan): …`, or the area, `docs(guide): …`. Code, tests, examples, page and generated files of one change go together. A pull request is squashed, so its title follows the same rule. The version and the changelog are made from these words.

## Refreshing css-ui

The library builds and tests against one dated copy of css-ui: the tarball in `vendor/`, and css-ui's docs pages, examples and pictures in `tests/reference/css-ui/`. Both change together, only through this command:

```sh
npm run css-ui:refresh                          # from ../css-ui
npm run css-ui:refresh -- --from <folder>       # from another copy
npm run css-ui:refresh -- --dry-run             # only print what would change
```

It waits until css-ui has been at rest for a minute, packs a copy of it, writes the new files, installs the package, runs `npm run gen` and prints what changed, component by component. css-ui's own folder is only read. After a failure the repo is as it was; run `npm ci` then.

Run it when css-ui has something new for us, never in the middle of work on components: tests may be red afterwards, and that is their job. A renamed or new class turns the test `<folder>/classes` red until the component's options file, or its `left-out.ts`, says what to do with it.

Never edit a file in `vendor/` or `tests/reference/` by hand. The command refuses to run over such an edit, and `npm run check:generated` is red.

Report a fault in css-ui as one line in `docs/library/css-ui-findings.md`.

### Rehearsing a change of css-ui

Try a renamed class on a copy, without its work folders:

```sh
mkdir /tmp/css-ui-copy
tar -C ../css-ui --exclude=./.git --exclude=./.work --exclude=./.claude --exclude=node_modules -cf - . | tar -C /tmp/css-ui-copy -xf -
# edit /tmp/css-ui-copy, then:
npm run css-ui:refresh -- --from /tmp/css-ui-copy
npm run test:unit
```

To go back, run the command again on the real css-ui.

## Changing a public name

Everything an app can import is frozen in `tests/package/public-names.json`: a component, a type, the entry it comes from. A name that goes, comes or moves turns `npm run test:package` red, because an app may use it. If the change is meant:

```sh
npm run build
npm run test:package -- -u
```

Until the first stable release a name changes directly, without the old one beside it. The commit says so with `!`: `feat(card)!: …`.

## Mutation tests

`npm run test:mutation` breaks the code of `src/internal` in hundreds of small ways and shows which breaks no unit test notices, in `reports/mutation/index.html`. Worth its few minutes after a change of that code: read what survived. There is no score to reach. For a component or a composable (`-- --mutate src/composables/use-menu-keys.ts`) the number says little: what they do is tested in real browsers, which this does not run.

## Settings on GitHub

What no file can switch on. Only the owner does this, once, in this order:

1. `main` is the default branch and holds the workflows. The weekly ones run from there only.
2. Make the repository public. Then a runner has the 16 GB that `npm run lint` needs: it takes nearly 6.
3. Under Settings → General, allow squash merging only, with "Pull request title" as the default message. With the list of commits in it, one long line turns `main` red.
4. Under Settings → Rules, ask for a pull request before `main` changes, with 0 approvals, and for two checks: `ci` and `pr-title`. `ci` speaks for every job of its file.
5. Under Settings → Advanced Security, switch on Dependabot alerts, and CodeQL in its default setup. CI looks only at what a pull request adds, and at what an app installs.
6. Leave Issues on: a red weekly run opens one, and closes it when it is green again.
7. GitHub stops weekly runs after 60 days without a commit. Start them again under Actions.

## Releasing

Nothing is published yet, and the workflow is switched off. Only the owner does this, once, in this order:

1. Read the licence once more: `license` in `package.json`, and `LICENSE`.
2. css-ui 2 is on npm in the version of `peerDependencies`.
3. Take `"private": true` out of `package.json`.
4. Take the box "Not on npm yet" out of `docs/guide/getting-started.md`, and that line out of the `README.md`. A test asks for it. `npm run gen` takes it out of `llms.txt`.
5. Publish the first version from your computer. npm knows no package yet that could trust a workflow:

    ```sh
    npm run build
    npm login
    npm stage publish --tag beta
    ```

    Then approve it on npmjs.com with your second factor. Only then it is public.

6. Set the tag the next release counts from: `git tag v2.0.0-beta.1`, and push it.
7. Just before the second release, open the package's settings on npmjs.com and add a trusted publisher: GitHub Actions, this repository, `release.yml`, allowed to stage only. npm forgets it if it is not used within two days.
8. On GitHub, under Settings → Actions → General, allow Actions to create pull requests. Then add the repository variable `NPM_RELEASE` with the value `on`.

From then on, start the workflow "Release" by hand. The first run opens a pull request with the next version and its changelog. Check the number, then merge it. The second run tags it, runs every check and hands the package to npm, where you approve it.

When the beta ends: `"release-as": "2.0.0"` in `release-please-config.json` for one release, and its three settings of a beta and `--tag beta` in the workflow go. `tests/unit/scripts/ci/switched-off.spec.ts` turns red until they are gone.

## Hosting the docs

The site is not hosted yet, and the workflow is switched off. Only the owner does this:

1. On GitHub, under Settings → Pages, choose "GitHub Actions" as the source.
2. Add the repository variable `DOCS_HOSTING` with the value `on`.
3. Take the `#` off the `push` lines in `.github/workflows/docs.yml`.
4. Start the workflow "Docs" once by hand.
5. Take "It is not hosted yet" out of the `README.md`, and link the site there.

It then lies at the `homepage` of `package.json`, and the links in `llms.txt` work. To try the site at that address here:

```sh
npm run docs:build:site -- --base /vue-library/
BASE_PATH=/vue-library npm run docs:build:storybook
npx tsx scripts/docs/site-files.ts /vue-library/
```
