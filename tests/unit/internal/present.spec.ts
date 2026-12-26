/**
 * What is left of a list whose data has not all arrived.
 */
import { describe, expect, it } from 'vitest';
import { present } from '../../../src/internal/present';

describe('present', () => {
    it.each([
        ['null', null],
        ['undefined', undefined],
        ['false', false],
        ['an empty text', ''],
        ['zero', 0]
    ])('drops %s from a list of objects, and nothing else', (_, hole) => {
        const [first, second] = [{ value: false }, {}];

        expect(present([hole, first, hole, second])).toEqual([first, second]);
    });

    it.each([null, undefined])('takes %s for an empty list', (list) => {
        expect(present(list)).toEqual([]);
    });
});
