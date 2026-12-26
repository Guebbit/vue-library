/** Colour values in css-ui's own format. */
import { describe, expect, it } from 'vitest';
import { toTriplet } from '../../../src/internal/index';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

describe('toTriplet', () => {
    it.each<[Parameters<typeof toTriplet>[0], string]>([
        ['#00bcd4', '0 188 212'],
        ['#00BCD4', '0 188 212'],
        ['#0bc', '0 187 204'],
        [[0, 188, 212], '0 188 212'],
        [[0, 0, 0], '0 0 0'],
        [[255, 255, 255], '255 255 255']
    ])('reads %s', (color, triplet) => {
        expect(toTriplet(color)).toBe(triplet);
    });

    it.each<[unknown]>([
        ['#00bcd'],
        ['#00bcd4ff'],
        ['#ggg'],
        ['00bcd4'],
        ['rgb(0 188 212)'],
        [''],
        [[0, 188]],
        [[0, 188, 212, 1]],
        [[0, 188, 256]],
        [[-1, 188, 212]],
        [[0, 188, NaN]],
        [['0', '188', 'x']],
        [null],
        [undefined]
    ])('warns about %s and gives nothing', (color) => {
        const warnings = collectWarnings();

        expect(toTriplet(asStub<[number, number, number]>(color))).toBeUndefined();
        expect(warnings).toEqual([expect.stringContaining('toTriplet: cannot read the colour')]);
    });
});
