<script setup lang="ts">
import { UiProgressionSolarSystem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region on-hover: hover -->
    <UiProgressionSolarSystem animate="hover" :vars="{ size: '120px' }" />
    <!-- #endregion on-hover -->
    <!-- #region on-active: active -->
    <UiProgressionSolarSystem animate="active" active label="Loading" :vars="{ size: '120px' }" />
    <!-- #endregion on-active -->
    <!-- #region once -->
    <UiProgressionSolarSystem animate="once" :vars="{ size: '120px' }" />
    <!-- #endregion once -->
    <!-- #region disabled -->
    <UiProgressionSolarSystem disabled :vars="{ size: '120px' }" />
    <!-- #endregion disabled -->
</template>
