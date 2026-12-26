/**
 * @module
 * A group of native checkboxes or radios around one held value: its name, its state, what it takes
 * from a Field, and what each control in it says. RadioGroup, Segmented, Rating, List and Chips.
 */
import type { Ref, SetupContext } from 'vue';
import type { ChoiceOption, InputStatus } from '../internal/index';
import { warn } from '../internal/warn';
import { NO_CONTROL_NAME } from '../internal/warning-texts';
import {
    type ChoiceControl,
    type ChoiceMember,
    oneRule,
    severalRule,
    useChoiceControl
} from './use-choice-control';
import { isAskedByField, useFieldContext, useFieldControl } from './use-field-control';
import { useFormReset } from './use-form-reset';
import { isLabelled } from './use-label-check';
import { useMisuseCheck } from './use-misuse-check';
import { useUiId } from './use-ui-id';

/** The props a group reads. Any may be `null`: data that is not there yet. */
export interface ChoiceGroupProps {
    readonly label?: string | null;
    readonly name?: string | null;
    readonly form?: string | null;
    readonly required?: boolean | null;
    readonly status?: InputStatus | null;
    readonly disabled?: boolean | null;
    readonly readonly?: boolean | null;
}

/** What a component tells `useChoiceGroupRoot`. */
export interface ChoiceGroupRootSettings {
    /** The component's Vue name, for warnings. */
    component: string;
    /** The element with the role of the group. */
    group: Readonly<Ref<HTMLElement | null>>;
    /** Several values, with checkboxes. Unset: one, with radios. */
    isMultiple?: () => boolean;
}

/** What a group writes on its root and on its controls. */
export interface ChoiceGroupRoot {
    /** An error of the component, of its Field or of the app's own `aria-invalid`. */
    isInvalid: () => boolean;
    /** What it is drawn with: an error of the Field counts, css-ui cannot see into the group. */
    status: () => InputStatus | undefined;
    /** Role, name and state of the root. */
    attributes: () => Record<string, unknown>;
    /** `name`, `form` and `required` of each native control. */
    native: () => { name?: string; form?: string; required: boolean };
}

/**
 * What a group says about itself.
 *
 * @param props - the component's props
 * @param attrs - its attributes: an app may write `aria-invalid` itself
 * @param settings - what differs between the components
 */
export const useChoiceGroupRoot = (
    props: ChoiceGroupProps,
    attrs: SetupContext['attrs'],
    { component, group, isMultiple = () => false }: ChoiceGroupRootSettings
): ChoiceGroupRoot => {
    const name = useUiId(() => props.name ?? undefined);

    const context = useFieldContext();

    const field = useFieldControl('group', () => props.label ?? undefined);

    const isInvalid = (): boolean =>
        props.status === 'error' ||
        field.value['aria-invalid'] === 'true' ||
        attrs['aria-invalid'] === 'true' ||
        attrs['aria-invalid'] === true;

    useMisuseCheck(() => {
        if (!isLabelled(group.value) && !context) warn(component, NO_CONTROL_NAME);
        if (isMultiple() && props.required)
            warn(
                component,
                '`required` does nothing with several values: check the list in your app, and set `status`.'
            );
    });

    return {
        isInvalid,
        status: () => (isInvalid() ? 'error' : (props.status ?? undefined)),
        attributes: () => ({
            role: isMultiple() ? 'group' : 'radiogroup',
            ...(props.label && { 'aria-label': props.label }),
            ...field.value,
            // ARIA gives a plain group no read-only state: its boxes say it.
            ...(props.readonly && !isMultiple() && { 'aria-readonly': 'true' }),
            ...(isInvalid() && { 'aria-invalid': 'true' })
        }),
        native: () => ({
            // Without a name the arrow keys do not go from one radio to the next.
            ...((props.name || !isMultiple()) && { name: name.value }),
            ...(props.form && { form: props.form }),
            // Only radios: the browser has no rule for "at least one of these boxes".
            required: !isMultiple() && (props.required ?? isAskedByField(context))
        })
    };
};

/** What a component tells `useChoiceGroup`. */
export interface ChoiceGroupSettings extends ChoiceGroupRootSettings {
    /** What `useModel` returned. */
    model: Ref<unknown>;
    /** Finds the native controls in the group, in the order of the options. Unset: every input. */
    selector?: string;
    options: () => readonly ChoiceOption[];
    /** The value cannot be changed now. */
    isFixed: () => boolean;
    /** What else a reset of the form takes back. */
    onReset?: () => void;
}

/** What it gives back. */
export interface ChoiceGroup extends ChoiceGroupRoot {
    isTicked: ChoiceControl['isTicked'];
    /** The attributes and listeners of the native control of one option. */
    inputAttrs: (
        option: ChoiceOption
    ) => Record<string, unknown> & ReturnType<ChoiceControl['listeners']>;
}

/**
 * A group that draws its controls itself, each worth the option at its place.
 *
 * @param props - the component's props
 * @param attrs - its attributes
 * @param settings - what differs between the components
 *
 * @example
 * const choice = useChoiceGroup(props, attrs, { component, model, group: root, options, isFixed });
 * <div ref={root} {...choice.attributes()}>
 *     {options().map((option) => <label><input {...choice.inputAttrs(option)} />{option.label}</label>)}
 * </div>
 */
export const useChoiceGroup = (
    props: ChoiceGroupProps,
    attrs: SetupContext['attrs'],
    settings: ChoiceGroupSettings
): ChoiceGroup => {
    const {
        component,
        model,
        group,
        selector = 'input',
        options,
        isMultiple = () => false,
        isFixed,
        onReset
    } = settings;

    const root = useChoiceGroupRoot(props, attrs, settings);

    const members = (): ChoiceMember[] => {
        // Read first: a list that is still empty has no control to ask for it.
        const list = options();
        return [...(group.value?.querySelectorAll<HTMLInputElement>(selector) ?? [])].flatMap(
            (input, index) => {
                const option = list.at(index);
                return option ? [{ input, value: option.value, isFixed: isFixed() }] : [];
            }
        );
    };

    const control = useChoiceControl({
        model,
        members,
        rule: () => (isMultiple() ? severalRule : oneRule)
    });

    useFormReset(
        () => members().at(0)?.input ?? group.value,
        model,
        (held) => {
            control.write(held);
            onReset?.();
        }
    );

    useMisuseCheck(() => {
        const held = model.value ?? undefined;
        if (held === undefined || Array.isArray(held) === isMultiple()) return;
        warn(
            component,
            isMultiple()
                ? 'with `multiple` the value is a list, and it got a single one: nothing is ticked.'
                : 'the value is a list, and one is held: nothing is ticked.'
        );
    });

    return {
        ...root,
        isTicked: control.isTicked,
        inputAttrs: ({ value, disabled }) => ({
            ...control.listeners(value, isFixed()),
            ...root.native(),
            type: isMultiple() ? 'checkbox' : 'radio',
            value,
            checked: control.isTicked(value),
            disabled: props.disabled === true || disabled === true,
            ...(isMultiple() && props.readonly && { 'aria-readonly': 'true' }),
            ...(isMultiple() && root.isInvalid() && { 'aria-invalid': 'true' })
        })
    };
};
