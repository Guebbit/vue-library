/**
 * `scripts/css-ui/change-list.ts` — one case per kind of line, between two states read from disk.
 */
// @vitest-environment node
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { changeList, type CssUiState, readState } from '../../../../scripts/css-ui/change-list';
import {
    CSS_UI_SOURCE,
    scratchFolder,
    type Tree,
    writeTree
} from '../../../support/unit/made-up-css-ui';

/** Button's css and Sass in one, as the made-up build makes them. */
const BUTTON_CSS = CSS_UI_SOURCE['src/components/atoms/button/index.scss'];

/** The made-up css-ui as a packed package with its docs: every file by its path in css-ui. */
const PACKED: Tree = {
    ...CSS_UI_SOURCE,
    'dist/atoms/button.css': BUTTON_CSS,
    'dist/atoms/button-neon.css': `${BUTTON_CSS} .button-neon { color: blue }`,
    'dist/molecules/panel-action.css': '.panel-action { color: blue }',
    'dist/organisms/card-book.css': '.card-book { color: blue }',
    'dist/roles.css': '.use-primary { color: red }',
    'dist/css-ui.css': 'everything',
    'dist/css-ui.min.css': 'everything, small',
    'atoms/_button.scss': "@forward '../src/components/atoms/button';",
    '_roles.scss': "@forward 'src/roles';"
};

/** Reads a state; `undefined` in `change` takes a file away. */
const stateOf = (snapshot: string, change: Record<string, string | undefined> = {}): CssUiState => {
    const folder = scratchFolder();
    for (const [file, text] of Object.entries({ ...PACKED, ...change }))
        if (text !== undefined)
            writeTree(folder, {
                [file.startsWith('docs/') ? file : `package/${file}`]: text
            });
    return readState(path.join(folder, 'package'), path.join(folder, 'docs'), snapshot);
};

/** The list between the made-up css-ui and a changed one. */
const listOf = (
    change: Record<string, string | undefined>,
    names: [string, string[]][] = []
): string | undefined =>
    changeList(stateOf('20261225-0306'), stateOf('20261226-0900', change), new Map(names));

/** The lines under one heading, without the bullets. */
const linesUnder = (list: string | undefined, heading: string): string[] => {
    const section = list?.split('\n\n').find((text) => text.startsWith(`## ${heading}`)) ?? '';
    return section
        .trim()
        .split('\n')
        .slice(1)
        .map((line) => line.replace('- ', ''));
};

/** A folder moved with all its files to another level. */
const moved = (folder: string, from: string, to: string): Record<string, string | undefined> =>
    Object.fromEntries(
        Object.entries(PACKED)
            .filter(([file]) => new RegExp(String.raw`/${from}/${folder}\b`).test(file))
            .flatMap(([file, text]) => [
                [file, undefined],
                [file.split(`/${from}/`).join(`/${to}/`), text]
            ])
    );

