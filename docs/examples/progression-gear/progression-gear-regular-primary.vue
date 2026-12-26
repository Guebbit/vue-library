<script setup lang="ts">
import { UiProgressionGear } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiProgressionGear animate="hover" color="brand" />
    <!-- #endregion default -->
    <!-- #region active: always -->
    <UiProgressionGear animate="always" color="brand" label="Loading" />
    <!-- #endregion active -->
    <!-- #region on-active: active -->
    <UiProgressionGear animate="active" active color="brand" label="Loading" />
    <!-- #endregion on-active -->
    <!-- #region disabled -->
    <UiProgressionGear animate="always" disabled color="brand" />
    <!-- #endregion disabled -->
</template>
