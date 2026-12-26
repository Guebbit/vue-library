/**
 * `UiPanelStrips` in its three modes: what each draws, what a choice holds and sends, what a Field
 * and a form do to it, which strips are a Tab stop, and each warning. That the markup equals css-ui's
 * is `tests/contract/markup.spec.ts`; keys and focus are `tests/browser/keyboard/panel-strips.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type App, type Component, createSSRApp, defineComponent, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { createMemoryHistory, createRouter } from 'vue-router';
import { afterEach, describe, expect, it } from 'vitest';
import { UiField } from '@guebbit/vue-ui/field';
import { UiPanelStrips } from '@guebbit/vue-ui/panel-strips';
import { expectWarning } from '../../support/unit/expect-warning';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { UiPanelStrips, UiField },
        setup: () => ({ s: state }),
        template
    });

/** A router with a page for every address. */
const makeRouter = () =>
    createRouter({
        history: createMemoryHistory(),
        routes: [{ path: '/:rest(.*)*', component: { template: '<i />' } }]
    });

/** Taken away after each test: a radio of another test would share a name. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** Mounts a page in the document. */
const show = (template: string, state?: object) => {
    const wrapper = mount(page(template, state), {
        attachTo: document.body,
        global: { plugins: [makeRouter()] }
    });
    mounted.push(wrapper);
    return wrapper;
};

type Wrapper = ReturnType<typeof show>;

/** Without Vue's comments. */
const htmlOf = (wrapper: Wrapper): string =>
    wrapper.html({ raw: true }).replaceAll(/<!--.*?-->/g, '');

const inputsOf = (wrapper: Wrapper): HTMLInputElement[] =>
    wrapper.findAll<HTMLInputElement>('input').map(({ element }) => element);

/** The ticks, as `010`. */
const ticksOf = (wrapper: Wrapper, key: 'checked' | 'defaultChecked' = 'checked'): string =>
    inputsOf(wrapper)
        .map((input) => (input[key] ? '1' : '0'))
        .join('');

/** Which radios are off. */
const offOf = (wrapper: Wrapper): boolean[] => inputsOf(wrapper).map(({ disabled }) => disabled);

/** Whether an answer is needed. */
const isAsked = (wrapper: Wrapper): boolean => inputsOf(wrapper).some(({ required }) => required);

/** Presses one radio, as a click does. */
const choose = async (wrapper: Wrapper, index: number): Promise<void> => {
    inputsOf(wrapper)[index]?.click();
    await flushPromises();
};

/** Two or three choices with numbers. */
const numbers = (count = 3) =>
    Array.from({ length: count }, (_, index) => ({ value: index + 1, title: `T${index + 1}` }));

const CHOICE = '<UiPanelStrips mode="choice" label="Rooms" name="room" :items="s.items"';

