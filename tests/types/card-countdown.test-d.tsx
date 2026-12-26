/**
 * The types of `UiCardCountdown` and `UiCardCountdownUnit`: every right use compiles, every wrong one
 * is an error. Compiled by `npm run type-check`, never run.
 */
import {
    type CountdownTime,
    type CountdownUnit,
    UiCardCountdown,
    UiCardCountdownUnit
} from '@guebbit/vue-ui';

const units: readonly CountdownUnit[] = ['days', 'hours'];

/** Right. */
export const right = () => [
    <UiCardCountdown label="Sale ends in" until={null} />,
    <UiCardCountdown label="Sale ends in" until={new Date()} units={units} />,
    <UiCardCountdown label="Sale ends in" until={1_800_000_000_000} labels={{ days: 'Giorni' }} />,
    <UiCardCountdown
        label="Sale ends in"
        until="2026-12-25"
        timeZone="Europe/Rome"
        color="primary"
        onTick={(time: CountdownTime) => time.days}
        onFinish={() => undefined}
        id="sale"
    />,
    <UiCardCountdownUnit unit="hours" value={10} border={{ when: 'hover' }} variant="plain" />,
    <UiCardCountdownUnit unit="hours" vars={{ 'main-color': 'var(--x)', 'min-width': '5em' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- a time without a name says nothing
    <UiCardCountdown until="2026-12-25" />,
    // @ts-expect-error -- not a date
    <UiCardCountdown label="Sale ends in" until={true} />,
    // @ts-expect-error -- css-ui draws no weeks
    <UiCardCountdown label="Sale ends in" units={['weeks']} />,
    // @ts-expect-error -- `tonal` is Card's alone
    <UiCardCountdown label="Sale ends in" variant="tonal" />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardCountdown label="Sale ends in" animate="once" />,
    // @ts-expect-error -- a side alone does not say when
    <UiCardCountdown label="Sale ends in" border="left" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardCountdown label="Sale ends in" color="brand" />,
    // @ts-expect-error -- it needs to know which unit it is
    <UiCardCountdownUnit value={10} />,
    // @ts-expect-error -- the unit writes it itself
    <UiCardCountdownUnit unit="hours" datetime="PT10H" />,
    // @ts-expect-error -- a number, not a text
    <UiCardCountdownUnit unit="hours" value="10" />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardCountdownUnit unit="hours" vars={{ 'main-color': '#fff' }} />,
    // @ts-expect-error -- a unit has no title
    <UiCardCountdownUnit unit="hours" vars={{ 'title-color': '0 0 0' }} />
];
