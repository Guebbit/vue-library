/**
 * The panel of every playground, by its rule alone: where each prop lands, and whether the word the
 * panel shows as in force really is what the component does without the prop.
 */
// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Component } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import {
    choicesOf,
    controlOf,
    drawnOptions,
    groupOf,
    GROUPS,
    type Playground,
    restingWord
} from '../../docs/.vitepress/theme/playground/rule';
import { firstValues, type Values } from '../../docs/.vitepress/theme/playground/state';
import type { Controls } from '../../docs/examples/types';
import type { ApiFile, ApiProp } from '../../scripts/docs/api/types';
import { ROOT } from '../../scripts/docs/repo-references';
import { FIXTURE, listFolders, playgroundFile } from '../../scripts/docs/sources';
import { createExampleApp } from '../support/examples/app';
import { movesFrom } from '../support/examples/printed-code';
import { collectWarnings } from '../support/unit/warnings';

const controlsFiles = import.meta.glob<Controls>('/docs/examples/*/controls.ts', {
    import: 'default',
    eager: true
});

const views = import.meta.glob<Component>('/docs/examples/*/vue-playground*.vue', {
    import: 'default'
});

/** Every component with its settings and its example. The private fixture is no page of the library. */
const playgrounds = listFolders()
    .filter(({ folder }) => folder !== FIXTURE.folder)
    .flatMap(({ folder }) => {
        const file = readFileSync(path.join(ROOT, `docs/generated/api/${folder}.json`), 'utf8');
        const { components } = JSON.parse(file) as ApiFile;
        const settings = controlsFiles[`/docs/examples/${folder}/controls.ts`];
        return components.map((component) => ({
            playground: { component, settings: settings[component.name] } satisfies Playground,
            load: views[`/docs/examples/${folder}/${playgroundFile(folder, component.name)}.vue`]
        }));
    });

const drawn = drawnOptions(playgrounds.map(({ playground }) => playground.component));

/** Every prop: whose it is, its control and its group. */
const placed = playgrounds.flatMap(({ playground: { component, settings } }) =>
    component.props.map((prop) => ({
        name: `${component.name}.${prop.name}`,
        prop,
        control: controlOf(prop, settings),
        group:
            controlOf(prop, settings) === 'sliders'
                ? 'Variables'
                : GROUPS[groupOf(prop, component, drawn)]
    }))
);

/** `label ×54`, the most frequent first. */
const countNames = (props: ApiProp[]): string => {
    const counts = new Map<string, number>();
    for (const { name } of props) counts.set(name, (counts.get(name) ?? 0) + 1);
    return [...counts]
        .toSorted(([a, one], [b, other]) => other - one || a.localeCompare(b))
        .map(([name, count]) => (count > 1 ? `${name} ×${count}` : name))
        .join(', ');
};

describe('the place of a prop in the panel', () => {
    it('is a control, or a printed reason', () => {
        expect(placed.length).toBeGreaterThan(1200);
        expect(placed.filter(({ control }) => !control).map(({ name }) => name)).toEqual([]);
    });

    /** A new prop that lands somewhere shows here, in the review. */
    it('by control and group', () => {
        const groups = Object.groupBy(placed, ({ group }) => group);
        const table = Object.entries(groups).map(([group, props = []]) => [
            group,
            Object.fromEntries(
                Object.entries(Object.groupBy(props, ({ control = 'none' }) => control))
                    .map(([control, some = []]) => [control, some.length] as const)
                    .toSorted(([a], [b]) => a.localeCompare(b))
            )
        ]);

        expect(Object.fromEntries(table)).toMatchSnapshot();
    });

    it.each([...Object.values(GROUPS), 'Variables'])('%s: these names', (group) => {
        expect(
            countNames(placed.filter((one) => one.group === group).map(({ prop }) => prop))
        ).toMatchSnapshot();
    });

    it('is the same group for one name everywhere, but where a comment says otherwise', () => {
        const groups = new Map<string, Set<string>>();
        for (const { prop, group } of placed.filter(({ prop }) => !prop.group))
            groups.set(prop.name, (groups.get(prop.name) ?? new Set()).add(group));

        expect([...groups].filter(([, all]) => all.size > 1).map(([name]) => name)).toEqual([]);
    });

    it('is moved by a comment only where the rule is wrong', () => {
        const moved = playgrounds.flatMap(({ playground: { component } }) =>
            component.props
                .filter(({ group }) => group)
                .map((prop) => ({
                    name: `${component.name}.${prop.name}`,
                    from: groupOf({ ...prop, group: undefined }, component, drawn),
                    to: prop.group
                }))
        );

        expect(moved.filter(({ from, to }) => from === to)).toEqual([]);
        expect(moved.map(({ name, from, to }) => `${name}: ${from} → ${to}`)).toMatchSnapshot();
    });

    it('is a select only for what no line holds', () => {
        expect(
            placed.filter(({ control }) => control === 'select').map(({ name }) => name)
        ).toMatchSnapshot();
    });
});

