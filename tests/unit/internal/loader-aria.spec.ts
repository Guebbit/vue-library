/** When a loader speaks: every row of the rule. */
import { describe, expect, it } from 'vitest';
import { loaderAria } from '../../../src/internal/loader-aria';

const HIDDEN = { 'aria-hidden': 'true' };

describe('loaderAria', () => {
    it('gives a label a role and a name', () => {
        expect(loaderAria('Loading', {})).toEqual({ role: 'progressbar', 'aria-label': 'Loading' });
    });

    it.each([undefined, '', '  '])('hides a loader with the label %o', (label) => {
        expect(loaderAria(label, {})).toEqual(HIDDEN);
        expect(loaderAria(label, { id: 'gears' })).toEqual(HIDDEN);
    });

    describe.each(['aria-label', 'aria-labelledby'])('with a native %s', (attribute) => {
        it.each([undefined, '', '  '])('gives the role alone beside the label %o', (label) => {
            expect(loaderAria(label, { [attribute]: 'x' })).toEqual({ role: 'progressbar' });
        });

        it('keeps the label too', () => {
            expect(loaderAria('Loading', { [attribute]: 'x' })).toEqual({
                role: 'progressbar',
                'aria-label': 'Loading'
            });
        });

        it.each([undefined, '', '  '])('counts %o as no name', (value) => {
            expect(loaderAria(undefined, { [attribute]: value })).toEqual(HIDDEN);
        });
    });
});
