<script setup lang="ts">
import { UiButton, UiCardGlow } from '@guebbit/vue-ui';
import { ref } from 'vue';

const paused = ref(false);
</script>

<template>
    <UiButton variant="tonal" :pressed="paused" @click="paused = !paused">Stop the light</UiButton>
    <UiCardGlow animate="always" :paused="paused" overline="New" title="Live captions">
        <p>Words appear as they are spoken.</p>
    </UiCardGlow>
    <div>
        Stopped: <output aria-label="Stopped">{{ paused }}</output>
    </div>
</template>
