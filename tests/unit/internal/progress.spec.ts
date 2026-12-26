/** The number of a progress and what a ring tells a screen reader. */
import { describe, expect, it } from 'vitest';
import { progressNumber, progressState } from '../../../src/internal/progress';
import { collectWarnings } from '../../support/unit/warnings';

describe('progressNumber', () => {
    it.each([
        [0, 0],
        [0.4, 0],
        [28.999999, 29],
        [99.6, 99],
        [100, 100]
    ])('makes %d the whole number %d, silently', (value, number) => {
        const warnings = collectWarnings();

        expect(progressNumber('X', value)).toBe(number);
        expect(warnings).toEqual([]);
    });

    it('holds what is outside, and says so once however often it moves', () => {
        const warnings = collectWarnings();

        expect([100.0001, -3, 250].map((value) => progressNumber('X', value))).toEqual([
            100, 0, 100
        ]);
        expect(warnings).toEqual(['X: `value` goes from 0 to 100.']);
    });

    it('has no number for what is none, and says so once', () => {
        const warnings = collectWarnings();

        expect(progressNumber('X', NaN)).toBeUndefined();
        expect(progressNumber('X', Infinity)).toBeUndefined();
        expect(warnings).toEqual([
            'X: `value` is not a number, so no progress is shown. Is it a division by zero?'
        ]);
    });

    it('names the prop of its caller', () => {
        const warnings = collectWarnings();

        progressNumber('X', 101, 'progress');

        expect(warnings).toEqual(['X: `progress` goes from 0 to 100.']);
    });
});

describe('progressState', () => {
    it('gives role, name and range with a number', () => {
        expect(progressState('X', 99.6, 'Upload')).toEqual({
            value: 99,
            attrs: {
                role: 'progressbar',
                'aria-label': 'Upload',
                'aria-valuenow': 99,
                'aria-valuemin': 0,
                'aria-valuemax': 100
            }
        });
    });

    it.each([undefined, null])('gives role and name alone for %o, silently', (value) => {
        const warnings = collectWarnings();

        expect(progressState('X', value, 'Upload')).toEqual({
            value: undefined,
            attrs: { role: 'progressbar', 'aria-label': 'Upload' }
        });
        expect(warnings).toEqual([]);
    });

    it.each(['', '  ', null, undefined])('writes no name for the label %o', (label) => {
        expect(progressState('X', 40, label).attrs).not.toHaveProperty('aria-label');
    });
});
