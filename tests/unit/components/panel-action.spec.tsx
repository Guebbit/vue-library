/**
 * `UiPanelAction`: where title, text and actions stand, and what is left out. That the markup equals
 * css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { UiPanelAction } from '@guebbit/vue-ui/panel-action';

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({ components: { UiPanelAction }, template });

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

const ACTIONS = '<template #actions><button /></template>';

describe('UiPanelAction', () => {
    it('writes one class and nothing else when nothing is set', () => {
        expect(htmlOf('<UiPanelAction />')).toBe('<div class="panel-action"></div>');
    });

    it('puts title, text, the rest and the actions in one column', () => {
        expect(
            htmlOf(
                `<UiPanelAction title="T" text="X" :heading-level="2" actions-placement="below"><ul />${ACTIONS}</UiPanelAction>`
            )
        ).toBe(
            '<div class="panel-action"><div class="panel-content"><h2 class="panel-title">T</h2><p>X</p><ul></ul><div class="panel-actions"><button></button></div></div></div>'
        );
    });

    it.each(['left', 'right'])('puts the text in one box beside actions at the %s', (side) => {
        expect(
            htmlOf(
                `<UiPanelAction title="T" text="X" actions-placement="${side}"><ul />${ACTIONS}</UiPanelAction>`
            )
        ).toBe(
            `<div class="panel-action panel-${side}-actions"><div class="panel-content"><div><h3 class="panel-title">T</h3><p>X</p><ul></ul></div><div class="panel-actions"><button></button></div></div></div>`
        );
    });

    it('draws no box without a text, and no row without actions', () => {
        expect(
            htmlOf(`<UiPanelAction actions-placement="left">${ACTIONS}</UiPanelAction>`)
        ).toContain('<div class="panel-content"><div class="panel-actions">');
        expect(
            htmlOf(
                '<UiPanelAction title="T" actions-placement="left"><template #actions><b v-if="false" /></template></UiPanelAction>'
            )
        ).toBe(
            '<div class="panel-action panel-left-actions"><div class="panel-content"><div><h3 class="panel-title">T</h3></div></div></div>'
        );
    });

    it('the slot `title` wins, but not when it holds nothing', () => {
        expect(
            htmlOf('<UiPanelAction title="T"><template #title><b>S</b></template></UiPanelAction>')
        ).toContain('<h3 class="panel-title"><b>S</b></h3>');
        expect(
            htmlOf(
                '<UiPanelAction title="T"><template #title><!-- later --></template></UiPanelAction>'
            )
        ).toContain('<h3 class="panel-title">T</h3>');
    });

    it('draws nothing for empty texts', () => {
        expect(htmlOf('<UiPanelAction title="" text="" />')).toBe(
            '<div class="panel-action"></div>'
        );
    });

    it.each([
        ['overlay', 1, false],
        ['overlay="gradient"', 1, true],
        ['', 0, false]
    ])('the scrim of `%s`', (option, elements, hasClass) => {
        const wrapper = mount(page(`<UiPanelAction ${option} title="T" />`));

        expect(wrapper.findAll('.panel-overlay')).toHaveLength(elements);
        expect(wrapper.classes('panel-overlay-gradient')).toBe(hasClass);
    });

    it('draws the picture before the app’s own layers', () => {
        expect(
            htmlOf(
                `<UiPanelAction :image="{ src: '/a.svg', alt: '' }"><template #media><video /><i class="panel-background" /></template></UiPanelAction>`
            )
        ).toBe(
            '<div class="panel-action"><img src="/a.svg" alt="" class="panel-background"><video class="panel-background"></video><i class="panel-background"></i></div>'
        );
    });

    it('takes its tag, role, attributes and variables on the root', () => {
        const wrapper = mount(() => (
            <UiPanelAction
                as="header"
                color="primary"
                aria-label="Hero"
                vars={{ 'text-width': '30ch' }}
                style="min-height: 240px"
            />
        ));

        expect(wrapper.html()).toMatch(/^<header/);
        expect(wrapper.attributes()).toEqual({
            class: 'panel-action use-primary',
            'aria-label': 'Hero',
            style: '--panel-action-text-width: 30ch; min-height: 240px;'
        });
    });

    it('takes over its own html from the server without a warning', async () => {
        const panel = page(
            `<UiPanelAction overlay title="T" text="X" actions-placement="left" :image="{ src: '/a.svg', alt: '' }">${ACTIONS}</UiPanelAction>`
        );
        document.body.innerHTML = await renderToString(createSSRApp(panel));
        const drawn = document.body.outerHTML;

        createSSRApp(panel).mount(document.body);

        expect(document.body.outerHTML).toBe(drawn);
    });
});
