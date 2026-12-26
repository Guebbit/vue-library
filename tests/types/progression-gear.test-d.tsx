/**
 * The types of `UiProgressionGear`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiProgressionGear } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiProgressionGear />,
    <UiProgressionGear
        label="Loading"
        animate="always"
        active
        disabled
        color="primary"
        vars={{ size: '48px' }}
    />,
    <UiProgressionGear aria-labelledby="x" animate="hover" />,
    <UiProgressionGear vars={{ 'main-color': 'var(--on-main-color)' }} />,
    <UiProgressionGear animate="active" />,
    <UiProgressionGear animate="once" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such word
    <UiProgressionGear animate="slow" />,
    // @ts-expect-error -- a role nobody declared
    <UiProgressionGear color="brand" />,
    // @ts-expect-error -- a name is a text
    <UiProgressionGear label={5} />,
    // @ts-expect-error -- a length needs its unit
    <UiProgressionGear vars={{ size: 48 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiProgressionGear vars={{ 'main-color': '#ff9800' }} />,
    // @ts-expect-error -- no variable of the gears
    <UiProgressionGear vars={{ 'on-main-color': '0 0 0' }} />
];
