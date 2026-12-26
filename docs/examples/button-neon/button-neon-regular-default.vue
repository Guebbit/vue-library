<script setup lang="ts">
import { UiButtonNeon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonNeon animate="hover"> Lorem Ipsum </UiButtonNeon>
    <!-- #endregion default -->
    <!-- #region engaged -->
    <UiButtonNeon animate="always"> Engaged </UiButtonNeon>
    <!-- #endregion engaged -->
    <!-- #region disabled -->
    <UiButtonNeon animate="hover" disabled> Disabled </UiButtonNeon>
    <!-- #endregion disabled -->
    <!-- #region link -->
    <UiButtonNeon href="#" animate="hover"> Link </UiButtonNeon>
    <!-- #endregion link -->
</template>
