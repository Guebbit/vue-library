/**
 * `scripts/css-ui/drift.ts` — every message about a class name, on made-up tables.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import type { FolderClasses } from '../../../../scripts/css-ui/class-lists';
import { classDrift, type ComponentTables } from '../../../../scripts/css-ui/drift';

/** css-ui's Button, shortened. */
const BUTTON: FolderClasses = {
    level: 'atoms',
    bases: [],
    own: ['button', 'button-icon', 'button-tonal', 'loading'],
    inherited: ['text-icon'],
    shared: ['active', 'animate-on-hover'],
    variables: ['--button-padding']
};

/** Our Button, which uses all of it. */
const UI_BUTTON: ComponentTables = {
    name: 'UiButton',
    options: {
        variant: { filled: null, tonal: 'button-tonal' },
        animate: { hover: 'animate-on-hover active' }
    },
    parts: { root: 'button', icon: 'button-icon' },
    vars: { prefix: 'button', names: { padding: 'css' } }
};

/** Why `loading` is not offered. */
const LEFT_OUT = { loading: 'aria-busy draws the same ring' };

describe('classDrift', () => {
    it('is silent when both sides agree', () => {
        expect(classDrift('button', BUTTON, [UI_BUTTON], LEFT_OUT)).toEqual([]);
    });

    it('reports both sides of a renamed class', () => {
        const renamed = { ...BUTTON, own: ['button', 'button-icon', 'button-soft', 'loading'] };

        expect(classDrift('button', renamed, [UI_BUTTON], LEFT_OUT)).toEqual([
            "UiButton writes button-tonal, which css-ui's button does not have",
            "css-ui's button has a class we do not use: button-soft. Give it an option or a part, or a reason in left-out.ts"
        ]);
    });

    it('reads parts and host tables too, and each class of an entry with two', () => {
        const wrong: ComponentTables = {
            name: 'UiButtonGroup',
            parts: { root: 'button gone' },
            hostOptions: { animate: { active: 'gone-host' } }
        };

        expect(classDrift('button', BUTTON, [UI_BUTTON, wrong], LEFT_OUT)).toEqual([
            "UiButtonGroup writes gone-host, which css-ui's button does not have",
            "UiButtonGroup writes gone, which css-ui's button does not have"
        ]);
    });

    it('accepts a class that moved from own to inherited or shared', () => {
        const base = { ...BUTTON, own: ['button', 'button-icon', 'loading'] };

        expect(
            classDrift('button', { ...base, inherited: ['button-tonal'] }, [UI_BUTTON], LEFT_OUT)
        ).toEqual([]);
        expect(
            classDrift(
                'button',
                { ...base, shared: [...BUTTON.shared, 'button-tonal'] },
                [UI_BUTTON],
                LEFT_OUT
            )
        ).toEqual([]);
    });

    it.each([
        { what: 'a class css-ui does not have', name: 'button-old' },
        { what: 'a class we write', name: 'button-icon' },
        { what: 'an inherited class', name: 'text-icon' }
    ])('refuses a reason for $what', ({ name }) => {
        expect(
            classDrift('button', BUTTON, [UI_BUTTON], { ...LEFT_OUT, [name]: 'because' })
        ).toEqual([`left-out.ts: ${name} is not needed`]);
    });

    it('refuses an empty reason', () => {
        expect(classDrift('button', BUTTON, [UI_BUTTON], { loading: ' ' })).toEqual([
            'left-out.ts: loading has no reason'
        ]);
    });

    it.each([
        { prefix: 'button', name: 'gap', offered: '--button-gap' },
        { prefix: 'card', name: 'padding', offered: '--card-padding' }
    ])('refuses the variable $offered', ({ prefix, name, offered }) => {
        const variables = { prefix, names: { [name]: 'css' } };

        expect(classDrift('button', BUTTON, [{ ...UI_BUTTON, vars: variables }], LEFT_OUT)).toEqual(
            [`UiButton offers ${offered}, which css-ui's button does not read`]
        );
    });
});
