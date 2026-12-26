/**
 * What the docs' API tables will read, from the reader they use (`vue-component-meta`): every word
 * of the option table, every default and every comment arrives through the component's types.
 */
// @vitest-environment node
import path from 'node:path';
import { type ComponentMeta, createChecker, type PropertyMeta } from 'vue-component-meta';
import { beforeAll, describe, expect, it } from 'vitest';
import { options } from '../../src/internal/fixture/UiFixture.options';
import { optionRows } from '../../src/internal/index';

/** The repo root. */
const ROOT = path.resolve(import.meta.dirname, '../..');

/** The fixture as the reader sees it. */
let meta: ComponentMeta;

/** One prop of it. */
const prop = (name: string): PropertyMeta => {
    const found = meta.props.find((candidate) => candidate.name === name);
    if (!found) throw new Error(`no prop ${name}`);
    return found;
};

describe('the API data of a component', () => {
    beforeAll(() => {
        const checker = createChecker(path.join(ROOT, 'tsconfig.src.json'), { schema: true });
        // The component's own file and its name before the cast: afterwards it has 200 native ones.
        meta = checker.getComponentMeta(
            path.join(ROOT, 'src/internal/fixture/UiFixture.tsx'),
            'UiFixtureRaw'
        );
    }, 60_000);

    it.each(optionRows(options))('has $value among the words of $option', ({ option, value }) => {
        const words = prop(option)
            .type.split('|')
            .map((word) => word.trim().replaceAll('"', ''));

        expect(words).toContain(value === 'true' ? 'boolean' : value);
    });

    it('proposes the roles', () => {
        const { schema } = prop('color');
        const words = typeof schema === 'object' && schema.kind === 'enum' ? schema.schema : [];

        expect(words).toEqual(
            expect.arrayContaining([
                '"primary"',
                '"secondary"',
                '"success"',
                '"error"',
                '"surface"'
            ])
        );
    });

    it('has the defaults: none for a word, `false` for a yes/no, unset where absence means something', () => {
        expect(prop('variant').default).toBe('undefined');
        expect(prop('disabled').default).toBe('false');
        expect(prop('current').default).toBe('undefined');
        expect(prop('to').default).toBeUndefined();
    });

    it('has a comment for every prop and slot', () => {
        const own = meta.props.filter(({ global }) => !global);
        const silent = [...own, ...meta.slots].filter(({ description }) => !description);

        expect(own.length).toBeGreaterThan(16);
        expect(silent.map(({ name }) => name)).toEqual([]);
        expect(meta.slots.map(({ name }) => name).toSorted()).toEqual(['default', 'icon']);
    });

    it('has the event with its argument', () => {
        expect(meta.events.map(({ name, type }) => [name, type])).toEqual([
            ['press', '[event: MouseEvent]']
        ]);
    });
});
