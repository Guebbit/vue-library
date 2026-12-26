/**
 * @module
 * css-ui's select box around one text box: the user writes tags, and each stands in the box with a
 * cross.
 */
import {
    defineComponent,
    h,
    type InputHTMLAttributes,
    mergeProps,
    nextTick,
    type PropType,
    shallowRef,
    useModel,
    type VNode,
    watch
} from 'vue';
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
    type Color,
    NO_CONTROL_NAME,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    splitAttrs,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { disabledBox } from './disabled-box';
import { options, parts, vars } from './UiInputSelectTags.options';

/** Safari sends the Enter that ends a composed text after the end, with this code. */
const COMPOSED_KEY_CODE = 229;

/** Whether a key belongs to a text that is still being composed, as in Japanese. */
const isComposed = (event: KeyboardEvent): boolean =>
    // eslint-disable-next-line @typescript-eslint/no-deprecated, unicorn/prefer-keyboard-event-key -- the only sign Safari gives.
    event.isComposing || event.keyCode === COMPOSED_KEY_CODE;

/** The tags as declared: what the API tables read. */
export const UiInputSelectTagsRaw = defineComponent({
    name: 'UiInputSelectTags',
    inheritAttrs: false,
    props: {
        /** The tags. Unset: the box keeps them itself. */
        modelValue: { type: Array as PropType<readonly string[]>, default: undefined },
        /**
         * The accessible name of the text box, such as "Add a guest". Unset: the name comes from UiField.
         */
        label: { type: String, default: undefined },
        /** Name in a form: each tag is sent under it. Unset: nothing is sent. */
        name: { type: String, default: undefined },
        /** Id of the form it belongs to. Unset: the form around it. */
        form: { type: String, default: undefined },
        /**
         * Says why a tag is wrong, in a few words: "not an address". The tag is marked and its cross says the
         * reason. It is still sent. Unset: no tag is wrong.
         */
        tagError: {
            type: Function as PropType<(tag: string) => string | undefined>,
            default: undefined
        },
        /** First word of the name of each cross; the tag follows. */
        removeLabel: { type: String, default: 'Remove' },
        /** Tags that cannot be removed: they have no cross. Unset: all can. */
        fixed: { type: Array as PropType<readonly string[]>, default: undefined },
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
         * A turning ring and `aria-busy`. The value cannot be changed meanwhile; focus and copying stay in use.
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
        /** A new list, the new tag last. */
        'update:modelValue': (_value: string[]) => true
    },
    setup(props, { attrs }) {
        const box = shallowRef<HTMLElement | null>(null);

        const control = shallowRef<HTMLInputElement | null>(null);

        const model = useModel(props, 'modelValue');

        const context = useFieldContext();

        const field = useFieldControl('single');

        /** Data that is not there yet may be `null`, or have holes. */
        const tags = (): string[] =>
            ((model.value ?? []) as (string | null | undefined)[]).filter(
                (tag): tag is string => typeof tag === 'string'
            );

        const isStill = (): boolean => props.readonly || props.loading;

        const isPinned = (tag: string): boolean => props.fixed?.includes(tag) === true;

        useFormReset(
            () => control.value,
            model,
            () => {
                if (control.value) control.value.value = '';
            }
        );

        useColorCheck('UiInputSelectTags', box, () => props.color);

        useMisuseCheck(() => {
            if (!isNamedByField(context) && hasNoLabel(control.value))
                warn('UiInputSelectTags', NO_CONTROL_NAME);
        });

        const crosses = (): HTMLElement[] => [
            ...(box.value?.querySelectorAll<HTMLElement>(`.${parts.remove}`) ?? [])
        ];

        const remove = (place: number): void => {
            model.value = tags().filter((_, index) => index !== place);
        };

        /** A pressed cross goes away with its tag, so the focus moves to the one now at its place. */
        const onCross = async (event: MouseEvent, place: number): Promise<void> => {
            const cross = crosses().indexOf(event.currentTarget as HTMLElement);
            remove(place);
            await nextTick();
            const left = crosses();
            (left.at(cross) ?? left.at(-1) ?? control.value)?.focus();
        };

        /** The tag that was sent last, until the list holds it: the app may refuse it, or take its time. */
        const sent = shallowRef<string>();

        const add = (element: HTMLInputElement): void => {
            const tag = element.value.trim();
            const present = tags();
            if (isStill() || tag === '' || present.includes(tag)) return;
            sent.value = tag;
            model.value = [...present, tag];
        };

        watch(
            () => sent.value !== undefined && tags().includes(sent.value),
            (isTaken) => {
                if (!isTaken) return;
                // Not what the user has typed since.
                if (control.value?.value.trim() === sent.value) control.value!.value = '';
                sent.value = undefined;
            },
            { flush: 'post' }
        );

        const onKeydown = (event: KeyboardEvent): void => {
            const element = control.value;
            if (!element || isComposed(event)) return;
            if (event.key === 'Enter') {
                // Never sends the form around it.
                event.preventDefault();
                // A held key would send a refused tag again and again.
                if (!event.repeat) add(element);
                return;
            }
            const last = tags().at(-1);
            const isTaking =
                event.key === 'Backspace' &&
                !event.repeat &&
                !isStill() &&
                element.value === '' &&
                last !== undefined &&
                !isPinned(last);
            if (isTaking) remove(tags().length - 1);
        };

        const drawTag = (tag: string, place: number, twin: number): VNode => {
            const reason = (props.tagError as typeof props.tagError | null)?.(tag);
            const name = `${(props.removeLabel as string | null) ?? 'Remove'} ${tag}`;
            return h(
                'span',
                {
                    key: `${twin} ${tag}`,
                    class: uiClass(parts.tag, reason && parts.tagError)
                },
                [
                    tag,
                    !isPinned(tag) &&
                        !isStill() &&
                        h('button', {
                            type: 'button',
                            class: uiClass(parts.remove),
                            'aria-label': reason ? `${name}, ${reason}` : name,
                            disabled: props.disabled,
                            onClick: (event: MouseEvent) => onCross(event, place)
                        })
                ]
            );
        };

        return () => {
            const { wrapper, control: rest } = splitAttrs(attrs);
            const { required = field.value.required, ...own } = rest;
            const present = tags();
            const labelId = context?.labelId.value;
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
                        ...(props.loading && { 'aria-busy': 'true' }),
                        ...(props.disabled && disabledBox(props.label, labelId))
                    },
                    varStyle(vars, props.vars),
                    wrapper
                ),
                [
                    present.map((tag, place) =>
                        drawTag(
                            tag,
                            place,
                            present.slice(0, place).filter((other) => other === tag).length
                        )
                    ),
                    h(
                        'input',
                        mergeProps(
                            {
                                key: 'text',
                                ref: control,
                                type: 'text',
                                ...(props.form && { form: props.form }),
                                ...(props.label && { 'aria-label': props.label }),
                                ...field.value,
                                ...(props.status === 'error' && { 'aria-invalid': 'true' }),
                                ...(props.disabled && { disabled: true }),
                                ...(isStill() && { readonly: true }),
                                onKeydown
                            },
                            own,
                            // The browser only sees the text box: with a tag there is an answer.
                            {
                                required:
                                    (required === true || required === '') && present.length === 0
                            }
                        )
                    ),
                    props.name
                        ? present.map((tag, place) =>
                              h('input', {
                                  key: `sent ${place}`,
                                  type: 'hidden',
                                  name: props.name,
                                  ...(props.form && { form: props.form }),
                                  value: tag,
                                  disabled: props.disabled
                              })
                          )
                        : undefined
                ]
            );
        };
    }
});

/** What `UiInputSelectTags` takes beside the native attributes of its text box. */
export type UiInputSelectTagsProps = OwnProps<typeof UiInputSelectTagsRaw>;

/** css-ui's select box for tags the user writes. */
export const UiInputSelectTags = UiInputSelectTagsRaw as unknown as PublicComponent<
    typeof UiInputSelectTagsRaw,
    Omit<InputHTMLAttributes, 'value' | 'type' | 'checked'>
>;