describe('changeList', () => {
    it('is nothing between two equal states', () => {
        expect(listOf({})).toBeUndefined();
    });

    it('has a title, a count, one section per changed folder in order, then `other`', () => {
        const css = '.button { color: red }';
        const list = listOf(
            {
                'src/components/atoms/button/index.scss': css,
                'dist/atoms/button.css': css,
                'dist/atoms/button-neon.css': `${css} .button-neon { color: blue }`,
                'README.md': 'new'
            },
            [['button', ['UiButton', 'UiButtonGroup']]]
        );

        expect(list).toBe(
            [
                '# css-ui 2.0.0-beta.1 · 20261225-0306 → 20261226-0900',
                '2 of 4 components changed',
                '',
                '## button (atoms) · UiButton, UiButtonGroup',
                '- class removed: button-tonal',
                '- variable removed: --button-padding',
                '- rules changed',
                '',
                // Button's own change is told once, there.
                '## button-neon (atoms) · not built yet',
                '- ancestor changed: button',
                '',
                '## other',
                '- file changed: README.md',
                ''
            ].join('\n')
        );
    });

    it.each([
        {
            kind: 'class and variable added',
            change: {
                'dist/organisms/card-book.css':
                    '.card-book { color: blue; top: var(--card-book-top) } .card-newlook { top: 0 }'
            },
            heading: 'card-book',
            lines: ['class added: card-newlook', 'variable added: --card-book-top', 'rules changed']
        },
        {
            kind: 'rules changed, by the Sass alone',
            change: { 'src/components/organisms/card-book/_variables.scss': '$a: 1;' },
            heading: 'card-book',
            lines: ['rules changed']
        },
        {
            kind: 'page changed',
            change: { 'docs/components/atoms/button.md': '# New' },
            heading: 'button (',
            lines: ['page changed']
        },
        {
            kind: 'page changed, for a second page of the folder that is new',
            change: { 'docs/components/atoms/button-variants.md': '# Variants' },
            heading: 'button (',
            lines: ['page changed']
        },
        {
            kind: 'examples, each with the longest folder name that fits',
            change: {
                'docs/examples/atoms/button-regular.html': undefined,
                'docs/examples/atoms/button-soft.html': 'new'
            },
            heading: 'button (',
            lines: ['example removed: button-regular.html', 'example added: button-soft.html']
        },
        {
            kind: 'example changed',
            change: { 'docs/examples/atoms/button-neon-glow.html': 'new' },
            heading: 'button-neon',
            lines: ['example changed: button-neon-glow.html']
        },
        {
            kind: 'level changed, and nothing else for a folder that only moved',
            change: moved('button-neon', 'atoms', 'molecules'),
            heading: 'button-neon (molecules)',
            lines: ['level changed: atoms → molecules']
        },
        {
            kind: 'ancestors changed',
            change: { 'src/components/atoms/button-neon/_architecture.scss': '' },
            heading: 'button-neon',
            // What was Button's is its own now.
            lines: [
                'ancestors changed: button → none',
                'class added: button',
                'class added: button-tonal',
                'rules changed'
            ]
        },
        {
            kind: 'component added',
            change: {
                'src/components/atoms/popover/index.scss': '.popover { top: 0 }',
                'dist/atoms/popover.css': '.popover { top: 0 }'
            },
            heading: 'popover (atoms) · not built yet',
            lines: ['component added']
        },
        {
            kind: 'component removed',
            change: {
                'src/components/organisms/card-book/index.scss': undefined,
                'src/components/organisms/card-book/_architecture.scss': undefined,
                'dist/organisms/card-book.css': undefined,
                'src/components/organisms/card-fan/index.scss': '.card-fan { top: 0 }',
                'dist/organisms/card-fan.css': '.card-fan { top: 0 }'
            },
            heading: 'card-book (organisms)',
            lines: ['component removed']
        }
    ])('$kind', ({ change, heading, lines }) => {
        expect(linesUnder(listOf(change), heading).toSorted()).toEqual(lines.toSorted());
    });

    it('puts what belongs to no folder under `other`, without what only repeats a change', () => {
        const list = listOf({
            'dist/roles.css': '.use-primary { color: blue }',
            'dist/css-ui.css': 'everything, new',
            'atoms/_button.scss': "@forward 'elsewhere';",
            'docs/examples/core/roles.html': undefined,
            'docs/examples/molecules/button-social-x.html': 'no folder of its level',
            'docs/public/art/dog.svg': '<svg/>'
        });

        expect(list).toContain('\n0 of 4 components changed\n');
        expect(linesUnder(list, 'other')).toEqual([
            'file changed: dist/roles.css',
            'file removed: docs/examples/core/roles.html',
            'file added: docs/examples/molecules/button-social-x.html',
            'file added: docs/public/art/dog.svg'
        ]);
    });

    it('names a built file that changed when nothing else explains it', () => {
        expect(linesUnder(listOf({ 'dist/css-ui.min.css': 'smaller' }), 'other')).toEqual([
            'file changed: dist/css-ui.min.css'
        ]);
    });
});
