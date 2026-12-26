/**
 * @module
 * css-ui's group of countdown cards, with the script that runs it: one card for each unit of the
 * time left, in step with the clock.
 */
import {
    computed,
    defineComponent,
    type HTMLAttributes,
    onActivated,
    onDeactivated,
    onMounted,
    onUnmounted,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild,
    watch
} from 'vue';
import { useLabelCheck, useMisuseCheck } from '../../composables/index';
import {
    type CardBorder,
    type Color,
    type DateInput,
    dateToMs,
    knownLocale,
    knownVars,
    type Named,
    type NameRules,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    uiClass,
    type Vars,
    warn
} from '../../internal/index';
import {
    type CountdownTime,
    type CountdownUnit,
    countdownUnits,
    splitTime,
    toNextSecond
} from './countdown-time';
import { parts, vars } from './UiCardCountdown.options';
import { UiCardCountdownUnit } from './UiCardCountdownUnit';
import type { options as unitOptions } from './UiCardCountdownUnit.options';

/** The longest a timeout may wait, 24 days: a longer one overflows, and the browser fires it at once. */
const LONGEST_WAIT = 24 * 86_400_000;

/** Whether two times show the same units with the same numbers. */
const isSameTime = (one: CountdownTime | undefined, other: CountdownTime): boolean =>
    one !== undefined && countdownUnits.every((unit) => one[unit] === other[unit]);

