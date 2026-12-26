/**
 * The types of `UiTypographySpecialTitle` and its part: every right use compiles, every wrong one is an
 * error. Compiled by `npm run type-check`, never run.
 */
import {
    UiTypographySpecialTitle,
    UiTypographySpecialTitlePart,
    type UiTypographySpecialTitlePartProps,
    type UiTypographySpecialTitleProps
} from '@guebbit/vue-ui';

/** Right. */
export const right = (
    all: UiTypographySpecialTitleProps,
    part: UiTypographySpecialTitlePartProps
) => [
    <UiTypographySpecialTitle {...all} id="top" />,
    <UiTypographySpecialTitle headingLevel={1} src="/a.svg" picture="clipped" />,
    <UiTypographySpecialTitle headingLevel={2} vars={{ 'main-color': '0 188 212' }} line />,
    <UiTypographySpecialTitlePart {...part} aria-hidden="true" />,
    <UiTypographySpecialTitlePart as="em" when="appear" enlarge colored />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- only the page knows the level
    <UiTypographySpecialTitle letters="depth" />,
    // @ts-expect-error -- HTML has six levels
    <UiTypographySpecialTitle headingLevel={7} />,
    // @ts-expect-error -- a number
    <UiTypographySpecialTitle headingLevel="2" />,
    // @ts-expect-error -- that is a `picture`
    <UiTypographySpecialTitle headingLevel={2} letters="clipped" />,
    // @ts-expect-error -- css-ui does not list it
    <UiTypographySpecialTitle headingLevel={2} animate="once" />,
    // @ts-expect-error -- a heading is never off
    <UiTypographySpecialTitle headingLevel={2} disabled />,
    // @ts-expect-error -- the address goes in `src`
    <UiTypographySpecialTitle headingLevel={2} image="/a.svg" />,
    // @ts-expect-error -- a role nobody declared
    <UiTypographySpecialTitle headingLevel={2} color="brand" />,
    // @ts-expect-error -- `src` writes it
    <UiTypographySpecialTitle headingLevel={2} vars={{ image: 'none' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiTypographySpecialTitle headingLevel={2} vars={{ 'main-color': '#00bcd4' }} />,
    // @ts-expect-error -- it appears or disappears
    <UiTypographySpecialTitlePart when="hover" />,
    // @ts-expect-error -- a link stands in the title by itself
    <UiTypographySpecialTitlePart as="a" />,
    // @ts-expect-error -- the role is the title's
    <UiTypographySpecialTitlePart color="primary" />
];
