<script setup lang="ts">
import { UiProgressionSolarSystem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region orbits -->
    <UiProgressionSolarSystem orbits label="Loading" />
    <!-- #endregion orbits -->
    <!-- #region satellite -->
    <UiProgressionSolarSystem orbits :vars="{ 'satellite-color': '255 152 0' }" />
    <!-- #endregion satellite -->
</template>