describe('UiPanelStrips: what each mode draws', () => {
    const inside = '<span class="strips-content"><span class="strips-title">A</span></span>';

    it('plain: blocks without a role', () => {
        expect(htmlOf(show(`<UiPanelStrips :items="[{ title: 'A' }, { title: 'A' }]" />`))).toBe(
            `<div class="panel-strips">${`<div class="strips-item">${inside}</div>`.repeat(2)}</div>`
        );
    });

    it('plain with a name: a group', () => {
        const wrapper = show(`<UiPanelStrips label="Rooms" :items="[]" />`);

        expect(wrapper.attributes()).toEqual({
            class: 'panel-strips',
            role: 'group',
            'aria-label': 'Rooms'
        });
    });

    it('links: a navigation of links', () => {
        const item = `{ href: '#a', title: 'A' }`;

        expect(
            htmlOf(show(`<UiPanelStrips mode="links" label="Day" :items="[${item}, ${item}]" />`))
        ).toBe(
            `<nav aria-label="Day" class="panel-strips">${`<a href="#a" class="strips-item">${inside}</a>`.repeat(2)}</nav>`
        );
    });

    it.each([
        ['an empty title', `{ href: '#a', title: '' }`, true],
        [
            'a picture without words',
            `{ href: '#a', title: '', image: { src: '/a', alt: '' } }`,
            true
        ],
        [
            'a picture with words',
            `{ href: '#a', title: '', image: { src: '/a', alt: 'x' } }`,
            false
        ],
        ['a title', `{ href: '#a', title: 'A' }`, false]
    ])('links: with %s the missing name is told once', (_, item, isTold) => {
        const warnings = collectWarnings();
        show(`<UiPanelStrips mode="links" label="Day" :items="[${item}, ${item}]" />`);

        expect(warnings).toEqual(
            isTold
                ? [
                      'UiPanelStrips: a link without words has no name for a screen reader: give the item a `title`.'
                  ]
                : []
        );
    });

    it('choice: a radio group, each radio first in its label and with its value', () => {
        const wrapper = show(`${CHOICE} />`, { items: numbers() });

        expect(wrapper.attributes()).toEqual({
            role: 'radiogroup',
            'aria-label': 'Rooms',
            class: 'panel-strips'
        });
        expect(wrapper.findAll('label.strips-item > input:first-child')).toHaveLength(3);
        expect(inputsOf(wrapper).map(({ value, name }) => `${name}=${value}`)).toEqual([
            'room=1',
            'room=2',
            'room=3'
        ]);
    });

    it('without a `name` all radios share a made one', () => {
        const wrapper = show('<UiPanelStrips mode="choice" label="R" :items="s" />', numbers());
        const names = new Set(inputsOf(wrapper).map(({ name }) => name));

        expect(names.size).toBe(1);
        expect([...names][0]).not.toBe('');
    });

    it('draws nothing for data that is not there yet', () => {
        expectWarning('type check failed for prop "items"');

        expect(htmlOf(show('<UiPanelStrips :items="null" />'))).toBe(
            '<div class="panel-strips"></div>'
        );
        expect(
            show(`<UiPanelStrips :items="[null, { title: 'A' }, { title: 'B' }]" />`).findAll(
                '.strips-item'
            )
        ).toHaveLength(2);
    });

    it('writes `active` for the item’s own state only', () => {
        const wrapper = show(
            `<UiPanelStrips mode="links" label="Day" :items="[
                { href: '#a', title: 'A', active: true }, { href: '#b', title: 'B', current: true }
            ]" />`
        );

        expect(wrapper.findAll('a').map((link) => link.attributes())).toEqual([
            { href: '#a', class: 'strips-item active' },
            { href: '#b', class: 'strips-item', 'aria-current': 'page' }
        ]);
    });
});

describe('UiPanelStrips: slots', () => {
    it('a slot wins, and gives way for the item it draws nothing for', () => {
        const wrapper = show(
            `<UiPanelStrips :items="s">
                <template #media="{ index }"><video v-if="index === 0" class="strips-media" /></template>
                <template #mark="{ item, index }"><b v-if="index === 0">{{ item.title }}</b></template>
                <template #text="{ index }"><i v-if="index === 0">own</i></template>
            </UiPanelStrips>`,
            ['A', 'B'].map((title) => ({
                title,
                mark: `m${title}`,
                text: `t${title}`,
                image: { src: `/${title}.svg`, alt: '' }
            }))
        );
        const drawn = wrapper.findAll('.strips-item').map((strip) => ({
            media: strip.get('.strips-media').element.outerHTML,
            mark: strip.get('.strips-mark').element.textContent,
            text: strip.get('.strips-caption').element.textContent
        }));

        expect(drawn).toEqual([
            { media: '<video class="strips-media"></video>', mark: 'A', text: 'own' },
            { media: '<img src="/B.svg" alt="" class="strips-media">', mark: 'mB', text: 'tB' }
        ]);
    });

    it.each([
        ['', { value: undefined, active: true }],
        ['mode="links" label="L"', { href: '#', current: true }],
        ['mode="choice" label="L" :model-value="1"', { value: 1 }]
    ])('with `%s` the slot hears which strip is open', (props, first) => {
        const wrapper = show(
            `<UiPanelStrips ${props} :items="s"><template #text="{ active }">{{ active }}</template></UiPanelStrips>`,
            [
                { title: 'A', ...first },
                { title: 'B', href: '#b', value: 2 }
            ]
        );

        expect(wrapper.findAll('.strips-caption').map((caption) => caption.text())).toEqual([
            'true',
            'false'
        ]);
    });
});

