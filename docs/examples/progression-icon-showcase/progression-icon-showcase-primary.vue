<script setup lang="ts">
import { UiProgressionIconShowcase } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiProgressionIconShowcase
        :items="['A', { src: 'https://placedog.net/50/50', alt: '' }, 'circle']"
        color="brand"
        label="Loading"
    >
        <template #item="{ item }">
            <svg v-if="item === 'circle'" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiProgressionIconShowcase>
    <!-- #endregion default -->
</template>
