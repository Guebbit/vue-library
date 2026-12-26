<script setup lang="ts">
import { ref } from 'vue';
import { UiAnimationMapPinPulse, UiButton } from '@guebbit/vue-ui';

const running = ref(true);
</script>

<template>
    <UiAnimationMapPinPulse animate="active" :active="running" />
    <UiButton :pressed="running" @click="running = !running">Pulse</UiButton>
    <div>
        Running: <output aria-label="Running">{{ running }}</output>
    </div>
</template>
