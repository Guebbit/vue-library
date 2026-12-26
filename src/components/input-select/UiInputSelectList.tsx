/**
 * @module
 * css-ui's select box around native checkboxes or radios: a list that opens, with the chosen ones as
 * tags in the box.
 */
import {
    defineComponent,
    Fragment,
    h,
    type HTMLAttributes,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    useModel,
    type VNode,
    type VNodeChild
} from 'vue';
import type { UiInputSelectListProps } from '../../generated/props';
import {
    refuseClick,
    useChoiceGroup,
    useColorCheck,
    useFieldContext,
    useMisuseCheck,
    useUiId
} from '../../composables/index';
import {
    type ChoiceOption,
    type ChoiceValue,
    type Color,
    type GenericInstance,
    hasContent,
    type Held,
    type Listener,
    type Offered,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    partId,
    type PublicProps,
    roleClass,
    type Sent,
    slotClass,
    splitAttrs,
    takesWordsOf,
    type Told,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { disabledBox } from './disabled-box';
import { isCutInDialog, useListOpening } from './list-opening';
import { drawWords, type Entries, entryBlocks, flatOptions, isMatch } from './option-entries';
import { options, parts, vars } from './UiInputSelectList.options';

/** What an app may draw in it. */
export interface UiInputSelectListSlots<T extends ChoiceValue = ChoiceValue> {
    /**
     * An svg or an image before the words of a row. It gets css-ui's class by itself. A row for which it
     * draws nothing has no icon.
     */
    icon?: (scope: { option: ChoiceOption<T> }) => VNodeChild;
    /** The words of a chosen option's tag. Unset, or drawing nothing: its label. */
    tag?: (scope: { option: ChoiceOption<T> }) => VNodeChild;
}

/** css-ui ties the n-th tag to the n-th row by selector, for this many rows. */
const PAIRED_ROWS = 24;

/** Separates the words before and after it for a screen reader; nothing is drawn. */
const LINE_BREAK = '\n';

/** The first text that says something. */
const firstText = (...texts: (string | null | undefined)[]): string =>
    texts.find((text) => text?.trim()) ?? '';

/** The list as declared: what the API tables read. */
export const UiInputSelectListRaw = defineComponent({
    name: 'UiInputSelectList',
    inheritAttrs: false,
    props: {
        /**
         * The chosen value, or a list with `multiple`. Unset: the list keeps it itself.
         *
         * @docType T | null, or T[] with multiple
         */
        modelValue: {
            type: [String, Number, Array] as PropType<ChoiceValue | readonly ChoiceValue[] | null>,
            default: undefined
        },
        /**
         * The rows, or groups of rows under a heading. Each value once. Keep chosen ones in it, or their tag is
         * missing.
         *
         * @docType readonly (ChoiceOption<T> | ChoiceOptionGroup<T>)[]
         */
        options: { type: Array as PropType<Entries>, required: true },
        /**
         * Several values, with checkboxes. Unset: one, with radios.
         *
         * @docType boolean
         */
        multiple: { type: Boolean, default: false },
        /** The accessible name of the list. Unset: the name comes from UiField or `aria-label`. */
        label: { type: String, default: undefined },
        /**
         * The words in the empty box; they stay the name of the control that opens the list. Unset: the words
         * of `label`, else "Choose".
         */
        placeholder: { type: String, default: undefined },
        /** Whether the list is open: `v-model:open`. Unset: closed at first, then the user decides. */
        open: { type: Boolean as PropType<boolean | undefined>, default: undefined },
        /**
         * The list lies over everything, also outside a box that cuts its content. An `open` from the start then
         * shows only once the page's script runs. Unset: a `<details>`.
         *
         * @docGroup behaviour
         */
        popover: { type: Boolean, default: false },
        /**
         * A cross on each tag, for the pointer; the keyboard takes a tag away in the list. Only with `multiple`.
         */
        removable: { type: Boolean, default: false },
        /** One line: the chosen ones are counted, not shown. */
        compact: { type: Boolean, default: false },
        /** With `compact`: the words after the number, "3 days chosen". */
        countText: { type: String, default: 'chosen' },
        /** A search box in the list that hides the rows without its text. */
        filterable: { type: Boolean, default: false },
        /** The words in the empty search box. */
        filterPlaceholder: { type: String, default: 'Filter' },
        /** The accessible name of the search box. Unset: the words of `filterPlaceholder`. */
        filterLabel: { type: String, default: undefined },
        /** Shown when no row is left. */
        emptyText: { type: String, default: 'Nothing found' },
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
         * A turning ring and `aria-busy`. The value cannot be changed meanwhile; focus, opening and filter stay in use.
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
         * The chosen value; with `multiple` a new list, the newest last. A form's reset sends the
         * first value again: `null` where there was none, which the type leaves out so that
         * `v-model` takes a plain `ref`.
         *
         * @docType [value: T], or [value: T[]] with multiple
         */
        'update:modelValue': (_value: ChoiceValue | ChoiceValue[]) => true,
        /** The list opened or closed. */
        'update:open': (_open: boolean) => true,
        /** The text of the filter, at each change; empty when the list closes. */
        filter: (_text: string) => true
    },
    slots: Object as SlotsType<UiInputSelectListSlots>,
    setup(props, { attrs, slots, emit }) {
        const box = shallowRef<HTMLElement | null>(null);

        const details = shallowRef<HTMLDetailsElement | null>(null);

        const toggle = shallowRef<HTMLElement | null>(null);

        const list = shallowRef<HTMLElement | null>(null);

        const text = shallowRef('');

        const model = useModel(props, 'modelValue');

        const id = useUiId();

        const context = useFieldContext();

        const all = (): ChoiceOption[] => flatOptions(props.options);

        const isFixed = (): boolean => props.readonly || props.loading;

        const setText = (next: string): void => {
            if (next === text.value) return;
            text.value = next;
            emit('filter', next);
        };

        const clearText = (): void => {
            setText('');
        };

        const choice = useChoiceGroup(props, attrs, {
            component: 'UiInputSelectList',
            model,
            group: list,
            selector: `.${parts.option} > input`,
            options: all,
            // Data that is not there yet gives `null`.
            isMultiple: () => (props.multiple as boolean | null) === true,
            isFixed,
            onReset: clearText
        });

        const opening = useListOpening({
            props,
            box,
            details,
            toggle,
            list,
            onClosed: clearText
        });

        useColorCheck('UiInputSelectList', box, () => props.color);

        useMisuseCheck(() => {
            if (props.removable && !props.multiple)
                warn('UiInputSelectList', '`removable` does nothing without `multiple`.');
            if (!props.popover && opening.isOpen.value && list.value && isCutInDialog(list.value))
                warn(
                    'UiInputSelectList',
                    'the dialog around it cuts the open list: set `popover`.'
                );
        });

        const tagId = (place: number): string => partId(id.value, `tag-${place}`);

        const optionId = (place: number): string => partId(id.value, `option-${place}`);

        const hasCrosses = (): boolean => props.removable && props.multiple;

        const isShown = (option: ChoiceOption): boolean =>
            !props.filterable || isMatch(option, text.value);

        /** Enter never sends the form around it. On a row it closes the list. */
        const onRowKeydown = (event: KeyboardEvent): void => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            opening.close(true);
        };

        /** A pointer has just pressed the words of a row; the click of its control follows. */
        let isWordPressed = false;

        const onRowClick = ({ target, detail }: MouseEvent): void => {
            isWordPressed = !(target instanceof HTMLInputElement) && detail > 0;
        };

        /**
         * `detail` counts the presses of a pointer; the arrow keys give 0. In WebKit a press on the words gives
         * 0 here too.
         */
        const onControlClick = ({ detail }: MouseEvent): void => {
            const isPointer = detail > 0 || isWordPressed;
            isWordPressed = false;
            if (!props.multiple && !isFixed() && isPointer) opening.close(true);
        };

        /** Its words do what the toggle under them does, its cross only takes it away. */
        const onTagClick = ({ target }: MouseEvent): void => {
            if (!(target as Element).closest(`.${parts.remove}`)) opening.onPress();
        };

        /** What is chosen, in the box. */
        const drawTag = (option: ChoiceOption, place: number): VNode => {
            const isTicked = choice.isTicked(option.value);
            const isStuck = isFixed() || props.disabled || (isTicked && option.disabled === true);
            return h(
                'span',
                {
                    key: option.value,
                    class: uiClass(parts.tag),
                    ...(isTicked && { id: tagId(place) }),
                    // css-ui lays the tags over the toggle.
                    ...(!props.disabled && {
                        onPointerdown: opening.onPressStart,
                        onClick: onTagClick
                    })
                },
                [
                    orText(slots.tag?.({ option }), option.label),
                    hasCrosses() &&
                        !isStuck &&
                        h('label', { class: uiClass(parts.remove), for: optionId(place) })
                ]
            );
        };

        const isOff = ({ disabled }: ChoiceOption): boolean => props.disabled || disabled === true;

        const drawRow = (option: ChoiceOption, place: number): VNode => {
            const icon = slots.icon?.({ option });
            const isRich = hasContent(icon) || Boolean(option.note);
            return h(
                'label',
                {
                    key: option.value,
                    class: uiClass(parts.option),
                    hidden: !isShown(option),
                    // A row that is off sends no click to its control.
                    ...(!isOff(option) && { onClick: onRowClick })
                },
                [
                    h(
                        'input',
                        mergeProps(
                            {
                                ...(hasCrosses() && { id: optionId(place) }),
                                onClick: onControlClick,
                                onKeydown: onRowKeydown,
                                onInvalid: opening.onInvalid
                            },
                            choice.inputAttrs(option)
                        )
                    ),
                    slotClass(icon, parts.icon),
                    isRich ? drawWords(option) : ` ${option.label}`
                ]
            );
        };

        const drawFilter = (): VNode => {
            const words = firstText(props.filterPlaceholder, 'Filter');
            return h('input', {
                key: 'filter',
                class: uiClass(parts.filter),
                type: 'search',
                'aria-label': firstText(props.filterLabel, words),
                placeholder: words,
                disabled: props.disabled,
                value: text.value || undefined,
                onInput: ({ target }: Event) => {
                    setText((target as HTMLInputElement).value);
                },
                onKeydown: (event: KeyboardEvent) => {
                    if (event.key === 'Enter') event.preventDefault();
                }
            });
        };

        /** Everything in the list. The place of a row is the one in the flat list. */
        const drawRows = (rows: readonly ChoiceOption[]): VNodeChild[] => {
            const places = new Map(rows.map((option, place) => [option, place]));
            return [
                props.filterable && drawFilter(),
                entryBlocks(props.options).map(({ label, options: entries }, index) =>
                    h(Fragment, { key: `block ${index}` }, [
                        label !== undefined &&
                            h(
                                'span',
                                {
                                    key: 'heading',
                                    class: uiClass(parts.group),
                                    hidden: entries.every((option) => !isShown(option))
                                },
                                label
                            ),
                        entries.map((option) => drawRow(option, places.get(option) ?? -1))
                    ])
                ),
                (props.filterable || rows.length === 0) &&
                    h(
                        'p',
                        { key: 'empty', class: uiClass(parts.empty) },
                        firstText(props.emptyText, 'Nothing found')
                    )
            ];
        };

        /** What stands on the control that opens the list. */
        const drawToggle = (chosen: number, isPaired: boolean): VNodeChild[] => {
            const words = firstText(props.countText, 'chosen');
            return [
                h(
                    'span',
                    { class: uiClass(parts.placeholder) },
                    firstText(props.placeholder, props.label, 'Choose')
                ),
                props.compact &&
                    (isPaired
                        ? // css-ui counts the ticks itself and writes the number before the words.
                          [LINE_BREAK, h('span', { class: uiClass(parts.count) }, words)]
                        : chosen > 0 && [LINE_BREAK, h('span', `${chosen} ${words}`)])
            ];
        };

        return () => {
            const { wrapper, control: own } = splitAttrs(attrs);
            const rows = all();
            const isPaired = rows.length <= PAIRED_ROWS;
            const chosen = rows.flatMap(({ value }, place) =>
                choice.isTicked(value) ? [place] : []
            );
            const labelId = context?.labelId.value;
            const groupAttrs = mergeProps(
                { ref: list, class: uiClass(parts.list) },
                choice.attributes(),
                own
            );
            const listId = (groupAttrs.id as string | undefined) ?? partId(id.value, 'list');
            const describedBy = uiClass(
                chosen.map((place) => tagId(place)),
                context?.describedBy.value
            );
            const toggleAttrs = {
                ref: toggle,
                class: uiClass(parts.toggle),
                ...(labelId && {
                    id: partId(id.value, 'toggle'),
                    'aria-labelledby': `${labelId} ${partId(id.value, 'toggle')}`
                }),
                ...(describedBy && { 'aria-describedby': describedBy })
            };
            const inToggle = drawToggle(chosen.length, isPaired);
            return h(
                'div',
                mergeProps(
                    {
                        ref: box,
                        class: uiClass(
                            parts.root,
                            isPaired && parts.paired,
                            optionClasses(options, { ...props, status: choice.status() }),
                            roleClass(props.color)
                        ),
                        ...(props.loading && { 'aria-busy': 'true' }),
                        ...(props.disabled && disabledBox(props.label, labelId)),
                        onKeydown: opening.onKeydown,
                        onFocusout: opening.onFocusout
                    },
                    varStyle(vars, props.vars),
                    wrapper
                ),
                [
                    rows.flatMap((option, place) =>
                        isPaired || chosen.includes(place) ? [drawTag(option, place)] : []
                    ),
                    props.popover
                        ? h(Fragment, { key: 'popover' }, [
                              h(
                                  'button',
                                  {
                                      ...toggleAttrs,
                                      type: 'button',
                                      popovertarget: listId,
                                      disabled: props.disabled
                                  },
                                  inToggle
                              ),
                              h(
                                  'div',
                                  mergeProps(groupAttrs, {
                                      id: listId,
                                      popover: '',
                                      onToggle: opening.onToggle
                                  }),
                                  drawRows(rows)
                              )
                          ])
                        : h(
                              'details',
                              {
                                  key: 'details',
                                  ref: details,
                                  open: opening.isOpen.value,
                                  onToggle: opening.onToggle
                              },
                              [
                                  h(
                                      'summary',
                                      {
                                          ...toggleAttrs,
                                          ...(props.disabled && {
                                              'aria-disabled': 'true',
                                              tabindex: -1,
                                              onClick: refuseClick
                                          })
                                      },
                                      inToggle
                                  ),
                                  h('div', groupAttrs, drawRows(rows))
                              ]
                          )
                ]
            );
        };
    }
});

