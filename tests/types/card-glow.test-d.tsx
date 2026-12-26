/**
 * The types of `UiCardGlow`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardGlow } from '@guebbit/vue-ui';

/** Right. */
export const right = (address?: string) => [
    <UiCardGlow href={address} target="_blank" glow="spectrum" current />,
    <UiCardGlow to={{ name: 'home' }} animate="once" elevation="flat" shape="rounded" />,
    <UiCardGlow vars={{ lap: '2s', 'main-color': '0 188 212' }} paused />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- css-ui: not for this card
    <UiCardGlow variant="outlined" />,
    // @ts-expect-error -- no such light
    <UiCardGlow glow="neon" />,
    // @ts-expect-error -- `flat` or css-ui's own
    <UiCardGlow elevation="elevated" />,
    // @ts-expect-error -- large corners alone
    <UiCardGlow shape="pill" />,
    // @ts-expect-error -- no such moment
    <UiCardGlow animate="click" />,
    // @ts-expect-error -- a heading inside a button is lost
    <UiCardGlow as="button" />,
    // @ts-expect-error -- css-ui: not for this card
    <UiCardGlow blurred />,
    // @ts-expect-error -- the light is the border
    <UiCardGlow border={{ when: 'always' }} />,
    // @ts-expect-error -- css-ui: not for this card
    <UiCardGlow overlay />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardGlow image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- there is no layer
    <UiCardGlow vars={{ 'overlay-opacity': 0.4 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardGlow vars={{ 'main-color': '#00bcd4' }} />,
    // @ts-expect-error -- a time has a unit
    <UiCardGlow vars={{ lap: 2 }} />
];
