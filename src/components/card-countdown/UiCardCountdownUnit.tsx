/**
 * @module
 * css-ui's card for one unit of a countdown: a large number over its word, in one `<time>`.
 */
import { defineComponent, type HTMLAttributes, type PropType, shallowRef } from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    borderKeys,
    type CardBorder,
    type Color,
    formatNumber,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { type CountdownUnit, unitNames } from './countdown-time';
import { options, parts, vars } from './UiCardCountdownUnit.options';

/** What stands in the place of a number that is not known: a sign, the same in every language. */
const NO_NUMBER = '––';

/** What stands before and after the number in `datetime`, a duration of ISO 8601. */
const DURATION: Record<CountdownUnit, readonly [before: string, after: string]> = {
    days: ['P', 'D'],
    hours: ['PT', 'H'],
    minutes: ['PT', 'M'],
    seconds: ['PT', 'S']
};

/** Whether a unit can show it: whole, and zero or more. */
const isCount = (value: unknown): value is number =>
    Number.isSafeInteger(value) && Number(value) >= 0;

/** The unit as declared: what the API tables read. */
export const UiCardCountdownUnitRaw = defineComponent({
    name: 'UiCardCountdownUnit',
    props: {
        /**
         * Which unit it is. It gives the machine-readable duration and the word.
         *
         * @docGroup content
         */
        unit: { type: String as PropType<CountdownUnit>, required: true },
        /**
         * The number: whole, 0 or more. At least two digits are drawn. Unset: two dashes.
         *
         * @docDefault ––
         * @docGroup content
         */
        value: { type: Number, default: undefined },
        /**
         * The word under the number. Unset: the English name of `unit`.
         *
         * @docDefault Days, Hours, Minutes, Seconds
         */
        label: { type: String, default: undefined },
        /**
         * Language of the digits. Unset: `en`.
         *
         * @docDefault en
         */
        locale: { type: String, default: undefined },
        /**
         * Fill and border. `plain` reacts only with a `color`. Unset: filled.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /** Blurs what is behind. Only seen with `outlined`, `plain` or `transparent`. */
        blurred: { type: Boolean, default: false },
        /** Depth. Unset: css-ui's shadow. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** Large corners. Unset: css-ui's small ones. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /**
         * A line on one side or on all, always, while `active`, or on hover. Give a list for several
         * sides. Unset: none.
         */
        border: {
            type: [Object, Array] as PropType<CardBorder | readonly CardBorder[]>,
            default: undefined
        },
        /** Colour role. Unset: the role of an element around it, else the page's surface. */
        color: { type: String as PropType<Color>, default: undefined },
        /** When it reacts: on hover, while `active`, or always. Unset: it stays still. */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Borders with `when: 'active'` answer to it too.
         */
        active: { type: Boolean, default: false },
        /** It does not react. Only a look. */
        disabled: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiCardCountdownUnit', element, () => props.color);

        useMisuseCheck(() => {
            const value = props.value as number | null | undefined;
            if (value !== undefined && value !== null && !isCount(value))
                warn(
                    'UiCardCountdownUnit',
                    `\`value\` is ${String(value)}, so two dashes are drawn. Give a whole number, 0 or more.`
                );
        });

        /** The duration for machines, from the number itself: `PT10H`. */
        const drawDuration = (value: number): { datetime?: string } => {
            const around = DURATION[props.unit] as (typeof DURATION)[CountdownUnit] | undefined;
            return around ? { datetime: around.join(String(value)) } : {};
        };

        return () => {
            const { value } = props;
            const isKnown = isCount(value);
            return (
                <time
                    {...(isKnown && drawDuration(value))}
                    {...varStyle(vars, props.vars)}
                    ref={element}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, { ...props, border: borderKeys(props.border) }),
                        roleClass(props.color)
                    )}
                >
                    <span class={uiClass(parts.timer)}>
                        {isKnown
                            ? formatNumber(
                                  value,
                                  {
                                      locale: props.locale ?? undefined,
                                      minimumIntegerDigits: 2,
                                      useGrouping: false
                                  },
                                  'UiCardCountdownUnit'
                              )
                            : NO_NUMBER}
                    </span>
                    <span>{props.label ?? unitNames[props.unit]}</span>
                </time>
            );
        };
    }
});

/** One unit of css-ui's countdown, for units drawn by hand. */
export const UiCardCountdownUnit = UiCardCountdownUnitRaw as unknown as PublicComponent<
    typeof UiCardCountdownUnitRaw,
    HTMLAttributes
>;

/** What `UiCardCountdownUnit` takes beside the native attributes of its root. */
export type UiCardCountdownUnitProps = OwnProps<typeof UiCardCountdownUnitRaw>;
