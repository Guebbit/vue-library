/**
 * @module
 * The class of an element of the app that moves the moons inside it.
 */
import type { HostClassFunction } from '../../internal/index';
import { hostOptions } from './UiRevealAdvancingMoon.options';

/**
 * The class for the element that holds the moon. `hover` also answers to keyboard focus on it or
 * inside it, and on a touch screen the moon has arrived; `active` needs the element's own class
 * `active`; a disabled element does not move its moons.
 *
 * @example <div :class="revealAdvancingMoonHostClass({ animate: 'hover' })">
 */
export const revealAdvancingMoonHostClass: HostClassFunction = ({ animate }) =>
    hostOptions.animate[animate];
