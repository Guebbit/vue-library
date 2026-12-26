/**
 * `UiPanel`: the order of its layers, what is left out, and the box of the iframe. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { UiPanel } from '@guebbit/vue-ui/panel';

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({ components: { UiPanel }, template });

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

const IMAGE = `:image="{ src: '/a.svg', alt: '' }"`;

const IFRAME = `:iframe="{ src: '/p', title: 'P' }"`;

describe('UiPanel', () => {
    it('writes one class and nothing else when nothing is set', () => {
        expect(htmlOf('<UiPanel />')).toBe('<div class="panel"></div>');
    });

    it('draws scrim, picture, page, layers and content, in this order', () => {
        expect(
            htmlOf(
                `<UiPanel overlay ${IMAGE} ${IFRAME}><template #media><video /></template>Text</UiPanel>`
            )
        ).toBe(
            '<div class="panel"><div class="panel-overlay"></div>' +
                '<img src="/a.svg" alt="" class="panel-background">' +
                // jsdom's word for `none`.
                '<div class="panel-background"><iframe style="border: medium;" src="/p" title="P"></iframe></div>' +
                '<video class="panel-background"></video>' +
                '<div class="panel-content">Text</div></div>'
        );
    });

    it.each([
        ['overlay', 1, false],
        ['overlay="gradient"', 1, true],
        [':overlay="false"', 0, false],
        ['', 0, false]
    ])('the scrim of `%s`', (option, elements, hasClass) => {
        const wrapper = mount(page(`<UiPanel ${option}>Text</UiPanel>`));

        expect(wrapper.findAll('.panel-overlay')).toHaveLength(elements);
        expect(wrapper.classes('panel-overlay-gradient')).toBe(hasClass);
    });

    it('lets the app style and describe the iframe', () => {
        const wrapper = mount(() => (
            <UiPanel
                iframe={{ src: '/p', title: 'P', tabindex: -1, style: 'border: 1px solid red' }}
            />
        ));

        expect(wrapper.get('iframe').attributes()).toEqual({
            src: '/p',
            title: 'P',
            tabindex: '-1',
            style: 'border: 1px solid red;'
        });
    });

    it('makes every top element of `media` a layer, one class each', () => {
        expect(
            htmlOf(
                '<UiPanel><template #media><i v-for="n in 2" :key="n" /><b class="panel-background" /></template></UiPanel>'
            )
        ).toBe(
            '<div class="panel"><i class="panel-background"></i><i class="panel-background"></i><b class="panel-background"></b></div>'
        );
    });

    it('draws nothing for slots that hold nothing', () => {
        expect(
            htmlOf(
                '<UiPanel><template #media><i v-if="false" /></template><template #default><b v-if="false" /></template></UiPanel>'
            )
        ).toBe('<div class="panel"></div>');
    });

    it('takes its tag, attributes and variables on the root', () => {
        const wrapper = mount(() => (
            <UiPanel
                as="header"
                placement="top"
                id="p"
                aria-label="Hero"
                vars={{ padding: '24px' }}
                style="min-height: 240px"
            />
        ));

        expect(wrapper.element).toBeInstanceOf(HTMLElement);
        expect(wrapper.html()).toMatch(/^<header/);
        expect(wrapper.attributes()).toEqual({
            class: 'panel',
            id: 'p',
            'aria-label': 'Hero',
            style: '--panel-padding: 24px; min-height: 240px;'
        });
    });

    it('takes over its own html from the server without a warning', async () => {
        const panel = page(
            `<UiPanel overlay ${IMAGE} ${IFRAME}><template #media><video /></template>Text</UiPanel>`
        );
        document.body.innerHTML = await renderToString(createSSRApp(panel));
        const drawn = document.body.outerHTML;

        createSSRApp(panel).mount(document.body);

        expect(document.body.outerHTML).toBe(drawn);
    });
});
