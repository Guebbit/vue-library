/**
 * `UiCardEventMinimal`: the three pieces of the date in css-ui's order, and its row without boxes.
 * That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import type { DateParts } from '@guebbit/vue-ui';
import {
    UiCardEventMinimal,
    type UiCardEventMinimalProps
} from '@guebbit/vue-ui/card-event-minimal';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A card with a date and a title. */
const card = (
    props: Partial<UiCardEventMinimalProps> = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) =>
    mount(UiCardEventMinimal, {
        props: { date: '2030-08-14', title: 'Sail', ...props },
        attrs,
        slots
    });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({ components: { UiCardEventMinimal }, template });

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** The drawn pieces of the date, in order. */
const piecesOf = (wrapper: VueWrapper): string[] =>
    wrapper.findAll('time > *').map((piece) => piece.text());

describe('the date', () => {
    it('is drawn in pieces and named whole', () => {
        const wrapper = card();

        expect(piecesOf(wrapper)).toEqual(['14', 'Wed', 'Aug']);
        expect(wrapper.get('time').attributes()).toEqual({
            class: 'event-date',
            datetime: '2030-08-14',
            role: 'img',
            'aria-label': 'Wednesday, August 14, 2030'
        });
    });

    it('has its time in the name alone', () => {
        const wrapper = card({ date: '2030-08-14T19:05' });

        expect(piecesOf(wrapper)).toEqual(['14', 'Wed', 'Aug']);
        expect(wrapper.get('time').attributes('aria-label')).toBe(
            'Wednesday, August 14, 2030 at 7:05 PM'
        );
    });

    it.each(['America/Los_Angeles', 'Asia/Tokyo', undefined])(
        'stays the same plain day with the zone %s',
        (timeZone) => {
            const wrapper = card({ timeZone });

            expect(piecesOf(wrapper)).toEqual(['14', 'Wed', 'Aug']);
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

        expect(piecesOf(wrapper)).toEqual(['1', 'mer', 'gen']);
        expect(wrapper.get('time').attributes('aria-label')).toContain('mercoledì 1 gennaio 2031');
    });

    it('is named by `dateLabel`, and whole again when that is blank', async () => {
        const wrapper = card({ dateLabel: '14 to 16 August 2030' });
        const name = () => wrapper.get('time').attributes('aria-label');
        expect(name()).toBe('14 to 16 August 2030');
        expect(piecesOf(wrapper)).toEqual(['14', 'Wed', 'Aug']);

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
                `<UiCardEventMinimal date="2030-08-14" title="Sail"><template #date><b v-if="false" /></template></UiCardEventMinimal>`
            )
        ) as VueWrapper;

        expect(piecesOf(wrapper)).toEqual(['14', 'Wed', 'Aug']);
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
    it.each<[string, Partial<UiCardEventMinimalProps>]>([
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
        const slot = `<UiCardEventMinimal date="2030-08-14" title="Prop"><template #title><b v-if="ON">Slot</b></template></UiCardEventMinimal>`;
        const start = '<h3 class="event-title">';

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
            class: 'card-event-minimal disabled'
        });
    });

    it('is off as a link by its ARIA state alone, and does not send the click', async () => {
        const onClick = vi.fn();
        const wrapper = card({ disabled: true, href: '#sail' }, { onClick });
        (wrapper.element as HTMLElement).click();
        await wrapper.setProps({ stacked: false });

        expect(wrapper.attributes()).toEqual({
            class: 'card-event-minimal',
            role: 'link',
            'aria-disabled': 'true'
        });
        expect(onClick).not.toHaveBeenCalled();
    });

    it('is `active` as the open page only where the motion answers to it', () => {
        const open = { href: '#here', current: true };

        expect(card({ ...open, animate: 'active' }).classes()).toContain('active');
        expect(card({ ...open, animate: 'hover' }).classes()).not.toContain('active');
        expect(card({ ...open, line: 'active' }).classes()).not.toContain('active');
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
            class: 'card-event-minimal mine',
            style: '--card-event-minimal-padding: 4px; width: 20em;'
        });
    });

    it('wakes up as the server wrote it', async () => {
        const { html, place, unmount } = await hydrate({
            render: () => <UiCardEventMinimal date="2030-08-14T19:00" title="Sail" href="#sail" />
        });

        expect(place.querySelector('time')?.getAttribute('aria-label')).toBe(
            'Wednesday, August 14, 2030 at 7:00 PM'
        );
        expect(html).not.toMatch(/(class|style)=""/);
        unmount();
    });
});

describe('the row', () => {
    it('has the actions as its own children, without a box', () => {
        expect(
            htmlOf(
                '<UiCardEventMinimal date="31" title="Sail"><template #actions><button>Go</button><button>No</button></template></UiCardEventMinimal>'
            )
        ).toBe(
            '<div class="card-event-minimal"><h3 class="event-title">Sail</h3><button>Go</button><button>No</button></div>'
        );
    });

    it('has two children without actions', () => {
        expect(card().findAll('.card-event-minimal > *')).toHaveLength(2);
    });

    it('is a bare card with nothing to draw', () => {
        collectWarnings();

        expect(htmlOf('<UiCardEventMinimal date="31" />')).toBe(
            '<div class="card-event-minimal"></div>'
        );
    });
});
