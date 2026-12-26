/**
 * @module
 * css-ui's card to choose from: rows of icon, name and note, each one big button. It holds one value,
 * or a list with `multiple`.
 */
import {
    computed,
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    useModel,
    type VNodeChild
} from 'vue';
import type { UiCardChooseOptionProps } from '../../generated/props';
import { useColorCheck, useFormReset, useMisuseCheck } from '../../composables/index';
import {
    borderKeys,
    type CardBorder,
    type ChoiceOption,
    type ChoiceOptionGroup,
    type ChoiceValue,
    classProp,
    type Color,
    type GenericInstance,
    hasContent,
    type HeadingLevel,
    headingTag,
    type Held,
    type Listener,
    type Offered,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    present,
    type PublicProps,
    roleClass,
    type Sent,
    slotClass,
    takesWordsOf,
    type Told,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiCardChooseOption.options';

/** What stands in the card and in each of its rows. */
export interface UiCardChooseOptionSlots<T extends ChoiceValue = ChoiceValue> {
    /** What stands inside the heading. */
    title?: () => VNodeChild;
    /** What stands inside the line under it. */
    subtitle?: () => VNodeChild;
    /**
     * What stands in the icon box of a row: an `<svg>`, an `<img>` or an icon component. Hide a
     * drawing with `aria-hidden="true"`. Unset: no box.
     */
    icon?: (scope: { option: ChoiceOption<T>; selected: boolean }) => VNodeChild;
    /**
     * What stands in the name of an option. A link in it is pressed for itself and does not choose
     * the option.
     */
    label?: (scope: { option: ChoiceOption<T>; selected: boolean }) => VNodeChild;
    /** What stands in its second line. A link in it is pressed for itself, too. */
    note?: (scope: { option: ChoiceOption<T>; selected: boolean }) => VNodeChild;
    /** The drawing in the round button. Unset: a ring, and a check when chosen. */
    mark?: (scope: { option: ChoiceOption<T>; selected: boolean }) => VNodeChild;
}

/** What a row answers to, of the card's options. */
const ROW_OPTIONS = { active: options.active, disabled: options.disabled };

/** The two drawings of css-ui's own example: they differ by shape, not by colour alone. */
const drawMark = (isSelected: boolean): VNodeChild => (
    <svg class={uiClass(parts.drawing)} viewBox="0 0 24 24" aria-hidden="true">
        {isSelected ? (
            <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
        ) : (
            <path
                fill-rule="evenodd"
                d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z"
            />
        )}
    </svg>
);

/** `Array.isArray` forgets the type of a read-only list. */
const isList = (held: ChoiceValue | readonly ChoiceValue[]): held is readonly ChoiceValue[] =>
    Array.isArray(held);

/** A quiet line: under the title, or above the list of a group. */
const drawQuiet = (key: string, words: VNodeChild): VNodeChild =>
    hasContent(words) && (
        <div key={key} class={uiClass(parts.subtitle)}>
            {words}
        </div>
    );

/** The name of a row's button when the app gives none. */
const nameOption = ({ label }: ChoiceOption): string => `Choose ${label}`;

/** The options as lists: one without a label, or one per group. */
const listsOf = (
    entries: readonly (ChoiceOption | ChoiceOptionGroup)[]
): { label?: string; options: readonly ChoiceOption[] }[] => {
    const groups = present(entries).filter((entry) => 'options' in entry);
    return groups.length > 0
        ? groups.map(({ label, options: rows }) => ({ label, options: present(rows) }))
        : [{ options: present(entries as readonly ChoiceOption[]) }];
};

/** The card as declared: what the API tables read. */
export const UiCardChooseOptionRaw = defineComponent({
    name: 'UiCardChooseOption',
    props: {
        /**
         * The `value` of the chosen option, a list with `multiple`. `null`: none. Unset: the card
         * keeps it itself.
         *
         * @docType T | null, or readonly T[] with multiple
         */
        modelValue: {
            type: [String, Number, Array] as PropType<ChoiceValue | readonly ChoiceValue[] | null>,
            default: undefined
        },
        /**
         * The options, or groups of them: each group is a list with its `label` above. Do not mix
         * the two. Give every option its own `value`.
         *
         * @docType readonly ChoiceOption<T>[] | readonly ChoiceOptionGroup<T>[]
         */
        options: {
            type: Array as PropType<readonly ChoiceOption[] | readonly ChoiceOptionGroup[]>,
            required: true
        },
        /**
         * Several options can be chosen; the value is a list.
         *
         * @docType boolean
         */
        multiple: { type: Boolean, default: false },
        /** The heading. The slot `title` wins over it. Unset: no heading. */
        title: { type: String, default: undefined },
        /**
         * A quiet line under the title, never a heading. The slot `subtitle` wins over it. Unset: not
         * drawn.
         */
        subtitle: { type: String, default: undefined },
        /**
         * Level of the title, 1 to 6. The names of the options are one level below it, also without
         * a title. The size stays the same.
         */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * The name of an option's button for a screen reader. Keep the option's `label` in it. Unset
         * is English: `Choose Express`.
         *
         * @docDefault Choose, and the label
         * @docType (option: ChoiceOption<T>) => string
         */
        itemLabel: {
            type: Function as PropType<(option: ChoiceOption) => string>,
            default: undefined
        },
        /**
         * How the options lie. `grid`: boxes beside each other. Unset: rows.
         *
         * @docDefault list
         */
        layout: {
            type: String as PropType<OptionValue<typeof options, 'layout'>>,
            default: undefined
        },
        /** No option can be chosen, and all are dimmed. The card does not react. */
        disabled: { type: Boolean, default: false },
        /** `outlined`: a line and no shadow. `plain`: neither. Unset: no fill, with a shadow. */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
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
         * Blurs what is behind the card. Use it with `variant`: only then the text gets a ground of
         * its own.
         */
        blurred: { type: Boolean, default: false },
        /**
         * A line on one side or on all, always, while `active`, or on hover. Give a list for several
         * sides. Unset: none.
         */
        border: {
            type: [Object, Array] as PropType<CardBorder | readonly CardBorder[]>,
            default: undefined
        },
        /** Colour role of the title and of chosen options. Unset: the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the title takes the engaged colour and the shadow grows: on hover and keyboard focus,
         * while `active`, or always. The rows answer in any case. Unset: never.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Borders with `when: 'active'` answer to it too. It chooses no option.
         */
        active: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The value after a press; with `multiple` a new list, the newest last. A form's reset
         * sends the first value again: `null` where there was none, which the type leaves out so
         * that `v-model` takes a plain `ref`.
         *
         * @docType [value: T], or [value: T[]] with multiple
         */
        'update:modelValue': (_value: ChoiceValue | ChoiceValue[]) => true
    },
    slots: Object as SlotsType<UiCardChooseOptionSlots>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const model = useModel(props, 'modelValue');

        /** The held value; without one what "nothing chosen" is, so that a reset can send it. */
        const resettable = computed({
            get: () => model.value ?? (props.multiple ? [] : null),
            set: (value) => {
                model.value = value;
            }
        });

        // Buttons are no form fields: there is nothing to write into.
        useFormReset(
            () => element.value,
            resettable,
            () => undefined
        );

        useColorCheck('UiCardChooseOption', element, () => props.color);

        /** The chosen values. A value of the wrong shape chooses nothing. */
        const chosenValues = (): readonly ChoiceValue[] => {
            const held = model.value ?? [];
            if (props.multiple) return isList(held) ? held : [];
            return isList(held) ? [] : [held];
        };

        useMisuseCheck(() => {
            const held = model.value ?? undefined;
            if (held === undefined || (props.multiple ? isList(held) : !isList(held))) return;
            warn(
                'UiCardChooseOption',
                props.multiple
                    ? 'with `multiple` the value is a list, so nothing is chosen. Give `[]` for none.'
                    : 'a list as value needs `multiple`, so nothing is chosen.'
            );
        });

        /** Chooses an option, or with `multiple` takes it out again. */
        const press = (value: ChoiceValue): void => {
            const chosen = chosenValues();
            const isChosen = chosen.includes(value);
            if (props.multiple)
                model.value = isChosen
                    ? chosen.filter((other) => other !== value)
                    : [...chosen, value];
            else if (!isChosen) model.value = value;
        };

        /** Icon box and texts. css-ui counts on one element before the button. */
        const drawTexts = (option: ChoiceOption, isSelected: boolean, tag: string): VNodeChild => {
            const scope = { option, selected: isSelected };
            const icon = slots.icon?.(scope);
            const note = orText(slots.note?.(scope), option.note);
            return (
                <div>
                    {hasContent(icon) && (
                        <div key="icon" class={uiClass(parts.icon)}>
                            {slotClass(icon, parts.drawing)}
                        </div>
                    )}
                    <div key="texts" class={uiClass(parts.texts)}>
                        {h(tag, { class: uiClass(parts.label) }, [
                            orText(slots.label?.(scope), option.label)
                        ])}
                        {hasContent(note) && <p class={uiClass(parts.note)}>{note}</p>}
                    </div>
                </div>
            );
        };

        const drawRow = (option: ChoiceOption, isSelected: boolean, tag: string): VNodeChild => {
            const isOff = props.disabled || option.disabled === true;
            const mark = slots.mark?.({ option, selected: isSelected });
            const state = { active: isSelected, disabled: isOff };
            return (
                // eslint-disable-next-line jsx-a11y-x/role-supports-aria-props -- css-ui's own markup; ARIA 1.2 only advises against it, and the button says the same.
                <li
                    key={option.value}
                    {...classProp(optionClasses(ROW_OPTIONS, state))}
                    aria-disabled={isOff ? 'true' : undefined}
                >
                    {drawTexts(option, isSelected, tag)}
                    <button
                        type="button"
                        class={uiClass(parts.button)}
                        aria-label={(
                            (props.itemLabel as typeof props.itemLabel | null) ?? nameOption
                        )(option)}
                        aria-pressed={isSelected}
                        disabled={isOff}
                        onClick={() => press(option.value)}
                    >
                        {hasContent(mark) ? slotClass(mark, parts.drawing) : drawMark(isSelected)}
                    </button>
                </li>
            );
        };

        return () => {
            const chosen = chosenValues();
            const title = orText(slots.title?.(), props.title);
            const titleTag = headingTag(props.headingLevel, 'UiCardChooseOption');
            // One level below, also without a title: the page's own heading may stand above the card.
            const rowTag = `h${Math.min(Number(titleTag[1]) + 1, 6)}`;
            return (
                <div
                    ref={element}
                    {...varStyle(vars, props.vars)}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, { ...props, border: borderKeys(props.border) }),
                        roleClass(props.color)
                    )}
                >
                    <div class={uiClass(parts.content)}>
                        {hasContent(title) &&
                            h(titleTag, { key: 'title', class: uiClass(parts.title) }, [title])}
                        {drawQuiet('subtitle', orText(slots.subtitle?.(), props.subtitle))}
                        {listsOf(props.options).flatMap(({ label, options: rows }, index) => [
                            drawQuiet(`label-${index}`, label),
                            rows.length > 0 && (
                                <ul key={`list-${index}`} class={uiClass(parts.list)}>
                                    {rows.map((option) =>
                                        drawRow(option, chosen.includes(option.value), rowTag)
                                    )}
                                </ul>
                            )
                        ])}
                    </div>
                </div>
            );
        };
    }
});

