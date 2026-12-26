<script setup lang="ts">
import { UiPanelStrips } from '@guebbit/vue-ui';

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

const day = [
    {
        href: '#dawn',
        mark: '01',
        title: 'First light',
        text: '06:10 · The water is flat and the ridge turns pink. Coffee waits on the pier.',
        image: { src: '/art/panel-strips-dawn.svg', alt: '' }
    },
    {
        href: '#noon',
        mark: '02',
        title: 'Midday',
        text: '12:30 · Boats leave from the east bank. The far shore is forty minutes away.',
        image: { src: '/art/panel-strips-noon.svg', alt: '' }
    },
    {
        href: '#golden',
        mark: '03',
        title: 'Golden hour',
        text: '18:45 · The best light for the walk around the island. Bring a jacket.',
        image: { src: '/art/panel-strips-golden.svg', alt: '' }
    },
    {
        href: '#dusk',
        current: true,
        mark: '04',
        title: 'Dusk',
        text: '20:20 · The sun sets in the gap between the two peaks. Dinner is at the boathouse.',
        image: { src: '/art/panel-strips-dusk.svg', alt: '' }
    },
    {
        href: '#night',
        mark: '05',
        title: 'Night',
        text: '23:00 · No lamps on the west bank, so the sky is full. On clear nights the north glows green.',
        image: { src: '/art/panel-strips-night.svg', alt: '' }
    }
];
</script>

<template>
    <!-- #region choice -->
    <UiPanelStrips
        mode="choice"
        label="Times of day at the lake"
        :items="times"
        model-value="golden"
        name="strips-choice-b"
        color="brand"
    />
    <!-- #endregion choice -->
    <!-- #region hover -->
    <UiPanelStrips
        mode="choice"
        label="Times of day at the lake"
        :items="times"
        model-value="dawn"
        name="strips-hover-b"
        animate="hover"
        color="brand"
    />
    <!-- #endregion hover -->
    <!-- #region links -->
    <UiPanelStrips
        mode="links"
        label="The day at the lake"
        :items="day"
        animate="hover"
        color="brand"
    />
    <!-- #endregion links -->
</template>
