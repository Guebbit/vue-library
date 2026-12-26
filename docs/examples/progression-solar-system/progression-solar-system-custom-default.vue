<script setup lang="ts">
import { UiProgressionSolarSystem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region size -->
    <UiProgressionSolarSystem :vars="{ size: '120px' }" />
    <!-- #endregion size -->
    <!-- #region duration -->
    <UiProgressionSolarSystem :vars="{ duration: '3s' }" />
    <!-- #endregion duration -->
    <!-- #region color -->
    <UiProgressionSolarSystem :vars="{ 'main-color': '255 152 0' }" />
    <!-- #endregion color -->
    <!-- #region satellite -->
    <UiProgressionSolarSystem :vars="{ 'satellite-color': '255 152 0' }" />
    <!-- #endregion satellite -->
</template>
