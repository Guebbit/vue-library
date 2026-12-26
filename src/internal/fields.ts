/**
 * @module
 * What `UiField` and the controls inside it tell each other. Field provides, every
 * component made of native form controls injects through `useFieldControl`.
 */
import type { ComputedRef, InjectionKey } from 'vue';

/**
 * What a Field provides. Every value comes from Field's own props and slots, never from the
 * control inside: on the server Field renders first.
 *
 * In a Field for a group of controls the ids stay on Field's root and are `undefined` here, or two
 * controls would share one id.
 */
export interface FieldContext {
    /** Id of the control, and the `for` of Field's label. */
    controlId: ComputedRef<string | undefined>;
    /** Id of Field's label. Names a group control through `aria-labelledby`. */
    labelId: ComputedRef<string | undefined>;
    /** Ids of hint and counter, and of the error while the field is invalid, a space between them. */
    describedBy: ComputedRef<string | undefined>;
    /** Id of the error line, while it has a text or a slot. For `aria-errormessage`. */
    errorId: ComputedRef<string | undefined>;
    /** Field's `invalid` when given, else whether there is an `error` text. */
    invalid: ComputedRef<boolean>;
    /** Whether an answer is needed. */
    required: ComputedRef<boolean>;
    /** Called by a control once it is on the page: it may come long after the Field. */
    enter: () => void;
}

/** Where a Field puts its context. Its ids are `partId(controlId, 'label' | 'hint' | 'error' | 'counter')`. */
export const fieldKey: InjectionKey<FieldContext> = Symbol('field');

/** The attributes a control takes from its Field. A key is absent when it has no value. */
export interface FieldControlAttrs {
    /** Only in a Field for one control. */
    id?: string;
    'aria-labelledby'?: string;
    'aria-describedby'?: string;
    'aria-errormessage'?: string;
    'aria-invalid'?: 'true';
    required?: boolean;
}

/**
 * The rule behind `useFieldControl`, without `inject`: a Field calls it with its own context for
 * its slot, because a component cannot inject what it provides itself.
 *
 * @param context - what the Field provides
 * @param kind - one native control, one checkbox-like box, or the root of a group or list
 * @param label - the control's own label, which then names a group instead of Field's
 */
export const fieldControlAttrs = (
    context: FieldContext,
    kind: 'single' | 'box' | 'group',
    label?: string
): FieldControlAttrs => {
    const id = context.controlId.value;
    const labelId = kind === 'group' && !label ? context.labelId.value : undefined;
    const describedBy = context.describedBy.value;
    const errorId = context.errorId.value;
    // Without an id the Field holds a group: "required" on each of its boxes would ask for all.
    const takesRequired = kind === 'single' || (kind === 'box' && id !== undefined);
    return {
        ...(id && { id }),
        ...(labelId && { 'aria-labelledby': labelId }),
        ...(describedBy && { 'aria-describedby': describedBy }),
        ...(errorId && { 'aria-errormessage': errorId }),
        ...(context.invalid.value && { 'aria-invalid': 'true' }),
        ...(takesRequired && context.required.value && { required: true })
    };
};
