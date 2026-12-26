/**
 * `UiPanelAurora`: its texts, and the control that holds the light: when it is drawn, what it sends,
 * and that tick and model never differ. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; the light itself is `tests/browser/keyboard/panel-aurora.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, defineComponent, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiPanelAurora } from '@guebbit/vue-ui/panel-aurora';
import { hydrate } from '../../support/unit/hydrate';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { UiPanelAurora },
        setup: () => ({ s: state }),
        template
    });

let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** Mounts a page in the document. */
const show = (template: string, state?: object) => {
    const wrapper = mount(page(template, state), { attachTo: document.body });
    mounted.push(wrapper);
    return wrapper;
};

type Wrapper = ReturnType<typeof show>;

const controlOf = (wrapper: Wrapper): HTMLInputElement =>
    wrapper.get<HTMLInputElement>('input').element;

/** The state of the tick, and of the tick a reset would give. */
const ticksOf = (wrapper: Wrapper): [boolean, boolean] => {
    const { checked, defaultChecked } = controlOf(wrapper);
    return [checked, defaultChecked];
};

/** What the pocket holds, without Vue's comments. */
const insideOf = (props: string, slots = ''): string => {
    const html = show(`<UiPanelAurora ${props}>${slots}</UiPanelAurora>`)
        .get('.panel-content')
        .html({ raw: true });
    return html
        .replaceAll(/<!--.*?-->/g, '')
        .replace(/^<div class="panel-content">/, '')
        .replace(/<\/div>$/, '');
};

describe('UiPanelAurora: its texts', () => {
    it('is an empty pocket when nothing is set', () => {
        expect(
            show('<UiPanelAurora />')
                .html({ raw: true })
                .replaceAll(/<!--.*?-->/g, '')
        ).toBe('<section class="panel-aurora"><div class="panel-content"></div></section>');
    });

    it('writes no class for the clouds', () => {
        expect(show('<UiPanelAurora sky="clouds" />').classes()).toEqual(['panel-aurora']);
    });

    it('the slots win over the props, but not when they hold nothing', () => {
        expect(
            insideOf(
                'overline="prop" title="prop" :heading-level="1"',
                '<template #overline><i>O</i></template><template #title><b v-if="false" /></template>'
            )
        ).toBe('<p class="panel-label"><i>O</i></p><h1 class="panel-title">prop</h1>');
    });

    it('draws the text, then the slot, then the actions; a paragraph gets the class once', () => {
        expect(
            insideOf(
                'text="1"',
                '<p>2</p><p class="panel-text">3</p><ul /><template #actions><a href="#x">x</a></template>'
            )
        ).toBe(
            '<p class="panel-text">1</p><p class="panel-text">2</p><p class="panel-text">3</p><ul></ul>' +
                '<div class="panel-actions"><a href="#x">x</a></div>'
        );
    });

    it('draws nothing for empty texts and slots', () => {
        expect(
            insideOf('overline="" title="" text=""', '<template #actions><!-- none --></template>')
        ).toBe('');
    });

    it('keeps what the app put inside when a text comes later', async () => {
        const state = reactive({ title: '' });
        const wrapper = show(
            '<UiPanelAurora :overline="s.title" :title="s.title" :text="s.title"><input id="own" /></UiPanelAurora>',
            state
        );
        const own = wrapper.get('#own').element;

        state.title = 'T';
        await flushPromises();

        expect(wrapper.get('h3').text()).toBe('T');
        expect(wrapper.get('#own').element === own).toBe(true);
    });

    it('takes tag, attributes, listeners and variables on the root', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiPanelAurora
                as="header"
                id="p"
                aria-label="Hero"
                class="mine"
                color="primary"
                vars={{ duration: '9s' }}
                style="color: red"
                onClick={onClick}
            />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(wrapper.html()).toMatch(/^<header/);
        expect(wrapper.attributes()).toEqual({
            id: 'p',
            'aria-label': 'Hero',
            class: 'panel-aurora use-primary mine',
            style: '--panel-aurora-duration: 9s; color: red;'
        });
    });
});

