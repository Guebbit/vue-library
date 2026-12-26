/**
 * `UiPanelTimelineTree` and `UiPanelTimelineTreeSlot`: the right dates on every machine, what a step
 * takes from its timeline, its slots, and each warning. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, defineComponent, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui/panel-timeline-tree';
import { collectWarnings } from '../../support/unit/warnings';

/** An item of the app's own, as a component. */
const OwnItem = { template: '<article class="own"><slot /></article>' };

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { UiPanelTimelineTree, UiPanelTimelineTreeSlot, OwnItem },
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

/** Without Vue's comments. */
const plain = (html: string): string => html.replaceAll(/<!--.*?-->/g, '');

/** One step in a timeline. */
const inTimeline = (props: string, slots = '', timeline = ''): string =>
    `<UiPanelTimelineTree ${timeline}><UiPanelTimelineTreeSlot ${props}>${slots}</UiPanelTimelineTreeSlot></UiPanelTimelineTree>`;

/** The step alone, as html. */
const stepOf = (props: string, slots = '', timeline = ''): string =>
    plain(
        show(inTimeline(props, slots, timeline))
            .get('li')
            .html({ raw: true })
    );

/** `datetime`, what is drawn, and what is read aloud, of each date. */
const datesOf = (place: ParentNode): (string | null)[][] =>
    [...place.querySelectorAll('time')].map((time) => [
        time.getAttribute('datetime'),
        time.textContent,
        time.getAttribute('aria-label')
    ]);

/** A plan with a month, a day, a clock time and a moment; the second is now. */
const PLAN = `<UiPanelTimelineTree locale="it" time-zone="Europe/Rome">
    <UiPanelTimelineTreeSlot date="2026-12">a</UiPanelTimelineTreeSlot>
    <UiPanelTimelineTreeSlot date="2026-12-05" current>b</UiPanelTimelineTreeSlot>
    <UiPanelTimelineTreeSlot date="2026-12-05T20:00">c</UiPanelTimelineTreeSlot>
    <UiPanelTimelineTreeSlot date="2026-12-31T23:30:00Z">d</UiPanelTimelineTreeSlot>
</UiPanelTimelineTree>`;

const PLAN_DATES = [
    ['2026-12', 'dic 2026', 'dicembre 2026'],
    ['2026-12-05', '5 dic 2026', 'sabato 5 dicembre 2026'],
    ['2026-12-05T20:00', '5 dic 2026, 20:00', 'sabato 5 dicembre 2026 alle ore 20:00'],
    ['2026-12-31T23:30:00.000Z', '1 gen 2027, 00:30', 'venerdì 1 gennaio 2027 alle ore 00:30']
];

/** Puts the machine in a zone, and tells its offset in July: the proof that it is there. */
const moveMachine = (to: string): number => {
    vi.stubEnv('TZ', to);
    return new Date('2026-07-01T12:00:00Z').getTimezoneOffset();
};

/** The elements of a step with a date and an item, in their order. */
const tagsWith = (props: string): string[] =>
    [...show(inTimeline(`date="2026-12" ${props}`, 'x')).get('li').element.children].map(
        ({ tagName }) => tagName
    );

describe.each([
    ['Pacific/Auckland', -720, 'America/New_York'],
    ['America/New_York', 240, 'Pacific/Auckland'],
    ['UTC', 0, 'Pacific/Auckland']
])('on a machine in %s', (zone, offset, serverZone) => {
    it('writes the same dates, and marks the current step', () => {
        expect(moveMachine(zone)).toBe(offset);
        const wrapper = show(PLAN);

        expect(datesOf(wrapper.element as Element)).toEqual(PLAN_DATES);
        expect(wrapper.findAll('li').map((step) => step.attributes('aria-current'))).toEqual([
            undefined,
            'step',
            undefined,
            undefined
        ]);
    });

    it(`takes over html written in ${serverZone} without a warning`, async () => {
        moveMachine(serverZone);
        const place = document.createElement('div');
        place.innerHTML = await renderToString(createSSRApp(page(PLAN)));

        expect(moveMachine(zone)).toBe(offset);
        const app = createSSRApp(page(PLAN));
        // A mismatch is a `[Vue warn]`, which fails the test by itself.
        app.mount(place);
        await flushPromises();

        expect(datesOf(place)).toEqual(PLAN_DATES);

        app.unmount();
    });
});

