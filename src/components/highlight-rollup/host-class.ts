/**
 * @module
 * The class of an element of the app that moves the doors or the mirrors inside it.
 */
import type { HostClassFunction, HostClassOptions, OptionValue } from '../../internal/index';
import { hostOptions } from './UiHighlightRollup.options';

/** What moves, and when. `animate` is required, and has no effect beside `openOn`. */
export type HighlightRollupHostOptions =
    | (HostClassOptions & {
          kind: 'doors';
          /** Opens the doors, in place of `animate`, which tilts them. */
          openOn?: OptionValue<typeof hostOptions, 'doors-open'>;
      })
    | (HostClassOptions & { kind: 'mirror'; openOn?: never });

/**
 * Gives an element the class that moves every `UiHighlightRollup` of that kind inside it. Those
 * need no `animate` of their own. With `active` the element also needs its own class `active`.
 *
 * @example <a href="/x" :class="highlightRollupHostClass({ kind: 'mirror', animate: 'hover' })">
 */
export const highlightRollupHostClass: HostClassFunction<HighlightRollupHostOptions> = ({
    kind,
    animate,
    openOn
}) => (openOn ? hostOptions['doors-open'][openOn] : hostOptions[kind][animate]);
