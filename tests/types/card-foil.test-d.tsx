/**
 * The types of `UiCardFoil`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardFoil, type UiCardFoilProps } from '@guebbit/vue-ui';

const facts = [{ label: 'Element', value: 'Air' }] as const;

/** Right. */
export const right = (all: UiCardFoilProps, address?: string) => [
    <UiCardFoil {...all} id="moth" onClick={() => undefined} />,
    <UiCardFoil details={facts} pattern="lines" metal frameOnly tabindex={0} />,
    <UiCardFoil href={address} target="_blank" vars={{ 'metal-color': '222 176 62' }} />,
    <UiCardFoil image={{ src: '/a.svg', alt: '', loading: 'lazy' }} as="article" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- css-ui has three patterns
    <UiCardFoil pattern="stripes" />,
    // @ts-expect-error -- `metal` goes with any pattern, so it is a prop of its own
    <UiCardFoil pattern="metal" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardFoil image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardFoil image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- a fact has a `label`
    <UiCardFoil details={[{ term: 'Element', value: 'Air' }]} />,
    // @ts-expect-error -- a value is a text
    <UiCardFoil details={[{ label: 'Rings', value: 9 }]} />,
    // @ts-expect-error -- css-ui's class name, our word is `details`
    <UiCardFoil facts={facts} />,
    // @ts-expect-error -- the number is a text: "No. 014"
    <UiCardFoil number={14} />,
    // @ts-expect-error -- a slot, not a prop
    <UiCardFoil emblem="II" />,
    // @ts-expect-error -- one of the variables
    <UiCardFoil mask="url('/a.svg')" />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardFoil animate="once" />,
    // @ts-expect-error -- it is never a button
    <UiCardFoil as="button" />,
    // @ts-expect-error -- css-ui draws one look
    <UiCardFoil variant="outlined" />,
    // @ts-expect-error -- HTML has six levels
    <UiCardFoil headingLevel={7} />,
    // @ts-expect-error -- a role nobody declared
    <UiCardFoil color="brand" />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardFoil vars={{ 'metal-color': '#deb03e' }} />,
    // @ts-expect-error -- an angle has a unit
    <UiCardFoil vars={{ tilt: 10 }} />,
    // @ts-expect-error -- css-ui's own variable
    <UiCardFoil vars={{ shift: '1' }} />
];
