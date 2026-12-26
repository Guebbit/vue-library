/**
 * The types of `UiDropdownSigns`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run. `v-model:open` is `UiDropdown`'s: `dropdown.template.vue`.
 */
import { UiDropdown, UiDropdownItem, UiDropdownSigns } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiDropdownSigns inPage animate="once" arrows crooked />,
    <UiDropdownSigns id="a" vars={{ 'hue-step': 0, swing: '0deg' }} color="primary" />,
    <UiDropdownSigns id="a" popover="manual" variant="outlined" align="center" />,
    <UiDropdownSigns id="a">
        <UiDropdownItem
            popovertarget="b"
            v-slots={{ default: () => 'More', nested: () => <UiDropdown id="b" /> }}
        />
    </UiDropdownSigns>
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- its button has to name it
    <UiDropdownSigns arrows />,
    // @ts-expect-error -- full colour is what unset draws
    <UiDropdownSigns id="a" variant="filled" />,
    // @ts-expect-error -- yes or no
    <UiDropdownSigns id="a" arrows="end" />,
    // @ts-expect-error -- a prop of its own
    <UiDropdownSigns id="a" shape="arrows" />,
    // @ts-expect-error -- the boards react by themselves
    <UiDropdownSigns inPage animate="hover" />,
    // @ts-expect-error -- they fall one time
    <UiDropdownSigns inPage animate="always" />,
    // @ts-expect-error -- it needs its word
    <UiDropdownSigns inPage animate />,
    // @ts-expect-error -- there is no box to draw a line around
    <UiDropdownSigns id="a" vars={{ 'border-width': '1px' }} />,
    // @ts-expect-error -- degrees without a unit
    <UiDropdownSigns id="a" vars={{ 'hue-step': '-30deg' }} />,
    // @ts-expect-error -- an angle with its unit
    <UiDropdownSigns id="a" vars={{ swing: 3 }} />,
    // @ts-expect-error -- css-ui's private variable
    <UiDropdownSigns id="a" vars={{ board: '1 2 3' }} />,
    // @ts-expect-error -- a role nobody declared
    <UiDropdownSigns id="a" color="brand" />,
    // @ts-expect-error -- a plain list has no boards
    <UiDropdown id="a" arrows />,
    // @ts-expect-error -- the list hangs them, not the entry
    <UiDropdownItem crooked />
];
