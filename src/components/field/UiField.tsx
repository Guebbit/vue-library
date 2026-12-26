/**
 * @module
 * css-ui's field: the label, the hint, the error and the counter around a form control, or around
 * a group of them. It hands its ids and its state down to the control by provide/inject.
 */
import {
    computed,
    type ComputedRef,
    defineComponent,
    h,
    type HTMLAttributes,
    onMounted,
    onUpdated,
    type PropType,
    provide,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck, useUiId } from '../../composables/index';
import {
    inPlaces,
    type Color,
    type FieldContext,
    fieldControlAttrs,
    type FieldControlAttrs,
    fieldKey,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    partId,
    type PublicComponent,
    roleClass,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { INVALID_BY_HAND, options, parts, vars } from './UiField.options';

/** The controls whose text decides where a floating label stands. */
const TEXT_CONTROLS = [
    'textarea',
    ...['text', 'email', 'password', 'search', 'tel', 'url', 'number'].map(
        (type) => `input[type="${type}"]`
    ),
    'input:not([type])'
].join(',');

/** What css-ui places by itself; any other child of the root stands in the control's place. */
const PLACED = [parts.label, parts.hint, parts.error, parts.counter];

/** A control that asks for `v-bind="control"`. While one loads there is none, and nothing is wrong. */
const NATIVE_CONTROL = ':is(input:not([type="hidden"]), select, textarea, button)';

/** What a click on the label focuses where the browser finds nothing: the first of these in use. */
const FOCUS_ORDER = [':is(summary, [popovertarget])', 'input:checked', NATIVE_CONTROL];

/** What takes no click for the label around it. */
const INTERACTIVE = 'a, button, input, select, textarea';

/** The field as declared: what the API tables read. */
export const UiFieldRaw = defineComponent({
    name: 'UiField',
    props: {
        /** The visible label. It names the control, or the group with `group`. */
        label: { type: String, required: true },
        /** A line of help under the control, read after its name. Unset or empty: no line. */
        hint: { type: String, default: undefined },
        /**
         * What is wrong. A text makes the field invalid and takes the place of the hint. An empty
         * text keeps the line's room, so nothing moves and a screen reader hears the text when it
         * comes. Unset: no line.
         */
        error: { type: String, default: undefined },
        /**
         * Unset follows `error`. `false` with an `error`: the text waits until the browser's own
         * check fails. `true` without an `error` hides the hint and shows nothing in its place.
         */
        invalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
        /** A short text at the end of the line, such as `46 / 140`. Your app writes it. Unset: none. */
        counter: { type: String, default: undefined },
        /**
         * Draws the star and makes the control inside required. With `group`, checkboxes get only
         * the star.
         */
        required: { type: Boolean, default: false },
        /**
         * Where the label stands. `horizontal`: beside the control when the field is 30em wide.
         * `floating`: inside the empty control, which needs a `placeholder`, a space is enough.
         * Unset: above, `stacked`.
         *
         * @docDefault stacked
         */
        layout: {
            type: String as PropType<OptionValue<typeof options, 'layout'>>,
            default: undefined
        },
        /**
         * Several controls under one label. Each control needs a name of its own.
         *
         * @docGroup behaviour
         */
        group: { type: Boolean, default: false },
        /**
         * Id of the control; with `group`, of the field itself. Set it here and not on the control.
         * Unset: made by Vue.
         */
        id: { type: String, default: undefined },
        /**
         * Colour role: the label while the field is in use, and the line of a plain native control.
         * A `UiInput` inside has a `color` of its own. Unset takes the role around it.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * One control, or several with `group`. Our own controls need nothing. On a native one write
         * `v-bind="control"`: id, description and state. With `group` it holds only the state; leave
         * it off checkboxes, `required` would ask for every one.
         */
        default?: (scope: { control: FieldControlAttrs }) => VNodeChild;
        /** Replaces the text of the label. */
        label?: () => VNodeChild;
        /** Replaces the text of the hint. */
        hint?: () => VNodeChild;
        /**
         * Replaces the text of the error. The slot alone does not make the field invalid: set
         * `invalid`.
         */
        error?: () => VNodeChild;
        /** Replaces the text of the counter. */
        counter?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        const id = useUiId(() => props.id);

        /** Whether a `<label for>` can point at what took the id: a radio group is no such element. */
        const isLabelable = shallowRef(true);

        const isInvalid = computed(() => props.invalid ?? Boolean(props.error));

        // Written by the render, which alone knows the slots that draw something, and read by the
        // control inside, which renders after it.
        const describedBy = shallowRef<string>();

        const errorId = shallowRef<string>();

        /** An id for the control, which a group keeps to itself. */
        const forControl = (value: () => string | undefined): ComputedRef<string | undefined> =>
            computed(() => (props.group ? undefined : value()));

        const context: FieldContext = {
            controlId: forControl(() => id.value),
            labelId: forControl(() => partId(id.value, 'label')),
            describedBy: forControl(() => describedBy.value),
            errorId: forControl(() => errorId.value),
            invalid: isInvalid,
            required: computed(() => props.required),
            enter: () => {
                readControl();
            }
        };

        provide(fieldKey, context);

        useColorCheck('UiField', root, () => props.color);

        /** What took the field's id: the control, or two of them by mistake. */
        const controlsIn = (field: HTMLElement): Element[] =>
            [...field.querySelectorAll('[id]')].filter((element) => element.id === id.value);

        /** Looks whether a label can point at the control. */
        const readControl = (): void => {
            const control = !props.group && root.value && controlsIn(root.value).at(0);
            if (control) isLabelable.value = 'labels' in control;
        };

        /** A label points at one native control only: in a group or a list of ours nothing would happen. */
        const onLabelClick = ({ currentTarget, target }: MouseEvent): void => {
            const label = currentTarget as HTMLLabelElement;
            if (label.control || (target as Element).closest(INTERACTIVE)) return;
            FOCUS_ORDER.map((selector) =>
                [...(root.value?.querySelectorAll<HTMLElement>(selector) ?? [])].find(
                    (element) => !element.matches(':disabled, [aria-disabled="true"]')
                )
            )
                .find((element) => element !== undefined)
                ?.focus();
        };

        onMounted(readControl);

        onUpdated(readControl);

        /** Looks at the one control: did it take the id, is it alone. */
        const checkControl = (field: HTMLElement): void => {
            const controls = controlsIn(field);
            const control = controls.at(0);
            const inPlace = [...field.children].filter((child) =>
                PLACED.every((name) => !child.classList.contains(name))
            );
            if (
                !control &&
                field.querySelector(NATIVE_CONTROL) &&
                !field.querySelector(`${NATIVE_CONTROL}[id]`)
            )
                warn(
                    'UiField',
                    'nothing in the slot took the field\'s id: write `v-bind="control"` on a native control.'
                );
            if (controls.length > 1 || inPlace.length > 1)
                warn('UiField', 'two controls in one field, one on top of the other: use `group`.');
            if (
                props.layout === 'floating' &&
                control?.matches(TEXT_CONTROLS) &&
                !control.getAttribute('placeholder')
            )
                warn(
                    'UiField',
                    '`floating` needs a `placeholder` on the control, a space is enough.'
                );
        };

        // What only the finished page shows.
        useMisuseCheck(() => {
            const field = root.value;
            if (!field) return;
            if (!props.group) checkControl(field);
            else if (props.layout === 'floating')
                warn('UiField', '`floating` needs one text control, and this is a group.');
            if (
                isInvalid.value &&
                field.querySelector(NATIVE_CONTROL) &&
                !field.querySelector('[aria-invalid="true"]') &&
                !field.classList.contains(INVALID_BY_HAND)
            )
                warn(
                    'UiField',
                    `the error stays hidden, because no control says \`aria-invalid\`: write \`v-bind="control"\`, or the class \`${INVALID_BY_HAND}\` on the field.`
                );
        });

        /** What a line shows: its slot, else its text, else nothing. Asks each slot once. */
        const contentOf = (name: 'hint' | 'error' | 'counter'): VNodeChild =>
            orText(slots[name]?.(), props[name]) || undefined;

        return () => {
            const ofPart = (part: string): string => partId(id.value, part);
            const hint = contentOf('hint');
            const counter = contentOf('counter');
            const error = contentOf('error');

            const description =
                [
                    hint && ofPart('hint'),
                    counter && ofPart('counter'),
                    // A hidden error is never named: it would be read at every visit.
                    error && isInvalid.value && ofPart('error')
                ]
                    .filter(Boolean)
                    .join(' ') || undefined;
            const shownErrorId = error ? ofPart('error') : undefined;
            // Written and never read here: reading them would draw the field twice at each change.
            describedBy.value = description;
            errorId.value = shownErrorId;
            const control = fieldControlAttrs(
                {
                    ...context,
                    describedBy: forControl(() => description),
                    errorId: forControl(() => shownErrorId)
                },
                'single'
            );

            const isRow = props.layout === 'horizontal';
            const labelTag = isRow ? 'span' : 'legend';
            const groupAttributes = {
                ...(isRow && { role: 'group', 'aria-labelledby': ofPart('label') }),
                ...(props.id && { id: props.id }),
                ...(description && { 'aria-describedby': description })
            };
            const labelAttributes = { class: uiClass(parts.label), id: ofPart('label') };
            const labelContent = [orText(slots.label?.(), props.label)];
            const content = slots.default?.({ control });

            return h(
                props.group && !isRow ? 'fieldset' : 'div',
                {
                    ...varStyle(vars, props.vars),
                    ...(props.group && groupAttributes),
                    ref: root,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )
                },
                inPlaces([
                    props.group
                        ? h(labelTag, labelAttributes, labelContent)
                        : h(
                              'label',
                              {
                                  ...labelAttributes,
                                  ...(isLabelable.value && { for: id.value }),
                                  onClick: onLabelClick
                              },
                              labelContent
                          ),
                    props.group ? <div class={uiClass(parts.group)}>{content}</div> : content,
                    hint && (
                        <p class={uiClass(parts.hint)} id={ofPart('hint')}>
                            {hint}
                        </p>
                    ),
                    (error ?? props.error ?? undefined) !== undefined && (
                        <p class={uiClass(parts.error)} id={ofPart('error')} aria-live="polite">
                            {error}
                        </p>
                    ),
                    counter && (
                        <span class={uiClass(parts.counter)} id={ofPart('counter')}>
                            {counter}
                        </span>
                    )
                ])
            );
        };
    }
});

/** css-ui's field around a form control: a `<div>`, or a `<fieldset>` with `group`. */
export const UiField = UiFieldRaw as unknown as PublicComponent<typeof UiFieldRaw, HTMLAttributes>;

/** What `UiField` takes beside the native attributes of its root. */
export type UiFieldProps = OwnProps<typeof UiFieldRaw>;
