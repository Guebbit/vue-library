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
</script>

<template>
    <!-- #region slanted -->
    <UiPanelStrips
        mode="choice"
        label="Times of day at the lake"
        :items="times"
        model-value="noon"
        name="strips-slanted-a"
        shape="slanted"
        animate="hover"
    />
    <!-- #endregion slanted -->
    <!-- #region rounded -->
    <UiPanelStrips
        mode="choice"
        label="Times of day at the lake"
        :items="times"
        model-value="night"
        name="strips-rounded-a"
        shape="rounded"
        animate="hover"
    />
    <!-- #endregion rounded -->
    <!-- #region three -->
    <UiPanelStrips
        mode="choice"
        label="Times of day at the lake"
        :items="times.slice(0, 3)"
        model-value="noon"
        name="strips-three-a"
        shape="rounded"
    />
    <!-- #endregion three -->
</template>
