/**
 * @module
 * css-ui's ring in one element: it fills up to a value, or turns while nobody knows the value.
 */
import { defineComponent, type HTMLAttributes, mergeProps, type PropType, shallowRef } from 'vue';
import { useColorCheck, useLabelCheck } from '../../composables/index';
import {
    type Color,
    type Named,
    type NameRules,
    optionClasses,
    type OptionValue,
    type OwnProps,
    progressState,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    UNNAMED_PROGRESS,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, ownVars, parts, vars } from './UiProgressCircularCss.options';

/** The component as declared: what the API tables read. */
export const UiProgressCircularCssRaw = defineComponent({
    name: 'UiProgressCircularCss',
    props: {
        /**
         * How much is done, from 0 to 100. Drawn and read as a whole number; 100 only when it is
         * really reached. Unset or `null`: nobody knows, and the ring turns.
         *
         * @docDefault unknown
         * @docGroup content
         */
        value: { type: Number as PropType<number | null>, default: undefined },
        /**
         * What is measured, for screen readers: `Upload`. It is not drawn. Leave it out only where
         * `aria-labelledby` gives the name.
         */
        label: { type: String, default: undefined },
        /**
         * The middle of the ring. `numberless`: empty. `simplified`: a full disc, filled like a pie,
         * without a number. Unset: `number`, the percentage. A turning ring never has a number.
         *
         * @docDefault number
         */
        display: {
            type: String as PropType<OptionValue<typeof options, 'display'>>,
            default: undefined
        },
        /**
         * When the active colours show: `hover` while the pointer is over the ring, never on a touch
         * screen; `active` while `active` is set; `always` and `once` at all times. A turning ring
         * turns only then, with `once` a single turn. Unset: the normal colours, and a turning ring
         * turns without end.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         */
        active: { type: Boolean, default: false },
        /** Faded; a turning ring stands still. Only a look: say "paused" in `label`. */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the part done. Unset: the role of an element around it, else the page's
         * text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiProgressCircularCss', element, () => props.color);

        useLabelCheck('UiProgressCircularCss', element, UNNAMED_PROGRESS);

        return () => {
            const { value, attrs } = progressState(
                'UiProgressCircularCss',
                props.value,
                props.label
            );
            return (
                <div
                    {...attrs}
                    {...mergeProps(varStyle(vars, props.vars), varStyle(ownVars, { value }))}
                    ref={element}
                    class={uiClass(
                        parts.root,
                        value === undefined && parts.unknown,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                />
            );
        };
    }
});

/** css-ui's progress ring of one element. */
export const UiProgressCircularCss = UiProgressCircularCssRaw as unknown as PublicComponent<
    typeof UiProgressCircularCssRaw,
    HTMLAttributes,
    NameRules
>;

/** What `UiProgressCircularCss` takes beside the native attributes of its root. */
export type UiProgressCircularCssProps = Named<OwnProps<typeof UiProgressCircularCssRaw>>;
