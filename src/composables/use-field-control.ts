/**
 * @module
 * The control's side of a Field.
 */
import {
    computed,
    type ComputedRef,
    inject,
    type MaybeRefOrGetter,
    onMounted,
    toValue,
    useAttrs
} from 'vue';
import {
    fieldControlAttrs,
    type FieldControlAttrs,
    type FieldContext,
    fieldKey
} from '../internal/fields';
import { warn } from '../internal/warn';
import { useComponentName } from './use-component-name';
import { useMisuseCheck } from './use-misuse-check';

/** What the Field around this component provides; `undefined` outside one. */
export const useFieldContext = (): FieldContext | undefined => inject(fieldKey, undefined);

/**
 * Whether the label of a Field names this control. Ask it before a warning about a missing name:
 * the page itself may show the label a moment later.
 *
 * @param context - what `useFieldContext` gave
 */
export const isNamedByField = (context: FieldContext | undefined): boolean =>
    context?.controlId.value !== undefined;

/**
 * Whether the Field asks for an answer in this group of radios. One with several controls asks in none
 * of its groups.
 *
 * @param context - what `useFieldContext` gave
 */
export const isAskedByField = (context: FieldContext | undefined): boolean =>
    isNamedByField(context) && context?.required.value === true;

/**
 * The attributes a control takes from the Field around it: ids, hint, error, required. Outside a
 * Field it gives nothing. Spread it before the control's own attributes, so that those win.
 *
 * An own id belongs on the Field: one on the control that differs from the Field's warns, because
 * the label then points at nothing.
 *
 * @param kind - `single` one native control · `box` one checkbox, switch or checkbox card ·
 *   `group` the root of a group or list
 * @param label - the control's own label, for a group
 *
 * @example
 * const field = useFieldControl('single', () => props.label);
 * <input {...field.value} {...splitAttrs(attrs).control} />
 */
export const useFieldControl = (
    kind: 'single' | 'box' | 'group',
    label?: MaybeRefOrGetter<string | undefined>
): ComputedRef<FieldControlAttrs> => {
    const component = useComponentName();

    const context = useFieldContext();

    const attributes = useAttrs();

    onMounted(() => context?.enter());

    useMisuseCheck(() => {
        const { id } = attributes;
        const fieldId = context?.controlId.value;
        if (fieldId && id !== undefined && id !== fieldId)
            warn(
                component,
                "its own `id` differs from its Field's, so the label misses it. Set the `id` on the Field."
            );
    });

    return computed(() => (context ? fieldControlAttrs(context, kind, toValue(label)) : {}));
};
