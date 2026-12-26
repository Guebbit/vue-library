<script setup lang="ts">
import { UiButton, UiCardDiorama, type UiCardDioramaProps } from '@guebbit/vue-ui';
import { ref } from 'vue';

const sea: UiCardDioramaProps['layers'] = [
    { src: '/art/card-diorama-sea-1-water.svg', alt: '' },
    { src: '/art/card-diorama-sea-2-whale.svg', alt: '' },
    { src: '/art/card-diorama-sea-3-rocks.svg', alt: '' },
    { src: '/art/card-diorama-sea-4-shoal.svg', alt: '' },
    { src: '/art/card-diorama-sea-5-reef.svg', alt: '' }
];

const isMoving = ref(true);
</script>

<template>
    <UiButton variant="tonal" :pressed="!isMoving" @click="isMoving = !isMoving">Pause</UiButton>
    <UiCardDiorama
        :layers="sea"
        overline="Film · 94 min"
        title="The Quiet Fathoms"
        portrait
        drift
        :animate="isMoving ? 'always' : undefined"
        style="max-width: 300px"
    />
    <div>
        Moving: <output aria-label="Moving">{{ isMoving }}</output>
    </div>
</template>
