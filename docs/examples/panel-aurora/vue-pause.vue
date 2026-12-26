<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiPanelAurora } from '@guebbit/vue-ui';

const paused = ref(false);
</script>

<template>
    <UiPanelAurora
        v-model:paused="paused"
        shape="rounded"
        animate="always"
        title="One switch for every motion"
        :heading-level="2"
        text="The control in the corner and the button below hold the same light."
        pause-label="Pause the sky"
    />
    <UiButton animate="active" :pressed="paused" @click="paused = !paused">
        Hold all motion
    </UiButton>
    <div>
        Paused: <output aria-label="Paused">{{ paused }}</output>
    </div>
</template>
