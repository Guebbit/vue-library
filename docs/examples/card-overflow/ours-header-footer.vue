<script setup lang="ts">
import { UiButton, UiCardOverflow } from '@guebbit/vue-ui';
</script>

<template>
    <UiCardOverflow
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <template #header>Night dive</template>
        <p>A thousand metres down there is no wind and no morning.</p>
        <template #footer><UiButton>Dive in</UiButton></template>
    </UiCardOverflow>
</template>
