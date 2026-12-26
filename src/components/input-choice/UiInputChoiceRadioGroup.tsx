/**
 * @module
 * A radio group around css-ui's radios and radio cards. It holds the value, the name and the looks,
 * and hands them down by provide/inject. css-ui draws no group, so it has no class.
 */
import {
    defineComponent,
    type HTMLAttributes,
    onBeforeUnmount,
    type PropType,
    provide,
    shallowReactive,
    shallowRef,
    type SlotsType,
    useModel,
    type VNodeChild
} from 'vue';
import type { UiInputChoiceRadioGroupProps } from '../../generated/props';
import {
    type ChoiceMember,
    oneRule,
    useChoiceControl,
    useChoiceGroupRoot,
    useFormReset
} from '../../composables/index';
import {
    type ChoiceOption,
    type ChoiceValue,
    type Color,
    fieldKey,
    type GenericInstance,
    hasContent,
    type Listener,
    type Offered,
    type OptionValue,
    type OwnProps,
    present,
    type PublicProps,
    type Sent,
    type Told
} from '../../internal/index';
import { choiceGroupKey } from './choice-group-context';
import { UiInputChoiceRadioRaw } from './UiInputChoiceRadio';
import type { options as radioOptions } from './UiInputChoiceRadio.options';

/** What a group may hold. */
export interface UiInputChoiceRadioGroupSlots {
    /** Radios and radio Cards, at any depth. Wins over `options`. */
    default?: () => VNodeChild;
}

/** The group as declared: what the API tables read. */
export const UiInputChoiceRadioGroupRaw = defineComponent({
    name: 'UiInputChoiceRadioGroup',
    props: {
        /**
         * The chosen value; `null` for none. Unset: the group keeps it itself.
         *
         * @docType T | null
         */
        modelValue: {
            type: [String, Number] as PropType<ChoiceValue | null>,
            default: undefined
        },
        /**
         * Drawn as Radios, with their `note` and `disabled`. Unset: put Radios or Cards in the slot.
         *
         * @docType readonly ChoiceOption<T>[]
         */
        options: { type: Array as PropType<readonly ChoiceOption[]>, default: undefined },
        /**
         * The name for screen readers, not drawn. In a UiField leave it out: the name is the field's.
         */
        label: { type: String, default: undefined },
        /** Name in the form data. Unset: a made one, so that the arrow keys work. */
        name: { type: String, default: undefined },
        /** Id of a form elsewhere on the page. Unset: the form around it. */
        form: { type: String, default: undefined },
        /** An answer is needed. Unset: what the Field says. */
        required: { type: Boolean as PropType<boolean | undefined>, default: undefined },
        /**
         * Size of its radios. A radio's own wins, as with the looks below. Unset is `md`.
         *
         * @docDefault md
         */
        size: {
            type: String as PropType<OptionValue<typeof radioOptions, 'size'>>,
            default: undefined
        },
        /** `tonal`: a pale fill before the choice. Unset: only the line. */
        variant: {
            type: String as PropType<OptionValue<typeof radioOptions, 'variant'>>,
            default: undefined
        },
        /**
         * `error` also writes `aria-invalid="true"` on the group; `success` is only a look. Unset: css-ui reads the
         * control. Say in a text what is wrong.
         */
        status: {
            type: String as PropType<OptionValue<typeof radioOptions, 'status'>>,
            default: undefined
        },
        /** Answers to the pointer and to keyboard focus. Unset: no answer. */
        animate: {
            type: String as PropType<OptionValue<typeof radioOptions, 'animate'>>,
            default: undefined
        },
        /** Colour role: the theme's, or your own. Unset: the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** The text first and the mark at the end of the row, at full width. */
        reverse: { type: Boolean, default: false },
        /** None can be used, and nothing is sent with a form. */
        disabled: { type: Boolean, default: false },
        /** The choice cannot be changed. It keeps its focus stop and is sent with a form. */
        readonly: { type: Boolean, default: false }
    },
    emits: {
        /**
         * The chosen value. A form's reset sends the first value again: `null` where there was
         * none, which the type leaves out so that `v-model` takes a plain `ref`.
         *
         * @docType [value: T]
         */
        'update:modelValue': (_value: ChoiceValue) => true
    },
    slots: Object as SlotsType<UiInputChoiceRadioGroupSlots>,
    setup(props, { attrs, slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        const model = useModel(props, 'modelValue');

        const around = useChoiceGroupRoot(props, attrs, {
            component: 'UiInputChoiceRadioGroup',
            group: root
        });

        /** The radios inside, each with its own way to its native control. */
        const joined = shallowReactive(new Set<() => readonly ChoiceMember[]>());

        const members = (): ChoiceMember[] => [...joined].flatMap((member) => member());

        const control = useChoiceControl({ model, members, rule: () => oneRule });

        useFormReset(() => members().at(0)?.input ?? root.value, model, control.write);

        provide(choiceGroupKey, {
            looks: () => ({
                size: props.size,
                variant: props.variant,
                status: around.status(),
                animate: props.animate,
                color: props.color,
                reverse: props.reverse
            }),
            native: around.native,
            isDisabled: () => props.disabled,
            isFixed: () => props.readonly,
            control,
            enter: (member) => {
                joined.add(member);
                onBeforeUnmount(() => joined.delete(member));
            }
        });

        // The Field speaks to the group. A radio that read it too would take the same id.
        provide(fieldKey as symbol, undefined);

        return () => {
            const content = slots.default?.();
            return (
                <div ref={root} {...around.attributes()}>
                    {hasContent(content)
                        ? content
                        : present(props.options).map(({ value, label, note, disabled }) => (
                              <UiInputChoiceRadioRaw
                                  key={value}
                                  value={value}
                                  label={label}
                                  note={note}
                                  disabled={disabled}
                              />
                          ))}
                </div>
            );
        };
    }
});

/** The props of `UiInputChoiceRadioGroup`. `T` is the type of the value. */
export type UiInputChoiceRadioGroupOwnProps<T extends ChoiceValue = ChoiceValue> = Omit<
    OwnProps<typeof UiInputChoiceRadioGroupRaw>,
    'modelValue' | 'options' | 'onUpdate:modelValue'
> & {
    modelValue?: T | null;
    options?: readonly ChoiceOption<Offered<T>>[];
    'onUpdate:modelValue'?: Listener<Sent<Told<T>>, ChoiceValue, T>;
};

/** Its event, with the app's own type. */
export type UiInputChoiceRadioGroupEmit<T extends ChoiceValue> = (
    event: 'update:modelValue',
    value: Sent<Told<T>>
) => void;

/** A group of css-ui's radios or radio cards, with one value. */
export const UiInputChoiceRadioGroup = UiInputChoiceRadioGroupRaw as unknown as new <
    T extends ChoiceValue = ChoiceValue
>(
    props: PublicProps<
        UiInputChoiceRadioGroupProps<T>,
        UiInputChoiceRadioGroupSlots,
        HTMLAttributes
    >
) => GenericInstance<
    UiInputChoiceRadioGroupProps<T>,
    UiInputChoiceRadioGroupSlots,
    UiInputChoiceRadioGroupEmit<T>,
    HTMLAttributes
>;
