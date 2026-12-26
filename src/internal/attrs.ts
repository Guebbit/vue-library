/**
 * @module
 * Where the app's attributes go in the Input family.
 */
import type { StyleValue } from 'vue';

/**
 * Splits the attributes of a component with `inheritAttrs: false`: `class` and `style` for the
 * wrapper, the rest for the native control, or for the group or list root where there are several
 * controls or none. A key that is `undefined` is left out: Vue's server renderer would write
 * `class=""`, and in the control it would wipe what the Field gives.
 *
 * @example const { wrapper, control } = splitAttrs(attrs);
 */
export const splitAttrs = (
    attrs: Readonly<Record<string, unknown>>
): {
    wrapper: { class?: unknown; style?: StyleValue };
    control: Record<string, unknown>;
} => {
    const { class: className, style, ...rest } = attrs;
    return {
        wrapper: {
            ...(className !== undefined && { class: className }),
            ...(style !== undefined && { style: style as StyleValue })
        },
        control: Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== undefined))
    };
};
