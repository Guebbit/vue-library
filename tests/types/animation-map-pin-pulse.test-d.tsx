/**
 * The types of `UiAnimationMapPinPulse`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiAnimationMapPinPulse } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiAnimationMapPinPulse entrance="drop" animate="hover" />,
    <UiAnimationMapPinPulse entrance="bounce" animate="active" />,
    <UiAnimationMapPinPulse animate="once" />,
    <UiAnimationMapPinPulse vars={{ size: '60px', 'pulse-color': '0 188 212' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- unset already pulses without end
    <UiAnimationMapPinPulse animate="always" />,
    // @ts-expect-error -- no such entrance
    <UiAnimationMapPinPulse entrance="fall" />,
    // @ts-expect-error -- a role nobody declared
    <UiAnimationMapPinPulse color="brand" />,
    // @ts-expect-error -- the place is named beside it
    <UiAnimationMapPinPulse label="Milan" />,
    // @ts-expect-error -- a length needs its unit
    <UiAnimationMapPinPulse vars={{ size: 60 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiAnimationMapPinPulse vars={{ 'pulse-color': '#00bcd4' }} />
];
