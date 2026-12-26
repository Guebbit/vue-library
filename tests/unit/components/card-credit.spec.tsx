/**
 * `UiCardCredit`: what it writes of the number, what a screen reader is told, what a press sends, and
 * that no hidden digit gets out. That the drawing equals css-ui's is `tests/contract/markup.spec.ts`;
 * keys and focus are `tests/browser/keyboard/card-credit.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, defineComponent, h, nextTick, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiCardCredit } from '@guebbit/vue-ui/card-credit';
import {
    describeCard,
    drawnNumber,
    fit
} from '../../../src/components/card-credit/card-credit-text';
import { expectWarning } from '../../support/unit/expect-warning';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** What the spec mounts with props TypeScript refuses, as plain JavaScript does. */
const LooseCard = UiCardCredit as Component;

/** A whole card. */
const CARD = { holder: 'Ada Lovelace', number: '5200828282828210', expiration: '10/30' };

/** What is mounted now, taken away after each test. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** An app's page, compiled as a template, with its state as `s`. */
const show = (template: string, state: object = {}) => {
    const wrapper = mount(
        defineComponent({
            components: { UiCardCredit },
            setup: () => ({ s: state, card: CARD }),
            template
        }),
        { attachTo: document.body }
    );
    mounted.push(wrapper);
    return wrapper;
};

type Wrapper = ReturnType<typeof show>;

/** The card with these props, and what its root says. */
const rootOf = (props: Record<string, unknown>): Record<string, string | undefined> =>
    show('<UiCardCredit v-bind="s" />', { ...CARD, ...props })
        .get('.card-credit')
        .attributes();

/** The text drawn in one place. */
const textIn = (wrapper: Wrapper, selector: string): string | null =>
    wrapper.get(selector).element.textContent;

/** What the card sent so far. */
const sentBy = (wrapper: Wrapper): unknown[] =>
    (wrapper.getComponent(LooseCard).emitted('update:flipped') ?? []).map(([value]) => value);

/** Presses the card as a user does. */
const press = async (wrapper: Wrapper): Promise<void> => {
    wrapper.get<HTMLElement>('.card-credit').element.click();
    await nextTick();
};

/** The html without the outlines, which are full of numbers. */
const withoutPaths = (html: string): string => html.replaceAll(/ d="[^"]*"/g, '');

/** The room an address is squeezed into, by its length. */
const addressRoom = (length: number): string | undefined =>
    show('<UiCardCredit mode="email" holder="Ada" :email="s.email" />', {
        email: 'x'.repeat(length)
    })
        .get('.svg-label-identification')
        .attributes('textLength');

describe('the number', () => {
    it.each([
        ['', '', ''],
        ['8', '8', '8'],
        ['8210', '8210', '8210'],
        ['52008', '•200 8', '5200 8'],
        ['5200828282828210', '•••• •••• •••• 8210', '5200 8282 8282 8210'],
        ['5200828282828210123', '•••• •••• •••• •••0 123', '5200 8282 8282 8210 123'],
        ['3782 822463 10005', '•••• •••••• •0005', '3782 822463 10005'],
        ['•••• •••• •••• 8210', '•••• •••• •••• 8210', '•••• •••• •••• 8210'],
        ['************8210', '••••••••••••8210', '************8210'],
        ['ABCD-1234-EFGH', '••••-••••-EFGH', 'ABCD-1234-EFGH'],
        ['5200.8282.8282.8210', '•••••••••••••••8210', '5200.8282.8282.8210'],
        ['  5200828282828210 ', '•••• •••• •••• 8210', '5200 8282 8282 8210']
    ])('%j: %j, whole %j', (given, masked, whole) => {
        expect(drawnNumber(given, false)).toBe(masked);
        expect(drawnNumber(given, true)).toBe(whole);
    });

    it.each([
        [5_200_828_282_828_210, '•••• •••• •••• 8210'],
        [null, ''],
        [undefined, '']
    ])('from JavaScript, %s: %j', (given, masked) => {
        expect(drawnNumber(given as string | undefined, false)).toBe(masked);
    });

    it('is drawn anew at each change', async () => {
        const state = reactive({ ...CARD });
        const wrapper = show('<UiCardCredit v-bind="s" show-number />', state);

        state.number = '4111';
        state.holder = 'Bea';
        state.expiration = '01/31';
        await nextTick();

        expect(textIn(wrapper, '.svg-label-identification')).toBe('4111');
        expect(textIn(wrapper, '.svg-label-name')).toBe('Bea');
        expect(textIn(wrapper, '.back .st12')).toBe('Bea');
        expect(textIn(wrapper, '.svg-value-expiration')).toBe('01/31');
    });
});

