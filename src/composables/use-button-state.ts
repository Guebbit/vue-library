/**
 * @module
 * What every button of the library shares: the root, the pressed state, css-ui's class `active`,
 * and the checks of its name and of what stands inside it.
 */
import { computed, type ComputedRef, type Ref } from 'vue';
import type { RootProps, RootState } from '../internal/links';
import { warn } from '../internal/warn';
import { LINK_NOT_PRESSED } from '../internal/warning-texts';
import { useMisuseCheck } from './use-misuse-check';
import { useNameCheck } from './use-name-check';
import { useNestedControlCheck } from './use-nested-control-check';
import { useRoot } from './use-root';

/** What a button tells `useButtonState` about itself. */
export interface ButtonStateSettings {
    /** The component's Vue name, for warnings. */
    name: string;
    /** Whether a pressed button also gets the class `active`: when `animate`, `openOn` or `ends` is `'active'`. */
    pressedIsActive?: () => boolean;
}

/** What `useButtonState` decided. */
export interface ButtonState {
    /** The tag, and the attributes that make it a button or a link. */
    root: RootState;
    /** Spread after `root.attrs`: `aria-pressed`. */
    attrs: Readonly<Record<string, unknown>>;
    /** Whether css-ui's class `active` is written. */
    isActive: boolean;
}

/**
 * Decides the root, the pressed state and the class `active` of a button.
 *
 * `active` alone is a look. `pressed` is a state: written as `aria-pressed`, `false` too, and never
 * on a link, which cannot be pressed.
 *
 * @param props - the component's own props, or what it makes of them
 * @param element - the root element, where the name is looked for
 * @param settings - what differs between the buttons
 *
 * @example
 * const state = useButtonState(props, element, { name: 'UiButton' });
 * return () => h(state.value.root.tag, { ...state.value.root.attrs, ...state.value.attrs, class: … });
 */
export const useButtonState = (
    props: Readonly<RootProps & { pressed?: boolean }>,
    element: Readonly<Ref<HTMLElement | null>>,
    settings: ButtonStateSettings
): ComputedRef<ButtonState> => {
    const answersToActive = (): boolean => settings.pressedIsActive?.() === true;

    const root = useRoot(props, { name: settings.name, tag: 'button', answersToActive });

    useNameCheck(settings.name, element, root, { label: () => props.label });

    useNestedControlCheck(settings.name, element, root);

    useMisuseCheck(() => {
        if (root.value.isLink && (props.pressed ?? undefined) !== undefined)
            warn(settings.name, LINK_NOT_PRESSED);
    });

    return computed(() => {
        const pressed = root.value.isLink ? undefined : (props.pressed ?? undefined);
        return {
            root: root.value,
            attrs: pressed === undefined ? {} : { 'aria-pressed': String(pressed) },
            isActive: root.value.isActive || (pressed === true && answersToActive())
        };
    });
};
