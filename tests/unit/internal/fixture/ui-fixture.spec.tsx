/** The private fixture: from its option table to the page. */
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { UiFixture } from '../../../../src/internal/fixture/UiFixture';
import { asStub } from '../../../support/stub';

describe('UiFixture', () => {
    it("draws css-ui's button and nothing else", () => {
        const element = mount(() => <UiFixture>Save</UiFixture>).element as Element;

        expect(element.getAttributeNames()).toEqual(['type', 'class']);
        expect(element.outerHTML.replaceAll(/<!--.*?-->/g, '')).toBe(
            '<button type="button" class="button">Save</button>'
        );
    });

    it("writes css-ui's classes in the order of its table", () => {
        const wrapper = mount(() => (
            <UiFixture
                color="primary"
                iconOnly
                block
                active
                animate="hover"
                elevation="flat"
                shape="pill"
                size="lg"
                variant="tonal"
            />
        ));

        expect(wrapper.classes()).toEqual([
            'button',
            'button-tonal',
            'button-lg',
            'button-pill',
            'button-flat',
            'animate-on-hover',
            'active',
            'button-block',
            'button-icon-only',
            'use-primary'
        ]);
    });

    it('is active while it is current and `animate` answers to that', async () => {
        const wrapper = mount(UiFixture, { props: { current: true } });

        expect(wrapper.classes()).toEqual(['button']);

        await wrapper.setProps({ animate: 'active' });

        expect(wrapper.classes()).toEqual(['button', 'animate-on-active', 'active']);
        expect(wrapper.attributes('aria-current')).toBe('page');
    });

    it('has its label as a name only', () => {
        const wrapper = mount(UiFixture, { props: { label: 'Save', iconOnly: true } });

        expect(wrapper.attributes('aria-label')).toBe('Save');
        expect(wrapper.text()).toBe('');
    });

    it('puts the icon first, with its class', () => {
        const wrapper = mount(() => (
            <UiFixture v-slots={{ icon: () => <svg />, default: () => 'Save' }} />
        ));
        const element = wrapper.element as Element;

        expect(element.firstElementChild?.outerHTML).toBe('<svg class="button-icon"></svg>');
        expect(element.lastChild?.previousSibling?.textContent).toBe('Save');
    });

    it("sends `press` beside the app's own click", async () => {
        const onClick = vi.fn();
        const wrapper = mount(UiFixture, { attrs: { onClick } });

        await wrapper.trigger('click');

        expect(wrapper.emitted('press')).toEqual([[expect.any(MouseEvent)]]);
        expect(onClick).toHaveBeenCalledOnce();
    });

    it.each([
        ['a disabled button', { disabled: true }],
        ['a loading button', { loading: true }],
        ['a disabled link', { disabled: true, href: '#x' }],
        ['a loading link', { loading: true, href: '#x' }]
    ])('sends nothing from %s', (_, props) => {
        const wrapper = mount(UiFixture, { props, attachTo: document.body });

        // The page's own click: test-utils' `trigger` leaves out disabled buttons by itself.
        (wrapper.element as HTMLElement).click();

        expect(wrapper.emitted('press')).toBeUndefined();
    });

    it.each(['tonl', 'constructor'])('draws no class for %s, and does not break', (variant) => {
        const wrapper = mount(() => (
            <UiFixture {...asStub<{ variant?: 'tonal' }>({ variant })}>Save</UiFixture>
        ));

        expect(wrapper.classes()).toEqual(['button']);
    });
});
