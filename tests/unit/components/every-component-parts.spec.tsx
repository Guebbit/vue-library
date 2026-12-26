/**
 * What an app puts in a slot keeps its state while other parts of the same component come and go,
 * in every component the package exports. Data that loads fills several parts at once, and Vue then
 * takes one empty place for another unless each place has a key (`inPlaces`).
 *
 * Every pair of parts changes together: both come, both go, one comes as the other goes. In every
 * other slot stands a field. It must be the same element afterwards, and must never have left the
 * page in between: an element that is moved loses its focus.
 */
import { mount } from '@vue/test-utils';
import { type Component, h, nextTick, shallowReactive, type VNodeChild } from 'vue';
import { describe, expect, it } from 'vitest';
import * as library from '@guebbit/vue-ui';
import type { Controls } from '../../../docs/examples/types';
import type { ApiFile } from '../../../scripts/docs/api/types';
import { inPlaces } from '../../../src/internal/slot-class';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

/** The playground's settings: values a component can start with. */
const controls = Object.assign(
    {},
    ...Object.values(
        import.meta.glob<Controls>('/docs/examples/*/controls.ts', {
            import: 'default',
            eager: true
        })
    )
) as Controls;

const api = Object.values(
    import.meta.glob<ApiFile>('/docs/generated/api/*.json', { import: 'default', eager: true })
).flatMap(({ components }) => components);

/** Text props that draw nothing of their own. */
const NOT_DRAWN = new Set([
    'accept',
    'form',
    'height',
    'href',
    'id',
    'locale',
    'modelValue',
    'name',
    'timeZone',
    'value'
]);

/** Values of the props that draw a part and are no text. */
const DRAWN: Record<string, unknown> = {
    image: { src: '/a.png', alt: 'a' },
    background: { src: '/b.png', alt: '' },
    activeImage: { src: '/c.png', alt: '' },
    spineImage: { src: '/d.png', alt: '' },
    avatar: { src: '/e.png', alt: '' },
    details: [{ label: 'Gate', value: '12' }],
    stubDetails: [{ label: 'Seat', value: '4' }],
    features: ['One', 'Two'],
    date: '2026-03-14',
    route: { from: { code: 'MIL' }, to: { code: 'ROM' } },
    barcode: true,
    noClose: true,
    iframe: { src: 'about:blank', title: 'a page' }
};

/** Props without which a slot has no place. */
const NEEDED: Record<string, Record<string, unknown>> = {
    UiCard: { alert: 'top' },
    UiCardPricing: { price: 12 }
};

/**
 * Slots that move to another place of css-ui's markup when one of these parts comes or goes: there
 * the field is made anew. By component and slot.
 */
const REBUILDS: Partial<Record<string, readonly string[]>> = {
    // It stands beside the icon, and above the title once there is no icon or a header of the app.
    'UiCardGlow overline': ['header', 'icon']
};

/** One component, its parts, and what it always gets. */
interface Subject {
    name: string;
    component: Component;
    slots: string[];
    props: Record<string, unknown>;
    fixed: Record<string, unknown>;
}

const subjects = api.flatMap(({ name, slots, props }): Subject[] => {
    const component = asStub<Record<string, Component | undefined>>(library)[name];
    const names = slots.map((slot) => slot.name);
    if (!component || names.length === 0) return [];
    const start = { ...controls[name].initial, ...NEEDED[name] };
    const drawn = Object.fromEntries(
        props
            .filter((prop) => !prop.required && !(prop.name in (NEEDED[name] ?? {})))
            .flatMap((prop): [string, unknown][] => {
                if (prop.name in DRAWN) return [[prop.name, DRAWN[prop.name]]];
                const isDrawn = prop.kind === 'text' && !NOT_DRAWN.has(prop.name);
                return isDrawn ? [[prop.name, start[prop.name] ?? 'Words']] : [];
            })
    );
    return [
        {
            name,
            component,
            slots: names,
            props: drawn,
            fixed: Object.fromEntries(Object.entries(start).filter(([prop]) => !(prop in drawn)))
        }
    ];
});

/** The field an app has in a slot. */
const field = (slot: string): VNodeChild => h('input', { 'data-slot': slot });

/** Both states of a pair, before and after. */
const CHANGES = [
    [
        [false, false],
        [true, true]
    ],
    [
        [true, true],
        [false, false]
    ],
    [
        [true, false],
        [false, true]
    ],
    [
        [false, true],
        [true, false]
    ]
] as const;

