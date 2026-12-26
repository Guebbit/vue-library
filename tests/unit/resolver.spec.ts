/**
 * `@guebbit/vue-ui/resolver` — which names it answers, and with which css.
 */
import { describe, expect, it, vi } from 'vitest';
import { VueUiResolver } from '@guebbit/vue-ui/resolver';

vi.mock('../../src/generated/component-map', () => ({
    componentMap: {
        UiButton: { folder: 'button', styles: ['button'] },
        UiCardBook: { folder: 'card-book', styles: ['button', 'card-book'] }
    }
}));

describe('VueUiResolver', () => {
    it('answers a component with its entry and the css of everything it is made of', () => {
        const { type, resolve } = VueUiResolver();

        expect(type).toBe('component');
        expect(resolve('UiButton')).toEqual({
            name: 'UiButton',
            from: '@guebbit/vue-ui/button',
            sideEffects: ['@guebbit/css-ui/dist/atoms/button.css']
        });
        expect(resolve('UiCardBook')?.sideEffects).toEqual([
            '@guebbit/css-ui/dist/atoms/button.css',
            '@guebbit/css-ui/dist/organisms/card-book.css'
        ]);
    });

    it('leaves the css out on request', () => {
        expect(VueUiResolver({ css: false }).resolve('UiButton')).toEqual({
            name: 'UiButton',
            from: '@guebbit/vue-ui/button'
        });
    });

    it.each(['RouterLink', 'UiButon', 'toString', 'constructor', ''])(
        'does not know %j',
        (name) => {
            expect(VueUiResolver().resolve(name)).toBeUndefined();
        }
    );
});
