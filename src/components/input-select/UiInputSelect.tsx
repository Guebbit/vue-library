/**
 * @module
 * css-ui's box around one native `<select>`. With icons or notes its entries are drawn by css-ui
 * where the browser can; elsewhere the browser's own list shows the same words.
 */
import {
    defineComponent,
    getCurrentInstance,
    h,
    mergeProps,
    nextTick,
    onMounted,
    onUpdated,
    type PropType,
    type SelectHTMLAttributes,
    shallowRef,
    type SlotsType,
    useModel,
    type VNode,
    type VNodeChild
} from 'vue';
import type { UiInputSelectProps } from '../../generated/props';
import {
    hasNoLabel,
    isNamedByField,
    useColorCheck,
    useFieldContext,
    useFieldControl,
    useFormReset,
    useMisuseCheck
} from '../../composables/index';
import {
    type ChoiceOption,
    type ChoiceValue,
    type Color,
    type GenericInstance,
    type Listener,
    type Offered,
    NO_CONTROL_NAME,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicProps,
    roleClass,
    slotClass,
    splitAttrs,
    takesWordsOf,
    type Told,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { drawWords, type Entries, entryBlocks, flatOptions, optionPlace } from './option-entries';
import { options, parts, vars } from './UiInputSelect.options';

/** What an app may draw in it. */
export interface UiInputSelectSlots<T extends ChoiceValue = ChoiceValue> {
    /**
     * An svg or an image before the words of an entry. It gets css-ui's class by itself. An entry for
     * which it draws nothing has no icon.
     */
    icon?: (scope: { option: ChoiceOption<T> }) => VNodeChild;
}

/** HTML folds these spaces in the text of an entry, so the text is not the value any more. */
const FOLDED = /^\s|\s$|\s{2}|[^\S ]/;

/** Whether an entry needs its `value` written: without it, HTML takes the text. */
const needsValue = ({ value, label }: ChoiceOption): boolean =>
    String(value) !== label || FOLDED.test(label);

/** The select as declared: what the API tables read. */
export const UiInputSelectRaw = defineComponent({
    name: 'UiInputSelect',
    inheritAttrs: false,
    props: {
        /**
         * The value of the chosen option. `null`: nothing chosen. Unset: the select keeps its value itself,
         * starting with the first entry.
         *
         * @docType T | null
         */
        modelValue: {
            type: [String, Number] as PropType<ChoiceValue | null>,
            default: undefined
        },
        /**
         * The entries, or groups of entries. `note` is a second line; a browser without the new list shows it
         * after the label. Each value once.
         *
         * @docType readonly (ChoiceOption<T> | ChoiceOptionGroup<T>)[]
         */
        options: { type: Array as PropType<Entries>, required: true },
        /**
         * Text of a first, empty entry, such as "Choose a country". It can be chosen again, so the value may be
         * `null`. Unset: no such entry.
         *
         * @docType string
         */
        placeholder: { type: String, default: undefined },
        /**
         * The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`.
         */
        label: { type: String, default: undefined },
        /**
         * Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Corners of the box. Unset keeps css-ui's small corner. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /**
         * What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the
         * focus alone.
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
        /**
         * A turning ring and `aria-busy`. The value cannot be changed meanwhile; focus and opening stay in use.
         */
        loading: { type: Boolean, default: false },
        /** The value can be read, focused and sent, not changed. A dashed line shows it. */
        readonly: { type: Boolean, default: false },
        /** Cannot be used and is not sent with a form. */
        disabled: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The value of the chosen option; `null` when the empty entry of `placeholder` is chosen.
         * A form's reset sends the first value again: `null` where there was none, which the type
         * leaves out so that `v-model` takes a plain `ref`.
         *
         * @docType [value: T], or [value: T | null] with a placeholder
         */
        'update:modelValue': (_value: ChoiceValue | null) => true
    },
    slots: Object as SlotsType<UiInputSelectSlots>,
    setup(props, { attrs, slots }) {
        const box = shallowRef<HTMLElement | null>(null);

        const control = shallowRef<HTMLSelectElement | null>(null);

        const model = useModel(props, 'modelValue');

        const context = useFieldContext();

        const field = useFieldControl('single');

        const instance = getCurrentInstance();

        const all = (): ChoiceOption[] => flatOptions(props.options);

        /** How many entries stand before the options. Data that is not there yet may give `null`. */
        const offset = (): number =>
            (props.placeholder as string | null | undefined) == null ? 0 : 1;

        const isRich = (): boolean =>
            slots.icon !== undefined || all().some(({ note }) => Boolean(note));

        const isFixed = (): boolean => props.readonly || props.loading;

        /** The place among all entries that shows a value; `-1` shows nothing. */
        const placeOf = (value: ChoiceValue | null | undefined): number => {
            const place = optionPlace(all(), value);
            if (place >= 0) return place + offset();
            if (offset() > 0) return 0;
            // What a browser shows by itself: the first entry that can be chosen.
            return value === undefined ? all().findIndex(({ disabled }) => !disabled) : -1;
        };

        /** Makes the select show a value. */
        const show = (value: ChoiceValue | null | undefined): void => {
            const select = control.value;
            if (!select) return;
            const place = placeOf(value);
            // Only a choice that changes makes the browser copy the entry into the closed box again.
            if (isRich()) select.selectedIndex = -1;
            if (select.selectedIndex !== place) select.selectedIndex = place;
            // WebKit copies them only when the element comes into the page.
            const copy = select.querySelector('selectedcontent');
            copy?.parentElement?.append(copy);
        };

        /** The same, and what a reset of the browser goes back to: as on the server, an option only. */
        const write = (value: ChoiceValue | null | undefined): void => {
            const place = optionPlace(all(), value);
            for (const [index, option] of [...(control.value?.options ?? [])].entries())
                option.defaultSelected = place >= 0 && index === place + offset();
            show(value);
        };

        /** Sends what the user chose, then shows what the app made of it. */
        const take = async (): Promise<void> => {
            const place = (control.value?.selectedIndex ?? -1) - offset();
            model.value = place < 0 ? null : all().at(place)?.value;
            await nextTick();
            show(model.value);
        };

        useFormReset(() => control.value, model, write);

        onMounted(async () => {
            const select = control.value;
            if (!select) return;
            const written = [...select.options].findIndex(({ defaultSelected }) => defaultSelected);
            const drawn = written === -1 ? placeOf(undefined) : written;
            const { selectedIndex } = select;
            // Neither what was drawn nor what is held: chosen before the page's script ran.
            const isChosen =
                selectedIndex >= 0 &&
                selectedIndex !== drawn &&
                selectedIndex !== placeOf(model.value);
            if (isChosen) await take();
            else write(model.value);
        });

        onUpdated(() => {
            show(model.value);
        });

        useColorCheck('UiInputSelect', box, () => props.color);

        useMisuseCheck(() => {
            if (!isNamedByField(context) && hasNoLabel(control.value))
                warn('UiInputSelect', NO_CONTROL_NAME);
            const isBound = 'onUpdate:modelValue' in (instance?.vnode.props ?? {});
            const isEmpty = model.value === null || (model.value === undefined && isBound);
            if (offset() === 0 && isEmpty)
                warn(
                    'UiInputSelect',
                    'nothing is chosen, and no entry says so: give a `placeholder`.'
                );
        });

        /** One option of the native list. What holds for all of them is asked once, by `drawEntries`. */
        const drawOption = (
            option: ChoiceOption,
            { isDrawnRich, isShut }: { isDrawnRich: boolean; isShut: boolean }
        ): VNode =>
            h(
                'option',
                {
                    key: option.value,
                    // The text of a rich entry holds the note too.
                    ...((isDrawnRich || needsValue(option)) && { value: option.value }),
                    ...(option.value === model.value && { selected: true }),
                    ...((option.disabled === true || isShut) && { disabled: true })
                },
                isDrawnRich
                    ? [slotClass(slots.icon?.({ option }), parts.icon), drawWords(option)]
                    : option.label
            );

        /** All entries, each option with its place in the flat list. */
        const drawEntries = (): VNode[] => {
            const places = new Map(all().map((option, place) => [option, place + offset()]));
            const isDrawnRich = isRich();
            /** The one entry that stays open while the value cannot change. */
            const open = isFixed() ? placeOf(model.value) : undefined;
            const draw = (option: ChoiceOption): VNode =>
                drawOption(option, {
                    isDrawnRich,
                    isShut: open !== undefined && places.get(option) !== open
                });
            return entryBlocks(props.options).flatMap(({ label, options: entries }, index) =>
                label === undefined
                    ? entries.map((option) => draw(option))
                    : [
                          h(
                              'optgroup',
                              { key: `group ${index}`, label },
                              entries.map((option) => draw(option))
                          )
                      ]
            );
        };

        return () => {
            const { wrapper, control: own } = splitAttrs(attrs);
            return h(
                'div',
                mergeProps(
                    {
                        ref: box,
                        class: uiClass(
                            parts.root,
                            optionClasses(options, props),
                            roleClass(props.color)
                        ),
                        ...(props.loading && { 'aria-busy': 'true' })
                    },
                    varStyle(vars, props.vars),
                    wrapper
                ),
                [
                    h(
                        'select',
                        mergeProps(
                            {
                                ref: control,
                                ...(props.label && { 'aria-label': props.label }),
                                ...field.value,
                                ...(props.status === 'error' && { 'aria-invalid': 'true' }),
                                ...(props.readonly && { 'aria-readonly': 'true' }),
                                ...(props.disabled && { disabled: true }),
                                onChange: take
                            },
                            own
                        ),
                        [
                            isRich() && h('button', { key: 'button' }, [h('selectedcontent')]),
                            offset() > 0 &&
                                h(
                                    'option',
                                    {
                                        key: 'placeholder',
                                        value: '',
                                        ...(isFixed() &&
                                            placeOf(model.value) !== 0 && { disabled: true })
                                    },
                                    props.placeholder
                                ),
                            drawEntries()
                        ]
                    )
                ]
            );
        };
    }
});

/** What the event sends: with a `placeholder` its empty entry can be chosen again. */
export type SentSelect<T, TPlaceholder> = TPlaceholder extends string ? T | null : T;

/** The props of `UiInputSelect`. `T` is the type of the values. */
export type UiInputSelectOwnProps<
    T extends ChoiceValue = ChoiceValue,
    TPlaceholder extends string | undefined = undefined
> = Omit<
    OwnProps<typeof UiInputSelectRaw>,
    'modelValue' | 'onUpdate:modelValue' | 'options' | 'placeholder'
> & {
    modelValue?: T | null;
    options: Entries<Offered<T>>;
    placeholder?: TPlaceholder;
    'onUpdate:modelValue'?: Listener<SentSelect<Told<T>, TPlaceholder>, ChoiceValue, T>;
};

/** The native attributes that reach the select. */
type SelectNative = Omit<SelectHTMLAttributes, 'value' | 'multiple' | 'size' | 'placeholder'>;

/** Its event, with the app's own type. */
export type UiInputSelectEmit<T extends ChoiceValue, TPlaceholder extends string | undefined> = (
    event: 'update:modelValue',
    value: SentSelect<Told<T>, TPlaceholder>
) => void;

/** css-ui's select: one of many, in the browser's own list. */
export const UiInputSelect = UiInputSelectRaw as unknown as new <
    T extends ChoiceValue = ChoiceValue,
    TPlaceholder extends string | undefined = undefined
>(
    props: PublicProps<
        UiInputSelectProps<T, TPlaceholder>,
        UiInputSelectSlots<Offered<T>>,
        SelectNative
    >
) => GenericInstance<
    UiInputSelectProps<T, TPlaceholder>,
    UiInputSelectSlots<Offered<T>>,
    UiInputSelectEmit<T, TPlaceholder>,
    SelectNative
>;
