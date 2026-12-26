<script setup lang="ts">
import { UiButtonNeon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonNeon calm animate="hover"> Calm </UiButtonNeon>
    <!-- #endregion default -->
    <!-- #region engaged -->
    <UiButtonNeon calm animate="always"> Engaged </UiButtonNeon>
    <!-- #endregion engaged -->
    <!-- #region link -->
    <UiButtonNeon href="#" calm animate="hover"> Link </UiButtonNeon>
    <!-- #endregion link -->
</template>
