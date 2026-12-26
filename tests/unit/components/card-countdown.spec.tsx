/**
 * `UiCardCountdown` and `UiCardCountdownUnit`: the clock, what is told to the app, and what is left
 * after unmount. That the markup equals css-ui's is `tests/contract/markup.spec.ts`; the arithmetic
 * is `card-countdown-time.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import { type Component, type ComponentPublicInstance, nextTick, ref } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
    UiCardCountdown,
    type UiCardCountdownProps,
    UiCardCountdownUnit,
    type UiCardCountdownUnitProps
} from '@guebbit/vue-ui/card-countdown';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const NOW = Date.parse('2026-12-25T12:00:00Z');

const SECOND = 1000;

const DAY = 86_400 * SECOND;

/** The countdown with a name and the given props. */
const countdown = (props: Partial<UiCardCountdownProps> = {}): VueWrapper =>
    mount(UiCardCountdown, { props: { label: 'Sale ends in', ...props } });

/** The numbers drawn, from left to right. */
const numbersOf = (wrapper: VueWrapper): string[] =>
    wrapper.findAll('.timer').map((number) => number.text());

/** Lets the clock run, and Vue draw. */
const wait = async (ms: number): Promise<void> => {
    await vi.advanceTimersByTimeAsync(ms);
    await nextTick();
};

/** Whether the page says it is hidden. */
let isHidden = false;

/** Hides or shows the page. */
const setHidden = async (hidden: boolean): Promise<void> => {
    isHidden = hidden;
    document.dispatchEvent(new Event('visibilitychange'));
    await nextTick();
};

beforeEach(() => {
    vi.useFakeTimers({
        now: NOW,
        toFake: ['Date', 'setTimeout', 'clearTimeout']
    });
    isHidden = false;
    vi.spyOn(document, 'hidden', 'get').mockImplementation(() => isHidden);
});

afterEach(() => {
    vi.useRealTimers();
});

