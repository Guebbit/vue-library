/** Where the app's attributes go in the Input family, and two one-line helpers beside it. */
import { describe, expect, it } from 'vitest';
import { headingTag, partId, splitAttrs } from '../../../src/internal/index';
import { collectWarnings } from '../../support/unit/warnings';

/** A listener, which Vue passes among the attributes. */
const onInput = () => undefined;

describe('splitAttrs', () => {
    it('gives `class` and `style` to the wrapper, the rest to the control', () => {
        expect(
            splitAttrs({ class: 'mine', style: 'top: 0', id: 'a', 'data-x': '1', onInput })
        ).toStrictEqual({
            wrapper: { class: 'mine', style: 'top: 0' },
            control: { id: 'a', 'data-x': '1', onInput }
        });
    });

    it.each([{ id: 'a' }, { id: 'a', class: undefined, style: undefined }])(
        'has neither key where the app gave none: %o',
        (attrs) => {
            expect(splitAttrs(attrs)).toStrictEqual({ wrapper: {}, control: { id: 'a' } });
        }
    );

    it('leaves what is `undefined` out of the control, and keeps every other value', () => {
        expect(
            splitAttrs({ id: undefined, required: false, title: '', tabindex: 0 })
        ).toStrictEqual({ wrapper: {}, control: { required: false, title: '', tabindex: 0 } });
    });
});

describe('partId', () => {
    it('is the id and the part', () => {
        expect(partId('v-1', 'hint')).toBe('v-1-hint');
    });
});

describe('headingTag', () => {
    it('is the tag of the level', () => {
        expect(headingTag(2, 'UiTest')).toBe('h2');
        expect(headingTag('4' as never, 'UiTest')).toBe('h4');
    });

    it.each([null, undefined])('is h3 for %s, which is unset, in silence', (level) => {
        const warnings = collectWarnings();

        expect(headingTag(level, 'UiTest')).toBe('h3');
        expect(warnings).toEqual([]);
    });

    it.each([0, 7, 2.5, 'big'])('is h3 for %s, and says so', (level) => {
        const warnings = collectWarnings();

        expect(headingTag(level as never, 'UiTest')).toBe('h3');
        expect(warnings).toEqual([
            `UiTest: \`headingLevel\` is ${String(level)}, so 3 is used. Give 1 to 6.`
        ]);
    });
});
