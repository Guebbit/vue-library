import type { OpeningHoursItem } from '@guebbit/vue-ui';
import type { Controls } from '../types';

const week: OpeningHoursItem[] = [
    { day: 1, closed: true },
    { day: 2, hours: '10.00 - 24.00' },
    { day: 3, hours: '12.00 - 20.00' },
    { day: 4, hours: '10.00 - 24.00' },
    { day: 5, hours: '10.00 - 24.00' },
    { day: 6, hours: '10.00 - 12.00' },
    { day: 7, hours: '9.00 - 23.30' }
];

const holidays: OpeningHoursItem[] = [
    { day: 1, closed: true },
    { day: 2, hours: '10.00 - 24.00' },
    { day: 3, hours: '12.00 - 20.00' },
    { day: 4, hours: '10.00 - 24.00' },
    { day: 5, hours: '10.00 - 24.00' },
    { day: 'Public holidays', hours: '10.00 - 13.00' },
    { day: 'By appointment only' }
];

export default {
    UiListOpeningHours: {
        initial: { items: week, today: 5, animate: 'hover' },
        vars: { padding: '0em 1.2em', margin: '0em 1em', duration: '0.1s 2s' },
        samples: { items: { 'A week': week, 'A week with holidays': holidays } }
    }
} satisfies Controls;
