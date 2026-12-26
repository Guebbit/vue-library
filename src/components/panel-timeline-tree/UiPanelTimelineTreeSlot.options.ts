/**
 * @module
 * What each option of `UiPanelTimelineTreeSlot` writes, and the classes of its parts. The variables
 * are the timeline's.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList } from '../../internal/index';

/** Every look css-ui draws. Where the date stands is an order, no class. */
export const options = {
    active: { true: 'active' },
    animate: { always: animateClasses.always }
} as const satisfies OptionTable;

/** The step, its disc on the pillar, its item and its date. */
export const parts = {
    root: 'timeline-tree-slot',
    icon: 'timeline-tree-icon',
    item: 'timeline-tree-item',
    date: 'timeline-tree-slot-date'
} as const satisfies PartList;
