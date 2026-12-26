/**
 * The types of `UiListOpeningHours`: every right use compiles, every wrong one is an error. Compiled
 * by `npm run type-check`, never run.
 */
import { type OpeningHoursItem, UiListOpeningHours, type Weekday } from '@guebbit/vue-ui';

/** An app's own data, which it may not change. */
const week: readonly OpeningHoursItem[] = [
    { day: 1, closed: true },
    { day: 'Public holidays', hours: '10.00 - 13.00', animate: 'always' }
];

const sunday: Weekday = 7;

/** Right. */
export const right = () => [
    <UiListOpeningHours items={week} today={5} animate={['hover', 'active']} infinite />,
    <UiListOpeningHours items={week} elevation="elevated" />,
    <UiListOpeningHours items={week} today={sunday} closedLabel="Chiuso" locale="it" />,
    <UiListOpeningHours items={week} today="auto" timeZone="Europe/Rome" animate="always" />,
    <UiListOpeningHours items={week} vars={{ 'success-color': '47 158 68' }} id="hours" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- a week needs its days
    <UiListOpeningHours />,
    // @ts-expect-error -- a row needs its day
    <UiListOpeningHours items={[{ hours: '9.00' }]} />,
    // @ts-expect-error -- Sunday is 7
    <UiListOpeningHours items={[{ day: 0 }]} />,
    // @ts-expect-error -- `auto` or a number
    <UiListOpeningHours items={week} today="monday" />,
    // @ts-expect-error -- Sunday is 7
    <UiListOpeningHours items={week} today={0} />,
    // @ts-expect-error -- css-ui's list has no `once`
    <UiListOpeningHours items={week} animate="once" />,
    // @ts-expect-error -- the old name
    <UiListOpeningHours items={week} shadow />,
    // @ts-expect-error -- `hover` goes on the list
    <UiListOpeningHours items={[{ day: 1, animate: 'hover' }]} />,
    // @ts-expect-error -- a colour is three numbers
    <UiListOpeningHours items={week} vars={{ 'main-color': '#036' }} />
];
