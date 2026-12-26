<script setup lang="ts">
import { UiInputUpload } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region plain -->
    <UiInputUpload label="Plain" variant="plain" animate="hover" />
    <!-- #endregion plain -->
    <!-- #region sizes: xs and xl -->
    <UiInputUpload label="Extra small" variant="outlined" size="xs" animate="hover" />
    <UiInputUpload label="Extra large" variant="outlined" size="xl" animate="hover" />
    <!-- #endregion sizes -->
    <!-- #region elevation: flat and elevated -->
    <UiInputUpload label="Flat" elevation="flat" animate="hover" />
    <UiInputUpload label="Elevated" elevation="elevated" animate="hover" />
    <!-- #endregion elevation -->
    <!-- #region motion: always and active -->
    <UiInputUpload label="Always engaged" variant="tonal" animate="always" />
    <UiInputUpload label="Engaged while active" variant="tonal" animate="active" active />
    <!-- #endregion motion -->
</template>
