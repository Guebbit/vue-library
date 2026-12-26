/**
 * The types of `UiButtonExpressive`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run. Templates: `button-expressive.template.vue`.
 */
import { UiButtonExpressive, type UiButtonExpressiveProps } from '@guebbit/vue-ui';

/** What an app hands on. */
const bag: UiButtonExpressiveProps = { effect: 'doors', openOn: 'hover', size: 'lg' };

/** An effect chosen while it runs. */
declare const chosen: UiButtonExpressiveProps['effect'];

/** A size that is right with every effect. */
declare const tall: 'sm' | 'lg';

/** A size that may be too small. */
declare const anySize: 'xs' | 'sm';

/** A yes or no. */
declare const isPushed: boolean;

/** Right. */
export const right = () => [
    <UiButtonExpressive {...bag} />,
    <UiButtonExpressive effect="popup-fill" animate="hover" invert color="primary" />,
    <UiButtonExpressive effect={chosen} size={tall} animate="hover" />,
    <UiButtonExpressive size="xs" pushDown solid animate="hover" />,
    <UiButtonExpressive size={anySize} pushDown={isPushed} />,
    <UiButtonExpressive href="/x" target="_blank" current />,
    <UiButtonExpressive to={{ name: 'home' }} />,
    <UiButtonExpressive popovertarget="menu" type="submit" value="1" />,
    <UiButtonExpressive vars={{ 'solid-color': 'rgb(0 0 0 / 0.4)', 'main-color': '0 188 212' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- `xs` is too small with an effect
    <UiButtonExpressive effect="rollup" size="xs" />,
    // @ts-expect-error -- the size may be `xs`
    <UiButtonExpressive effect="rollup" size={anySize} />,
    // @ts-expect-error -- the effect may be there
    <UiButtonExpressive effect={chosen} size="xs" />,
    // @ts-expect-error -- no push with an effect
    <UiButtonExpressive effect="rollup" pushDown />,
    // @ts-expect-error -- the push may be there
    <UiButtonExpressive effect="rollup" pushDown={isPushed} />,
    // @ts-expect-error -- no such effect
    <UiButtonExpressive effect="rollup-up" />,
    // @ts-expect-error -- an effect is one word
    <UiButtonExpressive effect={{ type: 'rollup' }} />,
    // @ts-expect-error -- css-ui draws no tonal one
    <UiButtonExpressive variant="tonal" />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonExpressive block />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonExpressive loading />,
    // @ts-expect-error -- it never moves only once
    <UiButtonExpressive animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiButtonExpressive color="brand" />,
    // @ts-expect-error -- the drop takes a whole colour
    <UiButtonExpressive vars={{ 'solid-color': '0 188 212' }} />,
    // @ts-expect-error -- the fill takes three numbers
    <UiButtonExpressive vars={{ 'main-color': '#00bcd4' }} />
];

/** The rule holds for the props type too. */
export const wrongBags: UiButtonExpressiveProps[] = [
    // @ts-expect-error -- `xs` is too small with an effect
    { effect: 'rollup', size: 'xs' },
    // @ts-expect-error -- no push with an effect
    { effect: 'rollup', pushDown: true }
];
