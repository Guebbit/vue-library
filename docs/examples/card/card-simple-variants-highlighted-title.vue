<script setup lang="ts">
import { UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <UiCard
        color="brand"
        :background="{ alt: '', src: 'https://placedog.net/700/600' }"
        :content-attrs="{ class: 'card-tag' }"
        class="custom-advanced-2"
    >
        <template #title>
            <span>Lorem Ipsum</span>
        </template>
        <h4 class="card-subtitle"><span>Dolor sit amet</span></h4>
    </UiCard>
</template>

<style>
.card.custom-advanced-2 {
    min-height: 400px;
}

.card.custom-advanced-2 .card-tag {
    position: absolute;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.card.custom-advanced-2 .card-title span {
    background: rgb(var(--primary));
    padding: 0.25em 0.5em;
}

.card.custom-advanced-2 .card-subtitle span {
    background: rgb(var(--secondary));
    padding: 0.25em 0.5em;
}
</style>
