<script setup lang="ts">
import { ref } from 'vue';
import { UiButtonCyberpunk } from '@guebbit/vue-ui';

const isRunning = ref(false);
</script>

<template>
    <UiButtonCyberpunk
        flicker-text="on air"
        animate="active"
        :vars="{ 'iteration-count': 'infinite' }"
        :pressed="isRunning"
        @click="isRunning = !isRunning"
    >
        Broadcast
    </UiButtonCyberpunk>
    <div>
        Broadcast: <output aria-label="Broadcast">{{ isRunning }}</output>
    </div>
</template>
