/**
 * The types of `UiCardImageHover`: every right use compiles, every wrong one is an error. Compiled
 * by `npm run type-check`, never run.
 */
import { UiCardImageHover, type UiCardImageHoverProps } from '@guebbit/vue-ui';

const image = { src: '/koi.svg', alt: '' };

/** Right. */
export const right = (all: UiCardImageHoverProps, isOpen?: boolean) => [
    <UiCardImageHover {...all} id="koi" onClick={() => undefined} />,
    <UiCardImageHover height="380px" image={image} open={isOpen} tabindex={-1} />,
    <UiCardImageHover height="100%" style={{ width: '9em' }} vars={{ duration: '1s' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- without a height it cannot be seen
    <UiCardImageHover image={image} />,
    // @ts-expect-error -- a length has a unit
    <UiCardImageHover height={380} />,
    // @ts-expect-error -- css-ui opens it as with `active`: no word of its own
    <UiCardImageHover height="9em" animate="once" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardImageHover height="9em" image="/koi.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardImageHover height="9em" image={{ src: '/koi.svg' }} />,
    // @ts-expect-error -- css-ui draws no link here: put it in the panel
    <UiCardImageHover height="9em" href="#koi" />,
    // @ts-expect-error -- it paints nothing: the card inside does
    <UiCardImageHover height="9em" variant="outlined" />,
    // @ts-expect-error -- a closed list of tags
    <UiCardImageHover height="9em" as="a" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardImageHover height="9em" color="brand" />,
    // @ts-expect-error -- the padding is that of the card inside
    <UiCardImageHover height="9em" vars={{ padding: '1em' }} />
];
