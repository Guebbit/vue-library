<script setup lang="ts">
import { UiCardDiorama, type UiCardDioramaProps } from '@guebbit/vue-ui';

const sea: UiCardDioramaProps['layers'] = [
    { src: '/art/card-diorama-sea-1-water.svg', alt: '' },
    { src: '/art/card-diorama-sea-2-whale.svg', alt: '' },
    { src: '/art/card-diorama-sea-3-rocks.svg', alt: '' },
    { src: '/art/card-diorama-sea-4-shoal.svg', alt: '' },
    { src: '/art/card-diorama-sea-5-reef.svg', alt: '' }
];

const shore: UiCardDioramaProps['layers'] = [
    { src: '/art/card-diorama-lake-1-sky.svg', alt: '', depth: 4 },
    { src: '/art/card-diorama-lake-4-shore.svg', alt: '' }
];
</script>

<template>
    <!-- #region portrait -->
    <UiCardDiorama
        :layers="sea"
        overline="Film · 94 min"
        title="The Quiet Fathoms"
        href="#sea"
        portrait
        animate="hover"
        style="max-width: 300px"
    >
        <span>One breath, forty metres down, and a whale that does not leave.</span>
    </UiCardDiorama>
    <!-- #endregion portrait -->
    <!-- #region drift -->
    <UiCardDiorama
        :layers="sea"
        overline="It sways by itself"
        title="Reef at noon"
        portrait
        drift
        animate="always"
        style="max-width: 300px"
    >
        <p>Point at it, or reach it with the keyboard, and <a href="#reef">it holds still</a>.</p>
    </UiCardDiorama>
    <!-- #endregion drift -->
    <!-- #region two-layers: two layers -->
    <UiCardDiorama
        :layers="shore"
        overline="No frame, a wider turn"
        title="Two layers are enough"
        portrait
        reverse
        animate="hover"
        :vars="{ turn: '20deg', 'frame-width': '0px' }"
        style="max-width: 300px"
        tabindex="0"
    />
    <!-- #endregion two-layers -->
</template>