describe('the look of the panel', () => {
    const THEME = path.join(ROOT, 'docs/.vitepress/theme/playground');

    /** What is VitePress's, or the site's own. */
    const OWN = /^--(?:vp-|demo-|held$)/;

    it('reads no variable of css-ui, but for the round of a colour role', () => {
        const files = readdirSync(THEME).filter((file) => /\.(?:css|vue)$/.test(file));
        const foreign = files.flatMap((file) =>
            (readFileSync(path.join(THEME, file), 'utf8').match(/(?<=var\()--[\w-]*/g) ?? [])
                .filter((name) => !OWN.test(name))
                .map((name) => `${file}: ${name}`)
        );

        expect(files).toContain('controls.css');
        // `var(--${name})`, the name of a role.
        expect(foreign).toEqual(['word-choice.vue: --']);
    });
});

/** Without a prop. */
const without = (values: Values, name: string): Values =>
    Object.fromEntries(Object.entries(values).filter(([key]) => key !== name));

/** What the example draws, as html. */
const draw = async (view: Component, values: Values): Promise<string> =>
    renderToString(await createExampleApp(view, { values }));

/**
 * Compares the word in force with the prop left out: at the start of the playground, then after each
 * single move, until one of them shows the prop, which is where another word changes the html.
 */
const compareWord = async (
    view: Component,
    prop: ApiProp,
    playground: Playground
): Promise<{ isSame: boolean; isShown: boolean }> => {
    const [, word] = restingWord(prop, playground.settings)!;
    const others = choicesOf(prop, playground.settings).filter(([, value]) => value !== word);
    const start = firstValues(playground.settings);
    for (const [, moved] of [['start', start] as const, ...movesFrom(start, playground)]) {
        const bare = without(moved, prop.name);
        const drawWith = (value: unknown) => draw(view, { ...bare, [prop.name]: value });
        const unset = await draw(view, bare);
        if ((await drawWith(word)) !== unset) return { isSame: false, isShown: true };
        for (const [, other] of others)
            if ((await drawWith(other)) !== unset) return { isSame: true, isShown: true };
    }
    return { isSame: true, isShown: false };
};

describe('the word in force', () => {
    const resting = playgrounds.flatMap(({ playground, load }) => {
        const props = playground.component.props.filter(
            (prop) =>
                controlOf(prop, playground.settings) !== 'reason' &&
                restingWord(prop, playground.settings)
        );
        return props.length > 0
            ? [{ name: playground.component.name, playground, load, props }]
            : [];
    });

    it('is known for many props', () => {
        expect(resting.flatMap(({ props }) => props).length).toBeGreaterThan(150);
    });

    it.each(resting)(
        '$name draws the same with it and without the prop',
        async ({ playground, load, props }) => {
            // Some moves are mistakes the component speaks of.
            collectWarnings();
            const view = await load();
            const wrong: string[] = [];
            const unseen: string[] = [];
            for (const prop of props) {
                const { isSame, isShown } = await compareWord(view, prop, playground);
                if (!isSame) wrong.push(prop.name);
                if (!isShown) unseen.push(prop.name);
            }

            // A wrong `@docDefault`: the panel would say what the component does not do.
            expect(wrong).toEqual([]);
            // No other word changes the html either: nothing was proved.
            expect(unseen).toEqual([]);
        }
    );
});
