/**
 * The types of `UiList` and `UiListItem`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiList, UiListItem } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiList
        animate="hover"
        divided
        horizontal
        elevation="elevated"
        spring
        color="primary"
        id="l"
    />,
    <UiList animate={['hover', 'active']} vars={{ margin: '1em', 'main-color': '0 188 212' }} />,
    <UiListItem href="/x" target="_blank" current={undefined} iconPlacement="end" />,
    <UiListItem to={{ name: 'home' }} current={false} />,
    <UiListItem button disabled onClick={(event) => event.clientX} />,
    <UiListItem active animate="always" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- `always` is for one row
    <UiList animate="always" />,
    // @ts-expect-error -- css-ui's List has no `once`
    <UiList animate={['hover', 'once']} />,
    // @ts-expect-error -- css-ui draws no flat list, and the word is `elevation`
    <UiList elevation="flat" />,
    // @ts-expect-error -- the old name
    <UiList shadow />,
    // @ts-expect-error -- the rows are written in the slot
    <UiList items={[]} />,
    // @ts-expect-error -- a private variable of css-ui
    <UiList vars={{ 'row-ink': '1em' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiList vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- `hover` goes on the list
    <UiListItem animate="hover" />,
    // @ts-expect-error -- the words are `start` and `end`
    <UiListItem iconPlacement="left" />,
    // @ts-expect-error -- the variables go on the list
    <UiListItem vars={{ margin: '1em' }} />
];