describe('a hidden digit', () => {
    /** Every spelling of the hidden part of `5200828282828210`. */
    const HIDDEN = /5200|8282|2828/;

    it.each([
        ['a picture', {}],
        ['a turning picture', { animate: 'hover', flipped: true }],
        ['a button', { as: 'button', flipped: false }],
        ['a link', { href: '/cards/1' }]
    ])('is not in the server html of %s', async (_what, props) => {
        const html = await renderToString(h(LooseCard, { ...CARD, ...props }));

        expect(html).toContain('8210');
        expect(withoutPaths(html)).not.toMatch(HIDDEN);
        expect(
            withoutPaths(
                await renderToString(h(LooseCard, { ...CARD, ...props, showNumber: true }))
            )
        ).toMatch(HIDDEN);
    });

    it.each([
        ['a number typed as a number', { number: 5_200_828_282_828_210 }],
        ['a date typed as a number', { expiration: 1030 }],
        ['a name that is a number', { holder: 7 }],
        ['a mode that does not fit', { mode: 'email' }],
        ['both modes', { email: 'ada@example.com' }]
    ])('is in no message to the console: %s', async (_what, props) => {
        const spies = (['log', 'info', 'warn', 'error', 'debug'] as const).map((method) =>
            vi.spyOn(console, method).mockImplementation(() => {})
        );
        // Ours are collected before they reach the console, so they are read from there.
        const warnings = collectWarnings();

        const wrapper = mount(LooseCard, { props: { ...CARD, ...props } });
        await nextTick();
        const said = spies.flatMap((spy): unknown[] => spy.mock.calls.flat()).map(String);
        for (const spy of spies) spy.mockRestore();
        wrapper.unmount();

        expect([...said, ...warnings].join('\n')).not.toMatch(HIDDEN);
    });
});

describe('what a card is called', () => {
    it.each([
        ['5200828282828210', 'Credit card ending in 8210'],
        ['5200 8282 8282 8210', 'Credit card ending in 8210'],
        ['•••• •••• •••• 8210', 'Credit card ending in 8210'],
        ['********8210', 'Credit card ending in 8210'],
        ['52008282821', 'Credit card'],
        ['8210', 'Credit card'],
        ['•••• •••• •••• 82', 'Credit card'],
        ['ABCD-1234-EFGH', 'Credit card'],
        ['', 'Credit card'],
        [undefined, 'Credit card']
    ])('%j: %s', (number, name) => {
        expect(describeCard({ isEmail: false, number, email: undefined })).toBe(name);
    });

    it.each([
        ['ada@example.com', 'Card of ada@example.com'],
        [' ', 'Card'],
        [undefined, 'Card']
    ])('with the address %j: %s', (email, name) => {
        expect(describeCard({ isEmail: true, number: undefined, email })).toBe(name);
    });

    it('never holds more than four digits, the whole number drawn or not', () => {
        expect(rootOf({ showNumber: true })['aria-label']).toBe('Credit card ending in 8210');
    });

    it('is the app’s `label`, unless it is blank, and its own `aria-label` before both', () => {
        expect(rootOf({ label: 'My card' })['aria-label']).toBe('My card');
        expect(rootOf({ label: '  ' })['aria-label']).toBe('Credit card ending in 8210');
        expect(rootOf({ label: 'My card', 'aria-label': 'Yours' })['aria-label']).toBe('Yours');
    });
});

