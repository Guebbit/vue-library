/**
 * The types of `UiDropdown`, `UiDropdownItem` and `UiDropdownGroup`: every right use compiles, every
 * wrong one is an error. Compiled by `npm run type-check`, never run. `v-model`:
 * `dropdown.template.vue`.
 */
import { UiDropdown, UiDropdownGroup, UiDropdownItem } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiDropdown inPage />,
    <UiDropdown id="a" open={undefined} as="nav" label="Main" popover="manual" />,
    <UiDropdown id="a" placement="top" align="end" variant="tonal" color="primary" />,
    <UiDropdown id="a" vars={{ 'item-padding': '4px', 'danger-color': '1 2 3' }} />,
    <UiDropdownItem popovertarget="b" type="submit" pressed={undefined} keepOpen={false} />,
    <UiDropdownItem to={{ name: 'home' }} current={false} note="8 km" danger active />,
    <UiDropdownItem href="/x" target="_blank" color="success" disabled />,
    <UiDropdownGroup title="T" headingLevel={2} label="L" id="g" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- its button has to name it
    <UiDropdown />,
    // @ts-expect-error -- css-ui never fills it with the role
    <UiDropdown id="a" variant="filled" />,
    // @ts-expect-error -- the side where the text starts is `start`
    <UiDropdown id="a" placement="left" />,
    // @ts-expect-error -- the side where the text ends is `end`
    <UiDropdown id="a" align="right" />,
    // @ts-expect-error -- a list, or something that holds groups
    <UiDropdown id="a" as="menu" />,
    // @ts-expect-error -- a prop of the popover alone
    <UiDropdown id="a" tooltip />,
    // @ts-expect-error -- it has no arrow
    <UiDropdown id="a" vars={{ 'arrow-size': '4px' }} />,
    // @ts-expect-error -- three numbers, no hex
    <UiDropdown id="a" vars={{ 'danger-color': '#f00' }} />,
    // @ts-expect-error -- yes or no
    <UiDropdownItem danger="yes" />,
    // @ts-expect-error -- the word is `pressed`
    <UiDropdownItem checked />,
    // @ts-expect-error -- it is a text, no number
    <UiDropdownItem note={3} />,
    // @ts-expect-error -- a prop of the list
    <UiDropdownItem variant="tonal" />,
    // @ts-expect-error -- HTML has six levels
    <UiDropdownGroup headingLevel={7} />,
    // @ts-expect-error -- css-ui has no colour for a group
    <UiDropdownGroup color="primary" />
];
