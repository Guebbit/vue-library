/**
 * The types of `UiProgressionSolarSystem`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiProgressionSolarSystem } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiProgressionSolarSystem orbits animate="hover" />,
    <UiProgressionSolarSystem animate="active" />,
    <UiProgressionSolarSystem animate="always" />,
    <UiProgressionSolarSystem animate="once" />,
    <UiProgressionSolarSystem vars={{ size: '120px', 'satellite-color': '255 152 0' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such word
    <UiProgressionSolarSystem animate="loop" />,
    // @ts-expect-error -- yes or no
    <UiProgressionSolarSystem orbits="thin" />,
    // @ts-expect-error -- a role nobody declared
    <UiProgressionSolarSystem color="brand" />,
    // @ts-expect-error -- a length needs its unit
    <UiProgressionSolarSystem vars={{ size: 120 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiProgressionSolarSystem vars={{ 'satellite-color': '#ff9800' }} />
];
