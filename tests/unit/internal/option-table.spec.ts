/** The option table read as rows: what the docs' class column and the drift check take. */
import { describe, expect, it } from 'vitest';
import { type OptionTable, optionRows } from '../../../src/internal/index';

describe('optionRows', () => {
    it('gives every row in the order written, the ones without a class too', () => {
        const table = {
            variant: { tonal: 'x-tonal', filled: null },
            size: { sm: 'x-sm x-dense' },
            block: { true: 'x-block' }
        } as const satisfies OptionTable;

        expect(optionRows(table)).toEqual([
            { option: 'variant', value: 'tonal', classes: ['x-tonal'] },
            { option: 'variant', value: 'filled', classes: [] },
            { option: 'size', value: 'sm', classes: ['x-sm', 'x-dense'] },
            { option: 'block', value: 'true', classes: ['x-block'] }
        ]);
    });

    it('gives nothing for a component without options', () => {
        expect(optionRows({})).toEqual([]);
    });
});
