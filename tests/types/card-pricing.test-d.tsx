/**
 * The types of `UiCardPricing` and its group: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import {
    UiCardPricing,
    UiCardPricingGroup,
    type UiCardPricingGroupProps,
    type UiCardPricingProps
} from '@guebbit/vue-ui';

const FEATURES = ['25 people', 'Shared calendars'] as const;

/** Right. */
export const right = (all: UiCardPricingProps, group: UiCardPricingGroupProps) => [
    <UiCardPricing {...all} id="team" onClick={() => undefined} />,
    <UiCardPricing title="Team" price={29} currency="EUR" features={FEATURES} featured />,
    <UiCardPricing price="Ask us" currency="Fr." currencyPlacement="end" as="article" />,
    <UiCardPricing border={[{ when: 'always' }]} vars={{ 'price-color': '0 0 0' }} />,
    <UiCardPricingGroup {...group} vars={{ 'group-min': '20em' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- start or end: a side of the text, not of the screen
    <UiCardPricing currencyPlacement="left" />,
    // @ts-expect-error -- css-ui draws no tonal plan
    <UiCardPricing variant="tonal" />,
    // @ts-expect-error -- a quiet plan is flat by itself
    <UiCardPricing elevation="flat" />,
    // @ts-expect-error -- css-ui has one other shape here
    <UiCardPricing shape="pill" />,
    // @ts-expect-error -- it lies down with `wide`
    <UiCardPricing layout="row" />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardPricing animate="once" />,
    // @ts-expect-error -- HTML has six levels
    <UiCardPricing headingLevel={7} />,
    // @ts-expect-error -- the group is no list
    <UiCardPricing as="li" />,
    // @ts-expect-error -- a plan holds a button, and a link may not
    <UiCardPricing href="/team" />,
    // @ts-expect-error -- the word on the edge is `badge`
    <UiCardPricing overline="New" />,
    // @ts-expect-error -- a list, also of one
    <UiCardPricing features="One" />,
    // @ts-expect-error -- leave it out when there is none
    <UiCardPricing price={null} />,
    // @ts-expect-error -- it needs `when`
    <UiCardPricing border="left" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardPricing color="brand" />,
    // @ts-expect-error -- private to css-ui
    <UiCardPricing vars={{ edge: '1px' }} />,
    // @ts-expect-error -- it belongs to the group
    <UiCardPricing vars={{ 'group-gap': '1em' }} />,
    // @ts-expect-error -- a plan has no such look
    <UiCardPricing vars={{ 'tonal-opacity': 0.2 }} />,
    // @ts-expect-error -- a plan draws no icon
    <UiCardPricing vars={{ 'icon-color': '0 0 0' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardPricing vars={{ 'price-color': '#036' }} />,
    // @ts-expect-error -- it belongs to the plan
    <UiCardPricingGroup vars={{ 'price-size': '2em' }} />
];
