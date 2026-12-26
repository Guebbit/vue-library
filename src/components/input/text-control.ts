/**
 * @module
 * What `UiInput` and `UiInputTextarea` share: one box around one native control, its value, and
 * what stands beside it.
 */
import {
    h,
    mergeProps,
    onMounted,
    type SetupContext,
    shallowRef,
    useModel,
    type VNode,
    type VNodeChild,
    vModelText,
    withDirectives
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
    inPlaces,
    type Color,
    type InputType,
    NO_CONTROL_NAME,
    optionClasses,
    type OptionValues,
    orText,
    roleClass,
    slotClass,
    splitAttrs,
    uiClass,
    VALUE_NOT_WRITTEN,
    type Vars,
    varStyle,
    type VarTable,
    warn
} from '../../internal/index';
import { options, parts } from './UiInput.options';

/** What the box holds: text, a number, or `null` for an empty number. */
type TextValue = string | number | null;

/** The slots of both components, in the order they are drawn. */
export interface TextControlSlots {
    /** An svg or an icon component before the value. It gets css-ui's class by itself. */
    icon?: () => VNodeChild;
    /**
     * Buttons before the value. A native `<button>` gets css-ui's class; an icon inside it needs
     * `class="input-icon"`.
     */
    start?: () => VNodeChild;
    /** Replaces the text of `prefix`. */
    prefix?: () => VNodeChild;
    /** Replaces the text of `suffix`. */
    suffix?: () => VNodeChild;
    /** Buttons after the value. As `start`. */
    end?: () => VNodeChild;
}

/** The props both components have. */
interface TextControlProps extends OptionValues<typeof options> {
    readonly modelValue?: TextValue;
    readonly modelModifiers?: { trim?: boolean; lazy?: boolean };
    readonly label?: string;
    readonly color?: Color;
    readonly readonly?: boolean;
    readonly prefix?: string;
    readonly suffix?: string;
    readonly vars?: Vars<VarTable>;
}

/** What differs between the two. */
interface TextControlSettings {
    /** The component's Vue name, for warnings. */
    name: string;
    tag: 'input' | 'textarea';
    /** The variables it offers. */
    vars: VarTable;
    /** The native type; an input's only. */
    type?: () => InputType;
    /** The native width in characters; an input's only. */
    htmlSize?: () => number | undefined;
}

/** A native `<button>` in a slot gets css-ui's class, anything else keeps its own. */
const buttonClass = ({ type }: VNode): string | undefined =>
    type === 'button' ? parts.button : undefined;

/**
 * The setup of a text control. `class` and `style` go on the box, every other attribute on the
 * control, where it wins over what a Field gives.
 *
 * @param props - the component's props
 * @param context - its attributes and slots
 * @param settings - what is different between input and textarea
 * @returns the render function
 */
export const useTextControl = (
    props: TextControlProps,
    { attrs, slots }: { attrs: SetupContext['attrs']; slots: Readonly<TextControlSlots> },
    settings: TextControlSettings
): (() => VNode) => {
    const box = shallowRef<HTMLElement | null>(null);

    const control = shallowRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

    const model = useModel(props, 'modelValue');

    const context = useFieldContext();

    const field = useFieldControl('single', () => props.label);

    useFormReset(
        () => control.value,
        model,
        (value) => {
            if (!control.value) return;
            const text = String(value ?? '');
            control.value.defaultValue = text;
            control.value.value = text;
        }
    );

    // The value a server writes into its html. Vue sets only the state, so without this the same
    // control would be another one when it is drawn in the browser.
    onMounted(() => {
        const first = model.value ?? undefined;
        if (control.value && first !== undefined) control.value.defaultValue = String(first);
    });

    useColorCheck(settings.name, box, () => props.color);

    useMisuseCheck(() => {
        if (attrs.value !== undefined) warn(settings.name, VALUE_NOT_WRITTEN);
        if (!isNamedByField(context) && hasNoLabel(control.value))
            warn(settings.name, NO_CONTROL_NAME);
    });

    /** The native control, with the value held by Vue's own directive for `v-model` on a text box. */
    const drawControl = (own: Record<string, unknown>): VNode => {
        const type = settings.type?.();
        const htmlSize = settings.htmlSize?.();
        const isNumber = type === 'number';
        const node = h(settings.tag, {
            // The directive asks only once whether this is a number, so that needs a new element.
            // And with a key the control stays the same one when something appears beside it.
            key: isNumber ? 'number' : 'text',
            ref: control,
            ...(type && { type }),
            ...(htmlSize !== undefined && { size: htmlSize }),
            ...(props.label && { 'aria-label': props.label }),
            ...field.value,
            ...(props.status === 'error' && { 'aria-invalid': 'true' }),
            ...(props.disabled && { disabled: true }),
            ...(props.readonly && { readonly: true }),
            ...own,
            'onUpdate:modelValue': (value: string | number) => {
                model.value = isNumber && value === '' ? null : value;
            }
        });
        return withDirectives(node, [
            [vModelText, model.value, undefined, props.modelModifiers ?? {}]
        ]);
    };

    /** The unit before or after the value; nothing when there is none. */
    const drawUnit = (part: 'prefix' | 'suffix'): VNode | undefined => {
        const content = orText(slots[part]?.(), props[part]);
        return content
            ? h('span', { class: uiClass(parts[part]), 'aria-hidden': 'true' }, [content])
            : undefined;
    };

    return () => {
        const { wrapper, control: rest } = splitAttrs(attrs);
        const { value: _native, ...own } = rest;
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
                varStyle(settings.vars, props.vars),
                wrapper
            ),
            inPlaces([
                slotClass(slots.icon?.(), parts.icon),
                slotClass(slots.start?.(), buttonClass),
                drawUnit('prefix'),
                drawControl(own),
                drawUnit('suffix'),
                slotClass(slots.end?.(), buttonClass)
            ])
        );
    };
};
