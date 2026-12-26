/**
 * `scripts/components` — made-up component folders in, generated files out, and every layout the
 * generator refuses.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { componentFiles, missingComponents } from '../../../../scripts/components/generate';
import { readComponents } from '../../../../scripts/components/read-components';
import { scratchFolder, type Tree } from '../../../support/unit/made-up-css-ui';

/** The folders the made-up css-ui has. */
const CSS_UI_FOLDERS = new Set(['button', 'card', 'card-overflow', 'field', 'list']);

/** One plain component folder. */
const folderOf = (folder: string, name: string, source = 'export const x = 1;'): Tree => ({
    [`${folder}/index.ts`]: `export { ${name} } from './${name}';\nexport type { ${name}Props } from './${name}';`,
    [`${folder}/${name}.tsx`]: source,
    [`${folder}/${name}.options.ts`]: 'export const parts = {};'
});

/** Reads made-up folders. */
const read = (tree: Tree) => readComponents(scratchFolder(tree), CSS_UI_FOLDERS);

/** The css-ui folders each made-up component needs. */
const stylesOf = (tree: Tree) =>
    Object.fromEntries(read(tree).map(({ folder, styles }) => [folder, styles]));

describe('the css a component needs', () => {
    it('follows value imports through other components to the end', () => {
        expect(
            stylesOf({
                ...folderOf('button', 'UiButton'),
                ...folderOf('card', 'UiCard', "import { UiButton } from '../button/index';"),
                ...folderOf(
                    'card-overflow',
                    'UiCardOverflow',
                    "import { type UiCardProps, UiCard } from '../card/index';"
                )
            })
        ).toEqual({
            button: ['button'],
            card: ['button', 'card'],
            'card-overflow': ['button', 'card', 'card-overflow']
        });
    });

    it('counts neither a type, nor a table, nor a file of its own', () => {
        expect(
            stylesOf({
                ...folderOf('button', 'UiButton'),
                ...folderOf(
                    'card',
                    'UiCard',
                    [
                        "import type { UiButtonProps } from '../button/index';",
                        "import { type UiButtonProps as Props } from '../button/index';",
                        "export type { UiButtonProps } from '../button/index';",
                        "import { parts } from '../button/UiButton.options';",
                        "import { options } from '../button/UiButton.options.ts';",
                        "import { own } from './own';",
                        "import { uiClass } from '../../internal/index';",
                        "import { ref } from 'vue';"
                    ].join('\n')
                )
            })
        ).toEqual({ button: ['button'], card: ['card'] });
    });

    it('takes the folders an options file names, the base first', () => {
        expect(
            stylesOf({
                ...folderOf('card-overflow', 'UiCardOverflow'),
                'card-overflow/UiCardOverflow.options.ts':
                    "export const styles = ['card'] as const;"
            })
        ).toEqual({ 'card-overflow': ['card', 'card-overflow'] });
    });

    it.each([
        ["['nowhere'] as const", 'names "nowhere", which is not a css-ui folder'],
        ['other', 'write `styles` as a list of texts']
    ])('refuses `styles = %s`', (list, message) => {
        expect(() =>
            read({
                ...folderOf('card', 'UiCard'),
                'card/UiCard.options.ts': `export const styles = ${list};`
            })
        ).toThrow(message);
    });
});

describe('a refused layout', () => {
    it.each([
        {
            what: 'a folder css-ui does not have',
            tree: folderOf('buton', 'UiButton'),
            message: 'buton is not a css-ui folder'
        },
        {
            what: 'no index.ts',
            tree: { 'button/UiButton.tsx': '' },
            message: 'button has no index.ts'
        },
        {
            what: 'a component without its options file',
            tree: { 'button/index.ts': "export { UiButton } from './UiButton';" },
            message: 'exports UiButton but has no UiButton.options.ts'
        },
        {
            what: 'no component in index.ts',
            tree: { 'button/index.ts': "export type { UiButton } from './UiButton';" },
            message: 'exports no component'
        },
        {
            what: 'export *',
            tree: { 'button/index.ts': "export * from './UiButton';" },
            message: '`export *` is not allowed'
        },
        {
            what: 'one name in two folders',
            tree: { ...folderOf('button', 'UiButton'), ...folderOf('card', 'UiButton') },
            message: 'button and card both export UiButton'
        }
    ])('$what', ({ tree, message }) => {
        expect(() => read(tree)).toThrow(message);
    });
});

