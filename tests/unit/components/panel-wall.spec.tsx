/**
 * `UiPanelWall` and `UiPanelWallQuote`: how the cards are shared out, the second set of them, what an
 * item without a drawing of its own becomes, and the control that holds the tracks. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`; Tab and Space are
 * `tests/browser/keyboard/panel-wall.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, defineComponent, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiPanelWall, UiPanelWallQuote } from '@guebbit/vue-ui/panel-wall';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A card that shows one more field after a press, by itself. */
const Growing = defineComponent({
    data: () => ({ isOpen: false }),
    template: '<p><button @click="isOpen = true">More</button><input v-if="isOpen"></p>'
});

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { UiPanelWall, UiPanelWallQuote, Growing },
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

/** Without Vue's comments. */
const plain = (html: string): string => html.replaceAll(/<!--.*?-->/g, '');

/** A wall whose cards tell what the slot was given. */
const TOLD = `<UiPanelWall label="W" :items="s.items" :animate="s.animate" :tracks="s.tracks">
    <template #item="{ item, index, copy }"><p>{{ item }}{{ index }}{{ copy ? 'copy' : '' }}</p></template>
</UiPanelWall>`;

/** A moving wall with something to press in every card. */
const LINKED = `<UiPanelWall label="W" :items="s.items" animate="always" :tracks="1">
    <template #item="{ item }"><Growing :key="item" /></template>
</UiPanelWall>`;

/** Whether it stands in the second set. */
const isCopy = (element: Element): boolean => element.closest('.panel-wall-copy') !== null;

/** The `tabIndex` of what can be pressed in the cards, and in the second set of them. */
const stopsOf = (wrapper: Wrapper): { own: number[]; copy: number[] } => {
    const stops = wrapper
        .findAll<HTMLElement>('.panel-wall-track :is(button, input)')
        .map(({ element }) => element);
    return {
        own: stops.filter((stop) => !isCopy(stop)).map(({ tabIndex }) => tabIndex),
        copy: stops.filter((stop) => isCopy(stop)).map(({ tabIndex }) => tabIndex)
    };
};

/** The cards of each track, and those of its copy. */
const tracksOf = (wrapper: Wrapper): { own: string[]; copy: string[] }[] =>
    wrapper.findAll('.panel-wall-track').map((track) => ({
        own: track.findAll(':scope > p').map((card) => card.text()),
        copy: track.findAll(':scope > .panel-wall-copy > p').map((card) => card.text())
    }));

const controlOf = (wrapper: Wrapper): HTMLInputElement =>
    wrapper.get<HTMLInputElement>('input').element;

/** The state of the tick, and of the tick a reset would give. */
const ticksOf = (wrapper: Wrapper): [boolean, boolean] => {
    const { checked, defaultChecked } = controlOf(wrapper);
    return [checked, defaultChecked];
};