describe('UiPanelTimelineTreeSlot: what it takes from the timeline', () => {
    it('follows language, zone and size when they change', async () => {
        const state = reactive({ locale: 'en', zone: 'UTC', size: 'md' });
        const wrapper = show(
            inTimeline(
                'date="2026-12-31T23:30:00Z"',
                '',
                ':locale="s.locale" :time-zone="s.zone" :size="s.size"'
            ),
            state
        );

        expect(wrapper.get('time').text()).toBe('31 Dec 2026, 23:30');
        expect(wrapper.find('.timeline-tree-icon').exists()).toBe(false);

        Object.assign(state, { locale: 'it', zone: 'Asia/Tokyo', size: 'sm' });
        await flushPromises();

        expect(wrapper.get('time').text()).toBe('1 gen 2027, 08:30');
        expect(wrapper.find('.timeline-tree-icon').exists()).toBe(true);
    });

    it('its own language and zone win', () => {
        const wrapper = show(
            inTimeline(
                'date="2026-12-31T23:30:00Z" locale="it" time-zone="UTC"',
                '',
                'locale="ja" time-zone="Asia/Tokyo"'
            )
        );

        expect(wrapper.get('time').text()).toBe('31 dic 2026, 23:30');
    });
});

describe('UiPanelTimelineTreeSlot: the date', () => {
    it.each([
        ['', 'December 2026'],
        ['date-label=" "', 'December 2026'],
        ['date-label="Winter 2026"', 'Winter 2026']
    ])('with `%s` it is read as "%s"', (props, name) => {
        const time = show(inTimeline(`date="2026-12" ${props}`)).get('time');

        expect(time.attributes()).toEqual({
            class: 'timeline-tree-slot-date',
            datetime: '2026-12',
            role: 'img',
            'aria-label': name
        });
    });

    it.each([
        ['2026-12-05T20:00', '5|December|2026|20'],
        ['2026-12', '-|December|2026|-']
    ])('its slot gets the pieces of %s', (date, text) => {
        const wrapper = show(
            inTimeline(
                `date="${date}"`,
                `<template #date="{ day, month, year, hour }">{{ day ?? '-' }}|{{ month }}|{{ year }}|{{ hour ?? '-' }}</template>`
            )
        );

        expect(wrapper.get('time').text()).toBe(text);
    });

    it('a slot that draws nothing gives our own text', () => {
        const slot = '<template #date><b v-if="false" /></template>';

        expect(show(inTimeline('date="2026-12"', slot)).get('time').text()).toBe('Dec 2026');
    });

    it('stands before the item with `date-placement="start"`, after it without', () => {
        expect(tagsWith('date-placement="start"')).toEqual(['TIME', 'DIV']);
        expect(tagsWith('')).toEqual(['DIV', 'TIME']);
    });

    it.each(['2026-13', '31/31/2026'])('%s is not drawn, and warns', (date) => {
        const warnings = collectWarnings();

        expect(stepOf(`date="${date}"`, 'x')).toBe(
            '<li class="timeline-tree-slot"><div class="timeline-tree-item">x</div></li>'
        );
        expect(warnings).toHaveLength(1);
        expect(warnings[0]).toContain(`"${date}"`);
    });

    it.each([
        ['date-label="D"', ''],
        ['', '<template #date>D</template>'],
        ['date-label="D"', '<template #date>D</template>']
    ])('`%s` and `%s` without `date` draw nothing, and warn', (props, slots) => {
        const warnings = collectWarnings();

        expect(stepOf(props, slots)).toBe('<li class="timeline-tree-slot"></li>');
        expect(warnings).toEqual([
            'UiPanelTimelineTreeSlot: the slot `date` and `dateLabel` never show without `date`.'
        ]);
    });
});

