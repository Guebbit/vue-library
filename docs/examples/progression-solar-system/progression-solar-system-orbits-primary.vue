<script setup lang="ts">
import { UiProgressionSolarSystem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region orbits -->
    <UiProgressionSolarSystem orbits color="brand" label="Loading" />
    <!-- #endregion orbits -->
    <!-- #region satellite -->
    <UiProgressionSolarSystem orbits color="brand" :vars="{ 'satellite-color': '255 152 0' }" />
    <!-- #endregion satellite -->
</template>
