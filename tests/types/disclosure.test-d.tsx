/**
 * The types of `UiDisclosure` and `UiDisclosureGroup`: every right use compiles, every wrong one is
 * an error. Compiled by `npm run type-check`, never run. `v-model`: `disclosure.template.vue`.
 */
import { UiDisclosure, UiDisclosureGroup, type UiDisclosureProps } from '@guebbit/vue-ui';

/** An app that decides later. */
const maybeOpen: UiDisclosureProps['open'] = undefined;

/** Right. */
export const right = () => [
    <UiDisclosure label="A" animate="hover" name="faq" id="x" />,
    <UiDisclosure label="A" animate={['hover', 'active']} open={maybeOpen} disabled />,
    <UiDisclosure label="A" vars={{ padding: '8px', 'main-color': '1 2 3' }} color="primary" />,
    <UiDisclosureGroup multiple variant="plain" sign="plus" animate={['hover']} aria-label="x" />,
    <UiDisclosureGroup name="faq" vars={{ 'border-radius': '8px' }} />
];

/** One wrong thing each: the row. */
export const wrongRow = () => [
    // @ts-expect-error -- the word is `outlined`
    <UiDisclosure variant="outline" />,
    // @ts-expect-error -- css-ui's page does not offer it
    <UiDisclosure animate="always" />,
    // @ts-expect-error -- another drawing is the variable `sign`
    <UiDisclosure sign="arrow" />,
    // @ts-expect-error -- a role nobody declared
    <UiDisclosure color="brand" />,
    // @ts-expect-error -- yes or no
    <UiDisclosure open="yes" />,
    // @ts-expect-error -- not a variable of this component
    <UiDisclosure vars={{ gap: '8px' }} />,
    // @ts-expect-error -- three numbers, no hex
    <UiDisclosure vars={{ 'main-color': '#fff' }} />
];

/** One wrong thing each: the group. */
export const wrongGroup = () => [
    // @ts-expect-error -- the padding is set on each row
    <UiDisclosureGroup vars={{ padding: '8px' }} />,
    // @ts-expect-error -- each row has its own `open`
    <UiDisclosureGroup open />
];
