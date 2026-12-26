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
    <!-- #region hover: a link -->
    <UiCardDiorama
        :layers="lake"
        overline="Northern lakes · 4 nights"
        title="Lake Orvelle at dusk"
        href="#lake"
        color="brand"
        animate="hover"
        style="max-width: 420px"
    />
    <!-- #endregion hover -->
    <!-- #region reverse -->
    <UiCardDiorama
        :layers="city"
        overline="Out now"
        title="Rooftop Signal"
        reverse
        color="brand"
        animate="hover"
        style="max-width: 420px"
    >
        <p>
            A night of radio puzzles above a sleeping city. <a href="#city">Play the first hour</a>
        </p>
    </UiCardDiorama>
    <!-- #endregion reverse -->
    <!-- #region active: selected -->
    <UiCardDiorama
        :layers="lake"
        overline="Chosen"
        title="The card faces you"
        color="brand"
        animate="active"
        active
        style="max-width: 420px"
    />
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiCardDiorama
        :layers="city"
        overline="Sold out"
        title="It stays turned"
        color="brand"
        animate="hover"
        disabled
        style="max-width: 420px"
    />
    <!-- #endregion disabled -->
</template>
