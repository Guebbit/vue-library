/**
 * The types of `UiButtonCyberpunk`: every right use compiles, every wrong one is an error. Compiled
 * by `npm run type-check`, never run.
 */
import { UiButtonCyberpunk, type UiButtonCyberpunkProps } from '@guebbit/vue-ui';

/** What an app hands on. */
const bag: UiButtonCyberpunkProps = { flickerText: 'no signal', size: 'sm' };

/** An address that may be missing. */
declare const address: string | undefined;

/** Right. */
export const right = () => [
    <UiButtonCyberpunk {...bag} />,
    <UiButtonCyberpunk size="md" animate="always" color="primary" pressed />,
    <UiButtonCyberpunk href={address} target="_blank" current />,
    <UiButtonCyberpunk to={{ name: 'home' }} />,
    <UiButtonCyberpunk popovertarget="menu" type="submit" value="1" />,
    <UiButtonCyberpunk vars={{ 'iteration-count': 'infinite', 'border-color': '255 0 60' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the sizes are `sm` and `md`
    <UiButtonCyberpunk size="lg" />,
    // @ts-expect-error -- `hover` and `active` glitch once by themselves
    <UiButtonCyberpunk animate="once" />,
    // @ts-expect-error -- it has one look
    <UiButtonCyberpunk variant="outlined" />,
    // @ts-expect-error -- its corner is cut
    <UiButtonCyberpunk shape="pill" />,
    // @ts-expect-error -- it casts no shadow
    <UiButtonCyberpunk elevation="flat" />,
    // @ts-expect-error -- it is made of words
    <UiButtonCyberpunk iconOnly />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonCyberpunk chip />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonCyberpunk column />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonCyberpunk block />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonCyberpunk loading />,
    // @ts-expect-error -- a role nobody declared
    <UiButtonCyberpunk color="brand" />,
    // @ts-expect-error -- css-ui reads this one, and never lets it be set
    <UiButtonCyberpunk vars={{ 'second-color': '255 0 60' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiButtonCyberpunk vars={{ 'main-color': '#fff' }} />,
    // @ts-expect-error -- a text, as `infinite` is
    <UiButtonCyberpunk vars={{ 'iteration-count': 3 }} />
];
