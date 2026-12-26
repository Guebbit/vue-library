/**
 * The types of `UiPanelAurora`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiPanelAurora } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiPanelAurora
        sky="horizon"
        placement="center"
        shape="rounded"
        animate="once"
        color="primary"
    />,
    <UiPanelAurora
        animate="always"
        paused
        onUpdate:paused={(value: boolean) => value}
        pauseLabel="Halt"
        id="hero"
        aria-label="Hero"
        onClick={() => undefined}
    />,
    <UiPanelAurora as="header" headingLevel={1} vars={{ 'main-color': '255 82 120' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such scene
    <UiPanelAurora sky="night" />,
    // @ts-expect-error -- css-ui has no look for the text at the top
    <UiPanelAurora placement="top" />,
    // @ts-expect-error -- `rounded` only
    <UiPanelAurora shape="pill" />,
    // @ts-expect-error -- HTML has six levels
    <UiPanelAurora headingLevel={7} />,
    // @ts-expect-error -- not in the closed list of tags
    <UiPanelAurora as="article" />,
    // @ts-expect-error -- `animate` is a word
    <UiPanelAurora animate={true} />,
    // @ts-expect-error -- a role nobody declared
    <UiPanelAurora color="brand" />,
    // @ts-expect-error -- yes or no
    <UiPanelAurora paused="yes" />,
    // @ts-expect-error -- the event sends yes or no
    <UiPanelAurora onUpdate:paused={(value: string) => value} />,
    // @ts-expect-error -- the held value is `paused`
    <UiPanelAurora modelValue />,
    // @ts-expect-error -- the name of the control is `pauseLabel`
    <UiPanelAurora label="Halt" />,
    // @ts-expect-error -- a panel is no link
    <UiPanelAurora href="/x" />,
    // @ts-expect-error -- a colour is three numbers
    <UiPanelAurora vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- a strength is a number
    <UiPanelAurora vars={{ 'glow-opacity': '50%' }} />,
    // @ts-expect-error -- Panel's scrim does nothing here
    <UiPanelAurora vars={{ 'overlay-color': '0 0 0' }} />
];
