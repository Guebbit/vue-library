<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region filled -->
    <UiButton
        animate="hover"
        :vars="{ 'border-width': '2px', edge: '2px', 'border-color': '0 188 212' }"
    >
        With a border
    </UiButton>
    <!-- #endregion filled -->
    <!-- #region outlined -->
    <UiButton variant="outlined" animate="hover" :vars="{ 'border-color': '0 188 212' }">
        Border of its own
    </UiButton>
    <!-- #endregion outlined -->
</template>
