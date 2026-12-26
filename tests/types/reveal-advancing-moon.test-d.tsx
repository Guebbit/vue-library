/**
 * The types of `UiRevealAdvancingMoon`, of a `MoonPose` and of `revealAdvancingMoonHostClass`.
 * Compiled by `npm run type-check`, never run.
 */
import {
    type MoonPose,
    revealAdvancingMoonHostClass,
    UiRevealAdvancingMoon,
    type UiRevealAdvancingMoonProps
} from '@guebbit/vue-ui';

const image = { src: '/moon.svg', alt: 'The moon' };

const far: MoonPose = { 'slide-x': '60%', 'slide-y': '0', scale: 0.2, blur: '40px', opacity: 0 };

declare const values: UiRevealAdvancingMoonProps;

/** Right. */
export const right = () => [
    <UiRevealAdvancingMoon image={image} start={far} end={{ scale: 1.25 }} leaving />,
    <UiRevealAdvancingMoon image={image} href="/moon" target="_blank" current />,
    <UiRevealAdvancingMoon image={image} to="/shop" disabled />,
    <UiRevealAdvancingMoon as="span" swap animate="active" active />,
    <UiRevealAdvancingMoon {...values} />,
    <div class={revealAdvancingMoonHostClass({ animate: 'hover' })} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the moon has no `once`
    <UiRevealAdvancingMoon animate="once" />,
    // @ts-expect-error -- css-ui paints nothing here
    <UiRevealAdvancingMoon color="primary" />,
    // @ts-expect-error -- an address alone hides a missing `alt`
    <UiRevealAdvancingMoon image="/moon.svg" />,
    // @ts-expect-error -- a picture has an `alt`
    <UiRevealAdvancingMoon image={{ src: '/moon.svg' }} />,
    // @ts-expect-error -- the key is `slide-x`
    <UiRevealAdvancingMoon start={{ x: '60%' }} />,
    // @ts-expect-error -- a shift has a unit
    <UiRevealAdvancingMoon start={{ 'slide-x': 40 }} />,
    // @ts-expect-error -- a size is a number
    <UiRevealAdvancingMoon start={{ scale: '0.6' }} />,
    // @ts-expect-error -- the poses are props
    <UiRevealAdvancingMoon vars={{ 'blur-start': '4px' }} />,
    // @ts-expect-error -- a box is a `div` or a `span`
    <UiRevealAdvancingMoon as="section" />,
    // @ts-expect-error -- yes or no
    <UiRevealAdvancingMoon disabled="yes" />
];

// @ts-expect-error -- an opacity goes from 0 to 1
export const wrongPose: MoonPose = { opacity: '50%' };

/** One wrong thing each, for the function. */
export const wrongHosts = [
    // @ts-expect-error -- no `once` here either
    revealAdvancingMoonHostClass({ animate: 'once' }),
    // @ts-expect-error -- css-ui paints nothing here
    revealAdvancingMoonHostClass({ animate: 'hover', color: 'primary' }),
    // @ts-expect-error -- it says when
    revealAdvancingMoonHostClass({})
];
