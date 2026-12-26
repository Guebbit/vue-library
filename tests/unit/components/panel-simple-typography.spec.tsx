/**
 * `UiPanelSimpleTypography`: its texts, its paragraphs and its root. That the markup equals css-ui's
 * is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';
import { UiPanelSimpleTypography } from '@guebbit/vue-ui/panel-simple-typography';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiPanelSimpleTypography, Own: { template: '<p>own</p>' } },
    template
});

/** What the panel holds, without Vue's comments. */
const insideOf = (props: string, slots = ''): string => {
    const html = mount(
        page(`<UiPanelSimpleTypography ${props}>${slots}</UiPanelSimpleTypography>`)
    ).html({ raw: true });
    return html
        .replaceAll(/<!--.*?-->/g, '')
        .replace(/^<\w+ class="panel-simple-typography">/, '')
        .replace(/<\/\w+>$/, '');
};

describe('UiPanelSimpleTypography', () => {
    it('writes one class and nothing else when nothing is set', () => {
        const wrapper = mount(() => <UiPanelSimpleTypography />);

        expect(wrapper.attributes()).toEqual({ class: 'panel-simple-typography' });
        expect(insideOf('')).toBe('');
    });

    it('draws overline, heading and paragraph', () => {
        expect(insideOf('overline="O" title="T" :heading-level="2" text="X"')).toBe(
            '<div class="panel-category">O</div><h2 class="panel-title">T</h2><p class="panel-text">X</p>'
        );
    });

    it('the slots win over the props, but not when they hold nothing', () => {
        expect(
            insideOf(
                'overline="prop" title="prop"',
                '<template #overline><i>O</i></template><template #title><b v-if="false" /></template>'
            )
        ).toBe('<div class="panel-category"><i>O</i></div><h3 class="panel-title">prop</h3>');
    });

    it('makes a paragraph of each text in a list, none of an empty one, before the slot', () => {
        expect(insideOf(`:text="['1', '', '2']"`, '<ul />')).toBe(
            '<p class="panel-text">1</p><p class="panel-text">2</p><ul></ul>'
        );
    });

    it('gives the class to the app’s paragraphs, once, and to nothing else', () => {
        expect(
            insideOf(
                '',
                '<p v-for="n in 2" :key="n" /><p v-if="true" class="panel-text" /><Own />text'
            )
        ).toBe(
            '<p class="panel-text"></p><p class="panel-text"></p><p class="panel-text"></p><p>own</p>text'
        );
    });

    it('is an article, or a link whatever `as` says', () => {
        expect(mount(() => <UiPanelSimpleTypography as="article" />).html()).toMatch(/^<article/);
        expect(mount(() => <UiPanelSimpleTypography as="article" href="/x" />).html()).toMatch(
            /^<a href="\/x"/
        );
    });

    it.each([
        ['active', true],
        ['hover', false]
    ] as const)('that is current, with animate="%s"', (animate, isActive) => {
        const wrapper = mount(() => (
            <UiPanelSimpleTypography href="/x" current animate={animate} />
        ));

        expect(wrapper.attributes('aria-current')).toBe('page');
        expect(wrapper.classes('active')).toBe(isActive);
    });

    it('takes attributes, listeners and variables on the root', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiPanelSimpleTypography
                id="p"
                class="mine"
                color="primary"
                vars={{ margin: '0 auto' }}
                style="color: red"
                onClick={onClick}
            />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(wrapper.attributes()).toEqual({
            id: 'p',
            class: 'panel-simple-typography use-primary mine',
            style: '--panel-simple-typography-margin: 0 auto; color: red;'
        });
    });

    it('a link inside it warns once when it is a link itself', () => {
        const warnings = collectWarnings();
        const inside = '<p><a href="/y">y</a></p>';

        mount(page(`<UiPanelSimpleTypography>${inside}</UiPanelSimpleTypography>`));

        expect(warnings).toEqual([]);

        mount(page(`<UiPanelSimpleTypography href="/x">${inside}</UiPanelSimpleTypography>`));

        expect(warnings).toEqual([expect.stringContaining('a link cannot hold another link')]);
    });

    it('takes over its own html from the server without a warning', async () => {
        const panel = page(
            `<UiPanelSimpleTypography href="/x" overline="O" title="T" :text="['1', '2']" />`
        );
        document.body.innerHTML = await renderToString(createSSRApp(panel));
        const drawn = document.body.outerHTML;

        createSSRApp(panel).mount(document.body);

        expect(document.body.outerHTML).toBe(drawn);
    });
});
