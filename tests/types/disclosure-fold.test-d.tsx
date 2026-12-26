/**
 * The types of `UiDisclosureFold`: every right use compiles, every wrong one is an error. Compiled
 * by `npm run type-check`, never run.
 */
import { UiDisclosureFold } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiDisclosureFold label="A" animate={['hover', 'active']} name="pile" open={undefined} />,
    <UiDisclosureFold label="A" vars={{ hue: -12, bend: '4px', 'main-color': '1 2 3' }} />,
    <UiDisclosureFold v-slots={{ label: () => 'A', panels: () => [<div>1</div>, <div>2</div>] }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the word is `outlined`
    <UiDisclosureFold variant="outline" />,
    // @ts-expect-error -- css-ui's page does not offer it
    <UiDisclosureFold animate="always" />,
    // @ts-expect-error -- another drawing is the variable `sign`
    <UiDisclosureFold sign="arrow" />,
    // @ts-expect-error -- a role nobody declared
    <UiDisclosureFold color="brand" />,
    // @ts-expect-error -- yes or no
    <UiDisclosureFold open="yes" />,
    // @ts-expect-error -- the panels are a slot
    <UiDisclosureFold panels={3} />,
    // @ts-expect-error -- degrees without a unit
    <UiDisclosureFold vars={{ hue: '24deg' }} />,
    // @ts-expect-error -- css-ui's own, not for apps
    <UiDisclosureFold vars={{ paper: '1 2 3' }} />,
    // @ts-expect-error -- three numbers, no hex
    <UiDisclosureFold vars={{ 'main-color': '#fff' }} />,
    // @ts-expect-error -- the slot is `panels`
    <UiDisclosureFold v-slots={{ panel: () => 'x' }} />
];
