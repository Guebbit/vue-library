/**
 * `UiCardCalendar`: the right day and words in every language and time zone, the whole date as its
 * name, and what is left out. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import type { DateParts } from '@guebbit/vue-ui';
import { UiCardCalendar, type UiCardCalendarProps } from '@guebbit/vue-ui/card-calendar';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const INSTANT = '2026-03-09T18:30:00Z';

/** A leaf of one date. */
const leaf = (
    props: Partial<UiCardCalendarProps> = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) => mount(UiCardCalendar, { props: { date: '2030-08-14', ...props }, attrs, slots });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({ components: { UiCardCalendar }, template });

/** Head and pieces of the body, as they are read from left to right. */
const textsOf = (wrapper: VueWrapper): string[] => [
    ...wrapper.findAll('header').map((head) => head.text()),
    ...wrapper.findAll('time > *').map((piece) => piece.text())
];

/** What a screen reader says. */
const nameOf = (wrapper: VueWrapper): string | undefined =>
    wrapper.find('time').attributes('aria-label');

describe.each([
    ['Pacific/Auckland', -720],
    ['America/New_York', 300],
    ['UTC', 0]
])('on a machine in %s', (zone, offset) => {
    /** Puts the machine in the zone, and makes sure that it is there. */
    const moveMachine = (): void => {
        vi.stubEnv('TZ', zone);
        expect(new Date('2026-07-01T12:00:00Z').getTimezoneOffset()).toBe(
            offset === 300 ? 240 : offset
        );
    };

    it.each<[string, Partial<UiCardCalendarProps>, string[]]>([
        [
            'Italian in Rome',
            { locale: 'it', timeZone: 'Europe/Rome' },
            ['marzo 2026', 'lunedì', '9', '1930']
        ],
        [
            'English in Tokyo',
            { locale: 'en', timeZone: 'Asia/Tokyo' },
            ['March 2026', 'Tuesday', '10', '0330']
        ],
        ['English and UTC when nothing is set', {}, ['March 2026', 'Monday', '9', '1830']]
    ])('writes an instant as %s', (_, settings, texts) => {
        moveMachine();

        expect(textsOf(leaf({ date: INSTANT, showTime: true, ...settings }))).toEqual(texts);
    });

    it.each(['America/Los_Angeles', 'Asia/Tokyo', undefined])(
        'keeps a plain day with the zone %s',
        (timeZone) => {
            moveMachine();
            const wrapper = leaf({ date: '2026-03-09', timeZone });

            expect(textsOf(wrapper)).toEqual(['March 2026', 'Monday', '9']);
            expect(wrapper.get('time').attributes('datetime')).toBe('2026-03-09');
        }
    );

    it('wakes up as the server wrote it, wherever the server stands', async () => {
        moveMachine();
        const { html, place, unmount } = await hydrate({
            render: () => [
                <UiCardCalendar date="2026-03-09" />,
                <UiCardCalendar date={INSTANT} showTime timeZone="Asia/Tokyo" />,
                <UiCardCalendar date="2026-03-09T18:30" showTime href="#leaf" locale="it" />
            ]
        });

        expect(place.textContent).toBe(html.replaceAll(/<.*?>/g, ''));
        expect(
            [...place.querySelectorAll('.calendar-info-day')].map((day) => day.textContent)
        ).toEqual(['9', '10', '9']);
        unmount();
    });
});

describe('the name of the date', () => {
    it.each<[string, Partial<UiCardCalendarProps>, string]>([
        ['is the whole date', {}, 'Wednesday, August 14, 2030'],
        ['keeps the month without a head', { hideHead: true }, 'Wednesday, August 14, 2030'],
        [
            'holds a time that is not drawn',
            { date: '2030-08-14T19:05' },
            'Wednesday, August 14, 2030 at 7:05 PM'
        ]
    ])('%s', (_, props, name) => {
        const wrapper = leaf(props);

        expect(wrapper.get('time').attributes()).toMatchObject({ role: 'img', 'aria-label': name });
    });

    it('stays the whole date with the slot `date`, and gives a link its name', () => {
        const wrapper = leaf({ href: '#leaf' }, {}, { date: () => <b>Fair</b> });

        expect(nameOf(wrapper)).toBe('Wednesday, August 14, 2030');
        expect(wrapper.get('time').html({ raw: true })).toContain('<b>Fair</b></time>');
    });

    it('leaves the head no landmark', () => {
        expect(leaf().get('header').attributes('role')).toBe('none');
    });
});

