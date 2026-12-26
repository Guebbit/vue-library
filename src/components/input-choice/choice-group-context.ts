/**
 * @module
 * What a `UiInputChoiceRadioGroup` tells the radios and radio cards inside it. Private to the folder.
 */
import type { InjectionKey } from 'vue';
import type { ChoiceControl, ChoiceGroupRoot, ChoiceMember } from '../../composables/index';
import type { Color, OptionValue } from '../../internal/index';
import type { options } from './UiInputChoiceRadio.options';

/** The looks a member may take from its group; its own win. */
export interface ChoiceLooks {
    readonly size?: OptionValue<typeof options, 'size'>;
    readonly variant?: OptionValue<typeof options, 'variant'>;
    readonly status?: OptionValue<typeof options, 'status'>;
    readonly animate?: OptionValue<typeof options, 'animate'>;
    readonly color?: Color;
    readonly reverse?: boolean;
}

/** What the group provides. */
export interface ChoiceGroupContext {
    /** Its looks now, with the error of a Field. */
    looks: () => ChoiceLooks;
    /** The native attributes of each radio. */
    native: ChoiceGroupRoot['native'];
    isDisabled: () => boolean;
    isFixed: () => boolean;
    /** Its value, shared by all. */
    control: ChoiceControl;
    /** Called in `setup` of a member, which leaves by itself when it is taken away. */
    enter: (members: () => readonly ChoiceMember[]) => void;
}

/** The key a member looks its group up with. */
export const choiceGroupKey: InjectionKey<ChoiceGroupContext> = Symbol('UiInputChoiceRadioGroup');