describe('the root', () => {
    it.each([
        [{}, { role: 'img', tabindex: undefined }],
        [{ animate: 'always' }, { role: 'img', tabindex: undefined }],
        [{ animate: 'hover' }, { role: 'img', tabindex: '0' }],
        [
            { animate: 'hover', tabindex: -1 },
            { role: 'img', tabindex: '-1' }
        ],
        [
            { animate: 'hover', disabled: true },
            { role: 'img', tabindex: undefined }
        ],
        [
            { as: 'button', animate: 'hover' },
            { role: undefined, tabindex: undefined }
        ],
        [
            { href: '/x', animate: 'hover' },
            { role: undefined, tabindex: undefined }
        ]
    ])('with %j: %j', (props, { role, tabindex }) => {
        const attributes = rootOf(props);

        expect([attributes.role, attributes.tabindex]).toEqual([role, tabindex]);
        expect(attributes['aria-label']).toBe('Credit card ending in 8210');
    });

    it.each(['div', 'button'])('hidden by the app, as %s, is not named', (as) => {
        const attributes = rootOf({
            as,
            label: 'Your card',
            animate: 'hover',
            'aria-hidden': 'true'
        });

        expect(attributes['aria-hidden']).toBe('true');
        for (const name of ['role', 'aria-label', 'tabindex'])
            expect(attributes).not.toHaveProperty(name);
    });

    it('that is off: a class, a native state, or a link without its address', () => {
        const box = rootOf({ disabled: true });
        const button = rootOf({ disabled: true, as: 'button' });
        const link = rootOf({ disabled: true, href: '/x' });

        expect(box.class).toBe('card-credit disabled');
        expect(button.class).toBe('card-credit');
        expect(button).toHaveProperty('disabled');
        expect(link.class).toBe('card-credit');
        expect(link).not.toHaveProperty('href');
        expect(link).toMatchObject({ role: 'link', 'aria-disabled': 'true' });
        expect(link['aria-label']).toBe('Credit card ending in 8210');
    });
});

describe('a text too long for its place', () => {
    it('is squeezed from one character over', () => {
        expect(fit('ab', 2, 50)).toEqual({});
        expect(fit('abc', 2, 50)).toEqual({ textLength: 50, lengthAdjust: 'spacingAndGlyphs' });
        expect(fit('😀😀', 2, 50)).toEqual({});
    });

    it.each([
        ['.svg-label-identification', { number: 'x'.repeat(19) }, { number: 'x'.repeat(20) }, 622],
        ['.svg-label-name', { holder: 'x'.repeat(20) }, { holder: 'x'.repeat(21) }, 400],
        ['.back .st12', { holder: 'x'.repeat(20) }, { holder: 'x'.repeat(21) }, 530],
        ['.svg-value-expiration', { expiration: '10/30' }, { expiration: '10/2030' }, 112],
        [
            '.svg-label-security',
            { labels: { securityCode: 'x'.repeat(13) } },
            { labels: { securityCode: 'x'.repeat(14) } },
            182
        ]
    ])('%s', (selector, fits, tooLong, width) => {
        const room = (props: object) =>
            show('<UiCardCredit v-bind="s" />', { ...CARD, ...props })
                .get(selector)
                .attributes('textLength');

        expect(room(fits)).toBeUndefined();
        expect(room(tooLong)).toBe(String(width));
    });

    it('is an address from 33 characters on', () => {
        expect([addressRoom(32), addressRoom(33)]).toEqual([undefined, '622']);
    });
});

describe('texts that do not fit the mode', () => {
    it.each([
        [{ holder: 'Ada', expiration: '10/30' }, '`number` is missing'],
        [{ holder: 'Ada', number: '1' }, '`expiration` is missing'],
        [{ ...CARD, email: 'a@b.c' }, '`email` is drawn only with'],
        [{ mode: 'email', holder: 'Ada' }, '`mode="email"` needs `email`'],
        [{ mode: 'email', holder: 'Ada', email: 'a@b.c', number: '1' }, '`number` is not drawn'],
        [
            { mode: 'email', holder: 'Ada', email: 'a@b.c', expiration: '1' },
            '`expiration` is not drawn'
        ]
    ])('%j: %s, once', async (props, words) => {
        const warnings = collectWarnings();
        const wrapper = mount(LooseCard, { props });

        await wrapper.setProps({ holder: 'Bea' });

        expect(warnings).toEqual([expect.stringContaining(words)]);
        wrapper.unmount();
    });

    it('empty texts are given: nothing is drawn, nothing is said', () => {
        const warnings = collectWarnings();
        const wrapper = show('<UiCardCredit holder="" number="" expiration="" />');

        expect(textIn(wrapper, '.svg-label-identification')).toBe('');
        expect(warnings).toEqual([]);
    });

    it('a missing name does not throw', () => {
        expectWarning('Missing required prop: "holder"');

        const wrapper = mount(LooseCard, { props: { number: '1', expiration: '1' } });

        expect(wrapper.get('.svg-label-name').text()).toBe('');
        wrapper.unmount();
    });
});