describe('what it draws', () => {
    it('follows a new date, language and zone', async () => {
        const wrapper = leaf({ date: '2026-03-09' });

        await wrapper.setProps({ date: INSTANT, timeZone: 'Asia/Tokyo', locale: 'it' });

        expect(textsOf(wrapper)).toEqual(['marzo 2026', 'martedì', '10']);
        expect(wrapper.get('time').attributes('datetime')).toBe('2026-03-09T18:30:00.000Z');
        expect(nameOf(wrapper)).toContain('martedì 10 marzo 2026');
    });

    it('is empty for a date it cannot read, and warns once', async () => {
        const warnings = collectWarnings();
        const wrapper = leaf({ date: '31/31/2026' });

        expect(wrapper.html()).toBe('<div class="card-calendar"></div>');
        await wrapper.setProps({ short: true });
        expect(warnings).toEqual([expect.stringContaining('cannot read the date "31/31/2026"')]);

        await wrapper.setProps({ date: '2030-08-14' });
        expect(textsOf(wrapper)).toEqual(['Aug 2030', 'Wed', '14']);
    });

    it('has no time for a plain day, and says so once', async () => {
        const warnings = collectWarnings();
        const wrapper = leaf({ showTime: true });
        await wrapper.setProps({ short: true });

        expect(wrapper.find('.calendar-info-time').exists()).toBe(false);
        expect(warnings).toEqual([
            expect.stringContaining('`showTime` needs a `date` with a time')
        ]);
    });

    it('does nothing with `mutedTime` alone', () => {
        const warnings = collectWarnings();

        expect(leaf({ date: INSTANT, mutedTime: true }).html()).toBe(
            leaf({ date: INSTANT }).html()
        );
        expect(warnings).toEqual([]);
    });

    it('gives both slots the pieces of the date', () => {
        const head = vi.fn((parts: DateParts) => <b>{parts.month}</b>);
        const date = vi.fn((parts: DateParts) => <b>{parts.day}</b>);
        const wrapper = leaf({ locale: 'it' }, {}, { head, date });

        expect(textsOf(wrapper)).toEqual(['agosto', '14']);
        expect(head.mock.calls[0][0]).toMatchObject({ month: 'agosto', day: '14', year: '2030' });
        expect(date.mock.calls[0][0]).toEqual(head.mock.calls[0][0]);
    });

    it('draws the default where a slot draws nothing', () => {
        const wrapper = mount(
            page(
                `<UiCardCalendar date="2030-08-14"><template #head><b v-if="false" /></template><template #date><b v-if="false" /></template></UiCardCalendar>`
            )
        ) as VueWrapper;

        expect(textsOf(wrapper)).toEqual(['August 2030', 'Wednesday', '14']);
    });

    it('does not ask for a head that is not drawn', () => {
        const head = vi.fn(() => 'Head');

        expect(leaf({ hideHead: true }, {}, { head }).find('header').exists()).toBe(false);
        expect(head).not.toHaveBeenCalled();
    });
});

describe('the root', () => {
    it('is off by a class as a block, and by its ARIA state as a link', () => {
        expect(leaf({ disabled: true }).attributes()).toEqual({ class: 'card-calendar disabled' });
        expect(leaf({ disabled: true, href: '#leaf' }).attributes()).toEqual({
            class: 'card-calendar',
            role: 'link',
            'aria-disabled': 'true'
        });
    });

    it('is `active` as the open page only where the motion answers to it', () => {
        const open = { href: '#here', current: true };

        expect(leaf({ ...open, animate: 'active' }).classes()).toContain('active');
        expect(leaf({ ...open, animate: 'hover' }).classes()).not.toContain('active');
    });

    it.each([
        ['#leaf', 1],
        [undefined, 0]
    ])('with href %s and a link in the slot warns %i times', async (href, count) => {
        const warnings = collectWarnings();
        const wrapper = leaf({ href }, {}, { date: () => <a href="/in">In</a> });
        await wrapper.setProps({ short: true });

        expect(warnings).toHaveLength(count);
    });

    it('takes everything of the app', () => {
        const wrapper = leaf(
            { vars: { 'body-color': '#fff' } },
            { id: 'leaf', class: 'mine', style: 'font-size: 2em', 'aria-current': 'date' }
        );

        expect(wrapper.attributes()).toEqual({
            id: 'leaf',
            class: 'card-calendar mine',
            style: '--card-calendar-body-color: #fff; font-size: 2em;',
            'aria-current': 'date'
        });
    });
});
