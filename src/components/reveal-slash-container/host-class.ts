/**
 * @module
 * The classes of a container of the app that moves the slabs inside it.
 */
import {
    type Color,
    type HostClassFunction,
    type HostClassOptions,
    roleClass,
    uiClass
} from '../../internal/index';
import { hostOptions } from './UiRevealSlashContainer.options';

/** When the slabs move, and in which colour. */
export interface RevealSlashContainerHostOptions extends HostClassOptions {
    /**
     * Colour role of the container: its slabs take it. It sets variables only, so the text of a
     * plain element needs `color: rgb(var(--on-main-color))` too. A component with a `color` of its
     * own takes the role there.
     */
    color?: Color;
}

/**
 * The classes for the container, the element that holds the slab. `hover` also answers to keyboard
 * focus on it or inside it; `active` needs the container's own class `active`; a disabled container
 * does not move its slabs. The container needs `position: relative`, `overflow: hidden` and a
 * `z-index`.
 *
 * @example <a href="/story" :class="revealSlashContainerHostClass({ animate: 'hover' })">
 */
export const revealSlashContainerHostClass: HostClassFunction<RevealSlashContainerHostOptions> = ({
    animate,
    color
}) => uiClass(hostOptions.animate[animate], roleClass(color)) ?? '';
