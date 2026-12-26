/**
 * `UiCardEventLong`: the four pieces of the date in css-ui's order, its boxes and what leaves them out.
 * That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import type { DateParts } from '@guebbit/vue-ui';
import { UiCardEventLong, type UiCardEventLongProps } from '@guebbit/vue-ui/card-event-long';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A card with a date and a title. */
const card = (
    props: Partial<UiCardEventLongProps> = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) =>
    mount(UiCardEventLong, {
        props: { date: '2030-08-14', title: 'Sail', ...props },
        attrs,
        slots
    });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({ components: { UiCardEventLong }, template });

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** The drawn pieces of the date, in order. */
const piecesOf = (wrapper: VueWrapper): string[] =>
    wrapper.findAll('time > *').map((piece) => piece.text());

/** A card with a picture, and a slot `media` that draws one or nothing. */
const media = (isOn: boolean) =>
    htmlOf(
        `<UiCardEventLong date="2030-08-14" title="Sail" :image="{ src: '/a.svg', alt: 'A' }"><template #media><img v-if="${isOn}" src="/b.svg" alt="B"></template></UiCardEventLong>`
    );

describe('the date', () => {
    it('is drawn in pieces and named whole', () => {
        const wrapper = card();

        expect(piecesOf(wrapper)).toEqual(['14', 'Aug', '2030', 'Wed']);
        expect(wrapper.get('time').attributes()).toEqual({
            class: 'event-date',
            datetime: '2030-08-14',
            role: 'img',
            'aria-label': 'Wednesday, August 14, 2030'
        });
    });

    it('has its time in the name alone', () => {
        const wrapper = card({ date: '2030-08-14T19:05' });

        expect(piecesOf(wrapper)).toEqual(['14', 'Aug', '2030', 'Wed']);
        expect(wrapper.get('time').attributes('aria-label')).toBe(
            'Wednesday, August 14, 2030 at 7:05 PM'
        );
    });

    it.each(['America/Los_Angeles', 'Asia/Tokyo', undefined])(
        'stays the same plain day with the zone %s',
        (timeZone) => {
            const wrapper = card({ timeZone });

            expect(piecesOf(wrapper)).toEqual(['14', 'Aug', '2030', 'Wed']);
            expect(wrapper.get('time').attributes('datetime')).toBe('2030-08-14');
        }
    );

    it('follows a new date, language and zone', async () => {
        const wrapper = card();

        await wrapper.setProps({
            date: '2030-12-31T23:30:00Z',
            timeZone: 'Asia/Tokyo',
            locale: 'it'
        });

        expect(piecesOf(wrapper)).toEqual(['1', 'gen', '2031', 'mer']);
        expect(wrapper.get('time').attributes('aria-label')).toContain('mercoledì 1 gennaio 2031');
    });

    it('is named by `dateLabel`, and whole again when that is blank', async () => {
        const wrapper = card({ dateLabel: '14 to 16 August 2030' });
        const name = () => wrapper.get('time').attributes('aria-label');
        expect(name()).toBe('14 to 16 August 2030');
        expect(piecesOf(wrapper)).toEqual(['14', 'Aug', '2030', 'Wed']);

        await wrapper.setProps({ dateLabel: ' ' });
        expect(name()).toBe('Wednesday, August 14, 2030');
    });

    it('gives its pieces to the slot, which replaces them and not the name', () => {
        const date = vi.fn((parts: DateParts) => [<b>{parts.day}</b>, <b>{parts.month}</b>]);
        const wrapper = card({ locale: 'it' }, {}, { date });

        expect(piecesOf(wrapper)).toEqual(['14', 'agosto']);
        expect(date.mock.calls[0][0]).toMatchObject({ weekday: 'mercoledì', year: '2030' });
        expect(wrapper.get('time').attributes('aria-label')).toBe('mercoledì 14 agosto 2030');
    });

    it('is drawn by itself where the slot draws nothing', () => {
        const wrapper = mount(
            page(
                `<UiCardEventLong date="2030-08-14" title="Sail"><template #date><b v-if="false" /></template></UiCardEventLong>`
            )
        ) as VueWrapper;

        expect(piecesOf(wrapper)).toEqual(['14', 'Aug', '2030', 'Wed']);
    });

    it('is left out when it cannot be read: one warning, and the rest is drawn', async () => {
        const warnings = collectWarnings();
        const date = vi.fn(() => 'Slot');
        const wrapper = card(
            { date: '31/31/2026' },
            {},
            { date, actions: () => <button>Go</button> }
        );
        await wrapper.setProps({ stacked: true });

        expect(wrapper.find('time').exists()).toBe(false);
        expect(date).not.toHaveBeenCalled();
        expect(wrapper.get('h3').text()).toBe('Sail');
        expect(wrapper.find('button').exists()).toBe(true);
        expect(warnings).toEqual([expect.stringContaining('cannot read the date "31/31/2026"')]);
    });
});

