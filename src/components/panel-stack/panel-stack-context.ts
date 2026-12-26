/**
 * @module
 * What a deck tells its slabs: their tag. A list holds `<li>`, anything else `<div>`.
 */
import type { ComputedRef, InjectionKey } from 'vue';

/** The tag of a slab. */
export type SlabTag = 'li' | 'div';

/** Where a deck puts it. A deck inside a slab puts its own. */
export const slabTagKey: InjectionKey<ComputedRef<SlabTag>> = Symbol('UiPanelStack');