describe('UiPanelAurora: the pause control', () => {
    it.each([
        ['', false],
        ['animate="once"', false],
        ['animate="hover"', true],
        ['animate="active"', true],
        ['animate="always"', true],
        ['animate="always" disabled', true]
    ])('with `%s`: drawn is %s', (props, isDrawn) => {
        expect(show(`<UiPanelAurora ${props} />`).find('input.panel-pause').exists()).toBe(isDrawn);
    });

    it('stands after the content, with no name and no value', () => {
        const wrapper = show('<UiPanelAurora animate="always" pause-label="Halt" />');

        expect(controlOf(wrapper).previousElementSibling?.className).toBe('panel-content');
        expect(wrapper.get('input').attributes()).toEqual({
            type: 'checkbox',
            class: 'panel-pause',
            'aria-label': 'Halt'
        });
    });

    it.each(['', 'pause-label=""', 'pause-label="  "', ':pause-label="null"'])(
        'with `%s` it has the English name',
        (props) => {
            const wrapper = show(`<UiPanelAurora animate="always" ${props} />`);

            expect(wrapper.get('input').attributes('aria-label')).toBe('Pause animation');
        }
    );

    it('holds and lets go without `v-model`, and says so', async () => {
        const sent: boolean[] = [];
        const wrapper = show(
            '<UiPanelAurora animate="always" @update:paused="s.push($event)" />',
            sent
        );

        controlOf(wrapper).click();
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([true, true]);

        controlOf(wrapper).click();
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([false, false]);
        expect(sent).toEqual([true, false]);
    });

    it('goes back when the app refuses', async () => {
        const wrapper = show(
            '<UiPanelAurora animate="always" :paused="false" @update:paused="() => {}" />'
        );

        controlOf(wrapper).click();
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([false, false]);
    });

    it('`paused` alone is a start value, on the server too', async () => {
        const template = '<UiPanelAurora animate="always" paused />';
        const wrapper = show(template);

        expect(ticksOf(wrapper)).toEqual([true, true]);

        controlOf(wrapper).click();
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([false, false]);
        expect(await renderToString(createSSRApp(page(template)))).toMatch(/<input[^>]* checked/);
    });

    it('comes and goes with the loop, and keeps the state', async () => {
        const state = reactive<{ animate?: string; sent: boolean[] }>({
            animate: 'always',
            sent: []
        });
        const wrapper = show(
            '<UiPanelAurora :animate="s.animate" @update:paused="s.sent.push($event)" />',
            state
        );
        controlOf(wrapper).click();
        await flushPromises();

        state.animate = undefined;
        await flushPromises();

        expect(wrapper.find('input').exists()).toBe(false);

        state.animate = 'hover';
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([true, true]);
        expect(state.sent).toEqual([true]);
    });

    it('shows what the app set while there was no control', async () => {
        const state = reactive<{ animate?: string; paused: boolean }>({ paused: false });
        const wrapper = show(
            '<UiPanelAurora :animate="s.animate" v-model:paused="s.paused" />',
            state
        );

        state.paused = true;
        await flushPromises();
        state.animate = 'always';
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([true, true]);
        expect(state.paused).toBe(true);
    });

    it('is no part of the form around it: not sent, not reset', async () => {
        const state = reactive({ paused: false });
        const wrapper = show(
            '<form><UiPanelAurora animate="always" v-model:paused="s.paused" /></form>',
            state
        );
        controlOf(wrapper).click();
        await flushPromises();
        const form = wrapper.get<HTMLFormElement>('form').element;

        expect([...new FormData(form).keys()]).toEqual([]);

        form.reset();
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([true, true]);
        expect(state.paused).toBe(true);
    });

    it('takes over a tick made before the page woke up, and sends it once', async () => {
        const sent: boolean[] = [];
        const template = '<UiPanelAurora animate="always" @update:paused="s.push($event)" />';
        const place = document.createElement('div');
        place.innerHTML = await renderToString(createSSRApp(page(template)));
        document.body.append(place);
        const input = place.querySelector('input');
        if (input) input.checked = true;

        const app = createSSRApp(page(template, sent));
        app.mount(place);
        await flushPromises();

        expect(sent).toEqual([true]);
        expect(input?.checked).toBe(true);

        app.unmount();
        place.remove();
    });

    it('takes over its own html from the server without a warning', async () => {
        const { html, place, unmount } = await hydrate(
            page(
                '<UiPanelAurora animate="hover" paused overline="O" title="T" text="X"><p>Y</p></UiPanelAurora>'
            )
        );

        expect(place.querySelectorAll('input:checked')).toHaveLength(1);
        expect(html).toContain('<p class="panel-text">Y</p>');

        unmount();
    });
});
