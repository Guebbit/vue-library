/**
 * The types of `UiCardCredit`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardCredit, type UiCardCreditProps } from '@guebbit/vue-ui';

const card = { holder: 'Ada', number: '5200828282828210', expiration: '10/30' };

/** Known only when the page runs. */
const maybe = card.holder.length > 3 ? true : undefined;

/** Its props alone, as a wrapper declares them. */
export const props: UiCardCreditProps[] = [
    card,
    { mode: 'card', ...card },
    { mode: 'email', holder: 'Ada', email: 'ada@example.com' }
];

/** Right. */
export const right = () => [
    <UiCardCredit {...card} />,
    <UiCardCredit mode="email" holder="Ada" email="ada@example.com" />,
    <UiCardCredit {...card} as="button" flipped={maybe} onUpdate:flipped={(isBack) => !isBack} />,
    <UiCardCredit {...card} href="/cards/1" target="_blank" current />,
    <UiCardCredit
        {...card}
        animate="hover"
        elevation="elevated"
        showNumber
        labels={{ holder: 'titolare' }}
        vars={{ 'chip-color': '255 215 0', 'wave-opacity': 0.4 }}
        tabindex={-1}
    />
];

/** Wrong. */
export const wrong = () => [
    // @ts-expect-error -- a card has a number
    <UiCardCredit holder="Ada" expiration="10/30" />,
    // @ts-expect-error -- a card has a date
    <UiCardCredit holder="Ada" number="5200" />,
    // @ts-expect-error -- a card has a holder
    <UiCardCredit number="5200" expiration="10/30" />,
    // @ts-expect-error -- this mode draws an address
    <UiCardCredit mode="email" holder="Ada" />,
    // @ts-expect-error -- this mode draws no number
    <UiCardCredit mode="email" holder="Ada" email="ada@example.com" number="5200" />,
    // @ts-expect-error -- an address needs its mode
    <UiCardCredit {...card} email="ada@example.com" />,
    // @ts-expect-error -- a number would lose its zeros and its last digits
    <UiCardCredit holder="Ada" number={5200} expiration="10/30" />,
    // @ts-expect-error -- that is `flipped`
    <UiCardCredit {...card} animate="active" />,
    // @ts-expect-error -- it is flat unless told
    <UiCardCredit {...card} elevation="flat" />,
    // @ts-expect-error -- a box or a button
    <UiCardCredit {...card} as="article" />,
    // @ts-expect-error -- no such word on the card
    <UiCardCredit {...card} labels={{ code: 'x' }} />,
    // @ts-expect-error -- no role of this theme
    <UiCardCredit {...card} color="brand" />,
    // @ts-expect-error -- that is `flipped`
    <UiCardCredit {...card} active />,
    // @ts-expect-error -- it has one look
    <UiCardCredit {...card} variant="outlined" />,
    // @ts-expect-error -- never taken
    <UiCardCredit {...card} securityCode="123" />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardCredit {...card} vars={{ 'chip-color': '#fff' }} />
];
