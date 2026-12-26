/** The types of `UiProgressCircularSvg`. Compiled by `npm run type-check`, never run. */
import { UiProgressCircularSvg } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiProgressCircularSvg value={60} label="Upload" />,
    <UiProgressCircularSvg
        value={60}
        label="Upload"
        caption="Used"
        animate="always"
        image={{ src: '/a.png', alt: '' }}
        aria-disabled="true"
    />,
    <UiProgressCircularSvg value={60} label="Upload" vars={{ size: '7rem', thickness: '6%' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- it needs a name
    <UiProgressCircularSvg value={60} />,
    // @ts-expect-error -- it needs a value
    <UiProgressCircularSvg label="Upload" />,
    // @ts-expect-error -- an unknown progress is the other ring's
    <UiProgressCircularSvg value={null} label="Upload" />,
    // @ts-expect-error -- a value is a number
    <UiProgressCircularSvg value="60" label="Upload" />,
    // @ts-expect-error -- this ring has no `once`
    <UiProgressCircularSvg value={60} label="Upload" animate="once" />,
    // @ts-expect-error -- the other ring's prop
    <UiProgressCircularSvg value={60} label="Upload" display="simplified" />,
    // @ts-expect-error -- a picture has an `alt`
    <UiProgressCircularSvg value={60} label="Upload" image="/a.png" />,
    // @ts-expect-error -- the value is a prop
    <UiProgressCircularSvg value={60} label="Upload" vars={{ value: 40 }} />,
    // @ts-expect-error -- a role of the app, not declared here
    <UiProgressCircularSvg value={60} label="Upload" color="brand" />
];
