import type { Controls } from '../types';

export default {
    UiPanelTimelineTree: {
        initial: { decoration: 'line', animate: 'active', color: 'primary' },
        vars: {
            'pillar-icon-size': '16px 80px',
            'pillar-line-size': '1px 16px',
            'slot-distance': '8px 80px',
            'main-color': true,
            'slot-color': true
        }
    },
    UiPanelTimelineTreeSlot: {
        initial: { date: '2030-04-12T09:12', current: true }
    }
} satisfies Controls;
