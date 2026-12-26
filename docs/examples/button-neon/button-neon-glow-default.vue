<script setup lang="ts">
import { UiButtonNeon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonNeon glow animate="hover"> Glow </UiButtonNeon>
    <!-- #endregion default -->
    <!-- #region engaged -->
    <UiButtonNeon glow animate="always"> Engaged </UiButtonNeon>
    <!-- #endregion engaged -->
    <!-- #region pill -->
    <UiButtonNeon shape="pill" glow animate="always"> Pill </UiButtonNeon>
    <!-- #endregion pill -->
</template>
