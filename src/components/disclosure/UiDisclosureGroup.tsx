/**
 * @module
 * css-ui's disclosure group: rows that belong together, of which one at most is open. The rows
 * share a native `name`, and the browser closes the other one.
 */
import {
    computed,
    defineComponent,
    type HTMLAttributes,
    type PropType,
    provide,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useMisuseCheck, useUiId } from '../../composables/index';
import {
    type Color,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { disclosureGroupKey } from './disclosure-group-context';
import type { options as rowOptions } from './UiDisclosure.options';
import { parts, vars } from './UiDisclosureGroup.options';

/** The group as declared: what the API tables read. */
export const UiDisclosureGroupRaw = defineComponent({
    name: 'UiDisclosureGroup',
    props: {
        /** Several rows can be open. Unset: opening one closes the other. */
        multiple: { type: Boolean, default: false },
        /**
         * The native `name` the rows share. Unset: the group makes one. Set it only if the same
         * group is spread over several places. Not used with `multiple`.
         */
        name: { type: String, default: undefined },
        /** Fill and border of its rows. A row's own wins. Unset: each row's own. */
        variant: {
            type: String as PropType<OptionValue<typeof rowOptions, 'variant'>>,
            default: undefined
        },
        /** The sign of its rows. A row's own wins. Unset: each row's own. */
        sign: {
            type: String as PropType<OptionValue<typeof rowOptions, 'sign'>>,
            default: undefined
        },
        /**
         * What its title rows answer to, one word or a list. A row's own wins. Unset: each row's
         * own.
         */
        animate: {
            type: [String, Array] as PropType<
                | OptionValue<typeof rowOptions, 'animate'>
                | readonly OptionValue<typeof rowOptions, 'animate'>[]
            >,
            default: undefined
        },
        /** Colour role of its rows. A row's own wins. Unset: each row's own. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. Here
         * only the corner of the whole group.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The `UiDisclosure` rows, directly. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const sharedName = useUiId(() => props.name);

        /**
         * How many rows this one drawing of the page starts open. Rows that come one after the other
         * are no fault: the browser closes the one before.
         */
        let startedOpen = 0;

        provide(disclosureGroupKey, {
            look: props,
            name: computed(() => (props.multiple ? undefined : sharedName.value)),
            startedOpen: () => {
                startedOpen += 1;
                // By itself, not at the check: rows deeper in the page come without the group.
                queueMicrotask(() => {
                    startedOpen = 0;
                });
            }
        });

        useMisuseCheck(() => {
            if (startedOpen > 1 && !props.multiple)
                warn(
                    'UiDisclosureGroup',
                    'two rows start open: without `multiple` the browser keeps one at most.'
                );
            if (props.multiple && (props.name ?? undefined) !== undefined)
                warn('UiDisclosureGroup', '`name` is not used with `multiple`: leave one out.');
        });

        return () => (
            <div class={uiClass(parts.root)} {...varStyle(vars, props.vars)}>
                {slots.default?.()}
            </div>
        );
    }
});

/** css-ui's disclosure group: one row open at a time, or several with `multiple`. */
export const UiDisclosureGroup = UiDisclosureGroupRaw as unknown as PublicComponent<
    typeof UiDisclosureGroupRaw,
    HTMLAttributes
>;

/** What `UiDisclosureGroup` takes beside the native attributes of a `<div>`. */
export type UiDisclosureGroupProps = OwnProps<typeof UiDisclosureGroupRaw>;
