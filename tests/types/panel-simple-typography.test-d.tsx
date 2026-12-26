/**
 * The types of `UiPanelSimpleTypography`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiPanelSimpleTypography } from '@guebbit/vue-ui';

/** A list nobody may change. */
const texts = ['One.', 'Two.'] as const;

/** Right. */
export const right = () => [
    <UiPanelSimpleTypography overline="O" title="T" text={texts} animate="always" as="article" />,
    <UiPanelSimpleTypography href="/x" target="_blank" rel="noopener" current text="X" />,
    <UiPanelSimpleTypography to={{ name: 'home' }} vars={{ 'title-color': '94 114 228' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- css-ui's page has no `once`
    <UiPanelSimpleTypography animate="once" />,
    // @ts-expect-error -- a block or an article
    <UiPanelSimpleTypography as="section" />,
    // @ts-expect-error -- HTML has six levels
    <UiPanelSimpleTypography headingLevel={7} />,
    // @ts-expect-error -- a text is a text
    <UiPanelSimpleTypography text={3} />,
    // @ts-expect-error -- the word is `overline`
    <UiPanelSimpleTypography category="Notes" />,
    // @ts-expect-error -- a colour is three numbers
    <UiPanelSimpleTypography vars={{ 'title-color': '#036' }} />,
    // @ts-expect-error -- no such variable
    <UiPanelSimpleTypography vars={{ gap: '4px' }} />,
    // @ts-expect-error -- css-ui's page lists no such state
    <UiPanelSimpleTypography disabled />
];
