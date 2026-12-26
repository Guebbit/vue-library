import type { Controls } from '../types';

const evening = [
    { label: 'Date', value: '14 Mar 2030' },
    { label: 'Starts', value: '20:30' },
    { label: 'Price', value: '€ 38.00' }
];

const seat = [
    { label: 'Seat', value: '14A', large: true },
    { label: 'Row', value: 'C' },
    { label: 'Door', value: '2' }
];

const named = { label: 'Barcode of ticket 004 219 771' };

export default {
    UiCardTicket: {
        initial: {
            overline: 'Evening concert · Doors 19:30',
            title: 'The Glass Orchestra',
            subtitle: 'Riverside Hall, main stage',
            details: evening,
            stubDetails: seat,
            barcode: named,
            serial: '004 219 771',
            animate: 'hover'
        },
        vars: {
            'tear-angle': '0deg 8deg',
            'notch-size': '4px 20px',
            'hole-size': '1px 6px',
            'stub-size': '7rem 14rem',
            'main-color': true,
            'stub-color': true
        },
        samples: {
            route: {
                'With names': {
                    from: { code: 'LIS', name: 'Lisbon' },
                    to: { code: 'OPO', name: 'Porto' }
                },
                'Codes alone': { from: { code: 'LIS' }, to: { code: 'OPO' } }
            },
            details: { Evening: evening, Seat: seat },
            stubDetails: { Evening: evening, Seat: seat },
            barcode: { Hidden: true, Named: named }
        },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
