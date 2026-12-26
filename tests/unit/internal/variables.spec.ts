/** The prop `vars`, written as css-ui's own variables. */
import { describe, expect, it } from 'vitest';
import { type Vars, varStyle, type VarTable } from '../../../src/internal/index';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

/** One variable of each kind. */
const table = {
    prefix: 'button',
    names: { padding: 'css', 'scale-x': 'number', 'main-color': 'triplet', fold: 'color' }
} as const satisfies VarTable;

describe('varStyle', () => {
    it('writes the set values under css-ui names, numbers without a unit', () => {
        expect(
            varStyle(table, {
                'main-color': '0 188 212',
                padding: '12px',
                fold: '#00bcd4',
                'scale-x': 0
            })
        ).toEqual({
            style: {
                '--button-main-color': '0 188 212',
                '--button-padding': '12px',
                '--button-fold': '#00bcd4',
                '--button-scale-x': 0
            }
        });
    });

    it.each<[string, Vars<typeof table> | undefined]>([
        ['no `vars`', undefined],
        ['empty `vars`', {}],
        ['values that are not set', { padding: undefined, 'scale-x': undefined }],
        ['what only JavaScript can give', asStub({ padding: null, fold: '', paddin: null })]
    ])('has no key for %s, and says nothing', (_, values) => {
        const warnings = collectWarnings();

        expect(varStyle(table, values)).toStrictEqual({});
        expect(warnings).toEqual([]);
    });

    it('leaves out a name css-ui does not have, and says so once for each', () => {
        const warnings = collectWarnings();
        const values = asStub<Vars<typeof table>>({ padding: '1px', paddin: '1px', mainColor: 1 });

        for (const _ of [1, 2])
            expect(varStyle(table, values)).toEqual({ style: { '--button-padding': '1px' } });

        expect(warnings).toEqual([
            expect.stringContaining('`vars` has no `paddin`'),
            expect.stringContaining('`vars` has no `mainColor`')
        ]);
    });
});
