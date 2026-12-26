<script setup lang="ts">
import { UiProgressionGear } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiProgressionGear animate="hover" />
    <!-- #endregion default -->
    <!-- #region active: always -->
    <UiProgressionGear animate="always" label="Loading" />
    <!-- #endregion active -->
    <!-- #region on-active: active -->
    <UiProgressionGear animate="active" active label="Loading" />
    <!-- #endregion on-active -->
    <!-- #region disabled -->
    <UiProgressionGear animate="always" disabled />
    <!-- #endregion disabled -->
</template>
