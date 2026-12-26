/**
 * The types of `UiCardCalendar`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardCalendar, type UiCardCalendarProps } from '@guebbit/vue-ui';

/** Right. */
export const right = (all: UiCardCalendarProps) => [
    <UiCardCalendar date={null} />,
    <UiCardCalendar date={undefined} />,
    <UiCardCalendar {...all} title="Tooltip" style="font-size: 2em" onClick={() => undefined} />,
    <UiCardCalendar date={new Date()} short hideHead />,
    <UiCardCalendar date={0} showTime mutedTime timeZone="Europe/Rome" locale="it" />,
    <UiCardCalendar date="2030-08-14" href="/x" target="_blank" current />,
    <UiCardCalendar date="2030-08-14" vars={{ 'body-color': '#fff', 'main-color': '0 0 0' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the date is required
    <UiCardCalendar />,
    // @ts-expect-error -- no date
    <UiCardCalendar date={true} />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardCalendar date="2030-08-14" animate="once" />,
    // @ts-expect-error -- it scales by `font-size`
    <UiCardCalendar date="2030-08-14" size="lg" />,
    // @ts-expect-error -- it has no heading
    <UiCardCalendar date="2030-08-14" headingLevel={2} />,
    // @ts-expect-error -- it is never a button
    <UiCardCalendar date="2030-08-14" form="f" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardCalendar date="2030-08-14" color="brand" />,
    // @ts-expect-error -- a whole colour, not three numbers
    <UiCardCalendar date="2030-08-14" vars={{ 'body-color': '122 31 61' }} />,
    // @ts-expect-error -- three numbers, not a whole colour
    <UiCardCalendar date="2030-08-14" vars={{ 'main-color': '#7a1f3d' }} />,
    // @ts-expect-error -- css-ui has no such variable
    <UiCardCalendar date="2030-08-14" vars={{ 'active-on-body-color': '#fff' }} />
];
