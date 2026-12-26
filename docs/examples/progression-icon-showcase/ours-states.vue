<script setup lang="ts">
import { UiProgressionIconShowcase } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region hover -->
    <UiProgressionIconShowcase
        :items="['A', { src: 'https://placedog.net/50/50', alt: '' }, 'B']"
        animate="hover"
        label="Loading"
    />
    <!-- #endregion hover -->
    <!-- #region active -->
    <UiProgressionIconShowcase
        :items="['A', { src: 'https://placedog.net/50/50', alt: '' }, 'B']"
        animate="active"
        active
        label="Loading"
    />
    <!-- #endregion active -->
    <!-- #region once -->
    <UiProgressionIconShowcase
        :items="['A', { src: 'https://placedog.net/50/50', alt: '' }, 'B']"
        animate="once"
        label="Loading"
    />
    <!-- #endregion once -->
</template>
