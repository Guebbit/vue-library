<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiHighlightBorder } from '@guebbit/vue-ui';

const isRunning = ref(false);
</script>

<template>
    <UiHighlightBorder
        animate="always"
        :class="{ 'changing-colours': isRunning }"
        :vars="{ size: '8px' }"
    >
        Four colours in turn
    </UiHighlightBorder>
    <UiButton variant="tonal" :pressed="isRunning" @click="isRunning = !isRunning">
        Change colours
    </UiButton>
</template>

<style>
/* Not for who has asked for less motion. */
@media (prefers-reduced-motion: no-preference) {
    .changing-colours > [class*='highlight-border-'] {
        animation: changing-colours 4s infinite linear;
    }
}

@keyframes changing-colours {
    0%,
    100% {
        background: crimson;
    }

    25% {
        background: royalblue;
    }

    50% {
        background: seagreen;
    }

    75% {
        background: rebeccapurple;
    }
}
</style>
