/**
 * @module
 * The classes of an element of the app that moves the shapes inside it.
 */
import {
    type Color,
    type HostClassFunction,
    type HostClassOptions,
    roleClass,
    uiClass
} from '../../internal/index';
import { hostOptions } from './UiAnimationTrapezoid.options';

/** When the shapes move, and in which colour. */
export interface AnimationTrapezoidHostOptions extends HostClassOptions {
    /**
     * Colour role of the element: its shapes take it. It sets variables only, so the text of a plain
     * element needs `color: rgb(var(--on-main-color))` too. `UiButton` and `UiCard` have a `color`
     * of their own.
     */
    color?: Color;
}

/**
 * The classes for the element that holds the shape. `hover` also answers to keyboard focus on it or
 * inside it; `active` needs the element's own class `active`; a disabled element does not move its
 * shapes.
 *
 * @example <UiButton :class="animationTrapezoidHostClass({ animate: 'hover' })">
 */
export const animationTrapezoidHostClass: HostClassFunction<AnimationTrapezoidHostOptions> = ({
    animate,
    color
}) => uiClass(hostOptions.animate[animate], roleClass(color)) ?? '';
