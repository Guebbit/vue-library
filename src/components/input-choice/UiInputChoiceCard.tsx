/**
 * @module
 * css-ui's choice card: a whole tile as the label of one native checkbox or radio.
 */
import { defineComponent, type PropType, type SlotsType, type VNodeChild } from 'vue';
import type { UiInputChoiceCardProps } from '../../generated/props';
import {
    type Bound,
    type ChoiceValue,
    type Color,
    type GenericInstance,
    inPlaces,
    type Listener,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicProps,
    slotClass,
    takesWordsOf,
    uiClass,
    type Vars
} from '../../internal/index';
import { type ChoiceInputAttributes, type ChoiceTextSlots, useChoiceLabel } from './choice-label';
import { options, parts, vars } from './UiInputChoiceCard.options';
import type { ChoiceTicks } from './UiInputChoiceCheckbox';

/** The slots of `UiInputChoiceCard`, in the order they are drawn. */
export interface UiInputChoiceCardSlots extends ChoiceTextSlots {
    /** An svg or an icon component. It gets css-ui's class by itself. */
    icon?: () => VNodeChild;
    /** Replaces the text of `meta`. */
    meta?: () => VNodeChild;
}

/** The card as declared: what the API tables read. */
export const UiInputChoiceCardRaw = defineComponent({
    name: 'UiInputChoiceCard',
    inheritAttrs: false,
    props: {
        /**
         * `type="checkbox"`: ticked or not, or a list. `type="radio"`: the chosen value, `null` for
         * none. Inside a UiInputChoiceRadioGroup the group holds it.
         *
         * @docType boolean or T[], or T | null with type="radio"
         */
        modelValue: {
            // Text before yes/no, or Vue turns the value `''` into `true`.
            type: [String, Number, Boolean, Array] as PropType<
                ChoiceValue | boolean | readonly ChoiceValue[] | null
            >,
            default: undefined
        },
        /**
         * `radio`: one of many. Unset: `radio` inside a UiInputChoiceRadioGroup, else `checkbox`.
         *
         * @docDefault checkbox
         * @docType 'checkbox' | 'radio'
         */
        type: { type: String as PropType<'checkbox' | 'radio'>, default: undefined },
        /**
         * What it is worth in the list, or as the choice; also the text a form sends.
         *
         * @docType T
         */
        value: { type: [String, Number] as PropType<ChoiceValue>, default: undefined },
        /** The visible title. The slot wins. */
        label: { type: String, default: undefined },
        /** A second, quieter line. Unset: none. */
        note: { type: String, default: undefined },
        /** A line that stands out, such as a price. Unset: none. */
        meta: { type: String, default: undefined },
        /**
         * Size. Unset is `md`.
         *
         * @docDefault md
         */
        size: {
            type: String as PropType<OptionValue<typeof options, 'size'>>,
            default: undefined
        },
        /** `tonal`: a pale fill before the choice. Unset: only the line. */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * `error` also writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui reads the
         * control. Say in a text what is wrong.
         */
        status: {
            type: String as PropType<OptionValue<typeof options, 'status'>>,
            default: undefined
        },
        /** Answers to the pointer and to keyboard focus. Unset: no answer. */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Colour role: the theme's, or your own. Unset: the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** Cannot be used and is not sent with a form. */
        disabled: { type: Boolean, default: false },
        /** Cannot be changed. It keeps its focus stop and is sent with a form. */
        readonly: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The new tick, or a new list with the newest value last; with `type="radio"` the chosen
         * value. With `type="radio"` a form's reset sends the first value again: `null` where
         * there was none, which the type leaves out so that `v-model` takes a plain `ref`.
         *
         * @docType [value: boolean], or [value: T[]] with a list, or [value: T] with type="radio"
         */
        'update:modelValue': (_value: ChoiceValue | boolean | ChoiceValue[]) => true
    },
    slots: Object as SlotsType<UiInputChoiceCardSlots>,
    setup(props, { attrs, emit, slots }) {
        const draw = useChoiceLabel(
            props,
            { attrs, emit },
            {
                name: 'UiInputChoiceCard',
                root: parts.root,
                classes: (looks) => optionClasses(options, looks),
                vars,
                isRadio: (isInGroup) =>
                    // Data that is not there yet may give `null`.
                    ((props.type as string | null) ?? (isInGroup ? 'radio' : 'checkbox')) ===
                    'radio'
            }
        );

        /** One line of the card: its slot, else its text, else nothing. */
        const drawLine = (line: 'title' | 'note' | 'meta', text?: string): VNodeChild => {
            const content = orText(slots[line === 'title' ? 'default' : line]?.(), text);
            return content ? (
                <span key={line} class={uiClass(parts[line])}>
                    {content}
                </span>
            ) : undefined;
        };

        return () =>
            draw(
                inPlaces([
                    slotClass(slots.icon?.(), parts.icon),
                    drawLine('title', props.label),
                    drawLine('note', props.note),
                    drawLine('meta', props.meta)
                ])
            );
    }
});