describe('UiPanelStrips: a plain strip is a Tab stop where only the focus can open it', () => {
    it.each([
        // animate, gallery, item, slot → a stop
        ['animate="hover"', { text: 'x' }, '', true],
        ['animate="hover"', {}, '<template #text>own</template>', true],
        ['', { text: 'x' }, '', false],
        ['animate="hover"', {}, '', false],
        ['animate="hover"', {}, '<template #text><i v-if="false" /></template>', false],
        ['animate="hover"', { text: 'x', active: true }, '', false],
        ['animate="hover" disabled', { text: 'x' }, '', false]
    ])('%s %o %s: %s', (props, item, slot, isStop) => {
        const wrapper = show(`<UiPanelStrips ${props} :items="s">${slot}</UiPanelStrips>`, [
            { title: 'A', ...item },
            { title: 'B' }
        ]);

        expect(wrapper.get('.strips-item').attributes('tabindex')).toBe(isStop ? '0' : undefined);
    });
});

describe('UiPanelStrips: links', () => {
    it.each([
        ['the gallery', 'disabled', {}],
        ['an item', '', { disabled: true }]
    ])('%s is off: the link has no address', (_, props, item) => {
        const wrapper = show(`<UiPanelStrips mode="links" label="Day" ${props} :items="s" />`, [
            { href: '#a', title: 'A', ...item },
            { href: '#b', title: 'B' }
        ]);

        expect(wrapper.get('a').attributes()).toEqual({
            role: 'link',
            'aria-disabled': 'true',
            class: 'strips-item'
        });
        expect(wrapper.classes('disabled')).toBe(props === 'disabled');
    });

    it('the open page is open in the html of the server, and moves with the route', async () => {
        const router = makeRouter();
        await router.push('/b');
        const prepare = (app: App) => app.use(router);
        const { html, place, unmount } = await hydrate(
            page(
                `<UiPanelStrips mode="links" label="Pages" :items="[
                    { to: '/a', title: 'A' }, { to: '/b', title: 'B' }, { to: '/b', title: 'C', current: false }
                ]"><template #text="{ active }">{{ active }}</template></UiPanelStrips>`
            ),
            prepare
        );
        const marks = () =>
            [...place.querySelectorAll('a')].map(
                (link) =>
                    `${link.getAttribute('aria-current')} ${link.querySelector('.strips-caption')?.textContent}`
            );

        expect(html).toMatch(/<a [^>]*href="\/b"[^>]*aria-current="page"/);
        expect(marks()).toEqual(['null false', 'page true', 'null false']);

        await router.push('/a');
        await flushPromises();

        expect(marks()).toEqual(['page true', 'null false', 'null false']);

        unmount();
    });
});

