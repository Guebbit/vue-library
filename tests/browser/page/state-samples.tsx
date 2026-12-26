/**
 * @module
 * Looks a page of the docs promises and no example shows: what the keyboard does to a box whose link
 * the app put in, and a card that is off and turned at once. Beside each stands the same component in
 * the state it is to be compared with.
 */
import { createApp, type VNode } from 'vue';
import { UiBlockquote } from '../../../src/components/blockquote/index';
import { UiCardCredit } from '../../../src/components/card-credit/index';
import {
    UiPanelTimelineTree,
    UiPanelTimelineTreeSlot
} from '../../../src/components/panel-timeline-tree/index';

const quote = (name: string, animate: 'always' | 'hover'): VNode => (
    <UiBlockquote id={name} color="primary" animate={animate}>
        {{
            default: () => 'The fog comes on little cat feet.',
            cite: () => <a href="#source">Source of {name}</a>
        }}
    </UiBlockquote>
);

const step = (name: string, animate?: 'always'): VNode => (
    <UiPanelTimelineTreeSlot id={name} date="2030-04-12" animate={animate}>
        {{ icon: () => 'A', item: () => <a href="#step">Step {name}</a> }}
    </UiPanelTimelineTreeSlot>
);

const card = (name: string, isDisabled: boolean, isFlipped: boolean): VNode => (
    <UiCardCredit
        id={name}
        holder="Ada Lovelace"
        number="5200828282828210"
        expiration="10/30"
        disabled={isDisabled}
        flipped={isFlipped}
    />
);

const SAMPLES = {
    quotes: () => [quote('idle', 'hover'), quote('always', 'always')],
    steps: () => (
        <UiPanelTimelineTree
            animate="hover"
            locale="en"
            timeZone="UTC"
            vars={{ 'active-main-color': '255 152 0', 'active-on-main-color': '0 0 0' }}
        >
            {step('idle')}
            {step('always', 'always')}
        </UiPanelTimelineTree>
    ),
    cards: () => [card('front', false, false), card('back', false, true), card('off', true, true)]
} satisfies Record<string, () => VNode | VNode[]>;

export type StateSample = keyof typeof SAMPLES;

/** Draws one of them on the stage. */
export const showStates = (name: StateSample): void => {
    createApp({ render: SAMPLES[name] }).mount('[data-testid="fixture-root"]');
};