describe('a press', () => {
    it('on a button sends the other side', async () => {
        const state = reactive({ isBack: false });
        const wrapper = show(
            '<UiCardCredit v-bind="card" as="button" v-model:flipped="s.isBack" />',
            state
        );
        const root = wrapper.get('.card-credit');

        expect(root.attributes('aria-pressed')).toBe('false');
        expect(root.classes()).toEqual(['card-credit']);

        await press(wrapper);

        expect(state.isBack).toBe(true);
        expect(root.attributes('aria-pressed')).toBe('true');
        expect(root.classes()).toEqual(['card-credit', 'animate-on-active', 'active']);

        await press(wrapper);

        expect(sentBy(wrapper)).toEqual([true, false]);
    });

    it('turns the card alone without a listener, and not when the app refuses', async () => {
        const alone = show('<UiCardCredit v-bind="card" as="button" :flipped="false" />');
        const refused = show(
            '<UiCardCredit v-bind="card" as="button" :flipped="false" @update:flipped="s.no" />',
            { no: vi.fn() }
        );

        await press(alone);
        await press(refused);

        expect(alone.get('button').attributes('aria-pressed')).toBe('true');
        expect(refused.get('button').attributes('aria-pressed')).toBe('false');
        expect(sentBy(refused)).toEqual([true]);
    });

    it.each([
        ['a button without `flipped`', 'as="button"'],
        ['a disabled button', 'as="button" disabled :flipped="false"'],
        ['a picture', ':flipped="false"'],
        ['a link', 'href="#x" :flipped="false"']
    ])('on %s sends nothing', async (_what, props) => {
        const clicked = vi.fn();
        const wrapper = show(`<UiCardCredit v-bind="card" ${props} @click="s.clicked" />`, {
            clicked
        });

        await press(wrapper);

        expect(sentBy(wrapper)).toEqual([]);
        expect(clicked).toHaveBeenCalledTimes(props.includes('disabled') ? 0 : 1);
    });

    it('leaves the app’s own click alone', async () => {
        const clicked = vi.fn();
        const wrapper = show(
            '<UiCardCredit v-bind="card" as="button" :flipped="false" @click="s.clicked" />',
            { clicked }
        );

        await press(wrapper);

        expect(clicked).toHaveBeenCalledTimes(1);
        expect(sentBy(wrapper)).toEqual([true]);
    });
});

describe('the logo and the words', () => {
    it.each([
        ['<svg />', 'credit-card-logo'],
        ['<svg class="credit-card-logo mine" />', 'credit-card-logo mine'],
        ['<img src="/x.svg" alt="" />', 'credit-card-logo']
    ])('%s gets css-ui’s class once', (logo, name) => {
        const front = show(
            `<UiCardCredit v-bind="card"><template #logo>${logo}</template></UiCardCredit>`
        ).get('.front');

        expect(front.element.children).toHaveLength(2);
        expect(front.element.firstElementChild?.getAttribute('class')).toBe(name);
    });

    it('a logo that draws nothing leaves the drawing alone', () => {
        const wrapper = show(
            '<UiCardCredit v-bind="card"><template #logo><i v-if="false" /></template></UiCardCredit>'
        );

        expect(wrapper.get('.front').element.children).toHaveLength(1);
    });

    it('each word stands for itself, and a missing one stays English', () => {
        const wrapper = show('<UiCardCredit v-bind="card" :labels="s.labels" />', {
            labels: { holder: 'titolare', valid: undefined, thru: null }
        });
        const words = wrapper.findAll('text').map((text) => text.text());

        expect(words).toEqual(
            expect.arrayContaining(['titolare', 'VALID', 'THRU', 'card number', 'expiration'])
        );
        expect(words).not.toContain('cardholder name');
    });
});

it('wakes up in silence', async () => {
    const { html, unmount } = await hydrate(() => (
        <UiCardCredit
            {...CARD}
            holder="Maximiliana Featherstonehaugh."
            animate="hover"
            vars={{ duration: '1s' }}
        />
    ));

    expect(html).toContain('xml:space="preserve"');
    expect(html).toContain('textLength="400"');
    expect(html).toContain('--card-credit-duration:1s');
    unmount();
});
