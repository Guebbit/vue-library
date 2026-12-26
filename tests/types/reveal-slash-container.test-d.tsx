/**
 * The types of `UiRevealSlashContainer` and of `revealSlashContainerHostClass`. Compiled by
 * `npm run type-check`, never run.
 */
import { revealSlashContainerHostClass, UiRevealSlashContainer } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiRevealSlashContainer />,
    <UiRevealSlashContainer side="right" animate="active" active color="primary" />,
    <UiRevealSlashContainer vars={{ 'main-color': '255 0 255', opacity: 0.8 }} />,
    <div class={revealSlashContainerHostClass({ animate: 'hover' })} />,
    <div class={revealSlashContainerHostClass({ animate: 'always', color: 'primary' })} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the side does not follow the text direction
    <UiRevealSlashContainer side="start" />,
    // @ts-expect-error -- the slab has no `once`
    <UiRevealSlashContainer animate="once" />,
    // @ts-expect-error -- a role of the app, not declared here
    <UiRevealSlashContainer color="brand" />,
    // @ts-expect-error -- an opacity is a number
    <UiRevealSlashContainer vars={{ opacity: '0.8' }} />,
    // @ts-expect-error -- a size has a unit
    <UiRevealSlashContainer vars={{ size: 40 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiRevealSlashContainer vars={{ 'main-color': '#f0f' }} />
];

/** One wrong thing each, for the function. */
export const wrongHosts = [
    // @ts-expect-error -- no `once` here either
    revealSlashContainerHostClass({ animate: 'once' }),
    // @ts-expect-error -- it says when
    revealSlashContainerHostClass({ color: 'primary' }),
    // @ts-expect-error -- a role of the app, not declared here
    revealSlashContainerHostClass({ animate: 'hover', color: 'brand' }),
    // @ts-expect-error -- the side is the slab's
    revealSlashContainerHostClass({ animate: 'hover', side: 'right' })
];
