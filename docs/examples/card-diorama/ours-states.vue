<script setup lang="ts">
import { UiCardDiorama, type UiCardDioramaProps } from '@guebbit/vue-ui';

const sea: UiCardDioramaProps['layers'] = [
    { src: '/art/card-diorama-sea-1-water.svg', alt: '' },
    { src: '/art/card-diorama-sea-2-whale.svg', alt: '' },
    { src: '/art/card-diorama-sea-3-rocks.svg', alt: '' },
    { src: '/art/card-diorama-sea-4-shoal.svg', alt: '' },
    { src: '/art/card-diorama-sea-5-reef.svg', alt: '' }
];

const lake: UiCardDioramaProps['layers'] = [
    { src: '/art/card-diorama-lake-1-sky.svg', alt: '' },
    { src: '/art/card-diorama-lake-2-peaks.svg', alt: '' },
    { src: '/art/card-diorama-lake-3-water.svg', alt: '' },
    { src: '/art/card-diorama-lake-4-shore.svg', alt: '' }
];
</script>

<template>
    <!-- #region once: once, then still -->
    <UiCardDiorama
        :layers="sea"
        overline="Film · 94 min"
        title="The Quiet Fathoms"
        portrait
        drift
        animate="once"
        :vars="{ 'drift-duration': '2.4s' }"
        style="max-width: 300px"
    />
    <!-- #endregion once -->
    <!-- #region link-disabled: a link that is off -->
    <UiCardDiorama
        :layers="lake"
        overline="Sold out"
        title="Lake Orvelle at dusk"
        href="#lake"
        animate="hover"
        disabled
        style="max-width: 420px"
    />
    <!-- #endregion link-disabled -->
</template>
