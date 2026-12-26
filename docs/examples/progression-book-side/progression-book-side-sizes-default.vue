<script setup lang="ts">
import { UiProgressionBookSide } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region small -->
    <UiProgressionBookSide animate="always" label="Loading" :vars="{ size: '64px' }" />
    <!-- #endregion small -->
    <!-- #region large -->
    <UiProgressionBookSide animate="always" label="Loading" :vars="{ size: '256px' }" />
    <!-- #endregion large -->
</template>
