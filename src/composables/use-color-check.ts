/**
 * @module
 * Finds a colour role the theme forgot. css-ui then draws the component without a colour, and
 * nothing says why.
 */
import { type MaybeRefOrGetter, onMounted, type Ref, toValue, watch } from 'vue';
import type { Color } from '../internal/color';
import { warn } from '../internal/warn';

declare const process: { env: { NODE_ENV?: string } };

/** css-ui's own roles. One with a value means that a theme is loaded. */
const ROLES = ['--primary', '--secondary', '--success', '--error', '--surface'];

/**
 * Warns after mount when the theme gives the role of `color` no value, or has no class for it.
 * Silent on the server, in production, and wherever no theme is loaded, so in most unit tests.
 *
 * Inside a parent that has a role the parent's colour is inherited, and a missing one goes unseen.
 *
 * @param component - the component's Vue name
 * @param root - the css-ui root
 * @param color - the prop
 */
export const useColorCheck = (
    component: string,
    root: Readonly<Ref<HTMLElement | null>>,
    color: MaybeRefOrGetter<Color | undefined>
): void => {
    if (process.env.NODE_ENV === 'production') return;

    /** Compares the role with what the browser computes on the root. */
    const check = (role: Color | undefined): void => {
        if (!role || !root.value) return;
        const style = getComputedStyle(root.value);
        const hasValue = (name: string) => style.getPropertyValue(name).trim() !== '';
        if (hasValue('--main-color') || ROLES.every((name) => !hasValue(name))) return;
        warn(
            component,
            `the colour "${role}" has no value. Give the theme a \`--${role}\`, and load css-ui's roles or a class \`use-${role}\` of your own.`
        );
    };

    onMounted(() => {
        watch(() => toValue(color), check, { immediate: true, flush: 'post' });
    });
};
