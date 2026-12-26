/**
 * `@guebbit/vue-ui/plugin` — registers every component of the map under its own name.
 */
import { describe, expect, it, vi } from 'vitest';
import { createApp } from 'vue';
import { VueUiPlugin } from '@guebbit/vue-ui/plugin';

/** Two made-up components, by hoisting visible to the mocks below. */
const made = vi.hoisted(() => ({ UiButton: { name: 'A' }, UiCard: { name: 'B' } }));

vi.mock('../../src/generated/components', () => ({ ...made, helper: () => 'no component' }));

vi.mock('../../src/generated/component-map', () => ({
    componentMap: {
        UiButton: { folder: 'button', styles: ['button'] },
        UiCard: { folder: 'card', styles: ['card'] }
    }
}));

describe('VueUiPlugin', () => {
    it('registers the components, and nothing else the entries export', () => {
        const app = createApp({}).use(VueUiPlugin);

        expect(app.component('UiButton')).toBe(made.UiButton);
        expect(app.component('UiCard')).toBe(made.UiCard);
        expect(app.component('helper')).toBeUndefined();
    });
});
