/** Set values to css-ui classes. */
import { describe, expect, it } from 'vitest';
import {
    borderKeys,
    classProp,
    optionClasses,
    type OptionTable,
    type OptionValues,
    roleClass,
    uiClass
} from '../../../src/internal/index';
import { asStub } from '../../support/stub';

/** One option of each kind: words, a yes/no, numbers, a pair, a list. */
const table = {
    variant: { filled: null, tonal: 'x-tonal' },
    block: { true: 'x-block' },
    bars: { 5: 'x-five', 6: 'x-six' },
    border: { 'all-always': 'x-line', 'left-hover': 'x-left x-line-hover' },
    animate: { hover: 'x-hover', active: 'x-active' }
} as const satisfies OptionTable;

describe('uiClass', () => {
    it('joins what is set, lists included', () => {
        expect(uiClass('a', undefined, ['b', false, ['c', null]], '')).toBe('a b c');
    });

    it('is undefined, not empty text, when nothing is left', () => {
        expect(uiClass(undefined, [false, []], '')).toBeUndefined();
    });
});

describe('classProp', () => {
    it('gives the same names as a prop', () => {
        expect(classProp('a', ['b'])).toEqual({ class: 'a b' });
    });

    it('has no key when nothing is left', () => {
        expect(classProp(undefined, false)).toStrictEqual({});
    });
});

describe('optionClasses', () => {
    it('follows the order of the table, not of the values', () => {
        expect(optionClasses(table, { bars: 6, block: true, variant: 'tonal' })).toEqual([
            'x-tonal',
            'x-block',
            'x-six'
        ]);
    });

    it('takes every value of a list', () => {
        expect(optionClasses(table, { animate: ['active', 'hover'] })).toEqual([
            'x-active',
            'x-hover'
        ]);
    });

    it('writes nothing for a value without a class, `false` and unset', () => {
        expect(optionClasses(table, { variant: 'filled', block: false, bars: undefined })).toEqual(
            []
        );
    });

    it.each(['tonl', 'constructor', 'toString', null])(
        'writes nothing for %s, a word only JavaScript can give',
        (variant) => {
            expect(optionClasses(table, asStub<OptionValues<typeof table>>({ variant }))).toEqual(
                []
            );
        }
    );

    it('takes a border through its keys', () => {
        const border = borderKeys([{ when: 'always' }, { side: 'left', when: 'hover' }]);
        const values = asStub<OptionValues<typeof table>>({ border });

        expect(optionClasses(table, values)).toEqual(['x-line', 'x-left x-line-hover']);
    });
});

describe('borderKeys', () => {
    it('has no key for an unset border', () => {
        expect(borderKeys(undefined)).toEqual([]);
        expect(borderKeys(null)).toEqual([]);
        expect(borderKeys([null, { when: 'hover' }, undefined])).toEqual(['all-hover']);
    });

    it('means every side when none is named', () => {
        expect(borderKeys({ when: 'active' })).toEqual(['all-active']);
    });

    it('keeps the order of a list', () => {
        expect(
            borderKeys([
                { side: 'top', when: 'hover' },
                { side: 'bottom', when: 'always' }
            ])
        ).toEqual(['top-hover', 'bottom-always']);
    });
});

describe('roleClass', () => {
    it('writes `use-` and the key', () => {
        expect(roleClass('primary')).toBe('use-primary');
    });

    it('writes nothing without a colour', () => {
        expect(roleClass(undefined)).toBeUndefined();
    });
});
