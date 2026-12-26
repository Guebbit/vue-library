/** The types of `UiProgressCircularCss`. Compiled by `npm run type-check`, never run. */
import { UiProgressCircularCss } from '@guebbit/vue-ui';

declare const later: number | null | undefined;

/** Right. */
export const right = () => [
    <UiProgressCircularCss label="Upload" />,
    <UiProgressCircularCss label="Upload" value={null} />,
    <UiProgressCircularCss label="Upload" value={later} />,
    <UiProgressCircularCss label="Upload" value={40} display="number" animate="hover" />,
    <UiProgressCircularCss
        label="Upload"
        value={40}
        display="numberless"
        animate="active"
        active
    />,
    <UiProgressCircularCss label="Upload" value={40} display="simplified" animate="always" />,
    <UiProgressCircularCss label="Upload" animate="once" aria-valuetext="3 of 5" />,
    <UiProgressCircularCss label="Upload" vars={{ size: '7rem', 'main-color': '0 188 212' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- it needs a name
    <UiProgressCircularCss value={40} />,
    // @ts-expect-error -- a value is a number
    <UiProgressCircularCss label="Upload" value="40" />,
    // @ts-expect-error -- the word is `numberless`
    <UiProgressCircularCss label="Upload" display="none" />,
    // @ts-expect-error -- the word is `always`
    <UiProgressCircularCss label="Upload" animate="loop" />,
    // @ts-expect-error -- a role of the app, not declared here
    <UiProgressCircularCss label="Upload" color="brand" />,
    // @ts-expect-error -- it always goes to 100
    <UiProgressCircularCss label="Upload" max={5} />,
    // @ts-expect-error -- the value is a prop
    <UiProgressCircularCss label="Upload" vars={{ value: 40 }} />,
    // @ts-expect-error -- a length has a unit
    <UiProgressCircularCss label="Upload" vars={{ size: 48 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiProgressCircularCss label="Upload" vars={{ 'main-color': '#00bcd4' }} />
];
