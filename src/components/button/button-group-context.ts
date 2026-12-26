/**
 * @module
 * What a `UiButtonGroup` tells the buttons inside it. Private to the folder.
 */
import type { InjectionKey } from 'vue';
import type { ChoiceValue, OptionValue } from '../../internal/index';
import type { options } from './UiButton.options';

/** The look a group gives its buttons; a button's own wins. */
export interface ButtonGroupLook {
    readonly variant?: OptionValue<typeof options, 'variant'>;
    readonly size?: OptionValue<typeof options, 'size'>;
    readonly animate?: OptionValue<typeof options, 'animate'>;
    /** Disables every button, whatever the button says. */
    readonly disabled?: boolean;
}

/** What the group provides. */
export interface ButtonGroupContext {
    look: ButtonGroupLook;
    /** Whether the group holds this value. */
    isPressed: (value: ChoiceValue) => boolean;
    /** The user pressed the button with this value. */
    press: (value: ChoiceValue) => void;
}

/** The key a button looks its group up with. */
export const buttonGroupKey: InjectionKey<ButtonGroupContext> = Symbol('UiButtonGroup');
