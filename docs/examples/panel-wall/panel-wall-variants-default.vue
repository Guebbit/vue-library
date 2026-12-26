<script setup lang="ts">
import { UiPanelWall, UiPanelWallQuote } from '@guebbit/vue-ui';

const pictures = [
    { src: '/art/panel-wall-dunes.svg', alt: 'Dunes under a low sun', width: 320, height: 400 },
    { src: '/art/panel-wall-moon.svg', alt: 'A moon over still water', width: 320, height: 320 },
    { src: '/art/panel-wall-peaks.svg', alt: 'Blue mountain ridges', width: 320, height: 240 },
    { src: '/art/panel-wall-grove.svg', alt: 'Round trees on a hill', width: 320, height: 400 },
    {
        src: '/art/panel-wall-coast.svg',
        alt: 'A lighthouse on a coast at dusk',
        width: 320,
        height: 240
    },
    {
        src: '/art/panel-wall-field.svg',
        alt: 'Striped fields under clouds',
        width: 320,
        height: 400
    },
    { src: '/art/panel-wall-moon.svg', alt: 'A moon over still water', width: 320, height: 320 },
    { src: '/art/panel-wall-dunes.svg', alt: 'Dunes under a low sun', width: 320, height: 400 },
    { src: '/art/panel-wall-grove.svg', alt: 'Round trees on a hill', width: 320, height: 400 },
    { src: '/art/panel-wall-peaks.svg', alt: 'Blue mountain ridges', width: 320, height: 240 },
    {
        src: '/art/panel-wall-coast.svg',
        alt: 'A lighthouse on a coast at dusk',
        width: 320,
        height: 240
    },
    {
        src: '/art/panel-wall-field.svg',
        alt: 'Striped fields under clouds',
        width: 320,
        height: 400
    }
];

/** What somebody said, in up to three pieces: the middle one is highlighted. */
interface Quote {
    before: string;
    mark?: string;
    after?: string;
    author: string;
    job?: string;
    initials?: string;
}

const press: Quote[] = [
    {
        before: 'The most ',
        mark: 'careful',
        after: ' release of the year.',
        author: 'The Weekly Byte'
    },
    { before: 'It makes the old way look like homework.', author: 'Paper & Pixel' },
    { before: 'Small team, large idea.', author: 'Morning Ledger' },
    { before: 'We could not find the catch. We looked.', author: 'Field Notes Review' },
    { before: 'A tool with ', mark: 'manners', after: '.', author: 'The Slow Web' },
    { before: 'Ten minutes in, we had stopped taking notes.', author: 'Harbour Post' },
    { before: 'Built by people who use it.', author: 'Maker Monthly' },
    {
        before: '',
        mark: 'Five stars',
        after: ', and we do not give five stars.',
        author: 'The Tin Whistle'
    },
    { before: 'Finally, something calm.', author: 'Sunday Circuit' },
    { before: 'The one we kept.', author: 'Open Desk' }
];

/** The shops: a name, and the shapes of its drawing. */
const logos = [
    {
        name: 'Quillo',
        shapes: [
            { tag: 'circle', cx: '14', cy: '16', r: '10' },
            { tag: 'circle', cx: '19', cy: '21', r: '5', 'fill-opacity': '.45' }
        ]
    },
    { name: 'Brackn', shapes: [{ tag: 'path', d: 'M4 6h20v6H10v8h14v6H4z' }] },
    { name: 'Ovelle', shapes: [{ tag: 'path', d: 'M14 4l12 12-12 12L2 16z' }] },
    {
        name: 'Tindra',
        shapes: [
            { tag: 'path', d: 'M14 3l3.5 9.5L27 16l-9.5 3.5L14 29l-3.500-9.500L1 16l9.500-3.500z' }
        ]
    },
    {
        name: 'Maroqo',
        shapes: [
            { tag: 'rect', x: '3', y: '5', width: '10', height: '22', rx: '5' },
            {
                tag: 'rect',
                x: '16',
                y: '5',
                width: '10',
                height: '22',
                rx: '5',
                'fill-opacity': '.45'
            }
        ]
    },
    {
        name: 'Sefira',
        shapes: [
            { tag: 'path', d: 'M4 26a12 12 0 0 1 24 0z' },
            { tag: 'circle', cx: '16', cy: '9', r: '4', 'fill-opacity': '.45' }
        ]
    },
    { name: 'Hollin', shapes: [{ tag: 'path', d: 'M3 5h8v9h8V5h8v22h-8v-8h-8v8H3z' }] }
];
</script>

<template>
    <!-- #region steep -->
    <UiPanelWall
        :items="pictures"
        label="Pictures from the field"
        layout="steep"
        animate="always"
        pause-label="Pause"
    >
        <template #item="{ item, copy }">
            <img v-bind="item" :alt="copy ? '' : item.alt" />
        </template>
    </UiPanelWall>
    <!-- #endregion steep -->
    <!-- #region rows -->
    <UiPanelWall
        :items="press"
        label="In the press"
        layout="rows"
        :tracks="2"
        animate="always"
        pause-label="Pause"
    >
        <template #item="{ item }">
            <UiPanelWallQuote as="blockquote" :author="item.author"
                >{{ item.before }}<mark v-if="item.mark">{{ item.mark }}</mark
                >{{ item.after }}</UiPanelWallQuote
            >
        </template>
    </UiPanelWall>
    <!-- #endregion rows -->
    <!-- #region single-row -->
    <UiPanelWall
        :items="logos"
        label="Shops that use it"
        layout="rows"
        :tracks="1"
        animate="always"
        pause-label="Pause"
        :vars="{ gap: '3em', duration: '30s' }"
    >
        <template #item="{ item, copy }">
            <svg
                viewBox="0 0 118 32"
                width="118"
                height="32"
                fill="currentColor"
                v-bind="copy ? { 'aria-hidden': true } : { role: 'img', 'aria-label': item.name }"
            >
                <component
                    :is="tag"
                    v-for="({ tag, ...shape }, index) in item.shapes"
                    :key="index"
                    v-bind="shape"
                />
                <text x="36" y="23" font-size="21" font-weight="700" letter-spacing="-0.5">
                    {{ item.name }}
                </text>
            </svg>
        </template>
    </UiPanelWall>
    <!-- #endregion single-row -->
</template>