describe('UiPanelTimelineTreeSlot: the item and the disc', () => {
    it.each([
        ['an element', '<p>x</p>', '<p class="timeline-tree-item">x</p>'],
        [
            'a component',
            '<OwnItem>x</OwnItem>',
            '<article class="own timeline-tree-item">x</article>'
        ],
        [
            'an element that has the class',
            '<p class="timeline-tree-item">x</p>',
            '<p class="timeline-tree-item">x</p>'
        ],
        ['nothing', '<p v-if="false" />', '<div class="timeline-tree-item">y</div>']
    ])('the slot `item` with %s', (_, content, html) => {
        expect(
            stepOf('', `<template #item>${content}</template><template #default>y</template>`)
        ).toBe(`<li class="timeline-tree-slot">${html}</li>`);
    });

    it('an icon alone closes the pillar', () => {
        expect(stepOf('', '<template #icon>Z</template>')).toBe(
            '<li class="timeline-tree-slot"><div class="timeline-tree-icon">Z</div></li>'
        );
    });

    it('no icon, no disc', () => {
        expect(stepOf('', '<template #icon><!-- none --></template>')).toBe(
            '<li class="timeline-tree-slot"></li>'
        );
    });

    it.each([
        ['', 0],
        ['<template #icon>Z</template>', 1]
    ])('small, with `%s`: an empty dot and %i warnings', (slots, count) => {
        const warnings = collectWarnings();

        expect(stepOf('', slots, 'size="sm"')).toBe(
            '<li class="timeline-tree-slot"><div class="timeline-tree-icon" aria-hidden="true"></div></li>'
        );
        expect(warnings).toEqual(
            Array.from(
                { length: count },
                () =>
                    'UiPanelTimelineTreeSlot: the slot `icon` is not drawn with `size="sm"`: a dot has no room.'
            )
        );
    });
});

describe('UiPanelTimelineTreeSlot: its root', () => {
    it.each([
        ['current', '<li aria-current="step" class="timeline-tree-slot"></li>'],
        [':current="false"', '<li class="timeline-tree-slot"></li>'],
        ['active', '<li class="timeline-tree-slot active"></li>'],
        ['animate="always"', '<li class="timeline-tree-slot animate-active"></li>']
    ])('with `%s`', (props, html) => {
        expect(stepOf(props, '', 'animate="active"')).toBe(html);
    });

    it('outside a timeline it is drawn in English and UTC, and warns', () => {
        const warnings = collectWarnings();
        const wrapper = show('<UiPanelTimelineTreeSlot date="2026-12-31T23:30:00Z" />');

        expect(wrapper.get('time').text()).toBe('31 Dec 2026, 23:30');
        expect(warnings).toEqual([
            'UiPanelTimelineTreeSlot: must stand in a `UiPanelTimelineTree`.'
        ]);
    });

    it('timeline and step take the native attributes beside ours', () => {
        const wrapper = mount(() => (
            <UiPanelTimelineTree
                alternate
                size="sm"
                decoration="line"
                color="primary"
                id="t"
                class="mine"
                style="color: red"
                vars={{ 'slot-color': 'rgb(0 0 0 / 0.1)' }}
            >
                <UiPanelTimelineTreeSlot id="s" class="mine" style="color: red" />
            </UiPanelTimelineTree>
        ));

        expect(wrapper.attributes()).toEqual({
            id: 't',
            class: 'panel-timeline-tree timeline-tree-alternate timeline-tree-sm timeline-with-line use-primary mine',
            style: '--panel-timeline-tree-slot-color: rgb(0 0 0 / 0.1); color: red;'
        });
        expect(wrapper.get('li').attributes()).toEqual({
            id: 's',
            class: 'timeline-tree-slot mine',
            style: 'color: red;'
        });
    });
});
