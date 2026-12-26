/**
 * The types of `UiPanelTimelineTree` and `UiPanelTimelineTreeSlot`: every right use compiles, every
 * wrong one is an error. Compiled by `npm run type-check`, never run.
 */
import { UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiPanelTimelineTree
        alternate
        size="sm"
        decoration="line"
        animate="hover"
        color="primary"
        start={3}
        vars={{ 'slot-color': 'rgb(0 0 0 / 0.1)', 'main-color': '255 82 120' }}
    />,
    <UiPanelTimelineTreeSlot date={new Date()} current active animate="always" />,
    <UiPanelTimelineTreeSlot date={0} datePlacement="start" id="step" />,
    <UiPanelTimelineTreeSlot
        date="2026-12"
        dateLabel="Winter"
        v-slots={{ date: ({ day, month }) => (day ?? '') + month }}
    />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- always is for one step
    <UiPanelTimelineTree animate="always" />,
    // @ts-expect-error -- css-ui draws two sizes
    <UiPanelTimelineTree size="lg" />,
    // @ts-expect-error -- the arrow is the balloon's
    <UiPanelTimelineTree decoration="arrow" />,
    // @ts-expect-error -- one at a time
    <UiPanelTimelineTree decoration={['line', 'border']} />,
    // @ts-expect-error -- a role nobody declared
    <UiPanelTimelineTree color="brand" />,
    // @ts-expect-error -- css-ui has one fill
    <UiPanelTimelineTree variant="tonal" />,
    // @ts-expect-error -- a timeline is no link
    <UiPanelTimelineTree href="/x" />,
    // @ts-expect-error -- this one is a whole colour, not three numbers
    <UiPanelTimelineTree vars={{ 'slot-color': '0 188 212' }} />,
    // @ts-expect-error -- this one is three numbers
    <UiPanelTimelineTree vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- a length is a text
    <UiPanelTimelineTree vars={{ 'pillar-icon-size': 32 }} />,
    // @ts-expect-error -- the name is `slot-distance`
    <UiPanelTimelineTree vars={{ gap: '4px' }} />,
    // @ts-expect-error -- hover is the timeline's to say
    <UiPanelTimelineTreeSlot animate="hover" />,
    // @ts-expect-error -- before or after the item
    <UiPanelTimelineTreeSlot datePlacement="left" />,
    // @ts-expect-error -- no date
    <UiPanelTimelineTreeSlot date={true} />,
    // @ts-expect-error -- the colour is the timeline's
    <UiPanelTimelineTreeSlot color="primary" />,
    // @ts-expect-error -- css-ui reads the variables on the timeline
    <UiPanelTimelineTreeSlot vars={{ gap: '4px' }} />,
    // @ts-expect-error -- css-ui offers no such look
    <UiPanelTimelineTreeSlot disabled />,
    // @ts-expect-error -- put the link inside the item
    <UiPanelTimelineTreeSlot href="/x" />,
    // @ts-expect-error -- no such slot
    <UiPanelTimelineTreeSlot v-slots={{ title: () => 'T' }} />
];
