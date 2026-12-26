<script setup lang="ts">
import { UiProgressionIconShowcase } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: always -->
    <UiProgressionIconShowcase
        :items="['A', { src: 'https://placedog.net/50/50', alt: '' }, 'circle']"
        animate="always"
        label="Loading"
    >
        <template #item="{ item }">
            <svg v-if="item === 'circle'" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiProgressionIconShowcase>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiProgressionIconShowcase
        :items="['A', { src: 'https://placedog.net/50/50', alt: '' }, 'circle']"
        disabled
        label="Loading, paused"
    >
        <template #item="{ item }">
            <svg v-if="item === 'circle'" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiProgressionIconShowcase>
    <!-- #endregion disabled -->
</template>
