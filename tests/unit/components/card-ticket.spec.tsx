/**
 * `UiCardTicket`: which tags stand in which root, what brings the stub, and where figure and stamp go.
 * That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiCardTicket, type UiCardTicketProps } from '@guebbit/vue-ui/card-ticket';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A ticket with every part. */
const FULL: UiCardTicketProps = {
    overline: 'Night train',
    title: 'Lisbon to Porto',
    subtitle: 'Coach 7',
    route: { from: { code: 'LIS', name: 'Lisbon' }, to: { code: 'OPO' } },
    details: [
        { label: 'Leaves', value: '22:05' },
        { label: 'Berth', value: '31', large: true }
    ],
    figure: '5',
    figureLabel: 'Platform',
    stamp: 'Paid',
    stubDetails: [{ label: 'Class', value: '2' }],
    barcode: { label: 'Barcode of R7' },
    serial: 'R7'
};

const ticket = (
    props: UiCardTicketProps = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) => mount(UiCardTicket, { props, attrs, slots });

/** Its html without Vue's comments. */
const clean = (html: string): string => html.replaceAll(/<!--.*?-->/g, '');

/** What it draws. */
const drawn = (...arguments_: Parameters<typeof ticket>): string =>
    clean(ticket(...arguments_).html({ raw: true }));

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({ components: { UiCardTicket }, template });

/** Its html. */
const htmlOf = (template: string): string => clean(mount(page(template)).html({ raw: true }));

/** The names of all elements inside the root, each once. */
const tagsIn = (props: UiCardTicketProps): string[] => [
    ...new Set(
        ticket(props)
            .findAll('*')
            .slice(1)
            .map((element) => element.element.localName)
    )
];

/** The classes inside the root, in order. */
const classesOf = (props: UiCardTicketProps) =>
    ticket(props)
        .findAll('[class]')
        .slice(1)
        .map((element) => element.classes().join(' '))
        // The pairs say by a class what `<dt>` and `<dd>` say by their tag.
        .filter((name) => !/-(?:label|value)$/.test(name));

describe('every part', () => {
    it('stands in css-ui’s order, in a block', () => {
        expect(drawn(FULL, {}, { default: () => <b>End</b>, stub: () => <i>Last</i> })).toBe(
            '<article class="card-ticket"><div class="card-ticket-main">' +
                '<p class="card-ticket-overline">Night train</p>' +
                '<h3 class="card-ticket-title">Lisbon to Porto</h3>' +
                '<p class="card-ticket-subtitle">Coach 7</p>' +
                '<div class="card-ticket-route"><div><span class="card-ticket-figure">LIS</span><span class="card-ticket-label">Lisbon</span></div><div><span class="card-ticket-figure">OPO</span></div></div>' +
                '<span class="card-ticket-stamp">Paid</span>' +
                '<dl class="card-ticket-details"><div><dt>Leaves</dt><dd>22:05</dd></div><div><dt>Berth</dt><dd class="card-ticket-figure">31</dd></div></dl>' +
                '<b>End</b></div><div class="card-ticket-stub">' +
                '<p class="card-ticket-label">Platform</p><p class="card-ticket-figure">5</p>' +
                '<dl class="card-ticket-details"><div><dt>Class</dt><dd>2</dd></div></dl>' +
                '<div class="card-ticket-barcode" role="img" aria-label="Barcode of R7"></div>' +
                '<p class="card-ticket-serial">R7</p><i>Last</i></div></article>'
        );
    });

    it.each([
        ['link', { href: '#r7' }],
        ['button', { as: 'button' }]
    ] as const)('is only `span` in a %s, in the same order', (_, root) => {
        expect(tagsIn({ ...FULL, ...root, headingLevel: 2 })).toEqual(['span']);
        expect(classesOf({ ...FULL, ...root })).toEqual(classesOf(FULL));
    });

    it('has the class of a pair’s value replaced by the figure’s with `large`', () => {
        expect(drawn({ href: '#r7', details: FULL.details })).toContain(
            '<span class="card-ticket-details"><span><span class="card-ticket-label">Leaves</span><span class="card-ticket-value">22:05</span></span><span><span class="card-ticket-label">Berth</span><span class="card-ticket-figure">31</span></span></span>'
        );
    });

    it('is left out when it is empty', () => {
        const empty = '<article class="card-ticket"><div class="card-ticket-main"></div></article>';

        expect(
            htmlOf(
                '<UiCardTicket overline="" title="" subtitle="" :details="[]" :stub-details="[]" figure="" figure-label="Seat" stamp="" serial="" :barcode="false"><b v-if="false" /><template #title><b v-if="false" /></template><template #barcode><b v-if="false" /></template><template #stub><b v-if="false" /></template></UiCardTicket>'
            )
        ).toBe(empty);
    });
});

describe('the title', () => {
    it('is a heading of the asked level in a block', () => {
        expect(ticket({ title: 'Fair', headingLevel: 2 }).get('h2').text()).toBe('Fair');
    });

    it('takes the slot over the prop, and the prop when the slot is empty', () => {
        const slot = `<UiCardTicket title="Prop"><template #title><a v-if="ON" href="#x">Slot</a></template></UiCardTicket>`;

        expect(htmlOf(slot.replace('ON', 'true'))).toContain(
            '<h3 class="card-ticket-title"><a href="#x">Slot</a></h3>'
        );
        expect(htmlOf(slot.replace('ON', 'false'))).toContain('title">Prop</h3>');
    });
});

