<script setup lang="ts">
import { UiCardTicket } from '@guebbit/vue-ui';

/** Stands for what a QR code library gives you. This one holds no data. */
const rows = [
    '#####.#.#####',
    '#...#.#.#...#',
    '#.#.#...#.#.#',
    '#...#.#.#...#',
    '#####...#####',
    '......#......',
    '#.#####.##...',
    '......#.#.###',
    '#####.#.#..#.',
    '#...#.###.##.',
    '#.#.#.##..#..',
    '#...#...#.##.',
    '#####.###....'
];

/** One black square for each `#`. */
const squares = rows
    .flatMap((row, y) => Array.from(row, (cell, x) => (cell === '#' ? `M${x} ${y}h1v1h-1z` : '')))
    .join('');
</script>

<template>
    <UiCardTicket
        overline="Evening concert"
        title="The Glass Orchestra"
        subtitle="Riverside Hall"
        serial="004 219 771"
    >
        <template #barcode>
            <svg
                role="img"
                aria-label="Code of ticket 004 219 771"
                viewBox="0 0 13 13"
                style="margin-top: auto; width: 6rem; padding: 8px; background: #fff"
            >
                <path :d="squares" />
            </svg>
        </template>
    </UiCardTicket>
</template>
