/**
 * The Play button's part that a page without a pointer needs: a component drawn as if engaged, and
 * back.
 */
import { describe, expect, it } from 'vitest';
import { canEngage, engage } from '../../../../docs/.vitepress/theme/demo/engage';

describe('engage', () => {
    it('writes the twin that answers to `active`, and takes it back', () => {
        const box = document.createElement('div');
        box.innerHTML =
            '<a class="thing animate-on-hover left-on-hover"><i class="own-hover-word"></i></a><b class="animate-on-hover active"></b>';
        const [link, bold] = [box.querySelector('a')!, box.querySelector('b')!];
        const release = engage(box);

        expect([...link.classList]).toEqual([
            'thing',
            'animate-on-active',
            'left-on-active',
            'active'
        ]);
        expect([...bold.classList]).toEqual(['active', 'animate-on-active']);
        expect(box.querySelector('i')!.className).toBe('own-hover-word');

        release();

        expect([...link.classList]).toEqual(['thing', 'animate-on-hover', 'left-on-hover']);
        // It was active of itself.
        expect([...bold.classList].toSorted()).toEqual(['active', 'animate-on-hover']);
    });
});

describe('canEngage', () => {
    it.each([
        ['a class that waits for the pointer', '<a class="thing animate-on-hover"></a>', true],
        ['one deep inside', '<p><b><i class="left-on-hover"></i></b></p>', true],
        ['a class that only holds the word', '<i class="own-hover-word on-hover-less"></i>', false],
        ['nothing', '', false]
    ])('%s', (_, html, answer) => {
        const box = document.createElement('div');
        box.innerHTML = html;

        expect(canEngage(box)).toBe(answer);
    });
});
