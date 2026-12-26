/** The library's one voice. What a production build keeps of it is checked on a real build. */
import { describe, expect, it, vi } from 'vitest';
import { warn } from '../../../src/internal/index';
import { collectWarnings, forgetWarnings } from '../../support/unit/warnings';

describe('warn', () => {
    it('says each message once per component', () => {
        const warnings = collectWarnings();

        for (const component of ['UiCard', 'UiCard', 'UiPanel']) warn(component, 'no name');
        warn('UiCard', 'no title');

        expect(warnings).toEqual(['UiCard: no name', 'UiPanel: no name', 'UiCard: no title']);
    });

    it('starts with the name of the library', () => {
        forgetWarnings();
        const print = vi.spyOn(console, 'warn').mockReturnValue();

        warn('UiCard', 'no name');

        expect(print).toHaveBeenCalledExactlyOnceWith('[vue-ui] UiCard: no name');
    });

    it('is silent in production', () => {
        const warnings = collectWarnings();
        vi.stubEnv('NODE_ENV', 'production');

        warn('UiCard', 'no name');

        expect(warnings).toEqual([]);
    });
});
