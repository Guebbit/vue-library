/**
 * @module
 * What a `UiDisclosureGroup` tells the disclosures inside it. Private to the package.
 */
import type { ComputedRef, InjectionKey } from 'vue';
import type { Color, OptionValue } from '../../internal/index';
import type { options } from './UiDisclosure.options';

/** The look a group gives its rows; a row's own wins. */
export interface DisclosureGroupLook {
    readonly variant?: OptionValue<typeof options, 'variant'>;
    readonly sign?: OptionValue<typeof options, 'sign'>;
    readonly animate?:
        OptionValue<typeof options, 'animate'> | readonly OptionValue<typeof options, 'animate'>[];
    readonly color?: Color;
}

/** What the group provides. */
export interface DisclosureGroupContext {
    look: DisclosureGroupLook;
    /** The native `name` that makes the browser keep one row open; none with `multiple`. */
    name: ComputedRef<string | undefined>;
    /** A row says that it is drawn open. */
    startedOpen: () => void;
}

/**
 * The key a row looks its group up with. A row gives its own content `undefined`: what stands in
 * there is not of this group.
 */
export const disclosureGroupKey: InjectionKey<DisclosureGroupContext | undefined> =
    Symbol('UiDisclosureGroup');
