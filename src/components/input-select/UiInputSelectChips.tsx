/**
 * @module
 * css-ui's chips: native checkboxes or radios that all stand in sight.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    mergeProps,
    type PropType,
    shallowRef,
    useModel
} from 'vue';
import type { UiInputSelectChipsProps } from '../../generated/props';
import { useChoiceGroup, useColorCheck } from '../../composables/index';
import {
    type ChoiceOption,
    type ChoiceValue,
    type Color,
    type GenericInstance,
    type Held,
    type Listener,
    type Offered,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicProps,
    roleClass,
    type Sent,
    type Told,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { flatOptions } from './option-entries';
import { options, parts, vars } from './UiInputSelectChips.options';

/** The chips as declared: what the API tables read. */
export const UiInputSelectChipsRaw = defineComponent({
    name: 'UiInputSelectChips',
    props: {
        /**
         * The chosen values, or one with `:multiple="false"`. Unset: the chips keep it themselves.
         *
         * @docType T[], or T | null with :multiple="false"
         */
        modelValue: {
            type: [String, Number, Array] as PropType<ChoiceValue | readonly ChoiceValue[] | null>,
            default: undefined
        },
        /**
         * The chips. `note` is not drawn. Each value once.
         *
         * @docType readonly ChoiceOption<T>[]
         */
        options: { type: Array as PropType<readonly ChoiceOption[]>, required: true },
        /**
         * Several values, with checkboxes. `false`: one, with radios.
         *
         * @docType boolean
         */
        multiple: { type: Boolean, default: true },
        /** The accessible name of the group. Unset: the name comes from UiField or `aria-label`. */
        label: { type: String, default: undefined },
        /** Name in a form. Unset: radios get a made one, checkboxes none. */
        name: { type: String, default: undefined },
        /** Id of the form it belongs to. Unset: the form around it. */
        form: { type: String, default: undefined },
        /**
         * One must be chosen. Unset: what UiField says. With several values the browser has no such rule: check
         * it yourself and set `status`.
         */
        required: { type: Boolean as PropType<boolean | undefined>, default: undefined },
        /**
         * As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Corners of each chip. Unset keeps css-ui's small corner. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Colour role. Unset takes the colours of the surface. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * `error` draws the state and says it to screen readers; `success` is only a look. Unset: an error comes
         * from the UiField around it, or from the browser's own check. Say in a text what is wrong.
         */
        status: {
            type: String as PropType<OptionValue<typeof options, 'status'>>,
            default: undefined
        },
        /** Cannot be used and is not sent with a form. */
        disabled: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The chosen values, a new list with the newest last; with `:multiple="false"` the chosen
         * one. A form's reset sends the first value again: `null` where there was none, which the
         * type leaves out so that `v-model` takes a plain `ref`.
         *
         * @docType [value: T[]], or [value: T] with :multiple="false"
         */
        'update:modelValue': (_value: ChoiceValue | ChoiceValue[]) => true
    },
    setup(props, { attrs }) {
        const root = shallowRef<HTMLElement | null>(null);

        const model = useModel(props, 'modelValue');

        const all = (): ChoiceOption[] => flatOptions(props.options);

        const choice = useChoiceGroup(props, attrs, {
            component: 'UiInputSelectChips',
            model,
            group: root,
            options: all,
            // `null` is unset, and unset is several.
            isMultiple: () => (props.multiple as boolean | null) !== false,
            isFixed: () => false
        });

        useColorCheck('UiInputSelectChips', root, () => props.color);

        return () =>
            h(
                'div',
                mergeProps(
                    {
                        ref: root,
                        class: uiClass(
                            parts.root,
                            parts.chips,
                            optionClasses(options, { ...props, status: choice.status() }),
                            roleClass(props.color)
                        )
                    },
                    choice.attributes(),
                    varStyle(vars, props.vars)
                ),
                all().map((option) =>
                    h('label', { key: option.value, class: uiClass(parts.chip) }, [
                        h('input', choice.inputAttrs(option)),
                        ` ${option.label}`
                    ])
                )
            );
    }
});

/** The props of `UiInputSelectChips`. `T` is the type of the values. */
export type UiInputSelectChipsOwnProps<
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = true
> = Omit<
    OwnProps<typeof UiInputSelectChipsRaw>,
    'modelValue' | 'options' | 'multiple' | 'onUpdate:modelValue'
> & {
    modelValue?: Held<T, TMultiple>;
    options: readonly ChoiceOption<Offered<T>>[];
    multiple?: TMultiple;
    'onUpdate:modelValue'?: Listener<Sent<Told<T>, TMultiple>, undefined, TMultiple>;
};

/** Its event, with the app's own type. */
export type UiInputSelectChipsEmit<T extends ChoiceValue, TMultiple extends boolean | undefined> = (
    event: 'update:modelValue',
    value: Sent<Told<T>, TMultiple>
) => void;

/** css-ui's chips: several values, or one with `:multiple="false"`. */
export const UiInputSelectChips = UiInputSelectChipsRaw as unknown as new <
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = true
>(
    props: PublicProps<UiInputSelectChipsProps<T, TMultiple>, unknown, HTMLAttributes>
) => GenericInstance<
    UiInputSelectChipsProps<T, TMultiple>,
    unknown,
    UiInputSelectChipsEmit<T, TMultiple>,
    HTMLAttributes
>;
