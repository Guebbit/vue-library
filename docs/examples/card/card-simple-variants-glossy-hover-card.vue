<script setup lang="ts">
import { UiCard, UiHighlightRollup } from '@guebbit/vue-ui';
</script>

<template>
    <UiHighlightRollup
        :as="UiCard"
        kind="mirror"
        color="brand"
        animate="hover"
        class="custom-advanced-1"
        :background="{ src: 'https://placedog.net/1000/600', alt: '' }"
    />
</template>

<style>
.card.custom-advanced-1 {
    --shadow-color: var(--secondary);
    --card-border-width: 0;
    --card-border-radius: 6px;

    height: 400px;
    width: 300px;
    background: transparent;
    transition: all var(--duration);
    box-shadow:
        0 7px 9px -4px rgba(var(--shadow-color) / 0.6),
        0 14px 21px 2px rgba(var(--shadow-color) / 0.4),
        0 5px 26px 4px rgba(var(--shadow-color) / 0.2);
}

.card.custom-advanced-1::after {
    display: none;
}

.card.custom-advanced-1:hover {
    transform: translateY(-3px) scale(1.05) rotateX(15deg);
}
</style>
