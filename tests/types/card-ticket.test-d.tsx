/**
 * The types of `UiCardTicket`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardTicket, type UiCardTicketProps } from '@guebbit/vue-ui';

const pairs = [{ label: 'Seat', value: '14A', large: true }] as const;

/** Right. */
export const right = (all: UiCardTicketProps, hasCode: boolean) => [
    <UiCardTicket {...all} id="fair" onClick={() => undefined} />,
    <UiCardTicket details={pairs} stubDetails={pairs} barcode={hasCode} edge="coupon" />,
    <UiCardTicket as="button" type="submit" aria-pressed={hasCode} active={hasCode} />,
    <UiCardTicket href="/r7" target="_blank" barcode={{ label: 'Code' }} />,
    <UiCardTicket vars={{ 'stub-color': 'var(--surface)', 'rim-opacity': 0.4 }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- css-ui draws two looks here
    <UiCardTicket variant="tonal" />,
    // @ts-expect-error -- css-ui has three edges
    <UiCardTicket edge="zigzag" />,
    // @ts-expect-error -- css-ui's ticket has no `once`
    <UiCardTicket animate="once" />,
    // @ts-expect-error -- a route leads somewhere
    <UiCardTicket route={{ from: { code: 'LIS' } }} />,
    // @ts-expect-error -- a place has a `code`
    <UiCardTicket route={{ from: 'LIS', to: 'OPO' }} />,
    // @ts-expect-error -- the drawn code holds no number
    <UiCardTicket barcode="004" />,
    // @ts-expect-error -- an object has a `label`
    <UiCardTicket barcode={{}} />,
    // @ts-expect-error -- a pair has a `value`
    <UiCardTicket details={[{ label: 'Seat' }]} />,
    // @ts-expect-error -- a value is a text
    <UiCardTicket details={[{ label: 'Row', value: 3 }]} />,
    // @ts-expect-error -- the figure is a text
    <UiCardTicket figure={5} />,
    // @ts-expect-error -- the ticket has a main part and a stub
    <UiCardTicket figurePart="left" />,
    // @ts-expect-error -- a closed list of tags
    <UiCardTicket as="section" />,
    // @ts-expect-error -- css-ui draws one shadow
    <UiCardTicket elevation="flat" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardTicket color="brand" />,
    // @ts-expect-error -- a plain number here, never a percentage
    <UiCardTicket vars={{ 'rim-opacity': '20%' }} />,
    // @ts-expect-error -- a Sass setting, no variable
    <UiCardTicket vars={{ 'stack-below': '27rem' }} />
];
