/**
 * @module
 * The label around one native control: what Checkbox, Radio, Switch and Card share.
 */
import {
    computed,
    getCurrentInstance,
    h,
    inject,
    type InputHTMLAttributes,
    mergeProps,
    nextTick,
    onMounted,
    onUpdated,
    type SetupContext,
    shallowRef,
    useModel,
    type VNode,
    type VNodeChild
} from 'vue';
import {
    boxRule,
    type ChoiceMember,
    isNamedByField,
    oneRule,
    useChoiceControl,
    useColorCheck,
    useFieldContext,
    useFieldControl,
    useFormReset,
    useMisuseCheck
} from '../../composables/index';
import {
    type ChoiceValue,
    orText,
    roleClass,
    splitAttrs,
    uiClass,
    type Vars,
    varStyle,
    type VarTable,
    warn
} from '../../internal/index';
import { choiceGroupKey, type ChoiceLooks } from './choice-group-context';

/** The slots of Checkbox, Radio and Switch. */
export interface ChoiceTextSlots {
    /** The text. Wins over `label`. */
    default?: () => VNodeChild;
    /** Replaces the text of `note`. */
    note?: () => VNodeChild;
}

/** The native attributes that reach the control. */
export type ChoiceInputAttributes = Omit<InputHTMLAttributes, 'checked' | 'type'>;

/** The props the four have. */
interface ChoiceLabelProps extends ChoiceLooks {
    readonly modelValue?: unknown;
    readonly value?: ChoiceValue;
    readonly indeterminate?: boolean;
    readonly disabled?: boolean;
    readonly readonly?: boolean;
    readonly vars?: Vars<VarTable>;
}

/** The looks as they are drawn, the group's included. */
interface ChoiceState extends ChoiceLooks {
    readonly readonly: boolean;
    readonly indeterminate?: boolean;
}

/** What differs between the four. */
interface ChoiceLabelSettings {
    /** The component's Vue name, for warnings. */
    name: string;
    /** The class of the label. */
    root: string;
    /** The classes of its looks, from its own option table. */
    classes: (looks: ChoiceState) => readonly string[];
    /** The variables it offers. */
    vars: VarTable;
    /** Whether the control is a radio, which a card decides by what stands around it. */
    isRadio?: (isInGroup: boolean) => boolean;
    role?: 'switch';
}

/** What names a control that has no text, found on it or beside it in its label. */
const NAMING = '[aria-label], [aria-labelledby], [title], img[alt]:not([alt=""])';

/** Whether a screen reader has a name for the control. */
const hasName = (label: HTMLLabelElement, input: HTMLInputElement): boolean =>
    label.textContent.trim() !== '' ||
    label.querySelector(NAMING) !== null ||
    // The label of a Field points at it too.
    (input.labels?.length ?? 0) > 1;

/** Whether the app binds the value, with `v-model` or without. */
const isBinding = (key: string): boolean => key === 'modelValue' || key === 'model-value';

/**
 * The setup of a label with one native control in it. `class` and `style` go on the label, every
 * other attribute on the control, where it wins over what a Field gives.
 *
 * @param props - the component's props
 * @param context - its attributes, and its `emit`
 * @param settings - what is different between the four
 * @returns draws the label, with what stands after the control
 */