describe('the clock', () => {
    it('counts ten seconds down, tells each number and then the end, once', async () => {
        const wrapper = countdown({ until: NOW + 10 * SECOND, units: ['seconds'] });
        await nextTick();
        expect(numbersOf(wrapper)).toEqual(['10']);

        await wait(10 * SECOND);

        expect(wrapper.emitted('tick')).toEqual(
            [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((seconds) => [{ seconds }])
        );
        expect(numbersOf(wrapper)).toEqual(['00']);
        expect(wrapper.emitted('finish')).toHaveLength(1);
        expect(vi.getTimerCount()).toBe(0);
    });

    it('tells the last number before the end', async () => {
        const told: string[] = [];
        mount(UiCardCountdown, {
            props: {
                label: 'Sale ends in',
                until: NOW + SECOND,
                units: ['seconds'],
                onTick: ({ seconds }) => told.push(`tick ${seconds}`),
                onFinish: () => told.push('finish')
            }
        });

        await wait(SECOND);

        expect(told).toEqual(['tick 1', 'tick 0', 'finish']);
    });

    it('follows the clock, also when a timeout comes late', async () => {
        const wrapper = countdown({ until: NOW + 60 * SECOND, units: ['seconds'] });

        // The computer slept for 20 seconds: the clock went on, the timeouts did not.
        vi.setSystemTime(NOW + 20 * SECOND);
        await wait(SECOND);

        expect(numbersOf(wrapper)).toEqual(['39']);
    });

    it('is silent while no shown number changes', async () => {
        const wrapper = countdown({ until: NOW + 3 * 60 * SECOND, units: ['minutes'] });

        await wait(59 * SECOND);
        expect(wrapper.emitted('tick')).toEqual([[{ minutes: 3 }]]);

        await wait(SECOND);
        expect(wrapper.emitted('tick')).toEqual([[{ minutes: 3 }], [{ minutes: 2 }]]);
    });

    it.each([
        ['nothing set', {}],
        ['variables', { vars: { padding: '1px' } }],
        [
            'a border and words',
            { border: { side: 'top', when: 'hover' }, labels: { days: 'd' } } as const
        ]
    ])('draws only the unit whose number changed, with %s', async (_, props) => {
        const drawn: (string | undefined)[] = [];
        mount(UiCardCountdown, {
            props: { label: 'x', until: NOW + 3 * DAY + 90 * SECOND, ...props },
            global: {
                mixins: [
                    {
                        updated() {
                            const { $options, $props } = this as ComponentPublicInstance<{
                                unit?: string;
                            }>;
                            if ($options.name === 'UiCardCountdownUnit') drawn.push($props.unit);
                        }
                    }
                ]
            }
        });
        await nextTick();
        drawn.length = 0;
        for (let second = 0; second < 10; second++) await wait(SECOND);

        expect(drawn).toEqual(Array.from({ length: 10 }, () => 'seconds'));
    });

    it('shows zeros and ends at once when the end is past at mount', async () => {
        const wrapper = countdown({ until: NOW - DAY });
        await nextTick();

        expect(numbersOf(wrapper)).toEqual(['00', '00', '00', '00']);
        expect(wrapper.emitted('finish')).toHaveLength(1);
        expect(vi.getTimerCount()).toBe(0);
    });

    it('stays at the end when the clock is set back', async () => {
        const wrapper = countdown({ until: NOW + SECOND, units: ['seconds'] });
        await wait(SECOND);

        vi.setSystemTime(NOW - 60 * SECOND);
        await setHidden(true);
        await setHidden(false);

        expect(numbersOf(wrapper)).toEqual(['00']);
        expect(wrapper.emitted('finish')).toHaveLength(1);
        expect(vi.getTimerCount()).toBe(0);
    });

    it('runs two countdowns by themselves', async () => {
        const finish = vi.fn();
        const short = mount(UiCardCountdown, {
            props: { label: 'A', until: NOW + 2 * SECOND, units: ['seconds'], onFinish: finish }
        });
        const long = countdown({ until: NOW + 9 * SECOND, units: ['seconds'] });

        await wait(2 * SECOND);
        short.unmount();
        await wait(SECOND);

        expect(finish).toHaveBeenCalledTimes(1);
        expect(numbersOf(long)).toEqual(['06']);
    });
});

describe('a changed prop', () => {
    it('starts again for a new end, and ends again', async () => {
        const wrapper = countdown({ until: NOW + SECOND, units: ['seconds'] });
        await wait(SECOND);

        await wrapper.setProps({ until: NOW + 6 * SECOND });
        expect(numbersOf(wrapper)).toEqual(['05']);

        await wait(5 * SECOND);
        expect(wrapper.emitted('finish')).toHaveLength(2);

        await wrapper.setProps({ until: NOW });
        expect(wrapper.emitted('finish')).toHaveLength(3);
    });

    it('draws no zeros when the end and the units change together after the end', async () => {
        const wrapper = countdown({ until: NOW });
        await nextTick();

        await wrapper.setProps({ until: NOW + 5 * SECOND, units: ['minutes', 'seconds'] });

        expect(wrapper.emitted('tick')?.slice(1)).toEqual([[{ minutes: 0, seconds: 5 }]]);
        expect(numbersOf(wrapper)).toEqual(['00', '05']);
    });

    it('does not end twice when the units change after the end', async () => {
        const wrapper = countdown({ until: NOW });
        await nextTick();

        await wrapper.setProps({ units: ['hours'] });

        expect(numbersOf(wrapper)).toEqual(['00']);
        expect(wrapper.emitted('finish')).toHaveLength(1);
    });

    it('takes a new `Date` of the same time for no change', async () => {
        const wrapper = countdown({ until: new Date(NOW), units: ['seconds'] });
        await nextTick();

        await wrapper.setProps({ until: new Date(NOW) });

        expect(wrapper.emitted('tick')).toHaveLength(1);
        expect(wrapper.emitted('finish')).toHaveLength(1);
    });

    it('goes back to dashes when the end is taken away', async () => {
        const wrapper = countdown({ until: NOW + DAY, units: ['hours'] });
        await nextTick();
        expect(numbersOf(wrapper)).toEqual(['24']);

        await wrapper.setProps({ until: null });

        expect(numbersOf(wrapper)).toEqual(['––']);
        expect(vi.getTimerCount()).toBe(0);
    });
});

describe('while nobody looks', () => {
    it('is silent on a hidden page, and right at once on return', async () => {
        const wrapper = countdown({ until: NOW + 60 * SECOND, units: ['seconds'] });
        await setHidden(true);

        await wait(30 * SECOND);
        expect(numbersOf(wrapper)).toEqual(['60']);
        expect(wrapper.emitted('tick')).toHaveLength(1);

        await setHidden(false);
        expect(numbersOf(wrapper)).toEqual(['30']);
        expect(wrapper.emitted('tick')).toHaveLength(2);

        await wait(SECOND);
        expect(numbersOf(wrapper)).toEqual(['29']);
    });

    it('still tells the end, also one 40 days away', async () => {
        const wrapper = countdown({ until: NOW + 40 * DAY });
        await setHidden(true);

        await wait(40 * DAY - 1);
        expect(wrapper.emitted('finish')).toBeUndefined();
        expect(wrapper.emitted('tick')).toHaveLength(1);

        await wait(1);
        expect(wrapper.emitted('finish')).toHaveLength(1);
        expect(numbersOf(wrapper)).toEqual(['00', '00', '00', '00']);
    });

    it('draws once when it is mounted on a hidden page', async () => {
        isHidden = true;
        const wrapper = countdown({ until: NOW + 60 * SECOND, units: ['seconds'] });

        await wait(10 * SECOND);

        expect(numbersOf(wrapper)).toEqual(['60']);
        expect(wrapper.emitted('tick')).toHaveLength(1);
    });

    it('waits in a `KeepAlive`, and is right when it comes back', async () => {
        const isShown = ref(true);
        const tick = vi.fn();
        const page: Component = {
            components: { UiCardCountdown },
            setup: () => ({ isShown, tick, until: NOW + 60 * SECOND }),
            template: `<KeepAlive><UiCardCountdown v-if="isShown" label="Sale ends in" :until="until" :units="['seconds']" @tick="tick" /></KeepAlive>`
        };
        const wrapper = mount(page);
        isShown.value = false;
        await nextTick();

        await wait(20 * SECOND);
        expect(tick).toHaveBeenCalledTimes(1);

        isShown.value = true;
        await nextTick();
        await nextTick();
        expect(wrapper.get('.timer').text()).toBe('40');
        expect(tick).toHaveBeenCalledTimes(2);
    });
});

/** The listeners for a hidden page a spy on `document` saw. */
const visibilityCalls = (spy: { mock: { calls: unknown[][] } }): unknown[] =>
    spy.mock.calls.filter(([type]) => type === 'visibilitychange').map(([, listener]) => listener);

describe('after unmount', () => {
    it.each([
        ['at once', 0, 1],
        ['while it runs', 3 * SECOND, 4]
    ])('leaves no timer and no listener %s', async (_, ms, ticks) => {
        const added = vi.spyOn(document, 'addEventListener');
        const removed = vi.spyOn(document, 'removeEventListener');
        const tick = vi.fn();
        const finish = vi.fn();
        const wrapper = mount(UiCardCountdown, {
            props: {
                label: 'Sale ends in',
                until: NOW + 10 * SECOND,
                units: ['seconds'],
                onTick: tick,
                onFinish: finish
            }
        });
        await wait(ms);

        wrapper.unmount();
        expect(vi.getTimerCount()).toBe(0);
        await setHidden(true);
        await setHidden(false);
        await wait(20 * SECOND);

        expect(vi.getTimerCount()).toBe(0);
        expect(visibilityCalls(added)).toHaveLength(1);
        expect(visibilityCalls(removed)).toEqual(visibilityCalls(added));
        expect(tick).toHaveBeenCalledTimes(ticks);
        expect(finish).not.toHaveBeenCalled();
    });
});

describe('what it draws', () => {
    it('is a named group, with the attributes of the app', () => {
        const wrapper = mount(UiCardCountdown, {
            props: { label: 'Sale ends in' },
            attrs: { id: 'sale', class: 'mine', style: 'gap: 4px' }
        });

        expect(wrapper.attributes()).toEqual({
            id: 'sale',
            class: 'card-countdown-group mine',
            style: 'gap: 4px;',
            role: 'group',
            'aria-label': 'Sale ends in'
        });
    });

    it('sorts the units and draws each once', async () => {
        const wrapper = countdown({ until: NOW + DAY, units: ['seconds', 'days', 'seconds'] });
        await nextTick();

        expect(wrapper.findAll('time').map((unit) => unit.text())).toEqual(['01Days', '00Seconds']);
    });

    it('puts the look, the words and the language on each of its units, not on the group', async () => {
        const wrapper = countdown({
            until: NOW + DAY,
            units: ['days', 'hours'],
            labels: { days: 'أيام' },
            locale: 'ar-EG',
            variant: 'outlined',
            color: 'primary',
            vars: { 'min-width': '5em' }
        });
        await nextTick();

        const units = wrapper.findAll('time');
        expect(units).toHaveLength(2);
        for (const unit of units) {
            expect(unit.classes()).toEqual(['card-countdown', 'card-outlined', 'use-primary']);
            expect(unit.attributes('style')).toBe('--card-countdown-min-width: 5em;');
        }
        expect(units.map((unit) => unit.text())).toEqual(['٠١أيام', '٠٠Hours']);
        expect(units[0].attributes('datetime')).toBe('P1D');
        expect(wrapper.attributes('style')).toBeUndefined();
    });

    it('reads a day and a clock time in `timeZone`', async () => {
        const inUtc = countdown({ until: '2026-12-26', units: ['hours'] });
        const inRome = countdown({
            until: '2026-12-26',
            units: ['hours'],
            timeZone: 'Europe/Rome'
        });
        await nextTick();

        expect(numbersOf(inUtc)).toEqual(['12']);
        expect(numbersOf(inRome)).toEqual(['11']);
    });

    it('gives the slot the time, and puts no look on units there', async () => {
        const seen: unknown[] = [];
        const wrapper = mount(UiCardCountdown, {
            props: {
                label: 'Sale ends in',
                until: NOW + 2 * DAY,
                units: ['days'],
                shape: 'rounded'
            },
            slots: {
                default: ({ time }: { time?: { days?: number } }) => {
                    seen.push(time);
                    return <UiCardCountdownUnit unit="days" value={time?.days} />;
                }
            }
        });
        await nextTick();

        expect(seen).toEqual([undefined, { days: 2 }]);
        expect(wrapper.findAll('time')).toHaveLength(1);
        expect(wrapper.get('time').classes()).toEqual(['card-countdown']);
    });

    it('draws nothing of its own beside a slot that draws nothing', () => {
        const page: Component = {
            components: { UiCardCountdown },
            template: `<UiCardCountdown v-slot="{ time }" label="Sale ends in"><p v-if="time" /></UiCardCountdown>`
        };
        const wrapper = mount(page);

        expect(wrapper.find('time').exists()).toBe(false);
    });

    it('has no number on the server, and wakes up without a mismatch', async () => {
        const { html, place, unmount } = await hydrate({
            render: () => <UiCardCountdown label="Sale ends in" until={NOW + DAY} />
        });

        expect(html).not.toContain('datetime');
        expect(html.match(/––/g)).toHaveLength(4);
        expect([...place.querySelectorAll('.timer')].map((one) => one.textContent)).toEqual([
            '01',
            '00',
            '00',
            '00'
        ]);
        unmount();
    });
});

describe('what it warns about', () => {
    it('an end nobody can read, once, and draws dashes', async () => {
        const warnings = collectWarnings();
        const wrapper = countdown({ until: 'soon', units: ['hours'] });
        await wrapper.setProps({ color: 'primary' });

        expect(numbersOf(wrapper)).toEqual(['––']);
        expect(warnings).toEqual([
            expect.stringContaining('UiCardCountdown: cannot read the date "soon"')
        ]);
        expect(vi.getTimerCount()).toBe(0);
    });

    it('no units, and still tells the end', async () => {
        const warnings = collectWarnings();
        const wrapper = countdown({ until: NOW + SECOND, units: [] });

        await wait(SECOND);

        expect(wrapper.find('time').exists()).toBe(false);
        expect(warnings).toEqual([expect.stringContaining('`units` is empty')]);
        expect(wrapper.emitted('tick')).toBeUndefined();
        expect(wrapper.emitted('finish')).toHaveLength(1);
    });

    it('a language nobody knows, by the name of what the app wrote', () => {
        const warnings = collectWarnings();
        countdown({ until: NOW + DAY, locale: 'en_US' });

        expect(warnings).toEqual([
            expect.stringContaining('UiCardCountdown: unknown locale "en_US"')
        ]);

        unitOf({ unit: 'hours', value: 2, locale: 'en_US' });

        expect(warnings.slice(1)).toEqual([
            expect.stringContaining('UiCardCountdownUnit: unknown locale "en_US"')
        ]);
    });

    it('a blank name', () => {
        const warnings = collectWarnings();
        countdown({ label: ' ' });

        expect(warnings).toEqual([expect.stringContaining('`label` is empty')]);
    });

    it('nothing for a date that is still loading', () => {
        const warnings = collectWarnings();
        countdown({ until: null });
        countdown();

        expect(warnings).toEqual([]);
    });
});

/** One unit by itself. */
const unitOf = (props: UiCardCountdownUnitProps): VueWrapper =>
    mount(UiCardCountdownUnit, { props });

describe('one unit', () => {
    it.each([
        ['days', 2, 'P2D', '02', 'Days'],
        ['hours', 10, 'PT10H', '10', 'Hours'],
        ['minutes', 45, 'PT45M', '45', 'Minutes'],
        ['seconds', 0, 'PT0S', '00', 'Seconds'],
        ['days', 1234, 'P1234D', '1234', 'Days']
    ] as const)('%s with %i is %s', (unit, value, datetime, number, word) => {
        const wrapper = unitOf({ unit, value });

        expect(wrapper.attributes('datetime')).toBe(datetime);
        expect(wrapper.findAll('span').map((part) => part.text())).toEqual([number, word]);
    });

    it('without a number has dashes and no duration, and says nothing', () => {
        const warnings = collectWarnings();
        const wrapper = unitOf({ unit: 'hours' });

        expect(wrapper.html({ raw: true })).toBe(
            '<time class="card-countdown"><span class="timer">––</span><span>Hours</span></time>'
        );
        expect(warnings).toEqual([]);
    });

    it.each([-1, 1.5, NaN, Infinity])('refuses %d', (value) => {
        const warnings = collectWarnings();
        const wrapper = unitOf({ unit: 'hours', value });

        expect(wrapper.get('.timer').text()).toBe('––');
        expect(wrapper.attributes('datetime')).toBeUndefined();
        expect(warnings).toEqual([expect.stringContaining(`\`value\` is ${value}`)]);
    });

    it('takes a border as one and as a list, and variables beside the style of the app', () => {
        const wrapper = mount(UiCardCountdownUnit, {
            props: {
                unit: 'hours',
                border: [{ side: 'top', when: 'always' }, { when: 'hover' }],
                vars: { 'min-width': '5em' }
            },
            attrs: { style: 'color: red' }
        });

        expect(wrapper.classes()).toEqual([
            'card-countdown',
            'border-top-active',
            'border-on-hover'
        ]);
        expect(wrapper.attributes('style')).toBe('--card-countdown-min-width: 5em; color: red;');
        expect(unitOf({ unit: 'hours', border: { when: 'active' } }).classes()).toContain(
            'border-on-active'
        );
    });
});
