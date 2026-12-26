import type { Controls } from '../types';

const times = [
    {
        value: 'dawn',
        mark: '01',
        title: 'First light',
        text: '06:10 · The water is flat and the ridge turns pink. Coffee waits on the pier.',
        image: { src: '/art/panel-strips-dawn.svg', alt: '' }
    },
    {
        value: 'noon',
        mark: '02',
        title: 'Midday',
        text: '12:30 · Boats leave from the east bank. The far shore is forty minutes away.',
        image: { src: '/art/panel-strips-noon.svg', alt: '' }
    },
    {
        value: 'golden',
        mark: '03',
        title: 'Golden hour',
        text: '18:45 · The best light for the walk around the island. Bring a jacket.',
        image: { src: '/art/panel-strips-golden.svg', alt: '' }
    },
    {
        value: 'dusk',
        mark: '04',
        title: 'Dusk',
        text: '20:20 · The sun sets in the gap between the two peaks. Dinner is at the boathouse.',
        image: { src: '/art/panel-strips-dusk.svg', alt: '' }
    },
    {
        value: 'night',
        mark: '05',
        title: 'Night',
        text: '23:00 · No lamps on the west bank, so the sky is full. On clear nights the north glows green.',
        image: { src: '/art/panel-strips-night.svg', alt: '' }
    }
];

/** The same without a value: strips to read. */
const texts = times.map(({ mark, title, text, image }) => ({ mark, title, text, image }));

/** The same as links; the page of the fourth is open. */
const links = texts.map((item, index) => ({
    href: `#strip-${index + 1}`,
    ...item,
    ...(index === 3 && { current: true })
}));

const three = times.slice(0, 3);

/** What only a choice has. */
const CHOICE_ONLY = ['modelValue', 'name', 'required', 'required=false'];

const OTHER_MODES = ['mode=links', 'mode=plain', 'mode=unset'];

export default {
    UiPanelStrips: {
        initial: {
            mode: 'choice',
            label: 'Times of day at the lake',
            items: times,
            modelValue: 'golden',
            animate: 'hover'
        },
        keeps: ['label'],
        // The mode decides the fields of the items: a reader changes both at once.
        brings: {
            'mode=choice': { items: times, modelValue: 'golden' },
            'mode=links': { items: links, modelValue: undefined },
            'mode=plain': { items: texts, modelValue: undefined },
            'mode=unset': { items: texts, modelValue: undefined },
            'items=choice: five': { mode: 'choice', modelValue: 'golden' },
            'items=choice: three': { mode: 'choice', modelValue: 'golden' },
            'items=links: five': { mode: 'links', modelValue: undefined },
            'items=plain: five': { mode: 'plain', modelValue: undefined }
        },
        apart: CHOICE_ONLY.flatMap((prop) => OTHER_MODES.map((mode) => [prop, mode] as const)),
        vars: {
            grow: '2 9',
            duration: '0.1s 2s',
            muted: '0 1',
            gap: '0px 24px',
            slant: '0em 5em',
            'main-color': true
        },
        samples: {
            items: {
                'choice: five': times,
                'choice: three': three,
                'links: five': links,
                'plain: five': texts
            },
            modelValue: { golden: 'golden', night: 'night', none: null }
        },
        skip: {
            form: 'It needs a second form on the page. See "In a form" below.',
            itemKey: 'It takes a function. See "Good to know" below.'
        }
    }
} satisfies Controls;