/** A `package.json` with keys that must survive. */
const MANIFEST = JSON.stringify({ name: 'x', exports: { './old': './old.js' }, files: ['dist'] });

describe('the generated files', () => {
    it('have an empty form that is a valid module, while there is no component', () => {
        const files = componentFiles(readComponents('/nowhere', CSS_UI_FOLDERS), MANIFEST);

        expect(files['src/generated/components.ts'].split('\n').slice(1)).toEqual([
            'export {};',
            ''
        ]);
        expect(files['src/generated/global.ts'].split('\n').slice(1)).toEqual(['export {};', '']);
        expect(files['src/generated/component-map.ts']).toContain(
            'export const componentMap = {} as const satisfies'
        );
        expect(
            Object.keys((JSON.parse(files['package.json']) as { exports: Tree }).exports)
        ).toEqual(['.', './resolver', './plugin', './global', './jsx-slots', './package.json']);
    });

    it('have one line per component, sorted by name', () => {
        const files = componentFiles(
            read({
                ...folderOf('list', 'UiList'),
                ...folderOf('card', 'UiCard', "import { UiButton } from '../button/index';"),
                ...folderOf('button', 'UiButtonGroup'),
                'button/UiButton.options.ts': '',
                'button/index.ts':
                    "export { UiButtonGroup, UiButton, helper, type UiThing } from './UiButton';"
            }),
            MANIFEST
        );

        expect(files['src/generated/components.ts']).toBe(
            [
                '// Written by `npm run gen:components`. Do not edit.',
                "export * from '../components/button/index';",
                "export * from '../components/card/index';",
                "export * from '../components/list/index';",
                ''
            ].join('\n')
        );
        expect(files['src/generated/component-map.ts']).toContain(
            [
                'export const componentMap = {',
                "    UiButton: { folder: 'button', styles: ['button'] },",
                "    UiButtonGroup: { folder: 'button', styles: ['button'] },",
                "    UiCard: { folder: 'card', styles: ['button', 'card'] },",
                "    UiList: { folder: 'list', styles: ['list'] }",
                '} as const satisfies'
            ].join('\n')
        );
        expect(files['src/generated/global.ts']).toContain(
            [
                "declare module 'vue' {",
                '    interface GlobalComponents {',
                "        UiButton: (typeof import('../components/button/index'))['UiButton'];",
                "        UiButtonGroup: (typeof import('../components/button/index'))['UiButtonGroup'];",
                "        UiCard: (typeof import('../components/card/index'))['UiCard'];",
                "        UiList: (typeof import('../components/list/index'))['UiList'];",
                '    }',
                '}',
                'export {};',
                ''
            ].join('\n')
        );
    });

    it('replace the exports of package.json and nothing else in it', () => {
        const files = componentFiles(read(folderOf('button', 'UiButton')), MANIFEST);
        const manifest = JSON.parse(files['package.json']) as { exports: Record<string, unknown> };

        expect(Object.keys(manifest)).toEqual(['name', 'exports', 'files']);
        expect(Object.keys(manifest.exports).slice(-2)).toEqual(['./button', './package.json']);
        expect(manifest.exports['./button']).toEqual({
            types: './dist/components/button/index.d.ts',
            default: './dist/components/button/index.js'
        });
    });
});

describe('missingComponents', () => {
    it('names the css-ui folders without a component', () => {
        expect(missingComponents(read(folderOf('button', 'UiButton')), CSS_UI_FOLDERS)).toBe(
            '4 css-ui folders have no component yet: card, card-overflow, field, list'
        );
        expect(missingComponents(read(folderOf('button', 'UiButton')), new Set(['button']))).toBe(
            'every css-ui folder has a component'
        );
    });
});