describe('the title', () => {
    it.each<[string, Partial<UiCardEventLongProps>]>([
        ['no title', { title: undefined }],
        ['an empty one', { title: '' }]
    ])('warns once about %s and draws no heading', async (_, props) => {
        const warnings = collectWarnings();
        const wrapper = card(props);
        await wrapper.setProps({ stacked: true });

        expect(wrapper.find('h3').exists()).toBe(false);
        expect(warnings).toEqual([expect.stringContaining('give it a `title`')]);
    });

    it('takes the slot over the prop, and the prop when the slot is empty', () => {
        const slot = `<UiCardEventLong date="2030-08-14" title="Prop"><template #title><b v-if="ON">Slot</b></template></UiCardEventLong>`;
        const start = '<h3 class="card-title">';

        expect(htmlOf(slot.replace('ON', 'true'))).toContain(`${start}<b>Slot</b></h3>`);
        expect(htmlOf(slot.replace('ON', 'false'))).toContain(`${start}Prop</h3>`);
    });

    it('is a heading of the asked level', () => {
        expect(card({ headingLevel: 2 }).get('h2').text()).toBe('Sail');
    });
});

describe('the root', () => {
    it('is off by a class as a block', () => {
        expect(card({ disabled: true }).attributes()).toEqual({
            class: 'card-event-long disabled'
        });
    });

    it('is off as a link by its ARIA state alone, and does not send the click', async () => {
        const onClick = vi.fn();
        const wrapper = card({ disabled: true, href: '#sail' }, { onClick });
        (wrapper.element as HTMLElement).click();
        await wrapper.setProps({ stacked: false });

        expect(wrapper.attributes()).toEqual({
            class: 'card-event-long',
            role: 'link',
            'aria-disabled': 'true'
        });
        expect(onClick).not.toHaveBeenCalled();
    });

    it('is `active` as the open page only where the motion answers to it', () => {
        const open = { href: '#here', current: true };

        expect(card({ ...open, animate: 'active' }).classes()).toContain('active');
        expect(card({ ...open, animate: 'hover' }).classes()).not.toContain('active');
    });

    it.each([
        ['#sail', 1],
        [undefined, 0]
    ])('with href %s and a button in `actions` warns %i times', async (href, count) => {
        const warnings = collectWarnings();
        const wrapper = card({ href }, {}, { actions: () => <button>Go</button> });
        await wrapper.setProps({ stacked: true });

        expect(warnings).toHaveLength(count);
    });

    it('takes everything of the app', () => {
        const wrapper = card(
            { vars: { padding: '4px' } },
            { id: 'sail', class: 'mine', style: 'width: 20em' }
        );

        expect(wrapper.attributes()).toEqual({
            id: 'sail',
            class: 'card-event-long mine',
            style: '--card-event-long-padding: 4px; width: 20em;'
        });
    });

    it('wakes up as the server wrote it', async () => {
        const { html, place, unmount } = await hydrate({
            render: () => (
                <UiCardEventLong
                    date="2030-08-14T19:00"
                    title="Sail"
                    subtitle="Pier 4"
                    image={{ src: '/a.svg', alt: '' }}
                    href="#sail"
                >
                    <p>Text</p>
                </UiCardEventLong>
            )
        });

        expect(place.querySelector('time')?.getAttribute('aria-label')).toBe(
            'Wednesday, August 14, 2030 at 7:00 PM'
        );
        expect(html).not.toMatch(/(class|style)=""/);
        unmount();
    });
});

describe('the boxes', () => {
    it('are left out when there is nothing for them', () => {
        collectWarnings();

        expect(card({ title: undefined }).findAll('div')).toHaveLength(1);
        expect(
            htmlOf(
                '<UiCardEventLong date="31" title=""><p v-if="false" /><template #media><b v-if="false" /></template><template #actions><b v-if="false" /></template><template #icons><b v-if="false" /></template></UiCardEventLong>'
            )
        ).toBe('<div class="card-event-long"></div>');
    });

    it('hold title and subtitle in one, then the text, then the buttons', () => {
        expect(
            htmlOf(
                '<UiCardEventLong date="31" title="Sail" subtitle="Pier 4" actions-align="end"><p>Text</p><template #actions><b>Go</b></template><template #icons><a href="#" aria-label="Save"></a></template></UiCardEventLong>'
            )
        ).toBe(
            '<div class="card-event-long"><div class="card-content"><div><h3 class="card-title">Sail</h3><p class="card-subtitle">Pier 4</p></div><p>Text</p><div class="card-actions card-section-end"><b>Go</b></div></div><div class="card-actions card-section-absolute"><a href="#" aria-label="Save"></a></div></div>'
        );
    });

    it('keep a subtitle without a title', () => {
        collectWarnings();

        expect(card({ title: undefined, subtitle: 'Pier 4' }).get('.card-content').text()).toBe(
            'Pier 4'
        );
    });

    it('take the slot `media` over the picture, and give neither a class', () => {
        expect(media(true)).toContain('<div class="card-media"><img src="/b.svg" alt="B"></div>');
        expect(media(false)).toContain('<div class="card-media"><img src="/a.svg" alt="A"></div>');
    });

    it('keep what is typed in the text while the icons come and the picture goes', async () => {
        const wrapper = mount(
            {
                components: { UiCardEventLong },
                props: { on: Boolean },
                template: `<UiCardEventLong date="2030-08-14" title="Sail" :image="on ? undefined : { src: '/a.svg', alt: '' }"><input><template v-if="on" #icons><b>Go</b></template></UiCardEventLong>`
            },
            { props: { on: false } }
        );
        const input = wrapper.get('input').element;
        await wrapper.setProps({ on: true });

        expect(wrapper.find('.card-section-absolute').exists()).toBe(true);
        expect(wrapper.find('.card-media').exists()).toBe(false);
        expect(wrapper.get('input').element).toBe(input);
    });
});