describe('UiPanelStrips: a choice', () => {
    it('sends the value with its own type, once', async () => {
        const state = reactive({ items: numbers(), held: 1, sent: [] as unknown[] });
        const wrapper = show(
            `${CHOICE} v-model="s.held" @update:model-value="s.sent.push($event)" />`,
            state
        );

        expect(ticksOf(wrapper)).toBe('100');

        await choose(wrapper, 1);

        expect(state.held).toBe(2);
        expect(state.sent).toEqual([2]);
        expect(ticksOf(wrapper)).toBe('010');
    });

    it('goes back when the app refuses', async () => {
        const wrapper = show(`${CHOICE} :model-value="1" @update:model-value="() => {}" />`, {
            items: numbers()
        });

        await choose(wrapper, 2);

        expect(ticksOf(wrapper)).toBe('100');
    });

    it.each([
        ['', '000'],
        [':model-value="null"', '000'],
        [':model-value="9"', '000'],
        [':model-value="2"', '010']
    ])('with `%s` it starts at %s and keeps the choice itself', async (props, start) => {
        const wrapper = show(`${CHOICE} ${props} />`, { items: numbers() });

        expect(ticksOf(wrapper)).toBe(start);

        await choose(wrapper, 2);

        expect(ticksOf(wrapper)).toBe('001');
    });

    it('gives a strip that comes later its tick', async () => {
        const state = reactive({ items: [] as object[], held: 2 });
        const wrapper = show(`${CHOICE} v-model="s.held" />`, state);

        state.items.push(...numbers());
        await flushPromises();

        expect(ticksOf(wrapper)).toBe('010');
        expect(ticksOf(wrapper, 'defaultChecked')).toBe('010');
    });

    it('a chosen strip that is disabled stays chosen; a disabled gallery turns all radios off', () => {
        const items = numbers().map((item) => ({ ...item, disabled: item.value === 1 }));
        const one = show(`${CHOICE} :model-value="1" />`, { items });

        expect(ticksOf(one)).toBe('100');
        expect(offOf(one)).toEqual([true, false, false]);
        expect(offOf(show(`${CHOICE} disabled />`, { items }))).toEqual([true, true, true]);
    });

    it('takes over a tick made before the page woke up, and sends it', async () => {
        const sent: unknown[] = [];
        const template = `<UiPanelStrips mode="choice" label="R" name="early" :items="s.items" :model-value="1" @update:model-value="s.sent.push($event)" />`;
        const root = page(template, { items: numbers(), sent });
        const place = document.createElement('div');
        place.innerHTML = await renderToString(createSSRApp(root));
        document.body.append(place);
        const second = place.querySelectorAll('input')[1];
        if (second) second.checked = true;

        const app = createSSRApp(root);
        app.mount(place);
        await flushPromises();

        expect(sent).toEqual([2]);

        app.unmount();
        place.remove();
    });

    it('keeps the value when `mode` changes and comes back', async () => {
        const state = reactive({ mode: 'choice', items: numbers() });
        const wrapper = show(
            '<UiPanelStrips :mode="s.mode" label="R" name="turn" :items="s.items" />',
            state
        );
        await choose(wrapper, 1);
        const before = wrapper.get('.panel-strips').element;

        state.mode = 'plain';
        await flushPromises();

        expect(wrapper.get('.panel-strips').element === before).toBe(false);
        expect(wrapper.find('input').exists()).toBe(false);

        state.mode = 'choice';
        await flushPromises();

        expect(ticksOf(wrapper)).toBe('010');
    });
});

describe('UiPanelStrips: in a form', () => {
    it.each([
        ['after a change', 1],
        ['without one', undefined]
    ])('a reset goes back to the first value, %s', async (_, chosen) => {
        const state = reactive({ items: numbers(), held: 1 });
        const wrapper = show(`<form>${CHOICE} v-model="s.held" /></form>`, state);
        if (chosen !== undefined) await choose(wrapper, chosen);
        const form = wrapper.get<HTMLFormElement>('form').element;

        form.reset();
        await new Promise((resolve) => {
            setTimeout(resolve, 5);
        });

        expect(state.held).toBe(1);
        expect(ticksOf(wrapper)).toBe('100');
        expect([...new FormData(form)]).toEqual([['room', '1']]);
    });

    it('a reset works for strips that came later', async () => {
        const state = reactive({ items: [] as object[], held: null as number | null });
        const wrapper = show(`<form>${CHOICE} v-model="s.held" /></form>`, state);
        state.items = numbers();
        await flushPromises();
        await choose(wrapper, 2);

        expect(state.held).toBe(3);

        wrapper.get<HTMLFormElement>('form').element.reset();
        await new Promise((resolve) => {
            setTimeout(resolve, 5);
        });

        expect(state.held).toBeNull();
        expect(ticksOf(wrapper)).toBe('000');
    });

    it('belongs to the form it names', () => {
        const wrapper = show(
            `<div><form id="far" />${CHOICE} form="far" :model-value="2" /></div>`,
            {
                items: numbers()
            }
        );

        expect([...new FormData(wrapper.get<HTMLFormElement>('form').element)]).toEqual([
            ['room', '2']
        ]);
    });

    it('takes hint, error and the need for an answer from its Field', () => {
        const wrapper = show(
            `<UiField id="f" label="When?" hint="H" error="E" required>${CHOICE} /></UiField>`,
            { items: numbers() }
        );
        const group = wrapper.get('[role="radiogroup"]').attributes();

        expect(group).toMatchObject({
            id: 'f',
            'aria-label': 'Rooms',
            'aria-invalid': 'true',
            'aria-errormessage': 'f-error'
        });
        expect(group['aria-describedby']).toContain('f-hint');
        expect(inputsOf(wrapper).every(({ required }) => required)).toBe(true);
        expect(wrapper.findAll('input[aria-invalid], input[aria-describedby]')).toHaveLength(0);
    });

    it('its own `required` wins over the Field’s', () => {
        expect(isAsked(show(`${CHOICE} required />`, { items: numbers() }))).toBe(true);
        expect(
            isAsked(
                show(`<UiField label="W" required>${CHOICE} :required="false" /></UiField>`, {
                    items: numbers()
                })
            )
        ).toBe(false);
    });
});