describe('UiPanelWall: the tracks', () => {
    it('shares seven items out as 3, 2, 2, each track twice from the one list', () => {
        const wrapper = show(TOLD, {
            items: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
            animate: 'always'
        });

        expect(tracksOf(wrapper)).toEqual([
            { own: ['a0', 'b1', 'c2'], copy: ['a0copy', 'b1copy', 'c2copy'] },
            { own: ['d3', 'e4'], copy: ['d3copy', 'e4copy'] },
            { own: ['f5', 'g6'], copy: ['f5copy', 'g6copy'] }
        ]);
    });

    it('never draws an empty track', () => {
        expect(tracksOf(show(TOLD, { items: ['a', 'b'], tracks: 6 }))).toEqual([
            { own: ['a0'], copy: [] },
            { own: ['b1'], copy: [] }
        ]);
    });

    it('the second set is hidden from a screen reader, and the last in its track', async () => {
        const wrapper = show(TOLD, { items: ['a'], animate: 'active' });
        await flushPromises();
        const copy = wrapper.get('.panel-wall-copy');

        expect(copy.attributes('aria-hidden')).toBe('true');
        expect(copy.element.nextElementSibling).toBeNull();
    });

    it('from the server the second set is `inert`, until the page is awake', async () => {
        const wall = page(LINKED, reactive({ items: ['a'], more: false }));

        const { html, place, unmount } = await hydrate(wall);
        await flushPromises();

        expect(html).toMatch(/class="panel-wall-copy" aria-hidden="true" inert/);
        expect(place.querySelector('.panel-wall-copy')).not.toBeNull();
        expect(place.querySelector('[inert]')).toBeNull();

        unmount();
    });

    it('takes every link and control of the second set out of the Tab order, and no other', async () => {
        const state = reactive({ items: ['a', 'b'], more: false });
        const wrapper = show(LINKED, state);
        await flushPromises();

        expect(stopsOf(wrapper)).toEqual({ own: [0, 0], copy: [-1, -1] });

        // New cards.
        state.items = ['c', 'a', 'b'];
        await flushPromises();

        expect(stopsOf(wrapper)).toEqual({ own: [0, 0, 0], copy: [-1, -1, -1] });

        // A card that changes by itself: the wall is not drawn again.
        await wrapper.findAll('.panel-wall-copy button')[0].trigger('click');
        await flushPromises();

        expect(wrapper.findAll('.panel-wall-copy input')).toHaveLength(1);
        expect(new Set(stopsOf(wrapper).copy)).toEqual(new Set([-1]));
    });

    it('moves the same cards with `itemKey`, in both sets', async () => {
        const state = reactive({ items: ['a', 'b'] });
        const wrapper = show(
            `<UiPanelWall label="W" :items="s.items" animate="always" :tracks="1" :item-key="(item) => item">
                <template #item="{ item }"><p>{{ item }}</p></template>
            </UiPanelWall>`,
            state
        );
        const cardsOf = () => wrapper.findAll('p').map(({ element }) => element);
        const [a, b, copyOfA, copyOfB] = cardsOf();

        state.items = ['b', 'a'];
        await flushPromises();

        expect(cardsOf()).toEqual([b, a, copyOfB, copyOfA]);
        expect(a.textContent).toBe('a');
    });

    it('a still wall has no copy and no control', () => {
        const wrapper = show(TOLD, { items: ['a'] });

        expect(wrapper.find('.panel-wall-copy').exists()).toBe(false);
        expect(wrapper.find('input').exists()).toBe(false);
    });

    it('an empty wall is quiet, and gets cards and control when they come', async () => {
        const warnings = collectWarnings();
        const state = reactive<{ items: string[]; animate: string }>({
            items: [],
            animate: 'always'
        });
        const wrapper = show(TOLD, state);

        expect(plain(wrapper.html({ raw: true }))).toBe(
            '<section aria-label="W" class="panel-wall animate-active"><div class="panel-wall-view"><div class="panel-wall-plane"></div></div></section>'
        );

        state.items = ['a', 'b'];
        await flushPromises();

        expect(tracksOf(wrapper)).toHaveLength(2);
        expect(wrapper.find('input').exists()).toBe(true);
        expect(warnings).toEqual([]);
    });

    it('a change of the items changes both sets at once', async () => {
        const state = reactive({ items: ['a'], animate: 'always' });
        const wrapper = show(TOLD, state);

        state.items = ['z'];
        await flushPromises();

        expect(tracksOf(wrapper)).toEqual([{ own: ['z0'], copy: ['z0copy'] }]);
    });
});

describe('UiPanelWall: an item without a drawing', () => {
    it('is a quote card of its own fields alone', () => {
        const wrapper = show('<UiPanelWall label="W" :items="s.items" animate="always" />', {
            items: [{ id: 'q1', class: 'x', quote: 'Fast.', author: 'Noor', job: 'Courier' }]
        });

        expect(wrapper.html({ raw: true })).not.toContain('q1');
        expect(wrapper.findAll('figure').map((card) => plain(card.html({ raw: true })))).toEqual(
            Array.from(
                { length: 2 },
                () =>
                    '<figure><blockquote>Fast.</blockquote><figcaption><b>Noor</b> Courier</figcaption></figure>'
            )
        );
    });

    it('is left out before the cards are shared out when it has nothing to show', () => {
        const warnings = collectWarnings();
        const wrapper = show('<UiPanelWall label="W" :items="s.items" />', {
            items: [{ id: 1 }, null, { author: 'A' }, { author: 'B' }]
        });

        expect(wrapper.findAll('.panel-wall-track')).toHaveLength(2);
        expect(warnings).toEqual([
            'UiPanelWall: an item with nothing to show is left out: give it a `quote`, an `author` or an `image`, or draw it in the slot `item`.'
        ]);
    });

    it('stands in for a slot that draws nothing', () => {
        const wrapper = show(
            `<UiPanelWall label="W" :items="s.items">
                <template #item="{ item }"><p v-if="item.own">own</p></template>
            </UiPanelWall>`,
            { items: [{ own: true }, { quote: 'Fast.' }] }
        );

        expect(wrapper.findAll('.panel-wall-track > *').map((card) => card.text())).toEqual([
            'own',
            'Fast.'
        ]);
    });
});

describe('UiPanelWall: its name', () => {
    it.each([
        ['label="Reviews"', 'Reviews', 0],
        ['label=" "', undefined, 1],
        ['label=" " aria-label="Mine"', 'Mine', 0],
        ['label="" aria-labelledby="title"', undefined, 0]
    ])('with `%s` it is %s, with %i warnings', (props, name, count) => {
        const warnings = collectWarnings();
        const wrapper = show(`<UiPanelWall :items="[]" ${props} />`);

        expect(wrapper.attributes('aria-label')).toBe(name);
        expect(warnings).toEqual(
            Array.from(
                { length: count },
                () => 'UiPanelWall: needs a `label`: the name of the wall.'
            )
        );
    });
});

