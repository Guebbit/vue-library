/**
 * The types of `UiButtonParallelogram`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiButtonParallelogram, type UiButtonParallelogramProps } from '@guebbit/vue-ui';

/** What an app hands on. */
const bag: UiButtonParallelogramProps = { ends: 'hover' };

/** An address that may be missing. */
declare const address: string | undefined;

/** When it reacts, chosen while it runs. */
declare const moment: 'hover' | 'active' | undefined;

/** Right. */
export const right = () => [
    <UiButtonParallelogram {...bag} />,
    <UiButtonParallelogram ends={moment} animate={moment} color="primary" pressed />,
    <UiButtonParallelogram href={address} target="_blank" current />,
    <UiButtonParallelogram to={{ name: 'home' }} />,
    <UiButtonParallelogram popovertarget="menu" type="submit" value="1" />,
    <UiButtonParallelogram vars={{ tilt: '30deg', 'main-color-opacity': 0.5 }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the words are those of `animate`
    <UiButtonParallelogram ends="once" />,
    // @ts-expect-error -- it never moves only once
    <UiButtonParallelogram animate="once" />,
    // @ts-expect-error -- it has one look
    <UiButtonParallelogram variant="filled" />,
    // @ts-expect-error -- its size is the font's
    <UiButtonParallelogram size="sm" />,
    // @ts-expect-error -- it has one shape
    <UiButtonParallelogram shape="pill" />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonParallelogram block />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonParallelogram loading />,
    // @ts-expect-error -- a role nobody declared
    <UiButtonParallelogram color="brand" />,
    // @ts-expect-error -- a length has a unit
    <UiButtonParallelogram vars={{ padding: 8 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiButtonParallelogram vars={{ 'main-color': '#00bcd4' }} />,
    // @ts-expect-error -- an opacity is a number
    <UiButtonParallelogram vars={{ 'main-color-opacity': '0.5' }} />,
    // @ts-expect-error -- css-ui keeps this one for itself
    <UiButtonParallelogram vars={{ 'role-fill': '0 0 0' }} />
];
