/**
 * The variables css-ui calculates with: the tables say "one length" there, and "any css value" of the
 * others.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readCalculated, readCalculations } from '../../../../scripts/docs/api/calculated';
import { ROOT } from '../../../../scripts/docs/repo-references';

describe('a stylesheet', () => {
    it.each([
        ['in a calculation', 'a { width: calc(var(--x) * 2) }', ['--x']],
        ['deep in one', 'a { width: calc(1px + (var(--x) * var(--y, 2px))) }', ['--x', '--y']],
        [
            'in min, max and clamp',
            'a { width: min(var(--x), 1px); top: clamp(0px, var(--y), 9px) }',
            ['--x', '--y']
        ],
        [
            'by way of another',
            'a { --a: var(--b); --b: var(--c) } b { width: calc(var(--a) * 2) }',
            ['--a', '--b', '--c']
        ],
        ['beside one, not in it', 'a { margin: calc(1px * 2) var(--x) }', []],
        ['in another function', 'a { color: rgb(var(--x)) }', []]
    ])('finds a variable %s', (_, css, names) => {
        expect([...readCalculations(css).names]).toEqual(names);
    });

    it.each([
        ['alone there', 'a { width: max(0px, var(--x, var(--y)) - 1px) }', [['--y', '--x']]],
        ['also there by itself', 'a { width: calc(var(--x, var(--y)) + var(--y)) }', []],
        [
            'also there by way of another',
            'a { --z: var(--y); width: calc(var(--x, var(--y)) + var(--z)) }',
            []
        ],
        ['of two', 'a { width: calc(var(--x, var(--y)) + var(--z, var(--y))) }', []],
        ['outside a calculation', 'a { width: var(--x, var(--y)) }', []]
    ])('knows a variable that is a fallback %s', (_, css, fallbacks) => {
        expect([...readCalculations(css).fallbacks]).toEqual(fallbacks);
    });

    it('knows the share of a colour, also by way of another', () => {
        const css = 'a { --a: calc(var(--b) * 2); color: color-mix(in srgb, red var(--a), blue) }';

        expect([...readCalculations(css).shares]).toEqual(['--a', '--b']);
    });
});

it('knows them in css-ui: the padding of a button is one length, its corner may be several', () => {
    const { names, fallbacks } = readCalculated(ROOT);

    expect(names).toContain('--button-padding');
    expect(names).not.toContain('--button-border-radius');
    // Set the pictures' corner, and the card's may be several.
    expect(fallbacks.get('--card-border-radius')).toBe('--card-image-border-radius');
});