/** The props of `UiInputSelectList`. `T` is the type of the values. */
export type UiInputSelectListOwnProps<
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = false
> = Omit<
    OwnProps<typeof UiInputSelectListRaw>,
    'modelValue' | 'options' | 'multiple' | 'onUpdate:modelValue'
> & {
    modelValue?: Held<T, TMultiple>;
    options: Entries<Offered<T>>;
    multiple?: TMultiple;
    'onUpdate:modelValue'?: Listener<Sent<Told<T>, TMultiple>, undefined, TMultiple>;
};

/** The native attributes that reach the list. */
type ListNative = Omit<HTMLAttributes, 'onToggle'>;

/** Its events, with the app's own type. */
export interface UiInputSelectListEmit<
    T extends ChoiceValue,
    TMultiple extends boolean | undefined
> {
    (event: 'update:modelValue', value: Sent<Told<T>, TMultiple>): void;
    (event: 'update:open', open: boolean): void;
    (event: 'filter', text: string): void;
}

/** css-ui's select with checkboxes or radios in a list that opens. */
export const UiInputSelectList = UiInputSelectListRaw as unknown as new <
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = false
>(
    props: PublicProps<
        UiInputSelectListProps<T, TMultiple>,
        UiInputSelectListSlots<Offered<T>>,
        ListNative
    >
) => GenericInstance<
    UiInputSelectListProps<T, TMultiple>,
    UiInputSelectListSlots<Offered<T>>,
    UiInputSelectListEmit<T, TMultiple>,
    ListNative
>;
