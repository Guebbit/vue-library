/**
 * @module
 * The type of the functions that give an element the app owns the classes of a css-ui host.
 * The four functions belong to their components: `animationTrapezoidHostClass`,
 * `revealAdvancingMoonHostClass`, `revealSlashContainerHostClass`, `highlightRollupHostClass`.
 */
import type { Animate } from './option-table';

/** What every host-class function takes at least. */
export interface HostClassOptions {
    /** What sets the motion off. With `active`, the host also needs its own class `active`. */
    animate: Exclude<Animate, 'once'>;
}

/**
 * Takes one object, returns one string for `class`, and has no side effect.
 *
 * @example <UiButton :class="animationTrapezoidHostClass({ animate: 'hover' })">Go<UiAnimationTrapezoid /></UiButton>
 */
export type HostClassFunction<TOptions extends HostClassOptions = HostClassOptions> = (
    options: TOptions
) => string;
