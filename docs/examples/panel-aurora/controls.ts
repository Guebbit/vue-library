import type { Controls } from '../types';

export default {
    UiPanelAurora: {
        initial: {
            shape: 'rounded',
            animate: 'always',
            overline: 'New in version 4',
            title: 'Plan the week in one calm place',
            text: 'Tasks, notes and the calendar share one page. Nothing to set up: open it and start writing.'
        },
        vars: {
            duration: '4s 60s',
            'glow-opacity': '0 1',
            'pocket-opacity': '0.64 1',
            'grain-opacity': '0 0.6',
            'min-height': '14em 40em',
            'text-width': '16em 50em',
            padding: '16px 96px',
            'border-radius': '0px 60px',
            'main-color': true,
            'active-main-color': true,
            'third-color': true
        }
    }
} satisfies Controls;