export const useChoiceLabel = (
    props: ChoiceLabelProps,
    {
        attrs,
        emit
    }: Pick<SetupContext, 'attrs'> & {
        emit: (event: 'update:modelValue', value: never) => void;
    },
    settings: ChoiceLabelSettings
): ((children: VNodeChild[]) => VNode) => {
    const { name } = settings;

    const label = shallowRef<HTMLLabelElement | null>(null);

    const input = shallowRef<HTMLInputElement | null>(null);

    const near = inject(choiceGroupKey, undefined);

    const isRadio = (): boolean => settings.isRadio?.(near !== undefined) ?? false;

    /** The group around it, for a radio only: a box inside one stands alone. */
    const group = () => (isRadio() ? near : undefined);

    const context = useFieldContext();

    const box = useFieldControl('box');

    const single = useFieldControl('single');

    const own = useModel(props, 'modelValue');

    const model = computed<unknown>({
        get: () => own.value ?? (isRadio() ? undefined : false),
        set: (value) => {
            // A lone radio nobody bound is unticked in silence, so the same value may come twice.
            if (isRadio() && own.value === value) emit('update:modelValue', value as never);
            else own.value = value;
        }
    });

    const instance = getCurrentInstance();

    const isBound = (): boolean =>
        Object.keys(instance?.vnode.props ?? {}).some((key) => isBinding(key));

    const isFixed = (): boolean => props.readonly === true || group()?.isFixed() === true;

    /** Data that is not there yet may give `null`. */
    const valueOf = (): ChoiceValue | undefined => props.value ?? undefined;

    const members = (): ChoiceMember[] =>
        input.value ? [{ input: input.value, value: valueOf(), isFixed: isFixed() }] : [];

    const alone = useChoiceControl({
        model,
        members: () => (group() ? [] : members()),
        rule: () => (isRadio() ? oneRule : boxRule),
        isHeld: () => !isRadio() || isBound()
    });

    near?.enter(() => (group() ? members() : []));

    useFormReset(() => (group() ? undefined : input.value), model, alone.write);

    useColorCheck(name, label, () => props.color ?? group()?.looks().color);

    /** A state only a script can set. The browser takes it away at each press. */
    const mix = (): void => {
        if (input.value) input.value.indeterminate = props.indeterminate ?? false;
    };

    onMounted(mix);

    onUpdated(mix);

    /** Warns about a value the control cannot show. */
    const checkValue = (): void => {
        const held = own.value ?? undefined;
        const isList = Array.isArray(held);
        if (isRadio() && (isList || typeof held === 'boolean'))
            warn(name, 'a radio holds one value, not a list and not yes or no: nothing is ticked.');
        if (!isRadio() && held !== undefined && !isList && typeof held !== 'boolean')
            warn(
                name,
                'it holds yes or no, or a list: nothing is ticked. One value of many is for a radio.'
            );
    };

    useMisuseCheck(() => {
        if (
            label.value &&
            input.value &&
            !isNamedByField(context) &&
            !hasName(label.value, input.value)
        )
            warn(name, 'it has no name: give it a `label`, words in its slot or an `aria-label`.');
        if ('checked' in attrs || 'type' in attrs)
            warn(name, '`checked` and `type` are not written: use `model-value` or `v-model`.');
        if (valueOf() === undefined && (isRadio() || Array.isArray(own.value)))
            warn(name, 'it needs a `value`: without one a press changes nothing.');
        if (group()) {
            if (isBound() || 'name' in attrs)
                warn(
                    name,
                    'its own `modelValue` and `name` do nothing in a UiInputChoiceRadioGroup: set them there.'
                );
            return;
        }
        if (isRadio() && !attrs.name)
            warn(
                name,
                'it needs a `name` outside a UiInputChoiceRadioGroup, or the arrow keys do not work.'
            );
        checkValue();
    });

    /** Its own looks, else the group's. */
    const looks = (): ChoiceLooks => {
        const around = group()?.looks();
        return {
            size: props.size ?? around?.size,
            variant: props.variant ?? around?.variant,
            status: props.status ?? around?.status,
            animate: props.animate ?? around?.animate,
            color: props.color ?? around?.color,
            reverse: props.reverse === true || around?.reverse
        };
    };

    /** The native attributes of ours, which nothing overwrites. */
    const ownAttributes = (): Record<string, unknown> => ({
        ref: input,
        type: isRadio() ? 'radio' : 'checkbox',
        ...(settings.role && { role: settings.role }),
        ...(valueOf() !== undefined && { value: valueOf() }),
        checked: (group()?.control ?? alone).isTicked(valueOf()),
        disabled: props.disabled === true || group()?.isDisabled() === true,
        // ARIA gives a single radio no read-only state: its group says it.
        ...(isFixed() && !isRadio() && { 'aria-readonly': 'true' }),
        onChange: () => nextTick(mix)
    });

    return (children) => {
        const around = group();
        const look = looks();
        const { wrapper, control } = splitAttrs(attrs);
        const { checked: _checked, type: _type, ...native } = control;
        const classes = settings.classes({
            ...look,
            readonly: isFixed(),
            indeterminate: props.indeterminate
        });
        return h(
            'label',
            mergeProps(
                {
                    ref: label,
                    class: uiClass(settings.root, classes, roleClass(look.color))
                },
                varStyle(settings.vars, props.vars),
                wrapper
            ),
            [
                h(
                    'input',
                    mergeProps(
                        // First, so that an app's own `@change` already reads the new value.
                        { ...(around?.control ?? alone).listeners(valueOf(), isFixed()) },
                        { ...(!around && props.status === 'error' && { 'aria-invalid': 'true' }) },
                        { ...(isRadio() ? single : box).value },
                        native,
                        { ...around?.native() },
                        ownAttributes()
                    )
                ),
                children
            ]
        );
    };
};

/** A space, then the content: css-ui writes one between a control and its words. */
const afterSpace = (content: VNodeChild | VNode[]): VNodeChild[] =>
    typeof content === 'string' ? [` ${content}`] : [' ', content].flat();

/**
 * Text and note of Checkbox, Radio and Switch.
 *
 * @param slots - the component's slots
 * @param props - `label` and `note`, which stand for them
 * @param noteClass - the class of the second line
 */
export const drawText = (
    slots: Readonly<ChoiceTextSlots>,
    props: { readonly label?: string; readonly note?: string },
    noteClass: string
): VNodeChild[] => {
    const text = orText(slots.default?.(), props.label);
    const note = orText(slots.note?.(), props.note);
    return [
        ...(text ? afterSpace(text) : []),
        ...(note ? [' ', h('span', { key: 'note', class: uiClass(noteClass) }, [note])] : [])
    ];
};
