/**
 * @module
 * What a `UiPanelTimelineTree` tells its steps: how large they are, and how their dates are written.
 */
import type { InjectionKey } from 'vue';
import type { DateSettings, OptionValue } from '../../internal/index';
import type { options } from './UiPanelTimelineTree.options';

/** The props of the timeline its steps read. It is reactive: a later change reaches them. */
export interface PanelTimelineTreeContext extends Readonly<DateSettings> {
    readonly size?: OptionValue<typeof options, 'size'>;
}

/** Provided by the timeline; missing around a step that stands alone. */
export const panelTimelineTreeKey: InjectionKey<PanelTimelineTreeContext> =
    Symbol('UiPanelTimelineTree');
