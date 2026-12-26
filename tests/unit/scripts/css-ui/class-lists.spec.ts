/**
 * `scripts/css-ui/class-lists.ts` — how a class of css-ui gets its list, on a made-up package.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readCssUi } from '../../../../scripts/css-ui/class-lists';
import { scratchFolder, type Tree } from '../../../support/unit/made-up-css-ui';

/** A package where Neon is built on Button; every level has a component. */
const packageWith = (neon: string, extra: Tree = {}): string =>
    scratchFolder({
        'src/components/atoms/_index.scss': '',
        'src/components/atoms/button/index.scss': '',
        'src/components/atoms/button-neon/_architecture.scss':
            "@use 'sass:list';\n@use '../button/architecture' as button-arch;\n// @use '../card/architecture';",
        'src/components/molecules/panel-action/index.scss': '',
        'src/components/organisms/card-book/index.scss': '',
        'dist/atoms/button.css': '.button.active, .button-tonal { padding: var(--button-padding) }',
        'dist/atoms/button-neon.css': neon,
        'dist/molecules/panel-action.css': '.panel-action { top: 0 }',
        'dist/organisms/card-book.css': '.card-book .book-cover { top: 0 }',
        ...extra
    });

describe('readCssUi', () => {
    it('sorts classes into shared, inherited and own, whatever their prefix', () => {
        const css = `
            @layer x { .button-neon:is(.active, .button-tonal)[data-a=".fake"] { --button-neon-b: 1 } }
            .button-neon-glow:hover { animation: a var(--button-neon-a, var(--button-padding)) }
            @keyframes a { 50.5% { top: 0 } }
        `;

        expect(readCssUi(packageWith(css))['button-neon']).toEqual({
            level: 'atoms',
            bases: ['button'],
            own: ['button-neon', 'button-neon-glow'],
            inherited: ['button-tonal'],
            shared: ['active'],
            variables: ['--button-neon-a', '--button-neon-b']
        });
        expect(readCssUi(packageWith(css))['card-book'].own).toEqual(['book-cover', 'card-book']);
    });

    it('lists every folder of every level by name, and no file beside them', () => {
        expect(Object.keys(readCssUi(packageWith('')))).toEqual([
            'button',
            'button-neon',
            'card-book',
            'panel-action'
        ]);
    });

    it('stops at a class it cannot read, and at a component without css', () => {
        expect(() => readCssUi(packageWith(String.raw`.md\:button { top: 0 }`))).toThrow(
            'has an escaped name'
        );
        expect(() =>
            readCssUi(packageWith('', { 'src/components/atoms/popover/index.scss': '' }))
        ).toThrow('dist/atoms/popover.css');
    });
});
