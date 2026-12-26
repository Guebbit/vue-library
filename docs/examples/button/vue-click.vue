<script setup lang="ts">
import { ref } from 'vue';
import { UiButton } from '@guebbit/vue-ui';

const presses = ref(0);
</script>

<template>
    <UiButton animate="hover" @click="presses += 1">Press</UiButton>
    <UiButton animate="hover" loading @click="presses += 1">Loading</UiButton>
    <UiButton animate="hover" disabled @click="presses += 1">Disabled</UiButton>
    <div>
        Presses: <output aria-label="Presses">{{ presses }}</output>
    </div>
</template>