describe('the stub', () => {
    it.each<[string, UiCardTicketProps]>([
        ['figure', { figure: '5' }],
        ['stubDetails', { stubDetails: [{ label: 'Class', value: '2' }] }],
        ['stamp', { stamp: 'Paid', stampPart: 'stub' }],
        ['barcode', { barcode: true }],
        ['serial', { serial: 'R7' }]
    ])('is brought by `%s` alone', (_, props) => {
        expect(ticket(props).findAll('.card-ticket-stub > *')).toHaveLength(1);
    });

    it('is brought by its slot, and not by what stands in the main part', () => {
        expect(
            ticket({}, {}, { stub: () => <b /> })
                .find('.card-ticket-stub > b')
                .exists()
        ).toBe(true);
        expect(
            ticket({ figure: '5', figureLabel: 'Seat', figurePart: 'main', stamp: 'Paid' })
                .find('.card-ticket-stub')
                .exists()
        ).toBe(false);
    });

    it('gives the figure to the main part together with its label', () => {
        expect(
            drawn({
                title: 'Fair',
                subtitle: 'Quay',
                figure: '5',
                figureLabel: 'Seat',
                figurePart: 'main'
            })
        ).toContain(
            '</h3><p class="card-ticket-label">Seat</p><p class="card-ticket-figure">5</p><p class="card-ticket-subtitle">'
        );
    });
});

describe('the barcode', () => {
    it.each([
        [true, { 'aria-hidden': 'true' }],
        [{ label: ' ' }, { 'aria-hidden': 'true' }],
        [{ label: 'Code' }, { role: 'img', 'aria-label': 'Code' }]
    ])('with %j is told to a screen reader as %j', (barcode, aria) => {
        expect(ticket({ barcode }).get('.card-ticket-barcode').attributes()).toEqual({
            class: 'card-ticket-barcode',
            ...aria
        });
    });

    it('gives way to the slot, which is drawn as it is', () => {
        const wrapper = ticket({ barcode: true }, {}, { barcode: () => <svg /> });

        expect(wrapper.find('.card-ticket-barcode').exists()).toBe(false);
        expect(wrapper.get('.card-ticket-stub > svg').attributes()).toEqual({});
    });
});

describe('the root', () => {
    it.each<[UiCardTicketProps, Record<string, string>]>([
        [{}, { class: 'card-ticket disabled' }],
        [{ as: 'div' }, { class: 'card-ticket disabled' }],
        [{ as: 'button' }, { class: 'card-ticket', type: 'button', disabled: '' }],
        [{ href: '#r7' }, { class: 'card-ticket', role: 'link', 'aria-disabled': 'true' }]
    ])('with %j is off by %j', (props, attributes) => {
        const onClick = vi.fn();
        const wrapper = ticket({ ...props, title: 'Fair', disabled: true }, { onClick });
        expect(wrapper.attributes()).toEqual(attributes);

        (wrapper.element as HTMLElement).click();
        expect(onClick).toHaveBeenCalledTimes('role' in attributes || 'type' in attributes ? 0 : 1);
    });

    it('is `active` as the open page only where the motion answers to it', () => {
        const open = { href: '#here', current: true, title: 'Fair' };
        const chosen = ticket({ ...open, animate: 'active' });

        expect(chosen.classes()).toContain('active');
        expect(chosen.attributes('aria-current')).toBe('page');
        expect(ticket({ ...open, animate: 'hover' }).classes()).not.toContain('active');
    });

    it('is a link when `as` asks for a button too', () => {
        collectWarnings();

        expect(
            ticket({ as: 'button', href: '#r7', title: 'Fair' }).find('a.card-ticket').exists()
        ).toBe(true);
    });

    it.each<[string, UiCardTicketProps, number]>([
        ['a link', { href: '#r7' }, 1],
        ['a button', { as: 'button' }, 1],
        ['a block', {}, 0]
    ])('as %s with a link inside warns as often as it must', async (_, props, count) => {
        const warnings = collectWarnings();
        const wrapper = ticket(
            { ...props, title: 'Fair' },
            {},
            { default: () => <a href="#map">Map</a> }
        );
        await wrapper.setProps({ stacked: true });

        expect(warnings).toHaveLength(count);
    });

    it('takes everything of the app', () => {
        expect(
            ticket(
                { as: 'button', title: 'Fair', vars: { padding: '4px' } },
                { id: 'fair', class: 'mine', style: 'width: 20em', 'aria-pressed': true }
            ).attributes()
        ).toEqual({
            id: 'fair',
            type: 'button',
            class: 'card-ticket mine',
            style: '--card-ticket-padding: 4px; width: 20em;',
            'aria-pressed': 'true'
        });
    });

    it('wakes up as the server wrote it, as a link and as a button', async () => {
        for (const root of [{ href: '#r7' }, { as: 'button' }] as const) {
            const { html, unmount } = await hydrate({
                render: () => <UiCardTicket {...FULL} {...root} />
            });

            expect(html).toContain('Barcode of R7');
            expect(html).not.toMatch(/(class|style)=""/);
            unmount();
        }
    });

    it('keeps what is typed in the slot while parts come and go', async () => {
        const wrapper = mount(
            {
                components: { UiCardTicket },
                props: { on: Boolean },
                template:
                    '<UiCardTicket :title="on ? \'Fair\' : undefined" :stamp="on ? undefined : \'Paid\'" :serial="on ? \'R7\' : undefined"><input></UiCardTicket>'
            },
            { props: { on: false } }
        );
        const input = wrapper.get('input').element;
        await wrapper.setProps({ on: true });

        expect(wrapper.find('.card-ticket-stub').exists()).toBe(true);
        expect(wrapper.get('input').element).toBe(input);
    });
});
