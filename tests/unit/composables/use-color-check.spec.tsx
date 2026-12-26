/**
 * The check for a colour role the theme forgot. jsdom computes variables, so a style element
 * stands in for a theme; the real one is tried in the browsers.
 */
import { mount } from '@vue/test-utils';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';
import { UiFixture } from '../../../src/internal/fixture/UiFixture';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

/** css-ui's class of a role, as its `roles` file writes it. */
const roleRule = (role: string): string => `.use-${role} { --main-color: var(--${role}); }`;

/** Mounts what `render` draws in a page with this css. The page is clean again after the test. */
const mountWith = (css: string, render: () => unknown) => {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.replaceChildren(style);
    return mount(render, { attachTo: document.body });
};

/** A theme that gives `primary` a value and forgets `success`. */
const THEME = `:root { --primary: 1 2 3; } ${roleRule('primary')} ${roleRule('success')}`;

describe('useColorCheck', () => {
    it('names the component and the role without a value, once', () => {
        const warnings = collectWarnings();

        mountWith(THEME, () => [<UiFixture color="success" />, <UiFixture color="success" />]);

        expect(warnings).toEqual([
            expect.stringContaining('UiFixture: the colour "success" has no value')
        ]);
    });

    it('says the same when the role has no class', () => {
        const warnings = collectWarnings();

        mountWith(':root { --primary: 1 2 3; --brand: 4 5 6; }', () => (
            <UiFixture color={asStub<{ color: 'primary' }>({ color: 'brand' }).color} />
        ));

        expect(warnings).toEqual([expect.stringContaining('or a class `use-brand` of your own')]);
    });

    it('follows a changed colour', async () => {
        const warnings = collectWarnings();
        document.head.innerHTML = `<style>${THEME}</style>`;
        const wrapper = mount(UiFixture, { props: { color: 'primary' }, attachTo: document.body });

        expect(warnings).toEqual([]);

        await wrapper.setProps({ color: 'success' });

        expect(warnings).toHaveLength(1);
    });

    it.each([
        ['the role has a value', THEME, () => <UiFixture color="primary" />],
        ['no colour is asked for', THEME, () => <UiFixture />],
        ['no theme is loaded', roleRule('success'), () => <UiFixture color="success" />],
        [
            'a parent has a role, which is inherited',
            // This role has no class of its own, which would empty the parent's colour.
            `:root { --primary: 1 2 3; } ${roleRule('primary')}`,
            () => (
                <div class="use-primary">
                    <UiFixture color="success" />
                </div>
            )
        ]
    ])('is silent when %s', (_, css, render) => {
        const warnings = collectWarnings();

        mountWith(css, render);

        expect(warnings).toEqual([]);
    });

    it('is silent in production', () => {
        const warnings = collectWarnings();
        vi.stubEnv('NODE_ENV', 'production');

        mountWith(THEME, () => <UiFixture color="success" />);

        expect(warnings).toEqual([]);
    });

    it('is silent on the server', async () => {
        const warnings = collectWarnings();

        await renderToString(
            createSSRApp({ render: () => <UiFixture color="success">Go</UiFixture> })
        );

        expect(warnings).toEqual([]);
    });
});
