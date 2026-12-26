/**
 * @module
 * css-ui's button group: two to four `UiButton`s that belong together, of which one, several or
 * none are pressed. The group holds the value; each button asks it, with nothing drawn between them.
 */
import {
    computed,
    defineComponent,
    type HTMLAttributes,
    type PropType,
    provide,
    shallowRef,
    type SlotsType,
    useModel,
    type VNodeChild
} from 'vue';
import type { UiButtonGroupProps } from '../../generated/props';
import { useLabelCheck, useMisuseCheck } from '../../composables/index';
import {
    type ChoiceValue,
    type GenericInstance,
    type Held,
    type Listener,
    type Nameable,
    type Named,
    type NameRules,
    type OptionValue,
    type OwnProps,
    type PublicProps,
    type Sent,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { buttonGroupKey } from './button-group-context';
import type { options as buttonOptions } from './UiButton.options';
import { parts, vars } from './UiButtonGroup.options';

/** What the group holds, before the cast gives it the app's own type. */
type AnyHeld = ChoiceValue | readonly ChoiceValue[] | null;

/** The group as declared: what the API tables read. */
export const UiButtonGroupRaw = defineComponent({
    name: 'UiButtonGroup',
    props: {
        /**
         * The accessible name of the group. Leave it out only where `aria-labelledby` gives the name.
         */
        label: { type: String, default: undefined },
        /**
         * The `value` of the pressed button, a list with `multiple`. `null`: none. Unset: the group
         * keeps it itself.
         *
         * @docType T | null, or T[] with multiple
         */
        modelValue: { type: [String, Number, Array] as PropType<AnyHeld>, default: undefined },
        /**
         * Several buttons can be pressed; the value is a list.
         *
         * @docType boolean
         */
        multiple: { type: Boolean, default: false },
        /** Fill and border of its buttons. A button's own wins. Unset: each button's own. */
        variant: {
            type: String as PropType<OptionValue<typeof buttonOptions, 'variant'>>,
            default: undefined
        },
        /** Size of its buttons. A button's own wins. Unset: each button's own. */
        size: {
            type: String as PropType<OptionValue<typeof buttonOptions, 'size'>>,
            default: undefined
        },
        /** What makes its buttons react. A button's own wins. Unset: each button's own. */
        animate: {
            type: String as PropType<OptionValue<typeof buttonOptions, 'animate'>>,
            default: undefined
        },
        /** Disables every button. */
        disabled: { type: Boolean, default: false },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. Here
         * only the corner of the whole group.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The new value after a press; with `multiple` a new list.
         *
         * @docType [value: T], or [value: T[]] with multiple
         */
        'update:modelValue': (_value: ChoiceValue | ChoiceValue[]) => true
    },
    slots: Object as SlotsType<{
        /** Two to four `UiButton`s of one size and look. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        const model = useModel(props, 'modelValue');

        /** The pressed values as a list; `undefined` for a list without `multiple`, or the reverse. */
        const readable = computed((): readonly ChoiceValue[] | undefined => {
            const value = model.value ?? undefined;
            if (value === undefined) return [];
            const isList = typeof value === 'object';
            // Data that is not there yet gives `null`.
            if (isList !== ((props.multiple as boolean | null) ?? false)) return undefined;
            return isList ? value : [value];
        });

        const held = computed(() => readable.value ?? []);

        useLabelCheck('UiButtonGroup', element, 'needs a `label`: the name of the group.');

        useMisuseCheck(() => {
            if (!readable.value)
                warn(
                    'UiButtonGroup',
                    props.multiple
                        ? 'with `multiple` the value is a list, and it got a single one: nothing is pressed.'
                        : 'the value is a list, which needs `multiple`: nothing is pressed.'
                );
        });

        const isPressed = (value: ChoiceValue): boolean => held.value.includes(value);

        /** With `multiple` adds it last or takes it away; else moves to it, if it is another one. */
        const press = (value: ChoiceValue): void => {
            if (props.multiple)
                model.value = isPressed(value)
                    ? held.value.filter((other) => other !== value)
                    : [...held.value, value];
            else if (!isPressed(value)) model.value = value;
        };

        provide(buttonGroupKey, { look: props, isPressed, press });

        return () => (
            <div
                ref={element}
                class={uiClass(parts.root)}
                role="group"
                aria-label={props.label}
                {...varStyle(vars, props.vars)}
            >
                {slots.default?.()}
            </div>
        );
    }
});

/** The props of `UiButtonGroup`. `T` is the type of its buttons' `value`. */
export type UiButtonGroupOwnProps<
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = false
> = Omit<
    Named<OwnProps<typeof UiButtonGroupRaw>>,
    'modelValue' | 'multiple' | 'onUpdate:modelValue'
> & {
    modelValue?: Held<T, TMultiple>;
    multiple?: TMultiple;
    'onUpdate:modelValue'?: Listener<Sent<T, TMultiple>, undefined, TMultiple>;
};

/** Its slots. */
export type UiButtonGroupSlots = InstanceType<typeof UiButtonGroupRaw>['$slots'];

/** Its event, with the app's own type. */
export type UiButtonGroupEmit<T extends ChoiceValue, TMultiple extends boolean | undefined> = (
    event: 'update:modelValue',
    value: Sent<T, TMultiple>
) => void;

/** css-ui's button group, with one value, or a list with `multiple`. */
export const UiButtonGroup = UiButtonGroupRaw as unknown as new <
    T extends ChoiceValue,
    TMultiple extends boolean | undefined = false
>(
    props: PublicProps<
        Nameable<UiButtonGroupProps<T, TMultiple>>,
        UiButtonGroupSlots,
        HTMLAttributes,
        NameRules
    >
) => GenericInstance<
    Nameable<UiButtonGroupProps<T, TMultiple>>,
    UiButtonGroupSlots,
    UiButtonGroupEmit<T, TMultiple>,
    HTMLAttributes,
    NameRules
>;
