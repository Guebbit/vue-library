/**
 * `UiListOpeningHours`: which row is today, in whose time zone, and what each row says. That the
 * markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, createSSRApp, nextTick } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
    type OpeningHoursItem,
    UiListOpeningHours,
    type UiListOpeningHoursProps
} from '@guebbit/vue-ui/list-opening-hours';
import { asStub } from '../../support/stub';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A week from Monday, each day with hours of its own. */
const WEEK: OpeningHoursItem[] = ([1, 2, 3, 4, 5, 6, 7] as const).map((day) => ({
    day,
    hours: `${day}.00`
}));

/** The list alone, as an app's page. */
const page = (props: UiListOpeningHoursProps): Component => ({
    render: () => <UiListOpeningHours {...props} />
});

/** The server's html without Vue's comments. */
const serverHtml = async (props: UiListOpeningHoursProps): Promise<string> => {
    const html = await renderToString(createSSRApp(page(props)));
    return html.replaceAll(/<!--.*?-->/g, '');
};

/** The first text of each marked row, by class and by ARIA: the two always agree. */
const markedIn = (place: ParentNode): string[] => {
    const namesOf = (selector: string) =>
        [...place.querySelectorAll(selector)].map(
            (row) => row.firstElementChild?.textContent ?? ''
        );
    const byClass = namesOf('li.today');
    expect(namesOf('li[aria-current="date"]')).toEqual(byClass);
    return byClass;
};

/** The rows of a list, each as its texts. */
const textsOf = (props: UiListOpeningHoursProps): string[][] =>
    mount(page(props))
        .findAll('li')
        .map((row) => row.findAll('span').map((part) => part.text()));

beforeEach(() => {
    // A Friday in UTC, already Saturday in Rome and in Auckland.
    vi.useFakeTimers({ now: new Date('2026-12-25T23:30:00Z'), toFake: ['Date'] });
});

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
});

describe('today="auto"', () => {
    it.each([
        ['Europe/Rome', 'Saturday'],
        ['UTC', 'Friday']
    ])('marks the day of the shop in %s after mount, on any machine', async (timeZone, day) => {
        vi.stubEnv('TZ', 'Pacific/Auckland');
        expect(new Date().getHours()).toBe(12);

        const { html, place, unmount } = await hydrate(
            page({ items: WEEK, today: 'auto', timeZone })
        );

        expect(html).toContain('Friday');
        expect(html).not.toContain('today');
        expect(html).not.toContain('aria-current');
        expect(markedIn(place)).toEqual([day]);
        unmount();
    });

    it('follows a changed zone, week and prop', async () => {
        const wrapper = mount(UiListOpeningHours, {
            props: { items: WEEK, today: 'auto', timeZone: 'UTC' },
            attachTo: document.body
        });
        await nextTick();
        expect(markedIn(document)).toEqual(['Friday']);

        await wrapper.setProps({ timeZone: 'Europe/Rome' });
        expect(markedIn(document)).toEqual(['Saturday']);

        await wrapper.setProps({ items: WEEK.slice(0, 5) });
        expect(markedIn(document)).toEqual([]);

        await wrapper.setProps({ today: 2 });
        expect(markedIn(document)).toEqual(['Tuesday']);

        await wrapper.setProps({ today: undefined });
        expect(markedIn(document)).toEqual([]);
        wrapper.unmount();
    });

    it.each([
        [undefined, 1],
        ['UTC', 0]
    ])('with the zone %s warns %i times', (timeZone, times) => {
        const warnings = collectWarnings();

        mount(page({ items: WEEK, today: 'auto', timeZone }));
        mount(page({ items: WEEK, today: 'auto', timeZone }));

        expect(warnings).toHaveLength(times);
        expect(warnings.every((text) => text.includes('no `timeZone`'))).toBe(true);
    });
});

