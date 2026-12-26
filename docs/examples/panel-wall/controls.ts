import type { Controls } from '../types';

const quotes = [
    {
        quote: 'The first tool my team opens without being asked.',
        author: 'Jonas',
        job: 'Studio owner',
        initials: 'JO'
    },
    {
        quote: 'Simple where it can be. Deep where it has to be.',
        author: 'Tobias',
        job: 'Engineer',
        initials: 'TO'
    },
    {
        quote: 'We moved the whole help centre in a weekend. Nobody noticed, which was the point.',
        author: 'Marta',
        job: 'Support lead',
        initials: 'MA'
    },
    {
        quote: 'Our invoices used to take a day each month. Now they take the time of a tea.',
        author: 'Aiko',
        job: 'Bakery owner',
        initials: 'AI'
    },
    {
        quote: 'It does one thing and it does not try to sell me nine others.',
        author: 'Pavel',
        job: 'Photographer',
        initials: 'PA'
    },
    {
        quote: 'My students set it up alone. I only found out when the homework arrived on time.',
        author: 'Leila',
        job: 'Teacher',
        initials: 'LE'
    },
    { quote: 'Fast.', author: 'Noor', job: 'Courier', initials: 'NO' },
    {
        quote: 'I stopped keeping a paper list. That has not happened in twenty years.',
        author: 'Greta',
        job: 'Gardener',
        initials: 'GR'
    },
    {
        quote: 'The export just works. I checked three times because I did not believe it.',
        author: 'Samir',
        job: 'Accountant',
        initials: 'SA'
    },
    { quote: 'Quiet, quick and out of the way.', author: 'Oda', job: 'Writer', initials: 'OD' },
    {
        quote: 'Half our meetings were about where things are. Those meetings are gone.',
        author: 'Bruno',
        job: 'Site manager',
        initials: 'BR'
    },
    {
        quote: 'I showed it to my father. He uses it more than I do now.',
        author: 'Yara',
        job: 'Nurse',
        initials: 'YA'
    }
];

export default {
    UiPanelWall: {
        initial: { items: quotes, label: 'Reviews', animate: 'always' },
        vars: {
            tilt: '0deg 45deg',
            duration: '8s 90s',
            fade: '0% 40%',
            height: '16em 40em',
            gap: '0em 3em',
            'main-color': true
        },
        samples: { items: { 'Twelve quotes': quotes, 'Three quotes': quotes.slice(0, 3) } },
        keeps: ['label'],
        skip: { itemKey: 'It takes a function. See "Good to know" below.' }
    },
    UiPanelWallQuote: {
        initial: {
            quote: 'The first tool my team opens without being asked.',
            author: 'Jonas',
            job: 'Studio owner',
            initials: 'JO'
        },
        samples: {
            avatar: { Moon: { src: '/art/panel-wall-moon.svg', alt: '' } },
            image: {
                Coast: {
                    src: '/art/panel-wall-coast.svg',
                    alt: 'A lighthouse on a coast at dusk',
                    width: 320,
                    height: 240
                }
            }
        }
    }
} satisfies Controls;
