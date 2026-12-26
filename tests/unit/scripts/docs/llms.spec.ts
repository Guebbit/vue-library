/**
 * `scripts/docs/llms.ts`, the text `llms.txt` in the package: every component stands in it, a shared
 * prop is explained once, and its words come from the comments of the source.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
    llmsFiles,
    type LlmsSources,
    readSources,
    SHARED,
    shorten
} from '../../../../scripts/docs/llms';
import { componentMap } from '../../../../src/generated/component-map';

const real = readSources();

/** The text of some sources. */
const textOf = (sources: LlmsSources): string => llmsFiles(sources)['llms.txt'];

/** The section of the button. */
const buttonOf = (text: string): string =>
    text.split(/^(?=##)/m).find((section) => section.startsWith('### UiButton\n')) ?? '';

/** The real sources, with another comment on one prop of the button. */
const withComment = (prop: string, description: string): LlmsSources => {
    const sources = structuredClone(real);
    sources.apis.button!.components[0].props.find(({ name }) => name === prop)!.description =
        description;
    return sources;
};

describe('llms.txt', () => {
    const text = textOf(real);

    it('has one heading for every component, and none for the fixture', () => {
        const headings = [...text.matchAll(/^### (.+)$/gm)].map(([, name]) => name);

        expect(headings.toSorted()).toEqual(Object.keys(componentMap).toSorted());
        expect(text).not.toMatch(/fixture/i);
    });

    it('starts as llmstxt.org asks: the title, then one sentence', () => {
        expect(text).toMatch(/^# vue-ui\n\n> \S[^\n]+\n\n/);
    });

    it('changes with the comment of a prop', () => {
        const changed = textOf(withComment('block', 'As wide as its box.'));

        expect(buttonOf(changed)).toContain('- `block`: `boolean`. As wide as its box.');
        expect(changed).not.toBe(text);
    });

    it('leaves the comment of a shared prop out only where it is the same', () => {
        expect(buttonOf(text)).toContain('- `to`: `string | RouteLocationRaw`.\n');
        expect(buttonOf(textOf(withComment('to', 'Somewhere else.')))).toContain(
            '- `to`: `string | RouteLocationRaw`. Somewhere else.\n'
        );
    });

    it.each(Object.entries(SHARED))(
        'explains `%s`, which many components have so',
        (name, words) => {
            const users = Object.values(real.apis)
                .flatMap((api) => api?.components ?? [])
                .filter(({ props }) =>
                    props.some((prop) => prop.name === name && prop.description === words)
                );

            expect(users.length).toBeGreaterThan(3);
        }
    );

    it('stops when a component of the catalogue has no API data', () => {
        expect(() => llmsFiles({ ...real, apis: {} })).toThrow('docs/generated/api/button.json');
    });

    it('says that the package is not on npm as long as it is private, and no longer', () => {
        const [held, published] = [true, false].map((isPrivate) =>
            textOf({ ...real, manifest: { ...real.manifest, private: isPrivate } })
        );

        expect(held).toContain('Not on npm yet');
        expect(published).not.toContain('Not on npm yet');
    });

    it('drops the line about the build with its cause', () => {
        expect(text).toContain('cssMinify');
        expect(textOf({ ...real, app: { ...real.app, config: '' } })).not.toContain('cssMinify');
    });
});

describe('a shortened comment', () => {
    it.each([
        ['Size. Unset is the medium size.', 'Size.'],
        ['For one icon. Never two. Needs `label`.', 'For one icon. Needs `label`.'],
        [
            'A zone, such as `Europe/Rome`, e.g. in 1.5 h. Unset: `UTC`.',
            'A zone, such as `Europe/Rome`, e.g. in 1.5 h.'
        ],
        ['Two\nlines', 'Two lines']
    ])('%j', (comment, short) => {
        expect(shorten(comment)).toBe(short);
    });
});