describe('UiPanelStrips: warnings', () => {
    it.each([
        ['no name', `mode="choice" label=" " :items="s"`, numbers(), 'needs a `label`'],
        ['one strip', ':items="s"', numbers(1), 'two to eight'],
        ['nine strips', ':items="s"', numbers(9), 'two to eight'],
        ['no address', 'mode="links" label="L" :items="s"', numbers(2), 'without `href` or `to`']
    ])('%s', (_, props, items, text) => {
        const warnings = collectWarnings();

        show(`<UiPanelStrips ${props} />`, items);

        expect(warnings).toEqual([expect.stringContaining(text)]);
    });

    it('a link inside a strip that is a link', () => {
        const warnings = collectWarnings();

        show(
            `<UiPanelStrips mode="links" label="L" :items="s"><template #text><a href="#x">x</a></template></UiPanelStrips>`,
            [
                { href: '#a', title: 'A' },
                { href: '#b', title: 'B' }
            ]
        );

        expect(warnings).toEqual([expect.stringContaining('a link cannot hold another link')]);
    });

    it('none for an empty list, nor for a name from the Field', () => {
        const warnings = collectWarnings();

        show('<UiPanelStrips mode="links" label="L" :items="[]" />');
        show(
            '<UiField label="W"><UiPanelStrips mode="choice" label="" :items="s" /></UiField>',
            numbers()
        );

        expect(warnings).toEqual([]);
    });
});

describe('UiPanelStrips: on the server', () => {
    it.each([
        ['', { title: 'A', text: 'x' }],
        ['mode="links" label="L"', { title: 'A', href: '#a' }],
        ['mode="choice" label="L" :model-value="1"', { title: 'A', value: 1 }]
    ])('`%s` is taken over without a warning', async (props, first) => {
        const { html, place, unmount } = await hydrate(
            page(`<UiPanelStrips ${props} animate="hover" :items="s" />`, [
                first,
                { title: 'B', href: '#b', value: 2 }
            ])
        );

        expect(place.querySelectorAll('.strips-item')).toHaveLength(2);
        expect(html).toContain('strips-title">A<');

        unmount();
    });
});

describe('`itemKey`', () => {
    it.each(['plain', 'links'])('moves the same strips with mode %s', async (mode) => {
        const state = reactive({
            mode,
            items: [
                { title: 'A', href: '/a' },
                { title: 'B', href: '/b' }
            ]
        });
        const wrapper = show(
            '<UiPanelStrips :mode="s.mode" label="L" :items="s.items" :item-key="(item) => item.title" />',
            state
        );
        const stripsOf = () => [...wrapper.get('.panel-strips').element.children];
        const [a, b] = stripsOf();

        state.items = [state.items[1], state.items[0]];
        await flushPromises();

        expect(stripsOf()).toEqual([b, a]);
        expect(a.textContent).toContain('A');
    });
});
