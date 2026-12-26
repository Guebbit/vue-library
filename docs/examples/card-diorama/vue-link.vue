<script setup lang="ts">
import { UiCardDiorama, type UiCardDioramaProps } from '@guebbit/vue-ui';

const lake: UiCardDioramaProps['layers'] = [
    { src: '/art/card-diorama-lake-1-sky.svg', alt: '' },
    { src: '/art/card-diorama-lake-2-peaks.svg', alt: '' },
    { src: '/art/card-diorama-lake-3-water.svg', alt: '' },
    { src: '/art/card-diorama-lake-4-shore.svg', alt: '' }
];

const city: UiCardDioramaProps['layers'] = [
    { src: '/art/card-diorama-city-1-sky.svg', alt: '' },
    { src: '/art/card-diorama-city-2-far.svg', alt: '' },
    { src: '/art/card-diorama-city-3-mid.svg', alt: '' },
    { src: '/art/card-diorama-city-4-roofs.svg', alt: '' }
];
</script>

<template>
    <!-- #region to: a route -->
    <UiCardDiorama
        :layers="lake"
        overline="Northern lakes · 4 nights"
        title="Lake Orvelle at dusk"
        to="/lake"
        animate="hover"
        style="max-width: 420px"
    />
    <!-- #endregion to -->
    <!-- #region current: the open page -->
    <UiCardDiorama
        :layers="city"
        overline="Out now"
        title="Rooftop Signal"
        to="/city"
        current
        animate="active"
        style="max-width: 420px"
    />
    <!-- #endregion current -->
</template>