describe('UiPanelWall: the pause control', () => {
    const MOVING = '<UiPanelWall label="W" :items="[{ author: 1 + \'\' }]" animate="always"';

    it.each(['', 'pause-label=" "', ':pause-label="null"'])('with `%s` it is English', (props) => {
        expect(show(`${MOVING} ${props} />`).get('label').text()).toBe('Pause animation');
    });

    it('stands first, with its text', () => {
        const label = show(`${MOVING} pause-label="Halt" />`).get('section > :first-child');

        expect(plain(label.html({ raw: true }))).toBe(
            '<label class="panel-wall-pause"><input type="checkbox"> Halt</label>'
        );
    });

    it('holds without `v-model`, and says so once', async () => {
        const sent: boolean[] = [];
        const wrapper = show(`${MOVING} @update:paused="s.push($event)" />`, sent);

        controlOf(wrapper).click();
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([true, true]);
        expect(sent).toEqual([true]);
    });

    it('goes back when the app refuses', async () => {
        const wrapper = show(`${MOVING} :paused="false" @update:paused="() => {}" />`);

        controlOf(wrapper).click();
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([false, false]);
    });

    it('comes late with the held tick, and the reset of a form leaves it', async () => {
        const state = reactive<{ items: object[]; paused: boolean }>({ items: [], paused: true });
        const wrapper = show(
            '<form><UiPanelWall label="W" :items="s.items" animate="always" v-model:paused="s.paused" /></form>',
            state
        );
        state.items = [{ author: 'A' }];
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([true, true]);

        const form = wrapper.get<HTMLFormElement>('form').element;
        form.reset();
        await flushPromises();

        expect(ticksOf(wrapper)).toEqual([true, true]);
        expect(state.paused).toBe(true);
        expect([...new FormData(form).keys()]).toEqual([]);
    });

    it('takes over a tick made before the page woke up, and sends it once', async () => {
        const sent: boolean[] = [];
        const template = `${MOVING} @update:paused="s.push($event)" />`;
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

    it('is ticked on the server too, and wakes up without a warning', async () => {
        const { html, unmount } = await hydrate(page(`${MOVING} paused />`));

        expect(html).toMatch(/<input[^>]* checked/);

        unmount();
    });
});

/** What a quote card draws. */
const quoteOf = (props: string, slots = ''): string =>
    plain(show(`<UiPanelWallQuote ${props}>${slots}</UiPanelWallQuote>`).html({ raw: true }));

describe('UiPanelWallQuote', () => {
    it.each(['', ':class="false"', 'class=""', ':class="{ a: false }"'])(
        'with `%s` it has no class at all, on the server neither',
        async (props) => {
            const template = `<UiPanelWallQuote ${props} />`;

            expect(quoteOf(props)).toBe('<figure></figure>');
            expect(plain(await renderToString(createSSRApp(page(template))))).toBe(
                '<figure></figure>'
            );
        }
    );

    it('asks for its look by name beside a class of the app', () => {
        expect(quoteOf('class="mine"')).toBe('<figure class="panel-wall-quote mine"></figure>');
    });

    it('takes the other attributes and listeners on its root', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiPanelWallQuote id="q" style="color: red" onClick={onClick} />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(wrapper.attributes()).toEqual({ id: 'q', style: 'color: red;' });
    });

    it('draws a picture, the words, and who said them', () => {
        expect(
            quoteOf(
                'quote="Fast." author="Noor" job="Courier" initials="NO" :image="{ src: \'/a.svg\', alt: \'A\' }"'
            )
        ).toBe(
            '<figure><img src="/a.svg" alt="A"><blockquote>Fast.</blockquote>' +
                '<figcaption data-initials="NO"><b>Noor</b> Courier</figcaption></figure>'
        );
    });

    it('as a `blockquote` the words stand directly in it', () => {
        expect(quoteOf('as="blockquote" quote="Fast." author="The Byte" job="1 May"')).toBe(
            '<blockquote>Fast.<footer><cite>The Byte</cite> 1 May</footer></blockquote>'
        );
    });

    it('a picture wins over the initials', () => {
        expect(quoteOf('author="A" initials="A" :avatar="{ src: \'/a.svg\', alt: \'\' }"')).toBe(
            '<figure><figcaption><img src="/a.svg" alt=""><b>A</b></figcaption></figure>'
        );
    });

    it('a job alone has no space before it', () => {
        expect(quoteOf('job="Courier"')).toBe('<figure><figcaption>Courier</figcaption></figure>');
    });

    it('the slots win over the props, but not when they hold nothing', () => {
        expect(
            quoteOf(
                'quote="Fast." author="N" initials="N"',
                '<template #default><i v-if="false" /></template><template #caption><a href="#x">x</a></template>'
            )
        ).toBe(
            '<figure><blockquote>Fast.</blockquote><figcaption data-initials="N"><a href="#x">x</a></figcaption></figure>'
        );
    });
});
