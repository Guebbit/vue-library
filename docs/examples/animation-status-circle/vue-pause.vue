<script setup lang="ts">
import { ref } from 'vue';
import { UiAnimationStatusCircle, UiButton } from '@guebbit/vue-ui';

const running = ref(true);
</script>

<template>
    <span><UiAnimationStatusCircle animate="active" :active="running" />Live</span>
    <UiButton :pressed="running" @click="running = !running">Pulse</UiButton>
    <div>
        Running: <output aria-label="Running">{{ running }}</output>
    </div>
</template>