/** The countdown as declared: what the API tables read. */
export const UiCardCountdownRaw = defineComponent({
    name: 'UiCardCountdown',
    props: {
        /**
         * What the time runs to: `Sale ends in`. The accessible name of the group, not drawn. Leave
         * it out only where `aria-labelledby` gives the name.
         */
        label: { type: String, default: undefined },
        /**
         * The end. `'2030-12-31'` is the start of that day in `timeZone`. Unset or `null`: dashes and
         * no timer, for a date that is still loading or for units of your own.
         */
        until: { type: [Date, String, Number] as PropType<DateInput | null>, default: undefined },
        /**
         * The units shown, always from large to small. A unit left out goes into the next smaller
         * one. The smallest is rounded up. Unset: all four.
         *
         * @docDefault all four
         */
        units: { type: Array as PropType<readonly CountdownUnit[]>, default: undefined },
        /**
         * The words under the numbers. Unset, each on its own: `Days`, `Hours`, `Minutes`,
         * `Seconds`.
         *
         * @docDefault Days, Hours, Minutes, Seconds
         */
        labels: {
            type: Object as PropType<Partial<Record<CountdownUnit, string>>>,
            default: undefined
        },
        /**
         * Language of the digits, never of the words. Unset: `en`.
         *
         * @docDefault en
         */
        locale: { type: String, default: undefined },
        /**
         * Zone of an `until` without an offset. Unset: `UTC`.
         *
         * @docDefault UTC
         */
        timeZone: { type: String, default: undefined },
        /**
         * Fill and border. `plain` reacts only with a `color`. Put on each unit it draws, not on
         * units in the slot. Unset: filled.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof unitOptions, 'variant'>>,
            default: undefined
        },
        /**
         * Blurs what is behind each unit it draws, not units in the slot. Only seen with `outlined`,
         * `plain` or `transparent`.
         */
        blurred: { type: Boolean, default: false },
        /** Depth of each unit it draws, not of units in the slot. Unset: css-ui's shadow. */
        elevation: {
            type: String as PropType<OptionValue<typeof unitOptions, 'elevation'>>,
            default: undefined
        },
        /**
         * Large corners on each unit it draws, not on units in the slot. Unset: css-ui's small ones.
         */
        shape: {
            type: String as PropType<OptionValue<typeof unitOptions, 'shape'>>,
            default: undefined
        },
        /**
         * A line on one side or on all, always, while `active`, or on hover. Give a list for several
         * sides. Put on each unit it draws, not on units in the slot. Unset: none.
         */
        border: {
            type: [Object, Array] as PropType<CardBorder | readonly CardBorder[]>,
            default: undefined
        },
        /**
         * Colour role of each unit it draws, not of units in the slot. Unset: the role of an element
         * around it, else the page's surface.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When each unit it draws reacts, not units in the slot: on hover, while `active`, or always.
         * Unset: they stay still.
         */
        animate: {
            type: String as PropType<OptionValue<typeof unitOptions, 'animate'>>,
            default: undefined
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Borders with `when: 'active'` answer to it too. Put on each unit it draws, not on units in
         * the slot.
         */
        active: { type: Boolean, default: false },
        /** The units it draws do not react. Only a look: the time goes on. */
        disabled: { type: Boolean, default: false },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. Put on
         * each unit it draws, not on units in the slot.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /** A shown number changed. Also sent for the first numbers after mount. */
        tick: (_time: CountdownTime) => true,
        /**
         * The end is reached: once for each `until`, after the last `tick`. Also sent when `until` is
         * already past at mount.
         */
        finish: () => true
    },
    slots: Object as SlotsType<{
        /**
         * Your own units, in place of all the built-in ones. `time` holds the shown units and their
         * numbers; it is missing on the server, before mount and without `until`.
         */
        default?: (scope: { time?: CountdownTime }) => VNodeChild;
    }>,
    setup(props, { emit, slots }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        /** The units asked for, in css-ui's order and each once. */
        const units = computed(() => {
            const asked = (props.units as readonly CountdownUnit[] | null) ?? countdownUnits;
            return countdownUnits.filter((unit) => asked.includes(unit));
        });

        /** The end in milliseconds: a new `Date` of the same time is no change. */
        const target = computed(() =>
            props.until === undefined || props.until === null
                ? undefined
                : dateToMs(
                      props.until,
                      { timeZone: props.timeZone ?? undefined },
                      'UiCardCountdown'
                  )
        );

        /** The numbers drawn. Not known on the server, which has no clock of the reader's. */
        const time = shallowRef<CountdownTime>();

        let timer: ReturnType<typeof setTimeout> | undefined;
        let isMounted = false;
        let isDeactivated = false;
        /** Whether this target has ended: a clock set back later does not start it again. */
        let isFinished = false;

        /** Whether nobody sees the numbers: the page is hidden, or a `KeepAlive` holds us back. */
        const isAway = (): boolean => isDeactivated || document.hidden;

        /** One timeout: to the next second, or to the end while nobody looks. */
        const schedule = (): void => {
            clearTimeout(timer);
            if (!isMounted || isFinished || target.value === undefined) return;
            const left = target.value - Date.now();
            const wait = isAway() ? Math.min(left, LONGEST_WAIT) : toNextSecond(left);
            timer = setTimeout(onTimer, wait);
        };

        /** Reads the clock and draws what changed. */
        const draw = (): void => {
            if (!isMounted) return;
            clearTimeout(timer);
            if (target.value === undefined) {
                time.value = undefined;
                return;
            }
            const left = target.value - Date.now();
            const isOver = isFinished || left <= 0;
            const next = splitTime(isOver ? 0 : left, units.value);
            if (!isSameTime(time.value, next)) {
                time.value = next;
                if (units.value.length > 0) emit('tick', next);
            }
            if (!isOver) schedule();
            else if (!isFinished) {
                isFinished = true;
                emit('finish');
            }
        };

        /** While nobody looks only the end counts. */
        const onTimer = (): void => {
            const isEnded = target.value !== undefined && target.value <= Date.now();
            if (isAway() && !isEnded) schedule();
            else draw();
        };

        /** The page or the component went away, or came back. */
        const onVisibilityChange = (): void => {
            if (isAway()) schedule();
            else draw();
        };

        // One watcher: two could run in the wrong order, and draw zeros for the new date.
        watch([target, units], ([newTarget], [oldTarget]) => {
            if (newTarget !== oldTarget) isFinished = false;
            draw();
        });

        onMounted(() => {
            isMounted = true;
            document.addEventListener('visibilitychange', onVisibilityChange);
            draw();
        });

        onDeactivated(() => {
            isDeactivated = true;
            schedule();
        });

        onActivated(() => {
            isDeactivated = false;
            onVisibilityChange();
        });

        onUnmounted(() => {
            isMounted = false;
            clearTimeout(timer);
            document.removeEventListener('visibilitychange', onVisibilityChange);
        });

        useLabelCheck(
            'UiCardCountdown',
            element,
            '`label` is empty, so a screen reader does not hear what the time runs to. Write it like "Sale ends in".'
        );

        useMisuseCheck(() => {
            if (units.value.length === 0)
                warn(
                    'UiCardCountdown',
                    '`units` is empty, so no unit is drawn. Leave it out for all four.'
                );
        });

        /** Kept between two renders: a new object would draw every unit again each second. */
        const ownVars = computed(() => knownVars(vars, props.vars));

        /** The built-in units, all with one look. */
        const drawUnits = (): VNodeChild => {
            // Read here, so that a warning names the component the app wrote, not its units.
            const locale = knownLocale(props.locale, 'UiCardCountdown');
            return units.value.map((unit) => (
                <UiCardCountdownUnit
                    key={unit}
                    unit={unit}
                    value={time.value?.[unit]}
                    label={props.labels?.[unit]}
                    locale={locale}
                    variant={props.variant}
                    blurred={props.blurred}
                    elevation={props.elevation}
                    shape={props.shape}
                    border={props.border}
                    color={props.color}
                    animate={props.animate}
                    active={props.active}
                    disabled={props.disabled}
                    vars={ownVars.value}
                />
            ));
        };

        return () => (
            <div ref={element} class={uiClass(parts.root)} role="group" aria-label={props.label}>
                {slots.default ? slots.default({ time: time.value }) : drawUnits()}
            </div>
        );
    }
});

/** css-ui's countdown: the time left to a date, one card for each unit. */
export const UiCardCountdown = UiCardCountdownRaw as unknown as PublicComponent<
    typeof UiCardCountdownRaw,
    HTMLAttributes,
    NameRules
>;

/** What `UiCardCountdown` takes beside the native attributes of its root. */
export type UiCardCountdownProps = Named<OwnProps<typeof UiCardCountdownRaw>>;