/** The props of `UiCardChooseOption`. `T` is the type of the value. */
export type UiCardChooseOptionOwnProps<
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = false
> = Omit<
    OwnProps<typeof UiCardChooseOptionRaw>,
    'modelValue' | 'options' | 'multiple' | 'itemLabel' | 'onUpdate:modelValue'
> & {
    modelValue?: Held<T, TMultiple>;
    options: readonly ChoiceOption<Offered<T>>[] | readonly ChoiceOptionGroup<Offered<T>>[];
    multiple?: TMultiple;
    itemLabel?: (option: ChoiceOption<Offered<T>>) => string;
    'onUpdate:modelValue'?: Listener<Sent<Told<T>, TMultiple>, undefined, TMultiple>;
};

/** Its event, with the app's own type. */
export type UiCardChooseOptionEmit<T extends ChoiceValue, TMultiple extends boolean | undefined> = (
    event: 'update:modelValue',
    value: Sent<Told<T>, TMultiple>
) => void;

/** css-ui's card to choose from, with one value, or a list with `multiple`. */
export const UiCardChooseOption = UiCardChooseOptionRaw as unknown as new <
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = false
>(
    props: PublicProps<
        UiCardChooseOptionProps<T, TMultiple>,
        UiCardChooseOptionSlots<Offered<T>>,
        HTMLAttributes
    >
) => GenericInstance<
    UiCardChooseOptionProps<T, TMultiple>,
    UiCardChooseOptionSlots<Offered<T>>,
    UiCardChooseOptionEmit<T, TMultiple>,
    HTMLAttributes
>;