/** Mounts a component whose parts can be switched, and says which fields a change costs. */
const watchParts = ({ component, slots, props, fixed }: Subject) => {
    const shown = shallowReactive<Record<string, boolean>>({});
    const wrapper = mount(
        () =>
            h(
                component,
                {
                    ...fixed,
                    ...Object.fromEntries(
                        Object.entries(props).filter(([prop]) => shown[`:${prop}`])
                    )
                },
                Object.fromEntries(
                    slots.filter((slot) => shown[slot]).map((slot) => [slot, () => [field(slot)]])
                )
            ),
        { attachTo: document.body }
    );
    const fields = () => [...document.querySelectorAll<HTMLInputElement>('input[data-slot]')];
    /** What has left its place, if only to stand elsewhere. */
    let removed: Node[] = [];
    /** How many fields were compared so far. */
    let judged = 0;
    const note = (records: MutationRecord[]): void => {
        for (const { removedNodes } of records) removed.push(...removedNodes);
    };
    const observer = new MutationObserver(note);
    observer.observe(document.body, { childList: true, subtree: true });
    /** Shows these parts and no others. */
    const show = async (parts: ReadonlySet<string>): Promise<void> => {
        for (const part of [...slots, ...Object.keys(props).map((prop) => `:${prop}`)])
            shown[part] = parts.has(part);
        await nextTick();
    };
    return {
        show,
        /** Goes from one set of parts to another; gives the slots that are in both and lost a field. */
        change: async (before: ReadonlySet<string>, after: ReadonlySet<string>) => {
            await show(before);
            const old = fields().map((element) => [element, element.dataset.slot!] as const);
            note(observer.takeRecords());
            removed = [];
            await show(after);
            note(observer.takeRecords());
            const now = new Set(fields());
            const drawn = new Set([...now].map((element) => element.dataset.slot));
            const kept = old.filter(([, slot]) => after.has(slot) && drawn.has(slot));
            judged += kept.length;
            return kept
                .filter(
                    ([element, slot]) =>
                        element.dataset.slot !== slot ||
                        !now.has(element) ||
                        removed.some((node) => node.contains(element))
                )
                .map(([, slot]) => slot);
        },
        judged: () => judged,
        end: () => {
            observer.disconnect();
            wrapper.unmount();
        }
    };
};

/** A pair of parts, and what else is there while it changes. */
interface Pair {
    one: string;
    two: string;
    others: readonly string[];
}

/** Every pair of a component: with all its other parts there, then with each other slot alone. */
const pairsOf = ({ slots, props }: Subject): Pair[] => {
    const parts = [...slots, ...Object.keys(props).map((prop) => `:${prop}`)];
    const pairs = parts.flatMap((one, index) =>
        parts.slice(index + 1).map((two) => ({ one, two }))
    );
    return pairs.flatMap(({ one, two }) => {
        const others = parts.filter((part) => part !== one && part !== two);
        const alone = slots.filter((slot) => others.includes(slot)).map((slot) => [slot]);
        return [others, ...alone].map((present) => ({ one, two, others: present }));
    });
};

/** The parts that are there: the others, and of the pair what the state says. */
const partsIn = ({ one, two, others }: Pair, [hasOne, hasTwo]: readonly [boolean, boolean]) =>
    new Set([...others, ...(hasOne ? [one] : []), ...(hasTwo ? [two] : [])]);

/** Those with a slot beside a pair of other parts. With fewer than three parts there is no such slot. */
const crowded = subjects.filter(({ slots, props }) => slots.length + Object.keys(props).length > 2);

describe('a field in a slot stays while two other parts come and go together', () => {
    it.each(crowded)('$name', async (subject) => {
        collectWarnings();
        const { change, judged, end } = watchParts(subject);
        const lost = new Set<string>();
        const steps = pairsOf(subject).flatMap((pair) =>
            CHANGES.map(([before, after]) => ({ pair, before, after }))
        );
        for (const { pair, before, after } of steps)
            for (const slot of await change(partsIn(pair, before), partsIn(pair, after)))
                if (
                    !REBUILDS[`${subject.name} ${slot}`]?.some(
                        (part) => part === pair.one || part === pair.two
                    )
                )
                    lost.add(`${slot}: ${pair.one} and ${pair.two}`);
        end();

        expect([...lost]).toEqual([]);
        expect(judged()).toBeGreaterThan(0);
    });

    it('is asked of every component with three parts or more', () => {
        expect(crowded.length).toBeGreaterThan(50);
    });
});

/** Two places before the slot `end`, with or without keys. */
const drawBare =
    (hasKeys: boolean) =>
    (
        props: { title?: string },
        { slots }: { slots: Record<string, (() => VNodeChild) | undefined> }
    ): VNodeChild => {
        const parts = [props.title && h('b', props.title), slots.default?.(), slots.end?.()];
        return h('div', hasKeys ? inPlaces(parts) : parts);
    };

it.each([
    { hasKeys: false, lost: ['default'] },
    { hasKeys: true, lost: [] }
])('with keys ($hasKeys) the spec finds lost: $lost', async ({ hasKeys, lost }) => {
    const { change, end } = watchParts({
        name: 'Made up',
        component: Object.assign(drawBare(hasKeys), { props: ['title'] }) as Component,
        slots: ['default', 'end'],
        props: { title: 'Words' },
        fixed: {}
    });
    const found = await change(new Set(['default', 'end']), new Set(['default', ':title']));
    end();

    expect(found).toEqual(lost);
});