describe('today as a number', () => {
    it('is in the server’s html', async () => {
        expect(await serverHtml({ items: WEEK.slice(4, 6), today: 5 })).toBe(
            '<ul class="list-opening-hours">' +
                '<li class="today" aria-current="date"><span>Friday</span><span>5.00</span></li>' +
                '<li><span>Saturday</span><span>6.00</span></li></ul>'
        );
    });

    it('gives way to the item, both ways, and marks each row of one day', () => {
        const items: OpeningHoursItem[] = [
            { day: 5, hours: 'morning' },
            { day: 5, hours: 'evening' },
            { day: 5, hours: 'night', today: false },
            { day: 'Holidays', hours: '10.00', today: true },
            { day: 'Eves', hours: '10.00' }
        ];
        const wrapper = mount(page({ items, today: 5 }));

        expect(wrapper.findAll('li.today').map((row) => row.get('span + span').text())).toEqual([
            'morning',
            'evening',
            '10.00'
        ]);
    });
});

describe('the words of a row', () => {
    it.each([
        ['the label', { day: 1, closed: true }, ['Monday', 'Closed']],
        ['the label for an empty text', { day: 1, closed: true, hours: '' }, ['Monday', 'Closed']],
        ['its own words', { day: 1, closed: true, hours: 'On holiday' }, ['Monday', 'On holiday']],
        ['one text, for a note', { day: 'By appointment' }, ['By appointment']]
    ] as const)('are %s', (_, item, texts) => {
        expect(textsOf({ items: [item] })).toEqual([[...texts]]);
    });

    it('say that a day is closed, also when the slot draws nothing', () => {
        const wrapper = mount({
            components: { UiListOpeningHours },
            template: `<UiListOpeningHours :items="[{ day: 1, closed: true }]" closed-label="Chiuso">
                <template #hours><b v-if="false" /></template>
            </UiListOpeningHours>`
        });

        expect(wrapper.findAll('span').map((part) => part.text())).toEqual(['Monday', 'Chiuso']);
    });

    it('come to the slots in the language asked for', () => {
        const wrapper = mount({
            components: { UiListOpeningHours },
            template: `<UiListOpeningHours
                :items="[{ day: 5, hours: '9.00' }, { day: 'Festivi' }]" locale="it" :today="5">
                <template #day="{ text, short, today }">{{ text }}|{{ short }}|{{ today }}</template>
                <template #hours="{ item, text }">{{ item.day }}|{{ text }}</template>
            </UiListOpeningHours>`
        });

        expect(wrapper.findAll('span').map((part) => part.text())).toEqual([
            'venerdì|ven|true',
            '5|9.00',
            'Festivi|Festivi|false',
            'Festivi|'
        ]);
    });

    it('are the number, never marked, for a day that is no weekday', () => {
        const warnings = collectWarnings();
        const items = asStub<OpeningHoursItem[]>([
            { day: 0, hours: 'a' },
            { day: 8, hours: 'b' }
        ]);

        const wrapper = mount(page({ items, today: 'auto', timeZone: 'UTC' }));

        expect(wrapper.findAll('span').map((part) => part.text())).toEqual(['0', 'a', '8', 'b']);
        expect(wrapper.find('.today').exists()).toBe(false);
        expect(warnings).toEqual([
            expect.stringContaining('0 is not a weekday: 1 is Monday, 7 is Sunday'),
            expect.stringContaining('8 is not a weekday')
        ]);
    });
});

describe('the classes', () => {
    it('add up on a row, and a plain one has no attribute', async () => {
        const html = await serverHtml({
            items: [
                { day: 'A', closed: true, today: true, active: true },
                { day: 'B', disabled: true, animate: 'always' },
                { day: 'C' }
            ]
        });

        expect(html).toContain('<li class="today closed active" aria-current="date">');
        expect(html).toContain('<li class="disabled animate-active" aria-disabled="true">');
        expect(html).toContain('<li><span>C</span></li>');
    });

    it('of the whole list stand on the list, beside the app’s own attributes', () => {
        const wrapper = mount(() => (
            <UiListOpeningHours
                items={WEEK}
                animate="always"
                vars={{ margin: '1em' }}
                id="h"
                class="mine"
                style="top: 1px"
            />
        ));

        expect(wrapper.attributes()).toEqual({
            id: 'h',
            class: 'list-opening-hours animate-active mine',
            style: '--list-opening-hours-margin: 1em; top: 1px;'
        });
        expect(wrapper.find('li[class]').exists()).toBe(false);
    });

    it('stay on an empty list', async () => {
        expect(await serverHtml({ items: [] })).toBe('<ul class="list-opening-hours"></ul>');
    });
});