/** What a card may hold: ticks as a checkbox, one value as a radio, nothing without `v-model`. */
export type ChoiceCardModel = ChoiceTicks | ChoiceValue | null | undefined;

/** The one value a radio card holds. */
type One<TModel> = Bound<Extract<TModel, ChoiceValue>>;

/** An entry of the list it holds, `never` for anything else. */
type Entry<TModel> = TModel extends readonly unknown[] ? TModel[number] : never;

/**
 * What its `value` may be. The leading `ChoiceValue &` keeps the literal of `value="b"`. `TModel`
 * and its entry stand beside what is worked out from them: inside a generic component of an app
 * `TModel` is still open, and nothing can be worked out.
 */
export type ChoiceCardValue<TModel> = ChoiceValue &
    (
        | TModel
        | Entry<TModel>
        | ([TModel] extends [boolean | null | undefined]
              ? ChoiceValue
              : [TModel] extends [readonly (infer T)[]]
                ? T
                : One<TModel>)
    );

/**
 * What it sends. Without `v-model` it follows `type` and `value`; else it is always a `TModel`, for
 * the same open type.
 */
export type SentChoiceCard<TModel, TType, TValue> = [ChoiceCardModel] extends [TModel]
    ? TModel & (boolean | ChoiceValue | ChoiceValue[])
    : [TModel] extends [null | undefined]
      ? TType extends 'radio'
          ? TValue
          : boolean
      : [TModel] extends [boolean]
        ? TModel & boolean
        : [TModel] extends [readonly (infer T)[]]
          ? TModel & T[]
          : TModel & One<TModel>;

/** The props of `UiInputChoiceCard`. `TModel` is what it holds; one value needs `type="radio"`. */
export type UiInputChoiceCardOwnProps<
    TModel extends ChoiceCardModel = undefined,
    TType extends 'checkbox' | 'radio' = 'checkbox',
    TValue extends ChoiceCardValue<TModel> = ChoiceCardValue<TModel>
> = Omit<
    OwnProps<typeof UiInputChoiceCardRaw>,
    'modelValue' | 'value' | 'type' | 'onUpdate:modelValue'
> & {
    modelValue?: TModel;
    type?: TType;
    value?: TValue;
    'onUpdate:modelValue'?: Listener<
        NoInfer<SentChoiceCard<TModel, TType, TValue>>,
        ChoiceCardModel,
        TModel
    >;
};

/** One value needs `type="radio"`. */
type CardRules = { modelValue?: ChoiceTicks } | { type: 'radio' };

/** Its event, with the type of what it holds. */
export type UiInputChoiceCardEmit<TModel, TType, TValue> = (
    event: 'update:modelValue',
    value: SentChoiceCard<TModel, TType, TValue>
) => void;

/** css-ui's choice card. Several checkbox cards may share a list, radio cards stand in a group. */
export const UiInputChoiceCard = UiInputChoiceCardRaw as unknown as new <
    TModel extends ChoiceCardModel = undefined,
    TType extends 'checkbox' | 'radio' = 'checkbox',
    TValue extends ChoiceCardValue<TModel> = ChoiceCardValue<TModel>
>(
    props: PublicProps<
        UiInputChoiceCardProps<TModel, TType, TValue>,
        UiInputChoiceCardSlots,
        ChoiceInputAttributes,
        CardRules
    >
) => GenericInstance<
    UiInputChoiceCardProps<TModel, TType, TValue>,
    UiInputChoiceCardSlots,
    UiInputChoiceCardEmit<TModel, TType, TValue>,
    ChoiceInputAttributes,
    CardRules
>;
