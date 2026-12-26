/**
 * @module
 * The entry `@guebbit/vue-ui/input-choice`.
 */
export { UiInputChoiceCheckbox } from './UiInputChoiceCheckbox';
export { UiInputChoiceRadio } from './UiInputChoiceRadio';
export { UiInputChoiceRadioGroup } from './UiInputChoiceRadioGroup';
export { UiInputChoiceSwitch } from './UiInputChoiceSwitch';
export { UiInputChoiceCard } from './UiInputChoiceCard';
export { UiInputChoiceSegmented } from './UiInputChoiceSegmented';
export { UiInputChoiceRating } from './UiInputChoiceRating';
export type {
    UiInputChoiceCardProps,
    UiInputChoiceCheckboxProps,
    UiInputChoiceRadioGroupProps,
    UiInputChoiceRadioProps,
    UiInputChoiceRatingProps,
    UiInputChoiceSegmentedProps,
    UiInputChoiceSwitchProps
} from '../../generated/props';
export type { ChoiceInputAttributes, ChoiceTextSlots } from './choice-label';
export type {
    ChoiceCardModel,
    ChoiceCardValue,
    SentChoiceCard,
    UiInputChoiceCardEmit,
    UiInputChoiceCardSlots
} from './UiInputChoiceCard';
export type { ChoiceTicks, SentTicks, UiInputChoiceCheckboxEmit } from './UiInputChoiceCheckbox';
export type { UiInputChoiceRadioEmit } from './UiInputChoiceRadio';
export type {
    UiInputChoiceRadioGroupEmit,
    UiInputChoiceRadioGroupSlots
} from './UiInputChoiceRadioGroup';
export type {
    ChoiceSegment,
    UiInputChoiceSegmentedEmit,
    UiInputChoiceSegmentedSlots
} from './UiInputChoiceSegmented';
