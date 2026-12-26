<script setup lang="ts">
import { UiProgressionBookSide } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region label -->
    <div style="display: flex; align-items: center; gap: 12px">
        <UiProgressionBookSide animate="always" :vars="{ size: '64px' }" />
        <span>Loading the library</span>
    </div>
    <!-- #endregion label -->
</template>
